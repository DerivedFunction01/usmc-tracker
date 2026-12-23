# Iteration 2 — Layered 2D forms

Same three plates as Iteration 1, rebuilt as layered forms
(`<plate>-layered.html`): source raster, traced vector,
callouts, and state overlay as independently toggleable layers
over **one shared selection state** — toggling any layer, or
switching the base form between raster and trace, re-renders
from the same selection variable and cannot lose it. Hotspot
coordinates are Iteration 1's, unchanged: the layers share the
geometry, which is what makes the selection layer-independent.

## Tracing verdict per figure

Tooling: potrace and Inkscape are absent on this machine;
vtracer 1.0.0 (binary spline mode) ran in a local venv. Fidelity
measured by rasterizing each SVG back at plate size and
comparing dark-pixel sets against the source (IoU; precision =
traced pixels that are source-dark; recall = source-dark pixels
the trace keeps).

| Figure | SVG size | Paths | IoU | Precision | Recall | Verdict |
|---|---|---|---|---|---|---|
| BAK-12 Fig. 10 | 487 KB | 1,134 | 0.650 | 0.683 | 0.932 | Usable as a layer. Lines survive (recall .93); strokes render thicker than drawn (precision .68) |
| BAK-12 Fig. 13 | 120 KB | 296 | 0.645 | 0.724 | 0.855 | Weakest trace. The source is a soft photocopy-grade scan; faint lines drop (recall .86) and the lower bearing/seal pair partially breaks up. Every callout numeral and part shape stays legible on a read-back render. Layer only, never the base |
| HMMWV Fig. 144 | 338 KB | 755 | 0.780 | 0.822 | 0.938 | Best trace — bold dealer-scan line art. The dealer's grey watermark partially traces with it, one more reason the trace is a layer over the source, not a substitute |

The plan's expected failure — a trace that blobs fine detail —
did not occur at a level that breaks selection, because
selection never rides the trace: it rides the shared hotspot
coordinates over whichever layers are visible. The layered form
for scan-grade sources is therefore: **raster as the base,
trace as an optional layer**, with the per-figure numbers above
as the standing quality record. The untraced fallback form the
plan names (raster + vector overlay layers) is what ships when
a trace scores materially worse than these; no smoke figure
needed it.

## State overlay

The overlay renders served state at each callout in its own
terms: BAK-12 chips read "state not held"; HMMWV chips read
"on hand: not stated". **Acceptance: the overlay shows the
Motor Transport sample's non-computable on-hand as not stated,
never as zero — PASS by construction and by the chips' text.**

## Perspectives

Neither manual carries a second perspective of a smoke
assembly as its own figure (TO -4 draws the sheave assemblies
only in Figures 10 and 13; the -24P draws Figure 144 in one
view). The plan's perspective clause is conditional on the
manual carrying them, so there is nothing to switch between;
the exercised switch is the layer set, and selection
preservation is proven across it. No perspective was
manufactured to fill the gap.

## Cost line — Iteration 2

Actuals: ~0.5 agent-hours (tooling install, tracing, fidelity
measurement, layered build, read-back renders). Spend: $0.
