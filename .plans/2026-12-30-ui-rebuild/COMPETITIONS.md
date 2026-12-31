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
ruled by competition, pending the owner's ratification.

Test bed for every candidate: mockup-hybrid-final.html, the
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
form, ruled by competition, pending the owner's ratification.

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
Winners are ruled by competition, pending the owner's
ratification. Cures named under a winner stand as build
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
tiles carry the pack's actual depiction thumbnails, on the
session cell member, with ID no-wrap and a bottom-anchored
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
