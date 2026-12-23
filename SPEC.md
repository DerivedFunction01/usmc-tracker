# EAF / M31 Inventory Tracker - Spec-Driven Contract (`checkpoint-037`, G-C4 v3.28.0-cp037-rc1)

This repository is **completely self-contained**. Assume no external branch, sibling repo, or prior conversation context exists. Every architectural decision, domain boundary, hard constraint, and verification gate lives inside this repo and is anchored here.

## Spec Index

| File | Purpose |
| --- | --- |
| [`specs/contract.json`](specs/contract.json) | Machine-checkable contract: version, build targets, 4 edge ports, non-negotiables, privacy exclusions, asset counts, and executable gate commands. |
| [`specs/invariants.md`](specs/invariants.md) | Hard invariants (compile-time `__BUILD_TARGET__` isolation, zero CDN, zero VBA, `<10 MiB` offline HTML, WCAG AA / NVG polarity contrast, 390px 0px overflow, LOD 0 to 3 fastener ban, privacy exclusions, zero PAR-12 OBJs). |
| [`specs/acceptance-gates.md`](specs/acceptance-gates.md) | Exact verification gates (`npm run verify`) and the mandatory cold-agent change workflow (`spec update -> implement -> verify -> blind critic -> checkpoint`). |
| [`ADAPTER-BOUNDARY.md`](ADAPTER-BOUNDARY.md) | Ports & Adapters contract (`src/adapters/`), dead-code elimination rules, and Node/Vercel backend boundary (`server/`, `api/index.ts`, `vercel.json`). |
| [`AGENTS.md`](AGENTS.md) | Concise onboarding map for autonomous/cold agents entering this repo with zero prior context. |
| [`README.md`](README.md) | Quickstarts for (a) offline `file://` single-file HTML + `.zip` pack loader and (b) hosted web / Vercel deployment + local Node API server. |

## 1. Product Scope & Core Domain

1. **MOS-Agnostic Inventory & Accountability**: Generic data model and UI scoped explicitly by `mosId` (`EAF`, `MOTOR_T`, etc.) so storage keys, asset packs (`packs/<mos>/`), and exports never bleed across MOS namespaces.
2. **Work Packages DAG** (`src/shell/wp/`): Composable directed-acyclic-graph sub-packages with 4 authoring paths, parametric scaling, pool contention checks, and `GO / AT-RISK / NO-GO` roll-ups linked to MMP and spatial nodes.
3. **MMP Tasks Kanban & Calendar / `.ics`** (`src/shell/mmp/`): Maintenance Management Plan tasks, Teams-style Kanban status transitions with sign-off initials, node exception overlays (`OVD`/`HOLD`), and offline `.ics` calendar import/export.
4. **Zero-VBA Locked OOXML `.xlsx` Round-Trip** (`src/shell/io/`, writer in `src/core/domain/`): Client-side OOXML `.xlsx` writer (`xlsxWriter.ts`, `xlsxTemplates.ts`) and round-trip staging/reconciliation with zero macros (no `.xlsm`, no VBA).
5. **4-Layer Integrity & Wave A Operations** (`src/core/waveA/`, `src/shell/waveA/`): Triage Inbox, FSMAO Audit Packet, Custody & Turnover tracking, and Print Studio with deterministic SHA-256 canonicalization (`server/src/store.ts` recursive `canonicalizeValue()`).
6. **Scoped Reference Packs** (`packs/eaf/`): Self-contained plain-text spatial assets (`.obj` 3D meshes and XML-valid `.svg` 2D schematics/diagrams under `assets/{clusters,obj,q3c,q4}/`); the pack's own `manifest.json` owns the standing asset counts (`entry_count`, `format_counts`).

## 2. Dual-Target Architecture

- **`offline-file`** (`npm run build`): Produces `dist/tracker-app.html`, a single self-contained HTML file runnable directly from `file://` on restricted government PCs. Tree-shakes all `hosted-web` code out at compile time via `__BUILD_TARGET__ = "offline-file"`.
- **`hosted-web`** (`npm run build:hosted` + `npm run build:server`): Produces `dist-hosted/{tracker-app,index}.html` plus the compiled Node/TypeScript API server (`server/dist/`) and thin Vercel serverless wrapper (`api/index.ts`, `vercel.json`).

## 3. Source of Truth Rule

When code, docs, or comments disagree, update the spec (`SPEC.md` + `specs/*`) **first** within the same change, then align implementation and re-run `npm run verify`.
