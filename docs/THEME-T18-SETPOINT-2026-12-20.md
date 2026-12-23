# T18 Setpoint

Originated at the round 12 origination pass O12 (the
round 12 generator commission G12), from the standing
online-research dossier's DS-9 (Setpoint Logistics,
Factorio's logistic network). Reference behavior: at
a point of use, a requester is configured — item and
quantity, "keep this much here"; the network
continuously compares actual against requested and
moves stock until the level is reached, then stops,
excess pushed back out; the user does not watch
deliveries, they watch deviations — a point that never
fills means upstream supply is broken, one always
overflowing means the setpoint is wrong; the cycle is
tuning, not transacting. The dossier's cited sources
are the Factorio wiki's logistic network and requester
chest documentation.

## Extraction: the behavior the source states

- **One declaration replaces repeated decisions.** A
  setpoint per item per location states intent once;
  every later comparison is mechanical.
- **Deviation is the surface.** Actual against
  setpoint — above, at, below, unholdable — is the
  state the user reads; conforming points need no
  attention.
- **Diagnosis reads off the deviation's shape.** A
  level that cannot be held is a supply fact; a level
  always exceeded is a policy fact. Both stand as
  exceptions, ranked.
- **Fulfilment is not the declaration's business.**
  The loop's portable core (the dossier's feasibility
  note) is declarative setpoint plus computed
  deviation; movement stays human.

## What does not transfer, stated before any mapping

Factorio's fulfilment is live robots on a live
network; nothing here moves stock, and any rendering
implying automatic movement would be a false claim —
excluded on this record. The setpoint itself is
authored policy data (Material Control's, with author
and date), standing in the surface's record form at
variant weight; on-hand per location computes from
served register rows, and where a location's on-hand
the register does not state, the deviation stands as
not computable, never as zero and never as met. The
requisition a below-par crossing suggests is not
raised by this theme: raising is Material Control's
act on the surfaces that serve it, and the as-stated
requisition leg stands under SF2 untouched.

## Mapping onto the tracker objects

| Setpoint behavior | Tracker object it maps onto |
|---|---|
| Requester configuration | A par level authored per item per location, with author and date |
| Actual vs requested | Served on-hand at the location against the par, computed on open |
| Deviation states | Above par, at par, below par, unholdable (below par with its supply standing named) |
| Never-fills diagnosis | A location persistently below par, ranked by deviation against the procedure its par supports |
| Copy configuration | A par set copied across locations as a new authored set, each copy standing with its author |
| Excess pushed back | Above-par standing named on the deviation read, for the surfaces that move stock to work |

## The five commitments

**1. Organizing interaction model.** The declared
level is the surface. A session opens onto the
deviation read — locations and their items organised
by setpoint, conforming points quiet, deviations
standing — and the setpoint set itself stands behind
it as authored policy. The model's claim: the
register's centre of gravity for stocking questions
is "what should be here against what is", stated per
location.

**2. Navigation behavior.** Organised by location and
setpoint, never by transaction: a deviation opens its
item's served standing in place; the setpoint set is
reached as policy, per location; return is to the
deviation read at the line left. What is never more
than one act away: any below-par line's supply
standing, and the par's author and date.

**3. Density and rhythm.** The deviation read carries
the population's setpoint-bearing locations at
register density, deviations first; conforming lines
stand compressed to their standing. Rhythm is
continuous comparison with rare human acts: author a
par, retune a par, diagnose a deviation.

**4. Feedback and state behavior.** State is the
deviation itself — above, at, below, unholdable —
computed on open from served on-hand and the authored
par, each deviation carrying its inputs on its face.
A par whose on-hand cannot be computed stands as not
computable with the missing input named. An
unholdable deviation names why: its item's shortfall
standing, its AWP standing, its last date the level
was held, each as served. Nothing in this theme
renders a movement that has not happened.

**5. The work loop optimized.** Material Control's
stocking-policy loop, first: author pars per item per
location; read deviations as the blocked list, ranked
by deviation against the procedure the par supports;
retune pars the evidence indicts. Second, the Work
Center Supervisor's: a location persistently below
par is his blocked list in stocking form. Claimed
metrics: the deviation read standing in 0 acts from
a cold open (it is the home); every below-par line
carrying its supply standing in 1 act; a par authored
or retuned in at most 2 acts with author and date
standing.

## What it deliberately makes worse

Items with no setpoint are invisible to the exception
read until someone gives them a par — the theme's
centre of gravity moves from "what happened" to "what
should be here", and the transaction history as home
truth (T3's ground, T2's counter read) is demoted to
a detour. Authoring pars is real work taxed on every
stocked line, and a wrong par manufactures a
permanent false exception or hides a real one. The
theme also cannot move anything: a persona who reads
a deviation and wants the stock moved leaves for the
surfaces that transact, by design.

## Build scope for one iteration

This theme stands in the staging pool at this pass;
its first build stages in a later round: the home act
(the deviation read over the setpoint-bearing
locations, deviations standing with their inputs) and
three weighted interactions (authoring a par with its
author and date standing; the unholdable diagnosis —
a below-par line's supply standing read whole; a
retune with the deviation read re-stating in the same
act), on served register data through the ports layer
with pars standing as authored records in the
surface's record form. Its finalist build scope,
reached only under loop plan section 7: the complete
setpoint surface set on the real register, both full
populations, the pack round trip.

## Priced checks (critic-verifiable)

1. Computed deviation: every deviation standing is
   recomputed from the served on-hand and the
   authored par in the trace; no deviation is
   authored anywhere on the build.
2. Not computable, stated: a par whose on-hand the
   register does not state stands as not computable
   with the missing input named; it renders neither
   as zero deviation nor as met.
3. No false movement: no surface states or implies
   stock in motion, delivered, or on its way; a
   document-wide scan finds no fulfilment claim.
4. Unholdable diagnosis: a below-par line's face
   names its supply standing (shortfall, AWP, last
   held date) as served, in 1 act from the read.
5. The authored par: authoring or retuning stands
   with author and date; the deviation read re-states
   in the same act.
6. The invisible remainder: lines with no par stand
   counted and named as unparred on the read's face,
   never silently absent.

## Admission test, run at O12 (G12)

Axes as in section 3. The evidence: dossier entry
DS-9 (pre-test passed there against T1 to T9, four
axes). The loop it serves first — Material Control's
declaration of stocking levels and diagnosis of their
deviations — is served by no admitted theme: T2
transacts stock, T1 queues work about stock, and
neither holds a level as policy.

- **Against the running app** (`r10-fold` at
  `40e77c9`): model differs (declared levels and
  their deviations, against the hold board home and
  its doors); navigation differs (location-and-par
  organisation, against movement between named
  surfaces); feedback differs (continuous
  actual-against-par deviation, against served
  standings per surface); work loop differs (declare,
  hold, diagnose, retune, against the doors' loops).
  Four axes. Pass.
- **Against T1 Dispatch Desk:** model differs
  (declarative thresholds governing future states,
  against per-job queueing); navigation differs
  (location-anchored, against queue and workbench);
  feedback differs (deviation states, against the
  four-state unit state); work loop differs (policy
  over stock, against dispatch of work). Four axes.
  Pass.
- **Against T2 Crib Terminal:** model differs (the
  par, against the counter — T2's acts move stock;
  this theme's acts declare what stock should be);
  feedback differs (deviation from a level, against
  line state at a transaction); work loop differs
  (declare and diagnose, against issue, return,
  count, receive). Three axes. Pass.
- **Against T3 Ledger** (rejected): model differs
  (levels, against the entry stream); feedback
  differs (this theme demotes the history T3 reads
  as home truth); work loop differs (policy, against
  lineage reading). Three axes. Pass.
- **Against T4 Field Card:** model differs (the
  deviation read, against the singular); navigation
  differs (location organisation, against card
  advance); work loop differs (stocking policy,
  against identify and read). Three axes. Pass.
- **Against T5 Shadow Board:** model differs (par
  levels across locations, against one container's
  slots); feedback differs (deviation from an
  authored level, against presence and absence
  against a designed quantity — the board's designed
  quantity is a fact of the container's design; the
  par is a policy an author can retune per location,
  and the deviation carries supply standing); work
  loop differs (diagnose and retune, against
  completeness reading). Three axes. Pass.
- **Against T6 Grammar Refusenik** (owner-gated):
  model differs (a home, the deviation read, against
  no home); navigation differs (location order,
  against formulation); work loop differs (policy,
  against querying). Three axes. Pass.
- **Against T7 Console:** model differs (the par set,
  against the role-scoped shell); feedback differs
  (deviation as the state itself, against badges and
  staged-set state); work loop differs (stocking
  policy, against operation through destinations).
  Three axes. Pass.
- **Against T8 Docket** (gated): model differs (a
  standing level, against an undecided matter); work
  loop differs (the par waits to be diagnosed; the
  docket's matters wait to be decided); feedback
  differs (deviation, against dispositions). Three
  axes. Pass.
- **Against T9 Common Picture:** model differs (the
  deviation read, against the spatial picture);
  navigation differs (location list, against spatial
  movement); work loop differs (stocking policy,
  against orientation and locate). Three axes. Pass.
- **Against T10 Task Card:** model differs (levels
  across locations, against one event and its bill);
  feedback differs (deviation from par, against
  requirement standings); work loop differs (the
  event is one consumer of pars, not this theme's
  object). Three axes. Pass.
- **Against T11 Audit Programme:** model differs (an
  authored policy surface, against the read-only
  programme set); feedback differs (deviation from
  an authored level, against provenance standings);
  work loop differs (stocking policy, against
  auditing). Three axes. Pass.
- **Against the same-pass admissions:** nearest is
  T17 Priority Matrix (both declarative policy; the
  test stands in T17's record — objects, navigation,
  feedback, and work loop differ, four axes). Against
  every other same-pass admission the objects are
  disjoint and at least three axes differ from each.
  Pass.

**Verdict: admitted** to the catalog as an originated
theme, taking the next free local number, T18,
standing in the staging pool. It does not stage a
round 12 lane; its pool standing is recorded in round
12's staging record. No owner milestone attaches.

## Lineage

Originated at O12 from dossier entry DS-9, on the
Factorio logistic-network behavior the dossier
documents, in its portable form (declaration plus
computed deviation; fulfilment excluded). Its
nearest admitted relative is T5 (designed quantity
against par), recorded as its adjacency. Not a
revival.
