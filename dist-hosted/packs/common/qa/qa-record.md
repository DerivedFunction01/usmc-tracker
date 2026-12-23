# Fastener asset class — QA record

Contract: the asset_modeling_qa skill (starter instrument). The builder never grades; every visual verdict below comes from a blind critic given the class contract and renders only. Mesh internals are instrument-owned: the starter mesh gate and the generator's verification, not eye judgement.

## Instrument boundary

- Starter gate (mesh_quality_gate.py, hand_tool class) over all six OBJs: STATUS=pass, P0=0, P1=0. Twenty P2 GEOM-OVERLAP-001 notes, all sibling-group bounding-box nesting on single watertight solids (groups are contiguous sections of one solid). Carried below as open P2s, not waived.
- Generator verification per class (last full run): 0 degenerate faces, 0 non-manifold edges, 0 winding conflicts, positive signed volume, bounding box equal to contract dimensions within 0.2 mm. Mesh counts: BUTN-TORX 674v/1344f, FLAT-SLOT 363v/722f, HEX-BOLT 578v/1152f, HEX-NUT 432v/864f, PAN-PHIL 530v/1056f, SOCK-CAP 446v/888f.
- Thread form is a parameter (thread_pitch_mm) on every class, not modelled geometry; critics were told and did not grade it.

## Critic passes

### Pass 1 — full class, six-cell render sheets

- FST-HEX-BOLT: passed.
- FST-HEX-NUT: passed.
- FST-FLAT-SLOT: partial — CRIT-P2-1 (slot walls/width).
- FST-PAN-PHIL: blocked — CRIT-P1-4 (Phillips recess rendered circular), CRIT-P2-2 (conical pan underside).
- FST-SOCK-CAP: blocked — CRIT-P1-1 (hex socket rendered circular).
- FST-BUTN-TORX: blocked — CRIT-P1-2 (Torx recess rendered circular), CRIT-P1-3 (head biconical, not domed).
- Root cause of the P1 class: the first build's polar heightfield caps displaced grid vertices by a depth function, so recess outlines followed the polar rings and read as circles. The SVGs drew the correct outlines throughout; the critic held that parity with the build's own derivatives is not fidelity.

### Rebuild round 2

Exact prismatic recesses (polygon walls, floor fan, zipper annulus top face) for Phillips, hex socket, and Torx; button head re-profiled as a true spherical dome over a flat bearing underside, socket mouth on the dome surface; pan underside flattened to a bearing face with a short fillet; slot given tailored heightfield rings.

### Pass 2 — closure of pass 1 findings

CRIT-P1-1, CRIT-P1-2, CRIT-P1-3, CRIT-P1-4 and CRIT-P2-2 closed. PAN-PHIL, SOCK-CAP, BUTN-TORX raised to passed. CRIT-P2-1 standing. No regressions, no new findings.

### Pass 3 — CRIT-P2-1 re-grade

Top-view half closed (slot edges on constant rows, width 24–25 px rim to rim). Side-elevation half standing: notch measured 18 px at the head face narrowing monotonically to 12 px at the floor. Cause found by the builder: the slot build's cone zipper triangles leaned into the channel's projection; floor-level rim points were carried at top radius instead of the floor-level cone radius.

### Rebuild round 3 — FST-FLAT-SLOT only

True frustum construction: lower cone band to a single shared floor-level boundary loop (circle samples at cone radius 3.83 mm plus the four chord corners), upper cone patches zippered between that loop's arcs and the rim arcs with wall/cone intersection segments as side edges, wall planes exactly at z = ±0.6 mm, floor rectangle clipped at the chord plus exit segment fans over the shared loop. Builder instrument check after rebuild: 0 faces intrude into the channel void box; wall z-values exactly ±0.6 mm; generator verification and starter gate clean; full-tree regeneration byte-identical.

### Pass 4 — CRIT-P2-1 closure re-grade

CRIT-P2-1 closed, both halves. Side elevation: notch 18 px wide at every row from head face to slot floor (23/23 rows), walls parallel, face-to-floor delta 0 px. Top view confirmed without regression (23 px gap at both rim ends, edges straight). Regression sweep on FST-FLAT-SLOT: identity, proportions, placement all pass; no new findings. Standing findings after this pass: P0=0, P1=0, P2=0. Class verdict recomputed: passed.

## Final per-class verdicts

| Class | Verdict | Basis |
| --- | --- | --- |
| FST-FLAT-SLOT | passed | Pass 4 closure, CRIT-P2-1 closed |
| FST-PAN-PHIL | passed | Pass 2 closure, CRIT-P1-4 and CRIT-P2-2 closed |
| FST-HEX-BOLT | passed | Pass 1 |
| FST-SOCK-CAP | passed | Pass 2 closure, CRIT-P1-1 closed |
| FST-BUTN-TORX | passed | Pass 2 closure, CRIT-P1-2 and CRIT-P1-3 closed |
| FST-HEX-NUT | passed | Pass 1 |

## Open items carried visibly

- Twenty P2 GEOM-OVERLAP-001 gate notes (sibling-group bounding-box nesting on single watertight solids). Instrument fact, not a visual defect; carried as open P2s in this record.
- FST-BUTN-TORX modelled maximum material height is 2.64 mm: the socket mouth truncates the dome apex. The source records dimensions_m.h = 0.0186 with a form note; 2.9 mm is the ISO nominal un-recessed dome height.

## Uninspected zones (named by the critics, not graded in any pass)

- Head undersides and bearing faces, seen only in elevation silhouette.
- Recess depths, not measurable from orthographic renders.
- Rear elevation, the remaining perspective quadrants, light/dark polarity variants, and a consuming-viewer load check: not in the six-cell sheets.

## Evidence

- Render sheets: packs/common/qa/renders/fst-*-sheet.png (six cells each: top down-axis, front elevation, side elevation, perspective 3/4 clay, wireframe 3/4, head top close-up; orthographic cells are true 2D painter projections).
- Gate report: packs/common/qa/mesh-gate-report.json.
- Per-class generator verification: geometry_ref.mesh_verification inside each .param.json.

## Gate re-run on the cured instrument (2026-12-23)

The original gate numbers above were issued by the starter mesh gate carrying the off-by-one defect in its sibling-overlap block (group bounding boxes computed from shifted vertex indices). The gate was cured at the spec (starter 18b6134) and the cured script now stands in-tree in usmc-tracker (origin main 813a47e, skills/asset_modeling_qa/scripts/mesh_quality_gate.py, byte-identical to the starter's). This re-run is the gate leg only; the blind-critic visual verdicts above stand as they are.

Re-run form: mesh_quality_gate.py (cured, in-tree at 813a47e), hand_tool class, LOD 0, over all six OBJs. Result: STATUS=pass, exit 0, P0=0, P1=0, P2=6. The twenty P2 GEOM-OVERLAP-001 notes carried open above restate to six on the cured gate; fourteen of the twenty were artifacts of the indexing defect. Per class, buggy gate to cured gate: FST-BUTN-TORX 4 to 2, FST-FLAT-SLOT 6 to 1, FST-HEX-BOLT 1 to 0, FST-HEX-NUT 1 to 1, FST-PAN-PHIL 4 to 1, FST-SOCK-CAP 4 to 1.

The six standing P2 notes are the genuine sibling-nesting cases on single watertight solids: drive recess inside head on FST-FLAT-SLOT, FST-PAN-PHIL and FST-SOCK-CAP (one each); drive recess against head and against head_top on FST-BUTN-TORX (two; the head against head_top and head against shank pairs the buggy gate also reported no longer convict); bore inside head on FST-HEX-NUT (one). They remain carried as open P2s, as before, restated at the cured count of six. Mesh metrics are unchanged from the original run (identical vertex, face and group counts and topology fingerprints per class; no clone clusters). Cured gate report: packs/common/qa/mesh-gate-report-cured.json. The original report (mesh-gate-report.json) stands as issued, superseded in its P2 counts by this section.
