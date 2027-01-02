# Frontend Track

This track carries the frontend spec entire. The index (`SPEC.md`)
maps it; the build sequence stands in `MASTER-PLAN.md`. Statements
stand once, here. Sources: the pre-conversion spec at 6e5b25b6, the
winner record (`archive/MOCKUP.md`), the coverage census
(`archive/COVERAGE.md`), and the ratified competitions record
(`COMPETITIONS.md` sections 14 to 21). Where a competition decided a
form, the decided form stands here as spec; the competition record
carries the rounds and grades.

## Shell layout

The frame is the VS Code layout, hybrid with the ETC Eos content
model. Regions, in standing order:

- Title Bar: program identity at the top-left corner, the menu, the
  Command Center (search and command), layout controls (including
  the Views control), and the window buttons. Height 40.
- Activity Bar: the window launcher (see Bounded composition). The
  Settings entry stands on its bottom edge, the named non-panel
  exception.
- Primary Side Bar: a window region standing beside the editor; in
  the default view it carries the dashboard composition.
- Editor Area: the windows' home; in the default view, the winner's
  frames.
- The Panel: the selection strip only. A fixed strip under the
  editor, 96 tall, carrying the standing selection's datasheet and
  parameters. It is chrome, not a tile, and never a composition
  target. In the viewer window the strip stands retired
  (`COMPETITIONS.md` section 32): the selection's headline facts
  stand in the Status Bar's selection segment, and the datasheet
  stands in the side column's card. The band stands where a
  window's own summary stands in it.
- Secondary Side Bar: a window region standing beside the editor;
  in the default view it carries the context viewer over the
  deadline queue.
- Status Bar: 26 tall. The pack component carries pack status only
  ("No pack mounted" when none stands). Pack management stands in
  Settings, never behind the chip. The bar carries the selection
  path, and, when a selection stands, a selection segment after
  the path: the selection's headline facts (Location, Depiction,
  On hand, Readiness, as the selection carries them), each its own
  labeled element; the identity is not re-added, the path carries
  it. The path stands as an ancestry element and a leaf element;
  the ancestry is the bar's one shrinkable element and yields
  first, ellipsized; the pack component, the leaf, and the right
  element never shrink or wrap. Further yields, for
  below-standing widths and longer data: Location, then Depiction
  where a mode switch fronts it; On hand and Readiness never
  yield, having no other home.

Side bars are fixed regions; they never scroll with the page, and
their content scrolls internally only. The framable axis is closed:
no region outside this set is framable, and no new chrome region is
created by a tile.

Frame prices, standing: Title Bar 40, Panel 96 where the band
stands (the viewer window omits it), Status Bar 26,
every display toolbar row 40, the tabs row 39, the Table
display's FilterBar row 40.
Pane content inset is space-2 (8 px) on every edge of every pane.
Title and Status Bar edge inset is `0 var(--space-4)`.

The Settings surface stands outside the tile system: not placeable,
not saved in a view, not a link consumer. Its sections are
application preferences, Packs (pack management and intake), and
Import/Export. Its ruled form is the cured original
(`COMPETITIONS.md` section 16, candidate settings-c): scoped
preferences in Settings with provenance; pack status at the chip;
the lifecycle in the Packs section; uploads
as data acts in the surfaces whose data they change, with pack
intake in Packs; the write credential presented at the write act
only; apparatus gated on a pack existing; dangerous acts armed
(the Unload act, armed as "Unload pack?", stands in Packs; Clear
configuration is armed); real file inputs and a Last export line
stand; the Standing column is named, with a badge per row; the pack
table scrolls at tablet inside a 560 minimum width; the Default
pack select carries display names; seed provenance reads as Seed
scope. The Settings surface's outbound contract stands under Saved
views and the link law: it emits pack identity and version, mounted
or unconfigured state, publish started and completed, source
change, and preference change through the shell's standing status
channel.

The import review stands in the Settings surface's Import/Export
section, in that surface's ruled form; it is the one review a
workbook import produces, and no import outcome act stands
anywhere else. The section's file input takes the workbook; the
review renders the comparison's result (the backend track, The
sheet model: Import identity and the safe apply) as the section's
standing content until an outcome act closes it.

The review's head carries the import's measured identity: the
outcome (exact, probable, no match) as served state, the line
count, and, on no match, the count of standing sheets compared
with the best scores. A key-and-content conflict stands in the
head as a named state, both claims shown.

Candidates stand as rows, one per candidate, ranked by score,
each row its own elements: the candidate's name, kind, and
state, its line count, the match measures, and the counts of
lines unchanged, changed, added, and removed against it, each
count a separate value. Two candidates standing together both
stand; no row is marked, expanded, or fronted over another.

One act stands per outcome, and none is preselected. Update
against a named candidate stands in that candidate's row, armed
in the Settings surface's armed form. Create new stands at the
review's foot, standing only where the backend form admits it
(a measured no-match, or every candidate dismissed), with a
dismissal act in each candidate's row where candidates stand.
Discard closes the review. Initial focus stands on the review's
head, never on an Update act. A stale review (its target or its
base moved since the comparison) restates in place on a fresh
comparison, its outcome acts standing down until it does.

No AI assist surface stands in the rebuild. The inherited AI row is
deleted entire; the headless seam's disposition is a backend
obligation (see the backend track, Obligations).

## Content model

Regions hold live views onto the one population. Dashboard, table,
spatial sheet, and 3D are first-class displays of the same data;
no display owns a copy of the population. The shell and navigation
hold no population state and derive nothing from the whole
population; each display pulls its own bounded slice on demand, by
named slice, derivation, or payload query. Mounted is not the
defect; coupling is.

The population's displays:

- Dashboard: a composition surface whose content is chart tiles
  (see Charts). The winner's dashboard summary is its default
  composition.
- Table: the full-width tabular display; its narrowing response is
  horizontal scroll (see Responsive row).
- Sheet: the spatial sheet display, leading at Labels in the
  default view.
- 3D: the scene display (see the backend track, Scene contract).
- Focus viewer: the selection's depiction (see Focus viewer).
- Deadline queue: the queue display standing in the default view's
  Secondary Side Bar under the context viewer.
- Places tree: stands as a tile (see Tile roster), tree-a form,
  with the roster-reconciliation cure standing.
- Grid: does not stand. The grid display was decided against
  (`COMPETITIONS.md` section 15.9). Its re-entry condition: the
  pack's actual depiction thumbnails on a session-cell kit
  member, priced in the coverage census and built at re-entry,
  ID no-wrap, a bottom-anchored foot, and Detailed adding a
  field.

## The default view

The winning mockup (`.plans/2026-12-30-ui-rebuild/mockup-hybrid-final.html`,
cured form) is the default view and the reproduced form. The
canonical form is pinned by blob
ae4472ff9e6e94d3210472121c1e9f10d66c1384 at commit 432b6170 on
this branch; the stress, stress-3d, and fold copies of the same
stem are non-canonical test derivatives. The precedence rule for
differing surfaces stands in the index (Source and conversion).
Bounded composition changes placement law, not this face: the
winner's Editor Area frames and tile placements stand as default
placements, not fixed assignments; the Panel is fixed chrome and
stands outside this clause.

The default view, as ratified: three frames in the Editor Area
(spatial Sheet leading at Labels; a stacked column of Table over
the Focus frame fronting the floorplan at Mode 2D and Context);
the dashboard summary composition in the Primary Side Bar; the
Context viewer with axonometric depiction over the deadline queue
in the Secondary Side Bar; the Panel strip at 96. The owner's
approval of the cured face stands.

Winner cures carried as spec: the text census discipline (see Text
discipline); the gap ledger closed per variant; the scrollbar
priced at 5 px in overlay form (fundamentals section 9), its
perceptibility proof a build-stage obligation, since headless
captures cannot evidence it.

## Bounded composition

Adopted in bounded form (owner ruling). The model:

- The Activity Bar is a window launcher in the taskbar sense: an
  icon opens a window; each open window carries its rail entry.
  A window's rail entry is a kit form: its name is the window's
  name, "Window" until saved.
- A window is a user-arranged pane tree. A split node carries an
  axis, a ratio, and children; a leaf is a pane. A pane holds one
  tile; where a pane carries more than one tile, they stand as a
  stack with a fronted tile, and the pane's tabs stand inside the
  pane. Composition rule, unchanged by the chrome competition:
  tabs inside the pane; the standing in-panel chrome form won
  (`COMPETITIONS.md` section 14, form A).
- Any tile is placeable in any pane of any window.
- A per-pane collapse act is a separate priced act. It does not
  stand until priced. Its form, when priced: one borderless kit
  icon button in the pane's acts cluster, and a restore surface
  outside the collapsed pane.
- Window scroll: the window's stacked column scrolls as one region
  with pane minimums enforced (`COMPETITIONS.md` section 15.1,
  scroll-a). Cures standing: a below-fold pane is announced; the
  scrollbar stands on the column's right edge; the Focus and
  Queue pane floors stand at the measured heights 426 and 321
  (the two minimum contexts stand at Tile roster); the queue's
  internal scroll at its floor is carried in. Window scroll is an
  option: a per-window display-state value with a Preferences
  default (see the backend track, Toggle layout).
- The new-window face (`COMPETITIONS.md` section 20): a new window
  is an empty pane carrying the tile picker, rendered from the
  tile registry. The picker is a kit member rendered from the
  registry, never a second list. The tiles of the tile roster
  stand in it; the two chart picks carry distinct glyphs
  (bars, clock). Zero-window state: no windows stand, the side
  bars retire, the Panel stands empty, the Status Bar keeps the
  mounted pack's status. The rail stands in the zero state
  carrying the new-window act; the act opens the empty pane and
  picker of the new-window face. First-run state: the picker stands, both
  side bars stand empty, the title reads "Inventory Tracker", the
  Status Bar reads "No pack mounted" with a neutral dot. The
  priced limit C14 is closed by this face: its cost is one
  registry-rendered roster surface and one rail entry per window;
  no new navigation or surface class is bought, and Settings
  stands outside it unchanged.
- The split act is the pane-floor arbiter: a split that would push
  a standing pane below its floor is refused at the act, with
  tabbing offered.
- Size law is enforceable at the act boundary and inside each
  tile's own forms only; it stands recorded as unenforced in the
  composed interior (priced limit C16).

## The tile contract

A tile is the implementation of one design portion, standing in a
pane. The composition class is a tile; the Panel is not one.

Link surface: the standing selection (global, both ways), the open
pack and its mounts as scope, and shared filter state.

Write surfaces: a surface carries read components, write
components, and import/export edges; no surface is read-only
or write-only as a whole. Each write component's placement
is a per-surface decision among five forms: in place on the
read face; an overlay on the host surface; a pane in the
same window beside the read face; a separate window; a
page. The page is reserved to the lifecycle class (pack
management, the import/export lifecycle); a surface's own
write face takes the page only if it is that class. A
surface's own export act stands on the surface. An import
lands through a staging review standing wherever the
surface's write face stands, unless the surface's intake
carries its own schema leg, in which case the leg inherits
the review's discipline: parse, errors named per row,
nothing applied until confirmed, held-out rows do not land.

The read-to-write link is a representation, graded as
composed pairs with the placement. For an in-place write,
the datum itself carries the edit (click-to-edit) and each
editable record also carries an explicit edit act in its
own acts cluster, because click-to-edit alone announces
nothing; a read expansion stands as its own act beside the
edit act, distinct from it. For a pane or window placement,
an acts-cluster act on the read face opens the write face,
and where the write face stands elsewhere than the surface,
the act's tooltip names the destination. A mode standing
(the face toggling read/edit as one state) stands nowhere.
The affordance stands exactly where editing exists: a
surface that signals editing it does not honour is a
defect. Committing or closing the write face restores the
read face with the change standing in place.

- Stable identity: tile id, portion, icon, and name, each in one
  place.
- Bounded slice pull on demand: named slice, derivation, or
  payload queries; never a whole-population pull.
- Selection out and selection in.
- A link declaration: what it publishes and what it consumes,
  including chart cross-filter terms.
- Serializable per-tile display state, restorable without data.
  Display state is keyed by the user-visible instance id created
  at placement, never by pane.
- Size behavior: a declared minimum per axis and a response below
  it per axis (fold, scroll, summary reduction, or enforced pane
  minimum). The squish is a barred defect form. A tile spec is
  incomplete without its size behavior.
- Honest absence: an unbuilt portion or uncarried slice stands in
  honest-absence form.
- Kit-only composition, with priced text keeps.

Graded detail: detail levels are chosen per size under density's
law. Grades are named; thresholds derive from content floors; a
priced keep stands at every grade; no grade fires at or above
standing size; a user-set density wins over the grade law.

Fixed size requirements: a tile may declare named size classes or
hard minima. Placement and recall share one law: an unmeetable
requirement refuses the act with the tile named and the pane's tab
form offered. A tile with no priced tab or retirement form may not
declare a hard requirement. Substitution and form escalation are
named below-minimum responses.

Density is a display's own control. It stands in the display's own
control row (in the search row as an icon dropdown where a search
row stands; in the display's own control row where none does),
never in frame chrome, and never in a row of its own. Its ruled
forms: dens-a (`COMPETITIONS.md` section 15.4), with sheet toolbar
unit widths priced so the row holds. A tile's density control
stands in its own control row at every size at which the tile
stands. The density act scopes to its own display: changing one
display's density changes no other display's.

Scope clause: the tile contract does not cover the non-tile
classes. Chrome portions (the shell frame, Title Bar chrome,
Command Center, Activity Bar, Status Bar) are P1 to P5 in the
coverage census's portion numbering; the kit substrate is P6; the
workspace container is P16; the Settings lifecycle surface is P17;
operational workflows are P18 entire. Those classes answer to
their own portions of this track and the backend track, not to
the tile contract.

## The link law (cured form)

Selection, predicate filter, and highlight are three typed
payloads, never conflated. A payload is an item-id set or a named
derivation key, never both. An empty intersection is a named state
on the receiving tile.

- Selection is global and pack-scoped. It stands in both
  directions: selecting anywhere frames the selection in the
  focus viewer; selecting in a depiction selects the item.
- Filter is window-scoped. Highlight is global.
- Chart filter propagation is one hop and non-transitive. A tile
  never receives its own selection back as a filter.
- Stale-selection rule (priced limit): selection dies with the
  pack. A dead selection clears to the kit's empty form in every
  consumer in the same act.
- A selection whose target stands in a pack's new version
  survives the version change; a selection whose target does not
  stand in the new version dies with the version and clears as
  above. A selection whose target is removed inside a standing
  pack (the asset removal act, backlog G15) dies at the removal
  act and clears to the kit's empty form in every consumer in
  the same act.
- The Settings carve-out's outbound contract stands at Shell
  layout. On a pack version change, every tile in a window
  re-pulls against the new handle in one act, or the window
  stands on the old handle under the held-store form. The
  held-store state carries no face of its own; it stands in the
  Status Bar's pack component only.
- Export scope stands in two forms, both derived from the
  database: the whole standing pack, and one named sheet (see
  Sheet displays; the workbook form stands in the backend
  track, The sheet model). No selection-scoped export stands:
  a sheet is a named record, not a selection.

## Tile roster and priced forms

The roster is the tile registry's content (the registry itself
stands in the backend track, Toggle layout). Each tile below
stands at its ratified form (`COMPETITIONS.md` section 19), with
its declared minimum. Remaining tiles declare 340 by 250 or below
as shown, except where a larger minimum is stated.

- Dashboard: stands. Density Summary and Detail. At small size it
  reduces to a bar and a counts line; the control's active level
  follows the face.
- Chart, Readiness by state: stands after cures. Density stands
  in its own control row at both sizes. Small size is Summary:
  one stacked bar and its legend. Card titles are retired; the
  tab carries the name.
- Chart, Service due: stands after cures. Detail carries per-state
  bars; Summary is a stacked bar. The small-face defect stands
  cured by the Summary form.
- Table (full-width): stands after cure. FilterBar and
  PaginationBar stand at both sizes. The small response is
  horizontal scroll; the minimum width engages the scroll root.
  Its filter form stands at Displays.
- Population (frame form): stands. FoldRow states; no cell wraps
  in any state.
- Sheet: stands. Zones stack full-width at small size; no squish.
- Focus viewer: stands after cure. The 300 floor is retired at
  small size; the plate scales whole and the region box stands.
  Declared minimum 340 by 330.
- 3D: stands at its declared minimum. At small size the outliner
  and inspector strip retire and the dock reduces to icon form
  with Mode and Show, Framing and Reset on the ViewCube rail.
  Minimum 340 by 330, enforced by composition: the pane holds at
  its minimum and window scroll absorbs the overflow. It does not
  stand at 340 by 250.
- Deadline queue: stands after cure. Rows stand in their own
  scroll container; the head carries the count badge only.
  Declared minimum 340 by 250.
- Sheets: stands (the sheet surface's ratified form,
  `COMPETITIONS.md` section 22, cured candidate A; the home
  rearranged under section 37). The list of every sheet: the
  three kinds standing together, kind and state as badges,
  line counts and overlap counts as data. It stands as the
  sheet home's strip and, expanded, as the full list over the
  stage. Its form stands at Sheet displays.
- Sheet display: stands (same ratification). One open sheet
  in the home's stage: header with state and the overlap
  summary, its lines in the Table tile's tabular form, or
  the spatial Sheet form where the sheet is
  location-grouped; the filter button on its own title line;
  the export act in its acts cluster. Its form stands at
  Sheet displays.
- Places tree: stands as a tile. Its name stands in one place;
  counts are data. The tree's roster reconciles with the sheet's
  zones one to one, or as aggregates stated as aggregates. The
  named mismatches stand disposed under that rule: Wash rack,
  Parking rows, and Holding area stand in the tree as places
  naming no zone; PMCS lot, Trailer yard, and Deadline lot stand
  on the sheet as zones and stand in the tree as stated
  aggregates.
- Absence forms stand: a depiction-less stage carries the item's
  name alone; an empty table's count is zero; an empty queue's
  badge is zero; an empty dashboard is empty.

Contract additions priced into the composition leg: a declared
minimum per tile, and a tile's density control standing in its own
control row at every size at which the tile stands.

Minimums stand in two contexts. A tile's declared minimum
governs pane placement generally. In the default window's
stacked column under window scroll, the Focus and Queue pane
floors stand at the measured heights 426 and 321; those figures
are column floors in that context, not the tiles' declared
minimums.

## Sheet displays

The sheet surface stands as a tile family (ratified form:
`COMPETITIONS.md` section 22, candidate A as cured; the page
and hybrid forms stand graded in the competition record
only). The backend form stands in the backend track (The
sheet model); this section carries the displays.

The home stands as a stage and a strip (section 37's
rearrangement). The stage takes the surface's full width and
carries one standing at a time: a sheet's display, or a
session's working surface. The strip stands at the foot in
the kit's tab form: one tab per sheet, carrying its kind
mark, name, line count, and session and state marks, the
strip scrolling its length; a tab is the display act for its
sheet. The strip's expansion (one act) stands the Sheets
list over the stage at the list's tile width: the list
entire, with its search field, its legend, and its rows.
Both standings carry the tile contract entire: slice pull
by sheet id, selection out and in (selecting a line selects
the item globally), display state keyed by instance, saved
in views like any tile. Create and lifecycle acts stand as
the home's acts: create and import stand in the strip,
clone, close, cancel, ship, and complete in the stage head,
under the backend track's lifecycle. No sheet act stands on
a page or in Settings; the Settings exception's enumerated
scope (pack and source lifecycle acts) does not reach them.

The Sheets list: every sheet standing together, kinds as one
list, kind and state as legend-keyed marks standing in fixed
columns on the row (the section 22.6 form; no text badge stands
on the surface), line count and overlap count as data values. A sheet whose pack is not
mounted stands in its unmounted form (name, kind, state, the
pack it names, its stored line count; no lines). The strip
is the list's compact standing; the expansion is its full
standing, and no third standing of the list exists.

The display: the stage head carries the sheet's name,
kind, and state, and its overlap summary (lines whose items
stand in another active sheet, by kind, the contended lines
named; the derivation stands in the backend track). Each line
carries its other memberships as marks in the line's Sheets
column, each mark keyed to the display's legend and naming
its sheet and kind in its tooltip. The lines stand in the
Table tile's tabular form; where the sheet is
location-grouped, they stand in the spatial Sheet form. The
filter button stands on the display's own title line, never
in frame chrome, opening the facet overlay of Displays (The
filter facet set); density stands as a control in the
display's own control row, as on every display. The export
act (one named sheet out as the derived workbook) stands in
the display's acts cluster, naming its sheet; it is the
display's one export home.

The count standings. The Sheets list is also the count
surface's home: the kind set the list carries includes count
and checklist (section 33's kind rule), their rows carry the
pick acts of the operational surfaces (Open as count, Start
run, Resume where a session stands), and a sheet with a
session standing carries its session mark in the row and on
its strip tab. The sessions home of the operational surfaces
stands retired: its rows are the list's session-marked rows,
and a closed session's recount standing opens from its row.
A session opened from the list stands in the stage with
the strip standing at the foot, in the same window
(Operational surfaces, The sheet pick); no fold stands
beside the work.

Search. The list's head in its expansion carries the
surface's search field (the kit SearchField); the facet
overlay's search facet is the same field's standing inside
the overlay, not a second field. The field's scope derives
from the list's selection. With no sheet selected, the
scope is the sheet set: the field filters the list by name,
kind, and standing, and every count on the home states the
whole set. With a sheet selected, the scope is that sheet:
the stage's scope chip names the sheet in the stage head,
results stand in the stage as the sheet's matching lines
with their location and membership marks standing, and the
stage head's counts state the whole sheet. Clearing the
chip (one act) or clearing the selection returns the scope
to the set; the query text survives both acts, and picking
a sheet while a query stands re-scopes the query to the
picked sheet. The list's standing is the set-level query's
product: a query entered with no selection standing filters
the list; picking a sheet re-scopes that query into the
sheet and the list keeps its filtered standing; a query
entered or changed while a selection stands scopes to the
sheet and does not filter the list; when the scope returns
to the set, the surviving query takes the set as its scope
and the list restates under it. Search is display state: it
moves no counted state, no selection beyond the acts named,
and no count on the home.

Movement: the population and a sheet stand one act apart in
both directions. From any tabular display, the standing
selection's act "Open in sheet" names the sheets the
selection's items stand in and opens the picked one. From a
sheet line, selecting the item frames it in the population's
displays under the link law. A sheet display's scope chip
names its sheet; clearing it is the act back to the whole
population. The sheet scope is the stage's slice, not
a window filter, unless the user publishes it as one through
the filter act; the window's other tiles keep their own
scopes.

## Operational surfaces: count sessions and checklists

Count sessions and checklists are one working-surface skeleton
with two standings: a scoped header (what is being counted or
checked, against which standing record, by whom), the working
grid (lines against the record, entry in place), variance or
completion surfacing as the work proceeds, and the close as a
named act in a standing footer bar whose requirements stand as
facts. The skeleton's departures are named in its instances,
never smoothed.

The start. A count or a checklist run opens in one act from its
standing context: the imported sheet that prompted it (Open as
count on the sheet's row), the open place (Open count on the
place's start card), the standing selection as a checklist run's
target (Start run). The counter's identity comes from stored
user info and is never a field; the date is served and is never
a field; the scope defaults from the context that prompted the
start. A scope the context cannot supply stands as the surface's
own pick form (the places tree for a count's scope, the register
pick for a run's target), never a stack of dropdowns and never a
wizard. Where a count and a checklist both stand open from one
source, the choice stands as the two starts' own acts.

The sheet pick. The sheets stand on the sheet home (Sheet
displays): one list over every kind, standing as the strip
and its expansion, each sheet with its kind standing on it.
There is no separate pick face. Open has two purposes and
the act names which. The display entrance (a sheet's strip
tab, or its row in the expansion) is read standing: it
admits the sheet's lines, memberships, and overlap, claims
no session, and carries no entry act; counting from a
display is a further named act standing in the display's
head, never a mode the display grows. The counting entrance
claims the session: a count sheet's act takes Open as
count; a checklist sheet's takes Start run; the act's label
follows the sheet's session standing (a sheet with a session
counting takes Resume; a closed session's row opens its
recount standing). The counting acts stand on the
expansion's rows and, for the displayed sheet, in the stage
head; counting a sheet not currently displayed takes the
expansion act first, one act more than counting the
displayed sheet. Sheets of kind inventory, shipment, and
work package carry no pick act and are not offered. A file
arriving through import is matched against the export
signature (the tracker-sheet-export-v1 contract and its content
fingerprint, computed over the sheet's content, never its
name). The match standing stands on the file's row as a mark:
Exact, Probable (Jaccard at least 0.5 or containment at least
0.9 against a known sheet), or No match. An Exact sheet stands
as itself; a Probable sheet stands pickable, and its pick opens
the staging review; a No match file stands by its file name
only, kindless, and is never offered as a count. Picking a
count or checklist sheet opens its session in the stage in
the same window: the working surface takes the stage (its
preview in the bar form at that width, section 34's narrow
standing) and the strip stands at the foot; the session's
own acts return to the home.

The open act's standings. With no sheet selected and a
population standing, the stage head stands with the
lifecycle and display acts disabled, never absent, over the
stage's empty fact; the counting act stands absent, its
name being the selected sheet's kind-derived purpose. With
no sheets standing, the open acts stand absent and the
intake acts (Import, New) stand in the strip.

Navigation. The session is a StateStore record and its line
acts commit in place per act; the one unstaged residue the
model admits, a typed-but-uncommitted stepper value (and,
on a checklist run, a failed line's note), commits on the
act that leaves its field, so navigation away from a session
in progress is a non-event and no guard stands. The session
record carries the working position (group and current
line); Resume restores that standing exactly. Display
navigation is free: the display entrance carries no work.

List rows and standings. Every list row on the session
surfaces stands in one grid template: a mark column, the name
column (the only flexible column), the count column
right-aligned tabular, the sections column right-aligned
tabular, the source column, a match column, and an act column
with the act at full column width; a cell a row does not carry
stands empty. The merged sheet list carries its own tile-width
template (the full template's fixed columns total more than a
tile carries): kind mark, name, line count and overlap count
in fixed tabular columns, the session mark, the state mark,
and the act column, at one row height; the source standing
stands on the sheet's display, not on its row.
Standings stand as fixed-geometry marks keyed to a legend at
the card foot, never as text badges: kind marks in the sheet
faces' legend vocabulary (Count the tally, Checklist the list,
Inventory the circle, Shipment the square, Work package the
diamond), match marks (Exact filled, Probable half-filled, No
match crossed), session standings (Open hollow, Counting
half-filled, Closed filled with a check, Recount the return
arrow). A name ellipsizes in its column, never wraps; the full
name stands as the row's title.

Search and filter. Both surfaces (the merged sheet home and
the working grid) carry the estate's forms and no others: the
search field (the kit SearchField) and the Filter act in the
surface's head, and filtering in the sheet faces' facet pop
(labelled facet selects, "All ..." first; the foot's Shown
count and Clear act). The home's facets are Kind and Match;
the grid's facet is the lines' counted standing, and the
home's search follows the selection-aware rule of Sheet
displays. No legend acts as a filter. Search and filter are
display state: counted state, selection, and the close rule's
facts are untouched, and head and group progress state the
whole set under any standing; the Shown count stands only in
the pop foot and the filtered head. A match inside a folded
group surfaces with its group standing shown. A search with
no matches stands as the empty fact ("No sheets match", "No
lines match"), the search text standing in its field.

Stored user info. The browser's local storage carries the
operator's name and initials and the surface's convenience
preferences, and nothing else: no inventory data, no session
data, no line standings. First run asks the name once (one
field, one act; initials derive from the name); every later
surface carries the identity standing, and the sign-off is
prefilled from it. Session state never stands in local storage;
its home is the StateStore (backend track, B18).

The counting grid. Columns: Item, Expected, Counted, Variance,
and the line acts. The lines stand grouped. An imported sheet's
groups are its own sections: the export's Items-tab group
boundaries, names and membership as exported. A sheet carrying
no sections arrives as one group, named as such. A pack-derived
scope groups by the scope's own structure: by zone where the
place carries zones, else by item type. Finds stand as their
own group. A group header carries the fold, the group's name,
its line count, and its counted progress (counted of total);
folding is display state and touches no line's standing. The
group name stands in a column capped at 480px and the line
count in a fixed 64px column: at the cap the name ellipsizes
and the counted progress stands at a fixed left edge, so a
name at any length moves no other standing. In the close bar
an incomplete group's name ellipsizes inside its own
requirement element; incomplete groups are named individually
while the names fit the bar, beyond which the first three
stand by name and the remainder compacts to a count.

Selection and counted state are distinct standings. Selection
is the checkbox dress, held for the next act; counted state is
the line's mark. Marking stands at three levels, each level's
extent named on its face. The line level: the stepper, As
expected, Count as zero. The group level: the header's
tri-state select box (none, some, all of the group's lines
selected, the partial standing dressed as a dash) and Mark
group as expected (n), standing only where the group's
selected-uncounted extent is nonzero and acting on that group's
lines only. The selection level: a selection bar standing while
a selection stands, carrying the selected count, Mark selected
as expected (n) and Count selected as zero (n) with n the
selected-uncounted extent, and Clear selection. The all level:
Mark all as expected (n) over the set's uncounted run. The
counted value stands once per line in one control, the kit
QtyStepper whose centre is the entry field. An affirmative zero
is a counted line; an uncounted line stands visible as
uncounted, its field empty, and never reads as a zero. Variance
is a served derivation standing as the work proceeds. An
unlisted find is a first-class line with its own mark and row
dress, added by the grid's Add find act (pick the item, enter
the count); a find has no expected and takes no bulk act. The
blind standing drops the Expected and Variance columns and
bars expected-revealing and bulk acts at every level (As
expected, Mark group as expected, Mark all as expected, the
selection bar entire, and every selection control): the
groups stand (names, line counts, counted progress, the fold),
and per line the field, the stepper, and the zero act only;
comparison stands at close.

The preview. The kit's media form stands at small size in a
preview panel on the working surface, showing the current
line's item depiction in the media passage's order (diagram
ahead of photograph, manual page, PDF), meet-fitted entire.
The preview follows the current line at no added act; at a
group header it shows the group's first line's item. A line
whose item carries no depiction shows no preview: the panel
does not stand. Its caption carries the item's name and ID
only. At desktop widths the panel stands as a side column
(232px); at tablet widths it stands as a collapsible bar over
the grid, and the grid keeps every column, the entry column
included, at both widths.

The close. The footer bar carries the requirements as facts:
all lines counted, variances coded, the counter's sign, the
verifier's sign. Progress toward the close reads per group: a
group standing incomplete stands named in the footer as an
unmet fact (its name; its progress stands once, in its header).
Close requires all four; the verifier is never the counter.
The footer bar is a content bar on the card ground; the frame's
status rail below it keeps the frame's accent, one value across
faces and states, shared with no content region. Close locks the session's lines in every standing;
correction is a recount session linked to its parent, opened at
close over the variance lines past tolerance (zero on an
instance line, a tenth of expected rounded up on a quantity
line), never an edit of the closed session. Session states, as
dressed: Open, Counting, Closed, Recount. No state is a mode.

The checklist run. A run stands against an item or a place,
named in its head; its start takes the standing selection as
target, or the register pick where no selection stands. The
template's sections group the run's lines; a section header
carries the fold, the section's name, its line count, and its
standing progress. One check cell per line: one act to check,
one act to fail. Check group (n) stands in the section header
where unchecked lines stand in the section, n the unchecked
extent, and checks the section's unchecked lines; a line
checked wrong is unchecked per line in one act. A failed
line carries its note on the face (the note form of the media
passage: one field, in place; the note text stands in the
line's sub-row with author and date served). Mark all stands
over the unchecked run with its extent named. Completion: a run
completes when every line stands checked or failed and every
failed line carries its note; a failed line travels as a
finding against the target and does not block completion. The
Complete act stands disabled while a line stands unchecked.
Sign-off is the checker's single sign. Run states, as dressed:
Open, Running, Complete.

Templates. A checklist template is a sheet of kind checklist
(backend track, The sheet model), pack-carried or authored.
The authored template's editor is a pane standing beside the
template list: one field per line, the order handle on each
row, Add line and Remove line on the rows, Save template in
the head. The template list distinguishes Pack and Authored in
its dress.

## Saved views

A view is a named saved window arrangement: every open window's
pane tree, the tile in each pane with its stacks, each tile's
display-state record, each window's display-state values (the
window-scroll option among them), window order, and the fronted
window.

Home: the StateStore operational surface (backend item B18). The
view record is its first specified citizen: one record per view,
a CAS put under audit, read by get. A view is not pack data; it is
not published and not exported.

Flows stand in the Title Bar's layout controls, in the Views
control: save under a user-given name (save-over replaces by CAS),
load, rename, delete, and list.

The Views control's face composes from standing kit members: the
list stands as a kit menu carrying one row per view, the fronted
view marked in its row; save stands as a name field and its act
at the list's head; rename is an inline field in the view's row;
delete is an armed act in the row, in the armed form of the
Settings surface. No member is invented for this control.

Load replaces the window set and restores tiles by identity and
saved display state. An unbuilt portion or uncarried slice stands
in honest-absence form and the load completes.

A view does not capture population data, working state or drafts,
shared filter state, the standing selection's target (selection
stands empty on load), or the open pack. Tiles are pack-agnostic;
the pack id stands in the record as provenance only.

Saved-view recall never touches working state. Recall over dirty
panes is a named disposition act reusing `migrateWork` semantics.

## Charts

Charts are a first-class tile class; a chart is a tile entire.
Selection in a chart propagates as filter or highlight through
shared filter state, under the link law (one hop, non-transitive).

The dashboard is a composition surface whose content is chart
tiles. The winner's dashboard summary is its default composition
and the source of the candidate chart inventory: readiness-state
counts, readiness rate, archetype counts, service due and overdue,
EROs open with deadline severity distribution, awaiting parts, and
waivers. Register lens measures stand as candidates beside them:
located-ness, fullness, last-verified age, shortfall presence.
Readiness-report measures (register item G24) are candidates only
when their backend stands.

The designed chart set stands at ten tiles: readiness by state,
service due, archetypes, ERO deadline severity, shortfalls by
class, population by FSC group, awaiting parts by system,
located-ness by place, last verified by place, and condition by
status. Every measure is a served derivation or frontend
arithmetic over served counts; located-ness stands as a served
rate with no denominator on the face. Readiness rate and waivers
stand as strip figures only; no chart tile carries them, and a
tile for either is an open design item, not a standing form.

A chart's form is its graded form, fixed: the Detail standing
carries per-category bars (the stacked bar on readiness by
state), the Summary standing the stacked reduction, and density
is the control that moves between them. No form switch stands
on a chart tile: the bar and stacked forms are the density
standings restated, and a switch over them fronts no choice
density does not already make. A pie form stands nowhere; if a
pie form is priced for part-to-whole data, the form switch
returns with it as the switch's one independent choice. The
advanced layer (group by, stacking, sort) stands nowhere as
built: it returns only with an opener act on the tile, a closed
default standing, and a body that never cuts the tile's legend.
Summary reduction is owed on located-ness and last verified:
their Summary standings carry the Detail body today, and the
reduction is a build obligation, not a standing form. The chart
kit family is priced in the master plan (unit U12); no chart
member stands in the kit today.

Named lenses are sheet display-state presets (lens-a,
`COMPETITIONS.md` section 15.2). Register item R18 closes on the
lenses half.

## The display slate

The dashboard's default composition is the stat strip over the
uniform chart-tile grid: five strip cards (vehicles, FMC, NMCM,
NMCS, hold) carrying the fleet's headline facts, the chart tiles
below in their graded forms. The composition stands at desktop,
tablet, and empty; the empty standing owes the roster's absence
form, and a zeroed strip and grid do not satisfy it. A tile's
facts stand in its legend and bar values; a fact with no tile
(waivers, EROs open, awaiting parts) stands on the strip, and
removing the strip removes the fact's only home.

The readiness surface is the strip over the shortfall matrix:
six strip cards (total items, unlocated, shortfalls, awaiting
order, missing status, damaged) and the class-by-place matrix
under class, bay, and FSC facets. The strip carries all six
cards at every width; a card that falls at tablet is a defect,
not a fold. The facets stand in the adopted filter form (one
filter act on the display's own title line, the facets in its
overlay); the standing select row is a build cure owed, not a
standing form. Shortfalls stands once as a fact: the strip card
and the matrix total are two homes for it, and the build carries
one.

The MMP board's read face groups its tasks by status (backlog,
this drill, in progress, hold parts, done verified), counts
summing to the bar's task count, with the calendar standing
beside the board under the board/calendar switch. The bar
carries add task, import, and export as icon acts; the write
side is the pane (section 27). A task's status is the column it
stands in, stated as text by the column head; no grouping by due
window stands, because a due column mislabels tasks the
standing date has not reached and states no status anywhere.
The health legend keys one mark to one fact; the hold and
high-priority facts carry separate marks at build, the shared
warn mark a named defect until then.

A print packet opens with its index, then stands one document
per ground: the inspector packet, the downtime packet, the
shadow board, the labels. Each document is taken out of the
packet whole; no two documents share a ground. A document names
the derivation it prints in its head fields, and its figures
reconcile with the surfaces that serve them.

## Focus viewer

The focus viewer is bound to the standing selection. Selecting
anywhere frames the selection's depiction at focus zoom. It is
depiction-agnostic and stands in-context by default; isolate is
the viewer's own control. Panel is data; the viewer is depiction.

Control set, icon form with tooltips: framing (selection, all),
visibility (context, isolated, hidden), and zoom-to-selection.
Mode is not a standing control: it stands on the stage's own
surface as a node-conditional control, present only where the
standing node carries both a 3D mesh and a 2D diagram at the
standing level, absent where the choice does not exist
(`COMPETITIONS.md` section 26.5). Selection runs both
ways. Viewer controls are Lucide icons, composites, or
svg-graphics glyphs; a glyph that misleads convicts, and an
unfamiliar glyph accurately named by its tooltip passes.

The viewer set is not a duplication; it stands as a priced keep
(`COMPETITIONS.md` section 21.3). Its two placements carry
divergent standing state (the Focus frame at 2D plan; the
Secondary viewer at 3D perspective), so hoisting the set to a
common area abolishes the second pane's acts. The set stands per
pane: 40 in a frame toolbar row, 84 in the three stacked form
rows. Both hoists (Title Bar, bottom bar) stand convicted on the
record and do not stand.

Viewer forms by depiction kind:

- Photograph (photo-b, cured): Framing and Mode stand restored
  alone; Visibility never stands over a photograph; the selection
  is marked in the depiction; the Mode state name stands cured.
- Depiction-less item: the stage carries the item's name alone
  on an empty stage (absent-a, thinned). Register items R15 and
  R16 close on these forms and the places tree.

### Viewer portion: owner input addendum

Owner input confirms what already stands: the focus viewer
bound to the standing selection; selecting in any display
frames the selection's depiction at focus zoom; the control
set (mode, framing, visibility, zoom-to-selection); and
selection running both ways, so a locator entry's click
selects and zooms, and a depicted part's click selects.

The input adds four requirements the viewer portion's mockup
round carries:

- Hover-preview isolation. Hovering a locator entry or a
  depicted part transiently highlights that component and
  grays the rest. The preview is distinct from the standing
  selection and from the viewer's standing visibility
  control; it commits nothing. The round decides the
  gray-out's rendering form and the hover and click
  relationship: hover previews, click commits.
- Component locator. A parts and assembly tree for the
  depicted vehicle or assembly stands as a locator surface,
  the outliner form applied below the place level. Its
  entries carry the pointer relationship to the depiction:
  selecting an entry frames its component, and the
  depiction's selection highlights its entry.
- System layers. The depicted vehicle's systems stand as
  depiction layer filters, on the anatomy explorers' system
  layer form. A layer selection shows its system's
  components in the depiction and in the locator together.
- Composed window candidate. A window arrangement with the
  viewer large, the details and locator at the right, and
  stats along the bottom stands as a default-arrangement
  candidate under the composition model. It is a candidate
  default view, not a fixed layout; every surface in it
  stays placeable, and it competes with the ratified default
  view rather than amending it.

Seed set for the round, mechanisms only, one line each:

- Complete Anatomy: layered systems over one body, pointer
  cards, and a selection that showcases its structure by
  isolating it in place.
- Visible Body Human Anatomy Atlas: system layer toggles and
  search-to-structure highlighting over the same body.
- Car Mechanic Simulator, inspection mode: part-level
  highlight and isolation on a vehicle, with the parts list
  and the depiction selecting each other.

Open questions the round decides:

- The hover gray-out's rendering form: opacity fade or
  desaturation.
- Whether hover isolation applies in 2D plan as in 3D
  perspective.
- The locator tree's depth: assembly level only, or part
  level.
- The system layers' home: a viewer control, or a filter
  facet on the display.

### Viewer portion: drill-down and the selection as hub

A second owner input extends the addendum on four points.
The addendum's locator-depth question is settled in one
direction by it: the tree goes to part level where the
pack's register carries parts.

Hierarchical drill-down is the viewer's core navigation.
The depiction stands in nested levels: vehicle shell,
assembly, sub-assembly, part. Each level's selection is the
next level's frame: selecting the wheel frames the wheel;
selecting the tire, the rim, or the bolts inside it frames
that part. The locator is the inventory list itself in tree
form, mirroring the hierarchy level for level, and
selection in the tree and in the depiction are the same act
at every depth: a tree entry's click zooms the depiction to
its node, and a depicted node's click stands as its tree
entry's selection.

System membership is a selection axis alongside the
hierarchy axis. A part belongs to a system (the fan to the
cooling system), and a selection can expand along that
relation: isolating the selected part's system shows the
system entire, not only the part. The expansion rides the
viewer's standing visibility form; the system layers above
are the same relation read as a standing filter, and the
two forms share one relation, not two lists.

The depiction fallback chain is a rule. Where a specific
diagram or 3D component exists for the selected node, the
viewer zooms to that depiction. Where none exists, the
node's view is its connected media set: the pictures, the
manual pages, the blueprints, and the parts records that
relate to that one node, assembled around the selection.
The selection is the hub: every record and medium relating
to the selected node is reachable from it. The media set's
home is the Panel: the details surface carries the set, and
the viewer stage keeps the absent-a form for a
depiction-less node (its name alone on an empty stage), so
the fallback adds the set beside the stage rather than
filling the stage with it. The set's standing sources are
the packs' own: media mappings, manual pages, renditions,
meshes, and specs. A node carrying no media at all stands
in honest-absence form in the Panel: the datasheet alone,
with no media section.

The relation model stands as an open question for the
portion's study, not decided here: how the three relations
(hierarchy, system membership, node-to-media) are authored
and stored: as standing structure in the pack registers
themselves, or as a derived relation index built over the
registers. The study prices both forms against the
registers as they stand.

Placement across both inputs is the mockup round's to
decide, not the record's. Every placement question the
inputs raise (the composed window's arrangement, the
locator's side, the stats' home) stands as a candidate
axis for the round, graded against the seed references'
arrangements and the ratified default view. The sketched
arrangement in the first addendum stands as one competing
candidate on that axis. No placement is fixed by the input
text.

Viewer behaviors of the kind the inputs name are toggles
or defaults, not fixed forms. The named behavior set
stands as preference-class items under the toggle
classification (Class D application preferences, with
per-display display state where the composition model
already puts such values): auto-rotate on or off;
zoom-to-selection on select on or off; hover gray-out on
or off; and the gray-out's rendering form where it stands
as a preference rather than a round decision. Each item
carries a named default: auto-rotate off, zoom-to-selection
on, hover gray-out on, the rendering form at the round's
graded form until a preference stands. The round's charter
includes grading which behaviors earn a standing toggle
and which stand as a single fixed default with no toggle,
under the priced-keep discipline applied to settings
exactly as to text: a toggle stands only where a user
plausibly flips it in ordinary use.

### Viewer portion: the hybrid arrangement (round 24)

The default arrangement's candidate is the hybrid of
COMPETITIONS.md section 24, graded 72 against the
ratified default's 68 on the owner's stated grounds:
the composed window (viewer large, details and locator
right, stats bottom) in its cured form, carrying the
wheel treatment, the media surface, and the mini
viewer below. The ratified default view of section 14
stands as the prior ratified form in the record; the
composition model is untouched, and every surface in
the hybrid stays placeable under it.

The wheel treatment is the level-two dress discipline
for any node's own diagram: the parent groups wear
the fade dim, the selected child stands in accent
with a dashed preview ring, and the locator carries
the node's children under the selection with the
preview row held out of the dimming. The form is
C's, taken by measure in section 24.2, and it governs
wherever a level-two diagram stands, not only the
wheel.

The media set's home is restated. The drill-down
passage above placed the set's home in the Panel;
that placement does not stand. For a node with a
depiction, the set stands in the side column as a
media surface of additional assets beside the
depiction: diagrams ahead of photographs, the manual
page carrying page movement in the column and an
expand act into the stage, the PDF manual carrying
the expand act; the depiction standing in the stage
does not re-stand in the surface. For a node with no
depiction, the fallback form stands: the set is the
view, assembled in the stage, and the rail's selection
segment records Depiction: None. The datasheet stands
in the side column's card, and no media section stands
in the card or the rail. One
media set, two standings by depiction presence, no
duplicated home.

No form switch stands in the media column, at the
shell or at any other node. The column's order is the
pack record's authority order and is not display
state. A node's depiction-form choice is exercised
at the stage alone, by the mode switch where the
node carries both forms; a column form reaches the
stage by its row's expand act where the row carries
one (the manual page and the PDF manual); the diagram
and photograph rows carry no expand act
(`COMPETITIONS.md` section 30.2).

Notes stand in the media set as its last kind. The
pack-carried kinds stand in pack order (diagram,
photograph, manual page, PDF); the notes group stands
after them, because the surface's order is the pack
record's authority order and a note annotates the
record rather than standing in it. A note carries one
field, its text; its date and author are store-served
record data, shown as caption, never fields. The
note's write face stands in place on the media surface
in both standings. In the side column, the add act
stands at the foot of the notes group carrying its
text label as a priced keep (it creates a kind that
stands nowhere else on the surface), the editor opens
in the note row's own place, and for a new note at the
foot where the act stood; removal stands only inside
the editor. In the fallback assembly the note stands
as a wide card carrying its full text, and its editor
opens in the card's place. A note row carries two
acts: expand, which opens the note's full text in its
row as a read standing, and edit. The standing row
folds its text at two lines; reading a note entire
never requires the write path. One editor stands at a
time on a surface; while one stands, the add act
stands disabled, never absent. The surface reserves
its scrollbar gutter, so an editor opening moves no
row sideways. Note storage and travel stand in the
backend track (the StateStore's third specified
citizen); notes never enter the published pack.

The cascade's root is the place: the drill path runs
place, shell, assembly, component. The mini viewer
stands in the main stage's bottom-left corner below
place level, and permanence attaches to the root: the
place mini is a permanent standing element there,
pinned at the strip's head outside the scrolling
region. At shell level the place mini stands alone,
showing the place with the drill target marked; below
shell level the shell mini stands inside the scrolling
region as the next ancestor, and the deeper ancestors
are the variable part, standing under an expansion
state whose default standing is collapsed (the pinned
mini plus a chip counting and, on its expand act,
naming the hidden ancestors), with an auto-expand
preference in the locator head standing OFF by default.
Expanded, the deeper minis stand outermost first in a
horizontally scrolling region with the shell mini
pinned outside it; the strip never wraps and never
shrinks a mini. Every mini stands at one size, 184 by
176, the shell mini and the deeper minis alike, at
desktop and tablet widths alike. A scrolled standing
is a real scroll position snapped to a mini boundary,
so the first mini in view stands whole and a partial
mini stands only at the region's far edge. The strip's
controls stand in a pinned chip column at the shell
mini's right: a collapse chip carrying the collapse
act alone, with no count in the expanded standing; a
hidden chip, standing only while a mini is hidden by
its hide act, whose count is the hidden count and
whose restore act names the hidden minis; and a
position chip, standing only while the strip is
scrolled, whose left and right counts are computed
from the live scroll geometry at the current width.
At tablet width the chip column leaves the flow and
overlays the strip's top-right corner, so the track
keeps a whole mini. Each track mini's head carries
its swap act and its hide act beside it; a hidden
mini returns by the hidden chip's restore act, and a
collapse-hidden ancestor returns by the collapsed
chip, whose count is the hidden count there
(`COMPETITIONS.md` section 29). Each mini shows its own
level with the descendant on the drill path marked
from that descendant's bounds, computed in the
depiction's own coordinate space; at place level the
mark is zone-grained, standing on the zone containing
the drill target. A mark outside its mini's framing
stands as an edge indicator at the target's projected
position, a button whose act frames the target in the
mini. A level carrying no depiction takes the name
form: its mini carries the level's name and its count,
no depiction and no mark. Each mini carries one swap act
exchanging that ancestor's view with the main view,
bringing a scrolled-out mini into view as part of the
act; selection and drill state survive the swap
unchanged. No mini stands at place level, and a mini
carries no control set beyond its swap and hide acts,
with the one exception the next paragraph states:
the viewer's framing, visibility, and zoom acts apply
to the main view (`COMPETITIONS.md` sections 26.1 to
26.3, 28.2, and 29).

The place mini carries the mode switch in its head
where the place carries both depiction forms, and
nowhere else: a place carrying one form stands in
that form with no switch, and a depiction-less place
stands in the name form. The switch is the stage's
own two-icon segmented pair at the head's sizing,
its tooltips naming the forms (3D perspective, 2D
plan); its default standing is the plan form. The
mini's form is the viewer pane's display state, the
mini's own value: no stage switch writes it, and
flipping it moves nothing on the stage; the stage's
mode over the standing node and the mini's form over
the place are two subjects under two switches. The
mini stands in the fixed 184 by 176 box in both
forms, the depiction meet-fitting entire inside the
box, so a flip changes the drawing alone. Below
shell level the place mini keeps its switch; the
deeper minis carry no switch: each renders its
level's standing mode state, the form the level
stood in when it was the stage's subject, and the
swap act is the route that brings a level to the
stage, where its switch stands (`COMPETITIONS.md`
section 30.3).

The drill-path cascade is one datum with more than one
display form. The locator tree is its standing text
form and stands in every state; the stage's cascade
rendering is display state over the same path in three
forms: the text form (a breadcrumb bar at the stage's
head, every ancestor crumb a return act, a long path
eliding its middle under a counted expand act), the
diagram form (the ancestor strip above), and the
hybrid form (the breadcrumb bar plus the root mini
alone). The default form is text; the form switch
stands in the locator head beside the auto-expand
toggle, and switching forms changes nothing but the
rendering (`COMPETITIONS.md` section 26.4).

### The place level

A place's depiction availability is one of four
standings, and the place level's form follows the
standing (`COMPETITIONS.md` section 28.3):

- Both: a scene source and its 2D projection both
  stand carried for the place. The place's depiction
  stands in the stage, the scene or the projection as
  the standing form; the mode switch stands on the
  stage's corner under the mode law. Below place
  level the same choice stands again on the place
  mini's own switch, in the mini's head, as the
  cascade passage states.
- 3D only: the scene stands carried for the place and
  no 2D projection stands carried. The scene stands in
  the stage; no mode control stands; no text records
  the absence, the missing switch is the record.
- 2D only: an authored plate stands for the place and
  no scene stands. The plate is the stage; no mode
  control stands; no text records the absence, the missing
  switch is the record.
- None: no scene and no plate stands. The gallery
  stands (below).

The places tree and the locator carry one hierarchy:
the site, its child places, zones under their place,
types under zones, instances under types. The places
tree's root and the stage's place framing are one
selection, two ways. The scene source is per pack
(`spec/backend.md`, the scene contract); carriage of
its forms is per place.

Instances and types at the place level: in a
depiction, the place's instances stand at their
placements, and no type form stands in a depiction. In
the locator and the gallery, a type node carries a
count and expands to its instances, named individually;
the type is a grouping, never a pick target, and
picking takes the instance at every level. A count
reads against its containing head: gallery counts are
the place's, locator counts are their parent row's.

The gallery: in the none standing, the place's
population stands as session cells, one per type: the
type's rendition, its name, its ID in no-wrap form,
and its count, the foot bottom-anchored with the count
in its own fixed position. A photograph stands in a
cell only where the place's items carry one in media
mappings; the rendition stands otherwise. Where a
type carries both a rendition and a photograph, the
gallery head carries the form switch beside its
density control, standing only when at least one of
the place's types carries both forms, and every
both-form cell flips together; single-form cells are
unaffected, and the value is the gallery display's
own display state. No standing pack carries the pair
for any type, so the switch stands nowhere today
(`COMPETITIONS.md` section 30.2). A rendition's
own caption band does not stand in the cell; the foot
carries the name. The gallery carries the display's
density control in its head row; the Detailed standing
adds the type's readiness field to each cell. A type
cell opens to its instance cells, each carrying the
instance's name, its uid, and its zone; an instance
cell takes the instance into the drill. The membership
sheet (zones by types, counts only) stands as a
switchable display of the none standing, not its
resting form.

The resting state: with no selection, the viewer
stands at the place level of the open place, in the
standing form of that place's availability. The
selection stands empty; no Panel stands; the datasheet
card stands reduced to its Selection: None pair; the
rail carries no selection segment; the locator stands
at the place's tree. Roster
tiles stand in their own pane or window, never inside
the viewer's stage; a selection dresses the viewer
pane and the rail's selection segment, and the tiles pane stands.

## Displays: priced forms

Display switching: the standing frame tabs win
(`COMPETITIONS.md` section 21.2). The marginal cost of switching
is zero against the 39 tabs row that stands regardless. Sheet,
Table, and Dashboard stand as separate tiles. An internally
switched tile is not barred; on this evidence it is unneeded and
unpriced.

The filter form (`COMPETITIONS.md` section 21.1, adopted): one
filter button stands on the display's own title line, never in
frame chrome. The full FilterBar stands on demand as an overlay
card that does not displace the table. The overlay carries
search, the facet groups of the filter facet set (below) as
collapsible sections in the same card, density as a control,
and the shown count, and opens at the table's standing density.
No facet earns its own row, and no facet stands outside the
overlay. The overlay stands bound to its host tile: its height
never exceeds the tile's, its foot (the shown count, the clear
act) standing one internal scroll away at most, at every width
(the sheet competition's cure, `COMPETITIONS.md` sections 22.4
and 22.5). The head stack above the
table reads 36, returning 27.4 from the standing 63.4. Cures
standing: the overlay is a true overlay; it opens at the table's
standing density; the button carries a data-tip and an aria-label.

The filter clears from the overlay: a clear act stands in the
overlay, and the filter button carries the standing filter's
count as its active indication while a filter stands (the count
counts standing facets). Clearing
publishes an empty filter to the window's tiles in the same act.
The recorded trap stands as a rule: a control appended to the
Table view's column head stacks as a new line and returns nothing;
the title-line row form is the cure, here and in every relocation.

The filter facet set: one filter record, a set of facet values;
an empty record is the whole population. The shared facets
stand in the window-scoped filter record under the link law;
per-display facets stand in the tile's display state, never in
the filter record. Every facet is served as an indexed or
derived slice; none is a whole-population pull. The location
dimension stands in the exact-and-subtree form; the analytics
model's root-bay form does not stand.

| Facet | Values | Scope |
|---|---|---|
| Text | the standing search fields (id, names, part number, NSN, system or kit, location id), plus CAGE and manufacturer | shared |
| Location | subtree pick, exact location, unlocated | shared |
| System / kit | system values; kit membership (in kit, in no kit, named kit) | shared |
| Category / kind | the item kind and category values the pack serves | shared |
| FSC group | derived from NSN | shared |
| Condition | condition code values, plus UNSET | shared |
| Status / readiness | the served state labels (FMC, NMCM, NMCS, HOLD, and the pack's own vocabulary) | shared |
| Verification | verification status values | shared |
| Shortfall | shortfall class; shortfall present; none | shared |
| Quantity | on hand zero, on hand positive, below required, below reorder point, short quantity present | shared |
| Dates | calibration due (overdue, due within a window), need date, last verified age | shared |
| Membership | in or not in a named sheet; in any or none of a kind; in two or more active sheets; claim strength (allocated, soft-claimed, unclaimed) | shared |
| Depiction | depiction standing, depiction absent | per-display (Sheet, viewer) |
| Density, lens, sort, grouping | the display's own | per-display, never in the filter record |

The membership facet is the sheet model's own facet family;
its sheet pick renders from the sheet list inside the overlay,
never as a second list. A derived sheet's saved predicate is
a filter record stored on the sheet (backend track, The sheet
model); it is not the window filter, and neither overwrites
the other: opening a derived sheet shows its predicate as the
display's standing scope, the window filter refines within
it, and the intersection is served as the slice with both
records named in the header. A filter record is saveable in
exactly two homes: as a derived sheet's definition, or not at
all. No preset store stands; the old analytics bookmarks
re-enter, if they return, as derived inventory sheets.

Control relocation, general (`COMPETITIONS.md` section 21.4): the
filter button is the one relocation adopted. Every other common
control stands where the ratified face puts it.

Search (`COMPETITIONS.md` section 15.10): the grouped palette
(search-a) stands, carried by the kit CommandPalette member.
Cures: counts stand out of the badge slot; item
rows carry their place; the palette anchors to its field.
Palette dismissal: Escape closes the palette, an outside click
closes it, focus returns to the search field, and dismissal
changes no selection.

Datasheet (`COMPETITIONS.md` section 15.11): the Panel strip
expands from 96 to 190 for the full datasheet (data-a); blocks
stand as cards. The 94 standing strip tax is priced. Cures: card
widths follow content; titles stand whole at both widths; the due
date stands unbroken. Register item R5 closes on this form.

The expansion act: a control on the Panel strip expands it to
the full datasheet; the same control collapses it. Expansion is
a property of the strip, not of the selection: it persists
across selections and across views until collapsed.

The expanded datasheet carries a Memberships block beside
Hold, Open work, and Work packages: one row per sheet the
selected item stands in, each row carrying the sheet's name,
its kind, the claim strength, the claimed quantity, and the
line state, served by the backend overlap derivation (backend
track, The sheet model). Each membership stands in its own
row; no joined string stands.

Polarity: no switch stands; polarity is served state only
(`COMPETITIONS.md` section 15.5). Register item R11 closes. The
conditional surviving form (pol-a, a Status Bar segmented control
at 98) stands named, unpriced, and does not stand unless priced.

Title Bar menu: no menu content stands (`COMPETITIONS.md`
section 15.8). The button stands as the frame's slot. Register
item R1 closes.

Density, scroll, lenses, places tree, grid: see Content model,
Bounded composition, Charts, and Tile roster; each stands at its
competition form as stated there.

## Responsive row

Target forms are desktop and tablet only. There is no mobile form
and no below-desktop form; the mobile critic does not run.

FoldRow is the priced kit fold member (master plan U14):
derived from Steam Power's
ListRow, generalized to N columns, one uniform state across a
table's rows, container-driven. Its contract: fold floors are
derived at natural single-line measure; no cell wraps in any
state. The governing rule: a narrowing tabular surface chooses
horizontal scroll or the fold. Standing assignments: the
Population frame table folds; the full-width Table display
scrolls; queue rows scroll at their floor; datasheet pairs fold
at 156.11.

Frame content inset is space-2 (8 px) on every edge of every
frame. Search fills its row (flex 1 1 0, minimum width 110).

Population face, standing: state 1, with Item whole on line 2.
The Meter-or-Qty right-edge spread stands cured to zero.

Census gaps carried on the record: the full-width Table display's
scroll leg and the queue end state's scroll leg stand on record
text only, with no rendered instance; they stand unattacked, not
passed.

## SVG zoom form

Rules 1 to 8 stand as ruled (study: `archive/SVG-SCALING-STUDY.md`;
rework landed on dev at 3f3e3251, record c56caa0c):

1. Zoom is layout scaling only. A CSS transform zoom is forbidden;
   it defeats the stroke form entire.
2. Strokes carry `vector-effect="non-scaling-stroke"` at the
   priced ladder: wall 2, outline 1.5, dimension 1.25, hairline 1,
   utility 2.5.
3. Text stands out of the SVG, in overlay text inventories beside
   each SVG. No text element stands in any pack SVG.
4. Plate furniture is rendered by the frame, outside the zoom
   surface.
5. The scale bar is the named hybrid: frame-rendered, reading the
   layout scale.
6. Dash rhythm, pattern hairlines, and dimension arrowheads hold
   constant under layout scaling by the same stroke form.
7. Classes not yet in the estate (map symbols, scale bars in
   geometry) are priced before they arrive, under rules 2 and 5.
8. Strokes at width 5 and above stand as drawn mass, unpriced
   (8 strokes stand in the estate in this class).

Standing figures: 301 pack SVGs; 72,115 stroked shapes carry the
form at the ladder; 749 texts stand out: 711 in 284 inventories
(323 label spans, 388 furniture spans), 38 prose lines cut.
Geometry stands byte-preserved under the restyle.

Build-phase obligations: the client overlay renderer (priced in
the master plan, unit U18, at the study's price of about 6 h);
carriage restatement at the next bundle build (backend obligation
B38).

## Input and navigation

Search carries navigation. Keyboard shortcuts are dropped entire;
no shortcut stands in the rebuild. The search bar stands in the
Title Bar's Command Center; the search field is the kit
SearchField. The search route's providers stand
unspecified in the census (portion P3); the grouped palette form
stands at Displays, and its dismissal stands there.

Selection is the navigation act between displays: it is global,
two-way, and framed by the focus viewer (see the link law).

## Text discipline

Text defaults to cut. A standing text stands only as a priced
keep. Any standing text repeated across siblings convicts at bar
zero; a value that varies with its record is data and is exempt.
No explanatory prose ships in any surface. A name stands in
exactly one place. A face's grading carries a face-wide fact
census: every displayed fact counted across all of the face's
regions, and a fact standing in two regions is tabled with its
two homes and a disposition for one of them; a fact standing in
shortened form counts as not standing. A face's grading also
carries a rendered-geometry pass: column edges, row heights,
and sibling gaps are measured on the shipped captures against
bounds stated before the table, and convictions grade as
falls like any claim. Geometry is measured, not eyeballed; a
face whose marks stand in no fixed column fails on that
measure alone, and standings stand as fixed-geometry marks in
fixed columns, never as text badges. Separation is structural: each item stands in
its own row or element; no dot-joined strings; a summary never
restates its title. Buttons never clip their labels. Icon-only
buttons carry no border.

The winner's census stands as the discipline's worked record:
291 nodes and 238 distinct texts at the winner pass, 267 and 206
after the responsive-row pass, with every survivor a priced keep
or data.

## Fundamentals

The UI kit stands and is extended, never reimplemented. Its
foundation record is `docs/UI-KIT-FUNDAMENTALS.md`, a track file
in place on dev and main; this track points at it and does not
copy it. The kit of record is main's tree at the build's start
commit, read fresh at build start; dev is the landing path, not
the reference. Tiles compose from the kit's standing members,
Stack and Flow and the QtyStepper first among them (fundamentals
sections 2 and 3). Kit additions priced in the master plan: the
FoldRow member and its adoptions, the Tooltip's adoption under
the naming law (the member stands in the kit), the quick-toolbar
group form with its seven glyphs, and the overlay renderer named
at SVG zoom form. The scrollbar stands at 5 px in overlay form
(fundamentals section 9); its perceptibility proof is a
build-stage obligation.

One state vocabulary stands across every surface. Features are
added one at a time, in the owner's reorder, each against the
spec he locks for it. Behavior verification in Playwright is
deferred until the tablet and desktop view is good enough; unit
tests and the code gate are not deferred.
