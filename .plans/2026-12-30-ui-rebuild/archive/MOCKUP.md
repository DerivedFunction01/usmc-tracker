# Hybrid Mockup: Plan and Priced Spec

The mockup set for the hybrid shell (SPEC.md: the VS Code frame, the
Eos content model). Four candidates stand in parallel, graded against
each other; the variants differ in arrangement and emphasis only, same
frame, same kit, same content, so the grading compares form. Rounds
run until the time-box closes (owner direction 2026-12-30: iteration
to about 21:45 EST, grades recorded per round in section 9).

Every element's form is priced below: size, padding, location,
variant provenance in the unified kit, and the road not taken where
one was weighed. An element with no price here does not stand in the
builds. All sizes ride the kit's tokens (src/ui/tokens.css on dev);
all components are the kit's members (the five family sheets), never
a parallel look. Icons are Lucide, the kit's icon set, at the kit's
Icon sizes (12, 14, 16, 18, 20) and stroke 1.75.

## Owner-directed additions

Two elements arrived by owner direction during this act, derived
from the reference systems he named (ETC Eos with Augment3d, CAD,
Unity), and are recorded here as additions to the hybrid, not as
lane inventions:

- The selection focus viewer (section 5): one pattern in the three
  references: the selection is global, a viewer frames or isolates
  the selected thing's depiction, and a data surface carries its
  properties. In Augment3d a selected channel frames its fixture
  while the CIA carries its data; in CAD, zoom-to-selection frames
  the picked entity and isolate shows only the selected components,
  the properties palette carrying its data; in Unity, Frame Selected
  centers the picked object in the scene view while the Inspector
  carries its properties. SPEC.md carries the element; section 5
  prices its forms, and its placement is a graded axis across the
  candidate set.
- The viewer control set (section 5): mode, framing, and visibility
  controls on the focus viewer and the 3D display, from the same
  references.
- Workspace frames (section 3.6): the Editor Area's interior is a
  frame workspace, from Eos's workspace model: frames the user
  arranges, each frame holding tabs with one display per tab, tabs
  dragged between frames, and a snapshot saving the whole
  arrangement. This replaces the single tabbed pane (one display at
  a time, mutually exclusive), which the owner named as the defect.
  The single-pane builds stand as the fragment library the frame
  builds compose from; no candidate stands single-pane.

## 1. Frame (priced once, identical in every candidate)

Geometry is the standing frame's own (src/shell/App.tsx on dev),
carried into the study as classes so content can stand in it.

| Region | Form | Provenance | Road not taken |
| --- | --- | --- | --- |
| Root | flex column, 100vh, overflow hidden, bg token | frame as built | page scroll: barred by the spec (bars scroll internally or not at all) |
| Title Bar | min-height 40px, padding 0 space-3, surface, bottom border | frame as built | the old shell's 56px header token: the frame's own 40px stands |
| Activity Bar | 48px wide, surface, right border; entries 48px tall; settings zone min-height 48px on the bottom edge, top border | frame as built; SPEC (settings on the bottom edge) | a labelled rail: the old 208px rail is the discarded face's form |
| Primary Side Bar | 260px, surface, right border, own scroll, padding space-2/6px | frame as built | collapsible at tablet: no width hooks stand in the frame; priced again at the tablet round |
| Editor tabs region | min-height 35px, surface, bottom border | frame as built | filled tab pills: the kit's tab member is the underline form (SectionTabs) |
| Breadcrumbs region | min-height 26px, surface, bottom border, body-sm muted text | frame as built | a second title line: barred by the title duplication leg |
| Editor content | own scroll, padding space-3, bg token | frame as built | content measure past 1280px: the kit's --content-measure caps view stacks |
| Panel | top border, surface, own scroll; height follows the datasheet form (section 4) | frame as built at 200px for the full form | a fixed 200px for every form: the compact strip at 200px leaves a void under the strip |
| Secondary Side Bar | 260px, surface, left border, own scroll | frame as built | no secondary bar: the owner's diagram carries it |
| Status Bar | min-height 26px, padding 0 space-3, surface, top border, muted body-sm | frame as built | pack name in the status bar: barred (the name stands in the Title Bar only) |
| Scrollbar | 8px, border-strong thumb on transparent track, pill radius, ink on hover, accent while active | fundamentals record section 9, priced there, carried here | the platform default: rejected by the owner by name |

## 2. Chrome elements

- Menu button: kit IconButton, borderless, 36px, Menu icon 16. The
  frame's menu slot stood empty; the member fills it. Road not
  taken: a text menu bar (File, Edit): no menu content is specced,
  and text menus are the discarded face's form.
- Title: the standing pack's display name, 600 weight at body size,
  in the frame's title slot. It stands in exactly this one place in
  the set. Road not taken: the app name in the title slot with the
  pack named in a sidebar header: two titled regions, and the
  sidebar header would stand as a second name site against the
  title duplication leg's bar.
- Command Center: kit SearchField at width min(560px, 100%),
  centered; search icon 16 muted; placeholder "Search". The kit
  member governs over the standing frame's plain input stand-in
  (surface-2 fill, 6px radius): the member's form (border-strong,
  radius-sm) is the kit's search form everywhere. Providers stand
  unbuilt per SPEC (slices on demand when built).
- Layout controls: three IconButtons (PanelLeft, PanelBottom,
  PanelRight), 36px, icons 16. They name the three collapsible
  regions the frame carries. Road not taken: omitting them leaves
  the locked diagram's named slot empty.
- Snapshot control: in the layout slot, after the three region
  toggles: a Camera IconButton (36px, icon 16) and the standing
  arrangement's name at caption size, muted ("Snapshot 1"). Frame
  layouts and snapshots live in the Title Bar's layout controls
  (SPEC, workspace frames); the control stands in every candidate
  at the same form, and the arrangement it names is the
  candidate's own.
- Window buttons: three IconButtons (Minus, Square, X), 36px,
  icons 16, at the bar's right edge, per the owner's diagram.
- Activity entries: four buttons, 48px tall, Lucide 20 (the kit's
  largest Icon step), muted ink, accent ink plus a 2px accent bar
  at the bar's left edge for the standing display. Icons:
  LayoutDashboard, Table2, Map, Box, one per display, matched on
  intent (dashboard, table, spatial sheet, 3D). Road not taken:
  labelled entries: the bar is 48px; labels are the rail form
  rejected above. Settings: IconButton, Settings icon 20, centered
  in the bottom-edge zone.
- Editor tabs: kit SectionTabs (underline form): five tabs,
  Dashboard, Table, Sheet, 3D, Focus; the standing display reads
  accent text over a 2px accent underline. Focus is a tab with no
  activity entry: it is a viewer, not a display destination.
- Breadcrumbs: the standing display's name in muted body-sm, a
  ChevronRight icon 12, then the selected item's uid in the kit's
  mono form at caption size, ink, 600. The trail reflects the
  canonical chain (display, selection), never a visit order.
- Status Bar: left, a StatusDot (ok, 8px) with "Pack mounted";
  then "528 records" (the pack's inventory row count). Right:
  "Data as of 2026-12-20" (the pack's served date) and the
  polarity name "Day". The pack component carries status only;
  no pack name stands here.

## 3. Displays

One population stands behind every display (SPEC content model).
Each display carries its own density control on its toolbar
(SPEC: density is a display's own control): a kit SegmentedControl
of ghost compact buttons in a bordered segmented group, caption
size, the standing value accent-soft.

### Dashboard

- Head: the view title "Fleet standing" at the kit's title step
  (18px, 700), no subtitle (a subtitle would restate the title or
  explain; both are barred).
- Stat strip: kit StatCards in ui-stat-strip (auto-fit, min
  150px, gap space-2): label caption uppercase, value at the
  display step (22px, 700) with tone classes (ok, warn, crit),
  badge line caption muted. Five cards: Vehicles 60, FMC 51,
  NMCM 5, NMCS 2, On hold 2. Card padding 10px/12px (kit Card).
- Readiness bar: a study composition over kit tokens: 12px bar,
  radius-xs, border, four segments at the standing counts' shares
  in the status tokens (ok, warn, bad, violet), with the kit
  Legend form under it (group name "Readiness", dot + word +
  count per state). Road not taken: a pie or donut: the kit
  carries no chart member; the bar is the stacked form the kit's
  bar tokens name.
- Archetype table: kit DataTable inside a Card: columns Type,
  Total, FMC, Deadlined (counts right-aligned, tabular). Seven
  rows, the pack's convoy counts.
- Service due table: kit DataTable inside a Card: Vehicle (uid
  mono over label), Meter, Due, Over (right-aligned); the over
  value stands as a bad-tone Badge ("120 mi over"), the badge
  carrying the state, not a sentence. The selected vehicle's row
  carries is-selected (accent-soft), as in every display.
- Density: SegmentedControl Summary / Detail, Detail standing;
  Summary retires the two tables, keeping the strip and the bar.

### Table

- Toolbar: kit FilterBar form: a compact SearchField (28px),
  the density segmented control, and the shown count as a muted
  label with a Badge count (26, the drawn slice).
- Columns: ID (mono caption), Item, System, Location, Meter or
  Qty (right), Status (Badge: readiness word in its tone for
  vehicles; COND A/B/C in ok/warn/bad for M31 rows). The column
  set is priced: identity, name, system, place, measure, state;
  part number and NSN join only at Detailed density (they stand
  in the datasheet; a standing table that carries every field is
  the everything-at-once form the owner named).
- Density: Compact / Standard / Detailed. Compact: cell padding
  3px/8px (rows at the compact row step). Standard: the kit's
  table padding (6px/8px). Detailed: Standard padding plus the
  Part and NSN columns.
- Rows: the drawn slice, 26 rows (section 6). The selected row
  carries is-selected. Pagination bar: kit PaginationBar form:
  Previous and Next compact buttons, "Page 1 of 21", and the
  record count muted (528).

### Spatial sheet

- Zones: study composition over kit tokens: zone blocks on a
  12-column grid at gap space-2; each zone is a surface block
  (border, radius-sm, padding space-2) with a head row (zone
  name, caption uppercase muted; zone count right, caption
  muted) and a tile grid (auto-fill, min 118px, gap 6px).
  Zone spans follow the yard's own weights: Ready line 8,
  PMCS lot 4, the five bays 4/4/4/6/6, Deadline lot 7, Trailer
  yard 5.
- Objects: kit MapView tiles: name (short uid, body-sm 600),
  count line (the readiness word at title step, 700), meta line
  (model and zone, caption muted). Tone classes are the kit's
  own: default surface for FMC, t2 (warn-soft) NMCM, t3
  (warn-soft, warn border) NMCS, fault (bad border, bad-soft)
  HOLD. The selected tile carries is-selected (active border
  plus 2px outline, the kit's selected tile form).
- Density: SegmentedControl Status / Labels, Labels standing;
  Status retires the meta line, leaving dot-free name and
  readiness only.
- The sheet's legend stands in its toolbar (kit Legend,
  Readiness group) so tile tones read without a key hunt.

### 3D display

The kit's ModelViewer in its landed dock form (amv-wrap): one
slim head, the outliner, the stage with the ViewCube bare on the
canvas top-right, one dock toolbar under the canvas, the CAD
inspector strip last.

- Head: the selected item's uid at strong step with its status
  inline (StatusDot + word), and the archetype id as a slice tag
  (mono, the kit's amv-slice-tag).
- Outliner: kit CAD outliner: head row (group count, Reset act),
  the archetype's 18 group rows (mono caption labels, shown eye
  acts), its list capped and internally scrolled.
- Stage: the pack's axonometric rendering of the selected item's
  archetype, generated from the pack's own mesh
  (packs/motor-t/assets/embedded/arch-hmmwv-cargo.json: 1,448
  vertices, 954 faces, 18 groups) projected axonometrically and
  shaded with the kit's asset-model material tokens (the amv
  day set). The HUD carries the item's uid (kit amv-hud-top);
  the basis badge "Proxy" stands at the stage's bottom left
  (kit amv-proxy-badge; the pack's dimensional claim is false
  and the badge is the drawing's own state, priced and kept per
  the fundamentals record). ViewCube: the kit's vc form (cube
  glyph, ISO label, Frame and Reset acts).
- Dock toolbar: the viewer control set (section 5) in the
  viewer's own segmented mini-button form.
- Inspector strip: kit CAD inspector, four cells: Length
  5.09 m, Width 2.48 m, Height 2.90 m, Faces 954: the mesh's
  own span and counts, mono values.
- Road not taken: a wireframe or placeholder stage (the kit's
  ui-mv-wireframe form): the pack carries a real mesh, so the
  real rendering stands; the wireframe form is for packs with
  no mesh, and using it here would understate the pack.
- Frame-form stack (round 4 reprice, after the round 3
  conviction): at frame height the stack re-budgets stage
  first. The outliner retires to its head row only (group
  count and Reset; the 18-row list, its eye chips, and its
  mixed label registers stand at editor height only). The
  stage stands at its frame min-height with the whole item
  framed (nothing cropped at the frame's edge). The dock
  toolbar stands directly under the stage at the priced
  labels (Mode, Framing, Visibility), and the inspector strip
  stands last, on the face. The ViewCube carries its ISO
  label as priced. A frame that cannot front the whole stack
  fronts a smaller display; the 3D display does not front
  cropped.
- Toolbar wrap class (round 4 conviction, priced at round 5):
  a frame-form toolbar never wraps. Its budget is counted
  before it stands: the frame-form table's toolbar carries
  search, the Density caption with its control, and nothing
  else (the Shown count stands in the pagination row); the
  3D dock stands priced at two rows (Mode and Framing, then
  Visibility) with the stage height fixed at 176px, and a
  frame fronting the 3D display takes the flex share the
  whole stack needs. A toolbar that wraps pushes priced
  content off the face; the wrap is the defect, in whichever
  toolbar it stands.

### Focus viewer display

The selection focus viewer standing as an Editor tab (its form
is priced in section 5): the kit's MediaViewer form at editor
scale: header (meta badges: archetype mono badge, readiness
badge; zoom readout), the control set on a toolbar row, the
canvas wrap with the framed depiction, and a legend row
(hotspot label: numbered badge + the item's uid, its zone as
muted text).

### 3.6 Workspace frames

The Editor Area's interior, priced once; the candidates differ
only in arrangement (section 7). Study compositions over kit
tokens (the mx-ws, mx-frame classes), because the kit carries no
frame member yet; the compositions ride kit tokens and the kit's
tab member, so the look is the kit's.

- Workspace: flex row or column filling the Editor Area, bg
  token; frames split across (flex row) and down (flex column),
  separated by 1px border-token rules. The editor-level tab row
  and breadcrumb row retire in the frame form: each frame's tab
  bar is its tab row, and the selection's crumb stands in the
  Panel identity. Road not taken: keeping one editor tab row over
  the frames duplicates the frame tab bars (a second tab system
  over the same displays).
- Frame: flex column, surface, overflow hidden. Tab bar:
  min-height 35px (the frame's tab region metric), bottom
  border, the kit's SectionTabs underline form carrying the
  frame's assigned displays, the fronted display's tab standing
  active. Content: own scroll, padding space-2, bg token; a
  display whose form is edge-to-edge (table, 3D dock) stands
  flush (padding 0, surface).
- Split affordances: at each frame tab bar's right edge, two
  borderless IconButtons, 28px, icons 14: split right
  (PanelRight), split down (PanelBottom). They are the standing
  affordance for the arrangement acts; in the study they stand
  priced and inert, as every control stands in a study file.
- Frame-size forms: a display stands whole inside its frame
  with internal scroll; two priced reductions ride the frame
  context: the 3D stage's min-height drops from 320px to 180px,
  and view stacks tighten to gap space-2. What retires first as
  a frame shrinks is the display's own density control's
  business (a dashboard frame at Summary density, a table frame
  at Compact), never the chrome's.
- Activity Bar in the frame form: its buttons stand as the
  display palette; the active state marks the candidate's home
  display (the display the arrangement fronts in its lead
  frame).
- The graded dimension: arrangement. Frame count, split
  orientation, which displays stand together, whether a side
  region stands as a frame, simultaneous legibility at the
  sizes the split gives, frame chrome weight, and how the
  Panel strip and the focus viewer hold up inside a divided
  workspace.
- Frame-form table (round 1 cure, priced): at frame width the
  table's Compact density also retires columns: System and
  Location drop, leaving ID (never wrapping), Item, Meter or
  Qty, Status. The full column set stands at editor width; the
  frame form is the density control's business, per the rule
  above.
- Tablet form (round 1 cure, priced): at 1180px and below the
  Secondary Side Bar retires (its viewer stands as the Focus
  frame; its queue retires with it), and the workspace stacks
  to one column of frames at min-height 320px, scrolling as
  one column. The Primary Side Bar and the Panel strip stand
  unchanged. Stands in the composite as a study media rule;
  the frame build owes the same form in its own responsive
  terms.

## 4. Panel: the selection strip

The Panel carries the selected item's datasheet
(MT-HV-C-013, section 6) in three priced forms; the form is a
graded axis. Shared content: identity block (label at strong
step 700; uid mono; badges: readiness warn, ERO mono, severity
warn), the parameter set (Model, NSN, Location, Meter, Service
due, Overdue as a bad Badge, Calibration due, Record basis),
the hold block, the open-work block, the work packages block.
The hold block carries no identity restatement: its subject
line (label, readiness, ERO repeated as a sentence) duplicates
the identity block standing beside it and stands dropped from
round 1 (title duplication leg, applied inside the Panel).

- Full form (200px, the frame's standing height): three columns
  at gap space-4, padding 10px/12px: identity (250px), the
  parameters as two compact KeyValueTables side by side (four
  rows each), then the hold card and open work stacked at
  300px. KeyValueTable compact: muted 600 keys, 2px/6px cell
  padding. Retired at round 1: the stacked column overflows
  200px in both carriers; the form stands in V1 and V3 as
  graded evidence only.
- Mid form (144px): two columns: identity, then a stack of one
  KeyValueTable (five parameters) and the hold block. Repriced
  at round 1 to 168px: at 144px the hold block clips.
- Strip form (96px): one row, vertically centered: identity
  inline, four parameters as muted-label + value pairs, the
  readiness and ERO badges right-aligned. Panel height follows
  the form (200 / 144 / 96): a VS Code panel is a resizable
  region, and the height is priced per form so no form stands
  over a void. Amended at round 1: the strip's badge cluster
  carries the deadline state (the Overdue badge, bad tone) and
  the hold state (an OPEN badge beside the ERO badge); a strip
  that hides the deadline state fails the Panel's job. The
  strip is the standing form from round 1.

## 5. Selection focus viewer

The element (SPEC.md, content model): a viewer bound to the
standing selection. Selecting in any display points it at the
item's depiction, framed at focus zoom; selecting in the viewer
selects in every display. It pairs with the Panel: the Panel
carries the data, the viewer carries the depiction.

- Depiction: whatever the pack carries for the item. For the
  standing selection the pack carries two: the garage floorplan
  plate (the item's place, Bay 3, in its parent rendering) and
  the archetype's axonometric rendering (the item itself).
- Framing forms: in context (the parent rendering stands whole,
  the item's portion framed by the kit's region box with its
  numbered index badge) or isolated (the item's own depiction
  only). Zoom to the selection is the standing focus behavior.
- Control set, the viewer's own controls, in the kit's
  segmented forms (SegmentedControl in the MediaViewer form,
  the amv segmented mini-buttons in the ModelViewer dock):
  Mode: 3D / 2D (perspective or plan/elevation of the same
  model; the switch changes depiction dimension, never data).
  Framing: Selection / All (frame the selection, or frame
  everything: zoom extents). Visibility: Context / Isolate /
  Hidden (the selection shown in its scene, alone, or not
  shown). Each control stands labelled in caption text; the
  standing value reads active.
- Placement, the graded axis: V1 carries the viewer persistent
  in the Secondary Side Bar at Context default; V3 carries it
  persistent in the Secondary Side Bar at Isolate default; V2
  carries it as the Focus tab in the Editor Area at Isolate
  default; V4's 3D display is itself the viewer, its dock
  carrying the control set at Context default. The side-bar
  form is the kit's MediaViewer at bar width (260px, stage
  min-height 190px, its controls stacked in labelled rows);
  the tab form is the same member at editor scale.
- The graded dimension: placement, framing default, control
  placement, and whether the depiction reads clearly at focus
  zoom.
- Round 2 amendments: the MediaViewer header's zoom readout
  retires from the priced form (it carried the surface's own
  name, not a zoom value, in every build; a readout stands
  again when a zoom model is priced). The viewer stands in two
  forms over one selection where a candidate prices both (the
  persistent sidebar form and the editor-scale Focus frame);
  each form's controls govern its own depiction, and the
  standing defaults agree. For a single-object depiction (the
  item's own axonometric), Context and Isolate render the
  same; the Visibility control governs multi-object
  depictions and plates, where a scene stands around the
  selection. In the composite the Focus frame fronts the
  floorplan plate with Mode standing at 2D (the plate is the
  plan form of the same model), and its hotspot legend row
  stands above the canvas in frame form so it cannot fall
  below a frame's fold; the legend pairs the numbered badge
  with the item's uid, the zone as muted text.

## 6. Content record

All content is drawn from the packs' own fixture data on dev;
nothing is invented. The standing pack is motor-t (display name
in the manifest). Sources:

- Vehicle standing: packs/motor-t/vehicle_state.json: 60
  vehicles; pool counts FMC 51, NMCM 5, NMCS 2, HOLD 2; seven
  archetype convoy counts; zones Ready line 38, PMCS lot 7,
  Deadline lot 4, Trailer yard 6, Bays 3 to 7 one each.
- Record count and served date: packs/motor-t/inventory_seed.json
  (528 rows) and vehicle_state.json (as of 2026-12-20).
- The drawn slice: 16 vehicles (every deadlined vehicle, every
  service-due vehicle, and FMC representatives of each
  archetype) and 10 M31 rows from packs/eaf/fixture_seed.json
  (M31-BRK-401, TAP-407, SHV-419, PND-423, VLV-431, CYL-442,
  RTR-455, SLK-461, PMP-489, FLG-492, with their locations,
  quantities, condition codes, and notes as the seed carries
  them). Both sets appear in the population displays.
- The selection: MT-HV-C-013, AM General M1152A1 Cargo #13,
  NMCM in Maintenance Bay 3, ERO-2101 (P2 HIGH, corrective
  maintenance, owner MT_MAINT_CHIEF), meter 9,430 mi against
  service due 9,310 (120 over), calibration due 2027-02-15,
  open work MT-MMP-001 (due 2027-01-12, P1 CRIT), two work
  packages. Its NSN stands from the register's system row
  MT-00001 (2320-01-107-7155).
- Depictions: the axonometric rendering generated from
  packs/motor-t/assets/embedded/arch-hmmwv-cargo.json; the
  garage floorplan plate packs/motor-t/assets/plates/scenes/
  plt-mt-garage-floorplan.svg (Bay 3 labelled in the plate);
  the variants plate plt-mt-hmmwv-ecv-variants.svg.

## 7. Variants

Shared: the frame, the chrome, the five displays, the content,
the selection. Deltas only. Under workspace frames every
candidate stands multi-frame; the home display names the
arrangement's lead display, and each frame's tab bar carries
its assigned displays with the fronted one standing.

| | Arrangement (frames) | Panel form | Viewer placement and default | Sidebar deltas |
| --- | --- | --- | --- | --- |
| V1 Dashboard-first | The owner's example arrangement: two columns. Left: Dashboard over Table. Right: Sheet over 3D | Full, 200px | Secondary Bar, Context | Primary: displays nav + fleet by type standings; Secondary: viewer over deadline queue |
| V2 Table-first | Table frame at full height (flex 1.5); right column: Focus frame over Dashboard frame | Strip, 96px | A workspace frame (Focus), Isolate | Primary: places tree (Bay 3 standing); Secondary: deadline queue + work packages |
| V3 Sheet-first | Sheet frame (flex 1.4); right column: 3D frame over Table frame | Full, 200px | Secondary Bar, Isolate | Primary: the dashboard as a summary (stat cards stacked + legend); Secondary: viewer over deadline queue |
| V4 3D-first | No Primary Side Bar: the grid stands as a workspace frame (flex 0.55); right column: 3D frame over Dashboard frame | Mid, 144px | The 3D display itself, Context | Primary region stands as a frame (the side-region-as-frame test); Secondary: deadline queue + depiction plate |

Frame tab assignments: every frame carries two tabs, the
fronted display and one alternate, so each frame's tab bar
reads as a working tab bar, not a label: V1 Dashboard frame
[Dashboard, Sheet], Table frame [Table, Grid], Sheet frame
[Sheet, Dashboard], 3D frame [3D, Focus]; V2 Table frame
[Table, Sheet], Focus frame [Focus, 3D], Dashboard frame
[Dashboard, Table]; V3 Sheet frame [Sheet, Table], 3D frame
[3D, Focus], Table frame [Table, Dashboard]; V4 Grid frame
[Grid, Table], 3D frame [3D, Focus], Dashboard frame
[Dashboard, Sheet]. The grid display (the population as
session cells under a "Fleet" head with the shown count)
stands only where a frame or the single-pane V4 sidebar
carried it; its cell form is the kit's session cell.

Deadline queue (shared block): nine rows, one per deadlined
vehicle: status dot, uid mono, severity badge right; the
selected vehicle's row stands active (accent-soft, active
border). Its head carries the count as a Badge.

Composite (round 1 recommendation, built as
mockup-hybrid-final.html): three frames: Sheet lead [Sheet,
Table] at Labels; a stacked column of the frame-form Table
[Table, Dashboard] over the Focus frame [Focus, 3D] fronting
the floorplan at Mode 2D, Context standing, legend row above
the canvas. Primary: the dashboard summary with its legend at
words only (the counts stand in the stat cards; the summary
legend carries dot and word). Secondary: the viewer (Context,
axonometric, stacked labelled controls, no zoom readout) over
the deadline queue. Panel: the cured strip.

## 8. Roads not taken, collected

- The qty stepper stands in no surface here: the datasheet's
  acts are not this study's subject, and a stepper against a
  vehicle record would be furniture. Its home is the count
  surfaces, a later feature; the kit member stands ready.
- No create act stands in the chrome: no create flow is
  specced for the rebuild yet, and an unpriced act is not
  smuggled in as a button.
- No notifications or profile utility stands in the Title Bar:
  the locked diagram names menu, Command Center, layout
  controls, and window buttons only.
- The 3D display carries no invented 3D engine: the depiction
  is the pack's mesh, projected. The true scene model the
  viewer presupposes is a sibling lane's census, not this set's
  claim.

## 9. Grading record

Rounds append here as they run: the critic, the claims standing
and fallen per candidate, the cures landed, and the standings
after the round.

### Round 1

Comparative Challenge pass over the four frame builds (clean
context critic, harsh_ui_critic Challenge mode; desktop captures
at 1440 by 900 plus source; tablet unvisited, so the set verdict
is partial). The single-pane builds stood superseded by the
frame builds as candidates before this round; their fragments
are the frame builds' content.

Ranking: V2 first, V3 second, V1 third, V4 fourth. No variant
stands as built; the recommendation is a composite (below).

Standing claims: the title duplication leg passes literally in
all four (the pack name occurs once per file, Title Bar only).
V2's Table frame and Focus depiction are the set's best
surfaces; V3's Sheet lead frame and dashboard-as-sidebar-summary
are the best lead content and the best Primary assignment; V1
carries the only spec-correct viewer (persistent, Context
default, a depiction no other frame fronts); V4's Dashboard
frame proves what width buys and its frame chrome is lightest.

Fallen claims and convictions:
- Density (V1, V2): frames front Detail and Standard densities
  against section 3.6's priced rule (small frames front Summary
  and Compact). V1's 2 by 2 arrangement puts every frame below
  its legibility floor (Table ID column wraps mid-token, 3D
  stage a sliver); V3's Table frame is the set's worst surface
  (one partial row, single-character wraps). Legibility tracks
  frame count inversely: three frames survive, four do not.
- Panel full form (V1, V3): the 300px hold and open-work column
  overflows the priced 200px in both carriers; the form is
  retired (section 4 amended). The mid form (V4, 144px) clips
  its hold block; repriced in section 4. The strip (V2, 96px)
  is the only form that fits, but as priced it hides the
  deadline state (no Overdue badge, no hold indicator); section
  4 amended to carry both in the strip's badge cluster (the
  Overdue badge stands in its service-due form, "120 mi over").
- Viewer defaults (V2, V3): Isolate standing contradicts SPEC's
  Context default; graded, the Isolate defaults are rejected.
  V3's Isolate viewer also duplicates its own 3D frame's
  depiction, where V1's Context viewer fronts the floorplan, a
  depiction no frame fronts.
- Viewer completeness (V2): the Focus frame omits the priced
  zoom readout and the hotspot legend row the sidebar forms
  carry.
- Viewer claim (V4): fallen at the fronted state. The 3D
  display's control set stands below the frame fold (outliner
  and stage consume the frame), so no control is visible; the
  Secondary depiction plate is not a focus depiction (no region
  box, no hotspot, no controls) and carries spec prose in its
  SVG. V4 also deletes the Primary Side Bar's navigation with
  no priced replacement; the side-region-as-frame experiment is
  rejected.
- Prose (V1, V4): the floorplan plate and the variants plate
  carry spec sentences inside their SVGs; barred by the
  Fundamentals prose cut at any size, and microtext at sidebar
  width. The plates stand off sidebar-width surfaces; at editor
  scale the floorplan stands with its prose as the pack carries
  it, priced as a pack-content defect standing against the
  pack, not the form.
- Near-duplication (all): the Panel hold card restates the
  Panel identity as a sentence. Cured wherever a hold card
  stands by dropping the restatement line.
- Control labels (all): the builds render Frame and Show where
  section 5 prices Framing and Visibility. The priced wording
  stands in the composite.
- Simplistic form (3D frames): the ViewCube glyph and the
  outliner eye chips read placeholder-grade at frame sizes;
  the 3D display's internal stack is repriced for frame
  heights in the composite's tab assignment (the 3D display
  stands as a frame alternate, not a fronted frame, in the
  composite).

Composite (joins the set as mockup-hybrid-final.html): V2's
skeleton (one full-height lead frame plus a stacked two-frame
column, three frames); Sheet as lead (V3's lead content) at
Labels; the column carries the Table at Compact over the Focus
frame (the floorplan at editor scale, Context standing, zoom
readout and hotspot legend restored, labels at the priced
wording); Primary is V3's dashboard summary; Secondary is the
viewer (Context, the axonometric depiction that reads at
260px, stacked labelled controls) over the deadline queue;
Panel is the cured strip. Cures land on the composite only;
V1 to V4 stand as built with these grades.

### Round 2

Fresh critic (clean context, Challenge mode) over the
composite at desktop and tablet. Verdict: the composite stands
as the recommended form, with named findings priced. Cure
verification against round 1: six convictions cured on the
face (density defaults and the frame-form table; Context
defaults as control state; Framing and Visibility wording;
hold-card restatement, cured by the full form's retirement;
plate off sidebar surfaces; the Primary Side Bar restored),
one cured with a wording deviation (the strip's Overdue badge
stands in its "120 mi over" form; section 4 amended to name
it), one not cured: the zoom readout carried the surface's own
name, not a value, in both viewers, and the Focus frame's
hotspot legend stood below the frame's fold with its numbered
chip paired to the bay id instead of the item's uid.

Fresh findings: the Focus depiction's legibility at its actual
frame size (the plate's labels are microtext in a half-height
frame, its internal prose standing on the face); control state
and depiction disagreeing (Mode 3D over a 2D plate in the
Focus frame; Visibility Context over a lone object in the
sidebar viewer); two viewer control sets standing at once and
the 3D tab assigned as alternate in two frames; the right
column's row budget (the Table frame shows three rows on the
desktop face); the sidebar summary's legend restating its stat
cards' counts; the ViewCube and outliner forms ungraded behind
the 3D alternate tabs. Tablet graded for the first time: the
stacked form stands (the Sheet reads better than at desktop;
the queue retires and the viewer falls below the first face,
both priced; the strip fits with wrapped pairs, minor).

Round 3 cures, landed on the composite: the zoom readout
retires from the priced form and from both viewers (section
5 amended); the Focus frame fronts the plate at Mode 2D, its
legend row stands above the canvas, numbered badge paired
with the item's uid; the sidebar summary legend drops its
counts; the Sheet frame's alternate becomes Table, so the 3D
tab stands as alternate once. Standing priced, not cured: the
plate's internal prose and microtext at frame size (a
pack-content defect, routed with this record; the cure belongs
to the pack's plate, not the form); the right column's row
budget (the divided workspace's priced cost; the lead frame
carries the standing state); the two viewer forms over one
selection (priced in section 5 as amended); the 3D display's
frame-height stack and its placeholder-grade forms (ungraded
behind the alternate tab; the reprice from round 1 stands
open against the build, not the mockup set).

### Round 3

Third critic (clean context, Challenge mode), with a
3D-fronted capture copy admitted as evidence. All five round 3
cures verified on the face (readout retired; Focus at Mode 2D;
legend above the canvas, badge paired with the uid; sidebar
legend words only; the 3D alternate standing exactly once).
One pricing accepted under attack: the two viewer forms over
one selection (the hybrid's defining pattern; the defaults
agree, the Mode difference is depiction-bound). Three
pricings rejected, and the record carries them as defects,
not as priced standings:

- The floorplan plate's prose and microtext: a defect of the
  fronted form, not a quarantined pack defect. The plate's
  text renders at 3 to 5px in the Focus frame, its lower rows
  fall below the frame's fold, and several of its text
  elements are spec prose and internal metadata standing on a
  user face. Cure routed to the pack: the plate's prose cut
  and a frame-scale variant of the plate (labels sized for a
  frame-width rendering). The mockup does not strip the plate
  in its own copy: a depiction edited for the study would
  misstate the pack the form must carry. Standing open
  against the pack, named in this lane's report.
- The Table frame's cost: the split is priced, but the frame's
  toolbar stacks into three rows (head, search, segmented)
  before the first data row, compounding the row budget; the
  frame-form toolbar was never priced. Cured at round 4: the
  frame-form table's toolbar stands as one row.
- The 3D display: graded from the fronted capture and fallen.
  The outliner consumes the frame (7 of 18 rows, eye acts as
  repeated "shown" chips), the stage is cropped at the
  frame's bottom edge, the dock toolbar and inspector stand
  below the fold, the dock still renders the fallen "Frame"
  and "Show" labels, and the ViewCube's priced ISO label is
  an empty text element. Its status moves from standing
  priced to convicted defect, cured at round 4 by the
  frame-form stack reprice in section 3.

Fresh findings: the Table toolbar's Density caption orphaned
from its control when the row wraps (cured by the one-row
toolbar); the sidebar viewer's hotspot legend standing below
its canvas in a different form from the Focus frame's (cured
at round 4: the legend row stands above the canvas in both
viewer forms, the numbered badge standing where a numbered
region stands); the outliner list's mixed label registers
(caps-mono group names over raw snake_case mesh keys; cured
by the frame-form stack retiring the list); the tablet cell
for round 3 standing at source level only (the standing
tablet capture predates the cures; a post-cure capture stands
at round 4).

### Round 4

Fourth critic (clean context, Challenge mode) over the
composite, the cured 3D capture copy, and the post-cure
tablet capture. Two cures standing: the sidebar viewer's
legend above its canvas in the Focus form's family, and the
post-cure tablet capture agreeing with the source on the
round 3 cures. The plate defect's handling is graded
sufficient for the set to close with it open: named plainly,
cure priced and owned by the pack, blocking a clean grade
but not the form pick, since it travels with the pack's
content into any arrangement that fronts the plate.

Two cures fallen, one class: the Table frame's toolbar still
wraps (the search field shrank; the row still does not fit
the frame, and the Density caption stands orphaned across
the wrap), and the 3D stack's inspector strip still stands
below the fold because the dock toolbar wraps to two rows at
frame width, spending the height the reprice budgeted for
the inspector. The class is convicted as one item: priced
toolbars wrap at frame width and push priced content off the
face. Round 5 cures the class, not the instances: frame-form
toolbars stand no-wrap by budget (the Table toolbar's Shown
cluster moves to the pagination row; the 3D dock stands
priced at two rows with the stage height fixed, and a frame
fronting the 3D display takes the flex share its stack
needs). The closing verdict stands from this round: the
composite is the recommended form with named cures owed;
the set is a sufficient basis for the pick.

### Round 5

Fifth critic (clean context, Challenge mode). The 3D half of
the round 4 cure stands whole: the frame-form stack fronts
complete at frame height, inspector strip on the face with
its four priced values. The Table half fell again, and the
pass found the class's third instance: the Focus frame's
viewer toolbar splits the Visibility caption from its
control. Root mechanism named in source: the kit toolbar's
inner row (.ui-toolbar-main) carries flex-wrap: wrap, and
instance-level budget cuts never reached the shared element.
The plate defect's disposition is unchanged.

Class cure, landed after this round: a caption and its
segmented control stand as one non-wrapping unit
(.mx-seg-unit) in every frame-form toolbar the composite
carries (Table toolbar, Focus viewer toolbar, the 3D dock);
frame toolbars wrap only between units, never inside one.
The pricing in section 3 stands amended by this form: the
unit is the toolbar's atom. A sixth pass verifies the class
cure only.

### Round 6

Targeted verification (clean context, Challenge mode) of the
wrap class only: resolved, no surviving instance. Every
frame-form toolbar on the desktop capture and the 3D-fronted
capture holds its captions on the same row as their controls
(Table, Focus, Sheet, the sidebar viewer's stacked rows, the
3D dock), and the dock's two-row form no longer spends the
inspector's height. Closing grade from this pass: the
composite stands clean on its own face with exactly one open
item, the pack-owned plate item, which does not block the
form pick. The set can close on this grade.

### Round 7

Tablet face pass (clean context, Challenge mode) over the
full stacked form at 1024px, including a tall capture
standing every frame: the tablet form stands. The Sheet
reads better than at desktop; the Table stands complete with
all 26 rows and its pagination on the face, its toolbar unit
fused at this width too; the Focus frame's units, legend, and
plate stand whole; the Secondary retirement reads as priced
absence (the viewer's intent served by the Focus frame, no
dangling reference to the retired queue); the Panel strip
fits with its recorded wrap minor. The plate reads better at
tablet width than at desktop frame size; its pack-owned
stratum is diminished, not cured, and stands open as
recorded.

Two minor findings, tablet face only: zone-stretch voids in
the Sheet (zone blocks sized by their row-mates hold one
drawn tile over blank interior; the drawn slice is the priced
content of section 6, and the zone heads carry the full
counts, so the void reads as slice sparsity: standing
priced, minor), and the Primary summary legend's last entry
wrapping alone onto a second line (cured after this round:
the summary legend stands as a two-column grid).

Set closing state: the composite (mockup-hybrid-final.html)
is the recommended form, clean on its desktop and tablet
faces except the pack-owned floorplan plate item (prose and
microtext inside the plate; cure routed to the pack: prose
cut and a frame-scale plate variant), which blocks a fully
clean grade and not the form pick. V1 to V4 stand as built
with their round 1 grades. The build that follows the pick
inherits three named obligations: the pack plate cure, the
frame-form forms priced here (frame-form table columns,
one-row toolbar budgets with the caption-and-control unit,
the 3D frame-form stack), and the tablet stacked form.

## 10. The pick

The winning form is the composite, mockup-hybrid-final.html.
The owner delegated the pick to the coordinator seat; the seat
ratifies the composite on the section 9 grading record (the
round 1 ranking, the rounds 2 to 7 cures, and the closing
state). The rebuild reproduces mockup-hybrid-final.html as
cured in section 11. V1 to V4 stand unchanged as the graded
field.

## 11. Winner cure record

### 11.1 Text census and discipline

Census of the winner as committed: 291 rendered text nodes,
238 distinct, across the Title Bar, the Activity Bar (no
visible text; its acts are icons with aria labels), the
Primary summary, the three frames, the Panel strip, the
Secondary viewer and queue, and the Status Bar. Served data
(item names, uids, values, counts, dates) is never shortened;
the cut applies to labels and chrome only.

Cuts landed, two:

- Table pagination act "Previous" reads "Prev". The kit's
  PaginationBar member renders its acts as the text "Prev"
  and "Next"; the winner now reproduces the member's own
  labels.
- Summary stat label "On hold" reads "Hold". One state
  vocabulary stands across cards, legends, badges, and
  tiles: FMC, NMCM, NMCS, Hold.

Icon substitution audit: every standing control was checked
for a form a kit icon carries. The acts an icon carries
already stand icon-only and borderless (frame split acts,
layout toggles, window acts, settings, search). Segmented
options and the pagination acts keep their text: the labels
are the controls' priced vocabulary, the kit's members render
them as text, and no kit icon carries Compact, Standard,
Detailed, or the viewer options unambiguously.

Explanatory prose: none stands in the winner's own surfaces.
The one standing instance in the set is the pack-owned
floorplan plate stratum (section 9); its cure is routed to
the pack.

Priced keeps, with their reasons:

- "Shown 26 of 528 records": the count's role is shown
  against total; priced in round 4.
- "Page 1 of 21": pagination state, the kit member's form.
- "Snapshot 1": names the standing arrangement; the spec
  places snapshots in the Title Bar layout controls.
- "Pack mounted": the pack component carries status only;
  the text is the status.
- Datasheet pair labels (Location, Meter, Service due,
  Calibration): the record's own field names. Values stand
  whole.
- "Meter or Qty": the priced dual-measure header for the
  mixed population.
- Viewer control captions and options (Mode, Framing,
  Visibility; 3D and 2D; Selection and All; Context,
  Isolate, Hidden): round 1 priced wording; the options
  are the meaning.
- Display and frame tab names (Dashboard, Table, Sheet,
  3D, Focus): the fixed display vocabulary.
- Stat badge glosses ("7 archetypes", "85%", "5 EROs open",
  "Awaiting parts", "Waivers 2"): served summary data at
  caption size; each names its count's basis.
- "Data as of 2026-12-20": the served data line; the
  prefix names what the date is.
- Tile meta (model, zone): the tile's own record; tiles
  migrate between zones in the live surface, and the meta
  is read out of zone context. (Struck by the section
  12.3 re-census: the zone segment is standing text
  repeated per tile; the meta now carries the model
  only.)

Rules the build inherits: one state vocabulary across
cards, legends, badges, and tiles; a label takes the kit
member's own text where a member exists; no text stands
that a kit icon already carries; datasheet values stand
whole; icon-only acts carry no border.

### 11.2 Scrollbar, re-priced

The designed scrollbar is re-priced, superseding the 8px
form the fundamentals record priced in its section 9:

- Width 5px.
- Thumb in the surface's border tone at rest
  (var(--bi-border) in the study sheet), strengthening one
  step on hover (border-strong) and to ink on active.
- Track transparent. No arrows or buttons.
- The build carries the bar as an overlay on the content
  edge, consuming no layout width. The headless study
  renderer paints no bar into captures (round 1 challenge
  finding, section 11.6): width and contrast stand on the
  CSS form, and perceptibility is discharged at build with
  a headed capture or an overlay proof on a scrolling
  region.
- Present while scrolling or on hover, quiet at rest,
  never undiscoverable.

One form on every scrolling region: the side bars, the
frames, the table bodies, the Panel. The fundamentals
record carries the same form in its section 9.

### 11.3 Gap census and per-variant ledger

Method: DOM border-box measurement of every sibling pair
on every standing capture (desktop 1440x900, tablet
1024x768, and the two 3D-fronted captures of the final).
A pair convicts when its separation falls below the kit
minimum step (--space-1, 4px) or its borders touch or
crowd. SVG drawing internals are excluded: drawing
content, not UI siblings; the plate stratum is pack-owned
(section 9).

Classes that stand as form on every capture, measured and
not findings: ruled region divisions (one 1px rule between
shell regions); table geometry (cell padding is the
separation); segmented internals (one bordered group);
outliner internals; inspector and definition internals;
key-value internals; readiness bar segments; the tabs row
to content division (the tabs row's own bottom rule);
colgroup internals; rail internals (the Activity Bar's
entries are 48px hit rows of one borderless rail, the
frame as built in section 1; their separation is the row
height itself, no borders stand to crowd, and the active
entry carries the rail's only mark).

Convicted classes per variant (separation 0 unless noted;
cures land on the winner only, section 11.4):

- V1 desktop, 233 pairs under the step: frame split pair
  (4 frames), tabs row to frame acts (4 frames), nav group
  label to its list (Primary, 2 pairs), side head to queue
  stack (Secondary), viewer to queue head (Secondary).
  Overflow observed: zone grid content 118 against 113
  (Sheet, 4 pairs); Panel key-value columns 317 against
  266.
- V2 desktop, 195 pairs: frame split pair (3 frames), tabs
  row to frame acts (3 frames), frame to column seam with
  no rule (Editor), nav group label to its list (Primary,
  2 pairs), side head to nav (Primary), queue rows flush
  in the bare sidebar stack (Secondary, 4 pairs).
- V3 desktop, 183 pairs: frame split pair (3 frames), tabs
  row to frame acts (3 frames), frame to column seam with
  no rule (Editor), side head to summary stack (Primary),
  summary stack to legend (Primary). Overflow observed:
  Panel key-value columns 290 against 266.
- V4 desktop, 111 pairs: frame split pair (3 frames), tabs
  row to frame acts (3 frames), frame to column seam with
  no rule (Editor), queue rows flush (Secondary, 4 pairs),
  side head to viewer canvas (Secondary), viewer canvas to
  control flow (Secondary). One measured pair stands: the
  dashboard cell internals at 1.6px (uid over name inside
  one cell; cell leading, not sibling separation).
- Final desktop pre-cure, 112 pairs; tablet pre-cure, 105
  pairs: frame split pair (3 frames), tabs row to frame
  acts (3 frames), frame to column seam with no rule,
  summary legend grid rows at 2px (3 pairs), side head to
  summary stack (Primary), queue head to queue stack
  (Secondary), viewer to queue head (Secondary).

Provenance: the split pair and the tabs-to-acts classes
stand on all five candidates (the shared frame head); the
rule-less frame-to-column seam stands on V2, V3, V4, and
the final; the side-head separations stand on V1, V2, V3,
and the final in different pairings; the 2px legend grid
is the composite's own form (the round 7 cure), convicted
on the composite only.

Activity rail, all five candidates, every capture: entries
stand at gap 0, borderless, 3 pairs per face. Disposition:
rail internals, a stands-as-form class (named in the
method above). The rail is the frame as built (section 1:
the geometry is the standing frame's own); its entries
are 48px hit rows of one borderless control, divided by
the active indicator, and no borders stand to crowd. The
round 1 challenge convicted the disposition as
unadjudicated (section 11.6); it is adjudicated here on
the basis stated, and the winner's face is unchanged.

Winner post-cure: desktop 105 pairs under the step,
tablet 100, stress desktop 105, stress tablet 100,
stress-3d 130 (the lane's measure tool; colgroup pairs
count inside table geometry). Every remaining pair is a
stands-as-form class. The frame-to-column seam now stands
as a ruled division.

### 11.4 Winner separation record

Separation as cured, per surface; every value is a step
of the spacing scale or a ruled division:

- Frame head: tabs row to frame acts, --space-1; the
  split acts inside the acts group, --space-1.
- Workspace seam: one 1px rule between a frame and the
  column beside it (border-left at desktop; border-top in
  the tablet stack).
- Side heads: padding --space-1 by --space-2; margin
  --space-2 above (0 when the head stands first in its
  bar) and --space-1 below.
- Summary legend grid: rows --space-1, columns --space-2.
- Panel strip: row gap --space-1, column gap --space-4.
- Standing at their steps, unchanged: tabs internal
  --space-1; queue stack --space-1; stat stack --space-2;
  badge flows --space-2; viewer control rows --space-2.
- Measured and standing above the minimum step: the sheet
  zone grid at 6px and the caption-and-control unit at
  6px; each is one component's own internal pitch.

### 11.5 Stress audit

The stress copies (mockup-hybrid-final-stress.html and
mockup-hybrid-final-stress-3d.html) carry the winner's own
assembly and sheet with adversarial content drawn from the
packs' real data at its longest and most numerous, mined
from the packs on 2026-12-30: the 58-character item label,
the 21-character uid, the 34-character configuration
string, location names to 29 characters, the longest zone
names of both packs, a table at the standing page size of
26 rows, the queue at its standing 9 rows, a 7-item
summary legend, and a datasheet at 6 badges. Measures on
all stress captures: no horizontal bleed (document width
equals viewport width), no clipped or ellipsized element,
no wrapped button.

Per component class:

- Buttons and segmented controls: no label clips or wraps
  at stress content. Rule: button labels never wrap and
  never clip.
- Tabs: the names are the fixed display vocabulary, so
  the class is stressed by frame narrowing (the tablet
  stack and the stress frames); tab rows hold. Rule: a
  frame's tab row scrolls internally past its width (the
  kit tabs form).
- Frame table: convicted pre-cure. With the longest uid
  standing, the Item column compressed to about 55px and
  the kit's anywhere wrap broke the longest label mid-word
  (Crosby, McKissick, Heavy, Recovery each split). Cure:
  the table's minimum width is priced at 364 and stands
  on the face; the colgroup (108, 96, 84, 76) stands as
  preferred widths under the kit's auto layout; and the
  frame table's cells wrap at word boundaries
  (overflow-wrap: break-word, scoped to the frame table;
  the kit's anywhere form stands for the general table).
  Rule: the columns are content-driven under auto layout.
  The ID column never wraps and takes its content width
  (99px on the winner's face, 155px at the stress uid).
  Item is the only wrapping column; it wraps at word
  boundaries only, and its floor is the longest word the
  population carries (its minimum content under
  break-word; it renders 85px on the winner's face and
  97px at stress). Past the priced minimum the table
  scrolls horizontally inside its root (431px rendered
  against a 363px box at stress). The full row stands in
  the Panel on selection. The round 1 challenge convicted
  an earlier pricing of this rule (fixed colgroup widths
  and a 96px Item floor) as geometry the face does not
  carry; a CSS floor was tested and does not hold under
  auto layout, so the rule stands in the content-driven
  form above.
- Panel strip: convicted pre-cure at tablet stress. The
  strip's content measured 817px in a 716px box; the
  strip grew to 178px over its 96px price, painting over
  the frame above and under the Status Bar, its badge row
  lost below the fold. Cure: the strip wraps whole groups
  (flex-wrap), groups never shrink or split (flex: none),
  row gap --space-1 and column gap --space-4, rows
  centered in the priced height. Rule: a pair is one line,
  label and value together; the strip wraps groups across
  at most three rows inside 96px at the priced maximum
  (the longest label and uid, four pairs, six badges);
  past the priced maximum the full Panel form carries the
  record, not the strip.
- Sheet zones and tiles: zone heads wrap to two lines and
  hold name and count; tile metas wrap inside the tile
  (three lines at the longest); tiles hold the grid; the
  sheet scrolls internally. Rule: zone names and tile
  metas wrap; a tile's name and state never wrap.
- Legends: the 7-item summary legend wraps by rows in its
  two-column grid; the sheet legend holds one line at the
  longest content. Rule: legends wrap by rows; an item
  never splits.
- Queue rows: the longest uid stands whole beside its
  severity badge; rows hold one line. Rule: queue rows
  never wrap; uid and badge stand whole; the queue
  scrolls internally past the bar's height.
- Viewer surfaces: the hotspot line carries the longest
  uid and zone name whole; control rows wrap between
  units, never inside one (the round 5 form, verified at
  stress); the 3D outliner carries the longest group
  names whole beside their visibility acts and scrolls
  internally; inspector cells hold. Rule: viewer control
  units never split; readouts stand whole.
- Frames and shell: no frame bleeds horizontally on any
  stress capture; side bars scroll internally only.

### 11.6 Challenge

Round 1 (clean context, Challenge mode, harsh_ui_critic):
PASS WITH CONVICTIONS. The face stands on the text
discipline (both cuts verified against a regenerated
census: 291 nodes, 238 distinct), the icon audit, the
priced keeps, the title leg, the prose leg (the plate
stratum carried as recorded in section 9), and every
stress class except the frame table's priced geometry.
Four convictions and one stale evidence node, all against
the record except as noted:

- The activity-rail disposition stood unadjudicated.
  Cured in 11.3: rail internals named as a stands-as-form
  class with its basis; the face is unchanged.
- The post-cure gap counts read 100 and 95; the
  reproducible counts are 105 and 100. Cured in 11.3.
- The frame table's colgroup prices did not hold as
  rendered geometry under auto layout, and the Item floor
  of 96px was not held on the winner's face (85px
  rendered). Cured in 11.5: the rule is re-priced to the
  rendered, content-driven geometry.
- Section 11.2 claimed the captures evidence scrollbar
  width and contrast; the headless renderer paints no bar
  into any capture. Cured in 11.2: the sentence is
  corrected, and perceptibility stands as a build-stage
  proof obligation. The critic's perceptibility node is
  blocked in this environment, not passed.
- The lane's published text inventory was stale (pre-cure
  labels). Regenerated from the cured winner; it carries
  Hold and Prev.

Round 2 (clean context, Challenge mode, the
re-challenge): PASS WITH CONVICTIONS. Four of the five
round 1 convictions discharged on the critic's fresh
evidence: the rail class basis holds (F1); the gap counts
reproduce exactly, every pair accounted (F2); the
scrollbar sentence stands corrected and the CSS form
matches the price, with the perceptibility node blocked
in this environment and its proof obligation standing at
build (F4); the inventory regenerates identical to the
census (F5). The regression sweep found no
cure-introduced defect. One residual conviction: the F3
cure's winner-face point values (ID 97px, Item 87px, from
the lane's probe) did not reproduce on the critic's probe
(ID 99.3px, Item 84.8px); the rule itself, the 364px
minimum, and both stress values (155px, 97px) stand
exact. Cured on the critic's measured values: 11.5 now
reads ID 99px and Item 85px, values the lane's probe also
reproduces. The critic's one observation, a stale source
comment over the scrollbar rules describing the
superseded 8px form, is cured in the winner's sheet
comment; the face is unchanged.

Closing state: the winner stands cured and challenged.
Two items bar a fully clean grade: the pack-owned plate
stratum (section 9, its cure routed to the pack) and the
scrollbar perceptibility proof, which stands as a
build-stage obligation in 11.2.

## 12. Responsive row, shell edges, text re-census, viewer icon form, density

Owner-directed pass, 2026-12-31. The winner's cured forms
from section 11 stand except where this section names a
supersession. Captures stand in the lane's capture set;
the fold states stand in mockup-hybrid-final-fold.html
beside the winner.

### 12.1 The responsive row (kit member: FoldRow)

Derivation. The specimen is the Steam Power kit's list
row (steampowernj: packages/ui/src/layout/ListRow.tsx;
its anatomy sheet packages/ui/src/styles/layout/
list.css; the anatomy pinned by packages/ui/src/layout/
specs/list-row-anatomy.test.ts). Taken: the wrap valve
itself (the row is a flex row with wrap, and a region
that cannot share the line at its natural measure stacks
whole onto its own line); content-measure flex for the
yielding region (flex from a content basis, never a zero
basis; the specimen's own record convicts the zero-basis
form for starving the label); the no-clip rule (no slot
ellipsizes: a column wraps, or the row stacks); the row
carries its own hairline separation; the anatomy has one
home. Changed: the specimen's two regions (main,
trailing) generalize to N columns with declared roles;
its single implicit fold becomes ordered fold steps by
declared priority; the folded region is not one block
but a composed second line (the folded columns in
declared order); and the fold state is driven by priced
thresholds on the row container's own width, where the
specimen leaves folding to per-row fit. In a table,
per-row fit folds different rows differently and exiles
the wrong column first (measured on the winner before
the cure: at the standing width, rows with long Items
exiled Status while short-Item rows held it); the state
must be uniform across a table's rows, so the state is
priced, not emergent.

The member's contract:

- Column roles: anchor-left (holds line 1's left, never
  folds), anchor-right (holds line 1's right by an auto
  margin, never folds), and foldable columns each with a
  fold priority (priority 1 folds first). A fixed leading
  element (a state dot, a plate) is not a column and
  never folds.
- Trigger: the row container's own width (container
  queries in the study; the build derives the same
  states from the container's measure). Never the
  viewport, never a device name.
- Thresholds derive from content floors: a column's
  floor is its min-content width including cell padding,
  measured on the standing population at the standing
  density. T1 (the first fold) is the sum of all floors
  plus the line's gaps; each later threshold is the sum
  of the floors still standing on line 1 plus their
  gaps; the anchors' floor is the two anchors plus one
  gap.
- States. State 0: one line; a foldable column may still
  wrap its own text at word boundaries inside its range
  (section 11.5's behavior, standing in this state
  only). Struck for the Population table by section
  12.7: no state permits a wrapped cell there. State k: priorities 1..k stand on line 2, in
  declared order, from the row's left inset. An anchor
  that folds (only the datasheet pair's value can) drops
  its auto margin on the folded line and stands at the
  left inset. End state, below the anchors' floor: the
  member stops folding and the surface's root scrolls
  horizontally at the anchors' floor width; the scroll
  stands only here.
- The two-line form's price: column gap space-2, line
  gap space-1, cell padding unchanged. Row heights at
  compact density, measured: one line 27px; state 1,
  53px; state 2, 53px (64px where the folded Item itself
  wraps to two lines). The header row folds in the same
  state at the same thresholds, so a folded column's
  header stands over its folded line (two-line header
  58px). Selection: the row's tint spans both lines (the
  row is one element); the standing selection and hover
  forms are unchanged. Floors are measured per density;
  thresholds recompute from the floors at the density in
  force (the study prices compact, the standing
  density).

The population table (the frame table), priced
instance. Roles: ID anchor-left; Item fold 1; Meter or
Qty anchor-right; Status fold 2. Floors on the winner
population at compact density, measured in place
(min-content including the 16px cell padding): ID 88.9
(the 11-character uid), Item 71.4 (its longest word),
Meter or Qty 105 (its header; the cells stand under
it), Status 73.4 (the widest badge, COND B). Thresholds:
T1 362.7, T2 283.3, anchors' floor 201.9 (the table's
minimum width re-prices from 364 to 202). The standing
frame gives the root 362.9px: state 0 stands there by
0.2px, with Item wrapping at word boundaries (section
11.5's form); a narrower split folds Item, which is the
member working as priced. Superseded by section 12.7:
the floors re-derive on natural measures, T1 stands at
524.5, the standing face stands in state 1 by
construction, and the table minimum re-prices to 234.
The stress population derives
its own set by the same rule (floors 155.1, 97.4, 105,
73.4; T1 454.9, T2 349.5, anchors' floor 268.1), carried
in the fold study file; every state verified uniform
across all 26 rows in both populations.

Supersessions against section 11.5, named: for the
frame table, the fold supersedes (a) the colgroup's
preferred widths (removed; the columns are
content-driven under the member), (b) the rule that
past the priced minimum the table scrolls horizontally
inside its root (the scroll now stands only below the
anchors' floor, at 202), and (c) Item's word-boundary
wrap as the narrowing answer (it stands in state 0
only; below T1, Item folds instead of compressing). The
general table (the table display at full width) keeps
section 11.5 entire: its columns stand at full width
and horizontal scroll past the minimum is its priced
answer. Basis: the fold serves containers that narrow
by arrangement (frames, bars), whose rows must stay
whole at every width the arrangement allows; the full
display's scanning geometry (one header, aligned
columns) is that display's value, and its width is the
editor's, not a split's.

Queue rows: the member's roles stand (state dot
leading-fixed, uid anchor-left, severity badge
anchor-right) and the fold set is empty by price: every
element is identity or state, and a folded badge would
read as a second record's state. Floors: 171 at the
winner's uids, 232 at the stress uid (21 characters),
both under the bar's 247px row box; the rows hold one
line at both (fold study). The end state below the
floor is the queue's standing internal scroll; the
bar's fixed 260px width keeps the floor unreachable in
the standing shell. Amended by section 12.7: the end
state is encoded (the anchor carries nowrap) and the
floors re-price by rendered measure to 165 and 231.

Datasheet pairs: label anchor-left, value anchor-right
within the pair; the pair's floor is the label's floor
plus the value's min-content plus one gap (the Location
pair: 141, from Maintenance at 78). On the Panel strip,
the strip's whole-group wrap (section 11.5) fires
before any pair is capped, so the fold stands priced
and untriggered there; it triggers where a pair's width
is capped (the full Panel form's fixed key-value
columns). The fold study carries the Location pair at
its natural 169 and folded at 130. Amended by section
12.7: the pair floor re-derives to 156.11 on natural
measures, and the study carries the pair's end state. The identity pair is
not a key-value row: the name is anchor-left and the
uid fold 1. The badge cluster is a state group, not a
row, and carries no roles.

Build price: one kit member (the row, its role props,
the threshold derivation from declared floors, the
state form in the kit's table and row sheets) plus the
three adoptions (frame table, queue row, datasheet
pair): 6 hours. The member renders native table
semantics where the surface is a table; the study's
flex form prices the geometry.

### 12.2 Shell edge census and cure

Measured on the committed winner at 1440 (the owner's
observation: the program identity at the Title Bar's
top-left reads flush at the corner). Title Bar: padding
12 (space-3) at both ends; the leading element is the
borderless Menu IconButton, its box at 12, its glyph at
22; the title text at 60. Trailing edge: the Close
button's box 12 from the right, its glyph at 22.
Status Bar: padding 12 at both ends; the status dot at
12; Day 12 from the right. Activity Bar head: the first
act's glyph centered in its 48px cell (14px from the
bar's left edge, 14px below the cell's top); foot: the
settings glyph the same in the bottom-edge zone.
Verdicts: the Activity Bar stands (a centered-glyph
rail; its insets are the cell's own). The bars convict
on the owner's ruling: a borderless glyph at a 12px bar
inset reads as no inset at the corner. Cure: the
shell's bars carry one priced edge inset, space-4
(16px), at both ends of both bars; the Menu glyph now
stands at 26, the title at 64, the Close glyph 26 from
the right, the status dot at 16, Day 16 from the right.
Recorded as a shell rule in SPEC.md (Shell layout). The
breadcrumbs region (12px) is frame-internal, priced in
section 1, and stands; the side bars' heads stand as
priced in 11.4.

### 12.3 Text re-census (the flipped default)

The discipline's presumption inverts (owner ruling,
2026-12-31): text defaults to cut; a standing text
element stands only as a priced keep with its reason,
and a standing string repeated across sibling elements,
cards, rows, or regions convicts at bar zero. The
exemption is narrow: a repeated value that varies with
the record it stands on is data and does not convict; a
string identical regardless of its record is standing
text and does.

Re-census of the cured winner: 267 rendered text
elements, 206 distinct entries (section 11.1's census
read 291 and 238 before this pass). One convicted
class: the sheet tiles' meta carried the zone name as a
suffix on every tile (16 nodes: Ready line five times,
Deadline lot four, and the rest), a standing fact
stamped per card under a zone head that already carries
it once. Cure: the meta carries the record's own part
only (the model); the zone name stands once, at the
zone head. The priced keep section 11.1 carried for the
tile meta is struck (12.3's annotation there); the
ruling supersedes it.

Every other repeated string is data under the
exemption, each class with its basis: the state words
on records (FMC, NMCM, NMCS, Hold, COND A to C, P1
CRIT, P2 HIGH, WAIVED) vary with the record they stand
on; a uid or name standing on several surfaces
(MT-HV-C-013 on the table, both hotspot lines, the
Panel, the queue) is the one selection or the one
record depicted on each surface, the hybrid's
one-selection model; ARCH-HMMWV-CARGO on both viewer
surfaces is the selection's plate; Bay 3 as a hotspot
value is the selection's location (the zone head's Bay
3 is the name's own one standing). The tooltip names
(section 12.4) are the controls' names, one per
control, standing in the tooltip channel only.

Priced keeps after the re-census (each stands once per
its own component or surface): the pack title (its one
place); the view titles Motor pool and Population; the
display tab names (a tab names its display wherever
the workspace puts it; Table stands in two frames' tab
lists because a display can stand in any frame); the
column headers; the datasheet field labels; the legend
name Readiness on each surface that renders the scale
(the legend component names its scale where it
stands); the Objects caption and its Status and Labels
options (the segmented member's text form; the icon
conversion of section 12.4 is scoped to the viewer
groups); the SearchField placeholder Search on both
fields (the member's own text, one form); Prev and
Next (the PaginationBar member's labels); Page 1 of 21
and Shown 26 of 528 records (pagination state); Pack
mounted, 528 records, Data as of 2026-12-20, Day (the
Status Bar's priced set); Snapshot 1 (the arrangement's
name); the stat card labels and their glosses; the
side titles Standing, Viewer, Deadline queue. Struck
from section 11.1's keeps: the viewer control captions
and options (converted in 12.4), the Density caption
and options (converted in 12.5), and the tile meta
(above). The floorplan plate's text stratum stands as
section 9 records it: pack-owned, routed, not the
winner's text.

### 12.4 Viewer icon form and the Tooltip member

The viewer's three control groups (Mode, Framing,
Visibility) stand in icon form in both placements (the
Focus frame's toolbar units and the Secondary Bar's
viewer rows); their captions and text options are cut.
The groups stand as quick-toolbar groups: borderless
icon buttons (34 by 28, glyph 16) at gap space-1, the
standing state in the accent-soft fill with accent ink,
no container border and no container clip. One finding
shaped the form: the kit segmented container clips at
its own box (overflow hidden), which clipped the
buttons' tooltips whole (measured: the pseudo-element
computed visible and painted nothing outside the
container); the quick-toolbar group carries no
container box, so nothing clips the tooltip, and the
form is the CAD quick toolbar the owner named. The
segmented member's form stands for text segmented
controls (Objects) unchanged.

Glyph derivations (the build inherits these as kit
assets):

- Mode, 3D perspective: Lucide Box (route 1, a single
  glyph carries it).
- Mode, 2D plan: composite from Lucide parts (route 2):
  the Square rect with a centered inner rect at 7 units
  (the plan of a solid: its outline and inner edges),
  where no single glyph separates plan from a plain
  shape.
- Framing, Selection: Lucide Focus (route 1): the frame
  corners with the center ring, the selection framed.
- Framing, All: Lucide Scan (route 1): the same corners
  bare, the whole extent. The pair differs by the dot
  only, which is the distinction itself.
- Visibility, In context: composite (route 2): Lucide
  Grid2x2 (rect and cross) with the near-left cell
  filled: the selection standing among its neighbours.
- Visibility, Isolated: composite (route 2): one filled
  rect at 14 units, centered, nothing around it: only
  the selection stands.
- Visibility, Hidden: Lucide EyeOff (route 1).

The three visibility glyphs differ in silhouette (a
grid with one filled cell, a lone filled square, a
struck eye); the two framing glyphs differ by the
center ring; the current state reads from the
accent-soft fill with no text standing. Captures at
control scale and in situ stand in the fold study file
and the lane's capture set.

The Tooltip member (kit addition, priced here): every
icon-only control carries a tooltip naming it; for a
state control the name is the control's name and its
state (Mode: 3D perspective; Framing: Selection;
Visibility: In context; Density; Split right). Form:
caption size at 600, surface text on the ink ground,
padding space-1 by space-2, radius-sm, the shadow
token, no border, one line. Behavior: it appears after
a 600ms hover (long enough that a pass across a toolbar
teaches nothing by accident, short enough to teach on
a first deliberate hover; the CAD convention) and on
keyboard focus; it dismisses on leave, on focus loss,
and on activation. Placement: below the control,
centered, 6px clear; for the Activity Bar's rail, to
the right (the rail's own form). The build renders
tooltips in the shell's overlay layer, never inside a
clipped region (the segmented clip above is the
specimen); the study carries the CSS form on the
control. Tooltip text is standing text and stands under
section 12.3's default: a name, never a sentence.
Application in the winner: the viewer groups (14
buttons), the density trigger, and every standing
icon-only act (Title Bar 8, frame split acts 6,
Activity acts 4 at right placement, Settings at right
placement): 34 names, each the control's own aria name
carried in the visible channel.

Kit prices: the Tooltip member, 2 hours; the
quick-toolbar group form and the seven glyphs as kit
assets, 2 hours (the composites are priced as assets
with their recipes above).

### 12.5 Density: the merged search row

Measured on the committed winner: the Population
toolbar wrapped. The search field stood at its 150px
cap on the first line (about two fifths of the 363px
row) and the density unit (caption plus three text
options, 225px) wrapped to a second line under it; the
first line's remaining 213px stood empty. That is the
pattern the owner named: a partial-width field with its
controls exiled to a separate row.

Cure: the density control stands in the search row as
an icon dropdown. The row composes from measured
widths: the SearchField at its priced cap (150px; it
does not stretch to fill), gap space-2, the dropdown
trigger (a 38px icon button carrying the standing
level's glyph and a 12px ChevronDown, the trigger's
internal separation space-1), and the row's
remainder standing empty by price (the table's
breathing room, not an accident of wrap). The toolbar
stands one line at the frame's width (verified: search
and trigger share a line at desktop and tablet). The
trigger shows the standing level by its glyph's state
form: Compact four lines (at 5, 9.7, 14.3, 19),
Standard three (5, 12, 19), Detailed two (6.5, 17.5),
authored from line parts in the Rows family's form;
the levels differ in count and spacing together, so
the standing level reads without text. The menu
(priced): surface ground, border, radius-sm, the
shadow token, padding space-1, min-width 168, opening
below the trigger at space-1 clear; its items carry
glyph and name (Compact, Standard, Detailed: the
control's vocabulary in its menu; the names stand in
the menu only), the standing item in the accent-soft
fill with accent ink. Choosing a level sets the
trigger's glyph and, in the study, the table's density
class (Compact carries the compact padding; Standard
and Detailed stand at the kit's table padding in the
frame table; Detailed's Part and NSN columns belong to
the full display per section 3).

The standalone density row is removed wherever it
stands: in the winner it stood as the wrapped second
line, now gone; the set's other candidates stand as
graded and are not cured. The sweep for the pattern (a
partial-width field with its controls exiled to a
separate row) across the winner: the Title Bar's
Command Center is a capped field by its own price
(min(560px, 100%), section 2), flanked by its slots in
the same row, not the pattern; the Sheet toolbar
carries no field (its Objects unit and legend share one
row); the Focus frame's header row carries badges
(data) and its toolbar the controls, the MediaViewer
member's two rows by form, no field standing partial;
the Secondary viewer's rows each carry one control
group in a 260px bar that has no search row to join
(the expected form joins an existing control row; the
bar's groups are its rows). One instance stood, and it
is cured. The placement rule stands in SPEC.md (Content
model): density is a display's own control whose
standing form is the icon dropdown in the display's
search row.

Superseded in part by section 12.7.4: the SearchField's
150px cap and the standing-empty remainder are struck;
the field fills the row's remaining width under the
toolbar's contract, its floor priced at 110.

### 12.6 Challenge

Round 1 (independent clean-context critic,
harsh_ui_critic Challenge mode, the across-the-fold
captures in evidence): PASS WITH CONVICTIONS. Seven of
nine legs pass clean: fold meaning (no column lost,
misread, or exiled in either population; headers fold
in step), thresholds (every state changes on the
correct side of its priced threshold; the standing
width stands in state 0 by the priced margin), prose,
title duplication, standing-text repetition (the 12.3
tile-meta conviction verified cured on the face; every
other repeat resolves to data or a priced keep), shell
edges (the space-4 cure stands at every audited corner,
desktop and tablet), and tooltip accuracy (all 34 names
read against the controls' behavior and state names).
Two convictions, both cured in the winner in this pass:

- Visibility: Isolated misread at standing size: the
  lone filled rect at 10 units rendered about 7px on a
  borderless inactive button and read as a separator
  dot, not a control. Cure: the rect stands at 14 units
  (section 12.4's recipe updated); at control scale and
  in situ it now stands as a peer glyph between the
  grid and the struck eye.
- The density trigger's internal separation stood at
  2px, off the spacing scale and priced nowhere. Cure:
  space-1, priced in 12.5; the trigger re-prices to
  38px.

Two observations answered, not convicted: the fold end
states' clipped badges in static captures are the
priced scroll end state at capture scroll position, not
column loss (12.1); the badge member's case form stands
in caps across its vocabulary (HOLD with FMC, NMCM,
COND A), the section 11.1 vocabulary priced as words.
The critic also caught the 12.4 recipe naming the
Framing Selection glyph's center a dot where the Lucide
glyph carries a ring; the recipe now reads ring.

Round 2 (fresh critic, clean context, the cures and
re-taken captures in evidence): PASS on form. Both
round-1 cures stand, verified independently in source
and on the face: the Isolated glyph reads as a peer
control at standing size in both placements, and the
trigger's space-1 separation stands clear. All nine
legs pass on form: fold meaning, thresholds, gap,
prose, title duplication, standing-text repetition,
icon legibility (all seven glyphs mutually
distinguishable at standing size; all 34 tooltip names
accurate against behavior and state names; the density
level reads from the trigger's glyph form alone),
density merged row, shell edges. The round's two
convictions were evidence nodes, not forms: the
fold-sec-1 capture stood truncated inside its second
block (an element capture clipped at the viewport; the
states graded from the fold study's full capture) and
the density-menu capture showed the closed trigger
alone (a crop of the closed wrapper overwrote the
menu-open shot). Both captures re-taken and verified:
fold-sec-1 now runs through the end state's last row,
and the menu-open capture shows the three levels with
Compact active. No form change followed from round 2.

Closing state for the pass: the winner stands with the
fold, the shell inset, the re-censused text, the icon
form, and the merged density row cured and challenged
clean on form. The two items barring a fully clean
grade for the winner overall stand as section 11
records them: the pack-owned plate stratum (section 9)
and the scrollbar perceptibility proof (a build-stage
obligation, 11.2).

### 12.7 Population fold cure, numeric alignment, frame edges, search fill, form audit

Owner-convicted pass, 2026-12-31. The convicting
evidence is the owner's screenshot of the standing
winner at its standing width: in the Population table,
Item values wrapped at word boundaries over two and
three lines (one reading AM General M1152A1 / Cargo
#01, another AM General / M1152A1 Cargo / #13), rows
stood ragged at unequal heights with Status badges
riding the tall rows, the Meter or Qty header stood
right-aligned over values whose right edges shared no
common line, the frame title Population stood flush on
the frame's upper edge, and the search field stood
flush at the frame's left edge. Each conviction is
cured below at its owning level (12.7.5). Captures
stand in the lane's capture set; the fold states stand
in mockup-hybrid-final-fold.html beside the winner.
Measures are this machine's headless Chromium.

#### The choice rule and the fold cure

The governing rule (owner-stated): a narrowing tabular
surface chooses, horizontal scroll or the fold. The
wrapped compressed middle, text breaking inside a
squeezed column because neither was chosen, is the
defect itself, not a third option. Every tabular
surface carries its choice priced, with its transition
priced; a surface standing in neither state convicts.
The rule stands in SPEC.md (Responsive row).

FoldRow contract amendments (member level; they
supersede the parts of 12.1 they name):

- A foldable column's floor is its natural single-line
  measure including cell padding, measured on the
  standing population. The min-content basis in 12.1 is
  struck: a floor priced at the longest word is a wrap
  permission priced into the derivation.
- No cell wraps in any state. Anchors, foldable
  columns, and the header carry nowrap as a member
  property; a foldable column leaves the line whole or
  the surface scrolls. The state-0 wrap permission in
  12.1 is struck for the Population table, and the
  member carries no wrap permission for any adoption.
- The standing floor is the widest of the anchors'
  floor and each folded column's own floor; the table's
  minimum width stands at the standing floor, and the
  end state (the root scrolls) begins below it. In
  state 2 the fold-1 column's flex basis stands at its
  floor, so header and body compose identically; the
  earlier basis, computed from the row's remainder, is
  struck.
- Fixed bases: the anchor-right and the last foldable
  carry fixed flex bases at their priced floors in
  every state (the alignment cure, below).

The Population table's choice is the fold. Winner
population, re-derived: floors ID 88.9, Item 233.2 (the
natural measure of the longest standing Item), Meter or
Qty 105, Status 73.4; T1 524.5, T2 283.3, anchors'
floor 201.9, standing floor 233.2, minimum width 234.
The standing frame gives the root 346.9px after the
edge cure (below): state 1 stands there by
construction, ID, Status, and Meter or Qty on line 1,
Item whole on line 2, the owner's example as the
standing face. Row heights, measured: state 0, 27.3
(header 27.3); state 1, 52.9 (header 57.6); state 2,
78.5 (header 87.9); uniform across all rows in each
state. The tablet face gives the root 510px: state 1,
the same reads, spread 0. Stress population, re-derived
by the same rule: Item natural 350.6; T1 708.1, T2
349.5, anchors' floor 268.1, standing floor 350.6,
minimum width 351. Its state 2 band is empty by 1.1px:
no width renders state 2 in that column set, a property
of the set, recorded; the member's state queries stand
uniform, and inside the end state's scroll window the
composition is the state the container width selects,
every cell whole. The width sweep (both populations,
widths across every threshold and floor) reads zero
wrapped cells, zero spill outside the end state, and
uniform row heights per state after the cure; before
the cure the same sweep read 52 failures, Item wrapping
in every state but one.

Per-surface choices under the rule:

- Population frame table: the fold, above.
- The full-width Table display: scroll. Section 11.5's
  form stands entire and unchanged by this pass, as a
  choice under its basis (column scanning at full
  width), not a default. Its transition stands priced
  there (horizontal scroll inside the root past the 364
  minimum).
- Queue rows: scroll at the floor, the fold set empty
  by price (12.1 stands). This pass's verify convicted
  the end state: at widths at and below the priced
  floors the uid wrapped at its hyphen break
  opportunities (measured at 171, 170, and 150 on the
  winner set), so below the floor the row compressed
  instead of standing whole in the scroll state,
  against section 11.5's standing rule for the queue
  (rows never wrap; uid and badge stand whole). Cure at
  the member level: the queue row's anchor-left carries
  nowrap. Floors re-priced by rendered measure: 165 at
  the winner's uids, 231 at the stress uid (the
  element-naturals derivations read 170.9 and 237.1; the
  rendered measure governs). Below the floor the row
  holds whole and the root scrolls; the bar's 247px row
  box keeps both floors unreachable in the standing
  shell.
- Datasheet pairs: the fold at the composition floor,
  with a scroll end state below the standing floor. The
  floor re-derives on natural measures: label 45.38 plus
  gap 8 plus value 102.73 gives 156.11 (12.1's 141
  priced the value at its min-content and is struck on
  the same basis as Item). The folded form's margin-drop
  threshold re-prices from 140 to 156.11, the unrounded
  floor itself: before the cure the band between 140
  and the floor folded the pair with the value still
  right-pushed, against the member's folded form (the
  folded anchor stands at the left inset); after the
  cure the folded value stands at the left inset at
  every folded width, and at and above the floor the
  pair stands on one line with the value at its anchor.
  (The threshold first stood at 156.0, priced from the
  rounded floor; the round 1 challenge convicted the
  rounding band, and the cure re-priced it to the
  unrounded figure. The account stands under Challenge
  below.) The standing floor is 103, the
  wider element's natural measure; the study carries
  the end state at 100, the root scrolling with the
  pair whole at 103.
- Sheet tiles and zone heads: not tabular rows; the
  choice rule does not reach them. Their forms stand as
  priced in 11.5.

#### Numeric alignment

Conviction: at the standing width the Meter or Qty
values' right edges spread over 19.6px, the header's
edge apart from all of them. Mechanism: in state 0 the
Status cell stood content-sized over badges of
differing widths, so Meter's box, and with it every
value's right edge, shifted row by row; the header's
Status cell differed again. Cure at the member level
(the fixed bases above): Meter or Qty stands in a fixed
105 box and Status in a fixed 73.4 box in every state,
header and values in the one box, right-aligned with
tabular figures. In the folded states Meter or Qty is
rightmost on line 1 and its edge is the row's right
edge. After the cure the spread reads 0 at every
measured width in both populations, the standing face
included.

Census of the winner's other numeric standings, each
with its verdict:

- Panel strip values (Meter 9,430 mi; Service due 9,310
  mi; the badge 120 mi over): label and value groups in
  a flow, not a column; no shared edge is priced or
  implied. Stands, under the pair form.
- Datasheet values in the full Panel form: the pair's
  value side, anchor-right within the pair; the pair
  form carries them. Stands.
- Dashboard stat values and sheet zone counts: one
  value per card or head, no column stands. Not reached
  by the leg. Stand.
- Queue severity badges: anchor-right at the row's
  right edge by the auto margin; the badges share the
  edge by construction. Stand.
- The frame table's ID: anchor-left; left edges share
  by construction. Stands.

#### Frame-internal edge census

Method: the edge-inset measure, inset read against the
region's own priced padding, never an absolute floor;
desktop 1440 by 900 and tablet 834 by 1112. The
Population frame convicted on every edge before the
cure: its content container stood flush (padding 0), so
the view title read 0 top and 0 left, the search field
0 left, and the table root 0 left and 0 right, on both
faces. Cure at the frame form level: the Population
frame composes the kit's padded frame content form, and
the flush content form is struck from the winner and
the study (no winner surface prices a flush bleed). The
frame content inset stands priced as one form: space-2
(8px) on every edge of every frame, the kit's frame
content padding. After the cure the Population frame
reads title 8 and 8, search 8 left, table root 8 and 8,
on both faces; the pagination row, standing inside the
same content, takes the inset with it. The Population
root narrows from 362.9 to 346.9, which is the width
priced above.

Per-region verdicts (desktop; tablet reads the same
except where named):

- Title Bar: 16 and 16, the space-4 shell rule of 12.2.
  Stands.
- Status Bar: 16 and 16. Stands.
- Activity Bar head glyph: 14 top, 13.5 left, centered
  in its 48px cell. Stands.
- Primary Side Bar first head: at its priced padding, 8
  top, 6 left. Stands.
- Secondary Side Bar first head: computed padding 8 and
  6 on desktop; the head's box inset reads 8 and 7, the
  bar's left border carrying the extra pixel. At tablet
  the bar stands retired under the stacked form (its
  rect reads 0); retired, not flush. Stands.
- Frame tab rows, all three frames: first tab 8 left
  (space-2), about 4 to 5 top inside the tab row's own
  form. Stand.
- Sheet frame content: title 8 and 8 at the padded form.
  Stands.
- Focus frame content: the same padded form; its
  container's computed padding reads 8 on every edge.
  Stands.
- Panel strip: first group 12 left at its priced
  padding (8 vertical, 12 horizontal); its top box
  inset reads 9 with the strip's top border pixel.
  Stands.

#### The search field fills

Section 12.5's capped price is struck (the supersession
is recorded there): the search field takes the search
row's remaining width. The toolbar's contract, at the
component level: the field is the row's only flexing
element (flex 1 1 0, min-width 110); the row's controls
stand at their priced widths and never shrink (the
density trigger measures 36); no standing empty span
stands in the row. The floor mechanics: the field yields
toward 110 as the row narrows and reaches it before the
row wraps; below floor plus gap plus controls the
toolbar wraps between units, its standing form. Standing
measures: the row reads 346.9, the field 302.9, the gap
8, the trigger 36, the empty span 0. In cloned rows from
347 down to 156 the field reads 303, 256, 176, 136,
116, 112 on one line with the trigger constant; the
field reaches its 110 floor at row width 154, still on
one line, and the row wraps between units below it. The first encoding of this cure (flex 1 1
auto) failed the contract: its basis priced at the
field's max-content, so the row wrapped while the field
still stood wide; the zero basis with the floor carried
as min-width is the member form, recorded in the audit
below. The Title Bar's Command Center stands outside
this cure: a capped centered field by its own shell
price (min(560px, 100%), section 2), not a display's
search row; its disposition is unchanged.

#### Form audit

Every cure in this pass, and the cures recorded in
section 12 that this pass amends, stand at an owning
level with the mechanism named. A cure standing only as
a local override in the winner's sheet would be named
here as an exception; none stands.

This pass:

- Fold floors on natural measures, nowrap in every
  state, fixed bases, the standing floor, the state-2
  basis at the floor: FoldRow member properties, carried
  in the member's block in both sheets. The per-cell
  inline nowrap styles on the winner's standing cells
  predate the member and restate its anchor property at
  the instance; they are the older encoding of the same
  property, not a second form, and the build derives
  cells from the member.
- The struck section 11.5 frame-table rules (the 364
  minimum, the break-word permission): removed from both
  sheets outright; no overridden dead rule stands.
- Queue anchor nowrap: the member's queue-row rule,
  beside its anchor-right margin rule, in both sheets.
- Pair margin threshold 156.11: the pair's container
  query in the member's block.
- Frame content inset: the kit's frame content form
  (the padded container, space-2), composed by the
  Population frame in place of the flush class; the
  flush form is struck from both sheets. No padding
  override stands on any frame.
- Search fill: the toolbar component's rule for its
  search field (both sheets), with the section 12.5
  inline style removed from the markup (below).
- Numeric fixed bases: member properties, in the
  member's block.

Section 12's cures, audited:

- 12.1 thresholds and floors: member level; the fold
  study's member block carries them and the record's
  figures derive by the member's derivation rule.
  Amended by this pass at the same level.
- 12.2 shell edge inset: a shell rule on a spacing
  token (space-4 padding on the Title and Status Bars
  in the shell section), recorded as a shell rule in
  SPEC.md.
- 12.3 sheet-tile meta cure: a content cure (the tiles'
  meta composition), no style form involved; it stands
  at the data level it amended.
- 12.4 Tooltip and quick-toolbar groups: kit members.
  The Tooltip is a kit member (priced in 12.4); the
  groups compose borderless icon buttons. One mechanism
  stands named: the Activity Bar rail's overflow stands
  visible by a restated rule at the rail's own selector
  in the icon-form section, the Tooltip member's rail
  requirement (tooltips escape the rail); the segmented
  container's overflow stands visible at its own
  selector in the same section.
- 12.5 density trigger and menu: the dropdown
  component's level. Its search cap stood as an inline
  style on the winner's search field: the audit's one
  convicted local override, cured by this pass at the
  toolbar component level (above), the inline style
  removed.

Exceptions: none outstanding.

#### Challenge

Round 1 (independent clean-context critic,
harsh_ui_critic Challenge mode, its own captures and
sweeps): PASS WITH CONVICTIONS. Five of six claims stand
(wrap class, numeric alignment, frame edges, search
fill, standing legs). The choice rule fell on one
sub-leg: the pair's margin-drop threshold stood at
156.0 while the pair's composition floor measures
156.11 on unrounded naturals, so in the band between
them the pair stood folded with its value still
right-pushed, the form this section claims cured at
every folded width. Cured in this pass: the threshold
re-priced to the unrounded floor, 156.11 (above). The
round also corrected two census figures by border
accounting (Secondary Side Bar first head box inset 7,
not 6; Panel strip first group top box inset 9, not 8;
the priced paddings exact), recorded above, and noted
the two literal 6px gap rules (the zone tile grid, the
viewer caption-and-control unit) as priced component
pitches standing in sections 3 and 11.4, not spacing
tokens. Census gap recorded: the full-width Table
display stands in neither object, so its scroll choice
stands on section 11.5's record text only; the leg is
unattacked, not passed, and a later run needs the
display fronted in a study host.

Round 2 (fresh independent clean-context critic, the
cured face): PASS. Six claims standing, none fallen,
none unattacked at claim level. The pair re-test at
0.01px steps across the floor: the transition stands
exact (one line at 156.11 with the value at its anchor;
folded at 156.10 with the value at the left inset; the
round 1 band does not reproduce at any step). One
record figure corrected by measure: the search row's
wrap transition stands at the 154 boundary, where this
section's narrative sampled 150; corrected above. The
Table display gap carries, unchanged, and a second
minor gap stands named: the study carries no
scroll-root instance for the queue's end state, which
stands on this record and on the shell's 247px row box
keeping both queue floors unreachable. The two items
barring a fully clean grade for the winner overall
stand as section 11 records them: the pack-owned plate
stratum and the scrollbar perceptibility proof (a
build-stage obligation, 11.2); neither stands against
this pass's forms.

## 13. Settings and assist pass

### 13.1 AI assist: ruled deletion

What it was: the CP-33 AI assist seam's one surface, a row
in the Settings view's Operator scope
(src/views/Settings.tsx): a standing label ("AI assist
off", "AI assist ready (own key)", "AI assist ready (copy
prompt)") beside an On/Off segmented control, driven by
the useAiAssist port (src/core/ports/waveA/useAiAssist.ts),
its standing computed in src/core/domain/persistence.ts
and implemented per build target
(src/adapters/offline-file/aiAssist.ts,
src/adapters/hosted-web/aiAssist.ts). Zero-AI by default.
The Settings row was its only UI consumer.

Census: the winner carries no AI assist surface, control,
or label (the section 12.3 inventory re-run for the
class), and SPEC.md carried no record of the portion. It
stood only in the inherited app tree on this branch.

Removal: the Settings row and its controls are removed
from src/views/Settings.tsx on this branch, and SPEC.md
Fundamentals bars any AI assist surface, control, or seam
from the rebuild. The headless seam (the port, the domain
standing, the adapter implementations) stands named as
residue: its only UI consumer is gone, and it drops in
the rebuild's code phase; the persistence suite's CP-33
standing tests stand on the seam until then.

### 13.2 Uploads placement: finding

Evidence: no upload act stands in the winner or in
SPEC.md. The winner's Settings is the Activity Bar gear
only; no Settings surface is rendered. In the standing
app, uploads do not stand in Settings: pack intake (the
.zip records and assets file inputs) stands in the
shell's packs drawer (src/shell/PacksDrawer.tsx), behind
the pack chip, and the Settings view's own record states
the placement (pack management stands behind the pack
chip's drawer open, never here). Media loads stand in
the surfaces whose data they change (the media viewer's
Load Media Pack; the model viewer's Load .zip).

Judgment: Settings carries application preferences; an
upload is a data act against a pack or against a
surface's own data. The standing design already places
uploads on that basis, and nothing stands in Settings to
move.

Open for the rebuild: the record names no uploads home
in the new shell (the pack component carries status
only). The choice stands as the owner's, between the
pack context (a packs drawer behind the pack component;
the standing app's home, on the basis above) and a
library surface if the rebuild stands one (no library
surface stands in the winner or the spec today). Nothing
was moved in this pass.

Ruled (owner, 2026-12-31): the open choice above is
closed, and the ruling goes past both candidates. The
rebuild's Settings surface carries Packs (pack
management and intake) and the import/export surface
as sections, alongside application preferences. The
judgment above stands as the analysis it was; the
ruling supersedes its disposition. SPEC.md (Shell
layout) carries the priced form.
