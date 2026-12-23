# Inspiration Research: Diagram-First Lookup, Locating, and the Lifecycle Surface

Commissioned by the owner (2026-12-19 08:22 EST) as research for
the EAF inventory tracker's design exploration round. Three
lanes: A, illustrated parts lookup as a primary surface; B,
locate-in-inventory; C, the editing surface and the supply
lifecycle. Lane files carry the full evidence:
[lane-insp-a-diagram-lookup.md](sandbox://workspace/eaf-inventory-research/lane-insp-a-diagram-lookup.md)
(17 patterns, 14 system profiles),
[lane-insp-b-locate.md](sandbox://workspace/eaf-inventory-research/lane-insp-b-locate.md)
(12 patterns),
[lane-insp-c-lifecycle.md](sandbox://workspace/eaf-inventory-research/lane-insp-c-lifecycle.md)
(16-transition lifecycle map, 7 patterns, 16 data gaps).
This document is the synthesis: findings first, the answer to
the owner's "missing something" stated as one claim with its
evidence, then the cross-lane pattern set the exploration
round should design against. Basis tags follow the lanes:
**verified source** (read at first hand in this pass),
**local document** (held file), **inference** (this
synthesis's transfer judgment).

## The answer: what the spreadsheet-shaped directions lack

The researched systems that maintainers actually find fast
share one property the spreadsheet directions do not have:
**their primary object is a place in a structure, not a row in
a list.** The catalog opens on the machine and its diagrams;
the warehouse system opens on the floor; the crib system opens
on the drawer. The row (the part record, the stock line) is
what you arrive at by navigating the structure, and it stays
visually attached to the structure you found it in. Every
spreadsheet-shaped direction inverts this: the row is primary,
and structure (which assembly, which container, which job) is
demoted to columns the reader must reconstruct mentally. Four
specific absences follow, each evidenced in the lanes:

1. **No spatial or diagrammatic primary object.** In Lane A's
   systems the diagram is the surface and the parts list is its
   coupled half: click a callout, the row highlights; click a
   row, the diagram selects and zooms (Lane A P4, verified in
   Documoto, Partful, and in one direction in Caterpillar SIS
   2.0). Search results are grouped by illustration with a
   "view in context" jump (Lane A P3, John Deere), so an
   ambiguous name is resolved visually before commitment. A
   static plate image beside an independent table reproduces
   the paper manual the owner is trying to escape; it is not
   what any mature system ships. In Lane B the same absence
   appears for location: every strong find-flow answers "where
   is it?" with recognition (a drawn floor, a photo of the
   actual shelf, a climbing signal), never with a text path in
   a column (Lane B, findings). A count chart is a report about
   location; no surveyed system uses a report as the finding
   surface.

2. **Where-used is not a first-class act.** The owner's mirror
   question (given a part, where does it belong, where is it
   used) is, in the researched systems, a named, counted,
   filterable reverse view: Documoto puts a where-used count
   on the part itself and offers it as an API endpoint; Deere
   exposes it in part details; Boeing sells interchange
   records as a portal surface (Lane A P8). In the tracker
   directions so far, the reverse question is answered by
   navigating forward from somewhere else, which is the manual
   problem restated in software.

3. **Identity is typed where the researched systems propose
   it.** The register's deepest wound is name-level duplication
   (335 repeated loose name strings; one part under two names
   inside a single workbook; NSN and part number conflated in
   one column — Lane C P6, counted from the register). Civilian
   receiving never re-types identity at the dock: the order's
   lines propose the item, its number, the quantity owed, and
   its home location, and the human confirms quantities
   (Lane C P1, MaintainX, Fishbowl, Zoho, verified). Item
   birth happens from an order line or a catalog/scan lookup,
   with duplicate interception at creation. A tracker whose
   editing surface is record-edit forms will keep manufacturing
   the duplicates its resolution passes then have to clean.

4. **Verification is an edit where the researched systems run
   it as a session.** Counting, in the NAMP, is already a
   session-shaped act (shift sight inventories, pre-task joint
   inventories, the semi-annual wall-to-wall — Lane C map row
   16, local document), and civilian systems run it as one: a
   generated scope, lines in location order, counted-by
   attribution, blind where the count verifies, variance
   handled by recount-then-adjust-with-reason (Lane C P3, P4).
   Lane B adds the vocabulary the session produces: Found /
   Not scanned / Unexpected while the count runs, Missing
   reserved for its close (Lane B P6, Shelf, verified). The
   tracker's model has no count record at all, so today every
   quantity correction has no lawful home, which is the
   mechanism by which the held sheets went stale.

A fifth absence spans all three lanes: **unknown is rendered
as blank where the strong systems render it as a state with a
queue.** 680 of 1,727 register rows (39%) state no location.
Lane B's systems put unplaced stock on the map under an
explicit heading with its count as a headline (Lane B P2),
keep a standing not-scanned list that shrinks by scanning
(Lane B P6), and carry standing questions as saved views whose
tab counts are the progress measure (Lane B P9). The same
shape recurs in Lane A (parts with no illustration stay
listed, marked, with routing to where they are detailed —
Lane A P14, the IPC dash convention) and Lane C (partial
receipt is a status with a computed remainder, not a corrected
total — Lane C P2). In every lane, the systems that work treat
"we don't know yet" as a first-class, countable, workable
state. The spreadsheet form treats it as an empty cell.

## Lane A synthesis: the plate surface's interaction contract

The full pattern set is Lane A's P1–P17. The load-bearing
ones for the exploration round:

- **Bidirectional linkage is the plate.** Diagram and list are
  one coupled surface with shared selection state in both
  directions, scroll/zoom on the receiving side (P4). Anything
  less is a picture next to a table.
- **Asset context is a scope, not a search term.** Enter the
  end item / serial once; plates and rows filter to it,
  applicability rides on the row as a visible field (P1, P7).
  The reverse also exists: from a part, a graded fit verdict
  for a named asset (green / yellow-with-condition / red)
  (P13, iFixit).
- **Search lands on plates.** One box accepting number, name,
  or synonym; results grouped by illustration with
  view-in-context (P2, P3). Symptom is a legitimate entry that
  ranks candidates and hands off to the plate for
  confirmation, never a diagnosis (P10).
- **Two callout kinds.** A callout that identifies a leaf part
  and a visually distinct callout that opens a deeper plate
  (P5); the IPC's DET / NHA / RF codes are the paper form of
  the same distinction.
- **No-illustration is a marked state, not an omission.**
  Un-illustrated parts stay in the list, dashed, with routing
  (order next higher assembly, detailed elsewhere, reference
  only); plate coverage is itself visible (P14).
- **A lookup session ends in an artifact.** The picklist/cart
  accumulates across plates and jobs, quantity-per-assembly
  pre-filled from the plate row, and transfers out as the
  requisition input (P16). A session whose output is a
  memorized part number has failed at the last step.
- **Identification without a number has two researched
  paths**: measurable-attribute narrowing for hardware
  (P11, McMaster-Carr) and photo recognition scoped by the
  machine, explicitly a candidate generator whose matches are
  confirmed on the drawing (P12, Quanos).
- **3D is not the missing thing.** Every 2D pattern stands
  alone; 3D's transferable lesson is isolate/declutter on
  dense plates, which has a 2D form (P17).

## Lane B synthesis: locating is recognition plus a queue

Full set: Lane B's P1–P12. Load-bearing:

- **One map, switchable lenses.** A drawn floor (SVG is the
  form the market converged on, which also retires Lane H's
  "nothing ships this" finding in its strong form) recolored
  by the question being asked: located-ness, fullness,
  last-verified age, shortfall presence (P1, Visual Warehouse,
  verified). Search moves the map: the hit's zone highlights
  and the breadcrumb renders as a path on the drawing (P3).
- **The unlocated are on the map, in a tray, counted.** A
  permanent "No location" pseudo-node in the tree and on the
  drawing, its count a headline, excluded only by a filter the
  user deliberately applies (P2).
- **Two photo kinds, not one.** Item photos identify the
  thing; location photos (of the shelf section, the container
  interior, the drawer) identify the place, and are what makes
  a location recognizable to someone who has never stood there
  (P4, Sortly, verified). Audit photos are event evidence with
  source and capture time, stale ones flagged, and a photo of
  the empty shelf is part of the not-found record (P5, Shelf,
  verified).
- **The audit vocabulary.** Found / Not scanned / Unexpected
  live; Missing only at close; "never audited" as a filter
  (P6). ShipHero's form corroborates: not-found stock moves to
  a dedicated missing location node. Location state per item
  is therefore: Recorded, Verified, Not found there,
  Unlocated, Unexpected elsewhere, each a derivation over
  count records, none a typed field.
- **Facets that cannot hide the worst data.** Live per-value
  counts recalculated per selection, removable chips,
  OR-within / AND-across, zero-yield values suppressed, and
  the blank made a counted facet value ("No location (680)")
  rather than filtered away (P7). Zero results is a designed
  surface whose inventory-specific exit is "create a
  shortfall/requisition entry," and whose query log feeds the
  synonym table (P8).
- **Assisted finding without hardware.** The Geiger-counter
  gradient does not transfer; three of its semantics do:
  last-seen claims stated as last-seen (seen by scan, date),
  directed scan-to-verify as the designed degradation of Find,
  and the bay sweep (scan everything present in a place; each
  scan verifies, corrects, or homes a record) as the fastest
  burn-down of the unlocated queue (P10).
- **The kit renders as its container.** A slot grid, each slot
  filled or an obvious cavity, completeness read at a glance;
  scan-to-fill checking scoped to one kit (P11, Snap-on ATC's
  image-diff and foam-cavity principle in software form).

## Lane C synthesis: the lifecycle is acts, and the acts need records

Full map: Lane C Section 1 (16 transitions). The spine, with
model state stated plainly:

- **Modeled and populated, as evidence only:** shortfall
  identification (the 50 imported records, five recomputed
  classes); stocked state for register items (location tree
  resolution).
- **Modeled, unpopulated, partially specified:** requisition
  raise and pipeline states (linkage column exists, zero rows
  linked, RCU field set absent); issue/return custody (free
  text holder and state, no JCN, no signatures, no kit
  grouping; overdue derivation is the one finished piece);
  install/consume against maintenance events (quantities
  staged/consumed modeled, no installed-state record, no link
  back to the supplying requisition).
- **Modeled on the wrong entity:** AWP, a state of a
  requisition in the model, a holding state of a component or
  job with requisitions attached in the NAMP (Ch. 6, 6.5.13),
  with its own location system, ageing thresholds, and weekly
  two-way validation. No civilian equivalent exists; its
  surface must be designed from the NAMP act (verified
  negative).
- **Absent entirely:** the receipt record (so partial receipt,
  the discrepancy turn-in/reorder pair, and stock replenishment
  from receiving are all unrecordable); the count session and
  adjustment-with-reason record; the turn-in/exchange record
  (same-document-number carcass linkage, 24-hour CRIPL
  window); the transfer record (OPNAV 4790/64, acceptance
  inspection); the survey/disposal record and any terminal
  item state (a missing item can never be closed); the
  cannibalization record (donor/recipient, malfunction code,
  requisition moved with the part); near-duplicate detection
  at item creation; calibration absence as a state rather than
  a due date; installed state for serialized items.

One citation correction the programme should adopt: the held
4790.2E text places detailed material-control procedure in
Chapter 6, not Chapter 9 as the Lane E report's 4790.2A-based
chapter map states; Chapter 9 carries the NMCS/PMCS/AWP
timing definitions (Lane C, local document).

The civilian surface patterns (Lane C P1–P7) converge on one
rule the tracker's derivation discipline already holds for
read models and must now hold for writes: **the human performs
acts; the system owns every status.** Receiving posts receipts
and the order's status is derived from them; a count posts
adjustments with reasons and the variance report is derived;
checkout carries an expected return and overdue is derived.
Where the record of the act does not exist, the status cannot
be derived, and the surface degenerates into field editing,
which is the spreadsheet failure arriving by the back door.

## What this changes for the exploration round

The seed set and lifecycle map in package-ready form are in
[EXPLORATION-SEEDS-2.md](sandbox://workspace/eaf-inventory-research/EXPLORATION-SEEDS-2.md).
In brief: the existing nine seeds stand; this pass sharpens
plate-first (seed 9) into a full interaction contract, sharpens
location-first (seed 2) from a tree with overlays into a
recognition surface with lenses and an unlocated tray, and
adds five seeds the first set did not contain: identify-in-hand
(the part in hand as organizing object), the count session,
the receiving session, the shadow board (kit as container),
and the hold (the AWP component as organizing object). It also
adds three acts to the round's weighted set, because the
lanes show they discriminate directions as sharply as the
original three: identify an unnamed part to its plate; count
one container end to end; receive one order into stock. The
lifecycle map and the 16 data gaps travel with the seeds,
because a direction that builds its home act on a record the
backend does not carry has filed its first backend gap in its
design record, which is where the protocol wants it.
