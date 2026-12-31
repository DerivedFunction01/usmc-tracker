# UI Rebuild Spec

Locked specs for the rebuild. Each feature is built against this spec and the further spec the owner locks for it.

The winning mockup form the rebuild reproduces is mockup-hybrid-final.html (the pick: MOCKUP.md section 10).

## Shell layout

The shell takes the VS Code workbench layout:

- Title Bar: menu, Command Center, layout controls, window buttons.
- Activity Bar down the left.
- Primary Side Bar.
- Editor Area: tabs, breadcrumbs, content.
- Panel under the editor: the selection strip, carrying the selected item's datasheet and parameters, persistent across views. VS Code carries Problems, Output, and Terminal in this position; the hybrid repurposes it.
- Secondary Side Bar.
- Status Bar across the bottom.

Settings stand on the Activity Bar's bottom edge. The target is desktop or tablet only; there is no mobile or below-desktop form.

The Settings surface's sections are application preferences, Packs (pack management and intake), and Import/Export: the owner's ruling (2026-12-31). The pack component in the Status Bar carries status only; pack management stands in Settings.

The shell's bars carry one priced edge inset: space-4 (16px) at both ends of the Title Bar and the Status Bar (the edge census and cure: MOCKUP.md section 12.2). A borderless glyph at a smaller inset reads as no inset at the corner; the rule is the shell's, not the element's.

## Content model

The frame is VS Code's; what the regions hold follows ETC Eos's content model. The regions hold live views onto the one population of items, not destinations.

The Editor Area's tabs are displays of the population, each a format of the same data:

- The dashboard display: the population's standing state at a glance, live (the channel summary and playback status analogue).
- Table and grid formats of the same population.
- The spatial sheet: items laid out as they physically sit, live status on each object, selection made from the sheet (the magic sheet analogue).
- The 3D view: the population and its setting in 3D, live-linked to the same data (the Augment3d analogue). It is a display among displays, never a separate picture or a separate data path.

The Panel is the selection strip, in Eos's CIA role: the selected item's datasheet and parameters, persistent across views, standing whichever display is in front. The command and search function does not move into the Panel; it stays in the Title Bar's Command Center.

Density is a display's own control: how much of the population a display shows is set on the display, so a surface never has to show everything at once. Its standing form is an icon dropdown in the display's search row: an icon-only trigger (tooltip naming it) whose glyph's state form shows the standing level, opening the levels as a dropdown; a standalone density row is a defect. A display with no search row prices the placement with the display; the expected form joins the frame's existing control row (MOCKUP.md section 12.5). The search row composes as: the row's controls stand at their priced widths and never shrink, and the search field takes the row's remaining width with no standing empty span; the field's floor is priced, the field yields to its floor as the row narrows, and the row wraps between units only below the floor (MOCKUP.md section 12.7).

## Workspace frames

The Editor Area's interior is a frame workspace, on Eos's workspace model: a workspace divides into frames (Eos allows up to 16), each frame holds tabs with one display per tab, the user edits the frame layout and drags tabs between frames, and a snapshot saves the whole arrangement (frames, fronted tabs, sizes).

- The Editor Area divides into frames the user arranges, splits across and down. Each frame carries its own tab bar and holds any display (dashboard, table, grid, spatial sheet, 3D view, focus view). Displays are assignable to any frame; they are never destinations, and no display stands mutually exclusive with another: what stands together is the arrangement, not a route.
- A frame's content stands inset from the frame's edges by one form: the frame content padding (space-2) on every frame. No frame content stands flush on a frame edge.
- The Title Bar's layout controls are where frame layouts and snapshots live: a snapshot saves the full arrangement and recalls it.
- The fixed chrome stands: Title Bar, Activity Bar, the Panel selection strip, and the Status Bar. Whether the side bars are fixed regions or themselves framable is an open axis, graded in the mockup set, not a settled point.

## Selection focus viewer

A viewer bound to the standing selection stands in the hybrid, on the pattern the reference systems share (Eos with Augment3d, CAD, Unity): the selection is global, a viewer frames the selected thing's depiction, and a data surface carries its properties.

- Selecting an item in any display (dashboard, table, grid, spatial sheet, 3D view, search) points the viewer at that item's depiction, framed at focus zoom: on its portion of a parent rendering, or on its place in the 3D scene. Selecting in the viewer selects in every display. One selection stands across the shell, both ways.
- The viewer is depiction-agnostic: whatever the pack carries for the item (elevation, axonometric, photo, 3D) is what stands framed.
- The viewer pairs with the Panel: the Panel carries the item's data, the viewer carries its depiction.
- The viewer's own control set: Mode (3D perspective, or 2D plan/elevation of the same model; the switch changes depiction dimension, never data); Framing (frame the selection, or frame all: zoom extents); Visibility (the selection shown in context, the selection isolated with only it displayed, or the selection hidden). The groups stand in icon form with tooltips (the quick-toolbar form): glyphs and names priced in MOCKUP.md section 12.4; the standing state reads from the group's state fill with no text standing. Zoom to the selection is the standing focus behavior. Framing keeps the surrounding scene as context by default; isolate is the viewer's own control, not a separate display.

## SVG zoom form

SVG maps and depictions zoom under a priced form (census, mechanism probes, alternatives, and the demonstration stand in SVG-SCALING-STUDY.md). Zooming in shows more map, not heavier map: geometry scales, weight and annotation hold at their screen prices.

1. Zoom mechanism: the viewer zooms by layout scaling (the SVG's rendered size, or its viewBox window for pan and zoom). A CSS transform scale on the SVG or any ancestor is forbidden on a zoom surface: it defeats the stroke compensation below (measured).
2. Geometry strokes: every stroked element in a plate or depiction carries vector-effect="non-scaling-stroke" with stroke-width priced in screen px by class: wall 2, outline 1.5, dimension 1.25, hairline 1 (grids, hull outlines), utility 2.5. Producers emit the priced form; standing plates take a scripted restyle to it. Shared edges drawn twice (adjacent room rects) price as drawn.
3. Dash rhythms price in screen px in the dasharray itself; under rule 2's effect the rhythm renders in screen units at every zoom. Line-type meaning never rides a user-unit dash.
4. Dimension markers keep markerUnits=strokeWidth (the default), so an arrowhead's screen size prices off its line's screen width (markerHeight times the priced width; the garage dimension arrow stands at 7.5 px).
5. Patterns: tile spacing stays in user units (it is geographic and scales); pattern content strokes take rule 2's form, so the grid's hairline holds at 1 px at every zoom.
6. Text stands out of the SVG: map text renders in the constant-size overlay label layer, positioned from the plate's text inventory (Motor T plates carry the inventory as text_layer.json companions; scene plates and EAF views gain the same inventory from their own text elements). Plate furniture (title band, basis badge, footer lines) is frame furniture, rendered by the frame outside the zoom surface, never inside the plate.
7. Symbols standing in a map join the overlay layer at constant size (the viewer's hotspot already stands there). A symbol that is scene geometry scales as geometry, its strokes under rule 2. The scale bar is the named hybrid: its geometry scales (it encodes distance), its stroke takes rule 2, its text takes rule 6. The north arrow is an overlay symbol.
8. Depiction hulls (projected vehicle and structure views): hull strokes take rule 2 at the 1 px hairline price. At fit the hull reads as silhouette and hairline; at focus zoom the hairline holds instead of thickening.

## Input and navigation

Keyboard shortcuts are dropped. The search bar (the Command Center) carries finding and navigating. When search is built, its providers pull slices on demand and never build eagerly from the whole population.

A side bar never scrolls with the page. It scrolls only internally when its own child nodes overflow it. The kit carries a designed scrollbar form, not the default scrollbar.

A chrome component never repeats the standing title's text. The pack component carries status only, and a name stands in exactly one place.

## Responsive row

A narrowing tabular surface chooses: horizontal scroll,
or the fold. The wrapped compressed middle (text
breaking inside a squeezed column because neither was
chosen) is the defect itself, not a third option; a
surface standing in neither state convicts. Every
tabular surface carries its choice priced, with its
transition priced.

Tabular rows are dynamic under resize through one kit
member (FoldRow, priced in MOCKUP.md sections 12.1 and
12.7): columns carry roles (anchor-left, anchor-right,
foldable with a fold priority); a column's floor is its
natural single-line measure including cell padding; no
cell wraps in any state; as the row container's own
width tightens past thresholds derived from the floors,
foldable columns fold whole in priority order onto a
composed second line; below the standing floor (the
widest of the anchors' floor and each folded column's
floor) the root scrolls. Numeric columns align on their
right edge with tabular figures, header and values
sharing the one alignment; in folded states the
anchor-right value holds line 1's right edge.

Choices on the winner: the frame table folds (its
standing width stands in a folded state by
construction); the full-width table display scrolls
past its minimum (MOCKUP.md section 11.5's form, its
basis the full-width scanning geometry); queue rows
scroll at their floor with an empty fold set; datasheet
pairs fold at their composition floor with a scroll end
state below their standing floor.

## Responsiveness invariant

The shell and navigation hold no population state and derive nothing from the whole population. Data sits behind a narrow boundary, and each view pulls its own slice on demand: served per-surface data on the hosted face, and a bounded local store queried in slices where the offline form needs one. Whole-pack client hydration and the population-in-the-root coupling do not return.

## Fundamentals

- The qty stepper has its own kit.
- A layout kit auto-provides gaps between siblings, so the no-gap class cannot recur by construction.
- Explanatory prose is cut, including prose in SVG renderings and prose that repeats per component. No explanatory prose ships.
- UI text defaults to cut: text stands only as a priced keep, and a standing string repeated across siblings convicts (MOCKUP.md section 12.3).
- No AI assist stands in the rebuild: no surface, no control, no seam. The portion is dropped entire on the owner's direction (2026-12-31); what it was and where it stood is recorded at MOCKUP.md section 13.1.
- The unified UI kit stays and is extended, never reimplemented. The new kits join it.

## Open items

- The feature order beyond the fundamentals.
- UI specs the owner locks as he goes.
- The pack model: PACK-MODEL-STUDY.md recommends adopting the pack as one SQLite file (the app as its viewer, mounts as sibling files, working state outside the published file) for the owner's ruling; the recommendation text for this spec stands at the study's section 6, as verified against the serverless and offline engine constraints at its section 7: serving is range reads from a client-configured source (provider-neutral in form; Hugging Face the default instance, the Vercel Blob store the second; Motor T the default pack), publish-time derivation stands as the hosted bridge, and a function opening the whole file is not a serving form. The executable adoption spec stands at PACK-MODEL-ADOPTION.md: the legs in build order with their prices, per-leg acceptance measures, the builder's working rules, and the engine fork (full against interim) carried open as the ruling that item waits on. Its storage legs stand against the one backend contract and its adapter forms (Postgres with CDN, SQLite with CDN, fully self-contained), their concrete layout fixed by the pack layout and lifecycle study the owner commissioned alongside (2026-12-31).

Owner decisions untouched by this programme: checkpoint-046/047 keep-or-delete, and the SN-01 disposition.
