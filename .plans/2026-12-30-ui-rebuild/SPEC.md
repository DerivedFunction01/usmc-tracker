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

The shell's bars carry one priced edge inset: space-4 (16px) at both ends of the Title Bar and the Status Bar (the edge census and cure: MOCKUP.md section 12.2). A borderless glyph at a smaller inset reads as no inset at the corner; the rule is the shell's, not the element's.

## Content model

The frame is VS Code's; what the regions hold follows ETC Eos's content model. The regions hold live views onto the one population of items, not destinations.

The Editor Area's tabs are displays of the population, each a format of the same data:

- The dashboard display: the population's standing state at a glance, live (the channel summary and playback status analogue).
- Table and grid formats of the same population.
- The spatial sheet: items laid out as they physically sit, live status on each object, selection made from the sheet (the magic sheet analogue).
- The 3D view: the population and its setting in 3D, live-linked to the same data (the Augment3d analogue). It is a display among displays, never a separate picture or a separate data path.

The Panel is the selection strip, in Eos's CIA role: the selected item's datasheet and parameters, persistent across views, standing whichever display is in front. The command and search function does not move into the Panel; it stays in the Title Bar's Command Center.

Density is a display's own control: how much of the population a display shows is set on the display, so a surface never has to show everything at once. Its standing form is an icon dropdown in the display's search row: an icon-only trigger (tooltip naming it) whose glyph's state form shows the standing level, opening the levels as a dropdown; a standalone density row is a defect. A display with no search row prices the placement with the display; the expected form joins the frame's existing control row (MOCKUP.md section 12.5).

## Workspace frames

The Editor Area's interior is a frame workspace, on Eos's workspace model: a workspace divides into frames (Eos allows up to 16), each frame holds tabs with one display per tab, the user edits the frame layout and drags tabs between frames, and a snapshot saves the whole arrangement (frames, fronted tabs, sizes).

- The Editor Area divides into frames the user arranges, splits across and down. Each frame carries its own tab bar and holds any display (dashboard, table, grid, spatial sheet, 3D view, focus view). Displays are assignable to any frame; they are never destinations, and no display stands mutually exclusive with another: what stands together is the arrangement, not a route.
- The Title Bar's layout controls are where frame layouts and snapshots live: a snapshot saves the full arrangement and recalls it.
- The fixed chrome stands: Title Bar, Activity Bar, the Panel selection strip, and the Status Bar. Whether the side bars are fixed regions or themselves framable is an open axis, graded in the mockup set, not a settled point.

## Selection focus viewer

A viewer bound to the standing selection stands in the hybrid, on the pattern the reference systems share (Eos with Augment3d, CAD, Unity): the selection is global, a viewer frames the selected thing's depiction, and a data surface carries its properties.

- Selecting an item in any display (dashboard, table, grid, spatial sheet, 3D view, search) points the viewer at that item's depiction, framed at focus zoom: on its portion of a parent rendering, or on its place in the 3D scene. Selecting in the viewer selects in every display. One selection stands across the shell, both ways.
- The viewer is depiction-agnostic: whatever the pack carries for the item (elevation, axonometric, photo, 3D) is what stands framed.
- The viewer pairs with the Panel: the Panel carries the item's data, the viewer carries its depiction.
- The viewer's own control set: Mode (3D perspective, or 2D plan/elevation of the same model; the switch changes depiction dimension, never data); Framing (frame the selection, or frame all: zoom extents); Visibility (the selection shown in context, the selection isolated with only it displayed, or the selection hidden). The groups stand in icon form with tooltips (the quick-toolbar form): glyphs and names priced in MOCKUP.md section 12.4; the standing state reads from the group's state fill with no text standing. Zoom to the selection is the standing focus behavior. Framing keeps the surrounding scene as context by default; isolate is the viewer's own control, not a separate display.

## Input and navigation

Keyboard shortcuts are dropped. The search bar (the Command Center) carries finding and navigating. When search is built, its providers pull slices on demand and never build eagerly from the whole population.

A side bar never scrolls with the page. It scrolls only internally when its own child nodes overflow it. The kit carries a designed scrollbar form, not the default scrollbar.

A chrome component never repeats the standing title's text. The pack component carries status only, and a name stands in exactly one place.

## Responsive row

Tabular rows are dynamic under resize through one kit
member (FoldRow, priced in MOCKUP.md section 12.1):
columns carry roles (anchor-left, anchor-right, foldable
with a fold priority); as the row container's own width
tightens past thresholds derived from the columns'
content floors, foldable columns fold in priority order
onto a composed second line; below the anchors' floor
the root scrolls. The frame table takes the fold; the
full-width table display keeps horizontal scroll past
its minimum (MOCKUP.md section 11.5's form). Queue rows
and datasheet pairs carry the member's roles with their
priced fold sets.

## Responsiveness invariant

The shell and navigation hold no population state and derive nothing from the whole population. Data sits behind a narrow boundary, and each view pulls its own slice on demand: served per-surface data on the hosted face, and a bounded local store queried in slices where the offline form needs one. Whole-pack client hydration and the population-in-the-root coupling do not return.

## Fundamentals

- The qty stepper has its own kit.
- A layout kit auto-provides gaps between siblings, so the no-gap class cannot recur by construction.
- Explanatory prose is cut, including prose in SVG renderings and prose that repeats per component. No explanatory prose ships.
- UI text defaults to cut: text stands only as a priced keep, and a standing string repeated across siblings convicts (MOCKUP.md section 12.3).
- The unified UI kit stays and is extended, never reimplemented. The new kits join it.

## Open items

- The feature order beyond the fundamentals.
- UI specs the owner locks as he goes.

Owner decisions untouched by this programme: checkpoint-046/047 keep-or-delete, and the SN-01 disposition.
