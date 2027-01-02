# Competitions record: panel chrome, refinement slate, Settings page

This record continues MOCKUP.md's numbering (its sections end at
13) and stands beside it. Placement: the plan-set conversion
moved MOCKUP.md and COVERAGE.md into archive/ as evidence that
is cited, never edited, and moved operative text into the spec
tracks. The competitions commissioned before the conversion
landed after it, so their record stands in this file in
MOCKUP.md's standing form (candidates, rounds, grades, winners
and bases), their spec dispositions are stated here against the
archived COVERAGE.md's portion and residue ids, and the chrome
item's resolution is recorded against SPEC's Composition rule.
Captures and measures stand in the lane workspace,
~/workspace/chrome-competition-lane/ (candidates/ as built,
captures/, measures-chrome.txt); the candidate files stand in
this folder beside the hybrid mockups. Every winner below is
ruled by competition; the owner's ratification stands recorded
at section 18.

Test bed for every candidate: mockup-hybrid-final.html — the
canonical mockup, carrying every candidate's cured form; the
ratified winner composition, byte-identical across the slate
(SHA-256 verified at the chrome rounds' close). Candidates
differ from the bed only in their item. Grading: clean-context
harsh_ui_critic Challenge rounds on the standing bars (text
presumed cut, a name in exactly one place, no repeated standing
text with the data exemption, structural separation, no
explanatory prose, every control determined, kit forms only,
icon-only buttons borderless, buttons never clip labels, the
composition model and tile contract including the no-squish
rule, honest absence). The behavior deferral stood throughout:
form judged from captures and source, no interaction testing.
Rendering and measuring ran on this VM's headless Chromium as
the slate's scoped local exception, stated in the commission.

## 14. Panel chrome competition

Commission (owner, 2026-12-31): every panel in the VS Code
form carries collapse, tabs, and title inside itself, taxing
the panel's room. Figure out the best placement; parallel
mockups on last night's pattern; the best one picked as a
winner will be chosen.

Candidates, on the winner bed (Sheet frame leading; a column
of Table over Focus; Primary Side Bar dashboard summary;
Secondary Context viewer over deadline queue; Panel strip):

- A, the standing form: in-panel chrome as the winner carries
  it. Each frame carries a tabs row (39px rendered) with its
  stack's tabs and its split acts.
- B, rail-carried (chrome-b.html): the frame tabs rows are
  removed; the Activity Bar gains a panel section of six
  entries fronting and collapsing panels; split acts stand at
  the section's foot; panel names stand only in tooltips.
- C, bottom tabs bar (chrome-c.html): the frame tabs rows are
  removed; one tabs bar at the Editor Area's bottom carries
  the panes' tab groups with their split acts and a collapse
  act per group.
- D, the Eos form (chrome-d.html): the frame tabs rows are
  removed; one config strip at the Editor Area's top carries
  the subject pane's stack, its relocated config groups, and
  its pane acts; clicking a pane retargets the strip.

### 14.1 Round 1 (two independent Challenge critics)

Measured room, desktop content heights against A (this VM's
Chromium, editor 872 by 651; A's contents: Sheet 612, Table
263.3, Focus 308.7, sum 1184):

| Candidate | Sheet | Table | Focus | Sum | Delta |
| --- | --- | --- | --- | --- | --- |
| B | 651 | 302.3 | 347.7 | 1301 | +117 |
| C | 615 | 285.6 | 328.4 | 1229 | +45 |
| D | 614 | 285.1 | 327.9 | 1227 | +43 |

Mechanism of the C and D shortfall, named by both critics:
each removes 117 units of per-frame rows but adds one
full-width bar (C 36px, D 37px) taxing both pane columns, so
the tall Sheet pane nets almost nothing and the gain
concentrates in the small panes.

Verdicts. Critic 1: A stands with convictions (the regressive
flat tax: 39px is 12.9 percent of the Table frame, 6.0 percent
of Sheet); B fails (the rail converted from window launcher
to panel switcher against the Composition rule; every panel
name deleted to tooltips; glyph collisions inside one rail);
C fails (stack partners clipped out of the face at desktop:
Dashboard and 3D stand nowhere at 1440 by 900; worse at
tablet; the collapse act undetermined in source; the kit tab
form inverted); D stands with convictions (non-subject panes
unnamed at a glance; the config slot standing empty for the
Sheet subject; acts for the subject pane only; collapse
undetermined). Ranking: A, D, C, B.

Critic 2 (briefed to attack the measured front-runner, B,
hardest): B fails on the same structural grounds (rail
semantics breached; identity deleted, not relocated; one
global icon per panel kind cannot represent the pane tree's
standing states, the same kind in more than one pane or two
panes fronting different panels of one kind); A stands with
convictions; C stands with convictions (tablet bar clips a
whole pane group; stacked-column groups misaligned with their
frames); D stands with convictions (non-subject panes
unnamed; subject outline conflates pane state with selection
state; config relocation breaks control locality). Ranking:
D, C, A, B. Its basis for D over A: D is the only form that
returns room while keeping panel identity as standing text.

The critics agreed on every failure and on B's exclusion.
They split on A against D, on one judgment: whether A's zero
room return disqualifies it, or D's identity-by-interaction
breaches the tile contract as ruled. The split was settled by
a cure round and a deciding round, not by preference.

### 14.2 Cure round

C and D were cured inside their theses; A stood as the
baseline; B took no cure (no cure inside its form exists:
restoring per-pane stacks and names in the rail reintroduces
the per-pane chrome it removed).

C cured: bar groups follow the pane tree (the Sheet group
spans the Sheet pane's width share; the column's two groups
stand stacked as two slim rows inside a column block, in the
column's vertical order); no tab clipped at either width; the
kit tab form restored unmodified; collapse wired with a
restore surface (a tab click in a collapsed group restores
the pane). The bar's honest price after the cure: 61px at
desktop, 109px at tablet.

D cured: each non-subject pane carries a 22px name-only strip
(fronted name in bold caption, stack mate muted, no acts, no
config, no tab buttons); the config slot collapses to zero
width when the subject has no config groups; the pane acts
stand beside the subject's stack tabs, not at the strip's far
right; the subject mark takes a distinct form (a top-edge bar
in a separate token, not the selection's outline); collapse
wired (subject passes to the next visible pane).

### 14.3 Deciding round (two fresh clean-context critics)

Both critics re-measured all three standing candidates from
the DOM on one basis and converged on identical figures:

| Candidate | Sheet | Table | Focus | Sum | Delta vs A |
| --- | --- | --- | --- | --- | --- |
| A | 612.0 | 263.3 | 308.7 | 1184.0 | 0 |
| C cured | 590.0 | 274.0 | 315.0 | 1179.0 | -5.0 |
| D cured | 614.0 | 263.1 | 305.9 | 1183.0 | -1.0 |

Tablet visible workspace: A 775, D 738 (-37, the strip),
C 666 (-109, the bar). Summed tablet content is identical
across candidates (the layout stacks and scrolls).

The deciding fact: neither cured challenger returns net room.
Relocating the tabs rows costs what it saves. C's bar is
charged against the workspace it serves (the full-height
Sheet pane loses 22); D's strip plus two name strips sum to
the same total as the rows they replace.

D additionally falls in the deciding round on: the cured
subject mark does not exist on the rendered face (a pixel
scan finds zero pixels of its token along the subject frame's
top edge; the frame's content paints over the inset shadow,
and the token already carries the Readiness Hold legend's
meaning in the same face), so the subject is identifiable
only by the absence of a name strip; the name strip is a tabs
row returning by another name at 56 percent of its price with
the tab function removed (the stack mate is inert text;
fronting it takes two acts through the strip); a collapsed
pane has no restore surface anywhere (conceded by the
builder, confirmed in source); the subject state is a state
the composition model does not carry and the view record does
not save; at the standing face the strip carries about 220px
of content across 872px.

C additionally falls on: the kit tab (35px) does not fit its
priced 30px column rows (the active underline lands on the
inter-row border); the bar's content overflows its own width
by 29px at both widths. C holds the field's best link-state
glanceability (every pane's stack and fronted state in one
always-visible bar) and the only collapse with a restore
surface; neither outweighs negative room on the competition's
first axis.

A stands with two convictions recorded, neither a
differentiator: the flat tax (39px per frame, regressive
against small panes, priced and known); stack-mate names
repeat across rows (the model's own overlapping-stack form,
inherited identically by C and D). A passes where the
challengers fall: tabs inside the pane per the Composition
rule, the only compliant candidate; active state on the pane
it governs at both widths; the 39px row fits its kit tab with
no overflow; no new shell region.

### 14.4 Winner

**A, the standing form, wins.** Basis: measured on one basis,
the relocation premise is falsified: the cured challengers
return -5.0 and -1.0 units of summed content at desktop and
lose 109 and 37 units of tablet workspace, so neither
survives the dominance test against the incumbent, and each
carries composition or visibility convictions A does not.
The Composition rule as written (tabs stand inside a pane
where a pane carries more than one panel in its stack) is the
winning form. SPEC's chrome item is resolved to the standing
form, ruled by competition and ratified (section 18).

Carry-forward, priced as a separate act and not part of the
standing form: a per-pane collapse act. C and D both showed
the act is wanted; D showed its defect form (a collapse with
no restore surface is a one-way exit). If collapse is priced
into the tile contract, it stands as one borderless kit icon
button in each pane's own acts cluster beside the split acts,
with a restore surface standing outside the collapsed pane
(C's persisting group is the proof of obligation). No collapse
act stands in the rebuild until that act is priced.


## 15. Refinement slate

Each open item in SPEC and COVERAGE with a form choice in it
ran as a small candidate set on the same bed and discipline:
two to three candidates per item, one clean-context Challenge
critic per item or pair, a winner or a named tie per item.
Winners are ruled by competition and ratified (section 18).
Cures named under a winner stand as build
obligations on its form.

### 15.1 The window scroll question (SPEC open item)

Candidates: scroll-a.html (the window's stacked column
scrolls as one region; pane minimums enforced; Sheet stands
full height beside it) and scroll-b.html (the window never
scrolls; panes reduce at their floors). Constructed minimums:
Table 380, Focus 360, Queue 240, sum 980 against a 636px
column, overflow 344.

**Winner: scrolls, scroll-a's form.** It is the only candidate
whose mechanism is a contract response applied honestly: pane
minimums enforced, scroll as the overflow form, every
standing number true. Convictions, cured as build
obligations: the below-fold pane is announced on the face (a
count or marker at the column edge), since the Queue pane
stands 0px visible at the standing position; the scrollbar
stands on the column's right edge, mid-window, and the record
corrects the placement claim to where it stands; the Focus
and Queue minimums are repriced against their measured
content (426 and 321) so a pane at minimum is not a second
hidden scroller; the queue's own internal scroll at its floor
(scroll-b's one clean leg, already the priced form for queue
rows) is carried into the winner. Never-scrolls loses on its
price: a table capped at 3 rows beside a "Page 1 of 21" label
its own reduction falsifies (176 pages at 3 per page), and a
focus viewer reduced to data the Panel strip already carries,
its depiction and control set deleted. SPEC's open item
resolves: the window's column region scrolls as an option of
the composition, with enforced pane minimums; see the toggle
list for the option's home.

### 15.2 Named lenses (COVERAGE R18, standing half)

Candidates: lens-a.html (lenses as the sheet display's own
presets: a segmented Lens control in the sheet toolbar,
Located fronted, unlocated tiles in a hatched absence form)
and lens-b.html (lenses as chart panels replacing the
deadline queue in the Secondary Side Bar, cross-filtering the
sheet).

**Winner: lens-a.** A lens is the sheet tile's own display
state, serializable in its display-state record, costing no
other tile its home. Lens-b invokes the Charts model without
implementing it (rows inside one bespoke stack, not tiles),
takes the queue's only home entire, and its meters are
dishonest (a share of an unstated whole, judgment-coloured
fills). Cures on the winner: the remaining lenses' encodings
are built or the control does not stand (three of four named
lenses stood as unbuilt furniture); the legend keys the mark
that actually stands; the recorded-place line under unlocated
tiles is cut (the zone stands once, at the zone head); the
Lens control's "Status" option is renamed against the Objects
control's (one name, two controls convicts); the toolbar tax
is priced (the row wraps at the sheet frame's standing width).
Disposition: R18 closes; lenses stand as sheet display-state
presets, not as a chart form.

### 15.3 The places tree (COVERAGE R16)

Candidates: tree-a.html (the tree as its own tile, standing
in the Primary Side Bar, fronting zones on the sheet) and
tree-b.html (the tree as a 184px column inside the sheet
tile), against the standing third state (zones only).

**Winner: the tree stands as a tile, tree-a's form.** It is
the only surface that can carry places with no items (a
zero-count place has no zone block), group the five bays as
one place, and front a zone by selection. Tree-b fails on the
contract's named defect form: the column squishes and clips
the sheet at both widths, and an embedded column is not a
tile (not placeable, not saved separately in a view).
Conviction carried on the winner, priced as its cure: the
tree's roster must reconcile with the sheet it fronts. As
built, "Wash rack" (0) has no zone, "Parking rows" and
"Holding area" name no zone, and PMCS lot, Trailer yard, and
Deadline lot stand on the sheet and nowhere in the tree; only
Ready line matches by name. The roster is restated one to one
with the sheet's zones, or as aggregates stated as aggregates,
before the tile stands. The dashboard summary's displacement
in the Primary Side Bar is a default-placement price under
the composition model (the summary is a movable tile), paid
in full on this face and recorded as such. Margin over not
standing at all is the grouping and empty-place carriage,
nothing more; if the owner prices the Primary bar's standing
glance above place navigation, "does not stand" is the honest
alternative, recorded for his ratification. Disposition: R16
closes as a tile candidate in the inventory, roster cure
standing.

### 15.4 Density on displays without a search row (COVERAGE R10)

Candidates: dens-a.html (density joins the display's existing
control row: the sheet toolbar's right end, the focus
viewer's quick-toolbar) and dens-b.html (a compact density
trigger in the frame's chrome zone, beside the split acts).

**Winner: dens-a**, SPEC's expected form. Dens-b fails
structurally: the frame's tabs row serves two displays, so a
per-display control standing in it has no single display to
belong to (front the stack mate and two triggers stand over
one display, or the trigger stands over the wrong display);
its trigger also deviates from the standing form (32 by 28
against the search row's 36) and mis-groups with the
frame-arrangement acts. Dens-a's conviction is a priced
geometry tax, cured at design time: the Sheet toolbar wraps
(+34px desktop, +20px tablet) and density takes a line of its
own at desktop, the form SPEC names a defect, produced by the
row's standing contents taking 471 of 482px; the sheet
toolbar's unit widths are priced so the row holds with the
density unit in it. Shared build obligation on the winner:
the density act scopes to its own display (the bed's kit
script resolves every dropdown to the Table frame; a
production wiring defect, not a placement difference).
Disposition: R10 closes; density stands in the display's own
control row wherever the display has one, and in its search
row where it has that instead; it never stands in frame
chrome.

### 15.5 The polarity switch (COVERAGE R11)

Candidates: pol-a.html (a three-state segmented switch, Day
Dusk NVG, in the Status Bar's right cluster), pol-b.html (an
icon cycle button in the Title Bar's right cluster, the
Status Bar word as readout), and the standing bed (no switch;
polarity as served state, the Status Bar word only).

**Winner: no switch, served state only.** The question is
existence first, placement second: no record prices a
set-polarity act, no backend route serves one, and polarity
stands in the record as served state. Both candidates confirm
the gap from inside: pol-a's switch toggles only its own
active highlight; pol-b's button reaches no handler at all
and its cycle is blind (one glyph, the other states nowhere
on the face, the readout at the shell's opposite edge).
Conditional form, recorded for the ruling if the owner ever
prices the act: pol-a's form is the only candidate form that
survives (all states visible at a glance, state marked, fits
both widths at a +98px right-cluster price); pol-b's form
falls on its own terms and is not revived. Disposition: R11
closes as served state; the act itself is classified in the
toggle list.

### 15.6 Viewer forms: a photograph (COVERAGE R15, first half)

Candidates, over the selection MT-HV-C-013: photo-a.html (the
full control set adapted: Mode, Framing, Visibility) and
photo-b.html (Framing only).

**Winner: photo-b, narrowly, cured by restoring Mode alone.**
A photograph admits Framing (crop and zoom extents are real
acts over pixels) and Mode as the depiction-form switch (this
archetype carries other depiction forms, and the viewer must
signal they exist); it does not admit Visibility (isolate and
hide are scene-graph acts with no determined form over baked
pixels; two of the group's three buttons name acts the
depiction cannot perform). Photo-a's false affordance
convicts harder than photo-b's omission, whose cure is
additive. Shared cure on both: the selection is marked in the
depiction itself, not only in the label row above the stage;
and the Mode state's name over a photograph is cured (the
standing tooltip reads "2D plan" over a pictorial side view,
which is neither plan nor elevation). The margin is one
conviction class; if the owner prices hidden depiction forms
above false affordances, the ordering flips, and the record
supports either ruling at his ratification.

### 15.7 Viewer forms: a depiction-less item (COVERAGE R15, second half)

Candidates, over the fastener CL9-F144-01: absent-a.html
(honest absence: no toolbar, an empty stage holding one
identity card) and absent-b.html (parent fallback: the garage
floorplan plate fronted at viewer scale, the Parts Cage
region boxed).

**Winner: absent-a, decisively**, cured by thinning the card
to the item's name alone. The card as built repeats the Panel
strip's data (the name, the stock badge, the type line); the
viewer carries depiction or its honest absence, the Panel
carries data, and the absence form stands as the name on an
empty stage. Absent-b fails on the programme's named
conviction class: a stand-in presented as the item's own
depiction. It adds a zone mark that lands on no zone (box and
marker name different extents), the same plate standing twice
on one screen, a full toolbar instrumenting the parent
depiction on a depiction-less item's behalf, and plate
microtext illegible at viewer scale. Disposition: R15 closes
with 15.6: the viewer's control set is per depiction form
(Mode and Framing over a photograph, never Visibility;
identity only, no toolbar, over an absence).

### 15.8 Title Bar menu content (COVERAGE R1)

Candidates: menu-a.html (app acts: Open Pack, Switch Pack,
Import, Export, Settings, the lifecycle rows as launchers to
the Settings surface) and menu-b.html (window and view acts:
New Window, Save View, the standing view's name as a load
row, a Layout submenu row), against the standing form (the
button stands, no menu behind it).

**Winner: no menu content.** Both sets fall to the same
ground: every act proposed either lives in Settings by ruling
(menu-a entire; its Settings row also duplicates the rail's
Settings entry by glyph and name in the same face) or already
stands as a control in the Title Bar or on the rail (menu-b:
Save View duplicates the layout controls' snapshot act, the
Layout row duplicates the three layout toggles standing in
the same bar, New Window duplicates the rail's launcher
intent and names no window kind). Menu-b additionally carries
a submenu that never renders (no element, no script). A
composite set is a union of the same duplicates and falls
with them. Disposition: R1 closes; the menu button stands as
the frame's slot with no menu content in the rebuild.

### 15.9 The grid display (COVERAGE R4)

Candidate: grid-a.html (the grid as a tile in the Sheet
frame's stack: 16 depiction tiles with name, record ID, and
status badge, its own search row with the ruled density form,
pagination), against the standing bed (no grid).

**Winner: the grid does not stand.** Grid-a falls on
dominance and on tile honesty. Dominance: its tiles carry
name, ID, and status, less than the Table standing in the
adjacent frame (which adds meter and quantity) and less than
the Sheet (which adds the zone); its only delta is a per-tile
depiction. Tile honesty: the depictions are schematic
silhouettes authored for the study (about four variants for
16 tiles; archetypes that must be told apart at scan speed
share a near-identical glyph), not the pack's depictions, and
not honest absence. Secondary convictions: the record ID
wraps mid-token at tablet; status is encoded twice per tile
(tint and badge); the tiles are built from the Sheet's map
tile member where COVERAGE prices the kit's session cell
form; the density levels change tile scale but add no field
at Detailed, a zoom wearing density's form. Re-entry
condition, named for the record: a future candidate whose
tiles carry the pack's actual depiction thumbnails, on a
session-cell kit member, priced in the coverage census and
built at re-entry, with ID no-wrap and a bottom-anchored
foot, and a Detailed level that adds a field, is a new claim
to challenge on dominance alone. Disposition: R4 closes as
not standing; SPEC's display list is conformed by this record
(the grid stands named as a display form that does not stand
in the rebuild's face, pending the re-entry condition).

### 15.10 Search results (COVERAGE R3)

Candidates, the Command Center standing with the query M1152:
search-a.html (a grouped palette, 720px: Items, Places,
Sheets groups; rows carry name, type line, status badge) and
search-b.html (an ungrouped dropdown at the field's 560px:
type glyph, name, place line per row).

**Winner: search-a**, on row sufficiency: it answers status,
type, and record ID per row and groups the set; search-b's
item rows carry no status and no ID, so the three M1152
siblings are indistinguishable by readiness, the one fact
that decides which to open. Cures on the winner: counts leave
the status-badge slot (Places and Sheets rows fill it with
counts, one slot with two semantics); item rows carry place
(the rows name no location; the user must land and read the
Panel to learn it); the palette anchors to the field that
summoned it rather than covering the window's centre.
Shared build obligation, charged to both candidates equally:
dismissal stands (Escape, outside click, or a close control);
neither file carries any. Disposition: R3 closes; the results
surface is the grouped palette in search-a's cured form, its
provider set standing as the bed's (items, places, sheets).

### 15.11 The full datasheet's home (COVERAGE R5)

Candidates: data-a.html (the Panel strip expands 96 to
190px, carrying Hold, Open work, and Work packages as cards
in a row under the standing pairs) and data-b.html (a
Datasheet tile in the Secondary Side Bar with the full pairs
and the three blocks as sections, the viewer moved into the
Focus frame's stack as a tab).

**Winner: data-a**, on persistence and presence: the
datasheet stays in its ruled home (the Panel carries the
selection across views), present at both widths, with the
viewer and the queue unharmed. Data-b wins desktop content
completeness and loses the datasheet entire at tablet (the
Secondary Side Bar retires in the tablet form), deletes the
viewer behind a tab with no content behind it, states the
selection's name twice, and pushes the queue below the fold
of its own bar. Cures on the winner: card widths follow
content, not a symmetric three-column grid (Hold idles while
Open work and Work packages truncate); titles stand whole at
both widths (the open-work title and both package names
ellipsize at desktop, and at tablet the Hold card's own ID is
ellipsized away, content deleted by form); the due date
stands unbroken. The editor-height tax (+94px of strip,
standing chrome on every view) is priced as the form's cost.
Disposition: R5 closes; the full datasheet's home is the
expanded Panel strip in data-a's cured form.


## 16. Settings and lifecycle page competition

The Settings surface is the shell's one non-panel surface:
its own full window, carrying application preferences, Packs
(pack management and intake, the source configuration beside
Packs, the publish surface), and Import/Export, per the
owner's ruling (MOCKUP.md section 13.2). It joined the slate
as a page design competition, with one candidate basis the
pre-strip application's original arrangement, challenged
clean-context before admission.

### 16.1 The original arrangement, challenged

Object: origin/main's src/views/Settings.tsx,
src/shell/PacksDrawer.tsx, and the shell's pack chip, judged
against the standing bars (not against rulings that postdate
it; those stand as conflicts with cure costs).

Verdict: the original stands with convictions. Its central
separation is a coherent thesis: scoped preferences in
Settings, the pack lifecycle behind the pack chip, uploads as
data acts on the surfaces whose data they change. What falls
is execution: the pack's name in several places at once; the
Settings surface in two carriages (a hash-routed page and a
shell drawer) while its own destination model denies one of
them; an Effective standing section that restates the
controls below it, every label repeated per section; the AI
assist row mis-scoped inside Operator scope (a separate port,
no population counterpart, its label a status sentence);
a drawer whose extent nothing announces (registry, intake,
storage diagnostics, divergence recovery, and missing-asset
inventory behind a chip named for switching packs);
repetition inside the drawer and one explanatory sentence in
Settings where honest absence was the form.

The got-right list, which a fresh candidate must not lose:
(1) preferences separated from lifecycle and from data acts;
(2) the scoped settings model with provenance (operator
scope, population scope with an explicit inherit position,
an effective standing naming which scope supplied each
value); (3) pack status honestly stated at a glance; (4)
management apparatus gated on a pack existing; (5) uploads as
data acts on the surfaces whose data they change; (6) the
write credential solicited at the write act, never
pre-collected in the read configuration; (7) every control
determined, dangerous acts armed; (8) kit composition entire;
(9) one settings record, no forked state.

Conflicts with the postdating rulings, priced as relocation,
not redesign: packs and import/export move into Settings
sections (medium); the AI assist row is deleted (small; the
headless seam's drop is a code-phase act standing in P17's
residue); the pack chip reduces to status only (subsumed in
the relocation). Cured by the list, the original deserves to
stand in the field, competing on its preference surface, its
pack sections admitted in the ruled home rather than the
drawer's.

### 16.2 Candidates

- settings-a.html, the index page: a section index at the
  page's left (Preferences, Packs, Import/Export), Packs
  fronted with the source configuration (endpoint standing as
  a Hugging Face dataset source, a masked token field,
  default pack Motor T), the pack list with mounted standing
  and acts, and an Open pack file intake.
- settings-b.html, the lifecycle page: one column, no index,
  sections stacked in lifecycle order (Source, Packs, Publish
  with its last-published state line, Import, Export naming
  standing forms only, Preferences last with a polarity
  readout and a density default), the page scrolling
  internally.
- settings-c.html, the challenged original cured and
  re-homed: the original's scoped preference record first and
  intact in its own order, then Packs carrying the drawer's
  composition, the source configuration and publish surface
  beside it, Import/Export closing. Cures applied by rule at
  build: the AI row dropped entire; packs and import/export
  in their ruled home; text-discipline cuts; conditional
  drawer states not standing in the bed not rendered.

### 16.3 Grades

A fails. Two of its three ruled sections never render
(Preferences and Import/Export stand as index entries with no
content and no handler: furniture, at a 208px index tax); no
Publish surface stands at all, and with it no write token;
its read token field carries a token value standing in
markup, masked or not; its endpoint is invented (a Vercel
Blob store's name welded into a Hugging Face dataset path no
record carries); Unload is unarmed and handler-less. Its pack
status legibility (a badge on every row) is the field's best
and is credited.

B fails. Its Publish section performs with no write token
anywhere (the ruled home stands empty while the act runs);
its read token field likewise carries a value in markup; the
pack toggle unloads the mounted pack on one unguarded click;
its endpoint and its publish stamp are invented standings,
and its Publish handler rewrites the date to today on click,
the surface fabricating its own standing; the scoped model is
deleted (Preferences are an inert polarity word and a density
select, standing last after every lifecycle act); its pack
toggles are independent, so four packs can stand mounted at
once against the one-open-pack record; at tablet its publish
row wraps and breaks mid-string, choosing neither scroll nor
fold. Its control wiring is the field's best (real file
inputs, import gated on a chosen file, export state recorded)
and is credited; it does not cure the failures.

C stands with convictions: Unload unarmed and standing in the
Import/Export row away from its pack; the Import/Export acts
unwired, with no file input anywhere in the section; the
pack's full name standing three times (Title Bar, table row,
and the detail row beneath it); pack status stated on the
active row only; the pack table's name cell wrapping at
tablet; an unnamed third table column; the Default pack
select listing bare ids; a "Session seed" provenance that
muddies the two-scope model. Against those, C is the only
candidate that renders the ruled section set entire, keeps
preferences first and separate, preserves the scoped model
whole (got-right 2), splits the credentials correctly
(read token empty in the source configuration, write token
empty in Publish only, got-right 6), gates its apparatus on
the standing pack, and invents no standing values (its
endpoint and path pattern stand empty: honest absence).

### 16.4 Cure round and winner

Every conviction on C was cured inside its thesis: Unload
armed in the drawer's own form ("Unload pack?" on first act)
and moved into the Packs section under the pack it acts on;
Clear configuration armed the same way; Import acts given
real file inputs with the chosen file's name standing as the
section's state line, Export acts recording a Last export
line on first use; the detail row's verbatim name repeat cut
(it keeps its item count and the register version, facts the
table does not carry); the third column named Standing, every
row badged (Active; Available with its Switch act); the pack
table given its scroll response at tablet (560px minimum
width, names no-wrap, the kit wrapper's scrollbar engaged);
the Default pack select listing display names, ids standing
in the table; the seed provenance restated as Seed scope, in
the section's own tag form.

**Winner: settings-c.html, the cured original.** Basis: the
two fresh candidates fail on structural grounds (A on absence:
two sections and the publish act missing; B on substitution:
the scoped model and the publish credential deleted,
standings fabricated), and neither is curable by amendment of
its standing form. The cured original preserves the two items
the original's challenge established as load-bearing and the
ruling priced into the surface (the scoped preference record
with provenance; the read and write credential split),
renders the ruled sections entire, and stands no invented
values. Disposition: COVERAGE P17's form stands as the cured
original's arrangement, ruled by competition, pending the
owner's ratification; the scoped preference record with
provenance is a standing part of the surface, and a future
form that drops it has over-cured.

## 17. Toggles, exclusions, and the ratification list

### 17.1 Toggles (not mockup material; canonical home named)

- The Title Bar window buttons' act (COVERAGE R12): a
  build-target toggle. The offline-file build owns a real
  window; the hosted-web build's host window owns them. Home:
  the dual-target build configuration. R12 closes as a
  toggle, not a form.
- A set-polarity act (behind 15.5): unpriced and unbuilt. If
  the owner ever rules a switch into existence, the act and
  its route are backend work homed in the operational state
  surface beside the polarity derivation; until then polarity
  is served state only and no switch stands.
- Optional tile kinds' standing in the inventory (the places
  tree's carriage, any chart kind): a configuration-registry
  matter. Home: the tile registry in the spec doc's
  configuration layout (the backend track's toggle layout).
  Forms are graded as UI where a kind stands (15.3); standing
  is configuration.
- The window scroll as an option (behind 15.1): if the owner
  wants the never-scrolls form kept as an option rather than
  the standing form alone, it is a per-window display-state
  value with a Preferences default. Home: the view record's
  display state, and the Settings page's Preferences section.
- Source configuration values (endpoint, pack path pattern,
  read token, default pack): configuration values, not
  design. Home: the app's local configuration store (the pack
  adoption's leg 2 configuration surface). The Settings page
  carries their form only; no candidate's standing value is a
  ruling.
- The density level set (Compact, Standard, Detailed): kit
  tokens. Home: the UI kit fundamentals. Placement was graded
  as UI (15.4); the level set itself is a token matter.

### 17.2 Excluded from the slate, with reasons

- Deep links and return state (R17): a URL and return-state
  contract decision; no form a mockup decides.
- 3D at scene scale (R14): sequenced to the scene plan's
  composition step, a later portion round, not a refinement
  on this bed.
- Create acts (R9): a cross-surface flow design; its own
  portion round.
- The QtyStepper's home surfaces (R19): nothing to decide;
  its surfaces are the operational surfaces' portioning.
- Settings form entire (R6), pack intake form (R7),
  import/export form (R8): run as the page competition
  (section 16) instead of the panel slate.
- Snapshot flows (R2) and the side-bars-framable axis (R13):
  already discharged by the composition ruling.
- The AI assist headless seam: not a toggle. The surface is
  dropped entire by ruling; the seam's drop is a code-phase
  act standing in P17's residue.

Not-run list: none. Every commissioned item was built and
graded inside the bound: the chrome competition ran three
rounds (two critics, a cure round, a two-critic deciding
round), each refinement item at least one Challenge round,
and the page competition a challenge of the original, a
graded field of three, and a cure round on its winner.

### 17.3 Standing for the owner's ratification

- Section 14: the chrome winner (the standing form; SPEC's
  Composition rule unchanged), with the collapse act carried
  as a separate priced act, not standing until priced.
- Section 15, per item: the window scrolls (15.1); lenses as
  sheet presets (15.2); the places tree stands as a tile,
  with the alternative recorded at 15.3; density in the
  display's own control row (15.4); no polarity switch (15.5);
  the photograph viewer's cured form (15.6, its margin and
  flip condition stated); honest absence thinned to the name
  (15.7); no Title Bar menu content (15.8); the grid does not
  stand, with its re-entry condition (15.9); the grouped
  search palette cured (15.10); the datasheet in the expanded
  Panel strip cured (15.11).
- Section 16: the Settings page as the cured original's
  arrangement.
- Section 17.1: the toggle homes, recorded for the spec doc's
  configuration layout.

## 18. Ratification, and the tile-forms round

The owner ratified sections 14 to 17 entire on 2026-12-31
(10:14 EST, "It all looks alright"). In the same act he named
two gaps: the panel design for each named grouping, and what
the UI looks like on a new window. His direction of 10:16 EST
added the third item: sheet, table, and dashboard as panels
or as one display behind a single filter button that does not
consume a full row; two Lucide panel icons to live elsewhere
in a common area, the top bar or the bottom bar named; and a
general charge to shrink and relocate common controls.

This continuation runs the three items: section 19 (the tile
form of each named grouping), section 20 (the new-window
face), section 21 (shrink and relocate). Method as before:
candidates built on the ratified winner bed and fixture, one
clean-context harsh_ui_critic Challenge round per item,
convictions cured where the design's thesis stands, room and
prices measured from the DOM. Mockups in this folder:
tiles-gallery.html, newwin-a.html, newwin-b.html,
newwin-c.html, ctrl-filter.html, ctrl-switch.html,
ctrl-hoist-title.html, ctrl-hoist-bottom.html.

Finding, recorded here because its home does not stand: the
conversion's spec/frontend.md, spec/backend.md, and
MASTER-PLAN.md do not stand in the tree at the conversion
commit or at this round's base (verified by tree listing
through the ops route); the conversion commit carries the
SPEC.md index rewrite and the archive moves only, and the
index's file map points at files that do not stand. This
round's working basis was the SPEC index, this record,
archive/COVERAGE.md (portions P1 to P19), and
archive/MOCKUP.md. The dispositions that would conform
spec/frontend.md are recorded in sections 19 to 21 instead.
The conversion's record owes the files or a corrected index.

## 19. Tile forms

The gallery stands each tile at a standard pane size and a
small pane size, desktop and tablet. The Panel strip is fixed
chrome, not a tile, and stands excluded. Verdicts are the
Challenge round's, with cures applied noted.

- Dashboard. Stands. Identity: the frame tab and its own
  Fleet standing head. Its control is the density segmented
  (Summary, Detail). Graded levels: Detail carries the stat
  strip, the readiness bar, and the tables; Summary carries
  the strip and the bar; at 340 by 250 the tile reduces to
  the bar and a counts line. Cured: the first build's small
  face showed the Summary reduction under a Detail-active
  control (P2); the control's active level now follows the
  face.
- Chart, Readiness by state. Stands after cures. A
  first-class tile; its density control stands in its own
  control row at both sizes; the small face is the Summary
  level (one stacked bar and its legend) with the control
  standing. Cured: the card's title restated the tab's
  subject and retired; the tab carries the name.
- Chart, Service due. Stands after cures. Detail is the
  per-state bars; Summary is one stacked bar and its legend,
  the same two levels as the readiness chart. The first
  build's small face rendered the Detail body under a
  Summary selection and cut the Current row (48 of 60) off
  the face (P1); the Summary form cures it. Card title
  retired as above.
- Table, full-width form. Stands after cure. The priced
  FilterBar (search filling its row, density segmented,
  shown-count badge) and the PaginationBar stand at both
  sizes; the small response is horizontal scroll of the
  table. The first build's small face wrapped its cells
  instead (P2); a min-width on the table engages the scroll
  root, and the form scrolls.
- Population, frame form. Stands as graded in the fold
  record: FoldRow states at both sizes, no cell wraps in any
  state, the Dashboard as its tab mate.
- Sheet. Stands. Zones, the readiness legend, and the
  Objects, Status, and Labels display controls stand in the
  tile; at small size the zones stack full-width and no card
  squishes.
- Focus viewer. Stands after cure. The bed's in-context
  stage carries a 300px floor; carried into a 340 by 250
  pane the plate cropped to its top banner and the region
  box stood nowhere in the face (P1). The small form retires
  the floor: the plate scales to the pane's width whole, the
  region box stands, the viewer control set stands in icon
  form. Declared minimum 340 by 330.
- 3D. Stands at a declared minimum. Standard is the dock
  form (outliner, stage, labeled dock). At small size the
  outliner retires, the inspector strip retires, and the
  dock reduces to icon form carrying Mode and Show; Framing
  and Reset stand on the stage's ViewCube rail, and the
  first build's dock duplicated both (P2, cured). The tile
  does not stand at 340 by 250; its minimum is 340 by 330,
  enforced by the composition, below which the pane holds at
  the minimum and the section 15.1 window scroll absorbs the
  overflow.
- Deadline queue. Stands after cure. Its rows stand in the
  queue's own scroll container, the form priced in the
  window-scroll round; the first build stacked them without
  a container and clipped them (P2). Its head carries the
  count badge only; the frame tab carries the name.
- Places tree. Stands as a tile; its name stands in one
  place; its counts are data.
- Absence forms. Stand. The depiction-less viewer's stage
  carries the item's name alone; the empty table carries its
  count at zero; the empty queue carries its badge at zero
  under the same retired head as the populated tile (P3,
  cured); the empty dashboard stands empty. No invented
  content in any absence form.

Contract additions priced into the composition leg: a
declared minimum per tile (Focus 340 by 330, 3D 340 by 330;
the remaining tiles stand at 340 by 250 or below, as shown),
and a tile's density control standing in its own control row
at every size at which the tile stands.

## 20. The new-window face

Three candidates, each with its new, zero, and first-run
faces, desktop and tablet. B and C fall; A wins outright, no
composite.

- B, the starter clone, falls. P1: no rail entry stands for
  the new window; the face is the bed entire plus a layout
  name in the Title Bar, and a clone indistinguishable from
  its source has not opened a window by the launcher rule.
  P1: its zero face is false in both directions, the full
  population standing in the editor while the side bars, the
  Panel, and the active mark are deleted; that is an
  unpriced fourth arrangement, not the default view itself
  its thesis claims.
- C, the launcher gallery, falls. P1: the gallery is never
  pane content (no frame stands in its editor at any face)
  and it stands at zero with no window open and no rail
  entry; it is a second navigation outside the launcher
  model, and confining it to a window collapses its zero
  face into A's. P2: its preview schematics carry two
  distinct forms across the field; five cards share one
  blank box, and the Dashboard, a composition of tiles, is
  previewed as a single empty pane.
- A, the empty pane and tile picker, wins. It is the only
  candidate observably satisfying the launcher rule at every
  face, at the least machinery: one roster surface rendered
  from the tile registry, and one rail entry per window. Its
  faces: new is an empty pane carrying the picker (the tiles
  of section 19); zero is no windows, the side bars
  retired, the Panel standing empty, the Status Bar keeping
  the mounted pack's status; first is the picker standing,
  both side bars standing empty, the title reading Inventory
  Tracker, the Status Bar reading No pack mounted.
- Shared conviction, cured in A: every candidate's first
  face as built carried the mounted sign (a green dot)
  beside the words No pack mounted (P2). A's dot now stands
  neutral.
- A's priced cures, build obligations: the rail entry in
  kit form (data-act, aria-label, data-tip; its name is the
  window's name, Window until the view is saved under one);
  the picker's two chart picks carry distinct glyphs (cured
  in the mockup: bars for Readiness by state, a clock for
  Service due); the picker is a kit member rendered from the
  tile registry with a determined act per pick, the roster
  being the registry's face and never a second list.
- The composition challenge's priced limit on this face
  (its C14) restated against A's price, and closed: the
  new-window face costs one registry-rendered roster surface
  and one rail entry per window; the first-run face is the
  same surface over the unconfigured shell; no new
  navigation and no new surface class is bought. The
  Settings page stands outside the tile system (section 16)
  and the first face composes with it unchanged, the rail's
  settings gear standing on its bottom edge.

## 21. Shrink and relocate common controls

Census, measured from the DOM on the winner bed: every
display toolbar row stands at 40; the Table display's
FilterBar row at 40; the viewer control set (Mode two acts,
Framing two, Visibility three; seven icon acts) stands at
two placements, the Focus frame's toolbar row and the
Secondary viewer's three stacked form rows at 84. Title Bar
40, Panel 96, Status Bar 26.

### 21.1 The filter: the button wins

One filter button standing on the display's own title line,
never in frame chrome; the full FilterBar (search, density,
shown count) stands on demand as an overlay card that does
not displace the table. Price: the head stack above the
table goes from 63.4 (head 23.4 plus toolbar 40) to 36, and
27.4 returns above the table. Cures applied after the
Challenge round: the surface is a true overlay (the first
build's card stood in flow and displaced the table, P2); the
overlay opens at the table's standing density (Compact; the
first build marked Standard against a compact table, P3);
the button carries data-tip and aria-label in the bed's form
(P3). The shown count stands as the FilterBar's priced
member (section 3's form); the frame form carries no
pagination foot for it to duplicate. Trap recorded: the
Table view's head is a column, and a control appended to it
stacks as a new line and returns nothing (measured 63.4 to
63.4); the title-line row form is the cure, here and in
21.2.

### 21.2 Display switching: the standing tabs win

The bed's frame tabs already switch displays on the 39 tabs
row that stands regardless; the marginal cost of switching
is zero, and the in-tile switcher returns nothing against
that baseline. The switcher candidate is a competent form
and its tab reduction is right (the tab carries the tile's
name, Population), but its head stack prices at 70 against
63.4 for the fronted display alone (P2, falls as priced),
and its title repeats its tab (P3). Not adopted. Sheet,
Table, and Dashboard stand as separate tiles switched by the
pane's tabs. An internally switched tile is not barred; on
this evidence it is unneeded and unpriced.

### 21.3 The viewer set: not a duplication; a priced keep

The Challenge round falsified the census premise. The two
placements carry divergent standing state (the Focus stage
stands in 2D plan mode; the Secondary stage in 3D
perspective), so the sets are two panes' independent
controls wearing one form, not one control standing twice.
A single hoisted set holds one active Mode; hoisting does
not relocate the second pane's acts, it abolishes them, and
leaves the second stage standing control-less (P1 against
both hoist candidates). The set stands per pane at its
measured price: 40 in a frame toolbar row, 84 as the
Secondary viewer's stacked form rows. The queue's first row
stands 108 below the viewer's head: the 84 of rows plus 24
of stack gaps and viewer margins, accounted in the deciding
measures. The Title Bar hoist also falls on its face: at
tablet width 85.2 of its 414.3 cluster stands visible inside
the bar, its target chip truncated mid-ID, with no overflow
route (P1), and it puts a pane's acts in window chrome whose
target the face must restate (P2). The bottom-bar hoist
dominates it (its face stays intact at tablet and its target
is legible) and falls to the same P1; its price also
double-counts the Focus return, the Focus frame netting
about 19 after the bar's 39 tax on every frame in the
window, and the Sheet frame paying 39 for nothing. The
owner's named pair, read here as the viewer set's two
placements, does not relocate. The per-pane form stands as
the priced keep, and the common-area forms are convicted.

### 21.4 What stands from this round

The filter button (21.1) is the one relocation adopted.
Every other common control stands where the ratified face
puts it, at the prices recorded above.

## 22. The sheet surface

Commissioned under the sheet-model study (SHEET-MODEL-STUDY.md
sections 2.5 to 2.7): the panel-versus-page question for named
sheets, shipments, and work packages, decided by this apparatus,
the winner the owner's to pick. Three candidates, one shared
fixture and content set: a sheet list with the three kinds
standing together (kind and state badges, line counts, overlap
counts); one shipment open (SHIP-1016, Assembling, 98 lines)
with its overlaps standing (an item also on hand in an
inventory sheet, one line reserved by a work package, one line
contended by a second shipment, one short line); the filter
surface in each candidate's form carrying the study's full
facet set (search, location, system or kit, category, status,
condition, verification, shortfall, quantity, membership,
service due, the shown count, the clear act); and the export
act (one named sheet out as Excel) in each candidate's form.
Desktop 1440 by 900 and tablet 768 by 1024, the standing kit
only, the canonical mockup's chrome as the frame where a
candidate lives inside it, no explanatory prose. Mockups in
this folder: sheet-a.html, sheet-b.html, sheet-c.html.

Borrowed mechanisms, stated as mechanisms: from Power BI, the
filters pane standing beside a report (candidate B) and
cross-filtering between surfaces (the link law all three
stand under); from ETC Eos, linked panels under saved
arrangements (candidate A's tiles in a saved view); from
VS Code, editor panes and tabs (A and C) and the Settings
page as the standing-page precedent (B, and C's band).

One clean-context harsh_ui_critic Challenge round, Level 1,
evidence C/D (captures inspected in the run, DOM measures
taken from the candidates in the run; behaviour deferred
programme-wide and ungraded). Eleven claims attacked:
4 stand, 7 fall. Scores are the round's, on a 100 scale.

### 22.1 Candidate A, the tile family (72)

A Sheets list tile and a Sheet display tile standing as panes
in the canonical window; the filter button on the display
tile's own title line with the facet overlay; the export act
in the display's acts cluster; the Panel strip carrying the
selected item's memberships.

- The tile claim stands in structure and falls on the
  minimum leg: both panes stand as frames in the canonical
  window with the linked-selection face standing (the Panel
  strip carries BOLT, ROLLER with its SHIP-1016 and Motor
  Pool Count badges), but the candidate declares no tile
  minimum in its DOM (computed min-width auto throughout),
  where the study declares 340 by 250 with the fold as the
  small response. A minimum that stands only in the study
  text is not declared by the tile.
- The filter claim stands at desktop: frame heads measure
  36, the section 21.1 price exact; the overlay (430 by
  380) carries the full facet set with Shown 8 of 98 and
  Clear inside the frame, the table undisplaced beneath it.
- The tablet claim falls (P1): the frames stack as claimed,
  but the overlay measures to y925 against a display frame
  ending at y890; the overlay overflows its own tile by 35
  and its foot (the shown count, Clear) stands clipped out
  of the tablet capture.
- P2: list-tile rows squish at desktop (two rows measure
  384 and 390 of content in a 380 box; the PMCS row's
  Planned badge stands cut at the frame's edge).
- P3, non-differentiating: density stands in the overlay
  foot as a static label, not a control; the filter icon
  button's content overflows its box (28 client against 37
  scroll) with no label clipped; SHIP-1016 stands in three
  places (list row, display title, Panel strip), charged
  against all three candidates alike.
- Not convicted: no explanatory prose; no table cell wraps
  in any candidate; the overlay's desktop occlusion of the
  table's right columns is the adopted form's known price.

### 22.2 Candidate B, the page (48)

A Sheets page on the Settings precedent, outside the tile
system: its own list and detail, a standing filters pane,
the export act in the page head.

- The reading-order claim stands at desktop and falls at
  tablet: the desktop face is the slate's best single
  reading (the pane at 248 by 786 with every facet, the
  shown count, and Clear standing at once; the Contended
  and Short badges and both overlap kinds visible
  simultaneously, which neither overlay candidate achieves
  with its filter open). At tablet the pane begins below
  the detail and runs to y1465 in a 1024 viewport; only
  Search and Location enter the capture. A pane scrolled
  to is a section, not a standing pane.
- The precedent claim falls: the Settings exception's scope
  is enumerated (pack and source lifecycle acts), sheet
  acts are none of them, and the candidate answers for the
  exception's scope nowhere on its face. Its standing
  losses stand priced in the study (not placeable, not
  saved in a view, no standing beside the population, its
  table and filter forms second implementations).
- P1: the page has no section 21.1 filter form at all (no
  filter button stands anywhere; the adopted form is
  replaced wholesale by the pane).
- P1: at tablet the page overflows horizontally (document
  scroll width 801 against a 768 client); the New sheet
  button's label stands clipped mid-word and the detail
  table pushes the Contended badge past the viewport edge.
  No minimum and no below-minimum response is declared.
- P2: density is absent entire (no control, label, or
  value in the DOM). P2: the export act's target is
  unnamed at its home (the page head names no sheet; the
  act reads as a page-level export). P3: the page head's
  kind and state chips restate the badges on every list
  row beneath them, and the head stack prices at 84 before
  the first line against the 36 head discipline.

### 22.3 Candidate C, the hybrid (38)

A page band holding the sheet list and the lifecycle acts
(New, Clone, Ship, Close), a window below carrying the live
Sheet display tile beside a Population frame, the export act
in both the band and the tile.

- The distinctness claim stands as composition and falls
  as justification: the composition is real (the only
  candidate showing sheet and population in one glance,
  the Population frame standing at desktop), but the band
  is not the Settings surface and inherits none of its
  exception; sheet lifecycle acts on a page band is the
  open P18 move (workflows as a second surface class), and
  the candidate carries no ruling for it.
- The export claim falls (P2): both instances stand on the
  same face at the same time (two DOM instances, both in
  the desktop capture). One act, one home is the standing
  rule; two identically labelled acts for one named sheet
  is duplication by the face's own evidence.
- P1: the filter overlay is clipped at both viewports. At
  desktop it overflows its tile by 124 (the Shortfall and
  Quantity values, Membership, Service due, and the foot
  fall outside the frame); at tablet the display frame
  collapses to 148 high and the overlay renders only its
  Search field. The shared content requirement (the filter
  surface carrying the full facet set) is not met at
  either width.
- P1: the display tile is squished at tablet with no fold
  response (148 high, some three table lines standing),
  the barred form committed against the candidate's own
  centrepiece; its cause is priced as P2, the band
  consuming some 378 above the window before the display
  begins (the display frame stands at 336 high at desktop
  against A's 714).
- P3: density as a static label, the filter-button
  overflow, and the triple-standing name, as in A.
- Not convicted: the band's lifecycle acts stand complete
  and unclipped at both widths; the Population frame's
  content is data; no cell wraps.

### 22.4 Coverage and what stands

Coverage: 18 nodes (3 candidates by list, detail and
overlaps, filter surface, export home, surface contract,
tablet form): 7 visited and standing, 11 failed, 0
unvisited, 0 blocked. Census gap recorded for the family:
no leg prices an overlay whose height exceeds its host
tile's height at a stacked viewport; the class was
convicted here from geometry and is named for the census's
next module.

The round's evidence supports A, and A's falls are local
and geometric. Two cure obligations stand priced against A
inside the study's existing envelopes, named here as build
obligations, not applied: the tablet overlay containment
(the overlay bound to its tile, by max-height with internal
scroll or by the fold as its below-minimum response, so the
shown count and Clear stand at 768; inside the overlay
leg's 5 to 8 h in the study's section 2.6), and the
declared tile minimums with the list row's fold response
(the study's 340 by 250 declared on the tiles; the list
row folds instead of clipping). B overtakes A only by
ceasing to be B (tile carriage, saved-view standing, and
the 21.1 filter form are a re-implementation, not a cure);
C rises only by deleting one export home, containing its
overlay, and restoring its display minimum, and stands even
then on the unruled P18 question.

**The pick is the owner's.** The slate stands: A at 72
(the study's recommendation, on the grounds in its
section 2.5), B at 48, C at 38. His pick closes the sheet
display portion; the named-sheet export amendment and the
sheet instance of the P18 question close with it, as the
study's section 5 records.

### 22.5 Cure round (round 2 grading)

The candidates were cured against round 1's convictions and
re-graded by a second clean-context Challenge round (same
contract, same scale). Eight cure claims attacked: 7 stand,
1 falls. Revised scores: A 88, C 58, B 48. The order after
cures is A, C, B.

Cured in A, all standing: the tablet overlay containment
(the overlay bound to its tile by max-height with internal
scroll; at tablet its bottom measures 794 against the
frame's 803, the foot one overlay-scroll away inside the
tile, where round 1 measured 35 of overflow and the foot
clipped); the declared tile minimums (both tiles carry
340 by 250 in the DOM, computed and rendered); the list-row
fold (every row's scroll equals its client at both widths;
the two convicted rows stand at 62.6 with their meta folded
to a second line); density as a control (a Compact,
Standard, Detailed select in the overlay foot). A's two
round-1 cure obligations stand discharged entire.

Cured in C, all standing: the export duplication deleted
(one Export .xlsx instance in the DOM, in the tile's title
line; the band carries New, Clone, Ship, Close only); the
overlay containment (the round-1 desktop overflow of 124
gone, inside the tile at both widths); the display minimum
restored (the display frame measures exactly its declared
250 at tablet against round 1's 148; the response is the
frame stack, not amputation). C passes B on these cures:
B's tablet face still clips acts and badges at the
viewport edge, C's cured tablet face is intact. What caps
C stands untouched by any mechanical cure, and the round
priced it as observation, not defect: containment in C is
bought with a 160 standing overlay window (42 percent of
its 378 of content, against A's 380 at desktop and 249 at
tablet), the band's 378 head price expressing itself
inside the overlay; and the band itself, an unruled second
surface class under the open P18 question, which is an
owner ruling, not a build act. The gap to A narrows from
34 to 30, and every recovered point was geometric; every
point that still separates the two is structural.

The one fallen cure claim, recorded at its price: A's
filter-button sizing. The explicit 28 sizing with overflow
hidden conceals the round-1 measure rather than curing it
(the button still measures 37 of scroll against 28 of
client, 57 against 28 in height). The excess is the kit's
own data-tip tooltip signature (the rail buttons measure
the same class throughout all three candidates), the glyph
stands whole and centred in every capture, and no label
exists to clip. Disposition: a kit-level micro-fix (the
tooltip pseudo out of the button's scroll box), minutes
to an hour, owed by the next kit act; it does not block
the pick, and no third round stands against a P3 the
apparatus itself prices as kit-owed. The triple-standing
of SHIP-1016 (list row, display title, Panel strip)
stands unchanged in all three candidates, charged alike
since round 1, and closes with the owner's pick, not
with build hours.

B stands uncured at 48, its regression check clean in the
sense that nothing moved: every round-1 conviction stands
in its face. Overtaking A still requires ceasing to be B.

**The slate as it stands for the owner's pick: A at 88
(the tile family; the study's recommendation), C at 58
(the hybrid, its mechanical convictions cured, its
standing capped by the unruled P18 question), B at 48
(the page, uncured).** The pick closes the sheet display
portion; the named-sheet export amendment and the sheet
instance of the P18 question close with it, as the
study's section 5 records.

### 22.6 Cure round 3: legend, icons, alignment

Owner-commissioned on the winner's face: the badges and
that class of marking to a legend instead, prose to icons
for buttons, and a friction check wherever text stands
thick enough to wrap. The sharpening named the first
defect exactly: the badges are text, so their widths are
whatever their words make them, and a column of them
cannot align. One face cured (A); B and C stand as graded.

The legend form. Two legends stand, each in the frame
whose marks it keys. The Sheets list frame carries Kind
(circle Inventory, square Shipment, diamond Work package)
and State (Planned, Assembling, Shipped, Open, Frozen as
colored dots). The display frame carries Sheets (the same
three kind glyphs, re-keyed there because a tile can stand
alone in a window with no list beside it; the re-keying is
a priced keep, recorded below) and Line state (Contended,
Short). Every per-line badge is gone: the DOM carries zero
ui-badge elements where the graded face carried 30. A line
carries a mark in a fixed 20px slot, never a sentence; a
count stands in its own fixed tabular column under a
column head (Lines, Overlap), never inside a badge.

The alignment measure, the owner's defect priced in DOM:
before, the list's badge left edges took 18 distinct
positions across the nine rows and the desktop row heights
stood at 34.3 and 62.6, the tall row a wrapped one. After,
at desktop, tablet, and the forced 340 by 250 tile
minimum, the kind marks' left edges, the Lines and Overlap
columns' right edges, and the state marks' left edges each
take exactly one value, and every list row stands 34 high.
(Desktop: 326, 594, 662, 670. Tablet: 326, 632, 700, 708.
Minimum: 326, 524, 592, 600.) The table's Sheets column
carries its marks in two fixed slots (1369 and 1389 at
desktop), the second slot standing only where a line
carries two facts.

Prose to icons. The three prose buttons (New, Export
.xlsx, Clear) stand icon-only, borderless, each tooltip
naming its act (New sheet, Export .xlsx, Clear). Sources:
Lucide (plus, funnel, download), Lucide composites (Clear
as funnel and x; Contended as sheet outline and baseline),
kit glyph marks (the kind shapes and state dots). No
svg-graphics-authored glyph was needed and no prose keep
stands. The filter's standing count stands as a fixed 16px
tabular figure beside the Filter button, no pill dress.

The critic round and the second cure pass. A clean-context
Challenge pass graded five claims: four stand (alignment,
icons, friction, and the section 22 regressions, each
re-verified, containment at tablet 794 against 803 among
them), and the legend claim fell, FAIL, on two P1s. The
conversion had dropped facts the badges carried: the short
line's per-line Short stood nowhere (its Sheets cell empty,
reading as merely unshared), and the marks keyed only the
kind of a line's other sheet, its name (Motor Pool Count,
Convoy Semiannual, SHIP-1017) standing nowhere on the face;
one line's two badges (SHIP-1017, Contended) had collapsed
into a single mark. Both P1s are cured in a second pass on
the same face, and the cured claims stand on the
re-measures recorded here, not on a further critic pass:
the Short mark stands keyed under Line state; the two-fact
line carries two marks in the column's two fixed slots;
and every mark whose key does not stand in its own frame
(the table's marks, the Panel strip's, the display head's
state dot) carries the kit tooltip naming its fact, sheet
names included. The list's own marks carry no tooltip:
their key stands in the same frame, and the tooltip
pseudo's overhang bought a standing scrollbar in the list
for no information (the list's scroll box now measures
equal, 398 against 398 at desktop).

What stands open, at its price. The marks inherit the kit
tooltip, and the tooltip pseudo stands in its host's scroll
box: the table's tipped mark cells measure 73 to 80 of
scroll against 56 of client, and the desktop table
container 720 against 696. This is the kit's own data-tip
signature, the same class section 22.5 priced as a
kit-level micro-fix (the tooltip pseudo out of the scroll
box); the marks' instance joins that owed act, and it does
not block. Two P2s stand for the build, not for another
mockup round: state is carried by dot color alone, and the
hues do double duty across the two channels (warn is both
Shipment and Assembling, violet both Work package and
Frozen, accent both Inventory and Open), so the state
channel wants a second dimension at build; and the table's
Sheets column stands at the display frame's right edge,
scroll-reached at tablet, the adopted form's known price
from 22.1. At the 340 minimum two long sheet names
ellipsize in their cell rather than wrap or paint over the
count columns; the name stands whole in the display title
and the Panel when the sheet is selected.

**The slate as it stands after round 3: A at 88 with the
legend, icon, and alignment cures landed on its face; the
pick itself is unchanged and still the owner's.**

## 23. The viewer portion

Commissioned under the owner input addenda (frontend track,
Focus viewer): the viewer portion's mockup round, run in the
standing apparatus (parallel candidates, clean-context
harsh_ui_critic Challenge rounds, DOM measurement, cures
iterated on convictions). Three critic rounds, Level 1,
evidence B/C (captures inspected in the runs, DOM measures
taken on this VM's headless Chromium 1248; behaviour deferred
programme-wide and ungraded). Per the owner's ruling the
round carries no pick from him: the graded best candidate per
axis stands as the recommendation. Mockups in this folder:
viewer-a.html, viewer-b.html, viewer-c.html,
viewer-states.html, viewer-m31.html, viewer-fallback.html,
viewer-picking.html. Captures and measures stand in the
lane workspace (viewer-competition-lane).

Working content: the common pack's cured M1152 depictions
(the canonical mockup's iso symbol; the elevation rendition's
titled groups, packs/common/assets/svg/elev) and the M31's
spec groups (packs/eaf). Borrowed mechanisms, stated as
mechanisms: from Complete Anatomy, layered systems over one
body and a selection showcased by isolating it in place; from
Visible Body's atlas, system layer toggles with
search-to-structure highlighting; from Car Mechanic
Simulator's inspection mode, part-level highlight with the
parts list and the depiction selecting each other; from Eos,
linked panels under one standing selection; from VS Code,
the frame and its standing regions.

### 23.1 Arrangement (A 68, B 52, C 58)

- A, the ratified default (68): dashboard summary in the
  Primary Side Bar, Focus frame over a Locator frame in the
  editor, Context viewer in the Secondary Side Bar, details
  in the Panel strip. The only candidate whose Panel strip
  carries the selection's full datasheet, and the only one
  whose editor frames hold the declared 340 minimum at both
  widths (816 desktop, 444 tablet). Falls: the Context frame
  stands at the Secondary Bar's 300 against the 340 frame
  minimum, a tension inside the ratified form itself (the
  bar's standing width against the frame minimum), recorded
  for the build, not cured by fiat; at tablet the Secondary
  Bar retires under the canonical responsive rule, so A's
  context viewer does not stand at tablet; the locator's
  selected row (Lug bolts) stands below the tree's fold at
  both widths (cure at build: the tree scrolls its selection
  into view on selection change; the obligation stands
  priced against the locator, not applied here).
- B, the composed window (52): viewer large, details and
  locator at the right inside the editor, stats along the
  editor bottom. The best desktop composition on the round.
  Falls: at tablet the first-read face squished the stage
  to 144 with no declared minimum (P1); cured in the round
  by the stacking rule (the right column stacks below the
  stage at tablet widths) and re-measured at 444. Its
  selection ring is placed against the frame, not the
  model's geometry, and detaches from the wheel at tall
  aspects (P2): the build cure is a highlight computed from
  the picked group's bounds, never a placed overlay. Its
  Panel strip carries no datasheet (the datasheet stands in
  the in-editor details card instead).
- C, outliner-first (58): the locator with its layer
  control in the Primary Side Bar, the stage in the editor,
  details in the Secondary Bar. The cleanest stage and
  locator of the three, and its stage holds width at
  tablet. Falls: its first-read layer chips stood in the
  pill-button form the client record bars (cured in the
  round: the kit select form); its layer state contradicted
  its selection (a Cooling layer standing over a Mobility
  selection; cured in the round: the layer follows the
  selection's system, Mobility, with the dimming following
  it); its details column retires at tablet with the
  Secondary Bar; its Panel strip carries no datasheet.

Best on the axis: A. The recommendation carries A forward
as the default view's viewer arrangement, with B's composed
window standing as the priced alternative arrangement a
saved view may carry (its two falls are a stacking rule,
landed, and a build-form highlight, priced), and C's
outliner-first form standing as the locator's priced
placement variant.

### 23.2 Drill-down, gray forms, hover (states 44 at first read)

The states file carries the sequence on the M1152: full
shell; the front-left wheel committed under opacity fade;
the same under desaturation; hover preview of the rim over
the committed wheel; part depth at the lug bolts.

- First read fell on its two headline mechanisms (44): the
  two gray frames rendered one identical treatment (a
  class-form defect in the candidate, both frames unstyled
  by their gray classes), and at part depth nothing was
  grayed and the bolts carried no mark. Cured in the round
  and re-captured: the fade now renders at opacity 0.16
  (the rest pale, present, the kept wheel opaque and
  ringed, the rear wheel grayed with the rest), the
  desaturation renders neutral gray at 0.55 by filter, the
  two forms visibly distinct on the face; at part depth
  the tire and rim stand faded and the bolts carry the
  accent ring; the hover preview's ring is dashed against
  the committed selection's solid ring, the previewed rim
  named in the locator's preview row and in no committed
  surface.
- Gray-form verdict: opacity fade is the standing form.
  The first-read critic named it the only honest form of
  the two as rendered; the cured desaturation now renders
  truly and stands as the priced alternative under the
  viewer's visibility preferences (a toggle-class item,
  default off, per the addendum's toggle discipline).
- Hover verdict: hover previews, click commits stands.
  The preview dress is the dashed ring in the depiction and
  the bordered row in the locator, a channel separate from
  the selection's solid ring and filled row; the round's
  first-read collision of the two channels (C's preview
  washed by system dimming) is cured by holding selection
  and preview rows out of the layer dimming, in C and as a
  standing rule for the build.

### 23.3 The locator, the system axis, layers, the fallback

- The locator stands (claims on fit and structure stand in
  both critic rounds): rows never clip or wrap at either
  width in any candidate (0 clipped of 23, 29, 19, and 34
  rows measured), depth reads structurally (indent steps
  8, 22, 38, 54 measured identical across candidates),
  part level stands in the tree (Lug bolts at depth 3).
  Its falls are the selection-visibility and preview legs
  recorded at 23.1 and 23.2, with their cures named.
- The system axis stands: on the M31, calling up Cooling
  from the fan highlights the same set in depiction and
  locator (system row plus Fan, Torque converter, Hose
  harness, Radiator; measured set equality in both layer
  frames), the grayed rest present at 0.16 in the
  depiction. Recorded defects: the locator's rest is not
  grayed (highlight only), and depiction members are
  unnamed shapes (correspondence by position, auditable
  only through the locator). Both stand as build
  obligations against the system leg, not as reversals.
- Layers home: the filter facet wins (76) over the viewer
  control (54). The facet's state stands permanently (the
  system rows with their counts, Shown 4 of 16 standing),
  where the control's state vanishes when its menu closes
  and its open menu occludes the stage at tablet. The
  facet's costs stand priced on its face: a standing
  column (the depiction narrows by about a fifth at
  desktop) and dead column space below its rows. First
  read carried the facet in the barred pill-button form;
  cured in the round to checkbox rows in the facet and
  the kit select in C's locator head. The layers home is
  the facet, standing in the display's filter surface
  beside the other facets, not in the viewer's control
  set; the viewer keeps mode, framing, visibility, and
  zoom.
- The fallback stands: a node with no dedicated depiction
  (Fording kit) renders its connected media as the view
  (photo, manual page, blueprint, parts cards with real
  names and quantities), no fake stage, the Panel strip
  recording Depiction None. Recorded defect: the cards
  carry glyphs, not the media themselves (a photo card
  showing no photo); at build the cards carry the media's
  own thumbnails, the glyph form standing only where a
  medium has no thumbnail form. The dedicated frame
  (wheel diagram) and the fallback frame read as one
  surface family.

### 23.4 Picking: the census, the model, the face

The owner's question: on the full shell, can you really
click a screw, and what exactly is clickable per surface
and per level. The census, measured on the standing
assets:

- The HMMWV family meshes separate to component level:
  M1152 OBJ carries 18 groups (M998 15, M1151 and M1165
  19), among them ENG-BATTERIES as one leaf group and
  WHEELS as one group for every wheel and the spare. No
  tire, rim, or bolt group exists in any family mesh.
  The family's SVG renditions separate fully: 19 to 20
  titled shapes per view (elevation, front, plan), the
  same component granularity; the two elevation wheels
  are separate circles sharing the one WHEELS title.
- The M31 OBJ carries 34 component groups (among them
  POWERPACK-FAN and COOL-TORQUE). Its spec bans fasteners
  at LOD 0 to 3 by policy.
- The generic vehicles separate in the mesh only to
  assembly level (bus 16 groups, sedan 15, van 15, hatch
  14, pickup 16, at forms like wheels_tires and
  window_bays spanning instances), and their renditions
  do not separate at all: 7 to 14 shapes per elevation
  carrying one distinct title, the vehicle's own name.
- Fasteners stand authored almost nowhere in the estate
  (three groups estate-wide carry fastener names, none
  in the HMMWV family or the M31).

The click-semantics research leg (CAD drill-down
selection in 3DEXPERIENCE and NX, where a first click
takes the standing level's unit and repeat clicks walk
the hierarchy; Prevu3D's hover-highlight with click
select and double-click camera; Complete Anatomy's tap
taking the smallest authored structure, its name standing
in the caption, its path in the breadcrumb) decides the
model:

- P1, frame-level unit. A click takes the authored unit
  at the standing drill level under the cursor. At shell
  framing the pickable set is the authored component
  groups; a screw is not pickable in the depiction,
  because the assets do not author it there.
- P2, hover announces. Hover highlights exactly the unit
  the click would take and the readout names it; hover
  target and click target are one unit, always.
- P3, repeat click deepens. A further click on the same
  point inside the selected unit drills one level and
  the frame follows; the breadcrumb and the tree step
  back up.
- P4, instances. Where the asset authors instances as
  one group (WHEELS), the depiction click takes the
  group; an instance is distinguished by its position in
  the rendition and named individually in the tree,
  every rendered instance carrying a tree name. Tire,
  rim, and bolts are pickable only on the level-two
  surface that authors them (the wheel diagram).
- P5, threshold. A unit is directly pickable only where
  the geometry the pointer lands on renders at 24 CSS px
  or more in its smaller dimension at the standing
  framing: for a grouped unit, its instances at that
  framing (the lug bolts measure 17.5 px on the
  first-read face and fall; at the wheel level's standing
  framing they measure about 27 px and stand).
- P6, tree reach and the sanctioned path. The tree
  reaches every level the depiction cannot pick; a
  tree-only row at the standing level is marked (muted,
  eye-off glyph), present and selectable. A sub-threshold
  authored leaf is reached by tree selection, and
  zoom-to-selection then brings it to a framing where it
  is pickable: the path is tree, zoom, pick.
- P7, occlusion. Hover draws the hovered unit's outline
  over its occluders, whole; the pick takes the topmost
  unit whose visible fragment stands under the cursor,
  and the readout names what the pick took.

His two cases under the model: the battery is a leaf
group (ENG-BATTERIES), visible in the elevation, it is
hovered and clicked as the battery itself at shell
framing; inside the 3D shell it is occluded, and the
tree reaches it. The wheel at shell framing takes the
WHEELS group; the instance is taken by position and
named in the tree; tire, rim, and bolts are taken on
the wheel's own level-two surface, where they are the
authored pickable set.

The face (viewer-picking.html) at first read scored 53
and fell on measurement: bolts at 17.5 px stroked as
pickable in ink, eight depiction units with no tree
rows, sub-threshold shell units (alternator belt 10.8,
grille 12.2, coolant tank 16.6) stroked pickable, the
hover dress indistinguishable from the pickable dress,
an unnamed hub inside the bolts group. Cured in the
round and re-captured: three-state dress (pickable in
border-strong, hover dashed accent drawn over
occluders, selection solid accent), the shell pick set
cut to the units at threshold at that framing with the
sub-threshold three marked tree-only, the tree completed
to every depiction unit with both wheel instances named,
the wheel level reframed so the bolts stand at about
27 px and marked pickable, the hub named in the tree,
breadcrumbs standing in both frames. The eye-off mark's
ambiguity (tree-only against hidden and disabled) stands
recorded as a priced defect against the mark's form, its
cure a build-stage pick between the glyph and a
per-level pick readout in the locator head. The cured
face was not re-graded by a clean-context round inside
the bound; its grade stands at the first-read 53 with
the cures and their re-measures on the record.

### 23.5 Declaration: compiled, with exception tags

The owner's second question: whether the viewer's
assembly structure needs manual declaration per part.
Measured derivability from the standing sources:

- The level-one tree (vehicle to its groups) is fully
  derivable: OBJ groups and the spec's
  required_subassemblies name the same set (18 of 18 on
  the M1152), and the spec carries side, station, and
  height band per group.
- Nesting is not carried: parent_mount reads root for
  every sampled subassembly. Name structure recovers
  part of it (the six ENG- groups under Engine); the
  M31's flat functional names recover none.
- Instances are derivable: rendition geometry and mesh
  positions separate the wheels the one group spans,
  and the register carries their count.
- System membership is not carried as data. Name tokens
  hint it (10 of the M31's 34 groups carry a system
  token; the ENG- prefix carries the engine system for
  six HMMWV groups), but membership the geometry and
  the names do not show (the powerpack fan's belonging
  to Cooling; the hose harness spanning systems) stands
  nowhere in the sources.
- Level-two relations are carried: media mappings stand
  in every pack, and dedicated depictions stand where
  authored (the HMMWV ortho sets).

The decided form: the pack compiler emits the viewer
hierarchy, the per-level pick sets, and the layer
memberships from the pack sources at build time; the
declaration cost is paid once by the compiler. What
inference gets wrong or cannot see is corrected by a
sparse exception tag carried as pack data per node (a
node reassigned to another assembly, a system membership
geometry does not show, a node marked main for its
level): tags are the exception mechanism, never the
enumeration mechanism. Priced against the owner's
arithmetic: full manual enumeration at the standing
packs' real counts (a complex vehicle at the order of a
thousand parts, at minutes per declaration) prices at
tens of hours per vehicle, recurring at every revision;
full inference with no correction path fails silently
on exactly the memberships that matter (the fan's
system) and offers no cure but re-authoring; inference
plus exception tags prices as the compiler leg inside
the viewer build (6 to 10 h, once) plus a tag set
measured in tens of nodes per vehicle, not thousands.

### 23.6 The click-first authoring standard, priced

The owner's authoring consequence, ruled by him: if the
models have to be redesigned and separated to the
standard, that work stands; the better model wins over
the schedule; the re-authoring stands as its own plan
candidate, not as a blocker on the viewer portion.

The standard: every surface in a level-one depiction is
owned by exactly one component node; no surface spans
two components; no component stands without its
surfaces; in both forms (mesh groups in the object
model, shape groups in the SVG rendition), so picking,
hover, gray-out, and the compiled tree all read the
same separation. Level discipline: level one is the
separated whole-vehicle model and nothing else; a
node's level-two depiction is its own model or diagram
where one exists, its media set where none does (the
fallback chain, 23.3). The compiled tree's levels and
the models' levels are the same levels.

The gap, measured per vehicle and surface:

- HMMWV family (M998, M1151, M1152, M1165): the
  Gemini-authored form measures at the standard for its
  component surfaces in both forms (mesh groups and
  titled rendition shapes at component granularity,
  the family's shared component set). Two gaps: WHEELS
  stands as one group over five instances in every
  mesh, and the fastener exclusion stands by the
  family's authored policy (level-two surfaces carry
  fasteners; level one does not, and the standard
  records the exclusion as the family's standing form,
  not a defect). Re-separation price: the WHEELS split
  into per-instance groups across the four meshes, one
  family act: 4 to 6 h.
- M31: 34 groups at component granularity in the mesh;
  no rendition stands (its level one is the object
  model only). At the standard for the mesh form.
  Price: instance and system tags only, inside 23.5's
  tag set; a rendition, if one is ever commissioned,
  is a separate act.
- Generic vehicles (seven in common): the mesh
  separates to assembly level with spanning groups
  (wheels_tires over every instance, window_bays over
  every bay), and the renditions do not separate (one
  title per vehicle). Re-separation price, per vehicle:
  split the spanning mesh groups and author the
  rendition shape groups at component level across
  three views: 3 to 5 h per vehicle, 21 to 35 h for
  the seven.
- The EAF and Motor T remainder beyond the M31 and the
  HMMWV family was not censused in this round; the
  census extension prices at 2 to 3 h and the
  re-separation price follows its measure.

Scope ruling (owner, 2027-01-01): the generic vehicles
are map assets, scenery for maps, not inventoried gear,
and stand exempt from the click-first standard. Their
failure against the standard, measured above, stands as
a measurement of a class the standard does not bind;
their assembly-level separation is their standing form,
not a defect. The standard binds inventoried gear only:
the HMMWV family, the M31, and whatever the EAF and
Motor T census finds standing as inventoried equipment.
The priced gap restates: the WHEELS split (4 to 6 h)
plus the census extension (2 to 3 h) and whatever
re-separation that census prices against inventoried
gear. The generic vehicles' 21 to 35 h comes out.

### 23.7 Coverage and what stands

Coverage: 21 capture nodes (7 candidates by desktop,
tablet, tall) and the measure set over every candidate
at both widths: arrangement nodes visited in full by
the first critic round; locator, M31, and fallback
nodes in full by the second; picking nodes in full by
the third. Ungraded at the bound: the cured picking
face (first-read 53, cures on the record at 23.4, no
clean-context re-grade ran); the cured states file's
gray forms (cures verified by capture inspection and
DOM class measures in this lane, no re-grade); B's
cured tablet form (re-measured at 444, no re-grade).
Census gaps recorded by the rounds: no leg prices an
acts row's scroll overflow latent inside its frame
(the class convicted systemically here from geometry);
no leg graded the dimmed locator rows' contrast
numerically; the painted scrollbar inside the locator
trees stands seen and unmeasured.

What stands as the recommendation, per axis:
arrangement A (68) with B's composed window as the
priced saved-view alternative; opacity fade as the
gray form, desaturation as its priced toggle; hover
previews and click commits on separate dress channels;
the locator as the component tree, its selection
scrolled into view at build; system layers homed in
the filter facet, not the viewer's control set; the
fallback as the media assembly; the picking model
P1 to P7 with its compiled pick sets; declaration by
compiler with exception tags; and the click-first
re-separation standing as its own plan candidate at
the prices at 23.6, under the owner's ruling that the
better model wins over the schedule.

### 23.8 The re-grade round: the three cured faces,
graded clean

Three clean-context Challenge rounds re-graded the
faces 23.7 left ungraded, against the claims at 23.2
and 23.4 and B's tablet claims at 23.1, on fresh
captures and DOM measures at desktop 1440 by 900 and
tablet 768 by 1024 (machine: this VM's headless
Chromium, the slate's scoped local exception). The
graders held none of the producing lane's reasoning.
Grades: the states face's gray forms 70; B's cured
tablet form 46, and B's slate grade revised 52 to 58;
the picking face 54. Every conviction the round
sustained is cured in the round, on the faces
themselves, and re-captured and re-measured; the
cured claims stand on those re-measures. This section
discharges 23.7's ungraded list.

The picking face (54; six claims stand, six fall)

Standing: P1, P2, P3, P4, C3, C5.

Fallen, and their cures:

- C2 and P5: the pickable dress was compiled at
desktop framing and worn at both widths, while the
threshold reads on rendered size at the standing
framing. At desktop the coolant tank rendered 30.1
and wore tree-only dress; at tablet the intake
rendered 19.9 and wore pickable dress, and the
batteries 20.6 wore hover dress. The model now
compiles the pick set per width class: P5's standing
framing names the width the shell stands at, and the
face carries both widths' sets. The width-sensitive
units (intake, coolant tank, grille) change dress at
the tablet breakpoint. Measured on the cured face:
desktop pickable 15 of 16 (grille 24.5; the
alternator belt alone tree only at 21.7); tablet
pickable 11 of 16 (intake 19.9, alternator belt 8.6,
batteries 20.6, coolant tank 13.3, grille 9.7). The
batteries' tablet selection stands, reached by the
tree; the threshold governs picking, never selection.
Margins are thin (cooling 25.6 at tablet over the 24
line; alternator belt 21.7 under it at desktop) and
stand as measured.
- C1: solid accent carried two meanings at wheel
level (selection on the tire, an unlegended thin
accent on the bolts), and the shell frame showed no
selection exemplar, the batteries wearing hover dress
while standing selected in the tree. The exemplars
are separated: at shell level the hood carries the
hover (dashed accent, one closed outline), the
batteries carry the selection (solid accent), and
the readout names the hood. Dress precedence stands
recorded: selection over hover over pickable, one
dress per unit. P7's shell instance stands on the
hood; hulling a multi-part unit's outline is named a
build obligation.
- C4: the wheel level's pickable set is restated as
tire, rim, lug bolts, and hub (the hub wore pickable
dress and stood in the tree but outside the claimed
set). The tire leaves selection dress for pickable
dress; the lug bolts are the wheel frame's committed
selection (tree row selected, crumbs stepped to Lug
bolts) and wear solid accent at the selection
weight; the bolts measure 26.8.
- P6: the eye-off mark falls. Eye-off reads hidden
in the kit's convention and muted reads disabled;
its only disambiguation was a hover tooltip, absent
on touch and in every capture. The mark is replaced
by the record's named alternative: a per-level pick
readout in the locator head, the level's pickable
count and its tree-only units by name, stated per
width. Rows stand unmarked and unmuted, present and
selectable; the wheel frame's selected lug bolts
row is itself tree only at shell level, the
sanctioned tree path shown on the face. Six rows
carried the mark (the three wheel children among
them); all six stand unmarked. The front-right
wheel's children now stand in the shell tree as the
front-left's do. The depiction's non-pickable dress
is restated to a visible recessive stroke
(rgb(70,83,106)); the first-read dark dress
(rgb(31,41,32) at 1px) read as absence of outline.
- Census items recorded, not cured in the face: the
shared bottom panel reflects the shell frame's
selection only and reads stale beside the wheel
frame; the shell frame carries a Plan tab with no
wheel-frame counterpart. Both are study-face
artifacts of the two stacked states.

The face's grade stands at 54, graded on the
pre-cure face; its claims as cured stand on the
re-measures above.

The states face: the gray forms (70)

G1, G3, G4, G5 stand. G3 stands on source ground:
the tire and rim groups carry the dim class at group
level under the frame's fade class; the round's
first evidence node sampled child opacity and missed
the ancestor group, and stands corrected here. The
part-depth frame's dress is verified on the round's
full-height capture (1440 by 4200): tire and rim
faded as a group, the bolts' accent ring standing,
no tree row dimmed.

G2 falls on its figure. The desaturated form renders
at opacity 0.5 with grayscale(1), filter plus
opacity, not "neutral gray at 0.55 by filter". The
figure at 23.2 is corrected by this amendment: 0.5,
filter plus opacity. The cure is the record
correction; no face change stands behind it. The
two forms' distinctness stands on the captures, and
the desaturated form remains the priced toggle. The
fade form's recorded weakness stands with G1: at
0.16 the rest is present as a whole, its units not
separately legible.

One evidence gap the round named: the tall capture
supplied to it ended inside the hover frame and
never showed the part-depth frame; the full-height
capture above closes it in the lane's evidence.

Viewer B: the cured tablet form (46; B revised to 58)

T1 stands as a mechanism: the column stacks. T2
falls: the 444 figure named the frame and the editor
row, not the stage (442), and the first cure traded
the horizontal squish for a vertical one (stage 442
by 251, frame 292, both under the 340 per-axis
minimum for the class; the stage frame's inline
min-width: 0 waived the width floor on the element
the claim cites). T3 falls: the side column's 300px
cap cut the locator above its selected row, the
selection standing only behind an unannounced
internal scroll; the "0 clipped" measure read
horizontal clipping per row, not visibility. T4
stands fallen as recorded at 23.1: the selection
ring was frame-placed, and the Panel strip carries
no datasheet in B.

Cured in the round: the stage frame's grow is a
class the tablet query releases, not an inline
style; at tablet the editor row sizes to its content
inside the frames column's standing scroll, the
stage stands at 442 by 340 and its frame at 444 by
381 (at or over the minimum on both axes), the
column cap is removed, and the locator's selected
row stands in the flow below the details card. The
selection ring and its clip are recomputed from the
picked group's measured bounds (the wheel group's
cluster in the symbol, carried to the stage as the
ellipse at 341, 267, radii 32 by 36, replacing the
placed circle at 333, 253, 31); the ring bounds the
wheel in the captures at desktop and at tall aspect.
The datasheet's home stands as B's form (the
in-editor details card), priced in the grade.

Census item recorded against B: on the tablet face
the selection's name stands four times (details
card, locator, panel strip, status breadcrumb) and
On hand twice, unpriced repeated text, carried as a
build-stage note rather than cured in the face.

B's slate grade is revised from 52 to 58 on the
cured form's re-measures: the width squish that
priced the 52 is gone, the vertical minimum and the
locator's visibility are cured, and the ring is
bounds-computed; the datasheet's home and the
repetition stand against it.

What stands, updated

Arrangement A (68) stands as the ratified default;
B stands at 58 as the priced saved-view alternative.
The gray forms stand as graded: opacity fade the
standing form, desaturation the priced toggle at 0.5
by filter plus opacity. The picking model P1 to P7
stands with per-width compiled pick sets, dress
precedence (selection over hover over pickable), the
locator-head pick readout in place of the eye-off
mark, and the wheel-level set of four (tire, rim,
lug bolts, hub).

## 24. The hybrid round: B's arrangement, C's wheel treatment, the media surface, the multi-level mini viewer

### 24.1 Commission and grounds

Owner ruling on the section 23 collage, 2027-01-01
17:50 EST, with two refinements the same hour. B looks
better. A's falls are the grounds: the Humvee in A's
side Context viewer is too tiny (section 23.1: the
Context stage at 300 wide against the viewer's 340
frame minimum, section 23.8) while the side arrangement
takes a lot of space. B takes the thing C has for the
wheel. Choosing one form does not bar a mini viewer,
on the game minimap's form: zoomed in from the shell,
a mini viewer shows where the zoomed part sits in the
whole, the big wheel up front in the main view and its
location visible in the mini, with a swap-views act
between them. Refinement one (17:51): the standing
home for the selected node's connected media is
settled inside B's side column, as additional assets
on the side. Refinement two (17:51): the mini viewer
is refined into a multi-level sub-round, because
drill-down is layered (shell, assembly, component) and
context exists at several levels at once. Delivery
(17:52): parallel passes, clean-context grading, no
leakage credit between passes; the best final version
plus a big screenshot.

The candidate built is viewer-hybrid.html: B's
composed window (viewer large, details and locator
right, stats bottom) in B's cured form of section
23.8 (stage minimum 340 in force, side column at
natural height under the scroll discipline), carrying
four states on one face: S1 shell level, the wheel
committed at shell framing; S2 the wheel at level
two under C's treatment, with the shell mini standing;
S3 a depiction-less node (Fording kit) under the
fallback standing; S4 a three-level drill (Fan) under
the sub-round's winning mini form.

### 24.2 What was taken from C for the wheel

Taken, named, with the measures that show identity
and not resemblance:

- The level-two surface itself: C's parts diagram,
  viewBox 0 0 240 240, three groups (tire, rim, bolts)
  where the tire and the bolts wear the fade dim at
  opacity 0.16 and the rim stands undimmed, carrying
  an accent stroke and a dashed preview ring at r70,
  dasharray 6 4; bolts 8 at r7 on a radius of 34, hub
  r14 under the dim.
- The locator, transplanted whole: 19 rows, the
  wheel's children standing under the selection (Tire
  dimmed 0.42, Rim as the preview row held out of the
  dimming at opacity 1, Lug bolts dimmed 0.42),
  non-path rows dimmed 0.42, selection Wheel, front
  left.
- C's frame tab order for the drilled state (Plan
  active over 3D).

Not taken: C's layer select (the layers' home is the
filter facet, section 23.3) and C's Primary Side Bar
locator placement (the hybrid's locator stands in B's
side column).

A clean-context Challenge pass verified the take
element by element against viewer-c.html: viewBox,
group opacities, ring radius and dash, and the locator
row for row measure identical. Two carriage
divergences stand as P3s: the preview row sits at the
locator region's fold in the hybrid's column (the
tree-scrolls-selection-into-view obligation of section
23.8 carries it at build), and C's Panel named the
preview where the hybrid's Panel carries the Depiction
field instead.

### 24.3 The media surface and the two standings

The rule: one media set, two standings by depiction
presence. For a node WITH a depiction, the set stands
in B's side column as a media surface of additional
assets, bound to the standing selection: the node's
SVG diagram ahead of its photograph (the diagram is
the authored rendition; the rendition order in the
pack record governs where it speaks), then the manual
page, then the PDF manual. The depiction standing in
the stage does not re-stand as a media row: the
surface carries the set minus the standing depiction
(S1, stage at shell, carries the wheel diagram row,
four rows; S2 and S4, stage at the node's own diagram,
carry three). For a node with NO depiction, no side
surface stands: the fallback face's form stands, the
media assembly is the view in the stage, and the
Panel records Depiction: None (S3; its Panel also
carries the media count, the fallback's own standing
form, byte-identical to viewer-fallback.html).

The manual page is a readable surface, not a card:
its row carries a page thumbnail and page movement in
the column (previous, page number, next) and an
expand act, Open in stage, which is the swap-form the
mini viewer work prices; the PDF manual carries the
same expand act. Legibility stands on the expand act,
not on the column's width. Media items carry their
real names and kinds (the fallback's discipline); no
explanatory prose stands anywhere in the surface.

The Panel's media relation: the Panel keeps the
datasheet and the Depiction field, and no media
section. The booking-2 passage that placed the media
set's home in the Panel is restated by this round
(section 24.8).

Carriage: the side column is a flex stack (datasheet
card, locator head, the locator tree as the column's
internal scrolling region, the media surface
flex-none at the column's foot), so the media surface
stands on the first-read face in every state that
carries one, verified by measure at 1440 by 900 (the
surface's box inside the column's box, unscrolled).
The price is the tree region's height (about 200
against B's 450): the column's scroll discipline and
the selection-into-view obligation carry the rest.

### 24.4 Mini viewer research leg

Mechanisms, one line each, from shipped tools:

- Old School RuneScape: a small overview inset stands
  beside the main view carrying a target rectangle for
  the main viewport; clicking the inset moves the
  view.
- Guild Wars 2 and World of Warcraft minimaps: marks
  stay size-constant at every zoom level, and the
  marker glyph carries the level difference, not size.
- Essential Anatomy and Complete Anatomy: a breadcrumb
  trail stands over the depiction, and tapping a
  parent in the trail selects that parent in place.
- Web Image Monitor (medical imaging): one standing
  miniature of the whole series carries the current
  slice's marker; a single miniature, never a stack.
- Slice WIM: the miniature carries a position line for
  the working slice, the same single-miniature form at
  slice depth.
- 3DEXPERIENCE assembly navigation: pictorial
  breadcrumbs stand in the graphics area's lower-left,
  one per ancestor, each a small depiction of its own
  level.
- Siemens NX: the displayed part and the work part are
  distinct standings; context is the displayed part,
  work happens in the work part, and the two exchange
  by act.
- Leaflet and map insets generally: the overview map
  is a separate, simpler rendering at its own scale,
  never a recursive copy of the main map.

Candidate (d), nested insets (a mini inside the
mini), is named and dropped. The ground first stated
for the drop, want of shipped precedent, does not
stand alone: the corpus records the minimap itself as
divergent across tool families, so precedent-absence
applied consistently would convict every candidate.
The drop stands on the measured ground: nesting
compounds the mini scale factor (0.62 to 0.76 per
level, measured in the sub-round), so a second inset
level renders the fan mark at about 40 px and a third
at 25 to 30 px with its stroke falling toward 1.9 px,
spending exactly the mark-legibility axis the
sub-round was scoped to protect. The census gap is
recorded with it: no corpus entry prices recursive
picture-in-picture as such.

### 24.5 The single-mini form, as commissioned

The mini viewer is a depiction surface standing in
the main stage's bottom-left corner (8 px in from the
stage's left and bottom edges), showing the parent
level at its own framing with the drill target marked
from the target's bounds in the depiction's own
coordinate space. It stands when the main view is
drilled below the level it shows; at shell level no
mini stands, under the viewer's visibility control
family (the mini's standing follows the Context
standing of that family). One swap act stands on each
mini: it exchanges the main and mini contents, main
taking the mini's framing, the mini taking the
drilled view, and back; selection and drill state
survive the swap unchanged. The mini carries no
second control set: mode, framing, visibility and
zoom acts apply to the main view; the mini carries of
its own only the swap act and its level name. Its
size is a priced keep: 208 wide for a landscape
depiction, 184 for a square one, marks size-constant
in the minimap form.

The hybrid's S2 carries this form at one level deep:
the Shell mini, the wheel marked by an ellipse at the
front-left wheel's bounds (section 24.6 for the
coordinate-space cure those bounds needed).

### 24.6 The multi-level sub-round

Candidates built as faces on the same drill sequence
(shell, Powerpack assembly, Fan), viewer-mini-a/b/c
.html: (a) cascade, one mini showing the immediate
parent, swap cascading level by level; (b) ancestor
strip, one mini per ancestor standing at once along
the stage's bottom, shell first; (c) breadcrumb
switch, one mini with a segmented control (Shell,
Powerpack) over which ancestor it shows.

First grading (clean-context Challenge, axes M1
simultaneous two-level context, M2 mark legibility,
M3 act cost per level change, M4 standings at shell
level and one deep, M5 footprint against the stage):
A 55, B 58, C 61, C the winner. Headline finding: no
candidate as first built satisfied M1; the standing
face showed at most one spatial relation in A and C,
and B, the only simultaneous form, carried a P1: its
Shell mini's Powerpack rectangle was misregistered
against the vehicle, the majority of the box enclosing
empty space.

The P1's class is the frame-placed mark under a
symbol remap, the defect family of sections 23.1 and
23.8 in a new form: the mark was drawn in the outer
cropped viewBox's coordinates over a use of the iso
symbol whose own viewBox (0 0 720 480) remaps the
vehicle into that viewport, so mark and depiction
passed through different transforms. The same class
was then found in the hybrid's own S2 wheel ellipse:
the value carried into the build (centre 341, 267,
radii 32 by 36) stands in viewer-b.html's stage space
(viewBox 40 90 640 340 over a dimensionless use), not
in the symbol's space; in symbol space the same
wheel's bounds are centre 384, 377, radii 36 by 51,
by the measured transform (720/640, 480/340),
capture-verified against the symbol at native size.

Cure, at the owning level: every shell depiction
instantiates the symbol with explicit width 720
height 480, so the symbol's own space is the rendered
space, and every mark is computed from its target
group's bounds in that space (the hood rectangle is
the HOOD group's measured bounds, 318.7, 210.7,
282.3, 159.4, to the tenth of a unit). Re-grade
(clean-context Challenge, B and C; A not re-opened):
both registration claims stand, the P1 is closed, and
the grades move to B 66, C 61. Winner: the ancestor
strip, by 5, winning simultaneity, mark legibility
(two marked levels against one), act cost, and the
containment reading, and losing the footprint axis
heavily.

The composed rule that stands: at shell level no mini
stands. One level deep, one mini stands (the shell,
the target marked). Two or more levels deep, the
ancestor strip stands: one mini per ancestor, ordered
outermost first along the stage's bottom, each
showing its own level at its own framing with the
descendant on the drill path marked from that
descendant's bounds, each carrying its own swap act
exchanging that ancestor's view with the main view.
The strip is the (b) form; the cascade's swap and the
breadcrumb's segment switch do not stand.

The winner's falls, standing: at tablet (stage 442 by
340) the strip measures 38.7 percent of the stage's
area and 77.4 percent of its width and occludes the
stage diagram's lower half, a P2 and the first cure
target a later round spends on; the nearer mini is
narrowed to 150 wide against the shell mini's 184, an
inverted emphasis, P3 (its mark stays legible at that
size); the strip's two swap buttons are identical in
glyph and label, disambiguated only by their heads,
P3. At desktop the strip prices at 13.7 percent of
the stage, a payable price for standing context.

Census gaps the sub-round recorded: no leg measures
mark registration where a symbol viewBox intervenes
(both P1s were caught by crop inspection, not by an
enumerated leg); no leg prices a depiction re-standing
as a media asset at thumbnail size (section 24.3's
exception rule answers it for this family); the fan
ring in the Powerpack mini was judged by eye, its
registration unmeasured, the class named unmeasured
mark registration beyond the cured pair.

### 24.7 The hybrid grading

Clean-context Challenge over the hybrid against A and
B on the arrangement axis, scoped to the wheel
treatment's fidelity to C, the media placement as its
own axis, and the mini viewer's single form. Claims:
H1 arrangement stands, grade 72 (A 68, B 58, C 58
standing): both of A's named falls are disposed of,
the primary stage measuring 804 by 528 in all three
depiction states with no Secondary Side Bar anywhere
on the face, and A's Panel-datasheet virtue surviving
in the side card's fuller datasheet. H2 wheel fidelity
stands (section 24.2). H4 the mini viewer's single
form stands. H3 media placement fell in part at first
read: the expand act stood on the PDF row only; S1's
Panel omitted the Depiction field; the media surface
stood below the side column's fold; S2's first media
row re-stood the stage depiction at thumbnail size;
S1's locator tree stood headless. The cure pass
answered all five in the build (sections 24.2 and
24.3 carry the cured forms), and a clean-context
cure-verification pass confirmed all six cure claims
standing (the five, with the no-duplication claim
counted across S2 and S4), the stood claims
unregressed, and no new defect introduced. The S2
wheel mark's registration defect (section 24.6) was
found and cured after that verification; its cure
stands verified in the sub-round's re-grade (R2).

Behaviour beyond static proof (the swap acts'
dynamics, the expand act's stage exchange, page
movement) is ungraded under the standing behaviour
deferral and is named as such.

Falls standing against the hybrid at the round's
close: the strip's tablet footprint P2 and duplicate
swap buttons P3 (inherited from the winning form,
section 24.6); the preview row's fold position P3
(section 24.2); S3's stage cards carry glyphs, not
the media themselves, the fallback's recorded defect
at section 23.3, inherited uncured; S3's side column
leaves about 125 px of dead space at its foot, the
only column with no media surface to take the
remainder, observed in cure verification, cosmetic.

### 24.8 Decision and restatement

The hybrid grades 72, at or above B (58) and above A
(68): the default arrangement's candidate changes to
the hybrid, on the owner's stated grounds (section
24.1). A stands as the prior ratified form in this
record; its falls are named at section 23.1 and in
section 24.1. The viewer portion of spec/frontend.md
is restated accordingly: the default arrangement, the
wheel treatment as the level-two dress discipline,
the media set's home (restating the booking-2 passage
that placed it in the Panel), and the mini viewer rule
of section 24.6. Faces: viewer-hybrid.html (the
winner, S4 carrying the strip), viewer-mini-a.html,
viewer-mini-b.html, viewer-mini-c.html (the sub-round
candidates, of record).

## 25. The control census

### 25.1 Commission and method

Owner direction, 2027-01-01 18:44 EST, generalizing
his viewer question of the same hour (is the Plan
versus 3D mode switch in the header even needed?):
the same with switches and other in the other
markups. Every switch, toggle, segmented control,
and dropdown on the standing faces must justify its
standing: what choice it carries, whether that
choice exists on the face's standing data, whether
standing state already implies the choice, and what
its standing costs. Verdicts under four forms:
stands, demoted, conditional, cut.

Faces censused: the canonical
mockup-hybrid-final.html, sheet-a.html as cured at
22.6, tiles-gallery.html, and the round-2 faces
(ctrl-filter, ctrl-hoist-bottom, ctrl-hoist-title,
ctrl-switch, newwin-a, newwin-b, newwin-c) where
they still stand as record. The viewer faces are
censused read-only: a refinement round owns them
this hour, and their findings stand at 25.5 as that
lane's hand-off. The viewer set is the eleven
standing faces: viewer-a, viewer-b, viewer-c,
viewer-hybrid, viewer-mini-a, viewer-mini-b,
viewer-mini-c, viewer-fallback, viewer-m31,
viewer-picking, viewer-states. Costs are DOM measures on this
machine's headless Chromium at 1440 desktop and at
800, the tablet read. Acts (split, zoom, search,
export) are not controls and are not censused; the
System layers button is noted at 25.5 for
completeness as the act it is.

### 25.2 The census

| Control | Faces and instances | Choice it carries | Exists on the standing data | Implied by state | Standing cost | Verdict |
| --- | --- | --- | --- | --- | --- | --- |
| Sheet lens segmented (Status, Labels) | canonical 1, tiles 2, round-2 record faces 6 | What the sheet's tiles carry: the status word or the name | Always: every sheet population carries both | No | 100 by 30 in the display toolbar | Stands |
| Density, icon dropdown | canonical 1, ctrl-hoist-bottom 1, ctrl-hoist-title 1, ctrl-switch 1, newwin-b 2 | The display's density level (Compact, Standard, Detailed) | Always: every tabular display carries all three levels | No | 36 by 36 trigger in the search row; the menu stands only when open | Stands |
| Density, text segmented | tiles 3, ctrl-filter 1 | The same density choice in text segmented form | Always | No | 182 by 30 in the toolbar row | Cut as a form; cured on tiles (25.4), the record face unedited |
| Density, native select | sheet-a 1 | The sheet display's density level | Always | No | 83 by 28 in the filter overlay's foot | Stands |
| Facet selects (Location, System and Kit, Category, Status, Condition, Verification, Shortfall, Quantity, Membership, Service due) | sheet-a 10 | One filter dimension each, of the unified facet set | Always: every dimension stands on any standing population; the Membership facet's named-sheet options are data-driven and stand when sheets stand | No | 195 by 28 each, in the overlay's two-column grid; no chrome cost, the overlay is the standing form | Stand |
| Chart detail segmented (Summary, Detail) | tiles 6 | The chart tile's detail level | Always: every chart tile carries both standings | No | 111 to 112 by 30 in the tile head | Stands |
| Viewer Mode segmented (3D perspective, 2D plan) | canonical 2, tiles 2, round-2 record faces 11 | The depiction form of the standing node | Sometimes: at shell level the vehicle carries both forms (the mesh and the family's renditions); at the drilled level the node carries one form, its own diagram or model or media set (23.5, 23.6) | Yes, at the drilled level: the level carries its form with it | 72 by 28 per cluster unit | Conditional (25.3) |
| Viewer Framing segmented (Selection, All) | canonical 2, tiles 2, round-2 record faces 11 | Frame the selection or the whole depiction | Always, wherever a depiction stands | No: a selection's existence does not frame it | 72 by 28 per cluster unit | Stands |
| Viewer Visibility segmented (In context, Isolated, Hidden) | canonical 2, tiles 2, round-2 record faces 11 | The standing depiction's visibility state | Always, wherever a depiction stands | No: distinct from the transient hover preview (23.2) | 110 by 28 per cluster unit | Stands |
| ModelViewer segmented set (Mode 3D and 2D, Frame Selection and All, Show Context, Isolate, Hidden) | tiles 3 units | The same three viewer choices in the ModelViewer component's text form | As the viewer rows above | As the viewer rows above | 63, 98, and 165 wide, 38 high; the set 326 against the icon set's 254 at 28 | Choices stand under the viewer verdicts; the form is a kit-level finding, no mockup cure (25.4) |
| Display switcher segmented (Sheet, Table, Dashboard) | ctrl-switch 1 | Switch one surface among the three displays | Never on a standing surface: the displays are separate tiles (21.2, the switcher not adopted) | n/a | 161 by 30 on its record face | Cut; stands on no winning face, the record face unedited |
| Title Bar layout toggles (Primary side bar, Panel, Secondary side bar) | canonical 3 | Region visibility in the frame | Always | No | Three icon buttons in the Title Bar's layout cluster | Stand |
| Viewer control clusters (vx-ctl: mode, frame selection, zoom, visibility, auto-rotate icon toggles) | viewer faces: 20 clusters (a 2, b 1, c 1, hybrid 3, mini-a 1, mini-b 1, mini-c 1, fallback 1, m31 2, picking 2, states 5) | The viewer control set in single-button toggle form | As the viewer rows above; auto-rotate is a Class D preference with its default off (23, booking 2) | Mode: as the viewer Mode row | 196 by 36 per cluster; the hybrid's main-stage cluster 236 by 36 with the System layers act | Findings, handed to the refinement lane (25.5) |
| System select (All systems, Powertrain, Cooling, Electrical, Mobility) | viewer-c 1 | The system layer over the locator | Sometimes: the layers stand where the pack carries system membership | No | 243 by 28 in the locator head | Finding: demoted candidate, handed to the refinement lane (25.5) |
| Cascade segmented (Shell, Powerpack) | viewer-mini-c 1 | Which cascade level the mini shows, the text form of the cascade | Always below shell level | No | 110 by 20 in the mini head | Finding, handed to the refinement lane (25.5) |

Counts: 88 control instances on the shell-derived
faces (canonical, sheet-a, tiles, round-2 record
faces), 20 control clusters and 2 standalone
controls on the viewer faces. By verdict: stands
65, conditional 15 (the Mode units), cut 5
instances in 2 forms (the density text segmented,
cured where it stood on a winning face; the
display switcher, standing nowhere else), and the
ModelViewer set's 3 units carried as a kit-level
finding with the viewer findings as hand-offs.

### 25.3 The Mode verdict and its grounds

The originating question, answered on the census
evidence. The Mode switch fronts a real choice
exactly where the standing node carries both
depiction forms. At shell level it does: the
HMMWV carries its mesh and the family's three
renditions, and the canonical exercises the choice
over one selection (the Focus frame at 2D plan, the
Context frame at 3D perspective, both standing).
At the drilled level it does not: a component's own
surface is its diagram or its model or its media
set, one form, and the drill level carries that
form with it, so the switch restates what the
level already says (23.3, 23.5). The verdict is conditional:
Mode stands where the standing node carries both
forms and stands down where it carries one. The
flicker question answers itself out of the drill's
structure: the switch's standing can change only
at a drill act, never inside a level, so its
appearance and disappearance read as the level's
own change, not as flicker.

Two standing facts price the conditional on the
canonical. In the Context frame the three viewer
units stack to three rows inside the 300 bar (one
x at 1187 for all three at desktop), so the set
costs the side viewer three rows where the Focus
frame pays one. And at tablet the Context frame
retires entire under the canonical rule: its
control set measures 0 by 0 at 800, standing
nowhere. Section 24's hybrid already disposes of
the side viewer on the owner's grounds; the
conditional's application to the viewer control
set's standing enumeration (mode, framing,
visibility, zoom) belongs to the refinement round
that owns the viewer faces this hour, and 25.5
hands it there. No cure is landed on the canonical
or the tiles' viewer clusters in this round: the
canonical's composition is ratified, and a control
cure that moves the viewer set is that lane's
composition act, not this census's.

### 25.4 Cures landed, and dispositions without a cure

One cure lands. The Population tiles in
tiles-gallery carried density as a 182 by 30 text
segmented in the toolbar row, a second form of the
choice the canonical carries for the identical
surface as the 36 by 36 icon dropdown in the
search row (15.4, dens-a: density joins the
display's own control row as an icon dropdown, and
it has no row of its own). All three instances are
cured to the canonical's dropdown form at the same
row position, the standing value carried over
(Standard active, its glyph standing, the table's
density class untouched). DOM re-measure: three
36 by 36 Density triggers stand where the
segmenteds stood; every other control on the face
measures as before. The Population tile's section
19 claim (a density control standing in its own
control row at every size the tile stands) stands
in the ruled form. One pre-existing mismatch the
cure carried over untouched, named here: the third
Population tile's table stands at the compact
density class against its Standard control, on the
base face as in the cured one; the cure asserted
the classes untouched, and they are.

A second, smaller cure lands on the same face from
the critic's observation (25.6): the chart tiles'
Summary and Detail segmented is the tile head's
own Density control, and two of its six instances
carried the group label (aria-label Density) while
four carried none. The four unlabelled instances
now carry the same group label, so the set of six
is uniform; no button, value, or position changed.

Dispositions without a cure, named:

- The ModelViewer segmented set in tiles-gallery
  is the standing ModelViewer component's own
  markup family (its amv form, bi tokens), not an
  ad-hoc duplicate of the frame clusters. Its
  choices stand under the viewer verdicts; its
  form is a second kit form of one control set,
  and unifying the two kit forms is a kit-level
  act at build. Restyling one gallery face out of
  its component family would be a style hack, the
  barred cure form, so no mockup cure lands and
  the finding stands here for the build.
- The round-2 record faces (ctrl-filter,
  ctrl-hoist-bottom, ctrl-hoist-title, ctrl-switch,
  newwin-a, newwin-b, newwin-c) are graded evidence.
  Their controls take the census verdicts in the
  table (the density text segmented on ctrl-filter
  under the cut form; the display switcher on
  ctrl-switch under the cut), and no edit lands on
  them: graded evidence is not cured.
- sheet-a is uncured entire. Its eleven selects
  stand under their verdicts, and the section 22.6
  measures stand on an untouched face.
- The canonical is uncured entire. Its composition
  is ratified; the one verdict that touches its
  contents (Mode, conditional) is handed to the
  refinement lane at 25.5 with its grounds, and no
  composition change is landed silently here.

### 25.5 Viewer findings handed to the refinement lane

For the lane refining the viewer faces this hour,
from the read-only census:

- Mode in every vx-ctl cluster is a single toggle
  button (its tooltip names the form it would take:
  2D plan on the 3D faces, 3D perspective on the
  plan faces). The conditional at 25.3 applies with
  the same grounds: the toggle stands where the
  standing node carries both forms, and stands down
  where the level carries its form with it.
- Auto-rotate stands as a toggle in every cluster.
  It is a Class D preference with its default off
  under the viewer booking; its standing in every
  cluster, at every level, is the lane's to price
  against the preference's home.
- viewer-c's system select stands 243 wide in the
  locator head, fronting the system-layer choice
  whose home section 23.3 ruled to the filter
  facet (the facet won 76 over the viewer control's
  54). As a locator-head select it is a demoted
  candidate: the choice's home is ruled elsewhere,
  and the lane disposes of C's instance as it
  disposes of C.
- viewer-mini-c's cascade segmented is the display
  form switch over the cascade (the text form
  against the strip's diagram form), the lane's own
  sub-round subject under its owner's direction;
  the census records it as a real choice, not
  implied by state, standing in the mini head.
- The System layers button in viewer-b and
  viewer-hybrid is an act opening the facet
  overlay, not a switch; it is recorded so the
  census is complete, and no verdict attaches.
- Framing and Visibility in the clusters take the
  stands verdicts of the table's viewer rows, in
  their single-button forms (Frame selection,
  Visibility: isolated) as in their segmented
  forms.
- The section 23 state faces carry the same
  clusters, censused here so the viewer set is
  complete: viewer-fallback one cluster (the full
  five toggles), viewer-m31 two (the first carrying
  the System layers act, its second frame standing
  beside the system facet's own rows, the facet
  form of 23.3 standing in the face), viewer-picking
  two (each with the split acts of its frame),
  viewer-states five (one per state frame, four
  toggles each, no auto-rotate: the states face
  varies depiction state, and the preference toggle
  stands in none of its frames). No select, no
  segmented, and no chip stands on these four
  faces; their clusters take the verdicts above,
  and the lane disposes of them with the rest.

### 25.6 Critic verdict and the cure pass

A clean-context Challenge pass graded five claims:
completeness, verdict discipline, the cure, no
silent composition change, and record form. Four
claims stand. The verdict is FAIL on completeness,
on two convictions, both arithmetic and scope, and
both cured in this pass on the re-extraction
recorded here, not on a further critic pass (the
22.6 and 23.8 form).

Conviction one: newwin-b carries three complete
viewer segmented sets, not two (two in its tabbed
viewer tiles and one in its standalone Viewer
panel; three Mode groups stand in its markup
against the two its shell copies suggested). The
Mode, Framing, and Visibility rows each undercount
the round-2 faces by one. Cured: the rows read 11,
and the counts restate to 88 instances on the
shell-derived faces, 65 stands, 15 conditional.

Conviction two: four viewer faces stood outside
the census with no exclusion ground stated
(viewer-fallback, viewer-m31, viewer-picking,
viewer-states, carrying 10 vx-ctl clusters among
them). Cured: the viewer set at 25.1 is the eleven
standing faces, the cluster row reads 20, and 25.5
carries the four faces' findings. Their extraction
stands in this pass's working record: the same
toggle set throughout, no select, segmented, or
chip on any of the four.

The pass also recorded two observations short of
convictions, both answered in this pass: 25.3's
grounds citation was loose (the operative support
sits in 23.3 and 23.5; the text now cites them),
and the chart segmenteds' partial group labelling
(the cure at 25.4). The cure claim itself stood
under the pass's own diff read, including its note
that the third Population tile's compact table
class against its Standard control is pre-existing
on the base face; 25.4 now names it.

**The census as it stands after the cure pass:
88 instances on the shell-derived faces (stands
65, conditional 15, cut 5, the ModelViewer set's 3
units a kit-level finding), 20 clusters and 2
standalone controls on the viewer faces as
findings handed to the refinement lane, one cure
landed (the Population density form on
tiles-gallery, with the chart label uniformity
beside it), and no composition change on any
ratified face.**

## 26. The strip refinement round: expansion, overflow, cascade forms, the mode switch

The hybrid of section 24 goes for refinement rounds on the
owner's direction: the main shell mini should basically
always exist, the deeper minis stand as an optional part
that can expand, with a toggle to auto-expand, and if there
are too many of them the strip scrolls horizontally; edge
cases are refined out so no weird behaviour stands. Two
axes were folded in during the round: the cascade as one
datum with more than one display form, and the Plan versus
3D mode switch questioned on evidence. Faces:
viewer-hybrid.html states S5 to S12 appended to the
standing S1 to S4 (unregressed, byte-verified after every
cure), and viewer-strip.html, a new face carrying the deep
drill's overflow standings T1 and T2, the elided text path
T3, and the deep drill collapsed T4. Measures are DOM
measures by the lane's measure script on this machine's
headless Chromium at desktop 1440 by 900 and tablet 768 by
1024; section 24's figures are on the section 24 face's own
basis and are cited on that basis where they stand. Four
clean-context Challenge passes graded the round (expansion
and overflow; the display forms; the mode switch; the
edge-case census), a cure pass answered the convictions,
a clean-context cure-verification pass verified nine cure
claims (eight standing, one fallen in part), and a second
cure on that fall was verified whole by a further
clean-context pass. One census attempt ended with no
report and was re-run fresh; the re-run's verdict is the
one recorded.

### 26.1 The refined composed mini rule

Below shell level, the shell mini is a permanent standing
element of the stage: it stands in every cascade form that
carries minis, it is pinned at the strip's head outside the
scrolling region, and no scroll position, collapse, or
overflow removes it. At shell level no mini stands: the
stage is the shell, and no mini duplicates the main view.
The deeper ancestors are the variable part, standing under
the expansion form of section 26.2, the overflow form of
section 26.3, and the display forms of section 26.4. Each
mini carries its own swap act as section 24.6 rules; a
swap targeting a mini scrolled out of view brings it into
view as part of the act (dynamics ungraded, section 26.7).
Marks are computed from the target's bounds in the
depiction's own coordinate space, as section 24.6 cured;
a mark that falls outside its mini's framing stands as an
edge indicator under section 26.6.

### 26.2 Expansion: the collapsed default, auto-expand off

The strip's deeper minis stand under an expansion state.
Collapsed, the strip is the shell mini plus one chip: the
chip carries the layers glyph, a mono count of the hidden
ancestors, and an expand act whose tooltip and label name
the hidden ancestors (S6: "Show 1 hidden level:
Powerpack"; T4: "Show 4 hidden levels: Powerpack, Cooling,
Fan, Blades"). Expanded, the deeper minis stand in the
scroll region beside the pinned shell mini, the deepest
mini carrying a collapse act in its head. An auto-expand
toggle stands in the locator head as a Class D preference,
default OFF: the drill greets collapsed, and expansion is
the operator's act. The grading ruled the default on the
faces: every refined face stands the toggle OFF, the
expanded face S5 stands expanded with its toggle OFF
(expansion reachable as a manual act independent of the
preference), and the collapsed face S6 stands as a complete
greeting state. Expansion state is per-window display
state over the drill path: it survives selection change,
drill-level change, and cascade-form change, and it never
silently resets; selecting a node whose ancestor stands
collapsed expands the strip in the same act, so no state
strands a hidden selected ancestor (the survival and the
same-act expansion are rules; their dynamics stand
ungraded under the behaviour deferral, section 26.7).
Expansion is independent display state, proved on the
faces: S5 and S6 share one selection, one Panel, one
locator tree, one pick readout, and differ only in the
strip.

The price, stated plainly. The collapsed default standing
measures, desktop: strip 295 by 188, 13.1 percent of stage
area and 36.7 percent of width, against the section 24
strip's 14.4 and 42.5 on the same script's basis. Tablet:
271 by 170, 31.4 percent of area and 62.8 percent of
width, against the section 24 strip's 41.7 and 79.2 on
this script's basis (section 24 recorded 38.7 and 77.4 on
its own face basis; the direction agrees on both bases).
The section 24 tablet P2 is cured on the default standing,
and the cure is the default: the expanded standing at
tablet measures 376 by 215, 55.0 percent of area and 87.0
percent of width, worse than the face it refines, because
the refined form stands every mini at its full priced size
where section 24 narrowed the nearer mini to 150. If a
build ever greets expanded, the P2 reopens in worse form;
the cure and the default are one fact. The desktop margin
of the collapsed cure is thin (13.1 against 14.4) and is
not claimed as a desktop win; the cure is a tablet and
width cure. The deep drill's collapsed standing stands on
T4 with the same geometry as S6 at both viewports (13.1
percent desktop, 31.4 percent tablet), against its
expanded standing at 41.8 and 63.7.

### 26.3 Overflow: scroll only, the shell pinned

When the standing minis exceed the strip's width, the
strip scrolls horizontally. It never wraps and it never
shrinks a mini below its standing size; scroll is the
assigned response under the standing scroll-or-fold rule,
and the scroll follows the priced thin scrollbar. Minis
stand at 208 wide for a landscape depiction and 184 for a
square one at desktop width; at tablet width every mini
stands at 184, the size step section 24's own tablet strip
already carried. The step is a viewport size step priced
in the keep, not overflow shrink: the overflow arithmetic
stays exact at unshrunk sizes (T1 desktop scroll client
572 against scroll width 760; T2 desktop 788 against 976;
T1 tablet 224 against 760). The shell mini stands pinned
outside the scrolling region: T1 (pinned) was graded
against T2 (the shell first inside the region, rendered
scrolled out of view) and pinning won on the owner's
ground, that the main shell basically always exists. T2
stands in the record as the comparison face; adopted, it
would be a defect, since its scrolled standing drops the
shell and one more ancestor off the face with no
hidden-ancestor signal of any kind. A mini cut mid-scroll
at the region's edge (T1's stood position) is the scroll
form's nature; the region's scrollbar is its signal, and
no snap behaviour is specified or graded.

### 26.4 The cascade's display forms: one datum, text by default

The drill-path cascade is one datum with more than one
display form. The locator tree is its standing text form
and stands in every state; the stage's cascade rendering
is display state over the same path, in three forms. The
text form: a breadcrumb bar at the stage's head, one
crumb per level, every ancestor crumb a return act (a
button named "Return to" its level), the current level a
non-act standing name. The diagram form: the ancestor
strip of sections 26.1 to 26.3. The hybrid form: the
breadcrumb bar plus the shell mini alone, the deeper
levels carried by the text path. The forms render the
same path state: across S5 (diagram), S7 (text), and S8
(hybrid) the locator tree subtree is byte-identical, the
selection, drill level, pick readout, and Panel are
identical, and only the stage's cascade rendering differs.
Switching forms changes nothing but the rendering: drill
state, selection, and expansion state survive a form
switch (stated as a rule; the switch's dynamics stand
ungraded, section 26.7). The switch stands in the locator
head, in one cluster with the auto-expand toggle: a
three-icon segmented control (diagram, text, hybrid), each
icon named by its tooltip. What the switch switches is
the stage's cascade rendering, never the locator's
existence.

The default form is TEXT, ruled on the grading's grounds.
The locator already carries the full path simultaneously
in every form, so the diagram default would pay 20.3
percent of the stage at desktop and 55.0 expanded at
tablet for a second copy of what the tree already shows;
the diagram form also degrades worst exactly at depth,
where it scrolls and loses the simultaneity that is its
claim, while the text form degrades to counted elision
with the elided names standing on the elision's tooltip
and its expand act (section 26.6). The hybrid's shell
mini is spatial context the text cannot carry, priced as
a chosen form for spatial work, not as the standing form.
The consequence for the shell mini's permanence is stated
plainly: the permanence of section 26.1 binds inside the
diagram and hybrid forms; in the default text form the
path stands as text, and the diagram and hybrid forms are
one act away in the locator head. The text form's bar
costs a 26px row at the stage's head and does not scroll
or wrap at either width (scroll width equals client width
in every crumb measure).

One glyph fell in grading and was cured: the text form's
switch glyph as first built was a bulleted vertical list,
the locator tree's own form, convicted under the standing
rule that a glyph that misleads convicts. The cured glyph
is a horizontal path, dot, segment, dot, segment, verified
in the cure pass; the diagram glyph (a frame with two
minis along its bottom) and the hybrid glyph (a frame, a
text line, one mini) stood as accurate.

### 26.5 The mode switch: demoted to the stage, conditional

The census, measured from the pack tree and section 23's
asset census and re-measured in grading. Shell level: ten
whole-vehicle models in the vehicle classes. A full choice
(3D mesh plus plan, front, and elevation renditions)
stands at 3, the HMMWV variants. A degenerate choice (mesh
plus exactly one elevation rendition, unseparated) stands
at 5, the generic vehicles. No choice at 2: the M998 and
the M31 are mesh only. Rendition only: none. At the
assembly and component level of the HMMWV family the
choice stands in full but is derivative: mesh groups and
titled rendition shapes coincide exactly (19, 18, 19), and
neither form is a standalone asset, the 3D form a group
inside the shell mesh, the 2D form a titled shape inside
the shell rendition; a switch there re-renders a
derivation. The M31 below the shell: 34 mesh groups, no
renditions, no choice. The generic vehicles below the
shell: neither form addressable, and the class is exempt
scenery. The part level (level three and deeper): no pack
asset in either form for any fleet; the surface is
authored at build or the media set stands. A standing,
asset-backed choice exists at exactly one place, the
HMMWV shell, and derivatively at its component level;
everywhere else the fleet and the level determine the
form uniquely, or there is no form. The heavy-vehicle
class (three models, mesh plus single elevation each)
stands outside the census's stated scope and falls in the
degenerate bucket by the same rule if surfaced.

Candidates graded: (a) the switch stands in the frame
header as the Plan and 3D tab pair, as in the standing
faces; (b) no switch, mode follows the depiction the drill
lands on; (c) the switch leaves the header and stands on
the stage's own surface, only where both forms exist for
the standing node. (a) falls: it charges every depiction
frame a standing 39px row and a roughly 90px pair, and it
occupies the tab slot, evicting the node's own name from
the one header element whose job is identity, in exchange
for a choice live at a minority of nodes. (b) falls: it
strands the HMMWV shell's plan form, a full separated
carried asset, with no route to it, since the drill
descends and the tree selects nodes, never forms, and the
media set does not carry the shell rendition. (c) stands
and is the rule: the mode switch stands on the stage's
top-right corner cluster, if and only if the standing node
carries both forms at the standing level, and is absent
otherwise, under the honest-absence law the fallback faces
already carry (no switch and no fake stage where no
depiction stands). Its presence reads as a property of the
depiction at the depiction; the header form is stable
across nodes (the node's name as the frame tab, the
standing acts cluster), so the conditional standing does
not read as flicker. Faces: S11 (shell level, node tab in
the header, the switch on the stage with 3D active) and
S12 (an M31 fan drill, no switch anywhere on the face).
The viewer control set is restated: the standing controls
are framing, visibility, and zoom-to-selection. Mode
leaves the standing enumeration and is carried as a
node-conditional stage control, never as header chrome.
Two costs of (c) stand as build obligations, not as
grounds to return the switch to the header: the stage
pair is glyph-only where the header form carried text
names, so its tooltips ("2D plan", "3D perspective") carry
the naming; and a corner cluster can sit over depiction
geometry on a rendition whose drawing reaches the corner,
where the 3D stage happens to stand empty.

The control census (section 25) censused the viewer
faces read-only and handed its viewer findings to this
round at 25.5; this round disposes of them. The Mode
conditional of 25.3 is the verdict this round's own
census and grading reached independently as form (c);
26.5 states its home, and the stage control as built in
S11 is a two-icon segmented pair where the clusters'
standing form is a single toggle naming the form it
would take, the same verdict in two forms. The cascade
segmented of viewer-mini-c is disposed at 26.4: the
switch stands in the locator head over the three forms.
viewer-c's system select stands disposed since 24.2
(not taken; the layers' home is the filter facet, 23.3).
Auto-rotate stands as the Class D preference of the
section 23 booking, its default off, and does not stand
as a per-cluster toggle in the refined control set. The
System layers button is an act opening the facet
overlay and takes no verdict, as the census recorded.

### 26.6 The edge-case census, disposed

Drill four or more levels deep: T1, T2, and T4 stand a
five-ancestor drill (Hub bolts). Every ancestor stands
exactly once, outermost first, each mini's mark on the
drill-path descendant; the expanded standing scrolls
(section 26.3), the collapsed standing is the default
(section 26.2). An ancestor whose depiction is a 2D
diagram: the Powerpack and Cooling minis carry diagrams,
not thinned 3D copies, and the strip's form holds (level
heads, marks, swap acts all standing); the mini form is
depiction-agnostic. The drill target being the shell
itself from deep in the tree: in the diagram form the
shell mini's swap act is the return; in the text form the
head crumb is the return, and grading convicted its first
form (an unadorned span, indistinguishable from the tail
crumbs) before the cure made every ancestor crumb a
button with a "Return to" naming, the elision itself a
button whose expand act opens the full path, and its
hover and focus dress visible (the first cure's hover
rule turned the labels white on white and fell in
verification; the second cure stands verified whole).
Rapid level changes stranding expansion state: disposed
by the rule of section 26.2 (expansion is per-window
display state, never reset by drill or selection, and
selection of a collapsed ancestor expands in the same
act); its dynamics stand ungraded under the behaviour
deferral, and no face pretends to settle them. A mini
whose target mark falls outside its level's framing: the
mark clamps to the frame's edge as an indicator at the
target's projected position along that edge, a button
whose act frames the target in the mini, its tooltip
naming the target and its direction (S10: the wheel at
26.7 percent of the mini's width, the disc centred on the
projection, verified arithmetically and in capture). The
stood instance is the below case; the form generalizes to
the four edges with the chevron pointing the way, and no
leg yet grades off-frame direction coverage beyond the
stood case, recorded as a census gap. The strip standing
over the fallback state: the shell mini stands over the
media assembly (S9), because the drill path exists
independently of the stage's depiction and the mini is
context for the path; its mark denotes the depiction-less
node's stowage bounds on the shell, the node's physical
place on its parent. Grading found the S9 mark itself
clipped 11.2 percent by the mini's crop, the very class
S10 cures; the cure reframes the S9 mini (viewBox 56 116
470 300) so the mark stands whole, verified arithmetically
and in capture. Over the fallback, the shell mini's swap
act exchanges the stage with the shell depiction, and the
media assembly returns to the side surface form; the
exchange's dynamics stand ungraded. The strip at the
stage's minimum size: at tablet the stage stands at its
432 by 340 minimum in every refined state, no tree row
clips anywhere in the measures, and the collapsed default
is the standing form at minimum sizes (31.4 percent of
stage area). The fallback frame carries no stage element
of its own form, so the measure script reads its
stageframe; that measure covers the frame's outer box
only and is not like-for-like with the stage measures,
recorded as the measure's stated limit. Two further
convictions from grading stand cured on the faces: the
deep faces' locator tree first made Powerpack and Cooling
siblings while the strip and the Panel path made them
parent and child (the tree now nests Engine, Powerpack,
Cooling, Fan, Blades, Hub bolts as a strict chain matching
the Panel path verbatim), and the collapsed chip first
counted its hidden ancestors without naming them (the
expand act now names them, section 26.2).

### 26.7 Grades and falls standing

Expansion and overflow: stands with convictions (the
expanded form's price and the size step's wording carried
above). Display forms: partial as graded (one glyph),
cured and verified. Mode switch: PASS for (c); (a) and (b)
fall on the grounds of section 26.5. Edge-case census:
partial as graded (the text return and the unpinned
standing fell in part, the census missed the clipped S9
mark and the chain inconsistency), cures landed and
verified: nine cure claims verified, eight standing at
first verification, the ninth (the crumb return) cured
again and verified whole. Falls standing at the round's
close: the expanded strip's tablet price (55.0 percent of
stage area) stands as an operator standing under the
collapsed default, not cured away; the two swap buttons'
identical glyph and label, disambiguated only by their
heads (carried from section 24.6, still standing); the
preview row's fold position in the drilled locator
(carried from section 24.2); the locator-head cascade
cluster stands in the round's new states, and in the build
it stands in the locator head universally, the standing
states' heads predate it; the fallback frame's own crumb
bar stands in span form in the standing states and takes
the act form at build with the rest of the text form.
Behaviour beyond static proof stands ungraded under the
standing deferral, named: swap dynamics including
swap-into-view, the expand and collapse acts' transitions,
form-switch state carry-over at runtime, the auto-expand
preference's actuation on drill, and the edge indicator's
reframing act. Faces: viewer-hybrid.html (the winner,
twelve states, S5 to S12 the round's), viewer-strip.html
(the overflow face, T1 to T4).

## 27. Simple write surfaces: notes, the quick-entry census, the MMP edges

Owner direction (2027-01-01): media is not only images
and PDFs; a local note tied to a part, added in the
browser, folds into the media work; the MMP board
carries add and import/export edges; and the app's
writes are sorted into simple entry, form entry, and
workflow acts. Two steers bind the round: a surface
carries read components, write components, and
import/export edges, each write component's placement a
per-surface graded decision; and the read-to-write link
is a representation, graded as composed pairs with the
placement. Faces: notes-write.html, twelve states.
W1 to W6: notes on the media surface and in the
fallback standing. W7 to W12: the MMP board's write
placements, its intake review, and its applied
standing. The clean-context Challenge critic fell all
seven claim families at first pass; the cures below
landed on the faces and stand on re-measures (the
section 23.8 form), not on a second critic pass.

### 27.1 Notes on the media surface

A note stands in the node's media set as its last
kind, after the PDF. The surface's order is the pack
record's authority order (diagram, photograph, manual
page, PDF); a note annotates the record and does not
outrank it, so the notes group stands last, with the
add act at the group's foot. The add act carries its
text label as a priced keep: it creates a kind that
stands nowhere else on the surface, and an icon alone
names nothing until hovered.

The note carries one field, its text. Date and author
are store-served record data, shown as caption on the
row, never fields. Each note row carries two acts:
expand, which opens the note's full text in its row as
a read standing (W2; the expanded row measures
scrollHeight 178 against clientHeight 178, the whole
text standing), and edit. The standing row folds at
two lines; reading a note entire never requires the
write path. The first-pass face fell here: the fold
hid the record behind the editor, and click-to-edit
announced nothing (no glyph, no label; cursor and
hover only). Both cured as above; the note kind glyph
is its own (a comment form, distinct from the PDF
row's file glyph), and the kind word stands once, in
the group head, not on every row.

The editor opens in place: in the row's own place for
an edit (W4), at the foot where the add act stood for
a new note (W3). One editor stands at a time; while
one stands, the add act stands disabled, never absent
(W4 measures the disabled act standing; in W3 the
editor is the act's own, standing in its place).
Remove stands only inside the editor and commits in
one act from it; no confirmation state stands, at the
simple-entry class's friction price. The media surface
reserves its scrollbar gutter: media rows measure 273
in W1 through W4 alike (the first-pass faces shifted
283 to 273 when the editor summoned the scrollbar;
cured at the surface, not the row). The locator tree
stands at eight rows in every viewer state; the tree
region yields height to its own scroll and no row
leaves the face. W1 is the return standing: it is the
face the W3 add commits to, three notes standing, the
new note's text verbatim from the W3 editor, and the
W4 editor's text is W1's long note verbatim.

In the fallback standing the note stands as a wide
card in the assembly, last, carrying its full text
standing (no fold) and its edit act on the card (W5);
the editor opens in the card's place (W6), the other
cards undisturbed, the Panel's media count unmoved.
The Panel keeps its section 24.3 form: Depiction:
None, the datasheet, the count.

Storage and travel (spec/backend.md, Notes): a note
is a StateStore record, the surface's third specified
citizen beside the view record and the sheet record,
keyed by (pack id, item id), carrying text, author,
and date. It never enters the published pack. Across
a pack version change a note stands while its item
stands; when the item falls, the note detaches to the
state export's orphaned set, naming its last target,
and reattaches if the item identity returns; authored
content is never silently dropped. The state export
carries notes entire, standing and orphaned. A
sheet's export carrying its standing items' notes is
deferred, priced 1 to 2 h (a Notes column on the
Items tab fed from the StateStore, marked as
operational data in _META).

### 27.2 Placement and the link representation: the inherited rules

Placements graded per surface among five forms: in
place; an overlay on the host; a pane in the same
window; a separate window; a page, reserved to the
lifecycle class. The winning composed pairs, stated
as rules in spec/frontend.md (Write surfaces):

- In place pairs with click-to-edit plus an explicit
  edit act per record. Click-to-edit alone fell on
  discoverability; the act announces what the datum's
  cursor does not. A read expansion stands as its own
  act beside the edit act, never as the edit path.
- A pane pairs with an acts-cluster act on the read
  face, selection-linked where the surface carries a
  selection. A window placement's opening act must
  name its destination in its tooltip; the MMP window
  candidate's act did not, and fell on it.
- A mode standing (the face toggling read/edit as one
  state) stands nowhere.
- The affordance stands exactly where editing exists;
  a surface signalling editing it does not honour is a
  defect (the first-pass fallback card carried the
  click cursor with no editor standing anywhere).
- Committing or closing the write face restores the
  read face with the change standing in place; the
  return standing is faced, not asserted (W1 for the
  note add, W12 for the MMP import).

### 27.3 The MMP board's placements

The board's schema is its own (ops-mmp-tasks-v1, from
the standing code): task_uid, title, category,
cadence, due date, owner role, status, linked asset
or location, linked item, priority, notes. Form
discipline on every candidate: task_uid is never a
field; status is never a field (it is derived from
the column a card stands in and moves on the board,
never in a form, and stands in the form as plain
derived text, not dressed as an input); one field is
required (Title); the link is a picker over standing
assets and locations, pre-set from the standing
selection as a chosen value, not a derivation wearing
a field's dress.

The pane (W7 edit, W8 new task, W11 import review)
stands. It is the only placement carrying add, edit,
and intake at full schema. The first-pass claim that
the board keeps its full standing fell on measure and
stands corrected: the board's content stands entire
(all five columns, all nine cards), and its columns
compress uniformly from 219 to 168 (board 1142 to
822) while the pane stands, identically across the
pane's three standings, and return to 219 and 1142
when the pane closes (W12). The compression is the
placement's priced cost, stated, not cured away.
Acts to committed: add, two (the bar act, the pane's
Add task); edit, two (select the card, Save). The
first-pass face showed no new-task pane; W8 is that
face, blank with the board's defaults standing
(Cadence Once, Priority P3 Normal, Status derived
Backlog), its geometry measured identical to W7's.

The in-board composer (W9) falls, dominated. It is
add-only (no edit path stands anywhere in it), it
carries five of the board's nine form fields (no
owner role, no linked asset, no notes: a task
committed from it can never carry an owner), its
selects stand unlabelled with their values clipped,
three same-named add acts stand on the one face, and
its composer displaces its own column's first card by
178.5 against every other column. It wins one axis,
the board's full width, and loses every other. The
face stands as graded evidence, uncured.

The separate write window (W10) falls, dominated.
Its board window shows three of five columns and six
of nine cards, its cards stripped of the due-date
meta the other faces carry; its add act names no
destination; its write window contradicts the
standing selection by presenting a blank New task
while a card stands selected; its status is dressed
as a field; neither window carries import or export;
and the cross-window return, the placement's whole
risk, is the one state not shown. The pane beats it
on every measured axis, board integrity included.
The face stands as graded evidence, uncured.

Intake is the board's own leg, not the sheet staging
review. The staging review's identity model is
sheet-shaped (a content fingerprint over item-keyed
lines, a CAS put of a sheet record); tasks are
uid-keyed operational records under their own strict
schema, so the leg stands on the ops-mmp-tasks-v1
contract and inherits the review's discipline entire:
parse, errors named per row, nothing applied until
confirmed, held-out rows do not land. The review
stands in the write pane (W11): mmp-tasks-jan.csv, 14
rows read, 13 ready, row 9's error named on its row
(a status value that is not a board status), one held
out. Apply closes the review and the pane; W12 is
the standing after: 22 tasks, the 13 clean rows
landed in their columns (Backlog 8, This drill 5, In
progress 5, Hold parts 2, Done verified 2), the
held-out row nowhere on the board. Export stands on
the board as one act opening two forms: Tasks CSV
and Calendar ICS (the standing code's RFC 5545
builder). The status move is simple entry, in place
on the board; its drag-or-menu mechanics are build
content under the behaviour deferral.

Disposition for the read-only slate's record: the
board's read face takes the bar acts (Add task,
Import, Export) and the selection strip as designed
there; its write side is this round's pane, and the
slate's MMP face is incomplete without them.

### 27.4 The quick-entry census

Classes: S simple entry (one surface, one or two
fields, no lifecycle); F form entry (a small field
set on one record); W workflow act (lifecycle,
sign-off, allocation); I intake (a batch landing
under review); X export act; D display state (not a
data write). Counts: S 5, F 12, W 10, I 3, X 2, D one
family, excluded 1. Surfaces carrying a designed
simple entry today: the media surface (notes) and the
Views control. Every other simple form stands inside
a workflow surface or a gap row.

| Surface | Write | Class | Read face | Write face and placement | Import path | Export act | Standing |
|---|---|---|---|---|---|---|---|
| Viewer media surface | Note add, edit, remove | S | Media surface | In place: add act at the foot, editor in the row's place | None (notes ride the state export) | State export carries notes entire | This round |
| Views | Save a view (name) | S | Any window | In place, the Views control | n/a | n/a | Designed (StateStore citizen 1) |
| Displays (charts, viewer, tiles) | Chart form, density, cascade form, toggles | D | The display | In place, per-panel display state | n/a | n/a | Designed (sections 19, 25, 26, slate) |
| Register | Create, edit (G14) | F | Table display | Undesigned | Workbook intake (G12) | None standing | Gap row, P18 portion |
| Register | Remove (G15) | W | Table display | Undesigned | n/a | n/a | Gap row |
| Register | Bulk actions (G16) | W | Table display | Undesigned | n/a | n/a | Gap row |
| Register | Scan capture (G23) | F | Register, Identify | Undesigned | The scan sheet | n/a | Gap row |
| Register | Min/max thresholds (G17) | F | Register | Undesigned | n/a | n/a | Gap row |
| Register | Identity print fields (G25) | F | Register record | Undesigned | n/a | Print suite (G24) | Gap row |
| Sheets list | Sheet create, clone | F | Sheets tile | In place, tile acts | Sheet import (below) | exportSheet | Designed (Block 7) |
| Sheet display | Member line add | F | Sheet display tile | In place, the display's own act | Sheet import | exportSheet | Designed at model level (U24, U29); entry form at build |
| Sheets | Lifecycle acts: plan, harden, partial harden, ship | W | Sheet display | The display's acts; faces are the operational line | n/a | n/a | Designed, backend (Block 7) |
| Sheets | Import a sheet | I | Settings Import/Export | Page (lifecycle class); the staging review (U31) | The staging review itself | n/a | Designed (U28, U31) |
| Sheets | Export a sheet | X | Sheets tile, sheet display | n/a | n/a | exportSheet, on the surface | Designed (U27) |
| Count sessions | Open a session (scope) | F | Sessions surface | Undesigned | n/a | Count outputs (G10) | Gap row G8 |
| Count sessions | Count line entry | S (form), inside a workflow surface | Session grid | In place, the grid's own entry | Back-entry dual timestamps (G11) | n/a | Gap rows G8, G9 |
| Count sessions | Close family: recount, sign-off, variance reasons | W | Session grid | Undesigned | n/a | Exception report, closing accounting (G10) | Gap rows G9, G10 |
| Checklists | Line check | S (form), inside a workflow surface | Checklist surface | In place | n/a | n/a | P18; no gap row names it |
| Checklists | Close, sign | W | Checklist surface | Undesigned | n/a | n/a | P18 |
| Triage | Resolution acts (G2) | W | Triage queues | Undesigned | n/a | n/a | Gap row |
| Custody | Checkout, return (G3) | W | Custody surface | Undesigned | n/a | n/a | Gap row |
| Turnover | Record entry (G7) | F, inside a workflow surface | Turnover surface | Undesigned | n/a | Change-of-command packet (G7) | Gap row |
| Transcription | Propose (G11) | F | Intake surface | Undesigned | The propose form itself | Import error file (G12) | Gap row |
| Transcription | Confirm (G11) | W | Intake surface | Undesigned | n/a | n/a | Gap row |
| MMP board | Task add | F | MMP board | Write pane beside the board (W8) | CSV import (below) | CSV, ICS (below) | This round |
| MMP board | Task edit | F | MMP board | Write pane, selection-linked (W7) | n/a | n/a | This round |
| MMP board | Status move | S | MMP board | In place, on the board | n/a | n/a | This round |
| MMP board | Import tasks, CSV | I | MMP board | Review in the write pane (W11) | Its own leg: ops-mmp-tasks-v1, review before apply | n/a | This round |
| MMP board | Export | X | MMP board | n/a | n/a | Tasks CSV; Calendar ICS, acts on the board | This round |
| Work packages | Run freeze, complete; pull acts | W | WP surfaces | Undesigned faces; backend designed | n/a | Pull sheet (designed) | Backend (sheet model) |
| Datasheet | Decision acts, requisition (G1) | W | Panel datasheet | Undesigned | n/a | n/a | Gap row |
| Settings, Packs | Source configuration, pack add | F | Settings page | The page (lifecycle class) | Pack intake | n/a | Designed (section 16, Block 1) |
| Settings, Import/Export | Pack import lifecycle | I | Settings page | The page (lifecycle class) | The lifecycle itself | Pack export forms (B13) | Designed |
| Places | Placement authoring | Not operator entry | n/a | Build content (scene authoring) | n/a | n/a | Excluded, with ground |

### 27.5 Grades and falls standing

Critic, first pass: seven of seven families fell.
Entry friction fell on the untraceable paths (the
pane's add, the composer's and the window's edit);
all three stand traced now, the pane's on W8, the
other two as their placements' falls. Field
discipline fell on the composer's dropped fields, the
window's field-dressed status, and the link field's
contradiction with its own hint; the pane's form
carries the link as a picker and status as derived
text, and the prose hint under the status stands
struck. Discoverability fell on click-to-edit's
silence; cured by the per-row acts. Disturbance fell
on the pane's compression (claim corrected, section
27.3), the editor's sideways shift (gutter cure), the
vanished tree rows (restored, eight standing), and
the composer's displaced column (its fall, standing).
Honesty fell on the window's unnamed destination, the
composers' and fallback's signalled-but-absent
editing; the fallback editor stands at W6. Return
path fell as unshown for every flow; W1 and W12 face
the two returns the round's claims rest on, and the
pane's add/edit returns stand as the pane keeping the
record with the board's card standing (edit) and the
pane clearing to its new-task form (add), stated here
where they are not separately faced. Text discipline
fell on the fold hiding the record (cured by the
expansion act) and the kind text carried three times
(head, row meta, glyph); the meta now carries date
and author only.

Falls standing at the round's close: the in-board
composer and the separate write window as placements
(dominated, faces retained as evidence); the pane's
board compression, priced and stated; removal's
single-act form with no confirmation state, stated at
27.1. Behaviour beyond static proof stands ungraded
under the standing deferral, named: the status move's
drag-or-menu mechanics, editor focus and caret
behaviour, the pane's open and close transitions, the
expansion act's transition. Faces: notes-write.html
(twelve states, W1 to W12); captures at 2x under the
shots-2x discipline. Spec restated: spec/frontend.md
(the media passage gains notes; the tile contract
gains Write surfaces) and spec/backend.md (Notes; the
B18 citizen enumeration gains the third citizen).
## 28. The places level: the cascade's root, the availability matrix, the gallery, the resting state

Owner direction, 2027-01-01 19:52 to 19:54 EST: Places is
one level above the shell, the place itself, into the
actual 3D map; core equipment at a place deduplicates
(ten HMMWVs, one shown or ten, to be figured out); when
nothing is selected the viewer does not stand empty. The
place's depiction availability is a matrix (none, 2D
only, 3D only, both) and the design stands in every cell;
where no map stands, the place can present as a shop
shows its products, a gallery. Binding constraint: no
display candidate stands on data the backend does not
carry; feasibility is a gate, not an axis. Faces:
viewer-places.html, twelve states PL1 to PL12, extending
the hybrid family; standing faces unregressed. Three
clean-context Challenge passes graded the round (place
level and matrix; none cell and population; resting
states and deep drill), and two clean-context
cure-verification rounds verified the cures on
re-measurement.

### 28.1 The feasibility census (the gate)

Measured from spec/backend.md (the scene contract, Data
classes) and the pack record, per pack:

- scene.json stands for no pack. The scene backend is
  contract only (item B37): U19 schema and validator
  2 h, U20 projection and carriage 4 h, U21 motor-t
  scene leg 6.5 h, U22 EAF leg 7.5 h, U23 viewer
  composition 5 h; Block 5, 25 h, priced, uncommissioned.
- Motor-t stands today: a scene contract (garage
  53.0 x 22.5 m, clear height 7.5 m; yard 95.0 x 55.0 m,
  seven named zones) and zone membership for its 60
  vehicles. Zone geometry does not stand. Per-instance
  placements do not stand.
- The garage carries an authored top plate
  (mt-garage-shell-top.svg) today. It is a genuine
  2D-only standing.
- EAF stands today: an 8-node location tree and item
  membership over 1,727 items. No EAF frame exists. Its
  94 SVGs are authored item renditions, not projections.
- Media: motor-t carries 17,352 mappings over 914
  assets, predominantly manual pages and plates; no
  vehicle photographs stand as mapped media. Common's
  media mappings stand empty (assets and mappings both
  empty). Generic-structures carries no mappings file.
- Renditions and meshes: every motor-t archetype
  carries a mesh reference and an SVG rendition into
  common (7 archetypes); pack-wide, meshes stand at
  422 OBJ over 212 unique models (generic-structures
  51 of 52, str-shelf-light without one).
- Gallery serving: a gallery item's image is the type's
  standing rendition bytes (an asset object, all four
  packs); a vector rendition scales with no derivation.
  A thumbnail derivation does not stand; a mesh-derived
  thumbnail is carriage content under U20. A photograph
  stands only where media mappings carry one.

Dispositions under the gate: every face in this round
names the legs or standings it rests on, in its caption
line and in the matrix at 28.3. No candidate was dropped
for needing a carried leg; the legs are priced and homed
in Block 5. Two faces already in the record contradict
the backend's standing and are named as findings at
28.8, not cured in this round.

### 28.2 The place level and the restated cascade rule

The drill path gains a level above the shell: place,
shell, assembly, component. The places tree and the
stage's place framing are one selection, two ways, per
the standing places and viewer binding: the locator in
every state of this round is rooted at the place, and
the tree's structure is one hierarchy everywhere (the
site, its child places, the yard's zones under the yard,
types under zones, instances under types), in the
locator and in the Places sidebar alike. The first
build of the round's faces carried three different
hierarchies across PL1, PL2, PL3 and the sidebar; the
cure restated one hierarchy on every face, verified by
census.

The composed mini rule of section 26.1 is restated with
the root extended:

- Permanence attaches to the path's root, the place.
  Below place level, the place mini is a permanent
  standing element of the stage, pinned at the strip's
  head outside the scrolling region; no scroll position,
  collapse, or overflow removes it.
- At place level no mini stands: the stage is the
  place, and no mini duplicates the main view.
- At shell level the place mini stands alone. Below
  shell level the section 26 rule applies unchanged
  with the place mini as the outermost ancestor: the
  shell mini stands inside the scrolling region as the
  next ancestor, and the deeper ancestors are the
  variable part under section 26.2 and 26.3.
- A mini carries its level's own depiction. Where the
  level carries no depiction, the mini takes the name
  form (the level's name and its count, no depiction,
  no mark). The mark obligation binds depiction-carrying
  minis; a name-form mini carries no mark, there is no
  coordinate space to mark in. This exception is priced
  here, as a standing term of the rule.
- At place level the mark is zone-grained: the place
  mini's mark stands on the zone containing the drill
  target, from the zone's bounds in the place's own
  depiction. Instance placements are U21's output; a
  finer mark stands when they land.

PL11 stands the drill from the place: an instance
picked in the scene takes its shell; the place mini
stands pinned, carrying the place's plan (the same zone
geometry as PL2), its ring inside the Ready lot's
rectangle; the cascade stands in hybrid form (the crumb
bar plus the place mini alone) and the locator-head
switch reads Hybrid. PL12 stands the deep drill under a
depiction-less root (EAF site, M31, Powerpack, Fan):
the place mini in name form (EAF site, 1,727 items),
the deeper minis as thumbnail derivations of their
levels' own depictions at build, the strip in diagram
form with no crumb bar over it, stood in the expanded
standing; the greeting default remains the collapsed
chip and the text form, per section 26.

### 28.3 The availability matrix

The rule, per availability cell. A place's cell is a
property of what the pack carries for that place.

- Both (a scene source and its 2D projection both
  carried for the place): the place's depiction stands
  in the stage, the 3D scene or the projection as the
  standing form; the mode switch stands on the stage's
  corner under section 26.5 (the node carries both
  forms). Faces PL1 (3D) and PL2 (plan), one locator
  subtree, only the stage rendering differing. Backend
  standing: U20 (projection) over U21 (scene: frames,
  zones, placements), composed by U23; priced,
  uncommissioned. Per-instance placements and zone
  geometry are those legs' output, not standing data;
  PL1's instance positions are the composition's study,
  and PL2's drawing is the projection's form.
- 3D only (the scene carried for the place, no 2D
  projection carried): the scene stands; no mode
  control stands anywhere; the Panel records Plan:
  None. Face PL3 (the Yard, framed on the yard, its own
  figures throughout: 55 vehicles, FMC 51 of 55).
  Backend standing: U21 and U23, as the both cell minus
  the projection's carriage.
- 2D only (an authored plate stands for the place, no
  scene): the plate is the stage; no mode control
  stands; the Panel records Scene: None. Face PL4 (the
  Garage, the pack's authored top plate, bay chips
  standing on the plate's own bay columns, measured
  against the plate file's coordinates). Backend
  standing: the plate stands today; no leg.
- None (no scene, no plate): the gallery stands (28.5).
  Face PL5, with PL6 its expanded standing and PL8 a
  switchable display of the same cell. Backend
  standing: rendition bytes as asset objects, standing
  today; no leg.

Per pack today: the motor pool site stands in the none
cell (its gallery is PL5) and takes the both cell when
U21 and U23 land; the garage stands in the 2D-only cell
today; the yard stands in the none cell today and takes
the 3D-only cell as the carried form this round
designed; EAF's places stand in the none cell, their
galleries on the same serving as motor-t's (item
renditions stand; place-level type grouping is the same
derivation). The mode switch's census, verified by DOM
count: exactly one switch in each both-forms state
(PL1, PL2, PL9, PL10, PL11), none in any other state,
and no second copy in any frame's acts row.

### 28.4 Instances versus types

Verdict: the depiction takes instances; grouping lives
in the tree and gallery forms only.

- In a depiction the place's instances stand at their
  placements: a map is spatial, and ten HMMWVs at ten
  spots are ten depictions. PL2 draws the whole
  population (60 vehicles at their zone and type
  positions) as the projection's form. No type form
  stands in a depiction anywhere; the census of the
  standing placements argues none (placements are
  per-instance in the scene contract's own form).
- In the locator, a type node carries a count and
  expands to its instances, named individually (section
  23.4 extended upward: instances take the group in the
  depiction and are named individually in the tree; at
  place level the instance is taken the same way, in
  the scene, in the plan, and in the gallery alike).
- The type is a grouping, never a pick target: no act
  on a type node selects anything but its expansion.
  Picking takes the instance at every level.
- Count scope is structural: a count reads against its
  containing head. Gallery counts are the place's
  (under the place's head); locator counts are their
  parent row's (a type's count under its zone is the
  zone's count of that type). The two forms' counts for
  one type differ by scope, by design, and each stands
  under its scope's head on the faces.

The locator form was convicted once in the round: the
first build's PL6 locator dropped five of the Ready
lot's six type rows (28 of its 38 vehicles absent with
no marker). The cured locator carries all six type rows
summing to the zone's 38, the expanded type's instances
under it, verified by DOM census. Expansion wears no
selection dress anywhere (the first build dressed the
expanded type as selected in PL1 and PL2); exactly one
row per locator carries the selection.

### 28.5 The gallery (the none cell)

Head-to-head in the none cell, graded on what fills the
stage truthfully, the pick path into the drill, and the
resting composition: the gallery (PL5) wins; the named
absence (PL7) falls; the sheet without geometry (PL8)
stands as a switchable display of the cell, not its
standing form.

- PL7 falls on dominance: the stage stands void, the
  place's name repeats across the face, and the only
  pick path runs through the locator.
- PL8's figures are exact (nine zone rows, Ready, PMCS,
  Deadline, Trailer, Bays 3 to 7, reconciling to 60 by
  row and by column) and its stage is pick-dead: its
  cells are counts, and no cell takes an instance into
  the drill. It stands as a display the none cell can
  switch to, under the display forms, not as the form
  the cell rests in.
- The gallery fills the stage with the place's own
  population, is itself the pick path (type cell,
  instance cell, the instance selected: two acts to a
  selected instance, whose own depiction then stands in
  the drill per PL11's path), and rests complete.

Gallery form: the kit's session cell (coverage P10, the
section 15.9 re-entry condition), one cell per type:
the type's actual rendition (the re-entry condition's
first term, answering the grid's fall on schematic
silhouettes), the type's name, its ID in no-wrap form
(the archetypes' tamcn_syn: D1158A, D1158B, D1158C,
D0198, D0033, D0880, D0210), and its count, the foot
bottom-anchored with the count in its own fixed
position. The re-entry condition's remaining term, a
Detailed level that adds a field, stands as build
content: the gallery's own density control stands in
its head row on the faces (icon form, tooltip, Standard
standing), and its Detailed standing adds the type's
readiness field to each cell. Expanded (PL6), the type
cell opens to its instance cells, each carrying the
instance's name, its uid, and its zone; one act on a
cell takes the instance.

Two honesty terms stand on the faces. The renditions
carry an embedded caption line in their own bytes (one
text element per file, the type's name and height); the
cell's composition crops the caption band (the cell's
foot carries the name), and the caption's height datum
is pack content the cell does not carry, named as a
finding at 28.8. And no photograph stands in the
gallery: motor-t's mappings carry no vehicle
photographs, so no photo cells are drawn; a photograph
stands in a cell only where a place's items carry one
in media mappings, the rendition standing otherwise.

### 28.6 The resting state

Rule: when nothing is selected, the viewer stands at
the place level of the open place, in the standing form
of that place's cell (the scene or plan in the both
cell, the scene in the 3D-only cell, the plate in the
2D-only cell, the gallery in the none cell). The
selection stands empty; the Panel stands at its
no-selection form (its label, no datasheet pairs); the
datasheet carries Selection: None; the locator stands
at the place's tree. One act on any depicted instance,
tree row, or gallery cell takes a selection from rest.

The tiles alternative (the owner's second candidate)
stands beside the viewer, never inside it: roster tiles
stand in their own pane of the window (PL10's
composition: an Overview pane holding Readiness by
state, the Deadline queue, and Population by type,
beside the resting viewer pane), and a selection
dresses the viewer pane and the Panel while the tiles
pane stands. Tiles inside the viewer's stage, under
the viewer's chrome, fell on the composition model.

Both resting faces fell as first built and stand
cured. PL9's Panel strip was word for word the selected
state's Panel (a selection in disguise, P1) and its
caption claimed no selection dress anywhere against its
own sidebar; the cured PL9 stands the no-selection
Panel, and the sidebar's dress is the window's standing
place, stated as such. PL10 as first built rendered
raw record dictionaries in its queue tile (P0), clipped
its queue rows' names (P1), and stood its tiles in the
viewer's stage (P1); the cured PL10 carries the queue
in the record's own words (reason_class read as data:
Awaiting parts, Sl3 shortage), stacked rows with no
clipping, and the tiles in their own pane. The resting
winner as graded is the place level itself under the
rule above; PL10's composition is the tiles' home, not
a rival resting form.

### 28.7 Grades and falls standing

Grades as first graded, before cures: pass A (place
level, matrix, feasibility): PL1 38, PL2 32, PL3 36,
PL4 62, PL11 55; both and 3D-only cells won by no face
at first grading (the feasibility gate fell both on
caption and presentation grounds), the 2D-only cell won
by PL4 with cure obligations. Pass B (none cell,
population): PL1 B+, PL2 B, PL5 B, PL6 C+ (capped by
the P1 locator fall), PL7 C- as a candidate, PL8 B- as
a data face; the gallery won the none cell. Pass C
(resting, deep drill): PL9 58, PL10 34, PL12 52; the
resting axis taken by PL10 conditionally at first
grading, the rule at 28.6 standing on the cured faces.

Cures: seventeen cure claims across the three passes,
verified by two clean-context cure-verification rounds
on re-measurement: thirteen standing at first
verification, the remaining four (the mode census as
corrected, PL3's figures, PL3's caption, PL4's chips)
cured again and verified whole, five of five, with two
further record-figure defects found by the verification
itself (PL3's Panel figure, PL4's FMC card) cured in
the same pass. The cured set stands closed. One
compliance cure stands outside the graded set: the
matrix's zero cells carried an em dash glyph in the
first build; they carry the numeral, under the repo's
UI separator ban.

Falls standing at the round's close: the expanded
strip's tablet price stands as an operator standing
(PL12 stands the expanded standing as a state; the
greeting default is collapsed, and a build that greets
expanded reopens section 24's tablet P2 in worse form);
PL10's tiles stand at content height in a taller pane,
leaving dead space under them at desktop width; PL1's
scene instance positions are the composition's study
until U21 lands (a stated term of the face, not a
defect). Behaviour beyond static proof stands ungraded
under the standing deferral, named: the pick acts'
dynamics at place level, the place mini's swap, the
gallery's expansion acts, cascade form switching at
runtime, and the resting state's replacement dynamics.

### 28.8 Findings for the coordinator (named, not cured in this round)

- The standing Sheet faces draw zone geometry no pack
  carries. Only the scene legs (U20 projection, U21 and
  U22 placements) produce zone geometry; the sheet
  display's zone assumptions stand against that, on the
  record since the feasibility census.
- The authored garage plate's own bay labels collide at
  stage scale (the plate file's label for one bay runs
  into its neighbour's in the file's own drawing), and
  its title line stands truncated in its own canvas.
  Pack content; the round's chips were measured against
  the plate's coordinates and stand on their bays.
- The packs' rendition files carry an embedded caption
  line each (one text element per file), against the
  SVG rework record's zero-text standing for the
  estate. Pack content; the gallery cell crops the band
  in composition (28.5).
- The round's own first build wrote four gallery IDs
  from pattern (D0997A, D1160A, D1133A, D1002A) against
  the archetypes' record (D0198, D0033, D0880, D0210).
  The lane's error, cured on the faces and verified
  against archetypes.json; it stands here as the
  round's identifier lesson, not as a face defect.

Faces: viewer-places.html (twelve states, PL1 to PL12).
Captures: per-state 2x under winner-html/shots-2x
(viewer-places-pl01 to pl12), the full face at
winner-html/viewer-places-full.png.

## 29. The strip cure round: one size, the aligned scroll, controls P, the bottom account

The owner's findings on the delivered captures
commissioned this round: in the overflow capture the
first mini looks cut off; the minis should all be one
size; the strip takes up a lot of space and its scrolling
representation is in question; closing minis reads hard,
so the controls' placement is open; and a big gap stands
from the bottom rail down, its reclamation unmeasured.
The round's first lane ended without a report. Its
candidate face (variants A to E) and probe measures stood
in its scratch and were adopted as the round's candidate
set by the recovery lane; nothing from that lane was
claimed as done. Two further candidates (F, G) were built
against the scrolled state the first set had quietly
dropped. A clean-context Challenge pass graded the whole
set (verdict at the lane record): five claims stand, two
fall, and the falls are cured in the shipped form under
the winning combination's conditions, each condition
named below with its cure.

### 29.1 The cut-off owns to the face

Standing T1, measured: the scroll region stands at
clientW 572 with scrollLeft 0, and its track carries a
transform of minus 150px, so the Powerpack mini stands
150px left of the region's edge at visible fraction
0.185, its body passing underneath the pinned Shell mini.
The delivered capture showed the same sliver the measure
describes, at both widths, to the pixel. The defect is
in the face, not the capture: a transform-shifted track
under a pinned shell, with no aligned rest position. The
cure is the aligned scroll of section 29.3.

### 29.2 One size

Every mini stands at 184 by 176, the shell mini and the
deeper minis alike, at desktop and tablet widths alike.
The standing non-uniformity (Shell 208 by 188.3 against
track minis 184 by 213, bottoms and tops misaligned) is
gone in every cured state, DOM-measured identical across
each strip. The size's basis is the mark-legibility
floor: at 184 wide the marks are computed in each
depiction's own space and read at the same size class as
at 200 (the 200 by 192 variant bought no legibility
threshold, cost 16px of strip height, dropped the Fan
mini's visible fraction from 0.714 to 0.417, and did not
exist at tablet, where its own CSS forced it back to
184). The stale inline widths on the standing minis are
deleted; the size stands in one CSS rule. The T2
comparison face keeps its section 26 form under a scoped
legacy rule in the face, so the comparison evidence is
not rewritten; the exemption is a record device, not a
build form.

### 29.3 The aligned scroll and the scroll signal

A scrolled standing is a real scroll position snapped to
a mini boundary. In cured T1 the region's scrollLeft is
192, one mini plus its gap: Powerpack stands wholly out
at the left, Cooling and Fan stand whole, Blades stands
partial at the right edge at 0.783, which is the ordinary
scroll affordance. No mini stands at a sliver fraction
at either edge at either width; at tablet (768) the same
scrollLeft leaves Cooling whole in a 224 client, Fan
partial at the right, Blades out. The transform fake is
rejected as a build form: the scrollbar thumb agrees
with the track because the scroll is real, and snap
alignment makes an unsnapped sliver state unreachable.
Scroll signal: the priced thin scrollbar stands, and a
position chip stands while the strip is scrolled, its
two counts the levels not fully shown at the left and
the right. The chip's count is computed from the live
scroll geometry at the current width, never authored:
the static authored chip fell in grading (truthful at
desktop, false at tablet, where the same text stood
against three minis beyond the edge). The faces carry
the computed value per width class (desktop reads
+1 / +1, tablet +1 / +2, both measured true against the
cured geometry); live computation is the build
obligation the chip ships under. The edge fade is
rejected as a form: it paints over the partial mini's
depiction, spending the mark area it signals about.

### 29.4 Controls P, with the return paths on the face

Controls P wins over Q. Q hid the collapse act inside the
shell mini's head, dressed identically to the swap act
beside it, carrying no count and no extent; it falls on
naming, dress, and extent. P stands as a pinned chip
column at the shell mini's right, at the head line, in
this order: the hidden chip, standing only while a mini
is hidden by its hide act; the collapse chip; the
position chip of section 29.3. The collapse chip carries
the collapse act alone: no count stands in the expanded
standing, because the first candidate set's counted chip
read as a hidden count in a state where nothing was
hidden. The hidden chip's count is the hidden count, and
its restore act names the hidden minis in its tooltip.
Each track mini's head carries its swap act and its hide
act beside it; the partial mini at the region's edge
carries its hide act under the clip, reachable when the
mini is scrolled into view, as its swap act already was.
A new state, T5, renders the hide-hidden standing:
the Fan mini stands hidden by its hide act, the track
carries Powerpack, Cooling, and Blades, and the hidden
chip reads 1 with the restore act naming Fan. The
collapsed chip of section 26.2 stands unchanged: there
its count is the hidden count and its act names the
hidden ancestors. At tablet the chip column leaves the
flow and overlays the strip's top-right corner, so the
track keeps a whole mini (section 29.3's 224 client
against the 143 the in-flow column left in grading,
where no track mini stood whole). In the hybrid's S5
the collapse act moves out of the Powerpack mini's head
into the same chip column, so the act has one home in
every expanded standing.

### 29.5 Footprint, before and after

One basis throughout: the strip box against the stage
box (804 by 528.1 desktop). T1 expanded, desktop: 788 by
225, 41.8 percent of stage area, before; 788 by 188,
34.9 percent, after. The 37px return is the uniform
height (176 against the standing 213 track height) plus
the scrollbar's 12. Tablet, on section 26's basis: 63.7
percent of stage area before, 53.2 after, the width
share unchanged at 96.3, the strip spanning the stage by
design. The collapsed default (T4) drops from 188.3 to
176 in strip height. The stage itself is unmoved in
every state.

### 29.6 The bottom account

Measured per state, desktop, both faces, from the bottom
rail to the frame's foot. The frame stack is tight where
it was accused: the stage meets the stats frame across
13px of frame separation, which stands; the stats
content fills its frame (its 40px head earns its
standing, carrying the frame's title and acts); the
middle band meets the Panel flush, and the Panel meets
the Status Bar flush. Three gaps stood, each disposed:

- The Panel interior: 58.7 to 60.8px dead below the
  Panel's only row, in every state of both faces.
  Disposition: assigned, on the critic's conditional
  standing. The Panel is a 96px shell constant shared
  with the canonical shell, and at fixed depiction
  aspect the freed height has no stage to grow into,
  the stage being width-bound. Its body is the
  datasheet expansion's home under the data-a form.
  The premise is load-bearing and named: if the data-a
  expansion does not home in this Panel body, the
  assignment collapses and the 60px reverts to unpriced
  dead space, to be shrunk in these faces.
- The primary sidebar: its tree ended 519.7px above the
  region's foot in every state. Disposition: reclaimed.
  The tree is the sidebar's internal scrolling region
  and now flexes to the region's foot; the dead measure
  after is 8px, the region's foot inset. The flexed
  region paints no scrollbar where its content does not
  overflow, the guard the critic set on the cure.
- The fallback side columns: 124.7px dead at the foot in
  S3 and 113 in S9. Disposition: reclaimed by the same
  flex, the side column's tree taking the growth; the
  dead measure after is 0 in both states, and the
  flexed trees show more rows where they genuinely
  overflow.

Total reclaimed per state: 511.7px of sidebar height in
every state, and up to 124.7px of side-column height in
the fallback states, all of it to the trees' scroll
regions. No gap survives unnamed.

### 29.7 Grades and falls standing

Variant grades on the round's axes (uniform size, the
cut-off cure, scroll signal, controls, footprint): VA
passes at rest and on footprint, its controls falling on
the return path; VB falls on footprint; VC falls on
signal (the fade); VD splits (chip truthful at desktop,
false at tablet as authored); VE falls on controls;
VF passes as the only honest cure of a scrolled state,
under the conditions the shipped form meets (real
scroll, computed chip, chip outside the mini heads, the
tablet column recovery, the C7 chip cure); VG falls,
the standing sliver annotated, not cured. Falls standing
at the round's close: the position chip's live
computation is a build obligation, the faces carrying
its per-width computed values; the partial mini's hide
act stands under the clip until the mini is scrolled
into view, as its swap act did; behaviour beyond static
proof (hide and restore dynamics, the collapse
transition, swap-into-view under the real scroll) stands
ungraded under the standing deferral. Faces:
viewer-strip.html (T1 cured, T2 as graded under its
legacy scope, T3 unchanged, T4 uniform, T5 new),
viewer-hybrid.html (uniform minis in every state, S4
and S5 carrying the hide act, S5's collapse in the chip
column, the tree flexes in every state).

## 30. Depiction-form toggleability: the census, the place mini's own switch, the column and gallery dispositions

Owner direction (2027-01-01 21:06 and 21:07 EST): the
mapping and minimap depictions should be toggleable
displays for the same layer, at the place level and on
the main shell alike; at the place level, when not
inside a specific vehicle, the map is 3D or 2D; on the
main shell of the vehicle there is a little minimap,
2D or 3D; clicking on the parts is when it goes to the
vehicle shell. The round censused every depiction
standing against the forms its level actually carries,
graded the contested standings as parallel candidates
(faces D1 to D8 in viewer-depict.html), and lands the
rule at 30.3. The drill semantics stand as the owner
confirmed them, in the record's words at 28.2 already:
picking an instance in the place's depiction takes its
shell, and the shell's own drill begins at its parts;
no face in this round draws otherwise, and the critic
verified the match (30.4, C9).

### 30.1 The census

DOM-verified against the standing faces this round
(viewer-places.html PL1 to PL12, viewer-hybrid.html
S1 to S12, viewer-strip.html T1 to T5) and the pack
record, media mappings probed per pack this round.
The critic spot-verified every cell (30.4, C1).

- Stage, place level, both cell: scene and projection
  both carried. Toggleable today: exactly one mode
  switch on the stage's corner in each both-forms
  state (PL1 3D active, PL2 plan active, PL9, PL10,
  PL11), none in any other state, no second copy in
  any frame's acts row.
- Stage, place level, 3D only: the scene, fixed (PL3);
  the Panel records Plan: None. 2D only: the authored
  plate, fixed (PL4); the Panel records Scene: None.
  None: the gallery stands (PL5, PL6), the membership
  sheet a switchable display of the cell (PL8).
- Stage, node level, HMMWV shell: mesh and the plan,
  front, and elevation renditions. Toggleable today:
  the switch stands on the stage (hybrid S11, 3D
  active); the full choice stands at the 3 HMMWV
  variants (26.5).
- Stage, node level, the generic vehicles (5) and the
  heavy class (3): mesh and one unseparated elevation
  each. Degenerate: the level determines the form; no
  switch stands. The M998 and the M31 shell: mesh
  only, fixed (hybrid S12).
- Stage, drilled levels: the HMMWV family's mesh
  groups and titled rendition shapes coincide exactly,
  a derivative pair with nothing to choose between
  (25.3), so the drilled surface is one form and no
  switch stands on any drilled face; the M31 below
  the shell carries mesh groups only; the part level
  carries no pack asset in either form, and the media
  set stands, or the surface is authored at build.
- The place mini, at shell level and outermost below
  it: carries the place's own depiction (PL11, the
  plan) or the name form (PL12). Fixed today: no mode
  seg in any mini head on any standing face (places 4
  heads, hybrid 9, strip 15, DOM-counted); the head
  carries the swap act, and hide on the strip faces'
  track minis.
- The shell mini and the deeper minis: thumbnail
  derivations of their levels' depictions. Fixed
  today: swap and hide acts (29), no switch.
- The media column, for a node with a depiction: the
  set minus the standing depiction, in the pack
  record's order (diagram, photograph, manual page,
  PDF, then notes, 27.1). Fixed order today; the
  manual page carries page movement in the column and
  the manual page and PDF rows carry the expand act;
  the diagram and photograph rows carry no expand act.
  No form switch stands on any standing face.
- The fallback assembly, for a node without a
  depiction: the set as cards in the stage, fixed as
  an assembly; a card opens into the stage by its
  expand act (hybrid S3 and S9 standings).
- The gallery cell: the type's rendition, fixed (all
  21 cells of PL5 and PL6 carry an SVG rendition, no
  image element). A photograph stands in a cell only
  where media mappings carry one for the type; none
  do, per the carriage probe below.
- The Panel stands in no cell: it records Depiction
  as data and carries no depiction.

Pack carriage, probed this round: motor-t's media
mappings carry 914 assets, manual_page 913 and pdf 1,
no photograph asset of any kind (photo_stand_in false
on every asset and mapping); eaf carries 22 assets,
diagram 12 and plate_raster 10, its evidences
relations resolving to plate_raster documents;
common's assets and mappings stand empty;
generic-structures carries no media-mappings file.
No pack carries a photograph as mapped media for any
vehicle, item, or gallery type. Meshes and renditions
stand as sections 26.5 and 28.1 censused them (422
OBJ over 212 unique models; every motor-t archetype
carries a mesh reference and an SVG rendition into
common).

### 30.2 The contested standings, graded

(a) The place mini's form. Four candidates over the
shell-level standing over a both-forms place (the
motor pool as designed; faces D1 to D5, D8):

- Independent, the mini's own switch (D1, D2): the
  mini carries the mode switch in its head, in the
  kit's seg slot the standing CSS already prices
  (.vx-mini-head .vx-seg, margin-left auto), present
  only where the place carries both forms. D1 stands
  the mini at plan (2D on) while the stage's switch
  stands at 3D over the shell; D2 flips the mini alone
  to the scene (3D on), the stage unmoved. Stands, and
  is the rule (30.3). The independence attack fails on
  the faces' own naming: each switch stands on its
  subject's surface with its subject named beside it
  (the place in the mini's head, the shell in the
  stage's tab), which is section 26.5's presence
  principle applied one level up; the Panel in D1
  records both forms (Depiction: Scene, Plan). The
  default is the plan: it is PL11's standing form, and
  the form whose zone ring carries the mark legibly
  at mini scale (the scene miniature drops the stage
  drawing's label layer; D2's caption owns it).
- Slaved to the stage's mode (D3): falls on three
  grounds, all verified. Subject mismatch: at shell
  level the stage's mode is the shell's, the mini's
  subject is the place; slavery couples two subjects'
  display states with no shared datum. Incompleteness:
  at the drilled levels no stage mode stands over the
  place at all (D5's stage at the wheel carries zero
  stage-mode elements, measured), so the rule has no
  referent exactly where the place mini does most of
  its standing. Standing-face incoherence: PL11 stands
  today with its stage at 3D and its mini carrying the
  plan projection, which slavery would have to call a
  defect in a face the record already ratified.
- Fixed to the primary form (D4): falls. A both-forms
  place's scene form stands carried and no act on the
  mini reaches it while the mini remains the mini;
  this is section 26.5's candidate (b) fall one level
  down. The swap act is a route to the place's stage
  form only at the price of the stage's subject, and a
  route that surrenders the stage is not a mini-scale
  route (the qualifier C5's grounds carry, applied
  here on the critic's P3 note).
- A switch on every depiction mini (D5): falls, on
  more evidence than its commission offered. Grammar:
  D5 stands the place mini at plan beside the shell
  mini at 3D inside one diagram-form strip; the strip
  reads as one cascade rendering and the mixed forms
  break that reading in the candidate's own drawing.
  Budget, demonstrated on the candidate's face (the
  critic's P2 beyond the offered grounds): D5's shell
  mini head carries its name, the seg at 54, and a
  swap shrunk to 24 against 28 everywhere else in the
  round, its head compressed to 29 against 33, and no
  hide act at all, although standing track minis carry
  swap and hide both; with a longer track name (the
  Powerpack class) the seg, both acts, the name, and
  the gaps exceed the 182 inner width. The candidate
  pays for its switch out of standing acts. Dead
  switches: most levels carry one form (30.1), where a
  per-mini switch stands dead under the section 25
  law. The deeper minis' standing under the rule is at
  30.3: they render their level's standing mode state,
  and the swap act is their route to the stage's
  switch.
- The corner overlay (D8): the stage's corner form
  transplanted onto the mini's depiction. Falls on
  measure: the switch (62 by 28.9, 1,791 px2) stands
  wholly inside the depiction box (182 by 141 after
  the box cure, 25,662 px2), an overlap of 7.0 percent
  covering the plan's lower-right zone blocks. The
  asymmetry ground holds: the stage's corner
  frequently stands over empty drawing, while the
  mini's depiction is data to its edges at 184 wide.
  The head home covers nothing.

The winner's priced condition (the critic's P2 on
C10) and its cure: as first built, the mini's height
followed its form's aspect (plan 174.9, scene 156.3
at 184 wide, a delta of 18.6), departing from the
one-size rule of 29.2 and risking the top-edge
misalignment that rule cured. The cure takes the
condition's second branch: the place mini stands in
the fixed 184 by 176 box in both forms, the depiction
meet-fitting entire inside it (the plan at 182 by
139.9 natural, the scene at 182 by 121.3, neither
cropped), and the flip moves nothing but the drawing.
Re-measured on the cured faces: every mini in
viewer-depict.html measures 184 by 176, D1 and D2
identical boxes, D5's two minis top-aligned. The
one-size passage in the spec stands unamended.

Form unity, stated at the level the evidence supports
(the critic's P3 on C10): one switch form, the
two-icon segmented pair, the same icon order (3D
perspective, then 2D plan), the same tooltips, the
same is-on dress, at the stage corner, the mini head,
and conditionally the gallery head. Unity is at pair,
glyph, tooltip, and dress level, not box level: the
stage pair measures 62 by 28.9 in its corner chrome;
the mini-head pair measures 54 by 20 under the kit's
own head sizing (.vx-mini-head .vx-seg button,
padding 2px 6px). Each home carries the pair at its
own surface's sizing.

(b) The shell face's media column. One contrary
candidate (D6): a kind switch in the column's head
promoting the photograph to a lead slot at display
size, the diagram demoted to a row. It falls on
structural grounds, and no part of it survives:

- The column's order is the pack record's authority
  order (24.3, 27.1), not user state; a lead toggle
  re-orders the set by display state, against the
  rule the notes round just restated for the same
  surface.
- The lead slot makes the column a second stage in
  miniature: a set member stands at display size in a
  surface whose standing is the set as rows, beside a
  stage already holding the node's primary depiction.
- The switch's scope misstates the set: its two
  positions cover the two depiction kinds, while the
  column's document kinds (the manual page, the PDF)
  can never take the lead the switch implies; they
  are not depiction forms.
- The form choice the operator actually has over a
  node's depictions already stands where it belongs:
  at the stage, by the mode switch where the node
  carries both forms (26.5). The column is not a
  second home for it.

One ground offered for the standing disposition fell
in grading and is corrected here (the critic's P2 on
C7): the claim that every row already carries its
route to the stage is false as drawn. Only the
manual-page and PDF rows carry an Open in stage act
(18 instances in viewer-hybrid, two per state, both
on those kinds); the diagram and photograph rows
carry no expand act, and the photograph row, the very
form D6 promotes, has no stage route on the standing
faces at all. The disposition does not depend on the
struck ground: the diagram's route is its standing as
the node's own depiction form at the stage, and the
column's document rows carry the expand act the set
needs. Two drawing defects on the candidate's own
face were cured before this grading closed (the
critic's second P2 on C7, and a duplication): as
first built, D6's stage stood at the shell in 3D
with no corner switch, silently spending the section
26.5 control, and the photograph stood twice, in the
lead slot and again as the first row. Cured on the
face and re-measured: the stage carries its corner
switch (3D on, in stage), the photograph stands once
(the lead slot), the rows read SVG diagram, Manual
page, PDF manual. The candidate falls on the
structural grounds above, not on its drawing.

(c) The gallery cell. The rendition-versus-photograph
question is dormant for every standing pack: the live
set is empty (30.1's carriage probe), so no face draws
it, and drawing one would front a switch with no live
cell, against the section 25 law this round applies
everywhere else. The conditional form stands as a
rule for the carriage that would wake it (30.3),
graded on its consistency: one switch in the gallery
head beside the density control, the display-state
home the density control already establishes;
flipping every both-form cell together does not break
a grammar, because gallery cells are independent
per-type cells whose depictions already differ per
type, unlike the strip's one cascade rendering (the
C5 distinction, and it holds). The trigger is stated
per place, computed over the place's types at the
place's pack (the critic's P3 on C8).

### 30.3 The rule that lands

Restated into spec/frontend.md (the cascade passage,
the media passage, the gallery passage, the place
level passage):

- The place mini carries the mode switch in its head
  where the place carries both depiction forms, and
  nowhere else: a 3D-only place's mini stands in the
  scene form with no switch (D7), a 2D-only place's in
  the plate, a depiction-less place's in the name
  form. The switch is the stage's own two-icon
  segmented pair at the head's sizing, tooltips naming
  the forms. Its default standing is the plan form.
- The mini's form is the viewer pane's display state,
  the mini's own value: it is not the stage's mode,
  it is not written by the stage's switch, and
  flipping it moves nothing on the stage. The stage's
  mode over the shell and the mini's form over the
  place are two subjects under two switches (D1).
- The mini stands in the fixed 184 by 176 box in both
  forms; the depiction meet-fits entire inside the
  box. Below shell level the place mini keeps its
  switch (it remains the place's only standing
  surface through the drill); the deeper minis carry
  no switch: each renders its level's standing mode
  state, the form the level stood in when it was the
  stage's subject, and the swap act is the route that
  brings a level to the stage, where its switch
  stands.
- The media column carries no form switch, at the
  shell or any other node. Its order is the pack
  record's authority order. A node's depiction-form
  choice is exercised at the stage alone.
- The gallery: where a type carries both a rendition
  and a photograph in media mappings, the gallery
  head carries the form switch beside its density
  control, standing only when at least one of the
  place's types carries both forms, and every
  both-form cell flips together; single-form cells
  are unaffected; the value is the gallery display's
  own display state. No standing pack carries the
  pair for any type, so the switch stands nowhere
  today.
- The place-level stage switch stands confirmed as
  section 28.3 built it (one switch in each both-forms
  state, none elsewhere); this round's census
  re-verified the count independently, and the mini
  work contradicts none of it.

### 30.4 Grades and falls standing

Clean-context Challenge critic, claim families C1 to
C10: 8 standing, 2 standing with a convicted ground
or a priced condition (C7's expand-act ground, struck
and corrected at 30.2(b); C10's one-size condition,
cured by the fixed box at 30.2(a)), 0 fallen, 0
unattacked. Falls standing at the round's close: D3
(slaved), D4 (fixed primary), D5 (per-mini switches),
D6 (the column lead toggle), D8 (the corner overlay),
each retained on the face as graded evidence, uncured
in the respects that convicted them; D6's two drawing
defects stand cured and re-measured, its fall resting
on the structural grounds. Behaviour beyond static
proof (the flip itself, display-state persistence
across a view save) stands ungraded under the
standing deferral. Faces: viewer-depict.html (D1 and
D2 the winner standings; D3 to D8 the graded
candidates).

### 30.5 Findings for the coordinator (named, not cured in this round)

The places face's minis lag the standing mini rule on
two counts, measured this round on viewer-places.html
itself: PL11's place mini measures 208 by 193.4 and
PL12's three minis 208 wide, against the one-size
rule's 184 by 176 that section 29 cured on the strip
faces; and PL12's deeper minis carry the swap act
alone, no hide act, against the mini rule's swap and
hide (the strip faces carry both since 29.4). The
critic recorded the same lag as a census gap against
this round's coverage. Both are the places record's
own cure to make; the depict faces carry the minis at
the ruled size and are not evidence either way about
the places face.

### 30.6 Cure of the places face's mini lag (the 30.5 finding, cured)

The 30.5 finding is cured on viewer-places.html, in
place: geometry and head form only, and no section 28
verdict moves (the availability matrix, the gallery,
the resting rule, and the drill standings stand as
graded). The defect as measured on the standing face:
PL11's place mini 208 by 193.4; PL12's three minis
208 wide, at 121 (the name form) and 153.8 high,
against the one-size rule's 184 by 176 (29.2); PL12's
deeper minis carrying the swap act alone, against the
track mini head form of swap and hide (29.4); and no
mini head on the face carrying the mode switch that
30.3 stands in the place mini's head where the place
carries both forms.

The cure: the size stands in the one base rule, 184
by 176 as a flex column (the head takes its own
height, the depiction body the remaining 141), and
the tablet width override is deleted as spent, the
size now standing in the one rule at both widths.
PL11's place mini head carries the mode switch in
the seg slot, the stage's own two-icon pair at the
head's sizing, plan on as the mini's standing form,
beside the swap act. PL12's M31 and Powerpack heads
carry the hide act beside swap. PL12's place mini
keeps the swap act alone: its place carries no
depiction form to switch, and the hide act stands on
track minis only. The name form fills the fixed
box's body in place of its standing 86.

Cured measures, DOM-verified at desktop (1440 by
900) and tablet (768 by 1024): every mini on the face
measures 184 by 176 at both widths, heads 33,
depiction bodies 182 by 141, each depiction
meet-fitted entire inside its box (the PL11 plan at
182 by 139.9 natural; the PL12 thumbnail derivations
at 182 by 105; neither cropped). PL12's strip
recomposes at the cured size: 568 wide at desktop,
both track minis whole, no scroll standing (client
and content both 376); at tablet the scroll region
stands at 214 client against 376 content, as before
the cure. Captures re-shot at 2x for PL11 and PL12;
the winner copy is byte-identical to the cured face
and the full-face capture is re-shot.

## 31. The read-only display slate: charts, the dashboard, readiness, the MMP board, print

The slate ran as one round over five surfaces, each
with parallel candidates and clean-context Challenge
grading. The first slate lane's five ungraded faces
(charts-a, dash-a, readiness-a, mmp-a, print-a) were
adopted as candidates with no incumbency credit; a
competing candidate per surface was built against
each (charts-b, dash-b, readiness-b, mmp-b, print-b),
and the slate graded the pairs. Grades are the
critic's; cures landed on the winning faces in the
section 23.8 form and stand on re-measures stated
here, not on a second critic pass. Landing basis:
direct local reads and git-over-SSH.

### 31.1 The feasibility ledger (shared)

Every charted measure was cross-checked across the
slate's faces. Readiness by state 51/5/2/2 sums to
the fleet 60 and to the archetype sum; service due
4/3/5/48 sums to 60; ERO deadline severity 1/2/2
sums to the 5 EROs open; awaiting parts by system
sums to 9, the readiness strip's awaiting order;
shortfalls by class 9/6/5/3 sums to 23, the
readiness matrix's grand total with every row and
column sum exact; population by FSC group and
condition by status each sum to 528, the readiness
strip's total items. Located-ness by place stands
as served rates (96/91/88/93/84/77 percent) with no
denominators served; it contradicts nothing on the
faces and reconciles against nothing, stated as
its standing. Last verified by place carries its
age buckets consistently on every row. No measure
was dropped for a missing derivation; the two
inventory gaps are tiles, not data (31.2).

### 31.2 Charts: B wins (A 74, B 82)

The inventory stands at ten charts on both faces:
readiness by state, service due, archetypes, ERO
deadline severity, shortfalls by class, population
by FSC group, awaiting parts by system,
located-ness by place, last verified by place,
condition by status. Two inventory gaps stand
against both faces (P2): readiness rate and waivers
stand nowhere as chart tiles, only as strip
figures. The rate is frontend arithmetic over served
counts and needs no backend leg; a waivers tile
stands on the served count. Both are open design
items carried in the spec's Charts passage.

A carried the customization axis: a form switch on
every tile (bar, pie, stacked as icon standings)
with honest form sets, measured across all 26
frames. Pie stands on exactly the eight
part-to-whole datasets, located-ness carries bar
and stacked only, last verified carries no form
group; inadmissible forms are absent, not greyed,
and no disabled control stands anywhere on the
face. That leg stands for A. A falls on control
standing: in every standing the active form is
implied by density (Detail reads bar, stacked on
readiness; Summary reads stacked), so bar and
stacked are the section 19 density forms restated
as a second control, and under the section 25 test
only pie is an independent choice, priced nowhere
in the spec for these datasets. B carries exactly
the ratified forms, its Detail and Summary bodies
matching the dashboard's tile forms chart for
chart, and wins. The deciding condition stands in
the spec: if a pie form is priced for part-to-whole
fleet data, A overtakes, because B cannot reach pie
at all.

Shared falls and their dispositions. Summary does
not reduce on located-ness and last verified (the
Summary body is the Detail body narrower): stands
as a fall on the winner, a build obligation named
in the spec. The advanced layer (group by,
stacking, sort) stood open in flow on both faces,
cutting the chart legend at the tile's bottom edge,
with no opener act in any closed standing: the
layer frame is removed from the winning face, and
the layer returns only in the spec's stated form
(opener act, closed default, legend never cut).
Frame 22 was byte-identical to frame 0 on both
faces: removed from the winner. The selection
standing restates its bar values in a legend on the
same tile (P3): stands on the winner as a named
fall. The stacked form's glyph is a list icon named
only by its tooltip (P3): stands.

The winner is charts-b, cured as above: 24 tiles
standing. Winner copy charts.html; captures
charts-s1 to charts-s13 at 2x.

### 31.3 The dashboard: A wins (A 78, B 58)

One P1 stood against both faces on a shared
fixture: at Desktop Detail, service due plotted
0/0/1/1 and ERO severity 1/1/0, contradicting the
same faces' tablet standings (4/3/5/48; 1/2/2), the
strip (60 vehicles, 5 EROs open), and the charts
faces, with no standing scope to explain a
two-vehicle subset. Cured on the winner from the
face's own tablet standings: Desktop Detail now
plots 4/3/5/48 with bar widths 7/5/8/80 percent of
the fleet scale, and 1/2/2 with widths 20/40/40,
re-measured on the cured face.

A stands on composition: the stat strip over the
uniform tile grid is the section 19 ratified form,
at desktop, tablet, and empty standings. A falls
(P2): the empty standing is a zeroed strip and grid,
not the roster's absence form, and its tiles carry
density segmenteds the populated standings' tiles
lack; both stand as named falls with the absence
form owed at build. A falls (P3): the NMCS strip
card's sublabel names awaiting parts with no count,
where every sibling sublabel carries its number
(the count 9 is served on the slate); stands.

B falls on fact loss (P2): removing the strip
removes waivers, EROs open, vehicles, and awaiting
parts entire, facts no legend on the face carries;
the composition idea (facts only in tile legends)
is not met by its own face, because four served
facts have no tile to live in. B falls on coverage
(P2): one standing of the commissioned three. B
stands where claimed: readiness full width, no
strip tax. The winner is dash-a, cured of the P1.
Winner copy dashboard.html; captures dashboard-s1
to dashboard-s3 at 2x. The 340 reduction standing
stands on neither face; section 19 prices it and
the slate does not stand it, recorded as a coverage
gap.

### 31.4 Readiness: A wins (A 80, B 62)

The matrix reconciles entire on both faces and the
strip reconciles with the slate (31.1). A stands on
coverage: desktop Detail with the full matrix,
tablet Summary with the matrix collapsed to class
and total, and the empty standing. A fell (P2) at
tablet, where the strip silently dropped missing
status and damaged, four cards at 800 where six
stand at 1180: cured on the winner, the tablet
strip now carries all six cards in the desktop
order, re-measured.

B stands on the ordering axis at its one standing
(matrix first, strip demoted below), and falls on
coverage (P2): one standing of three, its claim
exercised at exactly one state. The critic's
condition is recorded: B's ordering with A's state
set and the strip intact below the matrix would
overtake; as stood, the win goes to the face that
evidences its claims at every commissioned state.
The ordering itself is not adopted: the strip-first
form stands, and B's matrix-first form stands as
the priced alternative on this record.

Shared falls. The class, bay, and FSC facets stand
as native selects in a standing row on both faces,
against the adopted filter form (one filter act on
the display's title line, facets in the overlay):
they front real choices and fall on form (P2); the
overlay form is a build cure owed, stated in the
spec. Shortfalls 23 stands three times on one face
(strip card, shown badge, matrix total; P3): the
shown badge is the priced filter member, and the
spec carries the one-home obligation for the strip
card and the matrix total. The winner is
readiness-a, cured as above. Winner copy
readiness.html; captures readiness-s1 to
readiness-s3 at 2x.

### 31.5 The MMP board: A wins (A 84, B 55)

The task set is identical on both faces: the same
12 tasks, ids, titles, and due dates. The bar acts
stand on both (add task, import, export, icon form
with labels), composing with section 27's
disposition; the board's write side is the pane
designed there, and status moves stand as simple
entry in place under the behaviour deferral.

B falls (P1): its overdue column mislabels its
contents on the face's own evidence. At the
standing date 2027-01-01, three of its four overdue
cards are due 2027-01-02, 2027-01-03, and
2027-01-06, not yet due; only MMP-1043 is past due,
and the face's own marks agree against the column
(only MMP-1043 carries the overdue dot inside it).
B falls (P2): status, the board's primary workflow
fact, stands nowhere as text; in progress and hold
parts are indistinguishable except through the warn
dot whose legend entry names two facts. B falls on
coverage (P2): one standing, its calendar switch
fronting a calendar standing the face never shows.

A stands: status groups are the board's native
statuses with counts 3/3/2/2/2 summing to the bar's
12; the one past-due task carries its overdue dot
inside hold parts, the mark doing cross-group work;
board, calendar (January 2027, today marked, all 12
tasks placed by date), and tablet standings stand.
Shared fall (P2): the health legend's warn entry
keys one mark to two facts (hold, high priority) on
both faces; the spec carries the mark split as a
build obligation. Done cards carry the ok dot
inside the done column, the mark restating its
grouping (P3): stands. At tablet the board scrolls
horizontally with columns fixed; the painted
scrollbar's perceptibility is unmeasurable in
headless captures and stands as a build-stage
obligation, not a conviction. The winner is mmp-a,
uncured (no P1 stood against it). Winner copy
mmp-board.html; captures mmp-board-s1 to
mmp-board-s3 at 2x.

### 31.6 Print: B wins (A 70, B 84)

Content is identical on both faces and reconciles
with the slate (records 528, assets 301, vehicles
60, FMC 51, readiness 85 percent, shortfalls
computed 9/6/5/3). The damaged row's computed 6
against imported 5 is a labelled two-source
difference inside the packet's own discrepancy
subject, not a face contradiction.

B stands on composition: a packet index first, then
each document on its own ground (five grounds in
the DOM), so each document is taken out of the
packet whole. A carries all four documents inside
one ground; the sheets render as separate cards but
the ground is continuous, and no document leaves
the packet without cutting it. B fell (P2): the
index's four summaries each closed with the
standing tail "as served", standing text repeated
across siblings at bar zero: cured on the winner,
the four tails removed, re-measured (zero
occurrences stand). B's price is recorded: the
index is a full ground carrying four short entries
and nothing else, paid once per packet. Shared
fall (P3): table heads do not sit over their
right-aligned values in the shared document
template; no value is clipped or ambiguous, and
the form stands as a named fall on the winner. The
winner is print-b, cured as above. Winner copy
print.html; captures print-s1 to print-s5 at 2x.

### 31.7 Falls standing at close

The advanced layer and the pie form (31.2, the
spec's stated return conditions); Summary reduction
on located-ness and last verified; the readiness
rate and waivers chart tiles; the dashboard's
absence-form empty standing and its 340 reduction;
the readiness filter overlay cure and the shortfalls
one-home obligation; the MMP health mark split;
table heads over values on the print template and
the readiness matrix. Behaviour (chart selection
propagation, form persistence across a view save,
the board's status moves) is ungraded under the
standing deferral. The losing faces stand in the
plan folder as graded evidence, uncured.
## 32. The rail dedupe and the face-wide fact census

### 32.1 The finding and the miss's mechanism

The owner's finding, with his capture of the PL11
standing (2027-01-01 22:17 EST): the Panel's
datasheet row, the selected item's name with its
fact pairs (Location, Depiction, On hand,
Readiness), repeats text the face already carries,
the Status Bar stands at the bottom rail regardless,
and the row itself clips at the right in his
capture. His direction: most of that row goes to
the bottom rail, freeing the space. A second
direction the same evening extends the cure
estate-wide: no standing reference face keeps the
pattern.

The miss's mechanism, stated plainly: no round ever
ran a face-wide fact census. The critics graded
within surfaces, one surface's claims at a time, so
a fact standing in two surfaces' regions stood
outside every claim set. The control census (25)
counted controls, not facts. The composition rounds
assembled two winning forms, the Panel row from the
selection-strip line and the path-bearing Status
Bar from the frame line, and graded the assembly as
arrangement; each part was honest in its own round
and the duplication lived between them. The cure
below carries the census that was missing, and 32.8
stands it as a grading leg.

### 32.2 The Panel-row census

DOM-measured on the standing faces, every state of
viewer-hybrid, viewer-strip, viewer-places,
viewer-depict, and the notes states of
notes-write: the Panel row's facts, each against
every other region of its face (the Status Bar, the
locator trees, the cascade crumbs, the side column's
datasheet card, the stats band, the frame tabs).
Three classes:

- Duplicated: the identity. The Panel's label
  restates the Status Bar path's last segment in
  every selection state, and the name stands again
  as the locator's selected row and the frame tab.
  The path, the crumbs, the tree rows, and the tabs
  are structural namings (32.5 narrows the exemption
  and prices what it covers); the label is a
  restatement and drops. The Part of pair drops on
  the same ground: the parent it names is the path's
  second-to-last segment.
- Movers: Location, the Depiction form, On hand,
  and Readiness. As fact pairs about the selection
  they stand in the Panel and, in the places and
  depict faces, again in the side column's datasheet
  card (Location, Readiness) and the stats band
  (Readiness, as a per-selection card at PL11); in
  the hybrid and strip faces On hand stands again in
  the parameters card. No other region states them
  as the selection's headline. They move once, to
  the rail (32.4), and every other fact standing of
  them is dropped in the same act.
- Panel-only: the record pairs. Systems, the ERO
  reference, the Media count, the Kit kind. They
  stand nowhere else on their faces. The line and
  its ground: the rail carries the selection's
  headline, the facts that say what is selected,
  where it stands, in what form it is shown, and its
  readiness; the datasheet card carries the record,
  the pairs that describe the thing itself. The
  record pairs move to the side column's datasheet
  card, the datasheet's standing home in this family
  (the data-a form), and stand there once.

Two source disagreements the census exposed, named
rather than silently resolved: the strip face's
parameters card carries On hand 3 for Hub bolts
against the Panel row's 2, and the hybrid S12 card
carries On hand 1 against its row's 2. The rail
takes the row's value in both cases (the selection
strip is the selection's headline statement; the
card pair drops either way), and the disagreement
stands on this record as study-data debt in the
faces' source data, not as a design question.

Place selections carry a different row, and the
census reads it separately: the place's identity
(duplicated, as above); Population and the FMC
aggregate, which the stats band already carries
(Vehicles, FMC) and the datasheet card repeats as
its Population pair; the Depiction availability
pair, which the stage fronts (the mode switch where
both forms stand, the stage's own form where one
stands); the Display pair (Gallery, Membership
sheet), which the stage's standing itself states;
and the Frame pair at PL4, which the stats band's
Bays card already carries as its badge. Every place
fact in the row is carried elsewhere on its face;
no place fact needs the rail.

### 32.3 Candidates and grading

Candidates stand in viewer-rail.html: R1 (PL11
under the full dedupe), R8 (PL11, facts-first rail
order), R3 (the hybrid wheel under the dedupe), R2
(the wheel under a shrunk Panel, the band at 44
carrying the record pairs), R4 (PL1 with no rail
segment), R5 (PL1 with a Depiction segment and the
card kept in part), R7 (PL9 resting). Clean-context
Challenge grading (harsh_ui_critic, Level 1, the
critic's own DOM probes at both widths; the verdict
stands at the lane's critic-verdict.md): nine claim
families, none standing clean, two standing with
conditions (rail capacity, findability), seven
fallen as first built. The falls that shaped the
cure:

- The shrunk Panel (R2) falls on duplication on its
  own face: its strip restates Depiction and the
  NMCM badge the rail also carries, and R3 dominates
  it on the same specimen (the card carries Systems
  and ERO without a band, the full 96 frees, nothing
  overlaps). R2 is dropped.
- Facts-first (R8) falls on positional instability:
  the bar path stands at x=69 in every state under
  path-first; under facts-first the segment (370
  wide) displaces it to x=451 in selected states
  only, for no measured gain in fit or findability.
  Path-first stands.
- R5 falls twice: its kept card carries zero unique
  pairs (32.4's line, misapplied), and its rail
  value joins two forms in one segment string under
  a label that names the current form elsewhere.
  Its one earning part, a place availability
  segment, is not adopted: the stage fronts
  availability, and a rail text would be that fact's
  second standing in text form.
- The card-retirement line as first applied falls
  three times (32.5, cures 1 and 2).
- The space claim falls on its tablet leg as first
  stated (32.6).
- The resting candidate (R7) falls as first built
  (32.5, cure 2).

### 32.4 The winning disposition

One disposition, applied per selection kind:

- The Panel band retires on the viewer faces. No
  selection state in viewer-hybrid, viewer-strip,
  viewer-places, viewer-depict, or the notes states
  of notes-write carries the band; its 96 goes to
  the middle band (32.6).
- The Status Bar gains a selection segment when a
  selection stands: the headline facts as labeled
  segments after the path, in the row's standing
  order (Location, Depiction, On hand, Readiness;
  the segment carries the facts the selection's row
  carried, so a state whose row had no Readiness
  carries three). Each fact is its own element with
  its label; no string joins facts. The identity is
  not re-added: the path carries it. At no selection
  the bar stands exactly as before.
- The bar's path splits into an ancestry element
  and a leaf element. The ancestry is the rail's one
  shrinkable element (min-width 0, ellipsis); the
  leaf, the pack span, and the right element never
  shrink or wrap. This is the yield order's first
  step, built (32.5, cure 5).
- Item selections (shell level): the datasheet card
  stands reduced to its Item pair in full form,
  where the card's other pairs all discharge (the
  PL11 and depict form). Where the card carries a
  further unique pair it keeps it (PL6 keeps Type;
  PL12 keeps System, its Part of, Location, and
  Depiction pairs discharged to the path and the
  rail).
- Component selections (the hybrid and strip
  drills): the parameters card drops its On hand
  pair and gains the record pairs the Panel held
  (Systems; the ERO reference as a pair, its badge
  form retired with the band; Media and the Kit kind
  as pairs on the fording states).
- Place selections: no rail segment stands. The
  datasheet card retires (every pair discharges:
  subject and pack to the bar, Population to the
  stats band, availability to the stage, Display to
  the stage's standing, Frame to the stats badge).
  Negative availability (PL3's Plan: None, PL4's
  Scene: None) stands as the matrix already rules
  it: no mode control stands in a single-form cell,
  and the missing switch is the record; no text
  restates it.
- The stats band drops its per-selection Readiness
  card where the rail takes Readiness (PL11, PL6,
  the depict drills); its population cards stand
  untouched.
- Resting: the datasheet card stands reduced to its
  Selection: None pair (32.5, cure 2); the rail
  carries no segment; rest reads from a place
  selection by that pair, where a selected place's
  card does not stand at all.
- The notes faces (W1 to W6) take the same form:
  the band retires, the rail segment stands, and
  the face's own data card drops its On hand and
  Location rows, gaining the Media row on the
  fallback states. On the MMP states the band
  stands (its content is the board's summary, not a
  selection datasheet) and only its label drops on
  W11 and W12, where the label restated the board
  name the bar's path already carries.

### 32.5 The verdict's falls, cured

1. The Item pair (C2, C7). The PL11 card was
   retired on the ground that its pairs all stand
   elsewhere; its Item pair stands elsewhere only
   shortened (the make, AM General, appears nowhere
   on the first candidate). A pair stands only in
   its standing form; a shortened standing is not a
   standing. Cure: the card stands reduced to the
   Item pair (32.4). The rule the cure adopts is
   stated for the census leg: form is part of the
   fact.
2. Selection: None (C8, C7). The first resting
   candidate retired PL9's card entire, losing the
   Selection: None pair and leaving the resting rail
   indistinguishable from a place selection's. Cure:
   the card stands reduced to the Selection pair.
   The other leg of the fall, the Panel's
   no-selection label, retires with the band: the
   resting rule at 28.6 is restated to the cured
   form (the datasheet carries Selection: None; no
   Panel stands; the rail carries no segment), and
   the spec's resting passage is restated with it.
3. The structural exemption, narrowed and priced
   (C1). The exemption as claimed covered the
   crumb's lot segment and the places tree's
   selected row, which restate the rail's Location
   value verbatim. The exemption stands narrowed:
   it covers names borne by navigation elements as
   their own identity (tree rows, crumb acts, path
   segments, frame tabs), because a navigation
   element's text is its act label or its node's
   name, not a statement about the selection. Under
   the narrowed exemption the crumb segment and the
   tree row stand as priced restatements, named
   here: the price is one repeated place name per
   selected state, paid for the path's and the
   tree's navigability. Fact pairs (a label and a
   value presented about the selection) are never
   exempt, and after the cure no fact pair stands in
   two regions on any cured face.
4. The tablet space leg (C3). As first stated the
   claim read on both widths and falls at tablet:
   the stage measures 340 high standing and cured,
   0 of the 96 reaching it. The claim is narrowed to
   what the measures support (32.6): at desktop the
   96 lands on the stage entire; at tablet it lands
   as editor column length, the tablet stage's
   height being its own standing rule. No stage rule
   was changed to buy the claim.
5. The yield order (C4). As first built, nothing in
   the candidate yielded; the specimen merely fit,
   and at 768 the fit was bought by the path and the
   pack span wrapping, growing the bar to 32. Cure:
   the ancestry yield is built (32.4), the pack span
   and leaf and right element are fixed against
   shrink and wrap, and the bar now holds 26 at 768
   in every cured state, the wheel ancestry
   ellipsizing 107 to 68 to pay for it. The claim is
   narrowed to the measured form: at the standing
   widths the fullest cured state (the wheel: pack,
   four-segment path, four headline segments, Day)
   fits with the ancestry yield as its only
   expenditure. The further yield steps (Location,
   then Depiction, where a mode switch fronts it;
   On hand and Readiness never yield, having no
   other home) stand as the build obligation for
   below-standing widths and longer data, stated as
   obligation, not as face behavior.
6. The R5 segment (C9). Not adopted (32.3). The
   availability label and the current-form label are
   never shared: the rail's Depiction segment names
   the current form only, and availability stands at
   the stage.

### 32.6 The space account (29.6 restated)

Section 29.6 assigned the Panel interior's 58.7 to
60.8 dead pixels to the datasheet expansion's home
in the Panel, on the named premise that if the
expansion did not home there, the assignment
collapsed. It collapses: the datasheet's home in
this family is the side column's card, and this
round retires the band entire. The assignment is
restated: the whole 96 (the row's height and the
interior together) is freed to the middle band.

Measured, cured faces against standing, desktop
(1440 by 900): the editor column grows 738 to 834
in every full-retirement state, and the stage takes
the whole gain (PL11 804 by 506 to 804 by 602; the
wheel 804 by 528 to 804 by 624; PL1 and PL9 804 by
506 to 804 by 602; the depiction rect equals the
stage rect in the measured states). Tablet (768 by
1024): the editor column grows the same 738 to 834;
the stage stands at 340 before and after, its
height rule untouched, and the freed length lands
in the column (the side column's tree and card
column take it). The Status Bar holds 26 at both
widths in every cured state (32.5, cure 5).

### 32.7 The face-wide fact census

Every standing face censused (region-tagged leaf
census, DOM-measured; duplicates judged by
referent, not by string). The Panel-row class is
32.2. The remaining convicted classes, each with
its disposition:

- Population (place states): the Panel pair and the
  datasheet card's Population pair drop; the stats
  band keeps the fact. The gallery head's count at
  PL5 stands: it is the display's scope line under
  the place's head, ruled at 28 as the gallery's
  count form, a ruled standing and not a
  restatement. Marked kept, with its ground.
- The Frame pair (PL4): drops from the Panel; the
  stats band's Bays badge keeps it.
- Pack identity: the titlebar badge and the bar's
  pack span both stand (the window's pack chip and
  the bar's pack component, distinct elements by
  role); the datasheet cards' Pack pairs drop with
  the retiring cards.
- The readiness token collision: NMCM stands in the
  rail as the selection's readiness and in the stats
  band as a population category label. Different
  facts, one code, no qualifier on either standing.
  Named finding, not cured: each standing is
  qualified by its own region's form (the rail's
  Readiness label; the band's card set, which is
  counts throughout), and a distinguishing form is a
  design decision for a later round. Marked
  design-decision.
- The notes MMP states (W7, W8): the Panel
  summarizes the write pane (its label restates the
  pane's head; its pairs restate the pane's fields).
  Not this round's pattern (the bar carries the
  board, not the task, so the row's precondition
  fails), and the pair is the MMP write surface's
  own form from 27. Named finding with its proposed
  home (the pane head keeps the task identity; the
  Panel label is the frame's statement of the task
  standing in the pane), marked design-decision for
  the MMP line.
- The sheet faces: the frame head's summary figures
  (Lines, Allocated, Short, Overlap) stand once;
  the body's rows are those figures' substance, not
  restatements. Clean.
- The dashboard tiles face: no cross-region
  duplicate convicted; tile heads name their own
  tiles. Clean.

Per-face marks (cured, clean, named-gap):

| Face | Mark | Basis |
| --- | --- | --- |
| viewer-hybrid | cured | 12 states under 32.4 |
| viewer-strip | cured | T1, T3, T4, T5 cured; T2 named-gap |
| viewer-places | cured | PL1 to PL6, PL8 to PL12 cured; PL7 named-gap |
| viewer-depict | cured | D1, D2, D7 cured; D3 to D6, D8 named-gap |
| notes-write | cured | W1 to W6 cured; W11, W12 label cured; W7, W8 design-decision; W9, W10 named-gap |
| sheet-a, sheet-b, sheet-c | clean | no Panel or Status Bar stands; head figures stand once |
| tiles-gallery | clean | no Panel or Status Bar stands in its frame; no convicted pair |
| mockup-hybrid-final | named-gap | the frozen canonical face; its bar carries no selection path and its Panel is the full datasheet of 15.11, not a summary row, so the disposition does not mechanically cover it |
| viewer-fallback | named-gap | a section 23 slate study face; its row's record pairs (Media, Kit) have no datasheet-card home on the face; the standing fallback form lives in the cured hybrid states S3 and S9 |
| viewer-states, viewer-m31, viewer-picking | named-gap | section 23 slate study faces; their rows carry record pairs (Torque, Members) with no card home on the face, so the row cannot retire without losing facts; not build references for the Panel |
| strip T2 | named-gap | record device under the legacy rule of 29; its graded evidence is not rewritten |
| places PL7 | named-gap | fallen candidate (named absence), retained as graded evidence |
| depict D3 to D6, D8 | named-gap | fallen candidates, retained as graded evidence |
| notes W9, W10 | named-gap | fallen candidates, retained as graded evidence; W10's Panel already stands empty |
| charts, dashboard, mmp-board, readiness, print | clean | checked on the winner copies: no Panel or Status Bar pair stands on any of them; the faces had not landed in the plan tree at census time, so no cure act stands in this landing for them |

### 32.8 The standing leg

A face-wide fact census is part of a face's grading
from this round on. Every displayed fact is counted
across all regions of the face, and a fact standing
in two regions is tabled with its two homes and a
disposition for one of them (a region keeps it, a
region drops it, or the standing is named priced
with its ground). Form is part of the fact: a pair
standing elsewhere in shortened form counts as not
standing. The leg stands in the spec's Text
discipline passage, whose form carries standing
method, and in this record.

### 32.9 Cure verification

Re-measured on the cured faces after landing the
disposition (the 23.8 form: cures stand on
re-measures, not on a second critic pass). No Panel
stands in any cured state (30 of 37 viewer-family
states carry no Panel; the 7 remaining are the
named-gap states of 32.7). Per cured state, the
headline values stand once as fact pairs, in the
rail; the Item pair stands in full form in the
reduced card; Selection: None stands in the resting
cards; the stats band's Readiness card is gone
where the rail took the fact. Geometry: 32.6's
measures, re-read on the cured faces at both
widths; the bar holds 26 at 768 in every cured
state with scrollWidth equal to clientWidth.
Captures re-shot at 2x for every cured state,
including the owner's PL11 state before (standing)
and after (cured) and PL11 at tablet; winner copies
byte-identical to the landed faces. The candidate
face viewer-rail.html lands with this section as
the round's evidence, its fallen candidates (R2,
R5, R8) retained uncured in it.

## 33. Count sessions and checklists: the combined working surface

### 33.1 The commission and the skeleton

The first act-carrying round. One skeleton, two standings: a
scoped header (what is being counted or checked, against which
standing record, by whom), the working grid (lines against the
record, entry in place), variance or completion surfacing as the
work proceeds, and the close as a named act in a standing footer
bar whose requirements stand as facts. Count sessions and
checklists are the skeleton's two instances. Departures are named
at 33.5 and 33.6, not smoothed.

Owner inputs carried into the round, all graded on the faces:
imported sheets can be count checklists (33.3); stored user info
carries the operator's identity (33.3); line-level quick acts and
lifecycle simplicity are first-class measures (33.4, 33.7); the
start is a graded surface of its own (33.3). The printable packet
and report document faces are not designed this round under the
owner's PDF deprioritization; their legs are named and priced at
33.8.

### 33.2 Candidates

Candidate A (ops-count.html, winner): list-first session home,
context-default start, field-first grid with quick acts, footer
close. Candidate B (ops-count-b.html, retained as graded
evidence): scope-first start, stepper-first blind grid, header
close. Clean-context Challenge critic: A 78, B 49. Axis scores
(A/B, of 10): start simplicity 9/3, line quick acts 9/4, blind
entry 9/6, lifecycle 7/5, entry friction 7/5, fact census 6/7,
close completeness 7/3, checklists 7/5, skeleton unity 9/6. B's
one axis win is the fact census; A's census falls were curable
form, B's wins were structural (a settings-first start, a stepper
that prices every clean line at its quantity, a close act that
performs two different steps under one label, sign-off editable
after signing). Falls of the winner cured at 33.9; falls standing
at close at 33.10.

### 33.3 The start, the imported sheet, and stored identity

The start account, counted on the faces (one act is one click,
one field entry, one stepper press, or one select choice):

| Start | Fields | Dropdowns | Acts to first line ready |
|---|---|---|---|
| From an imported sheet (Open as count) | 0 | 0 | 1 |
| From the open place (Open count) | 0 | 0 | 1 |
| From a checklist template, selection standing (Start run) | 0 | 0 | 1 |
| From a checklist template, no selection standing | 0 | 0 | 2 (the register pick, then Start run) |

Defaults do the work. The counter's identity comes from stored
user info and stands on the face (head, sign-off, Status Bar);
the date is served as a value; the scope defaults from the
standing context: the open place, the current selection, or the
imported sheet that prompted the start. A scope the context
cannot supply stands as the surface's own pick form (the places
tree at A9 for a new count; the register pick at A9 for a run
target), never a dropdown stack. Where count and checklist both
stand open from one source (A2), the choice stands as the two
cards' own acts, one act each; it could not be derived because
the place carries both standings and the record names no
precedence between them.

The kind rule: the sheet record's kind set gains count and
checklist. Kind is what a sheet's lines are for, and it travels
with the record through import identity; the session claims the
sheet, it does not reclassify it. A count sheet's lines are an
expected set (member rows in the expected role, qty_claimed the
expected quantity). A checklist sheet's lines are checks in
order (qty null). An inventory or shipment sheet is not offered
as a count: its lines are holdings or allocations, not an
expected set. A checklist template is a checklist sheet, whether
pack-carried or authored on the surface (A7); the template list
distinguishes the two standings in its dress (Pack, Authored).

Stored user info: the browser's local storage carries the
operator's name and initials and the surface's convenience
preferences. Nothing else stands there: no inventory data, no
session data, no line standings. Session state lives in the
StateStore (33.8). First run asks the name once (A0: one field,
one act; the initials are derived from the name on the face,
never a second field). Every later face carries the identity
standing with no entry act, and the sign-off is prefilled from
it. What stands when the stored identity is absent after first
run is the first-run form again; the surface never opens a
session under an unnamed counter.

### 33.4 Line acts and the grid

The counting grid (A3): Item, Expected, Counted, Variance, and
the line acts. The counted value stands once per line, in one
control: the kit QtyStepper whose centre is the entry field
(step it or type in it; one standing, two ways to move it). The
quick acts, counted on the faces:

| Case | Acts per line |
|---|---|
| Clean (counted = expected), As expected act | 1 |
| Clean run of uncounted lines, Mark all as expected | 1 for the run |
| Short or over, field entry | 1 entry |
| Short or over, stepper from expected | 1 press per unit |
| Zero, Count as zero act | 1 |
| Unlisted find | 3 (Add find, pick item, entry), then as counted lines |

Mark all names its extent on its face (the uncounted run it will
mark). Variance is a served derivation standing as the work
proceeds; an uncounted line stands visible as uncounted (its
mark, its empty field), never as a zero. A find is a first-class
line (its own mark, its own row dress), not an error state; at
close it carries a coded reason like any variance.

Blind standing (A5): a blind session carries no Expected column
and no Variance column; the As expected act and mark-all do not
stand, because both would leak the expected quantity. Field,
stepper, and the zero act stand; uncounted steppers stand empty
(the critic verified neither candidate leaks an expected
quantity: A's blind face removes the columns outright, and its
open face's stepper centres stand empty on uncounted lines after
cure). Comparison stands at close as a footer requirement fact.

### 33.5 The count session

Session home (A1): the session list first (state chip, progress
as counted of lines, counter, the Open act on each row), the
imported count sheets offered under it, the checklist templates
under that. States, as dressed: Open, Counting, Closed, and
Recount standing as a chip where a closed session's variance has
spawned one. No state is a mode; every state is reached by its
own act (Open as count, Open, the footer close, the recount's
automatic standing at close).

Scope formation: by sheet (a count sheet's lines), by place (the
places pick, A9), by zone or type (the pick form's own tree
standings), by explicit pick, and the single-item scope (G8's
named case: a count of one item, opened from the item's own
standing). The expected set freezes at open against the pack's
base_hash; the comparator at close reads the frozen set, never
the live population.

The close rule (G9 restated): close requires every scope line
counted (an affirmative zero is a counted line; an empty field
is not), every variance line and find carrying a coded reason,
the counter's sign, then the verifier's sign, the verifier never
the counter (the two identities are the stored identities of two
operators; a face that offers the counter the verifier's act is
convicted, as B3 was). The requirements stand as facts in the
footer bar (A4); the Close act stands disabled until they stand
met, each requirement readable from its own dress. Close locks
the lines: a closed session's lines are read-only in every
standing, and correction is a recount, never an edit. A variance
past tolerance opens a recount session at close, linked to its
parent, its scope the variance lines only (A8). Tolerance: zero
on an instance line (expected 1), a tenth of expected rounded up
on a quantity line; tolerance stands on the count programme's
record, never as a start control.

Departure from the skeleton, named: the blind standing drops the
Expected and Variance columns the open grid carries. Ground: the
blind form's contract (G9) is that the expected set stands
nowhere on the counting face; a column standing empty is still
the record's shape leaking, so the columns do not stand.

### 33.6 The checklist

A run stands against an item or a place, named in its head
(A6: Against M1152A1 Cargo #03, the standing selection as the
link). Start from the template list takes the standing selection
as target; with no selection standing, the register pick (A9)
supplies it, one added act, counted at 33.3. The run grid: one
check cell per line, one act to check, one act to fail; mark-all
stands over the unchecked run with its extent named. A line that
cannot pass carries its note on the face: the fail act opens the
note in the section 27 note form (one field, in place), and the
note text stands in the line's sub-row with its author and date
served, never as fields.

Completion rule, readable from the footer: a run completes when
every line stands checked or failed, and every failed line
carries its note. A failed line does not block completion; it
travels as a finding against the run's target. The Complete act
stands disabled while a line stands unchecked (A6 after cure).
Sign-off is the checker's single sign (no verifier stands on a
checklist run; role separation is the count close's rule, and
its absence here is the skeleton's named departure, on the
ground that a run records one operator's checks against a
standing record, where the count close moves quantities).

The authored template (A7) is a write surface in a pane: lines
as one field each, order by the drag handle standing on each
row, Add line and Remove line as the rows' own acts, Save
template as the head act. Its placement follows section 27's
pane form (the MMP disposition): the template list reads on
while the editor stands.

### 33.7 Lifecycle account

The named case, counted on the winner's faces: open a session
from an imported sheet (1 act), mark ten clean lines (10 acts by
the As expected act, or 1 by mark-all where the run stands
uncounted), close with one variance (code the variance 1,
Counter Sign 1, Verifier Sign 1, Close 1) = 15 acts in the
per-line form, 6 in the mark-all form, independent of quantity.
Candidate B's same case: 16 acts at quantity 1 per line only,
its stepper pricing every clean line at its quantity. States
across both instances: Open, Counting, Closed, Recount (count);
Open, Running, Complete (checklist). Seven state names, each
dressed on its face, none reachable only through a mode or a
menu.

### 33.8 Backend standings and legs

Every act stands on a served record:

- The session record is the StateStore's fourth specified
  citizen (B18): session id, the scope (sheet id or the pick
  definition), the pack scope and base_hash the expected set
  froze against, the counter identity as recorded at open, the
  state, per-line standings (counted quantity or uncounted,
  the coded reason at close), the finds, the sign-off pair with
  its timestamps, and the recount link where one stands. The
  checklist run record is the fifth citizen: run id, the
  checklist sheet id, the target (item id or place id), the
  checker, the state, per-line standings (checked, failed,
  unchecked) with note references into the note records.
- The sheet kinds gain count and checklist as kind extensions
  on the one record (33.3). Pack-carried checklist sheets are
  pack data read at open; authored sheets are sheet records.
- G8 restated: scope formation as at 33.5, the expected set a
  served derivation frozen at open. Leg: the session record,
  scope derivation, and frozen comparator, 8 to 12 h.
- G9 restated: the close rule as at 33.5 (affirmative zero,
  coded reasons, role-separated sign-off with identity
  inequality, lock at close, tolerance-triggered linked
  recount). Stands inside the G8 leg's price.
- G10 restated: the exception report (the variance and find
  derivation over closed sessions) and the closing accounting
  (expected, counted, variance totals by scope) are served
  derivations, 4 to 6 h. The disposition certificate and the
  printable count packet are document legs, named and priced
  at 3 to 5 h, not designed this round under the PDF
  deprioritization.
- Checklist legs, newly registered as G27: the checklist kind
  extension, the run record, and the completion derivation,
  5 to 8 h.
- Stored user info carries no backend contract: it is the
  browser's local storage, user info and convenience
  preferences only, and no served record reads it. The identity
  a session carries is the identity recorded on the session
  record at open, copied from the stored info by the surface.

### 33.9 The verdict's falls, cured

Cured on the winner's faces in the section 23.8 form
(re-measures, no second pass):

1. The counted value stood twice per line (field and stepper
   value, 10 of 10 rows on A3, 5 of 5 on A5). Cure: one control
   per line, the QtyStepper whose centre is the entry field;
   re-measured 15 of 15 line controls carrying one standing
   value each.
2. Uncounted stepper centres stood at 0, 1, and 4, two of them
   equal to the line's expected. Cure: uncounted centres stand
   empty on every face (A3, A5, A8); re-measured uniform.
3. The uncounted count stood three times on A3 (head progress,
   mark-all bar, footer). Cure: the footer requirement names
   the requirement (All lines counted) without the numeral,
   and the mark-all bar's own span dropped; the count stands in
   the head's progress and in the mark-all act's named extent.
4. A6's footer claimed Every line checked or failed as met
   while one line stood unchecked, with Complete enabled.
   Cure: the requirement stands unmet in its dress and the
   Complete act stands disabled; the completion rule at 33.6
   is the face's own statement.
5. The recount stood in the measures but on no face, with no
   tolerance stated. Cure: A8 dresses the closed session
   (Lines locked standing), the linked recount row with its
   ground (Variance +1 on 2, past tolerance), and its one-line
   scope grid; tolerance is stated at 33.5.
6. A1's New count act had no dressed destination. Cure: A9
   dresses the places pick it opens, and the register pick for
   a run target with no selection standing.
7. A0 asked the identity as two fields. Cure: one name field;
   the initials stand derived beside it.

### 33.10 Falls standing at close

- B's fact-census win stands on the record: A's first build
  carried the denser duplication set, cured at 33.9 items 1
  and 3. The census leg's standing on workflow faces is the
  round's own evidence for 32.8.
- Behaviour stands ungraded under the standing deferral: the
  stepper's motion, the sign acts' effect, view save and load
  over a standing session (working state is never captured by
  a view; recall over a dirty surface is the migrateWork
  disposition, as the composition record already rules).
- The count programme's cadence (the tiered cycle-count
  programme of G9's source set) stands as a programme record
  the surfaces read; no cadence surface is designed this round.

## 34. The hierarchy cure: groups on the count and checklist faces (2027-01-02)

The §33 winner stood flat: its lines carried no grouping, and marking
stood at two levels, the line and the whole set. The owner found the
flattening on the shipped face (2027-01-02): with his import volume the
hierarchy has to stand and work — select all, select a group, and
selected, three levels. This round cures the §33 winner's faces; the
winner below is the shipped ops-count.html (states A0–A12), the loser
stands as graded evidence (ops-count-hb.html, uncaptured, on the
ops-count-b precedent). Round bound two hours, one hour the target; the
round landed inside the target (elapsed at 34.9). Five added legs ride
the round under owner instruction: the sheet pick face (A10), the
prose-cut pass, the word-frequency census, the explainer census, the
color-standing leg, and the preview standing.

### 34.1 Grouping source rule

A session's lines stand grouped by the structure the set already
carries:

- An imported sheet's groups are the sheet's own sections. A file
  arriving through import is matched against the export signature
  (34.5); the match admits it to the pick list under its kind. An
  imported count sheet's sections are the export's Items-tab group
  boundaries (the sheet model's Items grouping: by pack, then location
  path, then system, group boundaries as rows); the session's groups
  are those sections, names and membership as exported, never
  re-derived on the client. A sheet carrying no sections arrives as
  one group, named as the sheet's single group, never silently flat.
- A pack-derived scope groups by the scope's own structure: by zone
  where the place carries zones (the blind standing's Ready lot and
  Bay 2 groups are the motor pool's zones; zone membership is served
  data, zone geometry stands nowhere, per the motor-t record), else by
  type (A3's Vehicles, Running gear, Recovery and support are the
  Ready lot scope's item types).
- Finds stand as their own group: a find has no expected and takes no
  bulk act; its group header carries the fold and the progress only.

A group header carries the fold, the group's name, its line count, and
its counted progress (counted of total, served facts). Folding is
display state; the lines' counted state and any selection on them stand
untouched (A11's Hand tools stands folded with its 4 of 12 counted
intact).

### 34.2 Three levels, and selection apart from counted

Selection and counted state are distinct standings, and every face
keeps them distinct: selection is the checkbox dress, held for the next
act; counted state is the line's mark. A line can stand counted and
unselected, selected and uncounted, or both; selecting a group selects
its lines for the next act, counted or not (A11's Wheels and tires
group stands wholly selected with 7 of its 12 lines counted; A3 facets
counted-and-selected, counted-unselected, and selected-uncounted on one
face).

Each level carries the act set it honestly supports, every extent named
on its face:

- Line: the stepper, As expected, Count as zero, as §33 ruled.
- Group: the header's tri-state select box (none, some, all of the
  group's lines selected; the partial standing is dressed as a dash,
  F1's cure) and Mark group as expected (n), standing only where the
  group's selected-uncounted extent is nonzero, n that extent; the act
  marks the group's uncounted lines at their expected quantities and
  touches no other group. Count as zero and Clear marks stand at the
  selection level, not per group: a group's zero or clear is a
  selection act (select the group, then the selection's act), one dress
  for one act.
- Selection: the selection bar stands when a selection stands,
  carrying the selected count, Mark selected as expected (n) and Count
  selected as zero (n) with n the selected-uncounted extent, and Clear
  selection.
- All: Mark all as expected (n) at the bar's right, n the set's
  uncounted extent, as §33 ruled; the head's counted progress is the
  all-level standing, and the group headers partition it (the fact
  census at 34.9).

Act counts, re-measured on the shipped faces: mark one clean group
(A11's Safety equipment, 12 uncounted) — select the group (1), Mark
selected as expected (1): 2 acts, against the flat winner's 12 line
acts. Mark all clean — 1 act (Mark all as expected), as §33. Mark A3's
standing selection — already selected on the face; Mark selected as
expected (2) is 1 act. Find the one unfinished group at close — 0
acts, one look at the footer (34.3).

### 34.3 Close and blind under hierarchy

The close rule is §33's, unchanged in substance. Progress toward it
reads per group: the footer's requirement dress names each group
standing incomplete as an unmet fact (the group's name, no numerals —
the group's progress stands once, in its header; the footer's name is
the reference carrying the incompleteness). A4's footer carries no
group facts: every group stands complete, and the requirements read
All lines counted, Variances coded, Sign-off — the role words stand
once on the face, in the sign blocks (34.7).

The blind standing bars by level: at line level, the Expected and
Variance columns and the As expected act, as §33; at group level, Mark
group as expected and the group select box; at all level, Mark all as
expected and the selection bar entire. What stands: the groups
themselves (names, line counts), counted progress per group and at the
head, the stepper, Count as zero per line, folding, the find act, and
the footer's uncounted fact with the incomplete group's name. No
selection control stands in the blind form: selection exists to feed
bulk acts, and every bulk act is barred, so a standing selection would
dress an act that cannot be taken. Group structure leaks no quantity:
a group's name and line count are the sheet's own record.

### 34.4 Checklists

Sections group a checklist run's lines; a section header carries the
fold, the section's name, its line count, and its standing progress.
Check group (n) stands in the section header where unchecked lines
stand in the section, n the unchecked extent, and checks the section's
unchecked lines; a line checked wrong is unchecked per line in one act.
The transfer stands on §33's own ground: §33 stands the same act at the
all level (Mark all checked, extent named), and the group act is that
act at group level over a named subset, standing only where its extent
is nonzero (on A6 it stands on Brakes and bed alone of five sections).
The card candidate's refusal fell as incoherent: it kept Mark all
checked while denying Check group, over a face where the all-level
act's entire extent was the one section's unchecked line — the act
performed at one level and denied at the other over the identical line
set. The failed line's per-line dress (its note standing on the face)
is untouched by the group act.

### 34.5 The pick face (A10) and the import rule

A10 is the round's headline state. The pick face stands as its own
state: every sheet a counter faces, each with its kind standing on it.
Count sheets take Open as count; checklist sheets take Start run;
inventory, shipment, and work-package sheets carry no act — not
offered, per §33's kind rule, their absence of an act the whole dress.
Imported sheets carry their match standing as a chip mark: Exact,
Probable, or No match. A No match file stands by its file name with no
kind and no act, and is never offered as a count. A Probable count
sheet stands pickable; the staging review stands at its pick (the
sheet model's per-candidate review), so the pick face carries no
review prose. Pack and authored sheets carry their provenance (Pack,
Authored) in place of a match chip: no fingerprint exists to match.

The import rule, operatively: a file arriving through import is
matched against the export signature — the tracker-sheet-export-v1
contract and its content fingerprint, computed over the sheet's
content per the sheet model's identity rule, never its name. Exact
admits the sheet as itself. Probable (Jaccard ≥ 0.5 or containment
≥ 0.9 against a known sheet) admits it standing as Probable, its pick
opening the staging review. No match is an earned claim (the
comparison ran and found nothing at threshold): the file stands in
the list by name only, kindless, offered for nothing. An imported
count sheet's groups come from the export's Items-tab group
boundaries (34.1).

### 34.6 The preview standing

The preview is the kit's media form at small size — the media order
(diagram ahead of photograph, manual page, PDF) rendered by the same
media component the viewer faces use, standing in a side column on the
working surface at 232px wide, the depiction meet-fitted entire in a
200×118 frame. It stands on the kit's form without reimplementation:
the media form's small standing is the mini's own meet-fit discipline,
no new component. It follows the current line at zero added acts: the
current line is the line the counter stands on, and the preview shows
that line's item (A3: the M1152A1 diagram; A11: the hub-bolts
diagram). At a group header the preview shows the group's first line's
item — the rule stands as ruled and graded; no shipped face facets a
group-current standing, and that absence is recorded here rather than
dressed. The card candidate's rule (the preview does not stand at
group-current) fell: its own A3 dresses the group head as the current
standing, and its preview abandons exactly that standing. Presence is
the media passage's discipline: a line whose item carries no depiction
shows no preview — the panel does not stand, and the grid takes the
width back. The caption carries the item's name and ID only, served
facts (a quantity line has no instance ID and its caption carries the
name alone — honest absence, not a cut failure). Width price: at 1440
the column takes 232px of the card row and every grid column, entry
included, stands entire; at 768 the side column would cost the grid
its entry column, so the preview stands as a collapsible bar over the
grid (A12: the depiction at 104×48, the caption beside it, the grid
below entire, the bars wrapping inside the frame).

### 34.7 Prose-cut account, word census, explainer census

The cut pass ran over every shipped face. Cuts, by face: A0 — the
identity note "From the name" (the initials derivation is §33's served
behaviour; the sentence explained it). A1 — the "Sessions" card title
(the face title carries the word once; the census below). A3 — the
mark-all explanation sentence the §33 bar carried ("Marks each
uncounted line counted at its expected quantity"); the head's
"Counter DL" pair (the role stands in the sign block); every line
sub's repeated place name (the census below). A4 — the footer's
"Counter signed" and "Verifier unsigned" requirements, cured to the
single fact "Sign-off" (the role words stand in the sign blocks; the
restated pair is the owner's named fall). A5 — the head's "Counter DL"
pair; the line subs' place names. A6 — the mark-all bar's "1 line
unchecked" span (the act's own extent carries the count); the head's
"Checker DL" pair. A8 — the "Sessions" card title; the recount line's
place sub. A9 — the start head's "Pick the scope" (the tree and the
register are the pick; the sentence named the act the face itself is).

Visible-word counts per face, before (§33 face) and after, measured by
the census script (captions are record furniture and stand outside the
census): A0 47→43; A1 172→170; A2 90→90; A3 388→459; A4 181→290; A5
168→186; A6 181→265; A7 120→120; A8 132→127; A9 106→102; A10 new at
166; A11 new at 1414; A12 new at 464 (A3's census plus the preview
bar's caption). A3–A6 and A11 rise on standings the cure itself
commissions (group headers with their counts, the selection bar, group
names in the footer, the preview caption); every rise is a
commissioned standing, and the cut pass's own cuts are enumerated
above. No face ships text the pass did not challenge.

Word census (standing words standing more than once on a face, after
cures; the critic re-ran the census on the shipped faces and
reproduced every count):

- Role words stand once per face everywhere: Counter, Verifier,
  Checker each stand a single time, in the sign block, on A3, A4, A5
  (Counter), A6 (Checker), A11. Falls cured: the head role pairs on
  A3, A5, A6; the footer role requirements on A4.
- A1: Counter stands twice, once per session row. Priced keep: each
  row's counter is that session's served fact, and the rows are
  independent records; no sign block stands on the face to carry the
  word instead. Place names on A1 stand inside session and sheet
  names — served names, data, exempt.
- Group names stand twice where a group stands incomplete: header and
  footer. Priced keep: the header carries the group's progress; the
  footer carries its incompleteness (34.3's commissioned standing);
  the name is the reference between the two facts, not a restatement
  of either.
- A2: Ready lot stands in the face title, the start card's Scope
  value, a served template name, and the rail path. The title is the
  place's one standing; the Scope value is the start act's own fact
  (the card is a self-contained start form naming what it opens); the
  rail path is the frame's standing form (§32); the template name is
  data.
- Line subs carry the differing part only: an instance line's sub is
  its ID; a quantity line inside the scope place carries no sub. The
  scope place stands in the head and the rail, nowhere down the grid.
  A find's sub ("Found in Ready lot, not in scope") is a served fact
  about the find, data.
- A9 and A10: place and sheet names stand inside tree rows, register
  rows, and sheet names — served names and locations, data; the rail
  carries the place once more in its path, the frame's form.

Explainer census: zero standing explainer sentences on every shipped
face. Two named exceptions, each a fact in the fewest words that carry
it: the blind footer's "Comparison at close" (3 words — the bar's
ground as a name; the blind standing's comparison point is a session
fact no mark carries), and the status bar's "No pack prompt standing"
(4 words — the pack prompt's absence as the bar's standing fact, §33's
form). No other state on any face is carried by words.

### 34.8 Color standing

The rail keeps the frame's status color: the Status Bar's ground is
the accent #0f5ea8, one value across faces and states, and it shares
that value with no content region. The footer close bar is a content
bar, not the rail: its ground is the card white, and the rail below it
keeps the accent, so the close standing and the frame's status never
read as one region. Bar-family regions (the selection bar, group
headers) take the surface-alt ground #edf1f6; content grounds are the
card white #ffffff and the stage ground #f3f5f8; the current line and
the current group head take the accent-soft #e6f0fa, a selection
dress, never a region ground.

Sampled computed backgrounds (headless Chromium, getComputedStyle on
the shipped faces; the critic re-sampled independently and reproduced
the table):

| Region | A3 | A4 | A5 | A6 | A10 | A11 |
|---|---|---|---|---|---|---|
| Status Bar (rail) | #0f5ea8 | #0f5ea8 | #0f5ea8 | #0f5ea8 | #0f5ea8 | #0f5ea8 |
| Footer close bar | #ffffff | #ffffff | #ffffff | #ffffff | — | #ffffff |
| Stage ground | #f3f5f8 | #f3f5f8 | #f3f5f8 | #f3f5f8 | #f3f5f8 | #f3f5f8 |
| Card | #ffffff | #ffffff | #ffffff | #ffffff | #ffffff | #ffffff |
| Group header | #edf1f6 | #edf1f6 | #edf1f6 | #edf1f6 | — | #edf1f6 |
| Selection bar | #edf1f6 | — | — | #edf1f6 | — | #edf1f6 |
| Preview panel | #ffffff | — | — | — | — | #ffffff |

No conflict stands: the rail's value appears in no content region on
any face; no two adjacent regions share a ground while their boundary
is load-bearing (group headers stand inside the white card, never
against the stage ground; the selection bar and a group header are
separated by the column-head row); the rail's value does not shift
between states. The card candidate's one tight pair (its current head
at #e6f0fa against its selection bar at #edf1f6) is recorded as
marginal in its own grading and does not stand on the winner.

### 34.9 Grades, falls, and the landing

Two candidates stood: H-A, group header rows inside the one grid
table; H-B, a card per group on the standing card-head form, carrying
the contested states only (A3, A5, A6, A11). Clean-context Challenge
grading (harsh_ui_critic), scores of 10 per axis:

| Axis | H-A | H-B |
|---|---|---|
| Hierarchy legibility | 8 | 7 |
| Three-level acts | 7 | 5 |
| Close legibility | 9 | 9 |
| Blind integrity | 8 | 9 |
| Checklist coherence | 9 | 4 |
| Pick face | 9 | 9 |
| Preview | 8 | 5 |
| Prose discipline | 8 | 7 |
| Color discipline | 8 | 7 |
| §33 preservation | 9 | 8 |
| Overall | 82 | 70 |

H-B fell on three structural legs: its A3 selection bar read "2
selected" over a face with 4 line boxes checked (the selected-uncounted
count dressed as the selection); its checklist refusal was refuted by
its own all-level act (34.4); its preview abandoned the group-current
standing its A3 exists to facet (34.6). It was also heavier on every
shared face with no added fact (A11 1438 words against 1414: the
per-card column-header rows restated per group).

Falls on the winner, cured on the faces and standing on re-measure:

- F1 — the tri-state partial standing did not render: partial group
  boxes carried the indeterminate mark in data with no dress, so a
  partial group painted as an empty box. Cure: the dash dress on the
  select box (accent ground, white dash). Re-measure: the A3 and A11
  captures show three visually distinct box states (checked, dash,
  empty) at capture size; the indeterminate counts are unchanged (A3
  ×2, A11 ×1).
- F2 — H-A's A5 first group header stood nameless (an empty name span;
  the group's served name is its zone, Ready lot). Cure: the name
  stands. Re-measure: the census shows Ready lot standing once on A5;
  the A5 capture shows the named header.
- F3 — A4's group headers carried selection boxes feeding nothing (no
  selection bar and no selection act stands on the close face — the
  class 34.3 bars on the blind face). Cure: the boxes are removed from
  A4's group headers. Re-measure: selection inputs on A4 count zero;
  footer and sign blocks unchanged.
- F6 — the grading capture set predated the final build and showed
  pre-cure faces. Cure: every state re-captured from the shipped file.
  Re-measure: per-state shot text matches the shipped source (the
  capture set at 34.10).

The fact census (§32's leg) stood on both candidates: head progress
and group progress partition (A11's groups sum to the head, 12+7+3+0+4
= 26 of 60); selection extents and group extents name different sets
even where their values coincide (A11's selected-uncounted 5 is the
Wheels group's uncounted set; the Recovery group's two selected lines
are both counted and stand outside it); the mark-all extent against
head progress is §33's ruled form. §33's standings stand entire: the
one-act starts, the stepper form, the blind column bars, the close
rule, the kind rule, the stored identity.

### 34.10 The landing

The winner is the shipped face: ops-count.html in this folder and the
byte-identical copy at ~/workspace/winner-html/ops-count.html, with 2×
captures of every state (A0–A12) in ~/workspace/winner-html/shots-2x/
(ops-count-a10.png the headline capture). The loser stands in this
folder as ops-count-hb.html, uncaptured. spec/frontend.md's
operational passage is restated to this outcome. Round commissioned
2027-01-02 00:33 EST, landed the same night inside the one-hour
target.

## 35. The visual cure: badges to marks, measured geometry, search and filter (2027-01-02)

The owner found the §34 pick face on its capture (2027-01-02):
badges non-aligned, slop, "all that stuff that the critics should
spot." He was right on the standing law and on the facts. The pick
face carried its kind and match standings as text badges (pill
chips of varying width standing in flow, no fixed column), the
defect §22.6 cured on the sheet faces and the owner's ruling of
2027-01-01 states flatly: text badges cannot align. §34's record
even claimed the standings stood "as marks" while the face shipped
chips. The §34 critic graded claims and censuses and never measured
the face's geometry; that miss is this round's second cure (35.3).
Three owner additions ride the round: the edge states (35.4), the
search and filter audit and standings (35.5), and the viewer audit
(35.6, record only). The shipped face is ops-count.html, states
A0-A20; §33's and §34's standings stand entire except where this
section restates them.

### 35.1 The pick face rebuilt to the badge law

Every list row on the ops faces (the pick face A10, the sessions
home A1, the closed-and-recount face A8) now stands in one grid
template: mark column 20px, name column (the only flexible
column), count column 128px right-aligned tabular, sections
column 88px right-aligned tabular, source column 168px, match
column 20px, act column 124px with the act at full column width.
A8's rows carry a fact variant (a 232px fact column and a 152px
source column) for the recount's ground. A cell a row does not
carry stands empty; the columns hold regardless.

Standings are marks, never badges. Kind marks extend the sheet
faces' approved legend vocabulary (12px-stroke SVG forms at
14px): Count is the tally (three bars and a slash, accent),
Checklist the list (two squares and two rules, ok), Inventory
the circle (accent), Shipment the square (warn), Work package
the diamond (violet, the kit token at the sheet faces' value).
Match marks: Exact a filled circle (ok), Probable a half-filled
circle (warn), No match a crossed circle (bad). Session standings
on A1 and A8 take the same form: Open a hollow circle, Counting
a half-filled circle (accent), Closed a filled circle with a
check (ok), Recount a return arrow (warn). Each face carrying
marks carries its legend at the card foot, keyed by group (Kind,
Match, State), the §22.6 form; a filtered face's legend keys only
the marks standing on it (A17). The classes oa-chip and oa-match
stand nowhere in the file; their CSS is retired.

Before and after, measured on the rendered faces. Before: the
kind chip's left edge was a function of the sheet name's width
and the match chip's position a function of every preceding
element; no column existed to measure. After (A10, and identical
on A13 and A17): mark left 80, name left 109, count right 963,
sections right 1063, source left 1075, match left 1258, act left
1287, act right 1411, every edge at 0.0px variance across the
card's rows. Row height: before, rows carrying an act stood 43px
and rows without stood 38px in the same card; after, every list
row stands 43px (the row min-height takes the act's height).

### 35.2 The measured visual census

The census runs over all 21 states from the rendered faces
(headless Chromium, bounding rects collected per state), with
its bounds stated before its table:

- Within any card, each list column's edges vary by at most 1px.
- List rows in one card stand at one height, at most 1px apart.
- In each grid table: line-mark left edges and stepper widths
  vary by at most 1px; data rows of one content form (signature:
  an instance sub-line standing, a reason select standing) stand
  at one height within 1px; group rows stand at one height
  within 1px; note rows are their own form.
- Flex bars: sibling gaps equal a spacing token (8, 12, 16, or
  24) within 1px, spacer-driven separations excluded.
- No element overflows its card's right edge by more than 1px
  (the filter pop is a named overlay exception); no page-level
  horizontal overflow on any state.
- Every state's frame markup balances (div depth zero): a frame
  defect is a geometry defect.

Convictions on the first run, and their cures:

- List rows stood at two heights in one card (43 against 38,
  every list face). Cure: the 43px row min-height (35.1).
- Group rows stood at two heights (41 against 36.5-37) wherever
  some groups carried the group act and some did not. Cure: the
  group bar takes a 30px min-height, the act's height, so a
  group row stands at one height with or without its act.
  Re-measure: group-row height variance at most 0.5px on every
  grid state.
- Two apparent convictions discharged as measure defects, with
  the forms named rather than the bound loosened silently: the
  close face's rows carry two content forms (an instance row's
  sub-line is its ID; a variance row carries the reason select),
  each uniform within itself (42.19, 27.89, 40, 41.69 by form);
  the checklist face's note row is its own form and is counted
  as one.

Final run: all 21 states pass every bound. The worst measured
values in the set: column edges 0.0px everywhere; data-row
heights within form at most 0.5px; group rows at most 0.5px;
bar gaps all on token; overflow zero on every state.

### 35.3 The critic leg

The §34 miss mechanism, recorded plainly: the round's critic
graded the claim families and the censuses (facts, words,
explainers, colors) and no leg of its pass measured the rendered
geometry, so a face whose standings stood in no fixed column
passed on prose. The cure is a standing leg, stated here and in
spec/frontend.md's Text discipline passage: every face grading
carries a rendered-geometry pass. The measures of 35.2 run on
the shipped captures by the critic, bounds stated before the
table, and convictions grade as falls like any claim. Geometry
is measured, not eyeballed; a face whose marks stand in no
fixed column fails on that measure alone.

This round's clean-context critic ran the harness independently
and graded FAIL on one bound, on two states: the ellipsis bound
of 35.4 (its falls F1 and F2 below). Every other bound passed on
its own numbers, and both honesty checks (35.5) verified
arithmetically. The producer's own visual check of the captures
caught one further defect the harness passed (F3).

### 35.4 Edge states: long names, many groups

Two dressed states carry the edges, measured under 35.2's
bounds.

Long names (A13, A14). The name rule: a name ellipsizes, never
wraps, and no other standing moves. On the pick face a sheet
name ellipsizes in the name column (the full name stands as the
row's title). A13 dresses three sheets at the export's realistic
worst length (141-148 characters, full location paths as names):
measured name scroll widths 900, 860, and 872 against the
714px column, ellipsis standing on all three, and every other
column edge identical to A10's short-name rows. In the group
header the name stands in a column capped at 480px and the line
count stands in a fixed 64px column after it; at the cap the
name ellipsizes and the counted progress stands at a fixed left
edge. A14 dresses four groups at full-path length (91-101
characters, natural widths 540-618): all four ellipsize at the
cap, and the progress left edge measures at 0px variance across
the four headers. Below the cap the standings follow the name in
§34's flow form, unchanged. In the footer an incomplete group's
name ellipsizes inside its own requirement element (320px cap;
A14's three footer names measure 372-402 of scroll against
307-308 standing). Buttons never clip and no header grows: the
group row height is unchanged by a name at any length (35.2's
group-row measure covers A14).

Many groups (A15). The state dresses 14 groups and 168 lines,
past the grid's standing height: the grid scrolls, and the
capture stands scrolled mid-set (three groups above the fold,
the matched groups standing open below it). Folding stands as
§34 ruled (display state only). The footer's rule under many
incomplete groups: incomplete groups are named individually
while the names fit the bar (A11 names four); beyond that the
first three stand by name and the remainder compacts to a count
requirement. A15 dresses nine incomplete groups: Safety
equipment, Hand tools, and Running gear by name, then "6 more
groups" (3 named + 6 counted = 9; the five complete groups are
Vehicles, Wheels and tires, Electrical, Hydraulics, and
Recovery gear). Names never stand dot-joined. The all-level
act's extent names the whole set's uncounted lines (107)
whether or not a search stands.

### 35.5 Search and filter: the audit, then the standings

The audit ran first, over the approved faces, before anything
was designed. Its findings:

| Form | Face | Standing |
|---|---|---|
| Search field (.ui-search-field: magnifier icon, search input) | canonical mockup and every winner face's frame command slot; the sheet faces' filter pop, first facet | the estate's one search form |
| Filter popover (Filter icon act; labelled facet selects, "All ..." first; foot with Shown count, Clear act, density select) | sheet faces (winner A; the form stands on A and C) | the estate's one filter form |
| Facet select standing alone in a pane head | viewer candidate C's locator ("System layer") | dressed on a non-winning candidate; did not carry into the hybrid winner |
| Legend as filter (marks toggling the list) | no approved face | stands approved nowhere; every approved legend is a static key |
| Viewer-local search or filter | viewer family (35.6) | absent |

Both ops surfaces therefore take the audited forms, and no
legend on them acts as a filter. The pick face's head carries
the search field (placeholder "Search name or ID") and the
Filter act; the working grid's head carries the same pair.
Filtering stands in the sheet faces' pop form: the pick face's
pop carries a search facet, a Kind facet, and a Match facet
(A16, dressed open, foot "Shown 9 of 9" with the Clear act);
the grid's pop carries a Standing facet (Uncounted, Counted,
Variance, Finds). A filtered standing dresses as the pop form's
own foot count carried in the head (A17: "Shown 3 of 9", the
Filter act in its active dress, the list reduced to the three
count sheets). Search stands across groups on the grid: a match
inside a folded group surfaces with its group standing shown
(A18: "tow" opens Recovery gear on its Tow chain line, the
group's other lines not shown, the other groups standing
folded). Search and filter are display state: counted state,
selection, and the close rule's facts are untouched, and head
and group progress state the whole set under any standing
(A15's head reads 61 of 168 under its search; A18's reads 6 of
9; A20's empty standing leaves it at 6 of 9). The pop's Shown
count is the filter form's own fact and stands only in the pop
foot and the filtered head, never as progress.

A search with no matches stands as the fact in three words:
"No sheets match" on the pick face (A19), "No lines match" on
the grid (A20), each a named explainer exception with its words
counted (three), the search text standing in its field to be
cleared. No other prose stands on either empty face.

### 35.6 The viewer audit, and the follow-on

The viewer family (§§23-32: viewer-hybrid, viewer-depict,
viewer-places, viewer-strip, viewer-fallback, viewer-states,
viewer-m31, viewer-picking, viewer-rail, and the §23 candidates)
audits as follows. Every viewer face carries the frame command
slot's search field; that is the shell's global search and no
viewer face carries a search of its own over the locator, the
tree, the strip, or the gallery. No viewer face carries a
filter standing in any form (the filter words on viewer-m31
are item names, data). No viewer face carries a legend at all,
so no viewer legend acts as a filter. One §23 candidate dressed
a locator facet select (35.5); it did not carry into the winner.

The gap is a named follow-on, not this round's work: a
viewer search and filter round on this round's pattern (audit
already stands at 35.5-35.6; the forms decided against the
sheet pop form and the locator select precedent; the locator
and tree, the strip, the gallery, and the places faces each
taking the standing the audit prices), at the standing round
bound. It stands next to the viewer's own open items, the
frozen canonical mockup and the §23 faces' datasheet-card gap,
and is not built inside this round's bound.

### 35.7 The censuses, re-run

Word census: marks carry no words, and the pick face's word
count falls from 207 to 165; the legend's key words stand once
per group per face. Role words stand once per face in the sign
blocks on every face that carries them, the new states
included. The repeated place words on A14 (Motor pool standing
in four group names and again in the footer) are data: the
group names are the export's location paths, and the footer
names are the incompleteness reference, §34's priced keep.
Explainer census: zero standing, with the exception set now
four (the two of §34.7 and the two empty standings of 35.5, at
three words each). Color: the rail and the close bar are
untouched by this round and stand as §34.8 sampled them.
§34's remaining standings (the grouping source rule, the three
levels, the close and blind rules, the kind rule, the preview)
stand entire.

### 35.8 Falls and cures

- F1 (critic) - A13's first dress did not ellipsize: the names
  stood at 79-91 characters and fit the 714px column whole, so
  the state's caption claimed a standing the face did not
  carry. Cure: the names redressed at the export's realistic
  worst length (35.4). Re-measure: ellipsis standing on all
  three rows, column edges unchanged.
- F2 (critic) - A14's group names grew the header instead of
  truncating (the name flex item took its content width; the
  progress left edges spread 32.3px across the four headers).
  Cure: the 480px name column cap and the fixed 64px line-count
  column (35.4). Re-measure: all four names ellipsize at the
  cap; progress left edge at 0px variance.
- F3 (producer, on the captures) - the eight new states each
  carried a duplicated frame root (the frame furniture already
  carried one), which pushed the status bar inside the middle
  row on A16's capture; the geometry harness passed the states
  because its measures run within cards. Cure: the duplicate
  removed, one missing close in A16 restored, and frame balance
  added to the census bounds (35.2). Re-measure: div depth zero
  on all 21 states; the status bar stands at the foot of every
  new state's capture.
- F4 (producer, on the captures) - A16's filter pop stood
  anchored to the body and rendered below the fold, invisible
  on its own capture: the state claimed a standing the capture
  did not show. Cure: the pop anchors to the head it opens
  from, in the sheet form's placement. Re-measure: A16 passes
  the census and its capture shows the pop standing open over
  the list, foot and facets legible.

### 35.9 The landing

The winner is the shipped face: ops-count.html in this folder
and the byte-identical copy at ~/workspace/winner-html/
ops-count.html, with 2x captures of every state (A0-A20) in
~/workspace/winner-html/shots-2x/ (ops-count-a10.png the
headline capture). spec/frontend.md's Text discipline passage
carries the geometry leg (35.3), and its operational passage
carries the list-row, search, and filter standings (35.1,
35.5). No loser stands this round: the cure had one candidate
form, the standing winner's own geometry corrected. Round
commissioned 2027-01-02 01:10 EST under the two-hour bound,
landed the same night.

## 36. The sheet display ruling, the selection-aware search, and the merge with the count surfaces (2027-01-02)

### 36.1 The ruling

The owner ruled on the ruling packet (2027-01-02): Pick A.
The tile family is the sheet display form. The spec's Sheet
displays passage stands in the decided form (the tile family,
candidate A as cured at section 22.6); this round's spec
carriage restates its two badge sentences to the cured form
(kind and state as legend-keyed marks in fixed columns on the
list row; a line's other memberships as marks in the Sheets
column, each naming its sheet and kind in its tooltip), the
form the shipped face already carries. The plan's unit set
carries the ruling's commissions: U29 (the sheet display
tiles, 11 to 17 h) builds the form, riding U24 to U28 and
U31; U25 (allocation ledger and lifecycle, 6 to 9 h) carries
the lifecycle acts as tile acts; the P18 sheet instance
closes as tile acts. The page (B) and hybrid (C) forms stand
graded in section 22 as evidence and build nothing.

Rider 2, the named-sheet export amendment, was not ruled.
It stands as an open item with its specifics, not as a hold:
ruled in, U27 (named-sheet export, 5 to 7 h, one derived
workbook per act under tracker-sheet-export-v1) commissions
with the sheet build and the frontend track's export
sentence (export scope in two forms: the whole standing
pack, and one named sheet) stands as written; ruled out,
U27 is struck from the unit set and that sentence is
amended to the whole standing pack alone, the sheet surface
carrying no export act of its own. Until it is ruled, the
export act stands dressed on the sheet faces as graded
evidence and no build leg prices against it. The U27 row in
the plan's Block 7 carries the same statement.

### 36.2 The selection-aware search

The owner's second sentence in the ruling act: search needs
to be intelligent if a sheet is already selected. The rule,
stated operatively in the spec's Sheet displays passage: the
sheet surface carries one search field (the kit SearchField,
standing in the Sheets tile's head; the facet overlay's
search facet is the same field's standing inside the
overlay), and its scope derives from the list's selection.
No selection: the scope is the sheet set, filtered by name,
kind, and standing. A selection standing: the scope is the
selected sheet, named by the display tile's scope chip in
the display head (the chip the Movement passage already
carries), and results stand in the display as the sheet's
matching lines. Clearing the chip or the selection returns
the scope to the set, the query text surviving both acts;
picking a sheet under a standing query re-scopes the query.
The intelligence is the scope derivation; the form never
changes. Counts on both tiles state the whole set or the
whole sheet under every standing (section 35.5's
discipline, carried).

Dressed on the sheet A composition in sheet-search.html
(states SS0 to SS4b; the byte-identical winner copy and 2x
captures stand in ~/workspace/winner-html/ and its
shots-2x/):

- SS0, no selection, query "count": the set reduces to the
  two count sheets as rows; the display tile stands in its
  empty standing ("No sheet selected", three words, a named
  explainer exception in the section 35.5 form).
- SS1, SHIP-1016 selected, query "pouch": the chip stands
  in the display head (SHIP-1016, with its clear act); the
  two pouch lines stand in the display with their locations
  (Bay 3, Bay 5) and membership marks; the head counts state
  the whole sheet (Lines 98, Allocated 61, Short 3,
  Overlap 23). The Panel keeps the standing selection's
  item: search moves no selection.
- SS2, SHIP-1016 selected, query "winch": "No lines match"
  stands in the display, the chip standing, the head counts
  unaltered.
- SS3, the selection cleared mid-search (query "pouch"):
  the chip is gone, the query survives in the field, the
  list restates over the set at its empty fact ("No sheets
  match"), the display stands empty as in SS0.
- SS4a and SS4b, query "101" standing at set level (three
  rows), then SHIP-1017 picked: the chip names SHIP-1017,
  the query's text survives, and the re-scoped search stands
  in SHIP-1017's display on its matching line (ROLLER, GUIDE,
  B3596AS101-4); the head counts state SHIP-1017 whole
  (Lines 99, Allocated 58, Short 1, Overlap 23).

Geometry, measured on the rendered states under section
35.2's bounds: every list column edge at 0.0px variance on
every state; list rows uniform at 34 (the section 22.6
measure); the scope chip at one geometry on the three
states carrying it; no page overflow on any state. The
display table's two row heights (31.6 with a membership
mark standing, 26.6 without) are the base face's own
content-form signature, measured identical on sheet-a.html
itself: two forms, each uniform within itself, inherited
unchanged. Word census: the states add the chip's sheet
name (a served fact, standing once per face) and the two
empty facts at three words each, both already in the
exception set's form; no other new words stand. Fact
census: no fact stands twice; the chip's name is the
scope's standing, the display head's title is the open
sheet's, and the two are one fact in its two homes (the
title names the sheet the tile displays; the chip names
the search's scope, which the clear act acts on) - the
distinction is the act standing on the chip and nowhere
else.

The ops conformity check (sections 33 to 35). The working
grid conforms by construction: its search field stands in
the session surface's head, the head names the session and
its scope, and no set-level standing exists on that surface
for a scope to follow; sections 35.5's states (A18, A20)
already dress its search scoped to the open session with
whole-set progress. The pick face carries no selection
standing for a scope to follow: measured on the shipped
face, no pick row on A10, A16, or A17 carries a selection
class (the only is-active standings are the frame's
activity act and A17's Filter act); the pick act is the
face's only selection act, and it opens the session and
moves the operator to the session-scoped grid. Its search
therefore scopes to the sheet set, which is what its head
and facets state. Both surfaces recorded as conforming on
those measures; no ops face is re-dressed.

### 36.3 The merge: the sheet home absorbs the pick (owner expansion, 2027-01-02)

The owner's expansion of the same ruling: the sheet home and the ops pick face stand over one population dressed twice, its acts split across both. Three merge candidates were dressed in sheet-merge.html and graded on acts preserved per family, the section 35 geometry and census disciplines, the selection-aware search holding on the merged surface, and no standing of sections 33 to 35 lost.

MA, the tile home absorbs the pick, wins. The merged home is the section 36.1 tile pair with the list tile standing at 460 in the merged view (the pick template of section 35 cannot stand at tile width; the declared 340 minimum stands). The list rows carry the pick in the tile-width template: kind mark, name, lines, overlap, session mark, state mark, the row's act. A count sheet's act opens its count, a checklist's starts or resumes its run, a shipment's opens its display; session marks stand on the rows (section 33's vocabulary); the lifecycle stands in the display head (Clone, Ship, Cancel, Close beside Filter and export) and New in the list head. The kindless file row stands with its match mark and no act. The session opens in the display tile's place with the sheet list folded beside it (MA1); a checklist run stands the same way (MA3: Check group, the failed line's note, Complete in its close bar); the blind standing stands the same way (MA4); the selection-aware search stands on the merged home (MA5: the query in the list head, the scope chip in the display head, the sheet's lines in the display).

MB, the pick list widened to every sheet, 48: what it dresses it dresses lawfully, and it loses the display family entire (no lines, no overlap, no memberships, no session standing, no Resume) and the section 36.1 ruled form; selection-aware search is impossible on it, there being no display for a scope to land in.

MC, the grid inside the display tile, 34, falls on its own captures and measures: the Add find act clips 24.1 px past the tile's edge; the preview stands over the selection bar, covering the Variance column and the mark-all act; its list is not merged at all (no count or checklist kinds, no pick acts, no session marks); its display head states SHIP-1016's whole-sheet counts over the Ready lot count's grid, one tile carrying two scopes; its close bar stands below its tile in the capture.

The critic graded the round before its cures and its grades and falls are the record's: MA 62 falling, MB 48, MC 34, the ordering standing. MA's falls and their cures, each re-measured on the cured face: the close bar stood in no MA state (the session could not be closed from the merged surface); MA1, MA3, and MA4 now carry the grid's own close bar entire, its bottom at its tile's bottom (MA1: close bar bottom 2434.6, tile bottom 2434.6; legend bottom 2260.7 inside the tile), which also cures the grid legend standing below the tile's edge on the uncured MA1. The selection bar's Mark all act protruded 10.9 px past its bar in the tile; the bar wraps inside session tiles, its acts' right edges inside its own (max 948.1 against the bar's 982). MA0's list legend keyed Kind and Session only while State and Match marks stood on its rows; the legend now keys State and Match as well, the mark column carrying the row's standing mark (state for sheets, match for files), both keyed. Lifecycle acts Clone and Cancel stood nowhere; they stand in MA0's display head. The checklist run and the blind standing stood in no MA state; MA3 and MA4 dress them. The search rule stood asserted, not dressed, on the merged surface; MA5 dresses it.

Corrections to 36.2, from the same critic: the search states SS1 and SS4b dress two list standings under a selection, and the rule as landed named none; the rule now stands in spec/frontend.md (the list's standing is the set-level query's product, with the pick, the in-selection entry, and the scope's return each stated), under which both states dress consistently and neither is redressed. The fact census sentence of 36.2 does not survive its face: on SS1 the sheet's name stands three times (the list row, the display title, the scope chip), the title and chip adjacent; the census records the three standings with their distinct carriers (the set's row, the tile's subject, the scope with its clear act, the chip being the spec's own device from the sheet model's Movement passage) as a named standing of the form, not as no fact twice. The counts sentence is corrected: the counts standing are per-sheet and whole-sheet; no set-total count stands on the surface, the list carrying no total; the leg that stands is that no count states a filtered subset as a whole. The facet overlay's search facet is dressed in no SS state; it stands by inheritance from the base face's dressed facet pop. The one-SearchField sentence stands under the frame and surface distinction: the frame's Command Center field is frame furniture, the surface's field is one.

Spec restated: spec/frontend.md's operational passage re-homes the sheet pick to the sheet home (the pick face's list-row template, its acts, its search and facets, its session marks, and its import standing restated there; the pick states stand re-dressed as the merged home's states in sheet-merge.html, and ops-count.html's pick states stand superseded as faces, their session states standing), and the Sheet displays passage gains the count standings (the kind set standing on the list, the pick acts, the session marks, the sessions home retired as a surface). The working surface itself is unchanged: the grid, its three marking levels, the blind form, the close rule, and the preview stand as sections 33 to 35 dressed them, reached from the merged home with the sheet list folded beside the work.

### 37.1 The rearrangement: the merged home's dead-space account (owner finding, 2027-01-02)

The owner's finding on the merged home of section 36.3: the home carries a lot of empty space, the sheet rows and the sheet explorer standing at equal space. His model is Excel: the rows are the work and take the face, the explorer chrome is compact. His two named directions, rearrange considering the 3D viewer layout or use a dialog, are not exclusive. The baseline is MA as shipped, measured per region in section 29.6's form (a region's dead space is its box minus its content bottom; headless Chromium, DSF 1; desktop 1440 by 1000, tablet 768 by 1024; the account stands on the run whose list reading matches the census's full list standing, confirmed by a second run under a splitter corrected to cut on every caption class in the file).

MA's account, desktop: MA0 at rest, dead 319,855 of the 807,732 surface (39.6 percent): the list frame 58,478 (460 wide, content 601.9 of 729) and the display frame 261,377 (648 wide, content 325.6 of 729: the display's eight dressed lines end a third of the way down a full-height tile). MA1, session open: dead 172,040, the whole of it the folded list (the fold renders at the tile's declared minimum 340, not at the 208 its dress names; its content stands 343 of 849). The session frame itself stands at 768 with its content exceeding its height by 8.2 (857.2 against 849). MA3 and MA4 stand the same way: dead 132,008 each, the fold's 131,240 of it. MA5, the search standing: dead 436,211 (54.0 percent), the list's 58,478 and the display's 377,733 over a two-line result. The principal total (rest plus session) is 491,895. At tablet the frames stack and the dead reads near zero by area; the cost stands as overflow instead (MA1's session content exceeds its frame by 280 at 768). Two further defects stand in the shipped face: the broken tag lass="oa-preview"> renders as visible text in MA1 and in MC0 (two occurrences in the file, the MA1 one census-visible), and an earlier reading of this round that placed a close bar as a frames sibling compressing the session frame does not survive the corrected splitter: that element stands in the preview state following MA1, not in MA1, and the record carries the corrected form here.

### 37.2 The candidates

Three rearrangements were dressed in sheet-merge.html's replacement states, each preserving sections 33 to 36 entire (the merged home's acts and marks, the three-level marking, the blind form, the close rule, the preview, the selection-aware search); the working-grid states in every candidate are the shipped faces' blocks standing unchanged, census-identical to MA's.

EX, the Excel form, wins. The displayed sheet's lines take the face: the display, and in session the working grid, stands in a stage at the surface's full width (1120 at desktop), and the sheet population stands as a tab strip at the foot in the kit's own tab form (SectionTabs' ui-tabs and ui-tab, verified in src/ui): one tab per sheet carrying its kind mark, name, line count, and session and state marks, the strip scrolling its length. The strip's expansion (one act on its list act) stands the full Sheets list over the stage in a panel at the list's tile width, the shipped list entire with its search field, its legend, and its rows' counting acts; the row itself is the display act. Lifecycle stands in the stage head, New and Import in the strip. Its account: EX0 dead 0 (the display's table scrolls its set inside the stage; 40 of the sheet's 98 lines are dressed), EX1 dead 1,120, EX3 and EX6 the same, EX4 dead 0, EX2's panel interior dead 1,380 (three pixels at its foot). Principal total 1,120 against MA's 491,895, a reduction of 99.8 percent. At tablet the stage stands full width and the strip scrolls: dead 0 at rest, 448 in session. Its named costs: counting a sheet not currently displayed takes one act more than MA (expand the strip, then the row's act; or display it by its tab, then the stage head's act), counting the displayed sheet takes one act as before (its act stands in the stage head), and in the sparse standings a full-width stage shows a sparse result's emptiness at full width: the search standing's stage dead height is 625.0 against MA5's display 582.9, the difference being the strip's own height, while MA5's list dead of 58,478 has no counterpart (the expansion is an overlay, accounted at its interior's 1,380).

VW, the viewer form, 112,932: the display stands stage-dominant at the viewer's proportions with the list as a serving side column at 232, its rows carrying the counting acts under the name (a two-line row form, the list's own narrow standing of section 34). At rest it is the best face in the round (dead 232) and its act counts match MA's exactly. It falls in session, where the folded column carries 111,824 of dead beside every grid, and it falls at tablet, where the column and the frame's sidebar leave the stage 204 wide with the display table clipped mid-word and a row's act protruding past the column's edge.

DG, the dialog form, 296,590: the sheet rows take the whole face at rest, each row carrying its two entrances by name, and the explorer display opens in the kit's dialog form (the Overlay's ui-overlay and ui-overlay-panel, verified in src/ui) over the rows. Its session states match EX's (dead 1,120), but its rest face carries the round's worst standing dead (295,470: the population ends at 561 of the card's 825, the card running full height under nine rows), every display pays the dialog's open and close acts, and the critic's falls stand against it in 37.4.

The combination the commission names (a dialog for the explorer over a strip or column home) was graded and stands rejected on the faces: in EX the display already takes the stage, so a dialog over it duplicates the display it would carry; over VW it cures nothing, the column's session dead and tablet fall standing untouched. The critic's state-split hybrid (VW at rest, EX in session, principal total 1,352 against EX's 1,120 on the same account once EX0's cured measure stands) is priced and rejected in 37.4.

### 37.3 The two entrances, the empty standings, and navigation (owner semantics, 2027-01-02)

Open has two purposes and the act names which; the rearranged home carries the semantics as standings, and they bind every form the home may take. The display entrance (the strip's tab, the expansion row itself, the dialog's Display in DG) is read standing: it admits the sheet's lines, memberships, and overlap, claims no session, and carries no entry act; counting from a display is a further named act standing in the display's head (Open as count, Start run, or Resume where a session stands), never a mode the display silently grows. The counting entrance (the same named acts on the expansion's rows and in the stage head) claims the session under sections 33 and 36. No undifferentiated Open stands on any face of the round; the word survives only as the legend's key for standings, as it did in MA. The displayed sheet's own display entrance stands disabled where a form carries it as a button (DG0), its target already standing.

The empty standings. Where no sheet is selected and a population stands, the stage head stands with the lifecycle and display acts disabled, never absent (EX0N: Clone, Ship, Cancel, Close, Filter, and the export act disabled over the stage's empty fact), and the counting act stands absent, its name being the selected sheet's kind-derived purpose, which no selection exists to name. Where no sheets stand at all, the open acts stand absent and the intake acts stand (Import and New in the strip, EX0E): the estate's honest-empty form, the population's home carrying the empty fact and the acts that end it.

Navigation with unstaged work. The session is a StateStore record (section 33) and its line acts commit in place per act, so entered work cannot stand unstaged behind navigation; the one residue the model admits is a typed-but-uncommitted stepper value, and its rule is commit-on-leave: the value commits on the act that leaves the field (a step, a mark, a group move, a sheet switch), so no guard stands and navigation away is a non-event by construction. The session record carries the working position (group and current line), and Resume restores the exact standing: EX4 dresses it (Bay 3 Tool Count displayed in the stage while Motor Pool Count's session stands; its Resume act stands on the session's strip tab and in the expansion, and the displayed sheet's own Open as count stands in its head). The checklist run carries the same rule, its failed-line note being the same residue class. The display entrance carries no work; its navigation is free.

### 37.4 The critic's verdicts and the cures

The clean-context critic concurred in EX with margins (over VW 111,812 on the cured account, over DG 295,470) and returned falls, each cured or carried here. On EX: the no-selection head stood absent in the first build (the lifecycle acts nowhere in EX0N); it now stands disabled in the stage head, verified in the state's census and capture. EX2 and EX5 had not been re-measured after the block cures; re-measured, every EX state reports page overflow 0 at both widths. The word census is restated in its correct form: the candidates carry no prose beyond MA's standings, and the states whose raw counts exceed their MA counterparts (EX2 248 against MA0 218) exceed them in sheet-name data standings on the strip and in the panel, served values being data and exempt from the prose census; no explainer sentence stands on any candidate face. On DG, recorded as its falls: its kindless file row carries a Display act, against the kindless-no-act rule of sections 34 and 36 (MA observes it); its dialog loses the display head's Filter and export acts, which stand nowhere in DG1; no DG state dresses the selection-aware search; DG3 dresses no Resume standing; and its dialog's table clips at the panel's right edge in capture. On VW: the tablet fall and the session fold dead of 37.2, and at 768 a row's Open as count protrudes past its column's left edge. The hybrid of the critic's C10 dissent (VW at rest with EX in session) prices at 1,352 against EX's cured 1,120 on the principal account and does not beat it; it also buys its rest figure with a second form the home switches to when a session opens and a third standing at tablet, where VW's rest face falls: the home holds one form in every state and at both widths, which is the owner's Excel model itself (the tabs stand at the foot in every state), and MA's rest-and-fold precedent is one list at two widths, not two forms. The shipped-face defects of 37.1 (the fold's width, the lass text in MA1 and MC0, the session content's 8.2 excess) stand cured by replacement: the winner's faces are built from the shipped blocks with the broken tag's text standing nowhere, the fold retired with the tile pair, and every winner state measuring page overflow 0.

### 37.5 The winner's standing and the spec

The merged home stands rearranged as EX: sheet-merge.html now carries the winner's states (EX0 rest, EX1 session, EX2 strip expanded, EX3 checklist, EX4 navigation and Resume, EX5 selection-aware search, EX6 blind, EX0N no selection, EX0E empty home) with the losers' principal states standing as graded evidence (VW0, VW1, DG0, DG1). The working surface is unchanged from sections 33 to 35: the grid, its three marking levels, the blind form, the close rule, and the preview stand as dressed there, reached in the stage with the strip at the foot. Spec restated: spec/frontend.md's Sheet displays passage now stands the home as a stage and a strip (the display or the working surface in the stage at full width; the Sheets list as the strip and its expansion; the count standings and the two entrances carried there), its Search passage re-homes the field to the expansion's head with the scope chip in the stage head, and the operational passage's sheet pick is restated to the strip home (the pick acts on the expansion's rows and in the stage head, the display entrance and the counting entrance named apart, the empty and no-selection standings, and the navigation rule of commit-on-leave with Resume restoring the session record's position).
