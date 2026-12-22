# Zoom and Orientation — the Rule, and the Census of the Current Face

The account of the zoom-and-orientation act, 2026-12-21.
Published as ZOOM-ORIENTATION-2026-12-21.md in Drive
Docs & Specs and Reports & Audits, beside the seed and
persona comparison and the flow criteria dossier.

## 1. Basis and method

The owner's direction (2026-12-21 11:53 EST): certain
views may require a separate popup for a zoom-in rather
than attempting to squish all in the available width;
shopping and games such as War Thunder are named
exemplars, as well as the other seeds; figure those out.
The owner's addition (2026-12-21 11:56 EST): orientation
is the other escape from squishing, beside the popup.
The map, the SVG surfaces, and the 3D models all attempt
to fit in portrait mode; it was never stated that the
app cannot at least try to force landscape, whether the
content needs more width or more height, or simplifying
controls and display in the constrained axis; all of
that is already in the seeds.

The act researched the pattern at its sources (§2's
citations), derived the rule in decidable form as a
numbered addition to the flow criteria (FC-25 to
FC-31), and censused the current face against both
legs — the popup leg and the orientation leg. The
current face is read on the checkpoint line's current
base: origin main at checkpoint-015 (G-C4 v3.7.0,
commit c9e7dc1), its tree read in source at the
deployment workspace, its loaded face as graded by the
sixth critic pass and the representation census.
Evidence classes are named per surface, as the route
reference names them: capture, drive, source. The
checkpoint-016 candidates enter at candidate grade
only (§4). Research, grading, and publication only; no
code was edited in this act.

## 2. The rule (FC-25 to FC-31)

A numbered addition to the flow criteria dossier
(FC-01 to FC-24), in that dossier's form: criterion,
sources, decidable form. The dossier's contested
section is read for consistency: no criterion here
rests on a click ceiling, a step count, or any item
that section records as unsupported.

### FC-25 — Content whose reading needs size opens at size

Criterion: A view class requires a dedicated zoom
popup — a focused detail surface opened over or beside
the working surface, at the size the content's
legibility and manipulation need — when the content
cannot be read or worked at the width the working
surface gives it in the persona's working orientation.
Four properties of the content decide, any one
sufficing: (i) spatial extent — the content is a space
(a map, a plan, a model) whose reading is relational:
position against position, not line after line;
(ii) media resolution — the held asset resolves finer
than its inline rendering, and the persona's reading
task (a callout, a marking, a defect, a label on the
object) needs the finer reading; (iii) detail density —
load-bearing marks, labels, or callouts render below
legible size at the inline width; (iv) manipulation —
the persona rotates, slices, isolates, measures, or
picks parts of the content, acts whose viewport and
controls cannot share the constrained width.

Sources: Baymard Institute, product-image research
(56 percent of users' first act on a product page is
exploring its images; 25 percent of sites serve images
insufficient for visual evaluation — 14 percent
resolution, 11 percent cannot zoom sufficiently, 5
percent insufficient zoom level even where zoom
exists; images that could not be zoomed sufficiently
were a direct cause of abandonment in testing) —
https://baymard.com/research-articles/ensure-sufficient-image-resolution-and-zoom
; Baymard, mobile image gestures (40 percent of 50
top-grossing US mobile sites fail to support pinch or
tap zoom for product images; users tried the gestures
unprompted and would not buy what they could not
inspect) — https://baymard.com/research-articles/mobile-image-gestures
; Amazon Seller Central (zoom enables at 1,000 px on
the longest side; 1,600 px recommended) —
https://sellercentral.amazon.com/gp/help/external/G1881
; eBay listing guidance (buyer zoom enables at 800 px
on the longest side; ~1,600 px recommended) —
https://www.ebay.com/help/ebay/blows/chunks?id=4148
; Nielsen Norman Group, ecommerce product pages
("enlarged view of image(s)" a must-have; zoom or pan
on top of it) — https://www.nngroup.com/articles/ecommerce-product-pages/
; War Thunder's viewer forms (§2.1).

Decidable form: For each covered surface, at the
persona's working width in the working orientation,
measure the rendered size of the smallest load-bearing
detail (the smallest label, callout, or mark the
persona must read to work the surface) and the stage
the manipulation acts share with their controls. Fail
if a load-bearing detail renders under legible size
(text under 9 px effective, a pick target under the
platform's minimum), or the manipulation stage renders
under its own working minimum, and no popup form
stands. A zoom that scales a low-resolution rendering
without fetching or holding the finer asset is zoom in
name only and fails (ii) on the same measure.

### FC-26 — The popup carries the same record, its acts, and the return

Criterion: The popup opens the same record the working
surface stands on — the same model, plate, page, or
item, not a copy or a summary. Where the exemplar
class carries acts inside the focused surface, the
popup carries the surface's acts on that record (the
quick view carries its purchase act; the inspection
carries the viewer's own manipulations and selections).
Return restores the working surface exactly: scroll,
filter, selection, and in-progress state as FC-07
requires of any return, and closing by the platform's
back affordance closes the popup to the surface
beneath it, never past it.

Sources: Baymard, back-button expectations (overlays
and lightboxes are the first of four back expectations
and 37 percent of sites fail it: users perceive an
overlay as a page laid over the previous page and
expect Back to exit it to that page, state intact) —
https://baymard.com/research-articles/back-button-expectations
; Baymard quick-view guidance as reported (the overlay
carries enlarged images, price, options, and the
add-to-cart act, with a prominent path to the full
record; mobile testers mistook an under-carrying
overlay for the whole record) —
https://baymard.com/blog/ecommerce-quick-views
(reported through dated secondary accounts of
Baymard's testing, named as such); Nielsen Norman
Group, modal and nonmodal dialogs (a visible close,
Escape, keyboard access inside the overlay; inputs
saved if the overlay closes accidentally) —
https://www.nngroup.com/articles/modal-nonmodal-dialog/
; FC-07 of the standing dossier.

Decidable form: Open the popup from a working surface
whose state has been set (filter, scroll, selection).
Pass if: the popup's record is the record selected;
every act the surface offers on that record is either
inside the popup or the popup is view-only by the
class's own form (image viewers are view-only in every
exemplar; inspection and quick-view forms are not);
close by each offered route (close control, Escape,
Back) returns to the surface with its state
field-for-field restored.

### FC-27 — What still fits inline: simplify, do not popup

Criterion: Sequential content — lists, queues, forms,
text records, and tables whose columns convert to
rows — does not take the popup. Its escape from the
constrained width is simplification in the constrained
axis: the table becomes a card stack, the split pane
becomes a stack, the toolbar sheds to an overflow or
an inspector, and the content keeps the axis. An
overlay whose content needs its own scrollbar plus
several internal navigation mechanisms is the signal
that the content belongs on its own surface, not in a
popup.

Sources: Nielsen Norman Group, overuse of overlays
(the content-size limit above, stated on its Apple
support example) — https://www.nngroup.com/articles/overuse-of-overlays/
; FC-08 of the standing dossier (disclosure at most
two levels, never for decision-critical facts).

Decidable form: Classify the surface's content:
relational/spatial/media/manipulated (FC-25) or
sequential (this criterion). Fail a sequential surface
that opens a popup to escape its width, and fail a
surface of either class whose narrow form silently
drops load-bearing content instead of converting or
opening it.

### FC-28 — The axis is the content's

Criterion: Each view class declares the axis its
legibility and manipulation need — width, height, or
either — read from the content's own geometry and the
persona's manipulation of it, not from the device's
standing orientation. Width-needing: maps and plans
(read across), vehicle and assembly models (profile
and orbit), wide plates and diagrams, timelines.
Height-needing: trees, queues, long tables, forms.
Either: text records, lists, card stacks. A surface
served in the orientation that denies its needed axis
is squished by construction, whatever its other forms.

Sources: the seed forms at their sources (§2.2): the
shadow board's working-size measure (T5, amendment 1:
the grid's working area fits the viewport at working
size, the build's own chrome counted in the measure);
the common picture's one-screen form (FB-T9: every
container and place on one screen at desktop working
size); ATAK's moving map as the whole display (T9's
extraction from the ATAK 5.3 manual: the map is the
product, the toolbar stands on it, there is no home
separate from the map); War Thunder's inspection
forms (§2.1).

Decidable form: For each covered surface, state its
needed axis from its content's geometry (a plan's
aspect, a model's profile, a diagram's plate) and
check the served orientation against it. Fail a
width-needing surface served only in portrait at
phone width with no FC-29 form standing.

### FC-29 — When the standing orientation denies the axis, the forms in order

Criterion: Where the persona's working orientation
denies a surface the axis FC-28 names, the escapes
stand in this order, and a surface takes the first
that its platform and content allow: (1) request or
force the needed orientation — on the web, the
orientation lock where the platform grants it (an
installed or fullscreen context), and where it does
not, a rotate state that asks for the turn and
re-renders on it; where the platform gives neither,
the games' standing answer is the dedicated full-size
mode of §2.1, which takes the screen the turn would
have given; (2) simplify controls and display in the
constrained axis so the content takes the axis —
toolbar to overflow or inspector, standing chrome
shed, the content's share of the viewport measured
with the chrome counted, in T5's amendment form;
(3) open the zoom popup under FC-25 and FC-26.
Skipping a form states its ground (the platform
refuses the lock; the simplification would drop a
load-bearing control; the content needs manipulation
the popup's size still denies at phone width, in
which case (1) and (3) combine).

Sources: T5 amendment 1 (chrome counted in the
working-size measure) — webapp-loop/themes/T5-shadow-board.md
; RP-105's priced cure (the CAD work-zone rule: phone
toolbar sheds to the inspector/overflow segment) —
webapp-loop/representation-alternatives.md; FC-25 and
FC-26 above; the games' and mapping viewers' forms
(§2.1, §2.2).

Decidable form: For each width-needing surface at
phone portrait: name the first standing form. Pass
if (1), (2), or (3) stands and the content's
load-bearing details measure legible in it. Fail if
none stands and the surface renders compressed.

### FC-30 — Orientation is per-surface, and never a trap

Criterion: An orientation request belongs to the
surface that needs it and releases when the operator
leaves the surface; rotating back restores the prior
form and its state. No sequential act (a form, a
queue, a count) may require a turned device; the
turn serves spatial, media, and manipulated content
only. A surface that holds the device turned against
the operator's next act has traded one squish for
another.

Sources: FC-16 of the standing dossier (interruption
and resumption are designed); FC-07 (return preserves
the work and the place).

Decidable form: Enter the surface, let it take its
orientation, leave by navigation and by Back. Pass if
the orientation releases on exit, the destination
renders in its own form, and no state was lost in
either turn.

### FC-31 — Zoom state is the surface's state

Criterion: Zoom, focus, and sector state belong to
the record's surface: leaving and returning restores
them (FC-07, FC-16), and a jump from one surface to
another on the same record carries the record, with
the receiving surface opening on it. A zoom that
silently resets on navigation, and surfaces on one
record that cannot reach each other, are findings
under this criterion.

Sources: FC-07 and FC-16 of the standing dossier;
Gemini's own checkpoint-016 flow audit, candidate
grade (§4).

Decidable form: Set a zoom or focus on a record,
navigate to a sibling surface and back. Pass if the
zoom or focus stands as left, or its reset is stated
on the face as the surface's form.

### 2.1 The games' forms

Researched at the publishers' own sources (Gaijin's
devblogs and changelogs, the War Thunder wiki,
Wargaming's release notes, CCP's devblog and support
pages, Bungie's patch notes), with observable-product
evidence flagged where a form rests on it.

**War Thunder (Gaijin)** separates inspection into
layered forms on one model, and the model never
shrinks to fit a panel. The hangar is the working
surface: the selected vehicle stands at full screen
at working size, its Stats Card overlaying it, and
the card's buttons open the inspection forms
(old War Thunder Wiki, Hangar user interface —
https://wiki.thegodworm.dev/wiki/Hangar_user_interface).
The **Armour viewer** is a mode applied to that
full-size model: plates colour-shaded by thickness,
the model rotatable, hover reading the actual
thickness at the point under the cursor, external
elements disable-able for a clearer read (Update
1.85 — https://warthunder.com/en/game/changelog/current/912).
The **X-Ray viewer** is a second mode on the same
model: the hull translucent, internal modules and
crew positions visible in place, hover naming them
(devblog — https://warthunder.com/en/news/5569/current).
**Protection Analysis** launches from inside the
armour mode and carries manipulation, not viewing:
choose the attacking vehicle, its shell, and the
range; aim the shot on the model with the cursor;
the result computes immediately on the game's own
penetration model, naming the modules and crew the
shot would damage; a later update fires the simulated
shot itself (1.85, above). Return is a mode stack:
close the analysis to the armour mode, toggle the
mode off to the hangar as it stood. No form in the
set renders the vehicle small in order to stand
beside other content; where the tracker's viewer
embeds its model in a card, the exemplar class gives
the model the screen and layers its modes over it.

**Destiny 2's item inspect (Bungie)** is the
dedicated-screen form: from the inventory grid,
Inspect opens one item full-screen — the model large
and rotatable (rotation added in Patch 7.1.0 —
https://d2.destinygamewiki.com/wiki/Version/7.1.0),
its full stat and perk reading beside it, and its
acts standing inside the screen (mods, shaders and
ornaments through its appearance layer, infusion,
lock). Dismiss (Escape) returns to the grid as it
stood.

**Escape from Tarkov's inspect (Battlestate)** is
the floating-window form: double-click or the
context menu opens the item as a window over the
stash grid, windows stacking, each carrying its full
action bar (reload, unload, modding, repair, insure,
discard, and their kin) and its component slots,
attachments dragged in and out in the window.
Escape closes the last-opened window, in stack
order, back to the stash (official wiki, Controls —
https://escapefromtarkov.fandom.com/wiki/Controls;
the action bar's contents are observable-product
evidence from product captures).

**World of Tanks' Armor Inspector (Wargaming)** is a
tab inside the full-screen About Vehicle screen:
colour-coded armour zones on the model, hover
reading nominal thickness, effective thickness along
the view angle, and hit angle; Update 2.2 adds
turret rotation and attacker/shell selection to test
protection in realistic scenarios; a universal Back
button returns to the garage or the previous screen
(release notes 2.0 and 2.2 —
https://worldoftanks.com/en/content/docs/release_notes/release-notes-2-0/).

**EVE Online's fitting window (CCP)** adds the
non-committing form: a dedicated window whose
simulation mode swaps the real hull for a hologram,
every fitting act inside it reversible by design,
with commit offered only as named exit acts (save,
apply, buy) — the popup carrying acts under FC-26
with the irreversibility discipline of FC-22/FC-23
(devblog — https://www.eveonline.com/news/view/fitting-simulation-virtual-ship-fitting-in-eve-online).

The class's shared form, across all five: inspection
opens at the size the object needs, as a mode or
screen of its own; the manipulation the persona
performs stands inside it; return is one act to the
surface as it stood. None of the five compresses the
object into the working surface's leavings.

### 2.2 The seed forms

This side's seeds state the size discipline without
naming the popup: T5's amendment 1 prices the board's
working area fitting the viewport at working size
with the build's own chrome counted — a board that
cannot fit at working size is a defect of the build,
not a fact of the board; FB-T9 carries the picture
whole on one screen at desktop working size, with
sector zoom as the picture's navigation device and
the full picture one act away from any zoomed view —
the zoom-and-return discipline in the seed's own
form; T9's extraction from the ATAK manual gives the
map the whole display, the toolbar standing on the
map rather than beside it. One gap in the seed
corpus is recorded plainly: neither side's seeds
name a game inspect or viewer form. The dossier's
games sweep mined loops (loadouts, crafting, maps,
radials), not viewer surfaces; its one Tarkov
mention (RF-1) is grid packing, refused as a T5
reskin. The inspect form therefore enters this rule
from the products at §2.1, not from the seeds; what
the seeds contribute is the discipline the form
satisfies (working size, chrome counted, the whole
one act away). Gemini's seed material names no zoom
or orientation form either; its behavioural
manifest's viewer is the G-C4 spatial panel itself,
graded at §3. The specimen register's media-mapping
ladder (specimen-comparison.md, item 12) prices
representations by locate-sufficiency — the cheapest
representation that locates — with fidelity bought
only by a named non-locate task; FC-25's property
(iv) is that rule's manipulation half, and its
property (ii) is the ladder applied to held media:
where the named task is reading the object, the
representation must reach the reading size.

## 3. The census of the current face

Each surface graded on both legs: **popup** (FC-25 to
FC-27, FC-31) and **orientation** (FC-28 to FC-30).
Verdicts: carries the form; squished (filed); outside
the rule, with its ground. Evidence classes per the
route reference.

### C1. The 3D asset viewer (AssetModelViewer, in SpatialModelsPanel, Home's Spatial Graph tab)

Content class: manipulation (orbit, X-ray, isolate,
slice, explode, outliner pick) over spatial extent —
FC-25 (i) and (iv) both. Needed axis: width (the
stage, the outliner, and the inspector are three
columns of one act).

Current form (source): the viewer stands embedded at
the foot of a panel of cards inside a Home sub-tab
(SpatialModelsPanel.tsx:483; SpatialGraphTab.tsx:125).
Its canvas sizes to its container with a floor of
240 by 220 px; its own zoom is a camera slider
(0.5 to 2.4) inside that stage. Ten or more toolbar
controls wrap over the viewport at 390 px (RP-105,
standing open). No focused form stands: no fullscreen,
no popup, no expanded mode anywhere in the component.
No orientation form stands: the tree carries no
orientation request, no orientation media query, and
no landscape form in any stylesheet (the only
landscape strings in the tree are spreadsheet
page-setup values).

Verdict: **squished on both legs.** Popup leg fails
FC-25 (iv): the manipulation class's exemplar (the
War Thunder inspection mode, §2.1) opens dedicated
at the whole screen; this viewer works its
manipulations inside a card's width, at phone width
inside a wrapped toolbar's leavings. Orientation leg
fails FC-28/FC-29: width-needing content served in
portrait with none of the three forms standing — no
landscape request, no axis simplification of its own
(RP-105's cure is priced, unbuilt), no popup. Filed
as ZP-01 (popup) and ZP-02 (orientation). Evidence:
source; RP-105's census leg (source-graded, its
phone crowding leg named judgement in its own row).

### C2. The 2D orthographic five-view (AssetModelViewer, 2D mode)

Content class: detail density — five projections
(side, front, rear, top plan, isometric) whose
reading is comparison and measurement. Needed axis:
width (the projections are wide plates).

Current form (source): the five projections render
as five small SVG cards in an inline grid
(AssetModelViewer.tsx, the amv-ortho-grid), each at
card size, with no open-large form, no zoom, and no
selection of one projection at reading size.

Verdict: **squished.** The shopping class's standing
answer for a plate that must be read is the enlarged
view (NN/g's must-have; Baymard's measured
abandonment where it fails); here no projection can
be opened at all. Orientation leg: the cards stack
in portrait, each narrower than its plate. Filed as
ZP-03 (both legs, one row: the cure is one form — a
projection opens focused, in landscape where the
device stands portrait). Evidence: source.

### C3. The bay and yard schematic (SpatialModelsPanel, Queue 2 card)

Content class: spatial extent — a real-scale plan
(yard frame 540 by 215 units) read relationally.
Needed axis: width.

Current form (source): the plan carries an inline
semantic zoom: the viewBox reframes Yard to Bay to
Tool Room under a breadcrumb, with a Zoom (Z) toggle
and Back (Esc) (SpatialModelsPanel.tsx:270-305) —
T9's sector-zoom form in kind, the full plan one act
away from any focused zone. Its labels at the yard
level render at 6 to 9.5 units in the 540-wide frame
(RP-90's instances stand open on the same face).

Verdict: **carries the zoom form in its inline sector
form; fails the orientation leg at the yard level.**
The sector zoom is the seed's own device and stands;
what does not stand is any axis form: in portrait the
yard level renders the whole 540-unit frame at phone
width, its labels at roughly 4 to 7 px effective,
below FC-25 (iii)'s legible floor, and the focused
zones — which are nearer square and would read at
portrait — are reached only after the yard level has
been read. Filed as ZP-04 (orientation leg only; the
popup leg stands answered by the sector form, whose
phone-width yard legibility is the row's measure).
Evidence: source; RP-90.

### C4. Plates — the plate detail image (Plates)

Content class: media resolution and detail density —
an illustrated parts plate whose callouts are the
reading task (the plate's parts list keys to the
image's callout numbers). Needed axis: width (a
plate is a wide diagram).

Current form (source): the detail renders the held
image as a plain inline image at the column's width
(Plates.tsx:64-66) — no zoom, no pinch, no lightbox,
no open act of any kind; the parts table stands below
it keyed to callouts the operator cannot enlarge to
read. The build's own kit carries the full form one
surface over (C6).

Verdict: **squished on both legs.** This is Baymard's
measured failure in its exact shape: the image that
cannot be zoomed sufficiently, on the surface whose
whole act is reading it. Filed as ZP-05. Evidence:
source.

### C5. Register — the item detail's photographs

Content class: media resolution — photographs held
against the item, the condition evidence the detail
exists to serve.

Current form (source): the detail's photograph
section renders a text list — each photo one list
item of its internal ID and caption (Register.tsx,
the photographs block) — with no image rendered at
all, and so no zoom form to grade. RP-57 stands on
the list's composition; this row is the media leg
beneath it.

Verdict: **squished, past the rule's floor:** the
media does not reach the face in any size, where the
rule's minimum is the inline rendering and its form
is the popup at reading size. Filed as ZP-06.
Evidence: source; the loaded-state drive's item
detail (mobile_day_item_detail.png in the
checkpoint's evidence) reads the same detail form.

### C6. Media — the document and media viewer (MediaViewer, in MediaMappingsTab and its mobile Drawer)

Content class: media resolution and detail density —
manual pages and held media, read at size.

Current form (source): the viewer carries the rule's
whole form: inline zoom and pan (0.5 to 3.5),
pinch and double-tap on touch, a full-screen modal
lightbox carrying the same page with zoom and pan
inside it (MediaViewer.tsx:732-745, the kit's Modal),
and a mobile Drawer form for the same viewer. Return
is the modal's close, Escape among its routes, the
underlying surface untouched.

Verdict: **carries the form, both legs.** The popup
leg stands as FC-25/FC-26 state them; the pages are
portrait documents, so the orientation leg's axis
matches the working orientation. Recorded as
standing, not filed: the build's own kit already
holds the form C4 and C5 lack, which prices their
cure as a re-use, not an invention.

### C7. Register — the item detail surface itself

Content class: detail density, sequential — a record
of some twenty fields, a condition act, a custody
and location reading.

Current form (source; drive): the detail opens as
the Register surface's own full view on the route's
parameter — the dedicated surface, not a compression
of the list — and at phone width takes the surface's
whole width (the checkpoint's mobile item-detail
capture stands in its evidence).

Verdict: **outside the popup rule, with its ground:**
the detail is the focused surface FC-27 names as
the overlay's alternative — content this dense
belongs on its own surface, and it has one. Its
composition defects stand filed in §9 of the
register (RP-07, RP-09, RP-10) and its photograph leg
is filed at ZP-06; the form itself stands.

### C8. Place — the tree and node contents

Content class: sequential, height-needing — a
463-node hierarchy and its contents lists.

Current form (source; capture; drive): the tree
descends in place with paginated contents; portrait
is its axis and serves it. The map form of Place
stands graded at SN-09 and the phone composition of
its contents at RP-05/IC-02.

Verdict: **outside the rule, with its ground:** a
height-needing sequential surface in its own axis
takes neither popup nor turn; FC-28 passes it. Not
filed here; its standing rows are named above.

### C9. The drill-through table (DrillThroughTable, Home)

Content class: sequential — a dense table whose
columns convert to rows.

Current form (source): at desktop, a horizontal
scroll with an explicit cue; at 640 px and under,
the table converts whole to a card stack, each card
carrying the row's identity, class, and its acts
(Inspect in Register; the plate door).

Verdict: **carries the alternative form:** FC-27's
simplification in the constrained axis, standing.
The dense-table class's answer on this face is the
conversion, and it is built. Recorded as standing,
not filed.

### C10. The bay heat map (BayHeatmapTab, Home's Spatial Graph family)

Content class: spatial grid — bays as cells with
counts, read across the grid.

Current form (source): a CSS grid of bay cells
inside the tab, at the tab's width; no focused form,
no axis form. Its labels' representation items stand
at RP-110 and RP-111.

Verdict: **squished in miniature, and recorded
rather than filed:** the grid's cells are aggregates
whose reading is the count, legible at cell size;
the spatial reading it feeds is C3's plan, where the
row stands. The heat map is named here so the census
is complete over the spatial family; no row is filed
on it, its ground stated.

## 4. The checkpoint-016 candidates, at candidate grade

The r3 and r5 candidates were graded in their passes
against other lists; neither pass's record names a
zoom, popup, or orientation form, and the r6
candidate publishes no tree to grade (its folder
carries its closure report, its own manifest, and an
empty screenshots listing). One candidate-grade
evidence item touches the rule: Gemini's own
CP016-FLOW-NAV-SEED-PERSONA-AUDIT names, as its P1-3,
that Register, Place, Plates, Identify, and Spatial
Graph stand as siloed routes with no shared active
selection and no zoom-preserving jump across views —
FC-31's instance, from the candidate line's own
audit, unverified by this side. No ZP row moves on
candidate evidence; the rows at §6 carry the note.

## 5. The critic finding, priced for the spec seat

Finding: no standing critic leg censuses the zoom or
orientation forms as a class. The representation
census caught the instances one display at a time
(RP-105's toolbar crowding, RP-90's micro-labels,
RP-117's embedded panel) — the inconsistency audit's
BS-14 shape exactly: every form catches instances,
none compares the surface against the size its
content needs. The harsh critic's census legs grade
a face's patterns; no leg measures a covered
surface's smallest load-bearing detail at the
persona's working width, asks whether a popup form
stands, or reads the surface's needed axis against
its served orientation.

Priced amendment (a finding for the record, routed
to the spec seat under the owner's direction that
critic changes go through spec; not applied in this
act): one census leg added to the harsh critic's
existing census set — the zoom-and-orientation leg:
for each surface in the covered classes (spatial,
media, plate and diagram, manipulated viewer), at
phone portrait, (a) the rendered size of the
smallest load-bearing detail against FC-25's floor,
(b) the popup form's presence or the FC-29 axis
forms in their standing order, (c) the return-state
check of FC-26. Priced as the blind-spot audit
prices harsh-critic amendments: a named leg of an
existing run's census sweep, inside the standing
leg's existing pass — no new form, no new run.

## 6. Rows filed

Filed in the canonical gap register as its §12
(ZP-01 to ZP-06), each row carrying the rule and its
source on its face, its alternative priced in the
correction plan's terms. All stand on Gemini's line
(G), owner unclaimed.

- ZP-01 — the 3D asset viewer has no focused form
  (C1, popup leg; FC-25 (iv), FC-26).
- ZP-02 — the 3D asset viewer's orientation: no axis
  form stands (C1, orientation leg; FC-28, FC-29).
- ZP-03 — the 2D orthographic projections cannot be
  opened at reading size (C2; FC-25 (iii)).
- ZP-04 — the bay plan's yard level in portrait: no
  axis form stands (C3; FC-28, FC-29; the sector zoom
  stands and is not the row).
- ZP-05 — the plate image cannot be enlarged (C4;
  FC-25 (ii) and (iii), FC-26).
- ZP-06 — the item detail's photographs render as
  text, never as images (C5; FC-25 (ii)).

Standing, recorded here and not filed: the media
viewer (C6, carries both legs), the item detail
surface (C7, the focused surface itself), Place
(C8, its own axis), the drill-through table (C9,
the simplification form standing), the bay heat map
(C10, recorded with its ground).

With §12 filed, the register stands at 424 items:
403 open, 7 implemented-unverified, 11
closed-verified, 3 closed-other.
