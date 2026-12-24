# Inventory Tracker (`checkpoint-043`, G-C4 v3.32.0-cp043-rc1)

Self-contained dual-target inventory, readiness, Work Packages DAG, MMP Kanban/Calendar, spatial 3D/2D viewer, and zero-VBA `.xlsx` round-trip application built on a compile-time **Ports & Adapters** boundary.

- **Spec Contract:** [`SPEC.md`](SPEC.md), [`specs/contract.json`](specs/contract.json), [`specs/invariants.md`](specs/invariants.md), [`specs/acceptance-gates.md`](specs/acceptance-gates.md)
- **Agent Onboarding:** [`AGENTS.md`](AGENTS.md)
- **Adapter Architecture:** [`ADAPTER-BOUNDARY.md`](ADAPTER-BOUNDARY.md)

## Quickstart 1: Offline Static `file://` Bundle (Gov-PC)

Zero server, zero CDN, zero service worker, single self-contained HTML file under `10 MiB`:

```bash
npm ci
npm run build
```

Output: `dist/tracker-app.html`

1. Open `dist/tracker-app.html` directly in Chromium/Edge/Firefox via `file://`.
2. Click **Packs** in the top navigation bar to load a records pack (`.zip` SQLite/manifest) and optional spatial/media packs in memory using the built-in `fflate` `.zip` loader.
3. All state persists locally via IndexedDB (`offline-file` adapter) with deterministic `.xlsx` / `.zip` snapshot export & import.

## Quickstart 2: Hosted Web / Vercel Deployment + Local Node API

### Local Full-Stack Development

```bash
npm ci
npm run build:hosted
npm run build:server
npm run start:server
```

- Hosted static bundle: `dist-hosted/index.html` and `dist-hosted/tracker-app.html` (compiled with `__BUILD_TARGET__="hosted-web"`, default `__API_BASE_URL__="/api"`).
- Local Node/TypeScript API server: `http://127.0.0.1:8787` (default `HOST=127.0.0.1`, `PORT=8787`).

### Environment Variables (`server/` and Vercel)

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `8787` | Local Node HTTP port |
| `HOST` | `127.0.0.1` | Local Node bind host |
| `STATE_STORE_PATH` | (temp/default) | JSON backing file for `FileStateStore` |
| `ALLOWED_ORIGIN` | unset | Explicit CORS origin echoed in production (never wildcard `*`) |
| `NODE_ENV` | unset | When `production`, disables localhost CORS fallback |
| `API_BASE_URL` | `/api` | Override hosted build API base URL at build time |
| `ENABLE_BYOK_AI` | unset (`false`) | Keep unset to keep `POST /api/ai` disabled (`503`) |

### Vercel Deployment

`vercel.json` is pre-configured:

- `buildCommand`: `npm run build:server && npm run build:hosted`
- `outputDirectory`: `dist-hosted`
- Rewrites `/api/(.*)` -> `/api/index` (`api/index.ts`, wrapping `server/src/router.ts`)
- SPA fallback `/(.*)` -> `/index.html`

> Store selection stands in `api/index.ts` and `server/src/index.ts`: `DATABASE_URL` selects `PostgresStateStore`; the file store is the local fallback, and the production wrapper requires `DATABASE_URL`.

## Full Verification Suite

Run the canonical gate (every scanner under `tools/gate/scanners/`, fail-closed; `scripts/gates/check.py` is the delegator to the same JS runner) with one command. Typecheck, the three builds, and the test runners (`test:workstate`, `test:db`, `test:roundtrip`) are separate standard scripts, named in `AGENTS.md`:

```bash
npm run verify
```

> **Note for Node 18:** ESLint 10's default `stylish` formatter calls `util.styleText` (Node 20+); run `npm run lint` with `-f json` on Node `< 20` so lint runs cleanly on Node 18+.

## Layout Overview

- `src/adapters/` - 4 compile-time edge adapters (`Storage`, `Assets`, `SyncAuth`, `AiAssist`)
- `src/core/` & `src/core/ports/` - Domain logic, SQLite/workstate engine, Wave A store, and headless React ports
- `src/views/` - Strictly zero-SQL UI views grouped by family (Work Packages and MMP under `plan/`, `.xlsx` I/O under `handoff/io/`); `src/shell/` - wiring only (composition root, destination model, packs drawer, served-state client); `src/ui/` - the component kit, including the spatial viewers under `media/`
- `server/` & `api/index.ts` - Shared-core Node/TypeScript API backend & Vercel entry
- `packs/<pack_id>/` - isolated data packs; each pack's `manifest.json` owns its standing counts
