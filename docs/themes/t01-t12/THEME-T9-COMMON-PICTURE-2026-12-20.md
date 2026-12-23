# T9 Common Picture

Admitted at the round 4 generator commission G4, on
behavior extracted from the ATAK 5.3 user manual.
Reference product: ATAK (Android Team Awareness Kit),
Government-off-the-Shelf, Software User Manual Version
5.3, 18 November 2024, marked Unclassified. The catalog
records this manual as the G-pool's one documented
behavior source meeting the U2 bar; the extraction below
is from the manual's text, read whole for the sections
named. No vendor page stands anywhere in this record.

## Extraction: the behavior the manual states

- **The moving map is the product** (ATAK Overview). ATAK
  is "an extensible moving map display that integrates
  imagery, map and overlay information to provide enhanced
  collaboration and Situational Awareness (SA) over a
  tactical meshed network." A session opens onto the map;
  the toolbar stands at the top of the map display, alerts
  and notifications stand in the lower left, and there is
  no home separate from the map.
- **The Self-Marker and live markers** (Placement,
  Self-Marker). The operator's own marker stands at their
  current location. Other users appear as colored circles
  by team affiliation with role lettering inside; a
  diagonal line on a marker means its GPS location is not
  available, a solid marker means it has reception: the
  marker itself carries its live state. A contact who goes
  offline turns yellow in the contacts list and gray on
  the map (Contacts).
- **Tap opens a radial** (Radial Menus). Selecting a
  marker opens its radial menu: Details (coordinate,
  elevation, name, type, remarks), Attachments, Send,
  Fine Adjust, and sub-radials. A marker can be broadcast
  to all members or sent to specific recipients; Auto Send
  broadcasts updates about once every 60 seconds.
- **The Overlay Manager is the lens system** (Overlay
  Manager). Map objects sort into categories (Teams,
  Alerts, Markers, Data Packages, Navigation, Shapes,
  Hashtags, and others). Each category carries a tri-state
  visibility eye (all visible, some visible, none
  visible). Selecting a listed item pans the map to that
  item and displays its radial. With Show All unchecked,
  the listing filters to items in the current map view;
  listings can be sorted by proximity to the Self-Marker
  and searched.
- **Off-screen indicators** (Other Overlays). Indicators
  appear for newly placed or received markers that are
  outside the current map view but nearby.
- **Packages are assembled by spatial selection** (Data
  Package Tool). A data package is built by Map Select,
  File Select, Overlays, or Lasso (drawing around items
  on the map); it carries its creator's callsign and its
  item count on its face, its contents' visibility can be
  toggled, and it is sent to contacts or a server so the
  whole team holds the same operational information.
- **Live tracking state** (Bloodhound). A tracker-to-target
  line updates as either point moves; its ETA thresholds
  change the line's state (flashing, then yellow, then
  red) as the target nears. COP Refresh removes temporary
  map items as one named act.

## What does not transfer, stated before any mapping

ATAK is geospatial and the tracker serves no coordinates:
no latitude, longitude, or MGRS stands anywhere in the
register, the place tree, or the plates. GPS positioning,
range and bearing, terrain routes and navigation cues,
geofencing, viewshed, and the video and radio tools have
no served tracker analog, and this candidate claims none
of them; a lane that built one would convict under S8 and
the floor. Proximity sorting and Bloodhound ETA do not
transfer for the same reason. Hashtags and sticky tags do
not transfer: no served tag field stands. What transfers
is the behavior form that maps onto served spatial forms:
a picture as home, tap-to-radial, overlay lenses with a
viewport-following listing, state carried on the marker,
edge indicators for what stands outside the view, and
package assembly by spatial selection.

## Mapping onto the tracker objects

| ATAK behavior | Tracker object it maps onto |
|---|---|
| Moving map / common operating picture | One picture per population, composed from the served place contents and plate forms: places and containers as the picture's ground, kits and containers as its markers |
| Self-Marker | The operator's standing place: the container or place an open session is working, marked on the picture; the picture opens centered on it |
| Other users' markers with role and availability state on the marker | Open sessions, holds, and shortfalls as markers carrying their standing on the marker itself (session open with lines remaining; hold blocking its event; hole with its count) |
| Radial menu on a marker | The marker's radial of served acts only: open the singular, open or advance its count session, receive against it, decide in the SF2-bounded form, attach evidence, add to a package |
| Overlay Manager categories and tri-state eyes | Overlay lenses over the picture: Holds, Holes, Sessions, Alerts, Packs; one tri-state visibility control per lens |
| Show All off: listing follows the map view | The overlay listing lists exactly the markers in the current picture view when its show-all is off |
| Selecting a listed item pans the map and opens its radial | Selecting a listing row pans the picture to that marker and opens its radial; the operator never leaves the picture for a list surface |
| Off-screen indicators | Edge indicators for shortfalls and holds outside the current view, naming their container; selecting one pans the picture to it |
| Alerts in the lower left | Shortfall and hold alerts standing at the picture's edge, as state, not narration |
| Data Package by Lasso, Map Select, or Overlays | The hand-off package assembled by spatial selection: lasso a container's slots, tap markers, or select from the overlay listing; the package face carries its creator and its item count |
| COP Refresh | One named act that clears temporary picture items (working markers a session placed), leaving served facts untouched |

## The five commitments

**1. Organizing interaction model.** The common picture
is the surface. One spatial picture per population,
composed from served place and plate forms, carrying
every container and place as a marker with its served
standing (hole counts, holds, open sessions). A session
opens onto the home projection: the picture centered on
the operator's standing place, the picture's markers
stating what needs work before the operator chooses
anything. There is no home separate from the picture.

**2. Navigation behavior.** Spatial movement. Navigation
chrome is the picture's own toolbar and its overlay lens
strip, never a tab bar over panels. The operator pans and
zooms the picture; tapping a marker opens its radial of
served acts in place; selecting from the overlay listing
pans the picture to the marker and opens its radial.
Return is to the picture as it was left (center, zoom,
and lenses standing). Identify is a standing picture act
(the Identify trigger): a fragment keyed at the picture
pans to the item's marker and opens its radial, never a
separate home. What is never more than one act away: any
marker on the picture, by tap, and any named item, by the
Identify pan.

**3. Density and rhythm.** Priced at two levels. Picture
level: every container and place of the population on
one screen at desktop working size, each marker carrying
its counts and state, no item rows (the EAF picture
carries its container and place set as served; item
volume lives at drill level). Drill level: one container
or plate whole, at the slot and callout density its own
form prices. Rhythm is continuous orientation: the
picture re-states as acts land and packs import, and the
operator chooses the next act from the picture's state;
no queue advances them and no sitting orders the work.

**4. Feedback and state behavior.** State lives on the
marker. An act taken from a marker's radial (a
count-confirm against a slot, a receipt, a
dispatch-to-count assignment) re-states that marker in
the same act, with the act's author standing on the
marker's drill. A state the data cannot compute renders
as a distinct unmarked marker state of its own, never as
a zero count and never as absence (the manual's
diagonal-line marker, restated for served state).
Shortfalls and holds outside the current view surface as
edge indicators naming their container, never silently
absent. Sessions advance model: a session opened from a
marker advances at that marker's container or place, in
that surface's own line or slot form; its standing state
(open, lines remaining) shows on the marker while it
stands open, and closing it posts its consequence back to
the marker before the picture re-states.

**5. The work loop optimized.** The orientation-and-locate
loop, first, for the Work Center Supervisor and the
Maintainer: arrive, read the picture (where the holes,
holds, and open work stand), pan to the named container,
act from its radial, watch the picture re-state, move to
the next indicator the picture raises. Claimed metrics:
find completes from a cold open in at most 2 acts (key
the fragment, the picture pans and the radial stands; or
tap the marker); any container's completeness reads in
0 acts from picture level, from its marker's counts.

## What it deliberately makes worse

Register density and provenance reading, T3's ground.
The picture carries counts and states, not entry streams:
the auditor's chronological drill and the register's
50-entry tables are detours through the singular record,
and a persona whose work is reading history pays for a
surface priced for orientation. Second, name-first
browsing: an operator who holds a name and no place pays
the Identify pan, and the register list stands
subordinate to the picture. Third, stated honestly under
the floor: unlocated stock cannot stand on the picture at
all. Tray items (no location, no kit) stand in the overlay
tray listing only, never placed, and the theme's picture
is incomplete by exactly the tray, which it names on its
face rather than slotting.

## Build scope for one iteration

No lane builds from this record in round 4 (the G4
brief's standing term). At round 5 the candidate stages
under the amended lane form as a lightweight variant: the
home act (the picture) and three weighted interactions
(tap-to-radial with served acts; overlay lenses with the
viewport-following listing; package assembly by spatial
selection), on served sample data in the tracker's own
shapes through the ports layer, captures on both
populations where the interaction is population-sensitive.
The lane builds its own chrome (master plan Gate 2). The
fold of this theme's home act into the running app
changes the running app's home act and stands as an owner
milestone (loop plan section 7, milestone 1), on the same
standing as the T4 deck-as-home claim: element keeps may
fold inside the existing surfaces, the home act itself is
not folded past the owner.

## Priced checks (critic-verifiable)

1. Find in at most 2 acts from a cold open, both
   populations: a named item by fragment (picture pans,
   radial stands) and a named shortfall by its edge
   indicator (select, picture pans to its container).
2. Viewport rule: with show-all off, the overlay listing
   lists exactly the markers in the current picture view;
   toggling a lens changes the picture's markers only and
   no register fact changes with it.
3. Radial serves only served acts: every action on any
   marker's radial names an act the act layer serves for
   that object's state; an unserved action convicts (S8,
   floor).
4. State on the marker: open a count session from a
   marker and the marker carries its standing while open;
   close it and the consequence stands on the marker in
   the same act, with no reload or navigation detour.
5. Tray honesty: no unlocated item renders placed on the
   picture; tray items stand in the overlay listing only,
   named as the tray (floor: queue items unplaced).
6. Unmarked state: a container whose on-hand the data
   does not state renders its distinct unmarked marker
   state, never a zero hole count (S7).
7. Package by selection: lasso or select one container's
   items and the assembled package's contents equal the
   selection, with creator and item count on its face
   (the variant's hand-off trace).

## Admission test, run at G4

Axes: organizing interaction model, navigation behavior,
feedback and state behavior, the work loop optimized.
Admission requires difference on at least two axes
against the running app and every admitted theme, five
commitments stated, a named sacrifice, and priced checks.
The commitments, sacrifice, and checks stand above.

- **Against the running app** (the r3-fold build, branch
  `r3-fold` at `7de8040`: hold board home, plate, place,
  session, and identify as doors under the
  aggregate/singular grammar): model differs (one spatial
  picture as home, against a hold board home with doors);
  navigation differs (pan, zoom, tap-to-radial, and lens
  filtering, against movement between named surfaces);
  feedback differs (state carried on markers, edge
  indicators for off-view events, the picture re-stating
  as acts land, against surfaces re-serving state on
  their own forms); work loop differs (orientation and
  locate across the whole population, against the board's
  decision loop and the doors' separate loops). Four
  axes. Pass.
- **Against T1 Dispatch Desk:** model differs (the
  picture, against the work queue as the surface);
  navigation differs (spatial movement and radials,
  against queue-advance to a workbench); work loop
  differs (orientation and locate, against the decision
  loop). Feedback is adjacent in one respect (both
  re-state in the act of deciding or counting) and is not
  counted. Three axes. Pass.
- **Against T2 Crib Terminal** (the nearest on the place
  axis; its record carries a place map): model differs
  (the picture is the home, against the counter where the
  map stands as one station beside it); navigation
  differs (free spatial movement with radials and
  lenses, against the location-order walk, which the
  operator does not leave); work loop differs
  (orientation across places, against the Custodian's
  transaction loop, in which the session is the surface;
  here a session is one act among a marker's radial
  acts). Three axes. Pass.
- **Against T3 Ledger:** model differs (the picture,
  against the entry stream); navigation differs (spatial,
  against chronological drill); work loop differs
  (orientation, against audit reading). The sacrifice
  names this adjacency from the other side. Pass.
- **Against T4 Field Card:** model differs (the whole
  population's picture, against the singular as home);
  navigation differs (pan and radial, against
  card-advance); density is opposed (every container's
  marker on one screen, against one subject whole). Pass.
- **Against T5 Shadow Board** (the nearest theme overall;
  the adjacency is recorded, not hidden): model differs
  in its object (the picture of all places and containers
  in one spatial field, against one container's slot grid
  as the surface); navigation differs (continuous pan and
  zoom across containers with tap-to-radial and lenses,
  against container-to-container movement with the hole's
  panel in place); feedback differs (state on markers
  across the picture, edge indicators, lens visibility,
  against hole-filling as the one confirming act on one
  grid). Three axes. The drill level is adjacent by
  design: at one container the candidate reads the grid
  form T5 owns, and it claims no difference there. If a
  critic later convicts this pair under S10 on a rendered
  build, the conviction amends both records under the
  loop's standing rule. Pass.
- **Against T6 Grammar Refusenik** (staged): model
  differs (a home, the picture, against no home and a
  query surface); navigation differs (spatial movement,
  against formulation and refinement). This theme does
  not argue against the locked grammar: its picture is an
  aggregate form and its radial opens the singular, so
  the aggregate/singular movement stands; no owner
  milestone-2 pricing attaches. Pass.
- **Against T7 Console** (staged): model differs (the
  spatial picture, against the role-scoped shell and its
  destination model); navigation differs (pan, radial,
  and lenses, against grouped destination movement);
  feedback differs (state on markers and edge indicators,
  against staged sheets and served nav values). Three
  axes. Pass.
- **Against T8 Docket** (staging pool, gated): model
  differs (the picture, against the docket of undecided
  matters); navigation differs (spatial, against call
  order and matter drill); work loop differs (orientation
  and locate, against the decision sitting). Pass.

The remaining G-prefixed candidates are unadmitted and
are not run against, per the catalog's standing rule;
they stand as category inspiration under U2, unmoved by
this act.

**Verdict: admitted** to the catalog as a seeded-parallel
theme, taking the next free local number, T9, and
standing in the staging pool. It stages at round 5 under
the amended lane form; no lane builds from it in round 4,
admitted or not (the G4 brief's term, and round 4's
staging record). Its home act stands as an owner
milestone at fold, as recorded in the build scope above.

## Finalist standing and FB-T9 pricing (recorded at G7, round 7)

Finalist standing: **standing, under clauses (a) and
(b)**, as recorded at F6. Clause (b): C6 nominated the
theme for finalist standing in the round 6 verdicts and
F6 accepted the nomination in the fold record, on the
grounds stated there (the ground C5 priced for the
nomination discharged whole: the one-screen picture
built in its priced form at L6.1, 36 of 36 EAF markers
on one screen, the S9 conviction discharged by that
build, and theme check 4 in full in the same build).
Clause (a): completed on the same fold, F6 taking keeps
K6.1a and K6.1b, so the theme carries folded keeps in
two rounds (round 5, K5.1a to K5.1d; round 6, K6.1a to
K6.1b). Neither G5 nor G6 priced a T9 build, no standing
standing at either pricing; the contingent pricing
stated at F6 under O6 input 4 is the pricing this
section records.

FB-T9, the theme's finalist full build, is priced at
G7 as a separate commission, staged in round 7, with
its scope of record in the catalog (`catalog.md`,
"Finalist full-build commission (priced at G7, round
7)"). Scope summary, as L6.1 and the round 7 staging
record leave the theme's surface set: the one-screen
picture at its priced density over both full
populations; the marker radials and drill; sector zoom
as the navigation device; the overlay lenses with the
viewport-following listing; edge indicators naming the
container of off-view shortfalls and holds; state on
the marker, including the session standings and the
close consequence; package assembly by spatial
selection; tray honesty and the unmarked marker state
standing as the record's priced checks carry them. The
build's record states the sector-zoom question
(settled navigation or priced limit) as L7.1's outcome
leaves it. The picture as the running app's home act
is not part of the build; it stands as an owner
milestone, as the build scope above records.
Verification form: heavyweight, on the build itself
(the full gate suite, the trace-form SaaS work-loop
tests on the complete surfaces for every weighted
persona, and the pack round trip), graded as a full
build. Price, in the G5/G6 price form, unbundled: one
full-build executor run, one heavyweight verification
run, one full-weight critic grading, in sequence; the
commission's own executor is separate from round 7's
lanes, critic, fold, and generator, and the commission
runs in parallel with that round's lanes and with
FB-T7. Decide as stated remains SF2's programme wall
on the build, scored in its two forms. Round 7's L7.1
lane is the theme's lightweight line in that round and
is separate from this commission.

## Navigation amendment (accepted at C7, carried at F7)

The navigation commitment in section 2 above stands
amended in its device: sector zoom is the theme's
settled navigation, in place of continuous pan/zoom.
Accepted at C7 on L7.1's evidence at coverage beyond
L6.1's (a Combined picture of 41 markers in 5 sectors,
no priced check degrading between 4 sectors and 5, no
state reachable only through zoom, the full picture
remaining the opening view with the density price
held), and graded on that form at full weight on
FB-T9 in the same verdict. The acceptance carries its
priced limit: the navigation device is a single row of
sector buttons, one per 9 markers; the strip exhausts
one row at desktop working width at about 16 sectors,
roughly 145 markers at the priced sector size; a
population beyond that needs a second navigation
device or a smaller sector, which no build prices.
The picture as the running app's home act stands
untouched by this amendment (owner milestone).

## Lineage

Parallel pool candidate G-ATAK (Tactical EFB / ATAK),
the catalog's one eligible G-pool candidate: its named
source, the ATAK 5.3 user manual, meets the documented
source bar (master plan U2's named exception). Behavior
extracted and admission run at the round 4 generator
commission G4. Not seeded from the local seed set, not
originated from a false-negative cell, and not revived;
its ground (a spatial picture as home) was named in the
exploration record only as parts (D2's place drawing,
D1's plate) and never as a home.
