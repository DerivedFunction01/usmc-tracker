# Inventory Tracker: Node/TypeScript Reference Backend

Lightweight zero-ORM backend sharing core TypeScript domain modules directly from `../src/core/domain/` (`workPackageSchema.ts`, `workPackageRollup.ts`, `mmpSchema.ts`, `xlsxTemplates.ts`, `xlsxWriter.ts`).

## Routes
- `GET /api/health` - version, `register_ver`, `assets_ver`, `records_base_hash`, store backend, BYOK AI flag
- `GET /api/packs` - the standing pack registry and the served default pack
- `GET /api/state` / `PUT /api/state` - optimistic concurrency via `base_hash` / `ETag` (`If-Match`); returns `409 Conflict` with a `staging_diff` payload on mismatch
- `POST /api/demo/reset` - token-gated demo reset for a pack
- `GET /api/audit` - the pack's audit log
- `GET /api/inventory` - the pack's composed inventory rows
- `GET /api/vehicle-state` - the pack's served vehicle-state derivation, where the pack carries one
- `GET /api/triage` / `POST /api/triage` - triage holds, listed and created
- `GET /api/work-packages` - work packages, requirements, catalog count, and DAG validation
- `POST /api/work-packages/rollup` - server-side `evaluateWorkPackageRun` + `detectRunContentions`
- `GET /api/mmp/tasks` - MMP task list
- `GET /api/mmp/ics` - RFC 5545 calendar export via `buildMmpIcs`
- `GET /api/export/xlsx` - zero-dep OOXML `.xlsx` export (`?mode=ca` or `?mode=b`) via `xlsxWriter.ts`
- `POST /api/ai` - strictly disabled (`503`) unless `ENABLE_BYOK_AI=true` **and** `X-BYOK-Key` header is supplied (zero hardcoded keys)

## Local Node Dev
```bash
npm run build:server
node server/dist/server/src/index.js
```
Defaults to `http://127.0.0.1:8787`. Override `PORT`, `HOST`, `STATE_STORE_PATH`, or `ENABLE_BYOK_AI=true`.

## Private Vercel Deploy
- `vercel.json` builds the compiled server and `dist-hosted/` via `npm run build:server && npm run build:hosted` (`__BUILD_TARGET__="hosted-web"`).
- `api/index.ts` forwards `/api/*` requests to the compiled server build (`server/dist/server/src/router.js`).
- Store selection stands in `api/index.ts` and `server/src/index.ts`: `DATABASE_URL` selects `PostgresStateStore`; `FileStateStore` is the local fallback, and the production wrapper requires `DATABASE_URL`.
