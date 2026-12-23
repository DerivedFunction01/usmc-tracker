# T17 Priority Matrix

Originated at the round 12 origination pass O12 (the
round 12 generator commission G12), from the standing
online-research dossier's DS-8 (Priority Matrix /
Indirect Command, RimWorld). Reference behavior: a
grid, one row per worker and one column per work
type; each cell is set on/off or, in manual mode, to a
number 1 (highest) to 4 (lowest), blank meaning never;
capability is visible in the cell being set and
incapable cells are hard-blocked; the operator issues
no further orders — each free worker continuously
scans the standing priorities and works them in
order; the system's behavior is diagnosed by watching
what is and is not being worked; the only verb is
re-prioritisation, one or two numbers changed and the
whole system re-routing. The dossier's cited sources
are the game's work-priority documentation and wiki.

## Extraction: the behavior the source states

- **Policy replaces dispatch.** Standing priorities,
  authored once and changed rarely, do the work that
  per-task assignment does elsewhere; attention goes
  to exceptions and bottlenecks.
- **Capability is in the cell.** Skill and incapability
  are rendered where the decision is made, not in a
  separate record the author must consult.
- **The record is the matrix's history.** Nobody
  records individual assignments — there are none.
  What is recorded is the matrix version: who changed
  which cell, when. That record is the hand-off
  artefact between shifts.
- **The exception read is the matrix in reverse.**
  Columns where high-priority work stands unstaffed,
  or where the capable person is numbered elsewhere,
  are what needs a decision.

## What does not transfer, stated before any mapping

No simulation stands in the tracker: the matrix's
workers are people, and the build's claim is the
authored policy and its exception read, computed from
served queue and session state — never a rendered
pretence that work is being performed by the surface.
Priorities are data with an author and a date (the
Maintenance Control persona's standing design
pressure), and the matrix is that data's surface: its
cells are authored records, not preferences. The work
types are the tracker's own act families (issue
support, counts, shortage chase, AWP follow-up,
cannibalisation processing); rows are the served work
centres and sections. No assignment act stands
anywhere in this theme, and none is bolted on: an
urgent one-off is another theme's act (T1's dispatch),
named as such on this record.

## Mapping onto the tracker objects

| Matrix behavior | Tracker object it maps onto |
|---|---|
| Rows | The served work centres and sections |
| Columns | The tracker's work types (issue support, counts, shortage chase, AWP follow-up, cannibalisation processing) |
| Cell values 1 to 4, blank | The standing priority of that centre for that work type; blank is never, stated as never |
| Capability in the cell | The centre's served standing for that work type (its open work, its scopes) rendered in the cell |
| Incapable cells blocked | A centre that cannot hold a work type (no scope serves it) cannot be numbered for it |
| Matrix version record | Each cell change standing with author and date; the version is the shift hand-off artefact |
| Exception read | Columns whose high-priority served work stands unnumbered or numbered only where capability is absent |

## The five commitments

**1. Organizing interaction model.** The matrix is
the surface: one dense two-dimensional grid, centres
by work types, every cell carrying its standing
number and its capability standing. A session opens
onto the matrix whole. There is no queue object in
this theme at all — the model's claim is that the
queue is what the matrix produces in other people's
work, not a thing this surface holds.

**2. Navigation behavior.** None beyond the grid: the
whole policy stands on one screen, every cell
reachable in one act, an exception cell opening its
served work standing in place. Return is to the cell
left. What is never more than one act away: the
exception read, and any cell's change history.

**3. Density and rhythm.** The full matrix — every
centre against every work type — on one screen at
desktop working size; density is the commitment.
Rhythm is slow and deliberate: rare single-cell
changes, long observation between them.

**4. Feedback and state behavior.** Feedback is the
exception read: columns where priority-1 or -2 work
stands served and open but no capable centre is
numbered for it stand marked on the matrix itself,
computed from served work state. A cell change
re-states the exception read in the same act. A work
type no centre can hold stands as unstaffable on its
column head, never as a blank the reader must
interpret. The matrix never claims work was done: it
states policy and exceptions, and the work's own
surfaces state the work.

**5. The work loop optimized.** Maintenance Control's
priority-authorship loop, first: set the standing
priorities as dated, authored data; read the
exceptions the policy produces; change one or two
numbers; hand the version over at shift change.
Second, the Section Chief's exception read: the
columns where high-priority work is unstaffed are
what needs his decision. Claimed metrics: the whole
standing policy read in 0 acts from a cold open (it
is the home); a policy change taken in at most 2
acts with author and date standing on the cell; the
exception set recomputed in the same act as any
change.

## What it deliberately makes worse

Direct assignment, absolutely: this surface cannot
order a specific person to a specific item now — if
the matrix does not produce it, the author changes
the matrix and accepts the side-effects everywhere
else, or goes to T1's desk and dispatches, which is
a different theme's act. Urgent one-offs are the
known casualty. The matrix also taxes small units:
a work centre with three people and one work type
pays a grid priced for a programme. And the policy
is only as good as its author: a stale matrix stands
looking exactly like a current one, which is why its
changes carry authors and dates on their faces.

## Build scope for one iteration

Round 12 stages this theme's first build as a
lightweight variant under the amended lane form: the
home act (the matrix whole, centres by work types,
capability standing in the cells, incapable cells
blocked) and three weighted interactions (a cell
change with author and date standing, the exception
read re-stating in the same act; the exception read
itself, a column's unstaffed high-priority work
opened to its served standing; the version record —
the matrix's change history read as the hand-off
artefact), on served register, queue, and session
state through the ports layer, with the matrix's own
cells standing as authored records in the surface's
record form. Captures and traces on both
populations. The lane builds its own chrome off the
ports layer. Its finalist build scope, reached only
under loop plan section 7: the complete matrix
surface set on the real register, both full
populations, the pack round trip.

## Priced checks (critic-verifiable)

1. The whole policy on one screen: every served
   centre against every work type, each cell carrying
   its number or its never standing and its
   capability standing, at desktop working size.
2. No dispatch: no act anywhere on the build assigns
   a person or a centre to a specific item; a
   document-wide scan finds no assignment control.
3. The authored change: a cell change stands with
   author and date on the cell and in the version
   record; the exception read re-states in the same
   act.
4. The blocked cell: a centre the served scopes
   cannot support for a work type cannot be numbered
   for it; the attempt states the ground.
5. The exception read: every column whose served
   high-priority work stands open with no capable
   numbered centre stands marked, recomputed from
   the served state, not authored.
6. The hand-off: the version record reads as the
   shift artefact — changes in order, each with
   author, date, cell, and old and new values.

## Admission test, run at O12 (G12)

Axes as in section 3. The evidence: dossier entry
DS-8 (pre-test passed there against T1 to T9, four
axes). The loop it serves first — Maintenance
Control's authorship of the standing priorities the
work sorts by — is served by no admitted theme: T1
dispatches within priorities it does not author, and
the persona record states the pressure directly
(priorities are data with an author and a date).

- **Against the running app** (`r10-fold` at
  `40e77c9`): model differs (standing policy as the
  surface, against the hold board home and its
  doors); navigation differs (one grid, against
  movement between named surfaces); feedback differs
  (exceptions computed from the policy against served
  work, against served standings per surface); work
  loop differs (author policy, observe, adjust,
  against the doors' loops). Four axes. Pass.
- **Against T1 Dispatch Desk** (the nearest; the
  adjacency is recorded in full): model differs (T1's
  surface is the queue of units awaiting dispatch,
  and its committing act is the assignment; this
  theme has no queue and no assignment — its only
  act is re-prioritisation); navigation differs (one
  dense matrix, against queue list and workbench);
  feedback differs (unstaffed-column exceptions and
  emergent standing, against the four-state per-unit
  status); work loop differs (set policy, observe,
  adjust one cell, against receive, queue, work,
  clear). Four axes. Pass.
- **Against T2 Crib Terminal:** model differs (the
  policy grid, against the counter); navigation
  differs (one grid, against the location-order
  walk); work loop differs (authoring policy, against
  custody transactions). Three axes. Pass.
- **Against T3 Ledger** (rejected): model differs
  (the matrix, against the entry stream); navigation
  differs (one grid, against chronological drill);
  work loop differs (governing work, against reading
  its lineage). Three axes. Pass.
- **Against T4 Field Card:** model differs (the
  matrix, against the singular); navigation differs
  (grid, against card advance); work loop differs
  (policy authorship, against identify and read).
  Three axes. Pass.
- **Against T5 Shadow Board:** model differs (centres
  by work types, against one container's slots);
  feedback differs (exceptions over policy, against
  presence and absence); work loop differs
  (governing, against completeness reading). Three
  axes. Pass.
- **Against T6 Grammar Refusenik** (owner-gated):
  model differs (a home, the matrix, against no home
  and a query surface); navigation differs (grid,
  against formulation); work loop differs (authoring,
  against querying). Three axes. Pass.
- **Against T7 Console:** model differs (one shared
  grid all roles read identically, against a
  role-scoped shell whose model differs per persona);
  navigation differs (the grid is the whole space,
  against grouped destinations); feedback differs
  (exceptions, against badges and staged-set state);
  work loop differs (policy, against operation
  through destinations). Four axes. Pass.
- **Against T8 Docket** (gated): model differs (a
  standing policy, against a docket of matters);
  work loop differs (the matrix's matters never sit
  for decision; the docket exists to decide);
  feedback differs (exceptions, against
  dispositions). Three axes. Pass.
- **Against T9 Common Picture:** model, navigation,
  and work loop differ (the grid, against the spatial
  picture and radials). Three axes. Pass.
- **Against T10 Task Card:** model differs (the
  policy over all work, against one event and its
  bill); navigation differs (grid, against
  procedure-order advance); work loop differs
  (governing events' priority, against working an
  event). Three axes. Pass.
- **Against T11 Audit Programme:** model differs (an
  authored policy surface with entry acts, against
  the read-only programme set); feedback differs
  (exceptions over the policy, against provenance
  standings); work loop differs (authoring, against
  auditing). Three axes. Pass.
- **Against the same-pass admissions:** nearest is
  T18 Setpoint (both declarative policy): model
  differs (the matrix's objects are centres and work
  types — who does what work; setpoints' objects are
  items and locations — how much stock sits where);
  navigation differs (one two-dimensional grid,
  against a location-organised deviation list);
  feedback differs (unstaffed-work exceptions,
  against level deviations); work loop differs
  (re-prioritise people, against retune levels).
  Four axes. Against every other same-pass admission
  the objects are disjoint and at least three axes
  differ from each. Pass.

**Verdict: admitted** to the catalog as an originated
theme, taking the next free local number, T17,
standing in the staging pool. It stages at round 12
as lane L12.5. No owner milestone attaches.

## Lineage

Originated at O12 from dossier entry DS-8, on the
RimWorld work-priority behavior the dossier
documents. Its nearest admitted relative is T1 (the
queue this policy governs), recorded as its
adjacency, not its ancestor. Not a revival.
