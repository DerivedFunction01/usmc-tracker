# AGENTS.md

Unified, pack-agnostic operations tracker with dual-target builds (`offline-file` single HTML + `hosted-web` API-backed) and zero external assistant-directory dependency.

## Single Canonical Gate

- Run `npm run check` (`node tools/gate/check.mjs --target .`) or `python3 scripts/gates/check.py --target .` before every release or claim of readiness.
- One gate runner, one scanner home, one registration form: `tools/gate/check.mjs` runs a `node --check` preflight over the gate's own `.mjs` files (no Python phase inside the JS runner), then every leg named in `tools/gate/registry.mjs` - **every** `.mjs` scanner recursively under `tools/gate/scanners/**/*.mjs` (including `data/` and `rendered/`) by discovery, the SDS set synced under `tools/gate/sds/scanners/` as the `sds-bundle` family, the blocking scanner decomposed one leg per gate, and the DV-041 internal legs; no carried Python legs remain (the registry's `RETIRED_PY_PORTS` record names the retired forms and their proofs). The records-branch density target runs as `node tools/gate/check.mjs --target . --records-target <records-branch checkout>`. The organization and per-family counts are stated in `docs/SCANNERS.md`.
- Test runners stay separate standard scripts: `npm run typecheck`, `npm run build`, `npm run build:hosted`, `npm run build:server`, `npm run test:workstate`, `npm run test:db`, `npm run test:roundtrip`, `node scripts/gates/e2e/playwright_loaded_gate.mjs`, and `node scripts/gates/e2e/playwright_surface_form_gate.mjs`.
- Zero waivers, zero allowlist padding, zero weakened rules, zero external assistant-directory dependency.

## Layout

- `src/core/`: domain logic and engines; `src/core/domain/` is the single model home (DV-038), `src/core/ports/` the port hooks and facades (the sole UI data seam).
- `src/shell/`: wiring only - the composition root (`App.tsx`), the destination model (`destinations.ts`), and the packs drawer; no components, panels, view surfaces, or styles.
- `src/ui/`: the component kit (`primitives/`, `layout/`, `media/`, `overlays/`), one token file (`tokens.css`), and the five family sheets (`primitives.css`, `layout.css`, `media.css`, `overlays.css`, `views.css`); every view composes from the kit's five molecules (FilterBar, DataTable, the split-pane Inspector, SectionTabs, and the kit status/empty forms).
- `src/views/`: destination surfaces grouped by family (`audit/`, `find/`, `handoff/`, `inspect/`, `plan/`, `record/`, `Home.tsx`).
- `packs/<pack_id>/`: isolated data packs (zero pack names outside `packs/<pack_id>/`); standing packs: `common`, `eaf`, `generic-structures`, `motor-t`.
- `server/`: backend API server (`build:server` -> `server/dist/`).
- `tools/gate/`: recursive `.mjs` scanners + the leg registry (`registry.mjs`) + unified fail-closed `check.mjs`.
- `scripts/gates/`: the `check.py` delegator to the JS runner + the Playwright E2E harness and its JS builders; no Python scanner stands (every ported family's JS form stands in `tools/gate/`).
- `docs/`: `AGNOSTICISM.md`, `LAYOUT-PROPOSAL.md`, `MAKING-PLAN.md`, `MAKING-PLAN-PART2.md`, `OH-01-LAYER-BOUNDARIES.md`, `RELEASE-PROMOTION.md`, `REPO-LAYOUT.md`, `SCANNERS.md`, `SE-CHECKLIST-INTEGRATION.md`, `loop-flow.md`, `personas.md`, `roles.md`, and the `instances/` and `qa/` homes.
- `skills/`: synced `spec-driven-starter` skills (see below).

## Synced Skills (`skills/`)

- `skills/coding/`: `coding_compaction`, `coding_implementation`, `coding_plan`.
- `skills/design/`: `asset_modeling_qa`, `ppt_design`, `svg_graphics`.
- `skills/research/`: `bounded_discovery`, `deep_research`, `meta_analysis`, `persona_discovery`, `research_basis_before_landing`, `retrospective_analysis`, `scoped_open_research`, `source_verification`.
- `skills/review/`: `autonomous_improvement_loop`, `code_quality_review`, `component_gap_detection`, `correction_loop`, `harsh_ui_critic` (with its census modules), `instance_extension`, `pillar_breadth_audit`, `skill_authoring`.
- `skills/loop_design/`: `loop_design` (programme-adopted on dev; stands at the flat path).

## Hard Rules

- Keep `RELEASE-MANIFEST.json` regenerated from live builds; `release-manifest-freshness.mjs` fails closed on stale byte sizes or SHA-256 digests.
- Enforce `UI-BAN-EMDASH-MIDDOT-PIPE` (zero em-dash, en-dash, middot, or pipe UI separators).
- Do not modify frozen checkpoints, `workhorse-core`, or self-promote candidates. Stage `READY_FOR_AUDIT.json` strictly last.
