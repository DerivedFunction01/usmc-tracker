# Inventory Tracker Ports & Adapters Build-Time Boundary (`checkpoint-046`, G-C4 v3.35.0-cp046-rc1)

- **Status:** Locked contract for `checkpoint-046` (`UNIFIED-KIT-CP046-2026-12-25`).
- **Core Rule:** Gov-PC `file://` limitations live behind one compile-time adapter implementation (`offline-file`). Hosted/Vercel deployments swap in `hosted-web` at build time without changing domain logic, UI themes, or MOS asset packs.
- **No Runtime Sniffing:** Select adapters exclusively via compile-time constant `__BUILD_TARGET__` (`'offline-file' | 'hosted-web'`), never via `window.location` checks, enabling true esbuild dead-code elimination (tree-shaking).

## Four Thin Edge Interfaces (`src/adapters/`)

| Interface | `offline-file` (Gov-PC `file://`) | `hosted-web` (Vercel / Node API) | Domain Invariant |
| --- | --- | --- | --- |
| **Storage (`StorageAdapter`)** | IndexedDB + user-selected `.zip`/`.xlsx` snapshots | HTTP `/api/state` over `StateStore` (`FileStateStore` dev / pluggable DB prod) | Same snapshot bytes, canonical SHA-256 hash (`canonicalizeValue()`), and `mosId` tagging |
| **Assets (`AssetsAdapter`)** | The import act's zip loader (user-supplied bytes, per-payload sha256 verification at ingest through `src/core/hash.ts`), plus the folder form's same-tree relative resolution | Per-payload HTTP fetch through the carriage index derived from the pack manifest's declarations: content-addressed object paths, cache-first from the IndexedDB cache, sha256 verified on use; no whole-zip fetch | The same manifest declarations and the same sha256 for every payload on both faces; a private payload class resolves through this same adapter against a private store |
| **Sync & Auth (`SyncAuthAdapter`)** | Single-user manual staging diff | SSO + server sync (`PUT /api/state` with `ETag`/`base_hash` `409` diff) | Both feed the exact same `tracker-staging-diff-v1` contract |
| **AI Assist (`AiAssistAdapter`)** | Copyable external-chat prompt (exported snapshot/refpack `.zip`) | Optional BYOK proxy (`POST /api/ai`, `503` disabled unless `ENABLE_BYOK_AI=true`) | `enabledByDefault: false` in both modes |

## Repository Boundary Map

| Path | Role | Allowed Imports |
| --- | --- | --- |
| `src/core/` | Domain logic (`src/core/domain/`), shared utils (`src/core/utils/`), SQLite/workstate, Wave A store, data JSON | Pure TS + `sql.js`/`fflate` |
| `src/core/ports/` | Headless React hooks (the sole UI data seam) | `src/core/**` |
| `src/views/`, `src/shell/`, `src/ui/` | Zero-SQL UI views, the Unified shell, and the kit | `src/core/ports/**`, `src/adapters/types` |
| `src/adapters/offline-file/` | Gov-PC `file://` edge implementations | `src/adapters/types` |
| `src/adapters/hosted-web/` | Hosted HTTP edge implementations | `src/adapters/types` |
| `server/src/` | Node/TS HTTP API sharing the `src/core/domain/` modules (mmp schema, work-package schema/rollup, xlsx writer) | Node stdlib + shared pure TS domain modules |
| `api/index.ts`, `vercel.json` | Thin Vercel serverless wrapper & routing over the compiled server build | `server/dist/server/src/**` |
| `packs/<pack_id>/` | Isolated plain-text data packs (counts stand in each pack's `manifest.json`) | Assets and pack data only |

## Dead-Code Elimination (DCE) & Gate Rules

1. **Build-time defines (`build.mjs`):**
   - `offline-file`: `--target=offline-file` defines `__BUILD_TARGET__='"offline-file"'` and `__API_BASE_URL__='""'`.
   - `hosted-web`: `--target=hosted-web` defines `__BUILD_TARGET__='"hosted-web"'` and `__API_BASE_URL__='"/api"'` (or `process.env.API_BASE_URL`).
2. **Forbidden in `offline-file` (`dist/tracker-app.html`):**
   - Zero hosted endpoint URLs, API base paths, or `hosted-web` adapter strings.
   - Zero external CDN URLs or font links.
   - Zero `navigator.serviceWorker` registrations.
   - Zero embedded API keys, tokens, or wildcard CORS headers.
3. **Enforcement:** Run the canonical gate, `npm run verify` (`tools/gate/check.mjs`), to `0` errors.
