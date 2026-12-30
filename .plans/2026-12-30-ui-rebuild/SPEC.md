# UI Rebuild Spec

Locked specs for the rebuild. Each feature is built against this spec and the further spec the owner locks for it.

## Shell layout

The shell takes the VS Code workbench layout:

- Title Bar: menu, Command Center, layout controls, window buttons.
- Activity Bar down the left.
- Primary Side Bar.
- Editor Area: tabs, breadcrumbs, content.
- Panel under the editor. VS Code carries Problems, Output, and Terminal there; this panel is repurposed to a purpose the owner has not yet named. The purpose stands open and nothing is invented into it.
- Secondary Side Bar.
- Status Bar across the bottom.

Settings stand on the Activity Bar's bottom edge. The target is desktop or tablet only; there is no mobile or below-desktop form.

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

- The Panel's purpose.
- The feature order beyond the fundamentals.
- UI specs the owner locks as he goes.

Owner decisions untouched by this programme: checkpoint-046/047 keep-or-delete, and the SN-01 disposition.
