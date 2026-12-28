# Hard Invariants (`checkpoint-048`, G-C4 v3.37.0-cp048-rc1)

Every pull request, patch, or checkpoint must satisfy all invariants below without exception.

## 1. Build-Time Isolation (`__BUILD_TARGET__`)

- Adapters under `src/adapters/` are selected **exclusively** via compile-time constant `__BUILD_TARGET__` (`'offline-file' | 'hosted-web'`).
- Never branch on `window.location.protocol`, hostname, or runtime env sniffing to select adapters.
- The `offline-file` bundle (`dist/tracker-app.html`) must tree-shake away all `hosted-web` code, API routes, BYOK AI keys, and hosted endpoint strings.
- Zero `navigator.serviceWorker` registrations in either build target.

## 2. Offline, Security & Privacy Non-Negotiables

- **Zero CDN**: Zero external `<script>`, `<link>`, font, image, or asset URLs (no external font CDNs, unpkg, jsDelivr, or external CDNs).
- **Zero VBA**: Spreadsheets are pure zero-VBA locked OOXML `.xlsx` (no `.xlsm`, no `vbaProject.bin`).
- **Bundle Size Cap**: Standalone `dist/tracker-app.html` must stay strictly under `10 MiB` (`10,485,760` bytes).
- **CORS Hardening**: `server/src/router.ts` must never emit `Access-Control-Allow-Origin: *`. Echo `ALLOWED_ORIGIN` when explicitly configured; allow `localhost` / `127.0.0.1` only when `NODE_ENV !== 'production'`.
- **Canonical Hashing**: `server/src/store.ts` hashes state using recursive `canonicalizeValue()` key-sorting so SHA-256 checksums are invariant to JSON property order and sensitive to any nested mutation.
- **Held Photo Exclusions**: Zero held photos (`#18` / `230200`, `#33` / `230217`, `#36` / `230220`) in code, assets, or packs.
- **Zero Addresses / GPS**: No physical street addresses, coordinates, or GPS metadata in code, fixtures, or spatial packs.
- **Zero `PAR-12` `.obj` Files**: Only `par-12-sym.svg` is permitted; zero `PAR-12` 3D `.obj` meshes under `packs/`.

## 3. UI, Accessibility & Visual Invariants

- **Root Polarity Attributes (`GC4-V2.5.1-P2-3`)**: the composition root (`src/shell/App.tsx`) sets `data-theme="light|dark|nvg"`, `data-polarity="day|dusk|nvg"`, and `color-scheme` (`light`/`dark`) directly on `<html>` (`document.documentElement`) so outer top-nav chrome, scrollbars, and toggle buttons theme cohesively.
- **WCAG AA & NVG Contrast**: All foreground/background pairs target `>= 4.5:1` contrast (softened crimson NVG active pills target `>= 6.0:1`).
- **Mobile 390px Overflow**: Zero horizontal overflow (`scrollWidth <= innerWidth`) at `390px`, `768px`, and `1440px`.
- **LOD 0 to 3 Fastener Ban**: Spatial `.obj` meshes under `packs/eaf/assets/obj/` omit tiny fasteners/bolts at LOD 0 to 3 to stay lean and readable.
- **SVG Strict XML**: Every `.svg` under `packs/` must parse cleanly under strict XML, checked by the pack-constraints scanner's XML well-formedness leg (`tools/gate/scanners/ported/pack-constraints.mjs`), e.g., escaping `&` as `&amp;` in attributes.

## 4. Layering Boundary (G1 Zero-SQL)

- `src/views/**`, `src/shell/**`, and `src/ui/**` MUST NOT import `src/core/store`, `db`, `instance`, `queries`, `sessions`, `packio`, `workstate`, `assets`, `hash`, or `routing` directly.
- All view/shell data and mutations flow strictly through `src/core/ports/` (enforced by `eslint.config.mjs` and the boundary gate, `tools/gate/scanners/boundary/oh01-import-boundary-gate.mjs`).
