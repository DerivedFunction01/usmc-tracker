# EAF / M31 Ports & Adapters Build-Time Boundary

- **Status:** Checkpoint #1 (`checkpoint-001` / `EAF-RELEASE-20261220-R1`) contract & TypeScript interface stubs
- **Core Rule:** Gov-PC `file://` limitations are one adapter implementation (`offline-file`). A hosted/serverless deployment (e.g., Vercel) swaps the adapter at build time without changing domain logic or MOS packs.
- **No Runtime Sniffing:** Select adapters exclusively via compile-time constant `__BUILD_TARGET__` (`'offline-file' | 'hosted-web'`), never via `window.location` checks, so bundlers perform true dead-code elimination (tree-shaking).

## Four Thin Edge Interfaces (`src/adapters/`)

| Interface | `offline-file` (Gov-PC `file://`) | `hosted-web` (Serverless / Vercel) | Domain Invariant |
| --- | --- | --- | --- |
| **Storage (`StorageAdapter`)** | IndexedDB + user-selected `.zip`/`.xlsx` snapshots | Serverless DB / object store | Same snapshot bytes & `mos_id` tagging |
| **Assets (`AssetsAdapter`)** | In-memory `.zip` loader (`DecompressionStream` + `fflate`) | HTTP / CDN asset fetch | Same `manifest.json` + `.obj`/`.svg` paths |
| **Sync & Auth (`SyncAuthAdapter`)** | Single-user manual diff | SSO + server sync | Both feed the exact same staging diff contract |
| **AI Assist (`AiAssistAdapter`)** | Copyable external-chat prompt (`eaf-refpack-*.zip`) | Optional BYOK proxy endpoint | `enabledByDefault: false` in both modes |

## Dead-Code Elimination (DCE) & Release Gate Rules

1. **Build-time define:** Pass `--define:__BUILD_TARGET__='"offline-file"'` (esbuild) or `define: { __BUILD_TARGET__: JSON.stringify('offline-file') }` (Vite) when producing gov-PC `.html` artifacts.
2. **Forbidden in `offline-file` outputs:**
   - Zero hosted endpoint URLs or API base paths.
   - Zero hosted SDK imports (cloud DB, auth, analytics, LLM SDKs).
   - Zero `fetch()` calls (including relative sibling fetches).
   - Zero Service Worker registrations (`navigator.serviceWorker`).
   - Zero embedded API keys or tokens.
3. **CI / Scanner enforcement:** Every finalized `offline-file` build must pass `scripts/scan_eaf_constraints.py` with `0` errors before promotion to `Releases/`.
4. **MOS isolation:** Adapters carry `mosId` explicitly so storage keys, asset packs (`packs/eaf/` vs `packs/motor_t/`), and exports never bleed across MOS namespaces.
