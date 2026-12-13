---
name: backend-design
description: Design and build Express + TypeScript + Mongoose backends with a layered route → controller → service → model architecture, a uniform JSON response envelope, a centralized error catalog, JWT auth middleware, pagination, and soft deletes. Use whenever building or extending a Node/Express API — adding new routes or endpoints, creating controllers/services/models, wiring auth, standardizing response shapes or error handling, or when the user asks how to structure, organize, or design a backend — even if they never say "architecture" or "design".
---

# Backend Design (Express + TypeScript + Mongoose)

A proven layout for Express backends where every resource follows the same four-layer pipeline and every response speaks the same JSON dialect. The point of this discipline: a new engineer (or agent) can predict where any piece of code lives and what any API response looks like without reading the whole codebase.

## The layer pipeline

```
route → controller → service → model
 │          │           │        └─ Mongoose schema (data shape only)
 │          │           └─ business logic + DB queries, returns IResponse<T>
 │          └─ HTTP parsing + response formatting, never DB access
 └─ URL + middleware wiring, never logic
```

Enforce these ownership rules — they are what keep the layers from collapsing into each other:

| Layer | Does | Never does |
|---|---|---|
| route | maps paths to handlers, attaches middleware (`verifyToken`, multer) | contains logic, reads `req.body` |
| controller | reads `req.query/body/headers`, validates/defaults input, calls one service, formats the response via envelope helpers | touches Mongoose models, holds business rules |
| service | business logic, DB queries, throws `Errors.*`, returns `IResponse<T>` | reads `req`/`res`, builds raw JSON, sets HTTP status |
| model | schema, enums, timestamps, collection name | contains logic beyond schema hooks |

Standard resource routes (keep this exact shape for consistency):

```ts
resourceRoute
  .post('/post', verifyToken, post)
  .get('/get-all', verifyToken, getAll)
  .get('/get', verifyToken, get)
  .patch('/delete', verifyToken, deleteByID)
  .get('/login', login); // only routes that must stay public omit verifyToken
```

Aggregate every resource router in `source/route/index.ts` and mount the group once in `app.ts`:

```ts
router.use('/user', userRoute);
// app.ts
app.use('/api', router);
```

## Directory layout

```
app.ts                     # middleware order, DB connect, mount /api
middleware/                # cross-cutting: auth.ts, multer.ts, response-handler.ts
source/
  route/                   # one file per resource + index.ts aggregator
  controller/              # one file per resource
  service/                 # one file per resource
  model/                   # one Mongoose schema per resource
  config/database.ts       # mongoose.connect + connection event logging
  isc/                     # inter-service calls (event/ routes, subscriber/ clients)
  utility/
    dtos/                  # request/response payload types per resource
    interface/             # shared contracts (IResponse, boolRM, ...)
    helper/
      common.ts            # envelope helpers: success, error, pagination, catchError
      custom-errors.ts     # CustomError class + Errors catalog
      helper-function.ts   # HelperFunctions (validators, token, email, files)
      constants/           # enum.ts, message.ts, path.ts, keys.ts
    mapper/                # DTO ↔ model transforms when shapes diverge
    web/                   # email/html templates
```

When adding a **new resource**, you create exactly five files and register one line: `route/x-route.ts`, `controller/x-controller.ts`, `service/x-service.ts`, `model/x-model.ts`, `dtos/x-dto.ts`, plus a `router.use('/x', xRoute)` in `route/index.ts`. Imports flow down the chain (route → controller → service → model), so no existing file needs edits beyond the registration.

## The response envelope

Every endpoint returns the same JSON shape, built only by helpers from `utility/helper/common.ts`. Never hand-roll `res.json({...})` — a uniform envelope is what lets clients parse success, failure, and pagination with one code path.

```ts
import { success, error, pagination, catchError, customErrorResponse } from '../utility/helper/common';

success(Messages.MSG_DATA_FOUND, Enums.ErrorCode.success, result);
// → { error_code: 200, success: true, status: 200, message: 'Data Found.', result, ... }

error(Messages.MSG_NO_RECORD, Enums.ErrorCode.not_found);
// → success: false, error_code: 404, result: null

pagination(rows, totalCount, page, limit);
// → adds total_records, page_number, total_pages

catchError(Messages.MSG_INTERNAL_SERVER_ERROR, Enums.ErrorCode.exception, err);
// → success: false, status: 500 (internal), error: <details>

customErrorResponse(error.message, error.statusCode, error.data);
// → for thrown CustomError: { error_code, message, error, data } (3rd arg lands in `data`)
```

Convention note: this style reports failure through `error_code` in the body while often keeping HTTP 200, because some clients/gateways in this ecosystem ignore non-200 bodies. If the consumer prefers real HTTP statuses, set `res.status(error_code)` — but pick one policy per API and never mix them.

`error_code` values come from `Enums.ErrorCode`, which mirrors HTTP semantics (200/201/400/401/403/404/409/422/500...). Reuse those constants; never inline magic numbers.

## Error handling: two channels

Services report outcomes in two ways — know which to use:

1. **Thrown `CustomError`** — for exceptional/branching failures (validation, not found, auth). Use the shared catalog in `utility/helper/custom-errors.ts`:

```ts
if (!email || !password) throw Errors.badRequest;
if (!user) throw Errors.notFound;
if (!isMatch) throw Errors.unauthorized;
// with extra payload:
throw createDataCustomError(Messages.MSG_EXPIRED_CODE, Enums.ErrorCode.not_verified, { email });
```

2. **`errorCode` on the returned `IResponse<T>`** — for expected business outcomes the caller must branch on (created vs. updated vs. duplicate):

```ts
export interface IResponse<T> {
  result: T | null;
  totalCount?: number;
  error?: string;
  errorCode?: number;
  token?: string;
}
```

Controllers translate both channels into the envelope. Use this catch block verbatim in every handler — it's the safety net that guarantees no stack trace leaks and no response shape drifts:

```ts
const handler = async (req: Request, res: Response): Promise<Response> => {
  try {
    const result = await someService(/* parsed input */);
    return res.json(success(Messages.MSG_SUCCESS, Enums.ErrorCode.success, result));
  } catch (error: any) {
    if (error instanceof CustomError)
      return res.status(Enums.HttpStatus.ok).json(customErrorResponse(error.message, error.statusCode, error.data));
    const data = catchError(Messages.MSG_INTERNAL_SERVER_ERROR, Enums.ErrorCode.exception, error.message);
    return res.json(data);
  }
};
```

Why services throw instead of returning error objects for these: it removes `if (err)` branches from every call site and gives you one place (the controller catch) that owns failure serialization.

All user-facing strings live in `constants/message.ts` as `Messages.MSG_*`. Never inline a message in a service or controller — centralizing them keeps wording consistent and translatable.

## Auth middleware

`verifyToken` runs per-route (not globally) so public endpoints stay explicit:

```ts
const verifyToken = (req, res, next) => {
  let token = req.headers.authorization;
  if (!token) return res.json(error(Messages.MSG_TOKEN_REQUIRED, Enums.ErrorCode.unauthorized));
  token = token.split(' ')[1];
  try {
    req.user = jwt.verify(token, process.env.TOKEN_KEY as string);
  } catch {
    return res.json(error(Messages.MSG_TOKEN_INVALID, Enums.ErrorCode.unauthorized));
  }
  next();
};
```

Signing lives in the service (login/OTP flows), with `TOKEN_KEY` and `TOKEN_TIME` from env — never hardcoded:

```ts
const expiresIn = (process.env.TOKEN_TIME ?? '120m') as SignOptions['expiresIn'];
const token = jwt.sign({ user_id: user._id }, TOKEN_KEY, { expiresIn });
```

A `response-handler` interceptor may transparently refresh the token on each authenticated response — if you add one, keep it dumb (decode, re-sign, passthrough) and fall back to the original body on any parse error.

## Pagination

Standard contract: `?page=` and `?limit=` query params, defaults applied in the controller before the service is called:

```ts
// controller: default and sanity-check input
if (!body.page || isNaN(Number(body.page)) || Number(body.page) < 0) body.page = '1';
if (!body.limit || isNaN(Number(body.limit)) || Number(body.limit) < 0) body.limit = '10';

// service: slice + count in the same style
const data = await model
  .find({ action_type: { $ne: ActivityFlag.delete } })
  .skip((page - 1) * limit)
  .limit(limit)
  .sort({ _id: -1 })
  .lean();
const count = await model.countDocuments({ /* same filter */ });
return { totalCount: count, result: data };

// controller: wrap with pagination(result.result, result.totalCount ?? 0, page, limit)
```

Use the **same filter expression** for `find` and `countDocuments`, or pagination totals will disagree with the rows.

## Soft delete

Records are flagged, not removed: `action_type` (enum `ActivityFlag.add/edit/delete/de_active`) defaults to `add`, and **every read filters it out**:

```ts
{ action_type: { $ne: Enums.ActivityFlag.delete } }
```

Delete is an update: `findOneAndUpdate({ _id }, { $set: { action_type: ActivityFlag.delete } }, { new: true, select: 'action_type' })`, returning `boolRM = { trueOrFalse }`. Apply the filter consistently in `get`, `getAll`, `login`, and any lookup that must not resurrect deleted rows — forgetting it in even one query is the classic bug in this pattern.

## Model conventions

```ts
export interface IUserModel extends Document { /* mirror schema fields */ }

const schema: Schema<IUserModel> = new Schema({ /* fields, enums, defaults */ }, {
  timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
  collection: 'user',           // explicit collection name
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
});
export const userModel: Model<IUserModel> = model<IUserModel>('User', schema);
```

- Export the typed `Model`, not the raw schema.
- Validate ObjectIds in the service before querying: `if (!mongoose.isValidObjectId(_id)) throw Errors.badRequest;`
- Use `.lean()` on read-heavy queries — you get plain objects and skip Document overhead.
- Passwords are hashed in the service (`bcrypt.hashSync(pw, 8)`) right before persisting; never store or return plaintext.

## Middleware order in app.ts

Order matters — register in this sequence:

```ts
app.use(bodyParser.json({ limit: '50mb' }));  // 1. body parsing first
app.use(noCacheMiddleware);                   // 2. response hygiene
app.use(cors());                              // 3. CORS before any handler
app.use(responseHandler);                     // 4. interceptor before routes
app.use('/api', router);                      // 5. routes last
```

Body parsing must precede anything that reads `req.body`; CORS must precede routes or preflights fail.

## Checklist: adding a new resource

1. `model/x-model.ts` — interface + schema + timestamps + collection name.
2. `utility/dtos/x-dto.ts` — payload type used across layers.
3. `service/x-service.ts` — CRUD returning `IResponse<T>`; soft-delete filter on every read; throw `Errors.*`; validate ObjectIds.
4. `controller/x-controller.ts` — parse/defaults → call service → envelope helper; copy the standard catch block.
5. `route/x-route.ts` — standard route shape, `verifyToken` on protected endpoints.
6. Register in `route/index.ts` (`router.use('/x', xRoute)`).
7. Sanity pass: every response goes through `common.ts` helpers; no message literals; no raw `res.json`; no `req`/`res` in services; no model imports in controllers.

## Anti-patterns (each one breaks a contract this architecture depends on)

- **Logic in routes/controllers** — if you're writing `if` chains on business state in a controller, it belongs in the service.
- **A missing soft-delete filter** — grep every `find`/`findOne` for `action_type` before calling a query done.
- **Divergent list/count filters** — pagination breaks subtly.
- **Inline strings and magic numbers** — breaks the message/error-code contracts.
- **Returning DB documents wholesale** — strip sensitive fields (`password`, `code`) before `res.json`; project out only what the client needs (`.select('-password')` or a mapper).
- **Swallowing errors in inter-service calls** — `isc/` clients should log and fail loudly or return an explicit `null` contract, never silently continue.
- **Secrets in code** — everything sensitive comes from `process.env` via `.env`.
