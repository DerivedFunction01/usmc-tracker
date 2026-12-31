# Inventory Tracker Repository Layout (`checkpoint-048`, G-C4 v3.37.0-cp048-rc1)

This repo stands in the canonical layout defined by the spec; the layout check reads this repo's tree against that layout.

## Tracked in Git (IN)

- `SPEC.md`, `specs/` (`contract.json`, `invariants.md`, `acceptance-gates.md`): the spec contract surface; `AGENTS.md`, `README.md`, `ADAPTER-BOUNDARY.md` at the root.
- `src/`: TypeScript/React source. `src/core/` domain logic and engines, with `src/core/domain/` the single model home and `src/core/ports/` the port hooks and facades; `src/adapters/` compile-time edge adapters (`offline-file/`, `hosted-web/`); `src/shell/` wiring only (composition root, destination model, packs drawer, served-state client); `src/ui/` the component kit; `src/views/` the application views grouped by family.
- `server/`: Node/TypeScript API server (`build:server` -> `server/dist/`); `api/index.ts` + `vercel.json`: the Vercel serverless wrapper; `db/migrations/`: database migrations.
- `tools/gate/`: the canonical gate (`check.mjs`) and its `.mjs` scanners under `tools/gate/scanners/`; `scripts/`: the `scripts/gates/check.py` delegator to the JS runner, the Playwright E2E harness and its builders under `scripts/gates/e2e/`, and standalone automation (`.mjs`). No Python scanner stands; every ported family's JS form stands in `tools/gate/`.
- `packs/<pack_id>/`: one home per standing pack (each directory under `packs/` carrying a `pack-manifest.json`; `build.mjs` derives the pack registry from those manifests): isolated data packs; pack-internal asset archives are tracked pack content.
- `docs/`: `AGNOSTICISM.md`, `LAYOUT-PROPOSAL.md`, `MAKING-PLAN.md`, `MAKING-PLAN-PART2.md`, `OH-01-LAYER-BOUNDARIES.md`, `RELEASE-PROMOTION.md`, `REPO-LAYOUT.md`, `SCANNERS.md`, `SE-CHECKLIST-INTEGRATION.md`, `loop-flow.md`, `personas.md`, `roles.md`.
- `docs/instances/`: instance specs and their derived views.
- `docs/qa/`: the programme's QA records, including the harsh-ui-critic prose instance record.
- `skills/`: grouped under `skills/coding/`, `skills/design/`, `skills/research/`, and `skills/review/`; the synced spec-driven-starter skills in the grouped form (the standing set owned by the spec sync registry; AGENTS.md carries the list).
- `evidence/`: rendered-gate evidence JSON (the version-parity scanner reads `evidence/ax_skeleton.json`).
- `RELEASE-MANIFEST.json`: the release manifest and SHA-256 index, regenerated from live builds at each landing.
- `register.lock.json`: the register-lock schema and discovery rule; the `eaf` and `motor-t` packs carry their own `register.lock.json`, and the registers themselves stand on the records branch (`gap-register-2026-12-20`) under `docs/`.

## Pack record form

One manifest of record stands per pack: `packs/<pack_id>/pack-manifest.json`. It carries the pack's identity, the `files[]` bindings (bytes and SHA-256, measured against the files on disk), `entry_count` and `format_counts` at top level, and pack-specific record notes under `extensions`. No second root manifest stands in any pack, and no wave-era reference manifest stands at a pack root. The gate's manifest readers (manifest-identity, register-drift, provenance-diff, privacy-gate-counted, and the privacy-gates-counted instance data) read the canonical manifest only.

Per pack:

- `common`: a working pack (register, seed, records database) whose media face is honestly empty; the manifest declares `media_mappings_absent`, verified against the records database and the media overlay, both of which stand at zero. Its population counts stand in the manifest's `counts` and in the records database, which agree.
- `eaf`: the manifest's top-level counts (315 entries) and the asset pack's carried list state the pack's current asset generation; the records database states an earlier one (161 asset rows). The fixture seed agrees with the records database exactly, as a fixture extract.
- `motor-t`: the manifest carries the pack's privacy exclusions and its source archive binding (the standing asset pack, digest verified) at top level. The seed states 528 rows; the records database states 530 items, the two end-item rows (MT-00001, MT-00002) riding the register and vehicle-state path rather than the seed. Media mappings stand in two forms that have forked (the records database and the media overlay), measured at 17,339 against 17,352 rows with differences in both directions.
- `generic-structures`: a library pack. No records pack stands; the asset pack and the manifest are its whole record, and their counts agree (149 carried payloads, 150 manifest file entries including the data catalog).

Standing for the pack-model adoption, not cured by this record: the records database and the asset carriage state the asset population separately in `common` and `eaf` (in `common`, 96 database asset rows against 109 carried payloads with 16 identifiers shared; in `eaf`, 161 against 317 carried entries with 13 shared), the asset pack of `motor-t` stands in an earlier builder's manifest form with 347 payload members no carried entry names, and the loose served slices (inventory seed, work packages, media overlay, spatial and grouped data) serve as a second population path beside the records database. Their unification into one compiled record is the adoption's compiler act. The eaf records manifest inside its records pack states an asset count of 1 against its own database's 161 rows; it is a generated artifact whose restatement rides the same rebuild.

## Excluded from Git (OUT)

- Build/runtime caches (`node_modules/`, `__pycache__/`, `.eslintcache`) and the locally provisioned portability denylist (`.local/`, untracked by design).
- Build outputs (`dist/`, `dist-hosted/`): regenerated from source by the two target builds; never tracked.
- Standalone release archives (`*.zip`, `*.tar.gz`) outside `packs/`; pack-internal archives are pack content (above).
- Local working state: `.plans/` plan bundles and the workbench harness state (`workbench.yaml`, `workbench/` registry data) in the seat checkout.
- Forbidden assets: `PAR-12` `.obj` files (`0` allowed) and the contract's excluded photos `#18`, `#33`, `#36`, with zero addresses/GPS anywhere (see `specs/contract.json`).
