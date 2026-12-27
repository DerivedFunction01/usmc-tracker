# OH-01 Layer Boundaries and Post-021 Absorption Notes (R2)

Status: OH-01-R2-CANDIDATE-living baseline (S1 through S5 foundation + cp023 hygiene absorption)
Baseline Reference: checkpoint-021 (G-C4 v3.13.0, SHA-256 fbaa2ab132176dd9813533ed45997f9365982363402ce55cd801338a88956e4d)
Absorbed Hygiene Base: checkpoint-023 (G-C4 v3.15.0, domain-authentic fixture cleanup, REL-008, SEP-001..002, SEP-MD-001)
Friction Grounding: FRICTION-RESEARCH-DOSSIER-living baseline.md
Frozen Line Untouched: checkpoint-001 through checkpoint-023, fold-010, and OH-01-R1 remain immutable.

## 1. Layer Packages (S1)

1. `src/models/`: canonical leaf type definitions, runtime validators, and route contracts (`adapterTypes.ts`, `waveATypes.ts`, `themeTypes.ts`, `ioTypes.ts`, `mediaHotspot.ts`, `structureFamily.ts`, `locateRoute.ts`, `index.ts`).
2. `src/core/`: pure domain logic and data schemas. Zero imports from `src/themes` or `src/adapters`.
3. `src/adapters/`: compile-time target adapters (`hosted-web` vs `offline-file`). Zero imports from `src/themes`.
4. `src/themes/`: UI views and theme surfaces.
5. `packs/`: pure data packages (`eaf`, `motor-t`). Zero imports from `src/`.

## 2. Single Model Home (S2)

All 4 scattered type files are consolidated under `src/models/` with backward-compatible single-line re-export shims left at their legacy paths.

## 3. Bound Substrate Contracts

- `MediaHotspot`: `src/models/mediaHotspot.ts` + `specs/oh01/media-hotspot.schema.json` + `specs/oh01/media_manifest_v1.json`.
- `StructureFamily`: `src/models/structureFamily.ts` + `specs/oh01/structure-family.schema.json` + `specs/oh01/structure_catalog.json` (the catalog index: header, summary, and finish palette, with the 35 families carried one per file under `specs/oh01/catalog/`, named by family_id in the index's `family_files` order; 40 sizing variants, 15 finish variants).
- Deep-link routing: `src/models/locateRoute.ts` (`#/locate/<pack>/<kind>/<entityId>`).

## 4. Import Boundary Gate (S4)

`tools/gate/scanners/boundary/oh01-import-boundary-gate.mjs` enforces the layer allowlist across `src/models`, `src/core`, `src/adapters`, `src/themes`, and `packs/`, with `--self-check` proving seeded violations fail.

## 5. Friction Research Alignment

External operator-friction findings from `FRICTION-RESEARCH-DOSSIER-living baseline.md` inform the `OH-01` substrate contracts: deep-link `#/locate/...` routing reduces repeated manual drill-down across yards/bays/plates, `MediaHotspot` normalizes callout geometry and navigation targets to eliminate dead numbered boxes, and `StructureFamily` standardizes sizing and finish tokens so downstream `OH-04` and `OH-06` surfaces avoid ad-hoc metadata duplication (addressing Friction Dossier items FR-12, FR-15, FR-53, CM-02, PL-05, and PL-06).

## 6. Absorbed Post-021 Invariants

- From `checkpoint-022`: `DV-031` SHA-256 non-equality proof, `DV-043` atomic `READY_FOR_AUDIT.json`, and `RP-230` tablet cell border cure.
- From `checkpoint-023`: domain-authentic fixture cleanup (zero `SYN-` prefixes across `packs/motor-t` and generators), `REL-008`, `SEP-001..002`, `SEP-MD-001`, and `BOUNDED-DISCOVERY-PERSONAS.md` (with 4 stale `r4-candidate` labels cleaned).
