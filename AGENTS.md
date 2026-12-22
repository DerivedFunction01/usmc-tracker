# AGENTS.md — Cold-Agent Onboarding Map (`checkpoint-023`, G-C4 v3.15.0)

This repo is **100% self-contained**. Read [`SPEC.md`](SPEC.md) and [`specs/contract.json`](specs/contract.json) first—no external branch, repo, or prior chat context is required.

## Directory Map

```text
.
├── SPEC.md                    # Single source of truth entry point
├── specs/
│   ├── contract.json          # Machine-checkable contract (targets, ports, invariants, gates)
│   ├── invariants.md          # Hard non-negotiables (zero CDN, zero VBA, privacy, polarity, LOD)
│   └── acceptance-gates.md    # Exact verification commands & 5-step change workflow
├── ADAPTER-BOUNDARY.md        # Compile-time __BUILD_TARGET__ Ports & Adapters spec
├── README.md                  # Quickstarts for offline file:// and hosted/Vercel deployments
├── build.mjs                  # esbuild dual-target bundler (offline-file | hosted-web)
├── package.json               # v3.0.0 scripts including `npm run verify`
├── tsconfig.json              # Client TypeScript config
├── eslint.config.mjs          # Enforces G1 zero-SQL boundary on src/views/** and src/themes/**
├── vercel.json                # Hosted Vercel build & rewrite config -> dist-hosted/ + api/index
├── api/index.ts               # Thin Vercel serverless wrapper over server/src/router.ts
├── server/                    # Node/TypeScript API backend (shares src/themes/*/io,mmp,wp directly)
│   ├── tsconfig.json
│   └── src/{index,router,store,node-shims.d}.ts
├── src/
│   ├── main.tsx               # App bootstrap (TrackerAdapters + UnifiedApp + CSS injection)
│   ├── api.ts                 # Public imperative window.TrackerApp API
│   ├── build-target.d.ts      # Compile-time __BUILD_TARGET__ & __API_BASE_URL__ types
│   ├── adapters/              # 4 edge ports: offline-file/ vs hosted-web/ (compile-time DCE)
│   ├── core/                  # Domain/SQL engine, waveA store, data JSON, utils
│   │   └── ports/             # Headless React hooks (the ONLY data seam for views & themes)
│   ├── views/                 # Classic zero-SQL views (Register, Place, Plates, Sessions, Identify, PacksPanel, Home)
│   └── themes/g-c4-unified/   # Primary G-C4 Unified UI (UnifiedApp, CommandPalette, io/, mmp/, wp/, ops/, waveA/)
├── packs/eaf/                 # 62 .obj meshes + 79 XML-valid .svg diagrams + manifest.json + embedded-meshes-v2.1.json
├── fixtures/synthetic/        # Synthetic Motor T / test fixtures (never mixed into EAF pack)
├── tools/                     # Pack builder, roundtrip checks, workstate tests, file-origin probe
└── scripts/
    └── verify-dual-target.mjs # Single runnable gate suite (`npm run verify`)
```

## Non-Negotiable Invariants (Summary)

1. **Compile-time isolation**: Select adapters ONLY via `__BUILD_TARGET__` (`"offline-file"` | `"hosted-web"`). Never sniff `window.location`.
2. **G1 zero-SQL boundary**: `src/views/**` and `src/themes/**` MUST import data/actions only from `src/core/ports/`.
3. **Offline hygiene**: `dist/tracker-app.html` must be `< 10 MiB`, have zero external CDN URLs, zero `serviceWorker`, zero hosted API strings, zero wildcard CORS, and zero embedded keys.
4. **Zero VBA & privacy**: OOXML `.xlsx` only (no `.xlsm`/VBA). Zero held photos (`#18`/`230200`, `#33`/`230217`, `#36`/`230220`). Zero physical addresses/GPS. Zero `PAR-12` `.obj` files (`PAR-12-sym.svg` only).
5. **Root polarity (`GC4-V2.5.1-P2-3`)**: `UnifiedApp.tsx` sets `data-theme="light|dark|nvg"`, `data-polarity="day|dusk|nvg"`, and `color-scheme` on `<html>`.
6. **SVG strict XML**: All `79/79` SVGs under `packs/eaf/` must parse cleanly via `xml.etree.ElementTree`.

## Exact Commands

```bash
npm ci                 # Install locked dependencies
npm run verify         # Run ALL gates (typecheck, lint, offline build + tree-shake, hosted build, server build, API smoke 12/12, workstate, SVG XML 79/79)
npm run build          # Offline single-file HTML -> dist/tracker-app.html
npm run build:hosted   # Hosted web HTML -> dist-hosted/{tracker-app,index}.html
npm run build:server   # Compile Node TS backend -> server/dist/
npm run start:server   # Run local Node API at http://127.0.0.1:8787
```

## How to Extend Safely

- **New domain logic / query**: Add inside `src/core/` and expose via a hook in `src/core/ports/` (export from `src/core/ports/index.ts`).
- **New view or theme panel**: Place under `src/views/` or `src/themes/g-c4-unified/` using only `src/core/ports/` hooks and `var(--bi-*)` polarity tokens.
- **New edge capability (storage/assets/auth/AI)**: Add method to `src/adapters/types.ts`, implement in BOTH `src/adapters/offline-file/` and `src/adapters/hosted-web/`, and confirm `npm run verify` tree-shakes hosted code out of `dist/tracker-app.html`.
- **New MOS / reference pack**: Add under `packs/<mos_id>/` with its own `manifest.json`; never mutate `packs/eaf/` with another MOS's assets.

## Change Workflow

`Spec update (SPEC.md / specs/*)` -> `Implement` -> `npm run verify` -> `Blind critic (0 P0, 0 P1)` -> `Cut immutable checkpoint-NNN` (never overwrite prior checkpoints or frozen baselines).

## Unified UI Kit Contract (`src/ui/`)
- Import all shared UI primitives, layout components, and overlays exclusively from the barrel `src/ui` (`src/ui/index.ts`).
- Do **not** add raw numeric `z-index:` literals outside `src/themes/g-c4-unified/tokens.css`.
- Bind `--bi-border-strong` (`>= 3.0:1` SC 1.4.11) on interactive control borders; keep `--bi-border` for passive dividers only.
- Enforce `scripts/verify-ui-kit.mjs` via `npm run verify`.
