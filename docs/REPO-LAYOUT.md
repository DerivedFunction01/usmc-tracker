# Inventory Tracker Repository Layout (`checkpoint-037`, G-C4 v3.28.0-cp037-rc1)

## Tracked in Git (IN)

- `SPEC.md`, `specs/` (`contract.json`, `invariants.md`, `acceptance-gates.md`): the spec contract surface; `AGENTS.md`, `README.md`, `ADAPTER-BOUNDARY.md` at the root.
- `src/`: TypeScript/React source. `src/core/` domain logic and engines, with `src/core/domain/` the single model home and `src/core/ports/` the port hooks and facades; `src/adapters/` compile-time edge adapters (`offline-file/`, `hosted-web/`); `src/shell/` the unified workspace shell; `src/ui/` the component kit; `src/views/` the application views.
- `server/`: Node/TypeScript API server (`build:server` -> `server/dist/`); `api/index.ts` + `vercel.json`: the Vercel serverless wrapper; `db/migrations/`: database migrations.
- `tools/gate/`: the canonical gate (`check.mjs`) and its `.mjs` scanners under `tools/gate/scanners/`; `scripts/`: the static Python gate legs and scanners (`scripts/gates/`, including the vendored `sds_bundle/` and the `scanner/` sub-home), `scripts/scanner/`, and standalone automation (`.py`, `.mjs`).
- `packs/eaf/` (`mos_id: "EAF-7011"`), `packs/generic-structures/` (`mos_id: "SHARED-STRUCTURES"`), `packs/motor-t/` (`mos_id: "MOTOR-T"`): isolated data packs, each with its `manifest.json`; pack-internal asset archives are tracked pack content.
- `docs/`: `AGNOSTICISM.md`, `BOUNDED-DISCOVERY-PERSONAS.md`, `LAYOUT-PROPOSAL.md`, `MAKING-PLAN.md`, `MAKING-PLAN-PART2.md`, `OH-01-LAYER-BOUNDARIES.md`, `RELEASE-PROMOTION.md`, `REPO-LAYOUT.md`, `SCANNERS.md`, `SE-CHECKLIST-INTEGRATION.md`.
- `skills/`: the synced spec-driven-starter skills (17 standing; the repo is a registered sync carrier).
- `evidence/`: rendered-gate evidence JSON (the version-parity scanner reads `evidence/ax_skeleton.json`).
- `dist/tracker-app.html` and `dist-hosted/`: the tracked build outputs of the two targets.
- `RELEASE-MANIFEST.json`: the release manifest and SHA-256 index, regenerated from live builds at each landing.
- `register.lock.json`: the register-lock schema and discovery rule; the `eaf` and `motor-t` packs carry their own `register.lock.json`, and the registers themselves stand on the records branch (`gap-register-2026-12-20`) under `docs/`.

## Excluded from Git (OUT)

- Build/runtime caches (`node_modules/`, `__pycache__/`, `.eslintcache`) and the locally provisioned portability denylist (`.local/`, untracked by design).
- Standalone release archives (`*.zip`, `*.tar.gz`) outside `packs/`; pack-internal archives are pack content (above).
- Local working state: `.plans/` plan bundles and the workbench harness state (`workbench.yaml`, `workbench/` registry data) in the seat checkout.
- Forbidden assets: `PAR-12` `.obj` files (`0` allowed) and the contract's excluded photos `#18`, `#33`, `#36`, with zero addresses/GPS anywhere (see `specs/contract.json`).

## Plan Status Reconciliation (Plans Index)

- **`IP-8` status:** **Superseded** by `OVERHAUL-PLAN-2026-12-22.md` (not an active standalone plan). Plan states stand in the plans index on the records branch; this file states the tree layout only.
