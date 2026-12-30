# UI Rebuild Spec

Locked specs for the rebuild. Each feature is built against this spec and the further spec the owner locks for it.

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

## Content model

The frame is VS Code's; what the regions hold follows ETC Eos's content model. The regions hold live views onto the one population of items, not destinations.

The Editor Area's tabs are displays of the population, each a format of the same data:

- The dashboard display: the population's standing state at a glance, live (the channel summary and playback status analogue).
- Table and grid formats of the same population.
- The spatial sheet: items laid out as they physically sit, live status on each object, selection made from the sheet (the magic sheet analogue).
- The 3D view: the population and its setting in 3D, live-linked to the same data (the Augment3d analogue). It is a display among displays, never a separate picture or a separate data path.

The Panel is the selection strip, in Eos's CIA role: the selected item's datasheet and parameters, persistent across views, standing whichever display is in front. The command and search function does not move into the Panel; it stays in the Title Bar's Command Center.

Density is a display's own control: how much of the population a display shows is set on the display, so a surface never has to show everything at once.

## Input and navigation

Keyboard shortcuts are dropped. The search bar (the Command Center) carries finding and navigating. When search is built, its providers pull slices on demand and never build eagerly from the whole population.

A side bar never scrolls with the page. It scrolls only internally when its own child nodes overflow it. The kit carries a designed scrollbar form, not the default scrollbar.

A chrome component never repeats the standing title's text. The pack component carries status only, and a name stands in exactly one place.

## Responsiveness invariant

The shell and navigation hold no population state and derive nothing from the whole population. Data sits behind a narrow boundary, and each view pulls its own slice on demand: served per-surface data on the hosted face, and a bounded local store queried in slices where the offline form needs one. Whole-pack client hydration and the population-in-the-root coupling do not return.

## Fundamentals

- The qty stepper has its own kit.
- A layout kit auto-provides gaps between siblings, so the no-gap class cannot recur by construction.
- Explanatory prose is cut, including prose in SVG renderings and prose that repeats per component. No explanatory prose ships.
- The unified UI kit stays and is extended, never reimplemented. The new kits join it.

## Open items

- The feature order beyond the fundamentals.
- UI specs the owner locks as he goes.

Owner decisions untouched by this programme: checkpoint-046/047 keep-or-delete, and the SN-01 disposition.
