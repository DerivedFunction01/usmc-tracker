# T2 Crib Terminal

Seeded theme. Reference behavior: tool-crib and warehouse
counter systems, the Snipe-IT / ERPNext-warehouse behavior
family the design research surveyed, and Visual Warehouse's
bin-map behavior. Behavior extracted from that family's
documented counter pattern: the transaction (issue, return,
count, receive) happens at a place, in location order, one
line at a time, with variance worked at the line.

## The five commitments

**1. Organizing interaction model.** The place and the
transaction at the counter. Issue, return, count, and
receive are the home acts; the session layer becomes the
surface, not a layer under it. A session opens onto the
home projection: the counter's place map with its open
transactions and the no-location tray standing as a queue
beside it.

**2. Navigation behavior.** The walk. Navigation chrome is
the place order itself: locations in walk order, the tray
as the walk's standing exception stop. The operator moves
in location order, scans or keys the item, confirms, and
advances to the next line; search does not jump the walk,
it moves the map (the exploration round's D2 rule). Return
is back along the walk. Identify is a counter act (the
Identify trigger): a fragment keyed at the counter resolves
to its place on the map and joins the walk at that stop.
Every open transaction is one act from the counter home.

**3. Density and rhythm.** Low per step, high per session:
one line large at working size, the walk's remainder present
as a count and a next-stop name, never as a competing list.
Rhythm is the session's line rhythm: confirm, advance,
confirm; a session of a full container completes without a
mode change.

**4. Feedback and state behavior.** Per-line confirmation:
each line confirms, varies, or flags at the line, and
variance is worked at the line, never deferred to the close
only. A line whose on-hand the data does not state confirms
as counted-only, with no variance computed (non-computable
never zero). Sessions advance model: the session is the
surface, advancing line by line in location order; the
close posts the session's marks as its record, and a
partial receive shows the outstanding remainder as the
walk's remaining stops, computed, never typed.

**5. The work loop optimized.** The Tool Room Custodian's
transaction loop, first: open the counter, take the tray
and the walk in order, issue/return/count/receive line by
line, work each variance at its line, close with the record
standing. Claimed metrics: count and receive loops complete
end to end on both populations with no act leaving the
walk; misidentifications caught at the line, not the close.

## What it deliberately makes worse

The decision board. Holds are a counter report here, not a
home: the Section Chief's decision loop is a detour, and
the theme says so. Glanceable programme state is the price
for a surface priced for hands at a counter.

## Build scope for one iteration

The full app surface under this theme, both populations,
the pack round trip standing. The lane builds its own
chrome; the ports layer is the build surface.

## Priced checks (critic-verifiable)

1. Count loop end to end on both populations: one container
   counted line by line in location order, close posts the
   record, and the record stands after the round trip.
2. Receive loop: one order received partially, the
   outstanding remainder shown as computed remaining stops.
3. The tray worked as a queue: every unlocated line is
   reachable in walk order and none is silently placed.
4. Variance worked at the line: a divergent line shows its
   working at its stop, not only at the close (S7 case: no
   variance computed where on-hand is unstated).
5. Search moves the map: a search result lands as a walk
   stop, not a results page that leaves the surface (S3).

## Admission test

Against the running app: model differs (counter and
transaction, against tabbed display); navigation differs
(the walk, against tab selection); feedback differs
(per-line confirmation and variance at the line, against
in-memory display); work loop differs (Custodian's
transaction loop). Four axes. Against T1: model and
navigation differ (counter walk against queue-advance).
Against T3: model, navigation, feedback differ. Against
T5: navigation and work loop differ (location-order walk
against container-to-container completeness). **Verdict:
admitted.** Round 1 lane L1.2.

## Lineage

Seeded from the loop plan section 4. Its walk descends
from exploration directions D4 Session-First (the native
home of counting and receiving) and D2 Location-First
(search moves the drawing), per the origination ledger's
baseline.

## Amendments (round 1 verdicts, C1; folded at F1)

Disposition: AMEND and continue. Amendment 1 (commitment
1): the home is the Counter with its open transactions and
tray count; the place map stands as its own station one act
away; a session opens onto the Walk. Amendment 2
(commitment 3): the walk's remainder stands as count and
next-stop name, and the session's line table stands below
as the way back and the closed record. Amendment 3 (priced
check 2): the receive-remainder check is data-gated; it
binds when a population serves requisitions. Amendment 4
(act layer): the custody writer under custody_records and
the useCounter port enter the named act/port set, with the
custody state vocabulary (issued / returned) ratified as
served vocabulary at the fold (F1: ratified in the act
layer's own text). Round 2 disposition: DEFERRED to round
3, first in its staging queue (round 2 staging record,
F1): the round's only conviction-free lane, its amendments
data-gated or ratified at the fold, so its second build
carries the least new evidence to price this round.
Deferred is not exhausted: the theme produced keeps and
stands amended-and-continuing.

## Finalist full build (priced at G5, round 5)

Clause (a) standing stands as recorded at F4. The full
build is commissioned as **FB-T2** in the catalog's
finalist commissions section: the complete surface set
under this theme on both full populations (the counter,
the place map and location-order walk over full
containers, the tray worked whole over the full unlocated
sets, issue / return / count / receive with variance at
the line, the data-gated receive remainder, theme check 5
built and exercised in the form round 5's L5.3 leaves it,
the custody acts, the pack round trip), with heavyweight
verification on the build (full gate suite, trace-form
SaaS tests on the complete surfaces, pack round trip) and
full-weight critic grading. Price, unbundled: one
full-build executor run at the old heavyweight lane
weight, one heavyweight verification run, one full-weight
critic grading, in sequence. Staged from round 6 as its
own commission.
