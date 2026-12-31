# UI Rebuild Spec

Locked specs for the rebuild. Each feature is built against this spec and the further spec the owner locks for it.

The winning mockup form the rebuild reproduces is mockup-hybrid-final.html (the pick: MOCKUP.md section 10).

## Shell layout

The shell takes the VS Code workbench layout:

- Title Bar: menu, Command Center, layout controls, window buttons.
- Activity Bar down the left: a window launcher in the taskbar sense (Composition: windows, panes, panels).
- Primary Side Bar.
- Editor Area: the window workspace (windows, their pane trees, and the panels standing in the panes), breadcrumbs, content.
- Panel under the editor: the selection strip, carrying the selected item's datasheet and parameters, persistent across views. VS Code carries Problems, Output, and Terminal in this position; the hybrid repurposes it.
- Secondary Side Bar.
- Status Bar across the bottom.

Settings stand on the Activity Bar's bottom edge. The target is desktop or tablet only; there is no mobile or below-desktop form.

The Settings surface's sections are application preferences, Packs (pack management and intake), and Import/Export: the owner's ruling (2026-12-31). The pack component in the Status Bar carries status only; pack management stands in Settings.

The shell's bars carry one priced edge inset: space-4 (16px) at both ends of the Title Bar and the Status Bar (the edge census and cure: MOCKUP.md section 12.2). A borderless glyph at a smaller inset reads as no inset at the corner; the rule is the shell's, not the element's.

## Content model

The frame is VS Code's; what the regions hold follows ETC Eos's content model. The regions hold live views onto the one population of items, not destinations.

The Editor Area's tabs are displays of the population, each a format of the same data:

- The dashboard display: the population's standing state at a glance, live (the channel summary and playback status analogue). Under the composition model it is a composition surface of chart panels (Charts, below).
- Table and grid formats of the same population.
- The spatial sheet: items laid out as they physically sit, live status on each object, selection made from the sheet (the magic sheet analogue).
- The 3D view: the population and its setting in 3D, live-linked to the same data (the Augment3d analogue). It is a display among displays, never a separate picture or a separate data path.

The Panel is the selection strip, in Eos's CIA role: the selected item's datasheet and parameters, persistent across views, standing whichever display is in front. The command and search function does not move into the Panel; it stays in the Title Bar's Command Center.

Density is a display's own control: how much of the population a display shows is set on the display, so a surface never has to show everything at once. Its standing form is an icon dropdown in the display's search row: an icon-only trigger (tooltip naming it) whose glyph's state form shows the standing level, opening the levels as a dropdown; a standalone density row is a defect. A display with no search row prices the placement with the display; the expected form joins the frame's existing control row (MOCKUP.md section 12.5). The search row composes as: the row's controls stand at their priced widths and never shrink, and the search field takes the row's remaining width with no standing empty span; the field's floor is priced, the field yields to its floor as the row narrows, and the row wraps between units only below the floor (MOCKUP.md section 12.7).

## Composition: windows, panes, panels

The composition model is the owner's ruling (2026-12-31), taking ETC Eos's full customizability as its model and restating the workspace-frames form below it. The model has three named sources, each for what it contributes:

- ETC Eos: linked live displays onto one population. Regions and displays are views onto the one population of items, never destinations, and the selection is global across them.
- The Windows desktop: the taskbar rail and window composition. A rail icon opens a window; a window is the user's own arrangement, split into panes.
- Power BI: dashboard tiles and cross-filtering. A dashboard is tiles the user composes, and a selection in one tile filters or highlights the others.

The units:

- The Activity Bar is a window launcher in the taskbar sense. An icon on the rail opens a window; it does not switch a standing region to a view. Each open window carries its own rail entry while it stands. Settings stands on the rail's bottom edge, as ruled; it is not a window (the exception below).
- A window stands in the Editor Area and divides into panes the user arranges, splits across and down. A pane tree is the window's whole structure: a split node (axis, ratio, children) or a leaf pane.
- A pane holds one panel. A panel is the implementation of one design portion (the portion inventory stands in COVERAGE.md): the table panel, the spatial sheet panel, the focus viewer panel, a chart panel, and their kin. A panel is placeable in any pane of any window, and the same panel kind may stand in more than one pane. Mix and match is the user's composition, not a designed layout: no designed arrangement binds where a panel may stand.
- Tabs stand inside a pane where a pane carries more than one panel in its stack; the fronted panel is the pane's standing panel. The winner's frames read under this model as one window's pane tree with its default placements, and the winner's side-bar and Panel-strip placements stand as the default placements of their panels, not as fixed assignments.
- A pane's content stands inset from the pane's edges by one form: the frame content padding (space-2) on every pane. No panel content stands flush on a pane edge.
- The fixed chrome stands: Title Bar, Activity Bar, the Panel selection strip, and the Status Bar. The side bars are fixed regions holding their default panel placements; they are not themselves framable, and their panels are movable into windows like any panel. The framable axis the earlier text left open is closed on this basis: the window and its pane tree are the composition unit.

The named exception: the Settings surface stands outside the panel system. The pack and source lifecycle entire (application preferences, the source configuration, Packs management and intake, Import/Export) is not a panel: it is not placeable in a pane, not saved in a view, and not a link consumer. It is the surface the lifecycle acts live on (configure source, open, switch, and unload packs, publish, import, export), acting on the composition's inputs rather than composing. No portion design panelizes it; the panel contract states the exception with the rule.

Price (plan item, standing in no earlier price): the composition machinery at 15 to 23 hours: the rail launcher form 3 to 5, the pane tree (split, resize, pane stacks, panel placement and movement between panes and windows) 8 to 12, the view record and its flows 4 to 6 (Saved views, below).

## Panel contract

Panels are linked, not independent. A panel joins the composition by implementing this contract; a portion's spec is incomplete until it states its contract terms, and the portion-design cadence prices them as part of the panel.

Link surface. Three standings are shared across every window and panel:

- The standing selection: one item, global, running both ways as ruled (a selection in any panel frames in the focus viewer and stands in the Panel strip).
- The open pack and its mounts scope: the population every panel's slices resolve against.
- The shared filter state: the standing filter and highlight terms. A chart panel publishes filter and highlight onto this surface (the Power BI contribution); every panel consumes the filter state that names its slice, and a panel that cannot honor a filter term says so in its link declaration rather than standing silently unfiltered.

A panel's obligations:

- Identity: a stable panel id and the portion it implements, an icon, and its name in exactly one place. The view record and the rail name panels by this identity.
- Slice pull: the panel pulls its own data slice on demand, by the named slice, derivation, and payload queries of the pack contract, bounded and scoped to the open pack and mounts. No panel derives from the whole population, and the shell holds no population state (the responsiveness invariant).
- Selection out and in: selecting in the panel sets the standing selection; the panel consumes the standing selection as framing, highlight, or its honest absence, per its portion spec.
- Link declaration: the panel states which link fields it publishes and which it consumes (selection, filter terms, highlight), including the chart cross-filter terms where the panel is a chart.
- Display state: the panel's own display state (density, mode, framing, visibility, and its local control standings) as a serializable record, restorable without data. This record is what a view saves for the panel.
- Size behavior: a properly specced panel does not try to squish everything into it. The panel states its minimum legible size per axis and its response below that size, per axis, from the standing forms: the fold, horizontal scroll, reduction to its summary form, or a pane minimum the composition enforces (the pane refuses to shrink past the panel's stated minimum on that axis). Compressing content below its natural measure to fit a pane (the squish: text breaking inside a squeezed column, tiles or glyphs scaled under their priced sizes) is a named defect form, barred by this contract in the line of the responsive-row rule and the fold-floor work. A panel spec without its size behavior is incomplete, and the portion-design cadence prices the size behavior as part of the panel. Two further forms stand in the contract (the owner's refinements, 2026-12-31; the review and challenge record stands in COVERAGE.md Part 6). Graded detail (dynamic sizing, the Power BI form): a panel may declare graded detail levels tied to its size, showing less content at smaller sizes where that grading makes sense for its content (fewer fields, fewer series, summary measures standing for detail). Graded detail is content chosen per size by the panel's spec; compression of the same content below its natural measure remains the barred squish. A graded panel declares its form per axis, its levels are part of its spec, and the levels stand under density's law: named grades with thresholds derived from content floors, a priced keep standing at every grade, no grade firing at or above the panel's priced standing size, and the user's set density winning over any size-driven grade. Fixed size requirements: a panel may instead declare that it stands only at named width or height requirements (named size classes or hard minima, the widget form). Placement and recall share one law for such a panel: a requirement that cannot be met refuses the act with the panel named (the pane refuses the placement; a view recall that cannot meet a requirement refuses that panel's placement, never the whole view silently resized), and the offered alternative is the pane's tab form (the panel present in the stack, not fronted). A panel with no priced tab or retirement form may not declare a hard requirement.
- Honest absence: where the open pack carries no slice or no depiction for the panel, the panel stands in its honest-absence form rather than an empty or borrowed face.
- Kit form: the panel composes from the unified kit only, carries no explanatory prose, and its standing text stands as priced keeps under the text rules.

Exception, restated as contract: the Settings surface does not implement this contract and no panel obligation reaches it (Composition, above).

## Saved views

A view is a named, saved window arrangement: every open window's pane tree, the panel standing in each pane (with its pane stack and fronted panel), each panel's display-state record, the window order, and the fronted window. Views save and load under the owner's ruling (2026-12-31).

- Home: views live in the app's operational state surface, the StateStore (COVERAGE.md B18, specified at contract level in PACK-LAYOUT-STUDY.md section 2.6: get, compare-and-swap put, audit). The view record is that surface's first specified citizen: one record per view, written by CAS put under its audit, read by get. A view is the user's own state on the standing deployment; it is not pack data, not a pack export, and not carried by publish.
- The record: id, name, the window set as above, and each panel's display-state record by panel id. Panel identity is by the panel contract's stable id, so a view names portions, never data.
- Flows: the flows live in the Title Bar's layout controls, where layouts stood before them. The standing arrangement's name stands there (the winner's priced "Snapshot 1" text is this name's priced keep). Save writes the standing arrangement under a name the user gives (saving over an existing name replaces that view, by the CAS form). Load replaces the standing window set with the view's, restoring each panel by identity and applying its saved display state; a panel whose portion is not built, or whose slice the open pack does not carry, stands in its honest-absence form and the load completes. Rename changes the name only. Delete removes the record. The view list is the record set read by get, presented in the same layout-controls surface.
- What a view does not capture: population data and slices (panels re-pull on load), working state and drafts (they stand in the working store under their own acts), the shared filter state (a live query standing, re-entered, not restored), and the standing selection's target (on load the selection stands empty until the user selects; basis: the selection is live link state onto current data, a saved target may stand retired or missing, and restoring it would make load a data act with a fail-closed resolution the view record does not carry). A view does not capture the open pack: panels are pack-agnostic and resolve against the pack open at load.

## Charts

Charts stand as a first-class panel class under the composition model, on the owner's direction (2026-12-31) and the Power BI source above. A chart is a panel: placeable in any pane of any window, saved in views like any panel, implementing the panel contract entire. A selection made in a chart propagates as filter or highlight to the other panels through the shared filter state, and charts consume the standing selection, filter, and scope like every panel.

The dashboard is a composition surface under this model, not a fixed designed summary: its content is chart panels the user composes. The winner's dashboard summary stands as the default composition and the source of the candidate chart inventory (COVERAGE.md, the charts portion): its standing measures are candidates for the owner's portion picks, not designed charts. Individual charts are designed one at a time in the portion cadence, each with its panel contract terms (its slice, its link declaration, its size behavior) priced in its portion.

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

Adoption on the pack side (2026-12-31). The estate carries the form. One shared transform (packs/motor-t/scripts/svg_zoom_form.mjs) applies it, and the three producers emit through it (the view projector, the Motor T asset generator, the fastener generator), so a regeneration carries the form instead of reverting it. Census of the adopted state: 301 pack SVGs; 72,115 stroked shapes carry the effect, priced on the ladder wherever the width stands, on the shape or on an ancestor group, because the effect is not inherited and must land on the shape itself; 8 standing strokes at width 5 or more stand as drawn mass (the stroke is the shape), unpriced, with no effect. 749 standing texts left the SVGs: 323 label spans and 388 furniture spans stand in 284 inventories (the plates' companions at packs/motor-t/assets/plates/text/, every other inventory in a text/ folder inside its SVG's directory, the pack-layout form), and 38 prose, basis, and metadata lines were cut in the extraction, among them the garage floorplan plate's standing prose and metadata, whose plate cure is discharged by this act. The adoption landed on the pack reconciliation tip, so the HMMWV family views the r4 cure delivered take the same form; those views stand text-free and carry no inventories. Two classification rules the adoption settled: the cut rules govern before the title-band rule, so a basis line inside the band is cut, never carried as furniture; and a sheet caption echoing the title (the item name, with view words, with or without a dimensions parenthetical, standing in the foot zone) is furniture, while the same name standing mid-figure as a dimensioned item label stays a label. Furniture shells (the title band, badge, and footer rects) stand as geometry, as the study's demonstration carries them; the furniture is the text layer, and the frame renders it from the furniture spans. No map symbols and no scale bars stand in the estate's geometry today; rule 7 prices both classes before they arrive. Standing files took the scripted restyle, not regeneration: the bay views, the vehicle views, and the tool renditions cannot be re-derived from their standing in-repo sources without content loss (the divergence is measured in the rework lane's census), so the restyle preserved every file's geometry byte for byte outside text removal, width repricing, and effect insertion, verified by skeleton comparison over all 298 files, and the producers' priced emission governs the views they verifiably own at their next regeneration (the yard sheets byte-identically, the fastener views). Re-derivation of the divergent views from richer sources is a separate act, not part of this adoption. Verification: the study's demonstration measures re-run on the reworked garage floorplan and on a drawn sample across the packs hold at 1x, 2x, and 4x (wall run 2, dimension coverage 1.5, arrowhead 7/8/8, grid coverage 0.5, drain run 2 with 10 px dashes, label ink 8), and a clean-context critic pass convicted and saw cured the basis-badge carriage and the title-echo caption family before passing the estate. Build-phase obligations standing: the client overlay renderer, which places label spans by their anchor points at constant size and renders the frame's furniture from the furniture spans (the study's price for the renderer is about 6 h; the inventories it consumes landed in this act), and the carriage restatement (asset zips and media mappings) at the next bundle build, which is when the pack database picks up the restyled files.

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
- Main-window scroll (the owner's question, 2026-12-31, open): whether the main window may scroll, as an option. The item is mockup-decidable and is being run as a candidate set by the competition lane in parallel (owner direction, 2026-12-31); the challenge's recommendation stands in COVERAGE.md Part 6.3 as that competition's input (never as page or global scroll, which the standing locks bar; yes as a per-window, opt-in workspace scroll, the Editor Area of that window scrolling as one column in the tablet form generalized, with Title Bar, Activity Bar, Panel strip, and Status Bar never moving), with the strongest case against it stated beside it. The item is carried by the competition's graded record, not decided here.
- Panel chrome placement (open, decided by competition): where a panel's title, its pane-stack tabs, and its collapse act live. The standing form carries them inside the panel in the VS Code manner the winner carries. The owner directed (2026-12-31) that the placement is figured out by mockups, parallelized like the hybrid competition, with the best one picked as winner and chosen; a competition lane is commissioned on that pattern. The priced analysis of the four forms (the standing in-panel form, the activity bar carrying switching, a bottom tabs bar, and the Eos form of panel configuration as its own surface) stands in COVERAGE.md Part 6.4 as the competition's input, with the hunt's recommendation (the bottom tabs bar) recorded as input, not as a pick. The placement is chosen by the competition's graded record, not here.
- The pack model: adopted on the owner's ruling (2026-12-31, tracker side chat, by option tap): form B, the interim engine, the per-publication documents split carried, at 57 to 90 hours. The pack is one SQLite record in named volumes at a client-configured source (provider-neutral in form; Hugging Face the default instance, the Vercel Blob store the second; Motor T the default pack): the core rows file, one documents volume per publication, and the decomposition volume, each content-hash named and bound in the identity rows, with sprites, media, and the heavy read-mostly classes standing as content-addressed asset objects beside the files, named by the database's asset rows, which are their only index. The layout record is PACK-LAYOUT-STUDY.md (its section 2 the backend contract, its section 3 the class split and the volume form, its section 5 the write lifecycle, its section 7 seeding: the compiled database is the seed artifact, the loose sheets seed the compiler only, and backups are seeding and recovery artifacts only; the model's recommendation and engine verification stand behind it at PACK-MODEL-STUDY.md sections 6 and 7). The app is the record's viewer: the shell carries pack identity and status only, each display pulls its own slice by indexed query over range reads of the core file, mounts stand as sibling packs under their own ids, and working state stands outside the published record. Publish is compile, completion check, and pointer move, under the expected-parent discipline on Hugging Face and the publish lease on the Blob store; second readers see whole versions only, and a function opening the whole file is not a serving form. The standing engine is the interim whole-file engine under the 25 MB per-volume ceiling; the paged engine (SQLite WASM over OPFS, 16 to 24 hours) is the triggered leg at that ceiling, outside the adoption total until it fires, and with the documents split carried its standing exposure is the core file's own growth. The per-publication documents split is carried from the start, on the study's scale annex (its section 13: the manuals register's arrival, edition updates and the cleanup cycle, media growth, sheet churn, and the Steam Power programme's versioned-catalogue record read as prior art). The executable adoption spec stands at PACK-MODEL-ADOPTION.md: the legs in build order at the folded prices, per-leg acceptance measures, and the builder's working rules, its storage legs written in this layout. Displacement (the study's section 12): form A (Postgres rows with CDN assets) displaces form B when concurrent multi-writer row editing becomes the standing need, or when a client class appears that cannot run the range-read engine; form C (fully self-contained) displaces both where no network source is permitted.

Owner decisions untouched by this programme: checkpoint-046/047 keep-or-delete, and the SN-01 disposition.
