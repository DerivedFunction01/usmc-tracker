# Iteration 1 — Coupled 2D plates: anchoring record

Three plates built (`plates.json` + one HTML surface per plate +
`index.html`): BAK-12 Figure 10, BAK-12 Figure 13 (cross-linked
pair), HMMWV Figure 144. Hotspots are normalized points on the
plate image per the plate contract, each anchored on the part the
printed callout's leader touches. Anchoring method: visual
grounding over the plate image, then verification by compositing
every marker onto the plate (`check-*.png`) and reading the
composites back. One anchor (Fig. 13 callout 1, a pin glyph a few
pixels wide) failed the read-back twice and was finally placed
by connected-component measurement of the glyph itself — the
record keeps that sequence because it is the anchoring method's
own lesson: grounding-model points are adequate at marker-disc
tolerance for drawn parts, and sub-disc glyphs need pixel
measurement.

## Anchoring verdicts

| Plate | Stated callouts | Anchored | Not anchored |
|---|---|---|---|
| PLT-SMK-BAK12-F10 | 9 (items 1–9) | 9 | 0 |
| PLT-SMK-BAK12-F13 | 7 (items 1–7) | 7 | 0 |
| PLT-MT-F144 | 11 (items 1–11) | 11 | 0 |

**Zero manufactured hotspots**: no hotspot exists for any
callout the source does not state. Figure 144's printed figure
carries callouts 12–22, which have no register rows in the Motor
Transport sample: they appear on the plate image with no marker
and no row, and the plate does not invent rows for them.

Per-callout notes:

- **Repeated instances.** Fig. 144 draws most hardware twice
  (both control arms) and Fig. 13 draws items 3 and 4 twice in
  the stack (quantity 2 each). One hotspot per callout anchors
  the clearest instance; the callout, not the instance, is the
  spatial unit.
- **Variant rows.** Fig. 144 callouts 4, 5, and 6 each carry two
  register rows (part-number variants). The marker is per
  callout; selecting it highlights both rows, and selecting
  either row highlights the callout. The row distinction is the
  part number, which is register data, not plate geometry.
- **Sub-part markers.** Callouts 6 and 8 are reached on the
  illustration through the printed sub-part markers *a and *b
  ("PART OF ITEM 6/8"); the hotspots anchor where those markers
  point (the arm body, the ball joint body). Stated on the plate
  rows so the indirection is visible, not hidden.

## Cross-plate link

PLT-SMK-BAK12-F10 ↔ PLT-SMK-BAK12-F13, rendered as a link on
both plate surfaces. Basis: each figure's MPL head names Figure
11 (Fairlead Unit Assembly) as a next higher assembly, and the
plan pairs Figure 13 as the sheave's linked second plate.
Acceptance form: from the Figure 10 plate, the Figure 13 plate
is one click; the reverse likewise.

## State on the plate's face

Each plate carries its grade and upgrade trigger on its face
(the meta block in each HTML surface and the record in
`plates.json`). State rendering follows the served data: BAK-12
rows state that no quantity or condition is held on this side;
HMMWV rows show the manual's quantity-per-figure and state
on-hand as **not stated** — the sample's blank rendered in its
own terms, never as zero.

## Task checks (acceptance)

Programmatic, both directions, every item: given a callout,
land on its row; given a row, land on its callout.
**60 assertions (30 items × 2 directions), all PASS** (run in
`build_plates.py`; a shared callout's variants check as one
spatial unit with two rows).

## Cost line — Iteration 1

Actuals: ~0.9 agent-hours (cropping, grounding, two anchoring
corrections on one glyph, surface build, verification
composites). Spend: $0.
