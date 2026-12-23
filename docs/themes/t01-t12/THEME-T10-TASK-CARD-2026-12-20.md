# T10 Task Card

Originated at the round 11 generator commission G11
(its origination pass O11, brought forward), on the
false-negative evidence named in the admission section
below. Reference behavior: aviation MRO task cards —
the maintenance event worked as a card of requirements
in procedure order, staged against the card before
work, and reconciled against the card at close. The
behavior is extracted from documents standing in the
local record, named in the extraction; no vendor page
stands anywhere in this record.

## Extraction: the behavior the local record states

- **The event is a named object with a bill.** The
  design plan's entity model (section 5, Maintenance
  Event) states the object the schema carries:
  `maintenance_events` (an end item, a procedure
  reference, a state) and `maintenance_requirements`
  (event, item, quantity required, quantity staged,
  quantity consumed). The three quantities are the
  object's own facts: what the procedure requires, what
  staging has placed against it, and what the work
  consumed. No admitted theme's surface is organized
  around this object; the schema has carried it since
  the model was locked, unserved by any surface.
- **The Maintainer works both ends of one event**
  (personas record, section 1): the pre-maintenance
  staging check (is everything this card needs on hand,
  and where) and the post-maintenance reconciliation
  (what was actually consumed, what was found, what
  life was used). The M31 182-day is the worked example
  in the plan's entity model. The persona's loop is
  stated as one loop over one event; the admitted set
  serves its legs separately (T5 the staging check per
  container, T2 the counter acts, T1 the blocked work as
  queue units) and the event itself nowhere.
- **A blocked item's consequence is the event it
  blocks.** The register's own shortfall rows state it:
  the three shipped-zero lines (SHF-001 to SHF-003,
  items ITM-00002, ITM-00003, ITM-00004, M31 MCEAGS)
  carry the note that these lines block the M31
  maintenance events that need them (plan section 5,
  Maintenance Event). The Work Center Supervisor's
  design pressure (personas record, section 3) states
  the same fact as a requirement on the surface: the
  blocked list must name the procedure each missing
  item blocks (the Requirement Link), not just the
  item.
- **The card form itself.** The programme holds the
  worked card: the M31 182-day maintenance card (the
  unit's own card, researched in the M31 deck record),
  whose steps stand in procedure order with the items
  each step needs; and the BAK-12 technical order's
  procedure structure stands in the local record in the
  same manual class. NAMP Chapter 5's maintenance
  control discipline (personas record, section 5)
  states the event's place in the work: priorities are
  data with an author and a date, and the event is
  what the shortfall list is sorted against.

## What does not transfer, stated before any mapping

The event's disposition is not a served act. Whether a
blocked event proceeds, waits, or is accepted short is
a decision, and the act layer serves no decision act
(SF2): this theme reads and evidences the event's
standing and works its requirements through the served
acts only (count sessions, receipts); it offers no
proceed / accept / waive act, and a lane that built one
would convict under S8. A requirement whose item stands
in no kit and holds no location has no session form
(SF5): the card states that standing on the
requirement's face, as the floor-correct form the
standing findings price. No maintenance event row
stands served in either starter population
(`maintenance_events` serves zero rows in the EAF
store, as the SF2 populations serve zero requisitions);
the lane's data leg is therefore a fixture extract in
the schema's own event and requirement shapes over
real register items, in the standing form the lanes'
fixture count sessions (the CS-FIX sets) established:
composition stated on the lane record, quantities the
register does not state standing as not stated, never
filled.

## Mapping onto the tracker objects

| Task-card behavior | Tracker object it maps onto |
|---|---|
| The card (one maintenance event) | A `maintenance_events` row: end item, procedure reference, state; the M31 182-day event is the priced instance |
| The card's bill, in procedure order | The event's `maintenance_requirements` rows, ordered as the procedure orders them, each naming its register item |
| Requirement standing | Required vs staged vs counted/consumed, per requirement, from the served session acts and the requirement's own quantities; a requirement short at staging names its blocking item and that item's shortfall standing whole |
| Staging against the card | The served count-session acts scoped to the event's kits and places, worked requirement by requirement in procedure order |
| Reconciliation at close | The event's close form: consumed and found standings per requirement against required, divergences standing as two readings, never averaged or reconciled away |
| The Requirement Link | From a named item, the events whose bills name it: the register's own rows state the link for the three shipped-zero items; the card serves it in both directions (event to its blockers, item to its events) |

## The five commitments

**1. Organizing interaction model.** The maintenance
event is the surface. One event stands whole: its
procedure reference, its state, and its bill of
requirements in procedure order, each requirement
carrying its item's standing and its own three
quantities (required, staged, consumed) as served. A
session opens onto the event set standing as events —
each event named by its end item and procedure, with
its blocked count standing on its face — and choosing
an event opens the event, not a list of its items
dissolved into a queue.

**2. Navigation behavior.** Procedure-order advance.
The operator moves requirement to requirement in the
procedure's order; selecting a requirement opens its
item's standing in place (its register standing, its
shortfall evidence whole where one stands, its place
or plate standing as served); return is to the event
at the requirement left, marked. The event set is
reached as events, and the Requirement Link is a
standing navigation act in both directions: from an
event to any requirement's item, and from a named item
to the events whose bills name it. What is never more
than one act away: the event's next unstaged
requirement, and the event's close form.

**3. Density and rhythm.** One event whole on one
screen at desktop working size: the priced instance's
bill standing entire, every requirement with its
standing, no paging inside an event. The event set
stands as a short list (events are few by
construction; the extract's coverage states its
count). Rhythm is the procedure's: staged in order,
worked in order, reconciled at the close; no queue
re-forms the work and no board re-sorts it.

**4. Feedback and state behavior.** A requirement's
state is derived per requirement from its own served
facts: required against staged (staged whole, staged
in part, not staged, blocked — naming the blocking
shortfall whole), and at the close, consumed and found
against required. A staging act taken at a requirement
re-states that requirement and the event's standing in
the same act. A quantity the register does not state
renders as not stated on the requirement's face, never
as zero and never as staged. The event's state is the
conjunction of its requirements' standings, stated as
counts of requirements by standing, never as a
percentage or a single rolled-up verdict the
requirements do not carry.

**5. The work loop optimized.** The Maintainer's event
loop, first: arrive at the event, read its bill in
procedure order, stage each requirement (find the
item, count it against the requirement through the
served session acts), work the event, and reconcile at
the close (consumed and found against required, the
divergences standing). Second, the Work Center
Supervisor's blocked-procedure read: which events
stand blocked, and by which items. Claimed metrics:
a named event's blocked requirements, each naming its
blocking item and that item's shortfall standing
whole, read in at most 2 acts from a cold open; the
Requirement Link from a named item to its events in
at most 2 acts; one event staged end to end in
procedure order without leaving the event surface.

## What it deliberately makes worse

Cross-event triage and the register-wide read. The
event sees only its own bill: Maintenance Control's
priority board across events is a detour to T1's
queue, and a persona asking what to work next across
the whole register pays for a surface priced for one
event's depth. Second, work not tied to an event:
counts, receipts, and custody acts with no event over
them are detours to the surfaces that serve them
first (T2's counter, T5's board). Third, the spatial
and plate work stands subordinate: a plate is a
requirement's attachment here, reached through the
requirement, which prices T4's and T9's ground as a
detour from this surface. The theme claims no decision
act and no per-item session scope: SF2 and SF5 stand
on its face, as recorded above.

## Build scope for one iteration

Round 11 stages this theme's first build as a
lightweight variant under the amended lane form: the
home act (one event standing whole, the M31 182-day
fixture event) and three weighted interactions
(requirement advance with staging through the served
session acts in procedure order; the reconciliation
close form; the Requirement Link read in both
directions), on a served fixture extract in the
schema's event and requirement shapes over real
register items, captures and traces on both
populations where the interaction is
population-sensitive (the MT population's event
standing stated as the extract serves it, or its
absence stated, never manufactured). The lane builds
its own chrome off the ports layer. Its finalist build
scope, reached only under loop plan section 7: the
complete event surface set on the real register, both
full populations, the pack round trip.

## Priced checks (critic-verifiable)

1. Blocked-event read: from a cold open, the priced
   event opens in at most 2 acts with every
   requirement standing; each blocked requirement
   names its blocking item and that item's shortfall
   standing whole (the three shipped-zero items stand
   as blocked requirements on the priced instance, on
   the register's own statement).
2. Staging leg: requirements staged in procedure order
   through the served session acts; each staging act
   re-states its requirement and the event's standing
   in the same act; a requirement whose item is
   unscoped states its SF5 standing and offers no
   session act.
3. Reconciliation leg: at the event's close form,
   consumed and found standings stand per requirement
   against required; a divergent requirement stands as
   two readings, never averaged; the close posts the
   event's standing as counts of requirements by
   standing.
4. Requirement Link: from a named item (one of the
   three shipped-zero items), the events it blocks are
   named on its standing in at most 2 acts; from the
   event, any requirement's item is one act away.
5. Decision honesty: no decision act (proceed, accept,
   waive, order, transfer) is offered anywhere on the
   build; a document-wide control scan finds none; the
   blocked requirement's disposition stands as read
   and evidenced only, scored against SF2.
6. Density: the priced event's whole bill stands on
   one screen at desktop working size, every
   requirement with its standing, the extract's
   coverage stated on the lane record.

## Admission test, run at G11 (O11)

Axes: organizing interaction model, navigation
behavior, feedback and state behavior, the work loop
optimized. Admission requires difference on at least
two axes against the running app and every admitted
theme, five commitments stated, a named sacrifice, and
priced checks. The commitments, sacrifice, and checks
stand above. The false-negative evidence this theme
originates from (loop plan section 6): the exploration
baseline's act (a), find why a named maintenance event
is blocked, to the blocking items — scored impossible
in four of the five baseline directions and served by
the admitted set only in dissolved form (T1's blocked
work as queue units, the event nowhere standing as an
object); the Maintainer's event loop (personas record
section 1), served first by no admitted theme; and the
Requirement Link (personas record section 3), named by
no admitted theme's home surface. The schema has
carried the event object since the model locked; no
round's lane has built on it.

- **Against the running app** (the r10-fold build,
  branch `r10-fold` at `40e77c9`): model differs (the
  maintenance event as the surface, against the hold
  board home and its doors); navigation differs
  (procedure-order advance within one event, against
  movement between named surfaces); feedback differs
  (requirement state derived from the event's three
  quantities per requirement, against surfaces
  re-serving their own state forms); work loop differs
  (the event worked end to end, stage to reconcile,
  against the doors' separate loops). Four axes. Pass.
- **Against T1 Dispatch Desk** (the nearest on the
  blocked-work axis; the adjacency is recorded): model
  differs (the event and its bill, against the work
  queue as the surface — T1 dissolves the event into
  dispatchable units; this theme's unit of work is the
  requirement inside its event, and the event's
  standing is the surface's fact); navigation differs
  (procedure-order advance within the event, against
  queue-advance across units to a workbench); feedback
  differs (requirement standings and their conjunction
  as the event's state, against the four-state unit
  state derived from a unit's own latest line); work
  loop differs (stage and reconcile one event, against
  the decision loop across the queue). Four axes. Pass.
- **Against T2 Crib Terminal:** model differs (the
  event, against the counter and the place); navigation
  differs (procedure order, against the location-order
  walk); work loop differs (the Maintainer's event
  loop, against the Custodian's transaction loop, in
  which the session is the surface; here a session is
  an act a requirement prices). Three axes. Pass.
- **Against T3 Ledger** (rejected; its record stands):
  model differs (the event, against the entry stream);
  navigation differs (procedure order, against
  chronological drill); work loop differs (working an
  event, against audit reading). Three axes. Pass.
- **Against T4 Field Card:** model differs (one event
  whole with its bill, against the singular as home);
  navigation differs (requirement advance inside one
  event, against card-advance across subjects); density
  is opposed (the bill entire on one screen, against
  one subject whole). Three axes. Pass.
- **Against T5 Shadow Board** (the nearest on the
  staging axis; the adjacency is recorded): model
  differs in its object (the event and its
  requirements, against one container's slot grid);
  navigation differs (procedure order across
  requirements drawn from many containers, against
  container-to-container movement with the slot panel
  in place); feedback differs (requirement standings
  from the event's three quantities, against
  hole-filling as the confirming act on one grid);
  work loop differs (the event's staging is priced
  against the card's bill and reconciled at the
  event's close, against completeness read per
  container). T5's staging check is one leg of this
  theme's loop, priced per container; this theme
  prices the event the check serves. Four axes. Pass.
- **Against T6 Grammar Refusenik** (staging pool,
  owner-gated): model differs (a home, the event,
  against no home and a query surface); navigation
  differs (procedure order, against formulation). This
  theme does not argue against the locked grammar: the
  event is an aggregate form and the requirement opens
  its singular, so the aggregate/singular movement
  stands; no owner milestone-2 pricing attaches. Pass.
- **Against T7 Console:** model differs (the event,
  against the role-scoped shell and its destination
  model); navigation differs (procedure-order advance,
  against grouped destination movement); work loop
  differs (the event loop, against operation through
  destinations). Three axes. Pass.
- **Against T8 Docket** (staging pool, gated; the
  nearest on the ordered-sequence axis, recorded):
  model differs (the maintenance event and its bill,
  against the docket of undecided matters); navigation
  differs in what the order is (the procedure's order
  over requirements inside one event, against the
  docket's call order over matters awaiting a
  disposition); feedback differs (requirement standings
  re-stating as staging lands, against a matter's
  disposition recorded as an act — an act this theme
  does not offer, under SF2); work loop differs (the
  Maintainer's event work, against the decision
  sitting). Three axes. Pass.
- **Against T9 Common Picture:** model differs (the
  event, against the spatial picture); navigation
  differs (procedure order, against spatial movement
  and radials); work loop differs (working an event,
  against orientation and locate). Three axes. Pass.

The remaining G-prefixed candidates are unadmitted and
are not run against, per the catalog's standing rule.

**Verdict: admitted** to the catalog as an originated
theme, taking the next free local number, T10, and
standing in the staging pool. It stages at round 11
under the amended lane form as lane L11.1, in the same
act that records this admission (round 11's staging
record). No owner milestone attaches: the theme
contradicts no locked grammar and its home act is its
own surface, not a claim on the running app's home
act; whether its keeps fold into the running app is
the fold's ordinary act.

## Lineage

Originated at O11 (the round 11 generator commission
G11's origination pass, brought forward from the
cadence slot), from the false-negative evidence named
in the admission section: the baseline's act (a) cell,
the Maintainer's unserved-first event loop, and the
Requirement Link. Not seeded from the local seed set,
not revived (no prior theme carried this model; T5's
staging check is its nearest admitted relative and
stands as its adjacency, not its ancestor), and not
drawn from the G-pool. Its data leg's fixture form
stands on the lanes' fixture-session precedent; the
programme act that would serve event rows in the
starter populations stands beside SF2 and SF5 as a
programme item the round 12 staging inputs carry, not
as this theme's gate: the theme builds at variant
weight on the fixture form, as the counter's fixture
sessions did before it.
