# T20 Bench

Originated at the round 12 origination pass O12 (the
round 12 generator commission G12), from the standing
online-research dossier's DS-12 (The Bench, Darkest
Dungeon / XCOM 2). Reference behavior: damage taken on
an expedition persists across the boundary home — the
recovering state does not reset when the primary state
does; recovery costs scarce resources and a limited
facility slot, with most of the roster waiting its
turn; the roster is capped, so depth, not peak
strength, is what planning prices; the next party is
assembled from who is actually available; permanent
progress lives in the institution, never in the units.
The dossier's cited sources are analyses of the
games' attrition and roster economies.

## Extraction: the behavior the source states

- **A second condition axis that does not reset.**
  Return restores the primary standing; the recovery
  standing persists, with its own basis and its own
  clock.
- **Recovery is a scarce, allocated resource.** Bench
  slots are finite; what waits, and on what, is the
  standing question.
- **Availability is computed against the bench.** What
  can be fielded is what is not benched; plans made
  against unadjusted availability are plans against a
  fiction.
- **Dwell is evidence.** Time on the bench is the
  measure of the recovery pipeline — the lead-time
  fact the programme otherwise cannot compute.
- **Disposition is the bench's terminal act.** An item
  whose bench cost exceeds its value is proposed for
  exit with its invested history shown.

## What does not transfer, stated before any mapping

The bench's subjects are gear and custody, never
people. Its served data leg is partial in a stated
form: custody standings serve (items out, returned),
while `calibration_absences` serves zero rows in both
populations — the absence object exists in the schema
with no rows, exactly as `maintenance_events` stood
before T10. The bench's recovery-basis leg at variant
weight therefore stands as a fixture extract in the
schema's absence and custody shapes over real register
items, composition stated on the lane record, on
T10's fixture precedent; an item's bench standing is
never invented where neither custody nor the extract
states it. AWP standing serves as the register states
it. Disposition (turn-in, cannibalisation) is proposed
on this surface and recorded as a decision; the
lifecycle acts themselves stand as SF6 programme
items, and this theme performs none.

## Mapping onto the tracker objects

| Bench behavior | Tracker object it maps onto |
|---|---|
| The recovering roster | Items standing unavailable-but-present: damaged, due calibration or inspection, awaiting parts |
| Recovery basis | What the item waits on, as served or as the fixture extract states it, with its since date |
| Facility slots | The bench's standing capacity read: what is in recovery, what waits for a slot |
| Bench-adjusted availability | Kit and blocked computations read against availability with benched items excluded |
| Dwell time | Time on the bench per item, standing as lead-time evidence |
| Dismissal decision | A disposition proposal (turn-in, cannibalisation) with the item's bench history on its face |

## The five commitments

**1. Organizing interaction model.** The bench is the
surface: the population of items standing in the
third state — present, unavailable, recovering —
organised by recovery basis and dwell. A session
opens onto the bench whole. The model's claim is that
availability is a three-state fact and the register's
binary surfaces are the approximation.

**2. Navigation behavior.** Organised by basis and by
dwell: a basis opens its items in place; an item opens
its bench history (entered when, on what basis, what
changed) whole; the bench-adjusted read of any kit or
blocked list is one act from the item standing in it.
Return is to the bench at the item left. What is
never more than one act away: the bench's total
standing, and any item's recovery basis.

**3. Density and rhythm.** The bench stands whole at
the density its population prices (bench populations
are small against the register); dwell order is the
default order — longest waiting stands first. Rhythm
is between-operations: the bench is visited at return
and at planning, not during work.

**4. Feedback and state behavior.** The bench state is
a persistent second axis: an item returned stands
present and, where its basis stands, benched — the
two standings render distinctly and neither overwrites
the other. Bench-adjusted availability is the only
availability this theme's reads use, and a read that
cannot adjust (basis not stated) states that standing
rather than assuming availability. An item's exit
from the bench is an act with a basis (recovered,
returned to service, dispositioned), never a silent
reset at a boundary.

**5. The work loop optimized.** The Custodian's and
Material Control's recovery loop, first: receive
returns into their true standing, allocate bench
attention across bases, read dwell as the pipeline's
evidence. Second, the Work Center Supervisor's: the
blocked list computed against bench-adjusted
availability, a benched item naming the procedure it
will block if it returns late. Claimed metrics: any
item's availability read in its three-state form in
at most 1 act from the bench; the bench-adjusted
blocked read differing from the unadjusted read
exactly where bench state stands, recomputed in the
trace; dwell standing for every benched item with
its basis and since date.

## What it deliberately makes worse

The clean binary is gone: every item carries a
condition dimension that must be maintained, which
costs entry effort on every return — the Maintainer's
return entry gets slower, accepted as the price of
availability being truthful. The bench also creates a
new place for work to hide: an item can stand benched
past its basis's life if nobody works the bench, and
the surface's answer (dwell order, basis standing) is
a read, not an enforcement. Small populations pay the
third state's cost for a handful of items.

## Build scope for one iteration

Round 12 stages this theme's first build as a
lightweight variant under the amended lane form: the
home act (the bench whole — its items by basis and
dwell, the third state rendered distinctly from
presence and absence) and three weighted interactions
(a return landing an item on the bench with its basis
and since date standing; the bench-adjusted blocked
read — a priced kit's standing computed with benched
items excluded, its difference from the unadjusted
read standing on its face; an item's bench exit on a
stated basis, with its dwell closing into its
history), on served custody data with the
recovery-basis leg in a fixture extract in the
schema's absence shapes over real register items,
captures and traces on both populations. The lane
builds its own chrome off the ports layer. Its
finalist build scope, reached only under loop plan
section 7: the complete bench surface set on the real
register, both full populations, the pack round trip.

## Priced checks (critic-verifiable)

1. Three states, distinct: present-available, absent,
   and benched render as three standings nowhere
   conflated; a benched item never renders as on-hand
   and never as zero or missing.
2. Basis and dwell: every benched item stands with
   its recovery basis and its since date; dwell
   computes from served or extract dates, and an
   item with no stated basis stands as not stated,
   never as available.
3. Adjusted availability: the priced kit's blocked
   read under bench adjustment differs from the
   unadjusted read exactly on the benched lines,
   recomputed in the trace; the adjustment's inputs
   stand on the read's face.
4. No silent reset: an item's bench standing survives
   a session boundary and a population switch; its
   exit names its basis act and author.
5. Disposition honesty: a disposition proposal
   records a decision and performs no lifecycle act;
   a scan finds no turn-in or cannibalisation act on
   the build (SF6 stated on its face).
6. Fixture honesty: the extract's composition and
   coverage stand on the lane record; no bench
   standing is claimed for an item neither custody
   nor the extract states.

## Admission test, run at O12 (G12)

Axes as in section 3. The evidence: dossier entry
DS-12 (pre-test passed there against T1 to T9, four
axes; ranked second in the dossier by persona fit).
The loop it serves first — recovery standing as a
third availability state — is served by no admitted
theme: the dossier's finding stands, that no admitted
theme has a non-resetting condition axis, and T10's
and T11's admissions do not change it.

- **Against the running app** (`r10-fold` at
  `40e77c9`): model differs (the bench and its third
  state, against the hold board home and its doors);
  navigation differs (basis and dwell organisation,
  against movement between named surfaces); feedback
  differs (a persistent condition axis that does not
  reset at boundaries, against standings re-served
  per surface); work loop differs (return, allocate
  recovery, rotate, against the doors' loops). Four
  axes. Pass.
- **Against T1 Dispatch Desk:** model differs (the
  bench, against the work queue); feedback differs
  (T1's units carry a four-state work state; the
  bench state is orthogonal to work state and
  outlives it); work loop differs (recovery
  allocation, against dispatch). Three axes. Pass.
- **Against T2 Crib Terminal:** model differs (the
  bench, against the counter — the counter's returns
  land items back as stock; this theme's returns
  land them in a standing that must be worked);
  feedback differs (the bench axis persists across
  the counter's sessions); work loop differs
  (recovery, against transactions). Three axes.
  Pass.
- **Against T3 Ledger** (rejected): model differs
  (the bench, against the entry stream); navigation
  differs (basis order, against chronological
  drill); work loop differs (managing recovery,
  against reading lineage). Three axes. Pass.
- **Against T4 Field Card:** model differs (the
  bench, against the singular); navigation differs
  (basis and dwell, against card advance); work loop
  differs (recovery standing, against identify and
  read). Three axes. Pass.
- **Against T5 Shadow Board** (the nearest on the
  presence axis; the adjacency is recorded): model
  differs (the bench across containers, against one
  container's grid); feedback differs in kind (T5's
  holes show absence — a slot empty against its
  design; the bench shows recovering presence, an
  item that is here and cannot be used, with its
  basis and dwell — the board has no state for it);
  work loop differs (allocating recovery and
  adjusting availability, against reading
  completeness). Three axes. Pass.
- **Against T6 Grammar Refusenik** (owner-gated):
  model differs (a home, the bench, against no
  home); navigation differs (basis order, against
  formulation); work loop differs (recovery, against
  querying). Three axes. Pass.
- **Against T7 Console:** model differs (the bench,
  against the role-scoped shell); feedback differs
  (a condition axis over items, against staged-set
  state over edits); work loop differs (recovery,
  against operation through destinations). Three
  axes. Pass.
- **Against T8 Docket** (gated): model differs (the
  bench, against the docket of matters); work loop
  differs (items wait on recovery here; matters wait
  on decision there); feedback differs (dwell,
  against dispositions). Three axes. Pass.
- **Against T9 Common Picture:** model, navigation,
  and work loop differ (the bench list by basis,
  against the spatial picture). Three axes. Pass.
- **Against T10 Task Card:** model differs (the bench
  across items, against one event and its bill);
  feedback differs (an event's requirements read
  their items' standings as served; the bench is the
  surface where one class of those standings —
  unavailable-but-present — is itself the object);
  work loop differs (recovery allocation, against
  staging and reconciling). Three axes. Pass.
- **Against T11 Audit Programme:** model differs (the
  bench, against the programme set); feedback
  differs (condition and dwell over items, against
  provenance standings over records); work loop
  differs (managing recovery, against auditing).
  Three axes. Pass.
- **Against the same-pass admissions:** nearest is
  T18 Setpoint (both reason about availability):
  model differs (the bench's object is an item's
  recovery standing; the setpoint's is a location's
  level against a par); feedback differs (dwell and
  basis, against deviation); work loop differs
  (allocate recovery, against declare and diagnose).
  Three axes. Against every other same-pass
  admission the objects are disjoint and at least
  three axes differ from each. Pass.

**Verdict: admitted** to the catalog as an originated
theme, taking the next free local number, T20,
standing in the staging pool. It stages at round 12
as lane L12.3. No owner milestone attaches.

## Lineage

Originated at O12 from dossier entry DS-12, on the
attrition and roster behavior the dossier documents,
applied to gear and custody as its entry prices. Its
nearest admitted relative is T5 (presence and
absence), recorded as its adjacency: the bench is the
state neither the board nor any admitted theme
carries. Not a revival.
