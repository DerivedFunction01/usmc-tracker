# EAF / M31 Ports & Adapters Build-Time Boundary (`checkpoint-007`, G-C4 v3.0.0)

- **Status:** Locked contract for `checkpoint-007` (`EAF-RELEASE-20261220-R7-checkpoint-007`).
- **Core Rule:** Gov-PC `file://` limitations live behind one compile-time adapter implementation (`offline-file`). Hosted/Vercel deployments swap in `hosted-web` at build time without changing domain logic, UI themes, or MOS asset packs.
- **No Runtime Sniffing:** Select adapters exclusively via compile-time constant `__BUILD_TARGET__` (`'offline-file' | 'hosted-web'`), never via `window.location` checks, enabling true esbuild dead-code elimination (tree-shaking).

## Four Thin Edge Interfaces (`src/adapters/`)

| Interface | `offline-file` (Gov-PC `file://`) | `hosted-web` (Vercel / Node API) | Domain Invariant |
| --- | --- | --- | --- |
| **Storage (`StorageAdapter`)** | IndexedDB + user-selected `.zip`/`.xlsx` snapshots | HTTP `/api/state` over `StateStore` (`FileStateStore` dev / pluggable DB prod) | Same snapshot bytes, canonical SHA-256 hash (`canonicalizeValue()`), and `mosId` tagging |
| **Assets (`AssetsAdapter`)** | In-memory `.zip` loader (`src/core/packio.ts` (`fflate`) + `src/core/hash.ts`) | HTTP asset fetch scoped by pack manifest | Same `manifest.json` + `.obj`/`.svg` paths |
| **Sync & Auth (`SyncAuthAdapter`)** | Single-user manual staging diff | SSO + server sync (`PUT /api/state` with `ETag`/`base_hash` `409` diff) | Both feed the exact same `eaf-staging-diff-v1` contract |
| **AI Assist (`AiAssistAdapter`)** | Copyable external-chat prompt (`eaf-refpack-*.zip`) | Optional BYOK proxy (`POST /api/ai`, `503` disabled unless `ENABLE_BYOK_AI=true`) | `enabledByDefault: false` in both modes |

## Repository Boundary Map

| Path | Role | Allowed Imports |
| --- | --- | --- |
| `src/core/` | Domain logic (`src/core/domain/`), shared utils (`src/core/utils/`), SQLite/workstate, Wave A store, data JSON | Pure TS + `sql.js`/`fflate` |
| `src/core/ports/` | Headless React hooks (the sole UI data seam) | `src/core/**` |
| `src/views/`, `src/themes/` | Zero-SQL UI views & G-C4 Unified shell | `src/core/ports/**`, `src/adapters/types` |
| `src/adapters/offline-file/` | Gov-PC `file://` edge implementations | `src/adapters/types` |
| `src/adapters/hosted-web/` | Hosted HTTP edge implementations | `src/adapters/types` |
| `server/src/` | Node/TS HTTP API sharing `io/`, `mmp/`, `wp/` directly | Node stdlib + shared pure TS domain modules |
| `api/index.ts`, `vercel.json` | Thin Vercel serverless wrapper & routing | `server/src/**` |
| `packs/eaf/` | Finalized plain-text spatial pack (`62` `.obj`, `79` `.svg`, `manifest.json`) | Assets only |
| `fixtures/synthetic/` | Isolated synthetic test fixtures | Test/fixture only |

## Dead-Code Elimination (DCE) & Gate Rules

1. **Build-time defines (`build.mjs`):**
   - `offline-file`: `--target=offline-file` defines `__BUILD_TARGET__='"offline-file"'` and `__API_BASE_URL__='""'`.
   - `hosted-web`: `--target=hosted-web` defines `__BUILD_TARGET__='"hosted-web"'` and `__API_BASE_URL__='"/api"'` (or `process.env.API_BASE_URL`).
2. **Forbidden in `offline-file` (`dist/tracker-app.html`):**
   - Zero hosted endpoint URLs, API base paths, or `hosted-web` adapter strings.
   - Zero external CDN URLs or font links.
   - Zero `navigator.serviceWorker` registrations.
   - Zero embedded API keys, tokens, or wildcard CORS headers.
3. **Enforcement:** Run `npm run verify` (`scripts/verify-dual-target.mjs`) and, when available, `scan_eaf_constraints.py` (`0` errors).
