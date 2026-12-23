# T26 Point-of-Use Match

Originated at the round 13 origination pass O13 (the
round 13 generator commission G13), from the standing
online-research dossier's DS-19 (Reserved Allocation
with Point-of-Use Match and a Condition Clock,
blood-bank vein-to-vein tracking: Haemonetics
BloodTrack as documented in the GS1 UK / Royal
Papworth case study, the FDA 510(k) summary for
BloodTrack 4.1, and the peer-reviewed remote-fridge
salvage study). Reference behavior: a unit is
allocated (reserved) to a named recipient before it
moves — recipient identity, unit identity, and
compatibility group entered at allocation, and the
reserved unit is not available stock for anyone else;
the reserved unit sits in a controlled store near the
point of use; retrieval starts two clocks, a
dereservation date/time after which the reservation
lapses and an out-of-condition time measuring how
long the unit has been out of its required storage,
with warnings when that time becomes unacceptable and
when the audit trail is incomplete; at the point of
use, issue is not complete until a four-way match is
scanned — the staff member's badge, the recipient's
identity, the unit, and the compatibility label
attached to the unit — all four agreeing, any
mismatch alarming and the use unable to proceed as a
matched use; only the completed match changes the
unit's status from issued to used; a reserved unit
not used is retrieved back and re-inspected before it
returns to available stock, and a unit past its
condition clock is not silently re-shelved.

## Extraction: the behavior the source states

- **Allocation is a claim on a specific unit.** A
  named recipient reserves this unit, not a quantity
  of stock; the reservation removes the unit from
  available for everyone else while it stands.
- **Correctness is checked at the moment and place of
  use.** The counter's issue is provisional; the
  match at the point of use is the act that makes
  the use real, and its failure is an alarm, not a
  note.
- **Two clocks ride the reserved unit.** A
  dereservation deadline (the claim lapses on a
  stated date, freeing the unit computably) and a
  condition clock (time out of required conditions,
  warning as it becomes unacceptable).
- **Status changes only on the match.** Issued is
  not used; the completed four-way match is the only
  act that moves the unit to used.
- **The return path is gated.** An unused reserved
  unit goes to re-inspection, never straight back to
  available; a unit past its condition clock is not
  silently re-shelved.

## What does not transfer, stated before any mapping

The source's locked remote store and condition
sensing do not transfer to the static build (the
dossier's hardware flag). The portable form, priced
here as the dossier prices it: reservation plus a
dereservation date as authored records over served
register items; a recorded out-of-store start time
with its elapsed state computed on open, in place of
sensed condition; scan-or-keyed four-way matching
with asserted (not sensed) identity where no label
exists, in T21's sensed/asserted distinction. The
recipient in the source is a patient; here the
recipient is a named maintenance event or task — and
event rows serve zero in both populations (the
event-population item), so the recipient stands in
the form T10's record prices: a fixture extract in
the schema's shapes over real register items, or a
target declared in T15's form, stated on the build's
face, not as a gate. Allocation records themselves
stand as authored records in the surface's record
form (the T17/T18 precedent: authored records over
served register subjects, retiring when a served
allocation population lands).

## Mapping onto the tracker objects

| BloodTrack behavior | Tracker object it maps onto |
|---|---|
| Allocation to a named recipient | A specific serialized item or kit reserved to a named maintenance event or task, the Requirement Link made a reservation |
| Reserved unit not available stock | The unit's standing reads reserved on every availability read while the allocation stands |
| Dereservation date/time | The allocation's lapse date; on it the unit frees computably, with the lapse standing in its history |
| Out-of-condition clock | The recorded out-of-store start and its elapsed state, computed on open, warning at the item's stated limit |
| Four-way match at the point of use | Holder identity, event/task identity, the unit, and the item's own label/code agreeing before use is recorded |
| Issued → used on the match only | The unit's use standing changes on the completed match and on no other act |
| Return to re-inspection | An unused reserved unit returns onto T20's bench ground (re-inspection), not to available |

## The five commitments

**1. Organizing interaction model.** The allocation
is the surface. A session opens onto the standing
allocations — units held for named events, each with
its recipient, its clocks, and its match standing —
and the work is making, retrieving, matching, and
lapsing them. The model's claim: a shortage worked
against stock that is only nominally held is worked
against a fiction, and the reservation is what makes
the holding real.

**2. Navigation behavior.** Allocation to unit to
point of use: an allocation opens its unit whole; the
unit's face names its event; at the gear the match is
one act with its four identities presented in any
order, the face answering matched or alarmed as each
lands. Return is to the allocation left, at its
standing.

**3. Density and rhythm.** The standing allocations
whole on one screen at working size (priced at the
round's lane form: the priced event's allocations and
the population's standing set), rhythm event-led:
allocate ahead, retrieve under clock, match at use —
the clerical work is front-loaded so the act at the
gear is a single match.

**4. Feedback and state behavior.** Five standings,
rendered distinctly at every standing: allocated
(held, clocks running), retrieved (out of store,
condition clock live), matched (used, on the match
alone), lapsed (dereservation reached, the unit freed
and the lapse in its history), and returned-unmatched
(standing at re-inspection, never available). A
mismatch alarms in place and records nothing as used.
An incomplete provenance chain on the unit warns at
retrieval, in the source's form.

**5. The work loop optimized.** The Supervisor's and
Maintenance Control's allocation loop, first:
allocate a specific unit to the named event the
Requirement Link names, hold it reserved against all
other work, and let Material Control read
dereservation as a computable release. Second, the
Maintainer's point-of-use loop: item, event, holder,
and label agreeing before use is recorded — DS-2's
scan with the destination added. Claimed metrics: a
reserved unit never read as available on any surface
while its allocation stands; every use of a reserved
unit standing on a completed match or standing as an
alarmed mismatch, none silent; lapsed allocations
freeing their units with no human act.

## What it deliberately makes worse

Availability and slack, as the dossier prices the
source's sacrifice: a reserved unit is unusable by
everyone else even while it sits idle, reservations
that lapse waste the retrieval and re-inspection
work, and the condition clock can condemn an item
whose only fault is delay. Four-way matching is also
the slowest issue form in the set, paid on every use
of a reserved unit, not only on suspect ones.

## Build scope for one iteration

This theme stages at round 13 (see the round 13
staging record): the home act (the standing
allocations whole for a priced event and scope, each
allocation carrying its recipient, its unit, and its
two clocks) and three weighted interactions (an
allocation made on a specific unit for the named
event, the unit reading reserved from that act; a
retrieval starting the condition clock, with the
elapsed state and its warning standing on open; the
four-way match at the point of use — matched use
recorded on the full match, an alarmed mismatch
recording nothing — and an unused unit's return
landing at re-inspection, with a lapsed allocation
freeing its unit), on served register data through
the ports layer with allocation records standing as
authored records in the surface's record form and the
recipient in the fixture-extract form stated above.
Its finalist build scope, reached only under loop
plan section 7: the complete allocation surface set
on the real register, both full populations, the pack
round trip.

## Priced checks (critic-verifiable)

1. Reserved is not available: while an allocation
   stands, the unit reads reserved on the
   allocation's face and on the register-side reads
   the build carries; no surface offers it as
   available stock.
2. Two clocks standing: every standing allocation
   carries its dereservation date and, once
   retrieved, its out-of-store elapsed state computed
   on open; the warning stands when the item's stated
   limit is passed.
3. The match is the only road to used: a reserved
   unit's use standing changes only on a completed
   four-way match; a mismatch alarms in place and
   records no use.
4. Asserted is not sensed: an identity presented
   without its label stands in the asserted form,
   rendered distinctly from a scanned identity, in
   T21's distinction.
5. Lapse frees computably: an allocation reaching its
   dereservation date frees its unit with no human
   act, the lapse standing in the unit's history.
6. Return goes to re-inspection: an unused reserved
   unit retrieved back stands at re-inspection (the
   bench ground), not at available, and a unit past
   its condition limit is not re-shelved silently —
   its standing names the clock.

## Admission test, run at O13 (G13)

Axes as in section 3. The evidence: dossier entry
DS-19 (Sweep D, the recurring research act's first
run; pre-test passed there against T1 to T25, three
axes), re-run here in the standing form against the
running app and every admitted theme. The loop it
serves first — allocate a specific unit to a named
recipient, hold it reserved, match four identities at
the point of use — is served by no admitted theme:
T15 declares targets and propagates their standings
but reserves nothing and matches nothing at use;
T10 stages a bill against a card but staging is
presence, not a joint match; T13 resolves identity
and opens work, and a non-match there forks to
capture or attach — work proceeds — where here no
match means no use.

- **Against the running app** (`r12-fold` at
  `960e752`): model differs (the allocation standing
  over named events, against the hold board home and
  its doors); navigation differs (allocation to unit
  to point of use, against movement between named
  surfaces); feedback differs (allocated, retrieved,
  matched, lapsed, returned as states with two clocks
  live on the unit, against served standings per
  surface); work loop differs (allocate, hold, match,
  consume or return, against the doors' loops). Four
  axes. Pass.
- **Against T13 Scan-to-Run** (the nearest): model
  differs (a scan there resolves identity and opens
  the item's work; here four identities must jointly
  match at use, and no match means no use, not an
  opened record); feedback differs (a condition clock
  and a dereservation deadline ride the unit; T13
  carries no time state); work loop differs (allocate
  to a named recipient, hold reserved, retrieve under
  clock, match, consume or return-to-inspection,
  against resolve, work the record's steps, complete
  at its gate). Navigation is the shared axis (a code
  presented at the gear). Three axes. Pass.
- **Against T16 Discrepancy Desk:** model differs
  (the desk adjudicates two evidences by
  interrogation before a boundary transaction may
  commit; the match here is mechanical, at the point
  of use, after issue, and its failure is an alarm,
  not an interrogation); feedback differs (clock
  states and match standings, against citation and
  conflict standings); work loop differs (reserve and
  match, against spread, interrogate, stamp). Three
  axes. Pass.
- **Against T10 Task Card:** model differs (the
  reservation holds a specific unit against a named
  event; T10's card is the event's bill staged for
  reconciliation, holding nothing against other
  work); feedback differs (reserved and matched
  states with clocks, against requirement standings
  from three quantities); work loop differs (match at
  use as the completing act, against reconcile at
  close). Three axes. Pass.
- **Against T15 Pin Propagation** (the recorded
  adjacency: the allocation is the Requirement Link
  made a reservation): model differs (a pin is a
  declared target whose membership propagates a
  standing onto surfaces; an allocation is a claim on
  one unit for one recipient, excluding all other
  work); feedback differs (dereservation and
  condition clocks as live states, against the
  completable standing); work loop differs (T15
  collects its lines in passing and closes on full
  closure; this theme consumes at a match or returns
  to inspection, and its allocations lapse on a
  date). Three axes. Pass.
- **Against T18 Setpoint:** model differs (a named
  recipient's claim on a specific unit, against a
  quantity threshold held at a place for no named
  recipient); feedback differs (per-unit clocks,
  against computed deviation); work loop differs
  (allocate and match, against declare par, read
  deviation, retune). Three axes. Pass.
- **Against T20 Bench:** model differs (reserved for
  use, against unavailable-but-present under a
  recovery basis); feedback differs (a validity clock
  that can condemn the unit, against dwell that
  informs a recovery read — T20 carries no expiring
  state); work loop differs (the return lands at
  re-inspection as a gate, against the bench exit on
  a stated basis). Three axes. Pass.
- **Against T21 Sensed Clearance:** model differs
  (the standing allocations, against a procedure
  raised by a detected condition); feedback differs
  (reservation and clock states, against sensed,
  asserted, and deferred clearance states — the
  sensed/asserted distinction is shared discipline,
  not a shared state set); work loop differs
  (allocate and match at use, against clear a raised
  procedure). Three axes. Pass.
- **Against T12 Count Tribunal:** model, feedback,
  and work loop differ (a reservation worked to a
  match, against a session's lines adjudicated
  against a frozen book). Three axes. Pass.
- **Against T25 Transcription Intake:** model,
  navigation, and work loop differ (allocations
  standing over events, against an artifact's
  proposals confirmed in risk order). Three axes.
  Pass.
- **Against T17 Priority Matrix:** model, feedback,
  and work loop differ (per-unit claims with clocks,
  against standing policy cells and their exception
  read). Three axes. Pass.
- **Against T23 Blocked Closeout:** model, feedback,
  and work loop differ (a claim that completes at a
  match, against a close attempted against an
  enumerated blocker list). Three axes. Pass.
- **Against T1 Dispatch Desk:** model differs (the
  allocation, against the work queue); feedback
  differs (reservation states, against four-state
  unit state); work loop differs (reserve and match,
  against dispatch and record). Three axes. Pass.
- **Against T2 Crib Terminal:** model differs (the
  point-of-use match completes the use; the counter's
  issue, return, and count complete at the counter);
  feedback differs (clocks and match standings,
  against per-line confirmation and variance); work
  loop differs (the counter is not the destination —
  the gear is). Three axes. Pass.
- **Against T3 Ledger** (rejected): model,
  navigation, and work loop differ (a worked
  reservation, against a chronological entry
  stream). Three axes. Pass.
- **Against T4 Field Card:** model differs (the
  allocations set, against the singular as home);
  feedback differs (reservation states, against the
  card's layers); work loop differs (match at use,
  against present and read). Three axes. Pass.
- **Against T5 Shadow Board:** model differs (claims
  on units for named events, against one container's
  completeness grid); feedback differs (clocks,
  against presence and absence); work loop differs.
  Three axes. Pass.
- **Against T6 Grammar Refusenik** (owner-gated):
  model, navigation, and work loop differ (a worked
  set of allocations, against formulation over the
  register). Three axes. Pass.
- **Against T7 Console:** model differs (the
  allocation surface, against the role-scoped shell);
  navigation differs (allocation to unit to gear,
  against the shell's chosen destinations); feedback
  differs (reservation states, against staged-set
  state). Three axes. Pass.
- **Against T8 Docket** (gated): model differs (a
  reservation, against a docket of matters); work
  loop differs (match, against decide); feedback
  differs (clocks, against call standings). Three
  axes. Pass.
- **Against T9 Common Picture:** model, navigation,
  and work loop differ (claims and matches, against
  the spatial picture). Three axes. Pass.
- **Against T11 Audit Programme:** model, navigation,
  and work loop differ (a working allocation surface
  with acts, against the read-only programme set and
  its drill). Three axes. Pass.
- **Against T14 Action Fork:** model differs (a
  reservation standing over an event, against an
  inspection worked section by section); work loop
  differs (match at use, against fork a flagged item
  into owned action); feedback differs (clocks and
  match states, against scores and flagged counts).
  Three axes. Pass.
- **Against T19 Loadout Solver:** model differs (a
  claim on a specific unit already held, against
  candidate whole sets proposed against a goal's
  constraints); work loop differs (reserve and match
  one unit, against propose, rank, and judge sets);
  feedback differs (clocks, against ranked-set
  standings and named gaps). Three axes. Pass.
- **Against T22 Guardrails:** model, feedback, and
  work loop differ (reservations and matches, against
  a consequential entry programmed against crossings).
  Three axes. Pass.
- **Against T24 Logic Form:** model, navigation, and
  work loop differ (allocations over events, against
  an answer-generated enumeration). Three axes. Pass.

**Verdict: admitted** to the catalog as an originated
theme, taking the next free local number, T26,
staging at round 13 (see the round 13 staging
record). No owner milestone attaches.

## Lineage

Originated at O13 from dossier entry DS-19 (Sweep D
of the recurring research act, blood-bank
vein-to-vein tracking), in its portable form as the
dossier prices it. Its nearest admitted relatives
are T13 and T15, recorded as its adjacencies; its
return leg composes with T20's bench ground. Not a
revival.
