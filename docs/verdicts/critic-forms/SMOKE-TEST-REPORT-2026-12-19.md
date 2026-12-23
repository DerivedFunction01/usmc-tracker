# Spatial representation smoke test — report

Iterations 0–4 of SPATIAL-REPRESENTATION-PLAN.md, executed on
the plan's two fixed subjects (BAK-12 sheave assemblies, TO
35E8-2-5-4 Figures 10 and 13; HMMWV Figure 144). Total cost:
**~3.9 agent-hours, $0 spend** (no asset purchased; the one
purchase the plan prices is an owner act and was not taken).
No iteration hit its pre-declared fail form; two legs produced
honest negatives, recorded below rather than re-scoped.

## Findings first

1. **The mapping layer (Rung 0) is a legitimate resting state
   for both subjects.** Built before any representation
   (Iteration 0.5, 121 links), it closes its reconciliation
   exactly — depicts 32/32, documents 32/32, evidences 0/32
   with all 32 items in the evidences queue — and it passes
   the Iteration 4 fallback check: every task in the battery
   completes on the mappings alone.
2. **Locate is fully answered at Rung 1 for both subjects,
   and no higher rung buys locate speed.** All 27 stated
   callouts anchored with zero manufactured hotspots; the
   coupled plates complete both directions for every item.
   Rung 2's layers and Rung 3's node queries tie Rung 1 at one
   hop per locate task.
3. **Where-used is a mapping-layer task, structurally.**
   Plates answer their own figure completely and cross-figure
   where-used partially (one NHA via a link basis) or not at
   all. A mode set that dropped Rung 0 would lose where-used.
4. **Identify-in-hand is unserved by every rung on held
   media** — it is a coverage property, not a representation
   property. The only held photograph class depicts systems,
   not parts; the evidences queue (32/32 smoke items) is the
   gap and the photo sweep is its cure.
5. **HMMWV 3D fails at the free tier.** The no-account
   community asset is one fused mesh (8,148 triangles, one
   node): navigable for orientation, not segmentable to the
   Figure 144 group, and cutting it would manufacture the
   segmentation. The segmentable tier is behind the priced
   purchase ($10–$199 class), an owner act, not taken.
6. **BAK-12 3D exists and is selectable, and earns its place
   only as a training form.** The bounded builds (9–10 named
   callout nodes per assembly, ~1,000 triangles, ~13 KB,
   proportions measured from the illustrations) answer locate
   at the same one hop as the plates. Their named non-locate
   task is assembly-order orientation for the exploded stack.

## Ruled mode set — BAK-12 (sheave assemblies)

| Mode | Form / grade | Cost (measured) | Upgrade trigger | Tasks covered |
|---|---|---|---|---|
| Rung 0 media mappings | Records over the TO -4 PDF, its text extraction, and the seed; grade: documents/depicts as linked | 0.25 h to build for both subjects; zero asset weight | The gated ETIMS copy and the photo sweep land as further linked artifacts | Locate (2–3 hops), where-used (full), identify at system level |
| Rung 1 coupled 2D plate (Figs 10 + 13, cross-linked) | Raster plates from the held TO; grade: **proxy** (analogue system's IPB, fenced as such) | ~0.45 h for the two plates; 51–133 KB per surface | The M31's own 51-5FAA IPB replaces each plate under the same plate_id (redesign); callouts re-anchor | **Locate-sufficient — the diagram locate mode (1 hop)**; plate-to-plate navigation |
| Rung 2 layered 2D | Raster base + vtracer trace layer + state overlay; trace IoU 0.65 / 0.65 per figure (layer-grade, never base) | +~0.25 h; SVGs 120–487 KB | A cleaner source scan re-traces; state overlay populates when state is held | Locate (1 hop); **named non-locate task: the state overlay surface** for custody/count work at the plate |
| Rung 3 scoped 3D | Primitive GLBs, proportions measured from the illustrations; grade: asset-visual, illustration-derived, no dimensions claimed | 0.6 h build (cap 1.5); ~13 KB per assembly | A dimensioned source (OEM CAD via procurement, or gated capture) replaces the primitives | **Named non-locate task: assembly-order training/orientation** on the exploded stack. Not in the set for locate |

Locate-sufficient modes: Rung 0 (text-form) and Rung 1
(diagram form). Build order held: both precede every other
mode.

## Ruled mode set — HMMWV (Figure 144)

| Mode | Form / grade | Cost (measured) | Upgrade trigger | Tasks covered |
|---|---|---|---|---|
| Rung 0 media mappings | Records over the Fig. 144 chunk PDF, the traced-plate link, and the listing link | shared with the BAK-12 build above | Photo sweep of the unit's own vehicles; GCSS-MC records gated-side | Locate (2 hops), where-used, identify at system level |
| Rung 1 coupled 2D plate | Raster plate from the public per-figure PDF; grade: **own**, rendition defect recorded (dealer watermark) — CURED by the HMMWV media census harvest: the complete clean TM is held and the plate re-anchors on the clean rendition under the same PLT-MT-F144; anchors cite p. 532 of the harvested PDF (the mirror's anchors cite p. 531, which renders blank) | ~0.45 h; 269 KB surface | Satisfied: the clean full-TM page replaced the rendition under PLT-MT-F144 | **Locate-sufficient — the diagram locate mode (1 hop)**, callouts 1–11 (the sample's register scope; printed callouts 12–22 carry no register rows in the sample and no hotspots were manufactured for them) |
| Rung 2 layered 2D | Raster base + trace (IoU 0.780, the best of the three figures) + state overlay ("on hand: not stated", never zero) | +~0.25 h; SVG 338 KB | Clean scan re-traces; on-hand populates from held counts | Locate (1 hop); **named non-locate task: the state overlay surface** |
| Rung 3 — NOT in the set | Free community asset: fused, unsegmented; grade: asset-visual | $0 spent; 557 KB asset | **Owner purchase** of a parted marketplace model ($10–$199) + 0.5–1 day segmentation, or a gated technical source | Orientation only at this tier, and photography serves it as well; no rung task passes in-mode (LOC-2 FAIL, degrades to Rung 1) |

## Three-number comparison (locate time, identify time, cost)

Times are the Iteration 4 battery's: hops per task (machine
latencies were 0–191 ms in all cells and discriminate
nothing; completion is stated with the time). Locate and
identify are separate classes throughout.

**BAK-12**

| Mode | Locate | Identify | Cost |
|---|---|---|---|
| Rung 0 | 2–3 hops, completes incl. where-used | 1 hop, system level only | 0.25 h (both subjects) |
| Rung 1 | 1 hop | does not complete in-mode | ~0.45 h + ~0.2 MB |
| Rung 2 | 1 hop | does not complete in-mode | +0.25 h + 0.6 MB |
| Rung 3 | 1 hop | does not complete in-mode | 0.6 h + 26 KB |

**HMMWV**

| Mode | Locate | Identify | Cost |
|---|---|---|---|
| Rung 0 | 2 hops, completes incl. where-used | system level only (class-wide gap) | shared |
| Rung 1 | 1 hop | does not complete in-mode | ~0.45 h + 0.3 MB |
| Rung 2 | 1 hop | does not complete in-mode | +0.25 h + 0.3 MB |
| Rung 3 (free) | FAILS in-mode; 2 hops via degradation to Rung 1 | does not complete in-mode | $0; segmentable tier priced at $10–$199 + 0.5–1 day, not taken |

**Fallback timings** (mappings alone, the same battery):
LOC-1 PASS 2 hops · LOC-2 PASS 2 hops · WU-1 PASS 3 hops ·
WU-2 PASS 2 hops · ID-1 PASS 1 hop (system level). No task
failed on the fallback; the plan is not sent back to
Iteration 0.5.

## Method revisions the test taught (PROPOSED — not applied)

1. **Iteration 4's timing method:** add hop count and
   completion as first-class measures beside time.
   Machine-executed timings at smoke scale are all sub-second
   and discriminate nothing; hops and completion carried
   every distinction this battery found.
2. **Iteration 0 census:** if identify tasks are in the
   battery, the census must name a part-level photograph per
   subject or record the identify class as system-level only
   before the battery runs — otherwise Iteration 4 discovers
   at evaluation time what the census could have stated.
3. **Task scoring:** score tasks against the mode SET, with
   per-mode completion recorded. Where-used and identify are
   set-level properties (Rung 0 answers them); scoring them
   per-mode marks every representation down for a structural
   fact the method already knows.
4. **Iteration 1 anchoring:** grounding-model points are
   adequate at marker-disc tolerance for drawn parts;
   sub-disc glyphs (the Fig. 13 spring pin) need pixel
   measurement (connected-component centroid). State both
   methods and the tolerance in the anchoring step.
5. **3D candidate grading:** for free assets, segmentability
   is knowable at census time (load the file, count
   geometries/nodes). The census grade should state
   fused-vs-parted before Iteration 3 spends on it.
6. **Plate records from partial samples:** a plate built from
   a register sample that covers part of a printed figure
   (Fig. 144: items 1–11 of 22) carries the sample-scope
   statement on the plate record itself, not only in the
   census.

## Products

- `iteration-0/census.md` — every input graded, both subjects
- `iteration-0.5/mappings.csv` (121 links) + `coverage.md` —
  reconciliation closed, no third state
- `iteration-1/` — three coupled plates (HTML + `plates.json`),
  anchoring record, marker verification composites
- `iteration-2/` — three layered forms, SVGs, tracing verdicts
- `iteration-3/` — two BAK-12 GLBs, the community HMMWV GLB,
  `viewer.html` (selection parity + degradation), leg records
- `iteration-4/` — task battery (`run_tasks.py`,
  `task-results.json`), evaluation record, the identify-task
  photograph

## Open items this pass leaves, by design

- The 3D viewer's in-browser run is unverified from this seat
  (GLB structure verified programmatically; open `viewer.html`
  over HTTP to complete the check).
- The HMMWV purchase decision and the gated-side inputs
  (51-5FAA IPB, ETIMS copies, the photo sweep that empties the
  evidences queue) are unchanged by this pass and stand as
  recorded in the plan.
