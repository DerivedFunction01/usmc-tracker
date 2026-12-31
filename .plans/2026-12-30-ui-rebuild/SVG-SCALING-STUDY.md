# SVG Scaling Study

The owner's question: when a map is small and the user zooms in, everything in the SVG scales together, so borders and strokes grow thick and text grows with the map. Text has its answer (constant-size overlay labels). This study censuses the other element classes, prices the alternatives against the estate's own machinery, and recommends one form per class. The rule set stands in SPEC.md, section "SVG zoom form". The demonstration host is svg-scaling-study.html beside this file.

## 1. Census

The estate carries 298 pack SVGs. Element totals across the packs: 59,790 polygons (the projected hulls), 828 rects, 662 paths, 293 lines, 187 circles, 770 text elements, 44 dasharray attributes in 20 files, 11 patterns, 11 markers, and zero occurrences of vector-effect, use, symbol, or image. One stroke value dominates: 0.7 user units on 55,574 elements (the projector's hull stroke).

By surface:

- Scene plates (packs/motor-t/assets/plates/scenes, 7 files, authored): 167 text elements at font sizes 10 to 19, strokes 0.7 to 3, one grid pattern and one dimension marker per plate, one dashed utility line in the garage plate. Every plate carries the same furniture form: a title band, a basis badge, and a footer strip, all inside the SVG.
- Projected views (the standing projector, packs/motor-t/scripts/project_svg_views.mjs, drawing vehicle front/side/top views, bay tops, and yard sheets from OBJ geometry; template-built assets from motor_t_assets.mjs): hull paths at stroke 0.7 to 1 in small viewBoxes (a vehicle elevation stands 240 units wide). The winner's viewer symbol (the axonometric HMMWV) carries polygon strokes of 0.6 in a 640-unit viewBox.
- EAF authored views (94 files): 20,141 polygons at stroke 0.7, 138 text elements. No projector stands behind them; they are renditions standing as files.
- The winner's scaled surfaces: the Focus frame's floorplan (an inline copy of plt-mt-garage-floorplan.svg inside the kit MediaViewer) and the viewer's depictions. The Sheet in the winner is DOM tiles; the yard plate is its estate counterpart and takes the same rules.

Classes and what zoom does to them:

- Geometry fills (room and bay fills, hull fills): scale is correct. A fill carries area, not weight. No rule needed.
- Geometry strokes (walls, outlines, frame borders, hull outlines): the reader needs a constant hairline to light-outline weight. Standing behavior: a 3-unit wall in the garage plate renders 1.9 px at fit and 5.1 px at 4x zoom (measured, section 5); a hull stroke of 0.7 in a 240-unit viewBox renders about 1.5 px at fit width and about 6 px when the focus viewer zooms it 4x.
- Dimension lines and their arrowheads: the line is a measuring instrument, read at constant weight; the arrowhead is a symbol whose size is priced off the line's weight (markerUnits=strokeWidth). Standing: arrowhead height 5 px at fit, 18 px at 4x.
- Dash patterns (line-type conventions: the garage trench drain, egress and center lines in other plates): the rhythm is the meaning, read in screen space like a CAD line type. Standing: the drain's 10-unit dash renders 5, 10, 20 px across the demo zooms.
- Patterns: the estate's only pattern is the background grid (11 files). Its tile spacing is geographic (40 units, 2 m at the garage's 20 px per m) and must scale; its hairline weight must not. No hatching stands anywhere in the estate.
- Symbols standing in a map: none stand in the plates today (no use or symbol elements). The viewer's hotspot badge already stands as an HTML overlay in the winner. The class is priced before it arrives (rule 7).
- Text: 770 elements, at least one in every file. The owner's answer stands: overlay labels. Motor T plates already carry a companion inventory (plates/text/*.text_layer.json, spans with fractional positions), which is the overlay's data form for TM-derived plates.

One census observation: adjacent room and bay rects double-stroke their shared edges (two coincident 1.8-unit strokes), so shared edges read one weight class heavier than single edges. Under screen pricing the double draw persists; it is priced as drawn (rule 2 note).

## 2. Mechanism probes

Measured in the kit's Chromium target, renders at 1x and 4x (width scaling of an inline SVG, the MediaViewer's standing form), ink measured on the rendered pixels:

- Plain stroke, width 3: renders 3.0 px at 1x, 12.0 px at 4x.
- Stroke with vector-effect="non-scaling-stroke", width 3: renders 3.0 px at 1x, 3.0 px at 4x.
- Grid pattern whose content path carries the effect (tile 20, stroke 1): hairline ink coverage 0.5 at 1x, 0.5 at 4x, with tile spacing scaled 4x. Without the effect: 0.5 to 2.0.
- Dimension marker (markerHeight 16, on a line of stroke-width 2): plain, the arrowhead renders 30 px tall at 1x and 122 px at 4x. On a non-scaling-stroke line: 30 px at both. The marker prices off the stroke width, and the effect fixes that width in screen space, so the arrowhead holds.
- Dashed line (dasharray 12,6, stroke-width 4): plain, segments render 12 px at 1x and 48 px at 4x. With the effect: 12 px at both. Under the effect the dasharray renders in screen units.
- The limit, measured: under a CSS transform scale(4) on an ancestor, the effect is defeated (the same non-scaling line renders 12 px, its dash 48 px). The effect compensates the viewBox and layout scaling only. Rule 1 prices the zoom mechanism accordingly.

## 3. Alternatives, priced

A. Non-scaling stroke with screen-priced widths. Every stroked element carries vector-effect="non-scaling-stroke" and a stroke-width priced in screen px. Covers strokes, dash rhythm, dimension markers, and pattern hairlines (all probe-verified). Price: the projector and the asset builders emit the priced form, about 2 h (their stroke values already stand in one place per producer); a scripted restyle brings the standing authored files (scene plates, EAF views) to the same form, about 3 h including verification renders. Client cost: zero. Cannot do: text (scales regardless), and free-standing symbol geometry (a drawn glyph grows as geometry). Degradation outside the Chromium target is to today's behavior, never to broken geometry.

B. Constant-size overlay layer (labels and symbols). The client renders text and map symbols as HTML/SVG overlay at constant px, positioned from a per-plate inventory, riding the map's transform for position only. Price: the overlay renderer in the viewer and sheet surfaces, about 6 h; inventories: Motor T plates carry text_layer.json already; scene-plate inventories derive from their own text elements by the extraction the demonstration used, and EAF views likewise, about 2 h for the estate. Cannot do: anything inside the geometry (strokes, dashes, patterns); an overlay item always reads on top, which is right for labels and annotation symbols and wrong for a symbol that must hide behind geometry. The estate's overlay items are annotations, so the limit is accepted and named.

C. Level-of-detail renditions per zoom band. Each plate ships in 2 to 3 band renditions with band-priced weights; the client swaps at band thresholds. Price: about 6 h of generator and client work plus tripled plate storage and per-plate band QA. Limits: inside a band the weight still errs by up to the band ratio (2x at a band's edge), swaps pop visibly, and every future plate pays the multiplier. Rejected: alternative A is exact at every zoom for less.

D. Re-projection from source at the zoomed scale. The projector is JavaScript and could run at view time (about 8 h to productize: worker, caching, view state), producing a plate priced exactly for the current zoom. Limit: the scene plates are authored files with no source model behind them, so the surfaces that matter most (floorplans, the yard sheet) cannot be re-projected at all; the form would cover depictions only and leave the maps on the standing behavior. Rejected on coverage.

E. Raster plate with vector overlay. Plates render to images at band scales; the overlay (alternative B) carries labels and symbols. Price: about 3 h of render pipeline plus B's client cost. Limits: strokes bake at each band's weight (C's within-band error returns), vector export and print fidelity drop, and text baked into the raster still scales between bands. Rejected: it pays B's cost and keeps C's error.

F. Client counter-scale pass. On zoom change, script rewrites stroke-width, dasharray, and marker sizes across the SVG by the inverse zoom. Price: about 4 h. Works on authored plates, which A also does at restyle time. Limits: the pass mutates the DOM at zoom rates; hull files carry thousands of stroked polygons per file, so the pass runs against the largest files exactly where zoom is most used; and it duplicates A's effect with runtime risk. Retained as the fallback for a surface that cannot take A; none stands.

## 4. Recommendation

Adopt A for everything inside the geometry and B for everything that stands on it. Total adoption price about 13 h (A 5 h, B 8 h), no per-zoom runtime cost. The priced rule set stands in SPEC.md, section "SVG zoom form", rules 1 to 8: zoom by layout scaling only; geometry strokes screen-priced under the effect (wall 2 px, outline 1.5 px, dimension 1.25 px, hairline 1 px, utility 2.5 px); dash rhythms priced in screen px; dimension markers priced off the line's screen width; pattern spacing geographic with screen-priced hairlines; text out of the SVG into the overlay inventory; map symbols in the overlay at constant size, with the scale bar as the named hybrid (geometry scales, stroke and text under the other rules); hull strokes at the 1 px hairline price.

## 5. Demonstration

Host: svg-scaling-study.html. Subject: plt-mt-garage-floorplan.svg as shipped (standing) against the recommended form derived from the same file by script (texts extracted to the overlay inventory, strokes repriced and given the effect, furniture moved out of the zoom surface). Two anchors (the dimension row at user point 200,140; the bay row at 600,500), three zooms each (render scales 0.50, 1.00, 2.00 px per unit, stated as zoom 1x, 2x, 4x against the fit scale). Measures are screen px, ink coverage or run on the rendered pixels.

- Wall stroke, coverage: standing 1.9, 3.0, 5.1. Recommended 2.5, 2.4, 2.4 (price 2 px).
- Dimension line, coverage: standing 1.0, 1.7, 3.0. Recommended 1.5, 1.5, 1.4 (price 1.25 px).
- Dimension arrowhead, height: standing 5, 8, 18. Recommended 7, 8, 8 (price 7.5 px: markerHeight 6 times the 1.25 px line).
- Grid hairline, coverage: standing 0.1, 0.3, 0.8. Recommended 0.5, 0.5, 0.5 (price 1 px; the standing grid is near-invisible at fit and grows 8x in ink by 4x).
- Trench drain thickness, run: standing 2, 4, 8. Recommended 2, 2, 2 (price 2.5 px).
- Trench drain dash segment: standing 5, 10, 20. Recommended 10, 10, 10 (price: 10 px dash, 4 px gap, in screen units under the effect).
- Bay label ink height: standing 6, 10, 20. Recommended 7, 8, 8 (overlay at the plate's own 11 px).

At zoom 4 the standing form's drain reads as a heavy rope of 20 px dashes and its labels at 20 px ink height; the recommended form holds the fit-size reading at every zoom, which is the property the owner asked for: zooming in shows more map, not heavier map.
