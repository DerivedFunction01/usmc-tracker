# T1 Dispatch Desk

Seeded theme. Reference product: dispatch and control-room
boards generally; the in-house specimen is the Steam
programme's assignment board. Behavior extracted from the
loop plan section 4 seed statement and the dispatch-board
pattern it names: work arrives as units, an operator takes
a unit, decides, and the board re-forms around the decision.

## The five commitments

**1. Organizing interaction model.** The work queue is the
surface. Holds and blocked events arrive as dispatchable
units, each carrying its blocking items and its awaiting
decision. A session opens onto the home projection: the
queue itself, ordered by the priorities the data carries
(author and date on every priority), with the counts of
units by state served on the queue head. There is no home
separate from the queue.

**2. Navigation behavior.** Queue-advance. Navigation
chrome is the queue's own state strip: filters are queue
scopes (fleet, work center), never a tab bar over panels.
The operator takes the next unit, works it, and the queue
re-forms; selection takes a unit off the board into its
workbench. The singular is a workbench, not a detail page:
the unit's blocking items, evidence, and decision controls
stand together. Return is to the queue at the position the
re-formed queue gives. Identify is a standing queue-head
act (the Identify trigger): one act from the board, resolving
into the unit or item the fragment names, never a separate
home. No unit is more than one act from the board.

**3. Density and rhythm.** High: 20 or more dispatchable
units visible with state at desktop working size, each unit
one line of identity plus its blocking reason and age.
Rhythm is continuous dispatch: units arrive, are taken, and
leave; the board is never a completed list, and an empty
queue is the honest state, rendered as itself.

**4. Feedback and state behavior.** Every decision is an
assignment act with an author and an immediate queue
consequence: decide order, transfer, or accept on a unit and
the unit leaves, moves, or re-states on the board in the
same act, with the decision recorded on the unit's history.
Nothing confirms later. Non-computable state stands on the
unit as itself (a readiness the data cannot compute reads
UNVERIFIABLE, never a number). Sessions advance model:
a count or receipt session opened from a unit advances
inside that unit's workbench, line by line; its standing
state (open, lines remaining) shows on the unit in the
queue, and closing it posts its consequence back to the
unit before the queue re-forms.

**5. The work loop optimized.** The Maintenance Control /
Section Chief decision loop, first: arrive, scan the board,
take the next hold, read its blocking items, record the
decision, hand off (the pack round trip carries the
decision). Claimed metrics: the blocked-event task
completes in 1 step from the board (the exploration round's
task (a) native home); the awaiting-order list is decided
unit by unit without leaving the board; acts to complete
the loop counted per unit.

## What it deliberately makes worse

Browsing and lookup. The register is subordinate to the
queue: finding a named item with no hold on it is a detour
through search, and plate/place browsing has no home here.
A persona whose work is lookup pays for a board priced for
decisions.

## Build scope for one iteration

The full app surface under this theme, both populations
(EAF 1,727 register lines; Motor Transport 80), the pack
round trip standing. The lane builds its own chrome and
never imports the running app's shell (master plan Gate 2);
the ports layer is the build surface.

## Priced checks (critic-verifiable)

1. Decision loop completable in the stated acts: blocked
   event to its blocking items in 1 step from a cold open;
   one awaiting-order unit decided and recorded without
   leaving the board.
2. No unit on the board is a dead end (S3 walk: find, open,
   decide, record, hand off on one unit).
3. Density: 20 or more units with state visible at desktop
   working size on the EAF population.
4. Every decision on the rendered build carries its author
   and its queue consequence in the same act.
5. Non-computable state renders as itself on a unit (S7);
   no unit renders a blank on-hand as stock.
6. Hand off: the round's decisions stand after export and
   re-import in a fresh state (round-trip proof).

## Admission test

Against the running app: model differs (queue as surface,
against tabbed panels); navigation differs (queue-advance,
against tab selection); feedback differs (decision as
assignment act with immediate consequence, against read-only
display); work loop differs (decision loop, against no loop
served). Four axes. Against T7 Console, the nearest theme:
model, navigation, and work loop differ, as recorded in
T7's record. Against T2, T3, T5: model and navigation
differ from each (counter walk, entry stream, container
grid). **Verdict: admitted.** Round 1 lane L1.1.

## Lineage

Seeded from the loop plan section 4 (round 1 seed set).
Its home act descends from exploration direction D3 The
Hold, the native home of tasks (a) and (b) in the
exploration round's matrix, restated in the origination
ledger's baseline.

## Amendments (round 1 verdicts, C1; folded at F1)

Disposition: AMEND and continue. Amendment 1 (decision
vocabulary): the record's "decide order, transfer, or
accept" reads "dispatch-to-count assignment (the served
decision act); order, transfer, and accept await a backend
decision act (standing finding SF2)." Amendment 2 (scope
consequence): a dispatch's queue consequence is stated per
unit: the taken unit re-states on its own line's state;
units sharing the session scope re-state as scope members,
not as worked units (the S7 cure; folded into the running
app at F1 under K1.1c in per-line form). Priced into round
2: the second build is graded against both amendments as
build requirements, and its decide test is scored against
the amended vocabulary, with the as-stated form still
recorded against SF2.

## Amendments (round 2 verdicts, C2)

Disposition: AMEND and continue. Amendment 3 (state set):
the queue's state set is four — queued, in scope, in work,
worked — with in scope defined as a dispatch's scope
membership read from the unit's own uncounted line.
Amendments 1 and 2 stand discharged as built (decision
vocabulary as Dispatch-to-count assignment; the S7 cure as
a system, folded at F2 under K2.2a-d as one system). The
decide ceiling remains SF2's, priced to the programme.

## Finalist full build (priced at G5, round 5)

Clause (a) standing stands as recorded at F4. The full
build is commissioned as **FB-T1** in the catalog's
finalist commissions section: the complete surface set
under this theme on both full populations (the queue over
the full register, the unit workbench with the SF2
standing read in both forms and the SF5 unscoped form,
Identify as the queue-head act including the Custodian's
find cell, sessions inside the workbench, the pack round
trip), with heavyweight verification on the build (full
gate suite, trace-form SaaS tests on the complete
surfaces, pack round trip) and full-weight critic grading.
Price, unbundled: one full-build executor run at the old
heavyweight lane weight, one heavyweight verification
run, one full-weight critic grading, in sequence. Staged
from round 6 as its own commission.
