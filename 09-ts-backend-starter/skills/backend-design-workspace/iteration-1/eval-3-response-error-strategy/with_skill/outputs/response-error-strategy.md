# Unified Response & Error-Handling Strategy

## 1. One canonical response shape

Every endpoint — success or failure — returns exactly this JSON envelope:

```json
{
  "error_code": 200,
  "success": true,
  "status": 200,
  "message": "Data Found.",
  "error": null,
  "total_records": null,
  "page_number": null,
  "total_pages": null,
  "result": { }
}
```

| Field | Meaning |
|---|---|
| `error_code` | Canonical code mirroring HTTP semantics (200/400/401/404/409/500…) |
| `success` | `true`/`false` — the only boolean clients branch on |
| `status` | Mirrors the code family (200 ok / 500 internal) |
| `message` | Human-readable, always from central constants |
| `error` | Technical detail for unexpected errors only (never stack traces) |
| `total_records` / `page_number` / `total_pages` | Populated **only** by paginated list responses |
| `result` | Payload (`null` on failure) |

List responses use the same shape; the three pagination fields become non-null.

## 2. Helpers build every response — endpoints never hand-roll JSON

```ts
// utility/helper/common.ts
success(message, ErrorCode, data?)        // 200 + payload
error(message, ErrorCode, error?)         // expected failure, success=false
pagination(rows, totalCount, page, limit) // list responses
catchError(message, ErrorCode, err)       // unexpected: status=500, error=detail
customErrorResponse(message, code, data?) // thrown CustomError → envelope
```

Why: a single construction point means one place to change the shape, one place to add tracing/headers, and zero drift between endpoints. Ban `res.json({...})` with ad-hoc fields in code review.

## 3. Centralized error catalog

```ts
// utility/helper/custom-errors.ts
export class CustomError extends Error {
  constructor(message: string, statusCode: number, public data: any = null) { … }
}

export const Errors = {
  badRequest:        new CustomError('Bad request: Invalid argument/invalid request payload', ErrorCode.bad_request),
  notFound:          new CustomError('Id/record not found', ErrorCode.not_found),
  unauthorized:      new CustomError('Invalid credentials', ErrorCode.unauthorized),
  conflict:          new CustomError('Record Already Exist', ErrorCode.conflict),
  internalServerError: new CustomError('Internal Server Error', ErrorCode.internal_server_error),
  User: { invalidCode: new CustomError(Messages.MSG_INVALID_CODE, ErrorCode.invalid_data) },
};
```

Services **throw** these instead of returning ad-hoc strings:

```ts
if (!email || !password) throw Errors.badRequest;
if (!user) throw Errors.notFound;
```

Why throw: it removes `if (err)` branches from every call site and gives exactly one place (the controller catch) that owns failure serialization.

## 4. Central message constants

All user-facing strings live in `utility/helper/constants/message.ts`:

```ts
export const Messages = {
  MSG_DATA_FOUND: 'Data Found.',
  MSG_NO_RECORD: 'No Record Found.',
  MSG_INTERNAL_SERVER_ERROR: 'Internal server Error',
  …
};
```

No inline literals in controllers/services — this is what makes wording consistent (and translatable later).

## 5. HTTP status policy — pick ONE and never mix

**Recommended: keep the project's existing convention** — HTTP status stays `200` (or `500` for `catchError`), and clients branch on `error_code` in the body. Rationale: your clients already parse this today, so it's the lowest-risk unification.

If instead you prefer real HTTP statuses (better for gateways/monitoring), set `res.status(error_code)` for **all** endpoints in one release and update clients once.

What is *not* optional: no HTML error pages (remove or bypass `express-error-handler`/default HTML 404s on API routes), and never `404-with-HTML` + `200-with-error-body` side by side. One policy, applied everywhere.

## 6. Standard controller catch pattern

```ts
const handler = async (req: Request, res: Response): Promise<Response> => {
  try {
    const result = await someService(/* parsed input */);
    return res.json(success(Messages.MSG_SUCCESS, ErrorCode.success, result));
  } catch (err: any) {
    if (err instanceof CustomError)
      return res.status(HttpStatus.ok).json(customErrorResponse(err.message, err.statusCode, err.data));
    return res.json(catchError(Messages.MSG_INTERNAL_SERVER_ERROR, ErrorCode.exception, err.message));
  }
};
```

Guarantees: `CustomError` → precise code + message; anything else → generic 500 envelope with `err.message` only — **never** a stack trace or SQL/DB detail in the response.

## 7. Migration path (no client breakage)

**Phase 0 — inventory (½ day).** Grep every `res.json` / `res.send` / `res.status` across routes. Classify endpoints: already-envelope / hand-rolled / HTML-error.

**Phase 1 — land the shared layer.** Add `common.ts` helpers, `custom-errors.ts`, and `constants/message.ts`. Nothing calls them yet; zero behavior change.

**Phase 2 — adapter for old endpoints.** Wrap each legacy response in the matching helper *without changing field names clients already read*. If legacy clients read `data`, add `result` **and** keep `data` as an alias in the envelope temporarily. Log any endpoint whose shape you couldn't map.

**Phase 3 — new endpoints only via helpers.** Enforce in code review: no hand-rolled `res.json`.

**Phase 4 — retire aliases.** After clients migrate (version the API or negotiate via `Accept` header), remove compatibility fields in one release; announce in changelog.

**Verification at each phase:** contract tests that snapshot each endpoint's JSON shape; run them in CI so a drifted response fails the build.

## Quick reference

| Situation | Use |
|---|---|
| Normal success | `success(...)` |
| List | `pagination(...)` |
| Expected failure (404, 409…) | `throw Errors.notFound` etc. from service |
| Unexpected failure | controller catch → `catchError(...)` |
| New message wording | add to `constants/message.ts` first |
