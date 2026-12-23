# T12 Count Tribunal

Originated at the round 12 origination pass O12 (the
round 12 generator commission G12), from two sources
naming the same loop: the standing online-research
dossier's DS-1 (Blind Count Tribunal, SAP physical
inventory) and the I/O behavior gap register's IO-02
(blind count entry with affirmative zero, recount, and
adjudication). Originated once, with both sources
named; the register's entry records that the two agree.
Reference behavior: SAP S/4HANA and EWM physical
inventory — blind counting against a frozen snapshot,
an explicit zero-count act, tolerance-gated recount by
a different counter, and difference-analyser
adjudication before any posting. No vendor page stands
in this record; the dossier's cited sources are
first-party SAP learning material and practitioner
documentation of the MI11/EWM mechanics.

## Extraction: the behavior the sources state

- **The count is taken blind.** A physical-inventory
  document is created for a scope; the book quantity is
  frozen at that moment; the counter enters the
  physical quantity without seeing the book quantity.
  "Not found" is recorded only by an explicit
  zero-count act, never by leaving the field blank —
  blank stands as not counted.
- **Comparison happens only after submission.** The
  system then computes count against the frozen book.
  Inside tolerance, the count is accepted; outside
  recount tolerance, a recount is created, counted by
  a different counter, again blind, with both counts
  preserved and the original marked recounted.
- **Posting is a separate, rationed act.** Surviving
  differences go to a difference analyser sorted by
  value; only a user holding posting tolerance for
  that value may post the adjustment. Observing,
  judging the variance, and authorising the book
  change are three acts by design, not one.
- **The loop rolls.** The next cycle-count subset is
  generated from the same machinery; counting is a
  standing cycle, not a shutdown event.

## What does not transfer, stated before any mapping

The tracker's count sessions serve in the session-pack
form the finalist builds carry (the ports-layer
session-pack form stands beside SF5 as a programme
item); this theme designs no new act layer. Its
tribunal discipline is a surface discipline over the
served session shapes: the frozen comparator is the
session's expected quantities frozen at open (the I/O
register's IO-06 names that freeze as the comparator
the tribunal judges against), withheld from the
counter's face rather than re-served. Recount and
adjudication stand in the session shapes as linked
sessions and a close disposition, on the register's
IO-05 form (recount as a new linked session, capped,
terminating in a named person's decision). Nothing in
this theme cures SF5: a requirement or item with no
scope still has no session form, and the tribunal
states that standing where it stands.

## Mapping onto the tracker objects

| Tribunal behavior | Tracker object it maps onto |
|---|---|
| Physical-inventory document | A count session opened on a kit or location scope, its lines frozen at open |
| Frozen book quantity | The session lines' expected quantities, frozen into the session record at open, withheld from the count face |
| Blind count entry | Count entry on the session's lines with no expected quantity and no variance rendered at entry |
| Explicit zero-count act | A deliberate zero act on a line, distinct from an untouched line, which stands as not counted |
| Recount document | A new session linked to the first, its lines the out-of-tolerance lines, counted blind by a different counter |
| Difference analyser | The adjudication queue: surviving variances ranked by value and criticality, both counts preserved on each line |
| Posting tolerance | The close disposition: only the adjudicating persona's act posts an adjustment; the counter's close posts nothing |

## The five commitments

**1. Organizing interaction model.** The count under
judgment is the surface. A session opens onto its
frozen lines as a blind count face — lines in register
or location order, no expected quantity anywhere —
and the round's second surface is the adjudication
queue, where judged variances stand ranked. The book
is not present on the count face at all; it exists on
the adjudication face, where it belongs.

**2. Navigation behavior.** Line advance through the
blind face in the session's order; the counter never
leaves the face to consult the book, because the book
is not reachable from it. Submission is the one act
that changes the world: it moves the session to the
comparison standing. The adjudication queue is reached
as a queue; a variance opens its line's whole evidence
(both counts, the frozen book, the counters) in place;
return is to the queue at the variance left.

**3. Density and rhythm.** The blind face carries the
session's lines at register density (a container's
lines whole on one screen at desktop working size, as
the counter's surfaces price it). Rhythm is two-paced
by design: fast, unassisted counting at the face;
slow, rationed judgment at the queue, where only
out-of-tolerance lines ever arrive.

**4. Feedback and state behavior.** At entry, the only
feedback is the line's own state: counted, zero-counted
(the deliberate act, marked as an act), or untouched
(not counted — never rendered as zero). No variance,
no expected value, no running total against the book
exists before submission. After submission, variance
exists as a standing with its tolerance class; a
recount line carries both counts with the first marked
recounted; an adjudicated line carries its disposition
and its author. A line whose expected quantity the
register does not state stands as not comparable, never
as a zero variance.

**5. The work loop optimized.** The Custodian's and
Maintainer's count loop, first: open the session, count
blind line by line, submit, and stop — the count is
independent evidence because the counter could not
count toward the expected number. Second, the Work
Center Supervisor's adjudication loop: work the ranked
queue, order the recount or post the adjustment, each
act authored. Claimed metrics: a session counted end
to end with no expected quantity rendered at any entry
standing; every out-of-tolerance line reaching a named
disposition (accepted, recounted, posted) with both
counts preserved; blank never standing as zero on any
line at any standing.

## What it deliberately makes worse

Speed and immediacy, as its source does. The counter
gets no help from the expected quantity, so counting
is slower and honest errors are not caught at the
line; a variance cannot be fixed on the spot by the
person at the gear, so exactly the lines that matter
most take two visits. Counted stock is snapshot-bound:
a count entered hours after capture is judged against
the frozen book, and work that moved the book in
between is a variance to adjudicate, not an error the
surface hides. The theme also spends the Supervisor's
attention as a rationed resource: a unit that
adjudicates casually gets a queue that grows.

## Build scope for one iteration

Round 12 stages this theme's first build as a
lightweight variant under the amended lane form: the
home act (one blind count session over a served scope,
its lines frozen at open, no expected quantity on the
face) and three weighted interactions (blind entry
with the explicit zero act and the untouched standing;
submission and the comparison standing with its
tolerance classes; the adjudication queue with a
recount ordered as a linked session and a disposition
posted), on served session data in the tracker's
shapes through the ports layer or the session-pack
form the finalist builds carry, captures and traces on
both populations. The lane builds its own chrome off
the ports layer. Its finalist build scope, reached
only under loop plan section 7: the complete tribunal
surface set on the real register, both full
populations, the pack round trip.

## Priced checks (critic-verifiable)

1. Blindness: at every entry standing, no expected
   quantity, variance, or book-derived total renders
   anywhere on the count face, on either population;
   a document-wide scan finds none.
2. The zero act: a zero standing on a line exists only
   as the deliberate act, marked with its author; an
   untouched line stands as not counted at every
   standing, never as zero and never as counted.
3. Freeze: variance at submission and at adjudication
   is computed against the quantities frozen at open;
   a book change landing between open and submission
   does not move any line's comparator.
4. Recount: an out-of-tolerance line offers exactly
   one recount, as a new linked session, blind, its
   counter different from the first count's; both
   counts stand on the adjudication face, the first
   marked recounted.
5. Adjudication: the queue ranks surviving variances
   by value; a disposition (accept, post) names its
   author; the counter who counted a line is offered
   no disposition act on it.
6. SF5 honesty: a line with no session scope states
   its standing and offers no count act; no session is
   manufactured for it.

## Admission test, run at O12 (G12)

Axes: organizing interaction model, navigation
behavior, feedback and state behavior, the work loop
optimized. Admission requires difference on at least
two axes against the running app and every admitted
theme, five commitments stated, a named sacrifice, and
priced checks. The commitments, sacrifice, and checks
stand above. The evidence this theme originates from
(loop plan section 6): dossier entry DS-1 (its pre-test
passed there against T1 to T9) and I/O register entry
IO-02, whose evidence is census item I-5 — the served
sessions generate their lines with expected quantities
and render variance at entry, so entry is anchored by
construction. The count-as-independent-evidence loop
is served first by no admitted theme: T2's counter
works variance visibly at the line, T5's slot panel
defaults its counted-quantity entry to the designed
quantity, and T10 stages requirements against their
served quantities.

- **Against the running app** (the r10-fold build,
  branch `r10-fold` at `40e77c9`): model differs (the
  blind session and the adjudication queue, against
  the hold board home and its doors); navigation
  differs (line advance on a face the book cannot be
  reached from, against movement between named
  surfaces); feedback differs (expected value withheld
  until submission, against surfaces rendering their
  standings whole); work loop differs (count, gate,
  recount, adjudicate, post, against the doors'
  separate loops). Four axes. Pass.
- **Against T1 Dispatch Desk:** model differs (a count
  under judgment, against a queue of work units);
  feedback differs (variance exists only after
  submission, against the four-state unit state);
  work loop differs (the tribunal's acts end in a
  posting disposition, against dispatch and work).
  Three axes. Pass.
- **Against T2 Crib Terminal** (the nearest; the
  adjacency is recorded): interaction model differs
  (a blind numeric claim against a frozen snapshot,
  against a transaction against visible stock);
  feedback differs (T2 works variance at the line as
  it is entered; here variance does not exist until
  submission); work loop differs (count, tolerance
  gate, independent recount, adjudication, post,
  against issue, return, count, receive at the
  counter, where the count's close posts its record).
  Three axes. Pass.
- **Against T3 Ledger** (rejected; its record stands):
  model differs (the session under judgment, against
  the entry stream); feedback differs (withheld
  expectation and tolerance classes, against lineage);
  work loop differs (producing evidence, against
  reading it). Three axes. Pass.
- **Against T4 Field Card:** model differs (the
  session, against the singular as home); navigation
  differs (line advance in session order, against
  card advance across subjects); work loop differs
  (counting to adjudication, against identify and
  read). Three axes. Pass.
- **Against T5 Shadow Board** (adjacent on the count
  axis; recorded): model differs (the session's lines
  as claims, against one container's slot grid);
  feedback differs in posture (T5 renders presence
  continuously and its entry defaults to the designed
  quantity; here nothing is rendered and nothing
  defaults); work loop differs (the board's confirming
  act is hole-filling on one grid; the tribunal's is
  adjudication across sessions). Three axes. Pass.
- **Against T6 Grammar Refusenik** (staging pool,
  owner-gated): model differs (a home, the session,
  against no home and a query surface); navigation
  differs (line advance, against formulation); work
  loop differs (counting, against querying). Three
  axes. Pass.
- **Against T7 Console:** model differs (the tribunal,
  against the role-scoped shell); feedback differs
  (T7 blocks a commit whose base moved; here the base
  is frozen by the theme's own act and divergence is
  adjudicated, not blocked); work loop differs (count
  and adjudicate, against staged editing). Three
  axes. Pass.
- **Against T8 Docket** (staging pool, gated; adjacent
  on the disposition axis, recorded): model differs
  (a count under judgment, against an undecided
  matter); feedback differs (the docket records a
  disposition as its act on served matters; the
  tribunal's queue holds variances whose underlying
  counts are its own product, and its dispositions
  post quantity adjustments, not decisions on
  requisitions); work loop differs (the tribunal
  produces the evidence it judges, against the
  decision sitting over matters raised elsewhere).
  Three axes. Pass.
- **Against T9 Common Picture:** model, navigation,
  and work loop differ (the session face and queue,
  against the spatial picture and radials; counting,
  against orientation and locate). Three axes. Pass.
- **Against T10 Task Card:** model differs (the count
  session, against the maintenance event and its
  bill); feedback differs (T10 stages requirements
  against their three served quantities, visible;
  here the comparator is withheld by design); work
  loop differs (count to adjudication, against stage
  to reconcile). Three axes. Pass.
- **Against T11 Audit Programme:** model differs (an
  entry surface, against the read-only programme
  set); feedback differs (tolerance classes over the
  theme's own counts, against provenance standings
  over served records); work loop differs (counting
  and posting, against auditing and handing off).
  Three axes. Pass.
- **Against the same-pass admissions:** nearest is
  T16 Discrepancy Desk (adjudication at a boundary
  transaction): model differs (a blind count over a
  session's lines, against a two-evidence comparison
  at one transaction); feedback differs (variance
  after submission, against post-hoc citations); work
  loop differs (count, gate, recount, post, against
  verify, interrogate, stamp). Three axes. Against
  T25 Transcription Intake: model differs (direct
  blind entry, against proposals from an artifact);
  feedback differs (no confidence stands anywhere
  here; there it is the surface's state); work loop
  differs (counting, against confirming). Three axes.
  Against every other same-pass admission the objects
  are disjoint (targets, bench state, priorities,
  setpoints, solver sets, procedures, closeout,
  generated forms, guarded entry) and at least three
  axes differ from each. Pass.

The remaining G-prefixed candidates are unadmitted and
are not run against, per the catalog's standing rule.

**Verdict: admitted** to the catalog as an originated
theme, taking the next free local number, T12, and
standing in the staging pool. It stages at round 12
under the amended lane form as lane L12.1, in the same
act that records this admission (round 12's staging
record). No owner milestone attaches: the theme
contradicts no locked grammar and claims no home act
of the running app.

## Lineage

Originated at O12 (the round 12 generator commission
G12's origination pass, on cadence), from dossier
entry DS-1 and I/O register entry IO-02 — the same
loop in two sources, originated once with both named,
as the G12 brief prices. Not a revival: no prior theme
carried this model; T2's counter is its nearest
admitted relative and stands as its adjacency, not its
ancestor. Its fold-level relatives stand in the I/O
register where they were filed (IO-05 recount form,
IO-06 frozen comparator, IO-08 coded variance reasons)
and are not this theme's claims.
