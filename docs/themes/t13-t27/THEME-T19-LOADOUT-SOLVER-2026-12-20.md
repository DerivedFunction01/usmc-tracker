# T19 Loadout Solver

Originated at the round 12 origination pass O12 (the
round 12 generator commission G12), from the standing
online-research dossier's DS-11 (Loadout Optimizer,
Destiny Item Manager). Reference behavior: the user
states a goal profile — desired tiers, locked items,
excluded items, required elements — not a list of
items; the optimizer groups the whole inventory by
profile and generates candidate sets, combinations
collapsed to distinct mixes each represented by its
best incarnation; the user reviews ranked whole sets
side by side by their totals, locks what they like,
excludes what they do not, and re-runs, the solver
regenerating around the constraints; the chosen set
applies as a named loadout. The dossier's cited
sources are the DIM project's own record and detailed
guides to the optimizer.

## Extraction: the behavior the source states

- **Search is inverted.** The goal is stated once as
  constraints; the system does the combinatorics; the
  user judges only between complete, valid candidates.
- **Candidates are whole sets.** Nothing is proposed
  item by item; a set stands or falls as a set, with
  its totals and its gaps on its face.
- **Constraints are the steering.** Locking and
  excluding are the loop's acts; each regeneration
  visibly answers them.
- **A trade is shown whole.** A proposal that takes
  from elsewhere shows the cost where it falls, as a
  property of the set, never as a silent side-effect.

## What does not transfer, stated before any mapping

The source runs against a live game API; the portable
form (the dossier's feasibility note) is a bounded
constraint search over the register's 1,727 lines, run
on demand in the static build — small compute, no
continuous solving, and no claim of more. The solver
proposes only from recorded on-hand standings: an item
whose count the register does not state is excluded
from proposals and listed as unverifiable, never
treated as zero and never as available. A proposal is
not a movement: applying a chosen set records
Maintenance Control's dated decision (the
cannibalisation form the persona record prices); the
items move on the surfaces that serve movement, and
this theme moves nothing.

## Mapping onto the tracker objects

| Solver behavior | Tracker object it maps onto |
|---|---|
| Goal profile | A procedure's required kit stated as constraints: must-include lines, acceptable substitutes, locked holders |
| Candidate sets | Complete kits drawable from served on-hand across both populations, ranked |
| Least-broken set | Where no complete kit exists, the set with its exact gaps named on its face |
| Lock / exclude / re-run | The Supervisor's steering acts; each regeneration answers the standing constraints |
| Whole-set trade | A proposal drawing an item from another kit stands as "Kit A complete, Kit B drops to missing-1" on its face |
| Named loadout | The chosen set recorded as a dated decision with its author |

## The five commitments

**1. Organizing interaction model.** The stated goal
is the surface. A session opens onto constraint entry
beside the ranked candidate sets the constraints
currently produce; the register itself is never
browsed in this theme — it exists only as the space
the solver searches. The model's claim: assembly is
proposed and judged, never performed by hand.

**2. Navigation behavior.** Constraint sidebar and
ranked candidate list; a candidate opens whole — its
lines, their sources, its trades, its gaps — in
place; return is to the list at the candidate left.
What is never more than one act away: the constraint
set as it stands, and the unverifiable list.

**3. Density and rhythm.** Candidates stand ranked,
each as one whole-set line with its totals; a set's
detail stands at the density its lines require.
Rhythm is iterative: state, review, lock, re-run —
short cycles against a standing goal.

**4. Feedback and state behavior.** Every candidate
carries its score as totals and gaps computed from
served standings; locking a constraint regenerates
the candidate space in the same act, and the
regeneration is the feedback. A set that cannot
complete stands as least-broken with its exact gaps
named — never smoothed into a near-complete verdict.
Items excluded as unverifiable stand listed with
their ground (count not stated), beside the
candidates, not inside them.

**5. The work loop optimized.** The Work Center
Supervisor's and Maintenance Control's kit-assembly
loop, first: state the procedure's required kit as
constraints; judge complete candidate kits drawn
from on-hand across both populations; where a
candidate cannibalises, judge the whole-set trade
and record the decision. Second, the Maintainer's:
he never runs the solver; he receives its output as
a pick list. Claimed metrics: a complete kit or a
named least-broken set in one solver run from stated
constraints; every proposal's trades standing on its
face; zero proposals containing an item whose count
stands not stated.

## What it deliberately makes worse

Manual assembly skill and serendipity: nobody builds
a kit by hand in this loop, so nobody notices the odd
substitute sitting beside the requested item. A goal
that cannot be stated as constraints ("the good
one") cannot be optimised — it is excluded rather
than approximated. The solver's world is also only
as wide as the served standings: populations and
locations the data does not state do not exist for
it, and its confidence is bounded by the register's
staleness, which it inherits rather than cures.

## Build scope for one iteration

This theme stands in the staging pool at this pass;
its first build stages in a later round: the home act
(a priced goal — one procedure's kit stated as
constraints — with its ranked candidate sets
standing) and three weighted interactions (lock and
exclude steering with regeneration in the same act;
a least-broken set with its gaps named, chosen where
no complete kit exists; a whole-set trade judged and
recorded as a dated decision), on served register
data across both populations through the ports
layer, the search bounded and run on demand. Its
finalist build scope, reached only under loop plan
section 7: the complete solver surface set on the
real register, both full populations, the pack round
trip.

## Priced checks (critic-verifiable)

1. Whole sets only: every proposal is a complete set
   or a named least-broken set; no item-by-item
   proposal stands anywhere on the build.
2. The unverifiable list: every item excluded for an
   unstated count stands listed with its ground; no
   proposal contains such an item, on either
   population.
3. Regeneration: locking or excluding re-runs the
   solver in the same act; the candidate space
   visibly answers the standing constraints.
4. The whole trade: a proposal drawing from another
   kit names the cost on that kit on its face
   ("drops to missing-1" in its own terms); no silent
   pull exists.
5. The named gaps: a least-broken set's gaps are the
   exact lines and quantities the served standings
   cannot supply, recomputed in the trace.
6. Decision, not movement: applying a set records a
   dated, authored decision and moves no stock; a
   scan finds no custody or session act on the
   build.

## Admission test, run at O12 (G12)

Axes as in section 3. The evidence: dossier entry
DS-11 (pre-test passed there against T1 to T9, three
axes against its nearest). The loop it serves first —
kit assembly proposed whole by a solver against
stated constraints — is served by no admitted theme:
T9 assembles packages by hand through spatial
selection, T10 reads one event's own bill, and
neither proposes.

- **Against the running app** (`r10-fold` at
  `40e77c9`): model differs (the stated goal and its
  generated sets, against the hold board home and
  its doors); navigation differs (constraint sidebar
  and ranked list, against movement between named
  surfaces); feedback differs (candidate sets scored
  by totals and gaps, regenerated on each lock,
  against served standings per surface); work loop
  differs (state, judge, steer, against the doors'
  loops). Four axes. Pass.
- **Against T1 Dispatch Desk:** model differs (a goal
  generating proposals, against a queue of units);
  work loop differs (judging complete sets, against
  dispatching work); feedback differs (set totals
  and gaps, against unit state). Three axes. Pass.
- **Against T2 Crib Terminal:** model differs (the
  solver, against the counter); navigation differs
  (constraints and candidates, against the
  location-order walk); work loop differs (proposing
  kits, against transacting custody). Three axes.
  Pass.
- **Against T3 Ledger** (rejected): model, navigation,
  and work loop differ (generated sets, against the
  entry stream and its drill; judging, against
  reading). Three axes. Pass.
- **Against T4 Field Card:** model differs (the goal
  and its sets, against the singular); navigation
  differs (candidate list, against card advance);
  work loop differs (assembly by proposal, against
  identify and read). Three axes. Pass.
- **Against T5 Shadow Board:** model differs (sets
  drawn from across the register, against one
  container's grid); feedback differs (set totals
  and named gaps, against presence and absence);
  work loop differs (judging proposals, against
  reading completeness). Three axes. Pass.
- **Against T6 Grammar Refusenik** (owner-gated):
  model differs (a home, the goal and its sets,
  against no home); navigation differs (candidate
  list, against formulation); work loop differs
  (assembly, against querying). Three axes. Pass.
- **Against T7 Console:** model differs (the solver's
  constraint space, against the role-scoped shell);
  feedback differs (regeneration on lock, against
  staged-set state); work loop differs (proposing,
  against operating through destinations). Three
  axes. Pass.
- **Against T8 Docket** (gated): model differs (a
  goal and its generated sets, against a docket of
  matters); work loop differs (the solver proposes,
  the docket decides — and this theme's chosen set
  is a recorded decision about kits, not a
  disposition on a requisition, which stands under
  SF2); feedback differs (set scores, against
  dispositions). Three axes. Pass.
- **Against T9 Common Picture** (the nearest; the
  adjacency is recorded): model differs (declarative
  constraint entry with solver generation — the user
  never touches an item until a complete set is
  proposed — against tap-to-radial spatial assembly
  performed by hand); navigation differs (constraint
  sidebar and ranked candidate list, against the map
  and its markers); feedback differs (candidates
  scored by totals and gaps, the space regenerating
  on each lock, against marker state and overlay
  visibility); the broad territory (assembling a
  package) is shared, and the loop differs in kind:
  proposed and judged, not performed. Three axes.
  Pass.
- **Against T10 Task Card:** model differs (a
  constraint-stated goal searched across the whole
  register, against one event's own bill read in
  procedure order); navigation differs (candidates,
  against requirement advance); work loop differs
  (the solver finds the kit the event needs, from
  stock the event does not name; T10 works the bill
  the event already has). Three axes. Pass.
- **Against T11 Audit Programme:** model, navigation,
  and work loop differ (generated sets for a goal,
  against the programme set and its exposure drill;
  assembly, against auditing). Three axes. Pass.
- **Against the same-pass admissions:** nearest is
  T15 Pin Propagation (both work a target's needs):
  model differs (T15 derives one declared target's
  own bill along stated links and annotates other
  surfaces; the solver searches the whole register
  against constraints and proposes sets the target
  did not name, including substitutes and trades);
  feedback differs (candidate scores and
  regeneration, against in-passing progress);
  work loop differs (judge whole sets, against
  collect incidentally). Three axes. Against every
  other same-pass admission the objects are disjoint
  and at least three axes differ from each. Pass.

**Verdict: admitted** to the catalog as an originated
theme, taking the next free local number, T19,
standing in the staging pool. It does not stage a
round 12 lane; its pool standing is recorded in round
12's staging record. No owner milestone attaches.

## Lineage

Originated at O12 from dossier entry DS-11, on the
Destiny Item Manager optimizer behavior the dossier
documents, in its bounded offline form. Its nearest
admitted relative is T9 (assembly by hand), recorded
as its adjacency. Not a revival.
