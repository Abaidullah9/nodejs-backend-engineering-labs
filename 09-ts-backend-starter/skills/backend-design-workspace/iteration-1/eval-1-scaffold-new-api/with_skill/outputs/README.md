# Booking API — backend skeleton

Express + TypeScript + Mongoose, organized as a four-layer pipeline:

```
route → controller → service → model
```

## Layout

| Path | Role |
|---|---|
| `app.ts` | Middleware order: body parse → no-cache → CORS → response interceptor → routes |
| `middleware/auth.ts` | `verifyToken` JWT check, attached **per route** so public endpoints stay explicit |
| `middleware/response-handler.ts` | Transparent token refresh; falls back to the original body on parse errors |
| `source/route/` | Path + middleware wiring only; `index.ts` aggregates and mounts under `/api` |
| `source/controller/` | Input defaults (page/limit), calls one service, formats via envelope helpers, shared catch block |
| `source/service/` | Business logic + queries; throws shared `Errors.*`; returns `IResponse<T>`; no `req`/`res` |
| `source/model/` | Schemas with `action_type` soft-delete flag and custom timestamps |
| `source/utility/` | `common.ts` envelope helpers, `custom-errors.ts` catalog, `constants/` (enum + messages), DTOs, interfaces |

## Conventions in this skeleton

- **Every** response is built by `success` / `error` / `pagination` / `catchError` / `customErrorResponse` — no hand-rolled `res.json`.
- Services throw `Errors.badRequest` / `Errors.notFound`; controllers translate `CustomError` vs unexpected errors in one catch block.
- All reads filter `action_type: { $ne: ActivityFlag.delete }` (soft delete).
- Pagination: `?page` (default 1) / `?limit` (default 10) → `skip`/`limit` + `countDocuments` with the **same filter**, wrapped by `pagination()`.
- Secrets (`TOKEN_KEY`, `TOKEN_TIME`, `DB_ADDRESS`, `PORT`) come from `process.env`.

## Add a resource

Create `route/x-route.ts`, `controller/x-controller.ts`, `service/x-service.ts`, `model/x-model.ts`, `dtos/x-dto.ts`, then one `router.use('/x', xRoute)` line in `source/route/index.ts`.

## Run

```bash
cp .env.example .env   # set DB_ADDRESS, TOKEN_KEY, TOKEN_TIME, PORT
yarn && yarn start     # nodemon app.ts
```
