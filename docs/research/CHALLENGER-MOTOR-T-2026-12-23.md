# Challenger Verdict — Motor T Pack, Blind Persona Run

Challenge mode. Run 2026-12-23 against the deployed face,
https://usmc-tracker.vercel.app, standing at v3.19.0
(cp025-rc2). Fourteen tasks from the Motor T challenger
task set, worked in order, blind: the task set and the
face itself were the only inputs. The drive was a
Playwright drive of the deployed face in a desktop
viewport; the face was reached through a local mirror of
the deployed origin because Chromium's direct egress
fails on this machine, the mirror forwarding the origin's
bytes unaltered (the standing form for this machine).
Screenshots and step records stand in
challenger-motor-t-watch/ beside this verdict's home.

Counting note: clicks, searches, entries, and re-entries
are counted per task in the task set's form. Scrolls read
0 throughout because the drive read each page whole; the
one page whose length a maintainer would feel as
scrolling is named where it occurs (Task 1, the Spatial
page).

The headline stands first, per the run's shape: the pack
gate described in Task 1's record is the point where
eleven of the fourteen tasks end. It is stated once
there and cross-referenced, not restated, in the tasks
that die at the same wall.

## Task 1 — The ball joint job

Outcome: not completed. None of the three identity items
was obtained: no NSN, no part number, no manufacturer
code for the front ball joint, or for any part.

Count: 8 clicks, 1 dropdown selection, 1 search typed,
0 entries, 0 re-entries. The book's mark was 6 acts to
all three in hand.

Evidence, in the order the thread ran:

- The face opens on "No inventory pack." Its Packs
  drawer (click 1) offers an operator-name field and two
  file imports, "Import records pack" and "Import asset
  pack", each backed by a file picker. No pack is listed,
  offered, or loadable from anywhere on the face.
- Register (click 2) answers "Import a records pack to
  open the register." The dashboard's own "Import Pack"
  button (click 3) changes nothing visible; it arms the
  same file picker.
- The ⌘K search (click 4, search 1: "# ball joint")
  answers "No matching spatial target or command." The
  search corpus is empty until a pack is imported.
- The one surface that stands without a file is the
  Spatial tab (click 5): "Embedded assets active", 29
  embedded models, "Active Pack Scope: nominal reference
  models (offline)". The models are an EAF bay scene:
  M-31 MCEAGS hero, QUADCON, F-95 pallet box, VIPIR
  lighting kit, PAR-01..16, and two vehicles, an HMMWV
  M998 and an MTVR MK23/MK25.
- The HMMWV model (dropdown selection 1) is an engine-bay
  figure: asset MT-M998, basis "proxy", 1,408 vertices.
  Its Parts list (clicks 6 and 7, the M-31's 34 groups
  first, then this model's 15) names fifteen mesh
  groups: chassis, body, V8 engine, cooling, intake,
  alternator belt, batteries, coolant tank, hood,
  grille, bumper shackles, cab, fording kit, wheels,
  spare carrier. There is no suspension group, no
  control arm, no ball joint, no steering. The book's
  way dies at the figure itself: the figure does not
  contain the system the job is in.
- Clicking the chassis group (click 8) surfaces nothing
  further. A text census of the whole Spatial page finds
  zero occurrences of NSN, CAGE, ball, control, or
  suspension. No mesh group on the face carries any part
  identity of any kind.

Where the thread was lost: at the figure. The parts
book's road (figure, part, identity) exists in shape
(model, groups) and is empty in substance (no suspension
in the figure, no identity on any group), and the
records road that would carry identity is gated behind
a pack file the face never provides.

## Task 2 — The labeled part (NSN 4330-01-398-8484)

Outcome: not completed. What it is, what it fits, where
its stock is kept, and how many are on hand: none of
the four obtainable.

Count: 2 clicks, 1 search typed, 0 entries, 0
re-entries.

Evidence: the ⌘K search "# 4330-01-398-8484" (search 1)
answers "No matching spatial target or command", the
same empty corpus as Task 1. The Identify view, the
face's own part-lookup surface (click 2), answers
"Import a records pack to open the register." An NSN
on a label is the one identifier a maintainer is
guaranteed to have; the face has no surface that will
take it.

## Task 3 — The number off the old part (A910162)

Outcome: not completed. The replacement's name, its
NSN, and the on-hand count: none obtainable.

Count: 1 click, 1 search typed, 0 entries, 0
re-entries.

Evidence: the ⌘K search "# A910162" (search 1) answers
"No matching spatial target or command." The Identify
lookup stands gated as recorded in Task 2. A stamped
part number, the second identifier a maintainer is
guaranteed to have, has no surface either.

## Task 4 — The tie rod end (by name alone)

Outcome: not completed. NSN, part number, manufacturer
code: none obtainable.

Count: 1 click, 1 search typed, 0 entries, 0
re-entries.

Evidence: the ⌘K search "# tie rod end" (search 1)
answers "No matching spatial target or command." The
by-name road is the same empty search and the same
gated Identify view. The HMMWV figure (Task 1) carries
no steering group, so the figure road is closed to
this part as well.

## Task 5 — The down truck (M1152A1 cargo, number 13)

Outcome: not completed. Where it is, why it is down,
what work stands open against it, whether anything is
on order and when expected: none of the five
obtainable.

Count: 1 click, 0 searches, 0 entries, 0 re-entries.

Evidence: Register (click 1) stands gated as recorded
in Task 1, and no other surface on the face lists
vehicles at all. The only vehicles reachable anywhere
are the two Spatial models of Task 1, neither of them
an M1152A1, neither carrying a tail number, a status,
a location, or any record. There is no fleet list,
no vehicle page, and no status anywhere on the face
to find a down truck in.

## Task 6 — Tomorrow's convoy (cargo HMMWVs up)

Outcome: not completed. No count can be given, and no
not-up truck can be named, because no vehicle
population or readiness state stands on the face.

Count: 1 click, 0 searches, 0 entries, 0 re-entries.

Evidence: Home (click 1) is the Readiness Analytics
Dashboard, whose whole content without a pack is
"Import a pack to view KPIs" and an "Import Pack"
button. The dashboard's tabs (BI Pareto, Pivot Matrix,
Bay Heat-Map, Horizon, Spatial, Media Mappings) sit
over that same empty state. A readiness count is the
demo's first question, and the face's readiness
surface is a wall.

## Task 7 — The deadline line (the whole pool)

Outcome: not completed. No deadlined vehicle can be
listed, because no vehicle records stand on the face.

Count: 1 click, 0 searches, 0 entries, 0 re-entries.

Evidence: the whole-pool roads are the Register
(click 1, gated as recorded in Task 1), the dashboard
(Task 6, the import wall), and the MMP board (Task 8,
standing at zero tasks in every column). No surface
aggregates vehicle state, because no surface holds
vehicle state.

## Task 8 — The semi-annual service

Outcome: not completed. No service job exists on the
face to pull up: nothing to report its contents, its
scope, or its due date from.

Count: 1 click, 0 searches, 0 entries, 0 re-entries.

Evidence: the MMP view (click 1) stands open without a
pack, and it is empty: "0 Tasks, 0 OVD Links, 0 HOLD
Links", and its five columns (Backlog / Upcoming,
This Drill, In Progress, Awaiting Parts / Hold,
Done / Verified) each stand at 0. The Work Pkgs view
sits behind the dashboard's import wall (Task 6). The
maintenance plan of this motor pool, as the face
presents it, has never had a job in it.

## Task 9 — The book for the job

Outcome: not completed. No publication was found, and
no procedure was reached; the face holds no manuals
at all.

Count: 2 clicks, 0 searches, 0 entries, 0 re-entries.

Evidence: the Media view (click 1) opens the Corpus
Media Mappings Overlay, which reads "0 pointer-only
assets (external links), 0 many-to-many links, 0 photo
stand-in, 0 coverage gaps" and "No manual pages or
media artifacts match the active filter", with two
buttons: "Load Pack" and "Load Media Pack". The
Plates view (click 2), the face's figure-plate
surface, stands gated behind the records pack (Task
1). The publication that covers the truck's front
suspension, and the ball joint procedure in it, are
not on this face in any form.

## Task 10 — Write it up (service on cargo truck 1, meter 4,720)

Outcome: not completed. A card was written; the
record the task asks for was not made, and what was
written did not survive to the read-back.

Recording count: 3 clicks, 1 field entry, 0
re-entries. Read-back count: 1 click.

Evidence:

- The truck's own record is unreachable (Register
  gated, Task 1), so the only writable surface on the
  face is the MMP board's New Task form (clicks 1
  and 2). The form's fields are: a free-text title, a
  category list (PMCS, CAL, FSMAO, INVENTORY, TURN_IN,
  SAFETY, FACILITY), a priority list (P1_CRIT to
  P4_LOW), a date pre-filled 2026-12-20, an assignee
  standing at "Tool Custodian", and a location
  standing at "Tool Room". There is no vehicle field
  and no meter field. The service and the reading
  "4,720 miles" fit only as words inside the title
  (entry 1: "Service completed - cargo truck 1 -
  meter 4,720 mi"), attached to no truck, with the
  form's defaults naming a tool room and its custodian
  as the responsible party, and a date three days
  before the work.
- Add (click 3) stood the card up as MMP-PMC-001 in
  the "This Drill" column, not in Done / Verified; a
  completed service lands on the board as upcoming
  work.
- Read-back, cold: on a fresh opening of the app
  (click 1: MMP), the board reads "0 Tasks" in every
  column. The test was run twice with the same
  result: a card added in one sitting is gone at the
  next opening. The board's entries live only while
  the app stands open.
- Whether the next shift could find the record
  without me standing there: no. There is no record
  to find. Nothing written anywhere on this face
  survives closing it, and there is no "next due"
  anywhere to read.

## Task 11 — The hand-off to supply

Outcome: not completed. There is nothing to hand
over: the ball joint's identity was never obtained
(Task 1), and no requisition or hand-over surface
stands on the face.

Count: 1 click, 0 searches, 0 entries, 0 re-entries.

Evidence: the I/O view (click 1) stands open and is
the face's only transfer workbench: Export, Audit Log
(0), Smart Paste, Offline (TSV, CSV, JSON), Stage &
Validate Diff, Commit Valid (0), rejected-rows.csv
(0). Every count on it is zero, and it moves records
a user supplies; it is not a requisition. Work Pkgs
stands behind the import wall (Task 6). On the task's
mark (the part's identity entered at most once in the
whole job): the identity was entered zero times,
because there is no identity and no place that would
take it. The mark is met the way an empty shelf meets
a stocking target.

## Task 12 — Full kit on board (cargo truck 2)

Outcome: not completed. No item-by-item check is
possible: no truck on the face carries an on-board
kit list, or any list.

Count: 2 clicks, 1 dropdown selection, 0 searches,
0 entries, 0 re-entries.

Evidence: the cargo truck's record is gated (Task 1).
On the asset side, the MTVR MK23/MK25 model
(Spatial click 1, dropdown selection 1) decomposes
(Parts click 2) into ten mesh groups: the root,
wheels and tires, wheel hubs, chassis frame, hood and
bumper, cab body, cab glass, cargo bed, cargo bows,
and "details". None of them is a kit, a BII list, or
an inventory of anything carried. The viewer's one
kit-shaped object, the pick-path "KIT LOADOUT", lists
Tool Room, CPTL Trio, Bay 1, and YARD-06: another
asset's storage locations in the EAF bay, not a
truck's on-board kit. Whether truck 2's kit stands
complete cannot be told from this face at all.

## Task 13 — Cold open

Outcome: partial. Vehicle shapes were reached in 3
clicks; the motor pool was not reached at any cost,
because it does not stand on the face.

Count, from the very first screen: 3 clicks (1 wrong
turn), 0 searches, 0 entries, 0 re-entries.

What the first screen told me, in my own words: the
screen said "Inventory Tracker" and a version number.
A pill at the top said "Embedded assets active. No
inventory pack." Under that stood three rows of
navigation, twenty-one destinations, grouped under
OPS, INVENTORY, WORKFLOW, and TOOLS, in warehouse
words: Register, Place, Plates, Identify, Sessions,
Custody, MMP, Work Pkgs, I/O, Media, Print. A second
strip offered BI Pareto, Pivot Matrix, Bay Heat-Map,
Horizon, Spatial, and Media Mappings. The middle of
the screen said "Import a pack to view KPIs" over an
"Import Pack" button, and the rest was empty grey.
Nothing on the screen said motor pool, Motor T,
vehicles, trucks, or HMMWV. Nothing told me the motor
pool was here, or where it would be if it were. The
two header facts also pull against each other: assets
are "active", and there is no pack.

The road taken: Packs (click 1) was the wrong turn;
its drawer offers file imports and nothing else. The
Spatial tab (click 2, then the model list) is where
anything vehicle-shaped lives, and what stands there
is two vehicle models parked inside another unit's
bay scene (Task 1). A visitor shown this face cold
would conclude, correctly on the evidence presented,
that it is an empty warehouse tracker with a 3D bay
viewer, and would not find a motor pool to be shown.

## Task 14 — The whole motor pool

Outcome: accounted as far as the face reaches, which
is the asset scene only. The pool's records (vehicles,
parts stock, tools, publications) cannot be accounted
for from the face at all.

Count: the accounting is the whole sitting's sweep:
11 view clicks and 2 dropdown selections across the
run, on top of the searches counted in Tasks 1 to 4.

The account, by looking alone:

- Vehicles: two models stand in the embedded scene, an
  HMMWV M998 (engine-bay figure, 15 mesh groups,
  basis proxy) and an MTVR MK23/MK25 (10 mesh groups,
  basis proxy), plus the scene's hero, an M-31 MCEAGS
  arresting-gear trailer (34 mesh groups). Vehicle
  records: none. No tail numbers, no statuses, no
  locations, no counts of trucks. The M1152A1 cargo
  trucks the tasks name (numbers 1, 2, and 13) do not
  exist anywhere on the face.
- Parts: stocked parts reachable, zero. The Register,
  Identify, and search corpus are gated or empty
  (Tasks 1 to 4). Mesh groups exist (34 + 15 + 10
  across the three vehicle models) and carry names
  and visibility toggles and nothing else: no NSNs,
  no part numbers, no quantities, no locations.
- Tools: tool records, zero. The viewer's "Tools" is
  a display toggle; the scene dresses a tool room and
  a tool cage as geometry. No tool is listed anywhere.
- Publications and media: zero artifacts (Task 9).
- Work: zero standing jobs (Task 8); anything written
  on the one writable board evaporates on close
  (Task 10).
- Where the road ran out: at the pack gate. Everything
  that would make this a motor pool (the fleet, the
  stock, the work, the books) lives, if it lives
  anywhere, inside a records pack file that the face
  requires and does not provide.

## Pack-level findings

1. The Motor T pack does not stand in the deployed
   face. Every records surface (Register, Identify,
   Plates, Triage, Place, Sessions, and the content of
   Custody, MMP, and Work Pkgs) is gated behind
   importing a records pack file, and the face offers
   no pack: no standing pack list, no server load, no
   demo load, nothing behind either Import button but
   a file picker. A public demo whose first act is
   "bring your own data file" has no first act. Of
   fourteen maintainer tasks, zero were completed and
   one was partial; eleven ended at this gate.

2. What stands in the pack's place is a different
   programme's world. The embedded assets are the EAF
   programme's bay: an M-31 arresting-gear hero asset,
   an airfield bay and yard survey (BAY-16, CPTL,
   fuels, ARFF), F-95 matting, VIPIR lighting, QUADCON.
   The two vehicle models are guests in that scene.
   The face's vocabulary is that world's throughout:
   Rooms, Register by System, Unlocated Overflow Tray,
   Tool Custodian, Tool Room, FSMAO. Nothing on the
   face says motor pool or Motor T. As a demo of a
   motor pool, the face demos a different unit's
   warehouse with two trucks parked in it.

3. The vehicle figures cannot do the parts book's
   work. The HMMWV figure is an engine-bay proxy: it
   has no suspension, steering, or driveline groups,
   so front-end parts (Tasks 1 and 4) have no figure
   to be found in, and no group on any model carries
   NSN, part number, or manufacturer code. Point-at-
   the-part identification, the pack's founding idea,
   has no purchase here: there is nothing to point at
   below the level of a hood, a wheel, or a cab.

4. The face holds no fleet state at all. No vehicle
   list, no per-vehicle record, no deadline or
   readiness roll-up (Tasks 5, 6, 7). The readiness
   dashboard, the surface a demo would open on, is an
   import wall. A motor pool whose readiness cannot
   be asked a question is not standing in its tracker.

5. The one writable surface forgets. The MMP board
   accepts a task card and loses it when the app
   closes, verified twice (Task 10). Its form cannot
   hold a vehicle or a meter reading except as words
   in a title, its responsible-party default is a tool
   custodian, and a completed job lands in an upcoming
   column. Record-keeping, the tracker's reason to
   exist, does not survive the shift change anywhere
   on this face.

6. The books are absent. Zero publications, zero
   manual pages, zero media artifacts (Task 9). For a
   pack whose case rests on public information being
   plentiful, the deployed face carries none of it:
   no TM, no parts book, no procedure, in any view.

Completeness as the demo surface: the motor pool pack,
exercised as the demo it is meant to be, is not thin
in places. It is absent as records and present only as
scenery. The deployed face would show a visitor an
empty warehouse tracker, another programme's 3D bay,
and two proxy truck models, and would answer none of
the fourteen things a motor pool does every day.
