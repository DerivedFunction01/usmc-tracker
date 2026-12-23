# Theme Catalog

The generator's catalog record (master plan Phase 1, gap
G5, requirement R14). Every theme and candidate stands here
with its admission verdict. No lane builds from this catalog
until its theme is admitted (R14). Theme records live in
this directory, one file per admitted theme.

## Admitted themes

| ID | Theme | State | Record |
|---|---|---|---|
| T1 | Dispatch Desk | admitted, amended at round 1 verdicts; round 2 lane L2.2 | `T1-dispatch-desk.md` |
| T2 | Crib Terminal | admitted, amended at round 1 verdicts; round 2 deferred (first in round 3 queue) | `T2-crib-terminal.md` |
| T3 | Ledger | admitted, amended at round 1 verdicts; round 2 lane L2.3 | `T3-ledger.md` |
| T4 | Field Card | admitted, round 2 lane L2.1 | `T4-field-card.md` |
| T5 | Shadow Board | admitted, amended at round 1 verdicts; round 2 lane L2.4 | `T5-shadow-board.md` |
| T6 | Grammar Refusenik | admitted, staging pool; priced for the owner before it fires (D5) | `T6-grammar-refusenik.md` |
| T7 | Console | admitted, staging pool | `T7-console.md` |
| T8 | Docket | admitted at O3 (originated, SF2); staging pool, gated on the SF2 build gate in its record | `T8-docket.md` |
| T9 | Common Picture | admitted at G4 (G-ATAK extraction); staging pool, stages at round 5 | `T9-common-picture.md` |
| T10 | Task Card | originated and admitted at O11 (G11); stages at round 11 as L11.1 | `T10-task-card.md` |
| T11 | Audit Programme | originated and admitted at O11 (G11); stages at round 11 as L11.2 | `T11-audit-programme.md` |
| T12 | Count Tribunal | originated and admitted at O12 (G12), from dossier DS-1 and register IO-02; stages at round 12 as L12.1 | `T12-count-tribunal.md` |
| T13 | Scan-to-Run | originated and admitted at O12 (G12), from dossier DS-2; stages at round 12 as L12.6 | `T13-scan-to-run.md` |
| T14 | Action Fork | originated and admitted at O12 (G12), from dossier DS-3; staging pool | `T14-action-fork.md` |
| T15 | Pin Propagation | originated and admitted at O12 (G12), from dossier DS-6; stages at round 12 as L12.4 | `T15-pin-propagation.md` |
| T16 | Discrepancy Desk | originated and admitted at O12 (G12), from dossier DS-7; staging pool | `T16-discrepancy-desk.md` |
| T17 | Priority Matrix | originated and admitted at O12 (G12), from dossier DS-8; stages at round 12 as L12.5 | `T17-priority-matrix.md` |
| T18 | Setpoint | originated and admitted at O12 (G12), from dossier DS-9; staging pool | `T18-setpoint.md` |
| T19 | Loadout Solver | originated and admitted at O12 (G12), from dossier DS-11; staging pool | `T19-loadout-solver.md` |
| T20 | Bench | originated and admitted at O12 (G12), from dossier DS-12; stages at round 12 as L12.3 | `T20-bench.md` |
| T21 | Sensed Clearance | originated and admitted at O12 (G12), from dossier DS-13, with its boundary condition standing as a priced constraint in its record; staging pool | `T21-sensed-clearance.md` |
| T22 | Guardrails | originated and admitted at O12 (G12), from dossier DS-14; staging pool | `T22-guardrails.md` |
| T23 | Blocked Closeout | originated and admitted at O12 (G12), from dossier DS-17; staging pool | `T23-blocked-closeout.md` |
| T24 | Logic Form | originated and admitted at O12 (G12), from dossier DS-18; staging pool | `T24-logic-form.md` |
| T25 | Transcription Intake | originated and admitted at O12 (G12), from register IO-01; stages at round 12 as L12.2 | `T25-transcription-intake.md` |
| T26 | Point-of-Use Match | originated and admitted at O13 (G13), from dossier DS-19; stages at round 13 as L13.3 | `T26-point-of-use-match.md` |
| T27 | Retention Clock | originated and admitted at O13 (G13), from dossier DS-20; stages at round 13 as L13.5 | `T27-retention-clock.md` |

Each admitted record carries the full theme-record fields
of the loop plan section 3, with the behavioral-manifest
fields (home projection, nav chrome, Identify trigger,
Sessions advance model, master plan section 1.1 Gate 3)
named inside its five commitments.

## Folded catalog addition: T7 Console

`../catalog-additions.md` is folded into this record on its
own terms, and its substance carries over whole: T7 Console
was added outside a round staging by owner decision
(2026-12-19), reference product the Steam Power v2 employee
shell, behavior extracted in `../steam-emp-shell-patterns.md`
(patterns P1 to P14), admission test run at filing with
verdict admitted (three axes against the running app, three
against the nearest theme, T1). T7 stands in the staging
pool with T4 and T6. Round 1's lane set is unchanged by the
addition. No existing theme was renumbered, and the
G-prefixed candidate set below is untouched by it.

## Originated addition: T8 Docket

Added at the round 3 origination pass O3 (cadence, R16;
C3 found neither convergence signal tripped, so the pass
fired on cadence). Originated from the set's worst
service, first cell: SF2's decide cells, per the round 3
verdicts' ordered false-negative list. Admission test run
in its record with verdict admitted (four axes against
the nearest theme, T1). T8 stands in the staging pool
behind T3, **gated for staging** on the SF2 build gate
stated in its record (the decision and requisition acts
serving in the act layer, and a requisition-bearing
population served); it takes no round 4 lane slot unless
the gate clears before round 4 staging closes. The pass
also recorded one refusal (Pipeline Board, subsumed by
T8's drill, revivable) and the precedence readings for
the SF5 cells, the accumulated detours, and the unserved
persona loops, all in `../origination-ledger.md`; the
round 4 staging inputs stand at
`../rounds/round-4-origination-staging.md`. No existing
theme was renumbered, and the G-prefixed candidate set
below is untouched by the addition.

## Admitted at G4: T9 Common Picture

Added at the round 4 generator commission G4: the
extraction the G-ATAK row below stood eligible for.
Behavior extracted from the ATAK 5.3 user manual
(Version 5.3, 18 November 2024, Unclassified), the
catalog's one G-pool documented behavior source:
the moving map as home, the Self-Marker and live
markers carrying their state, tap-to-radial menus, the
Overlay Manager's categories and tri-state visibility
with a viewport-following listing, off-screen
indicators, and data packages assembled by spatial
selection (Lasso, Map Select, Overlays). The extraction
states what does not transfer before it maps anything:
the tracker serves no coordinates, so ATAK's geospatial
acts (GPS, range and bearing, terrain routes,
geofencing) claim no tracker analog and stand excluded,
and the candidate maps only onto served spatial forms
(place contents, plates, kit slots). Admission test run
in its record with verdict admitted (four axes against
the running app; three against each nearest theme, T5
Shadow Board and T2 Crib Terminal, with both adjacencies
recorded in the record). T9 stands in the staging pool
and stages at round 5 under the amended lane form; no
lane builds from it in round 4. Its home act stands as
an owner milestone at fold (loop plan section 7,
milestone 1), on the T4 deck-as-home standing. No
existing theme was renumbered.

## Originated at O11 (G11, round 11): T10 Task Card, T11 Audit Programme

Added at the round 11 origination pass O11, brought
forward from the cadence slot by the round 11 generator
commission G11 (C10 exhausted the set's last two
continuing lines, T1 and T5, leaving no admitted theme
line continuing into round 11; loop plan section 6).
Both themes were originated from the programme's own
false-negative evidence and unbuilt ground, with their
reference behavior extracted from documents standing in
the local record, and the admission test run in each
record against the running app and every admitted theme.

- **T10 Task Card** (`T10-task-card.md`). Model: the
  maintenance event as the surface — its bill of
  requirements in procedure order, staged against the
  card and reconciled at its close. Originated from the
  exploration baseline's act (a) cell (find why a named
  maintenance event is blocked), the Maintainer's event
  loop served first by no admitted theme, and the
  Requirement Link the register's own shortfall rows
  state. Admission: four axes against the running app,
  T1, and T5; three or more against every other admitted
  theme; the T1 and T5 adjacencies recorded in the
  record. Its data leg at variant weight is a fixture
  extract in the schema's event shapes over real
  register items (no event row stands served in either
  population), on the lanes' fixture-session precedent,
  not as a gate.
- **T11 Audit Programme** (`T11-audit-programme.md`).
  Model: the audit programme as the surface — its
  exposure read from its records' served provenance
  fields, findings drilled to their records, the audit
  read-only in fact. Originated from section 6 source 2:
  the QA / Programme Auditor's loop, served first by no
  live admitted theme since T3's rejection at C4. Not a
  revival of T3: admission run against T3's record in
  full, four axes, the adjacency recorded with the
  standing S10 rule named against the pair.

The same pass recorded: item 5's two candidates refused
at admission for the third consecutive pass (cold-rebuild
on O6's grounds re-verified; External Custody at the
threshold) and the custody-outbound form refused as
subsumed, its revival condition unmet; a planning-horizon
candidate (source 3, the maintenance-calendar and
planning family) refused at admission on its data ground
(no served schedule rows stand; need_date unpopulated on
all 50 shortfall rows; calibration_absences serving no
rows), revivable when a schedule-bearing extract stands;
SF2 and SF5 passed over as programme items (T8 stands
from the SF2 cell, gated; SF5's buildable forms stand
folded); and the owner direction of 2026-12-20 08:38 EST
recorded as a standing widening of the source pool
(online UX research as an origination source), with the
parallel research commission's seed-source dossier
standing as round 12's first input, not landed at this
pass's close. The pass's full record stands at
`../rounds/round-11-origination.md` and in
`../origination-ledger.md`. No existing theme was
renumbered, and the G-prefixed candidate set below is
untouched by these additions.

## Originated at O12 (G12, round 12): T12 to T25, from the dossier and the I/O register

Added at the round 12 origination pass O12, the
cadence pass fired by the round 12 generator
commission G12, working the seed-source dossier
(`../ux-research-dossier-1.md`, landed after round 11
staging closed; round 12's first input under the G12
brief) as one extraction-and-admission run in G4's
form per documented family, and the I/O behavior gap
register (`../io-behavior-gaps.md`) as the second
input. The dossier's pre-tests ran against T1 to T9;
every admission below was re-run in the standing form
against the running app (`r10-fold` at `40e77c9`) and
every admitted theme T1 to T11, T3's record included,
and against the pass's own near admissions. Fourteen
themes admitted:

- **T12 Count Tribunal** (`T12-count-tribunal.md`),
  from dossier DS-1 and register IO-02, the same loop
  in two sources, originated once with both named:
  blind count entry against a frozen snapshot, the
  explicit zero act, a different-counter blind
  recount, tolerance-ranked adjudication before
  posting. Stages at round 12 as L12.1.
- **T13 Scan-to-Run** (`T13-scan-to-run.md`), from
  DS-2: the item's own code opens its work, the
  unpaired-code fork, a gated procedure, status
  derived from acts. Stages at round 12 as L12.6.
- **T14 Action Fork** (`T14-action-fork.md`), from
  DS-3: a scored inspection whose flagged items fork
  deliberate actions with their own lifecycles, the
  observation standing uncorrected. Tested against
  T11 and T3 in full; not a revival of either.
  Staging pool.
- **T15 Pin Propagation** (`T15-pin-propagation.md`),
  from DS-6: a declared target derives its gap along
  the register's stated links, pins propagate,
  completion announced only on real completeness.
  Stages at round 12 as L12.4.
- **T16 Discrepancy Desk** (`T16-discrepancy-desk.md`),
  from DS-7: two evidences adjudicated side by side
  before a boundary transaction commits, citations
  post-hoc. Staging pool.
- **T17 Priority Matrix** (`T17-priority-matrix.md`),
  from DS-8: standing policy as the only verb,
  capability in the cell, no assignment act, the
  exception read as the matrix in reverse. Stages at
  round 12 as L12.5.
- **T18 Setpoint** (`T18-setpoint.md`), from DS-9:
  declared par levels, deviation computed on open,
  unholdable deviations diagnosed; fulfilment
  excluded as a false claim. Staging pool.
- **T19 Loadout Solver** (`T19-loadout-solver.md`),
  from DS-11: goals as constraints, whole candidate
  kits proposed and judged, unverifiable items
  excluded and listed. Staging pool.
- **T20 Bench** (`T20-bench.md`), from DS-12: the
  third availability state, unavailable-but-present
  with recovery basis and dwell, every availability
  read adjusted by it; its recovery-basis leg a
  fixture extract in the schema's absence shapes, on
  T10's precedent. Stages at round 12 as L12.3.
- **T21 Sensed Clearance** (`T21-sensed-clearance.md`),
  from DS-13: a condition raises its procedure,
  completion sensed or asserted in permanently
  distinct states, deferral carried by the system.
  Admitted with the dossier's boundary condition
  standing as a priced constraint in its record (a
  manual-ticking build is a T2/T4 reskin, convicted
  under S10 on this record). Staging pool.
- **T22 Guardrails** (`T22-guardrails.md`), from
  DS-14: consequential quantities programmed from the
  register-as-library, the derived value standing,
  tiered soft/hard limits, commit only from review.
  Staging pool.
- **T23 Blocked Closeout** (`T23-blocked-closeout.md`),
  from DS-17: closeout as a distinct act, refusal as
  an enumerated blocker list, incomplete closure
  converting to a follow-on, parent standing
  computed. Staging pool.
- **T24 Logic Form** (`T24-logic-form.md`), from
  DS-18: the answer-generated enumeration — relevance,
  calculation, constraint, whole-record submission
  validation. Staging pool.
- **T25 Transcription Intake** (`T25-transcription-intake.md`),
  from register IO-01: machine readings landing as
  proposals with confidence and artifact region, a
  risk-ordered confirmation queue, verbatim
  validation, full-chain provenance. Stages at round
  12 as L12.2.

Refused at the same pass, with grounds and revival
conditions recorded in `../rounds/round-12-origination.md`:
**DS-4 Dock Gate** (data ground — its expected-document
object serves zero rows, on SF2's requisition leg;
revivable on SF2 gate (b)'s evidence); **DS-5
Sense-and-Replenish Pull** (its committing act is
performed by hardware the deployment does not carry;
its residue stands in the I/O register's floor
forms); **DS-15 Prompt–Measure–Pace** (the same
hardware ground, with the boundary-persona threshold
beside it); **the DS-16/DS-10 Delta Sync / Outbox
family** (refused as one family on the standing
cold-rebuild grounds — the Gated-Side Operator's
persona form and the S1 class — its revival condition
unmet, and on the reconciliation centre's own S1
ground). The dossier's refusals RF-1 to RF-4 are
adopted without re-running. No existing theme was
renumbered, and the G-prefixed candidate set below is
untouched by these additions.

## Originated at O13 (G13, round 13): T26 and T27, from the dossier's Sweep D

Added at the round 13 origination pass O13, the
generator's inputs pass fired by the round 13
generator commission G13 at round 13 staging (not a
cadence movement; the cadence count stands unbroken
and the next cadence pass closes round 15). The pass
worked the downtime feature plan's two no-analog
candidates and the research dossier's growth since
O12 (Sweep D, the recurring research act's first run)
in the commission's order, then C12's false-negative
list. Every admission test was re-run in the standing
form against the running app (`r12-fold` at `960e752`)
and every admitted theme T1 to T25. Two themes
admitted:

- **T26 Point-of-Use Match** (`T26-point-of-use-match.md`),
  from dossier DS-19: a specific unit allocated to a
  named recipient and held reserved against all other
  work, two clocks on the reserved unit
  (dereservation; condition), a four-way match at the
  point of use as the only act that makes the use
  real, the unused return gated to re-inspection.
  Stages at round 13 as L13.3.
- **T27 Retention Clock** (`T27-retention-clock.md`),
  from dossier DS-20: a retention rule and a date
  originate a disposition review the holder is barred
  from authorising, the response chased as a tracked
  standing, authorisation preceding method and the
  physical exit documented separately. The loop form
  of SF6's IO-14, its served bound stated in its
  record. Stages at round 13 as L13.5.

Refused as themes at the same pass, with grounds and
revival conditions recorded in
`../rounds/round-13-origination.md`: **OC-D1, the
reserved identifier block** (one axis differs; its
model and loop are the downtime period's, standing
designed in the plan's acts D-1 and D-3 and as T25's
recorded strengthening); **OC-D2, segregated
back-fit** (one axis differs against T25; a constraint
on an admitted theme's loop, standing as T25's priced
amendment and the plan's D-4 rule). One behavior
dispositioned at the same pass: **DB-1, the
per-serial disposition certificate**, to the fold
backlog as an output form with its SF6 gap noted, not
a theme. Sweep D's domain refusals (fire/EMS
apparatus checks; DCIM as a theme source; evidence
intake as a sub-domain) are adopted without
re-running. No existing theme was renumbered, and the
G-prefixed candidate set below is untouched by these
additions.

## The parallel pool's candidates (G-prefixed)

The parallel plan's pool holds sixteen candidates. Its IDs
collide with local IDs (its T1 and T5 are different themes
from local T1 and T5), so its candidates stand here under
G-prefixed IDs with no silent merges (master plan section
1.1). The master plan names nine of the sixteen in its own
record; the remaining seven stand as reserve names not
transmitted in any local document, recorded below as one
reserve entry rather than invented names.

Admission rule applied to every candidate: a theme's
reference behavior must come from a documented source;
vendor marketing pages do not meet that bar (master plan
U2). Candidates sourced from vendor pages only stand as
category inspiration until a behavior source stands. No
candidate below is admitted, and none may be built from
until it is, with the one exception the table records:
G-ATAK, admitted at G4 as T9 on its manual's extracted
behavior, buildable only from round 5 under its record.

| ID | Candidate | Source standing | Verdict |
|---|---|---|---|
| G-T1 | Command Rail | No documented behavior source in the local record; parallel plan's T1, a different theme from local T1 Dispatch Desk | Not admitted. Category inspiration only (U2). |
| G-T3 | Audit Ledger | Ancestor in kind of local T3 Ledger, which stands admitted on its own extracted reference behavior | Not admitted as a separate theme. Recorded as T3's ancestor in T3's record; a separate admission would have to pass the pairwise test against T3, and no distinct behavior source stands for it. |
| G-T4 | Container Rig | Adjacent to local T2 Crib Terminal and T5 Shadow Board; no documented behavior source in the local record | Not admitted. Category inspiration only (U2); its ground is already worked by two admitted themes. |
| G-T5 | Tactical Turn | No documented behavior source in the local record; parallel plan's T5, a different theme from local T5 Shadow Board | Not admitted. Category inspiration only (U2). |
| G-T11 | Plate Manual | Descends from the exploration round's plate direction (D1); no documented behavior source beyond that descent in the local record | Not admitted. Stands as origination source material; D1's behavior already stands in the locked design's plate door and in the origination ledger's baseline. |
| G-Lattice | Lattice Ops Glass (Anduril Lattice) | Vendor public pages only; behavior claims beyond vendor pages unverifiable from here (U2) | Not admitted. Category inspiration only, under the loop plan's third origination source (product categories not yet drawn on). |
| G-ATAK | Tactical EFB / ATAK | The ATAK 5.3 user manual stands in the parallel plan's source list and meets the documented-source bar (U2's named exception) | Admitted at G4 as T9 Common Picture, on the behavior extracted from the manual; see the G4 section above and `T9-common-picture.md`. Stages at round 5; no round 4 lane. |
| G-Vantage | Vantage Twin (Army Vantage) | Vendor public pages only (U2) | Not admitted. Category inspiration only. |
| G-ODIN | ODIN-ALIS (F-35 ODIN) | Vendor public pages only (U2) | Not admitted. Category inspiration only. |
| G-Reserve | Seven reserve names | Names not transmitted in any local document; no behavior source stands | Not admitted. Recorded as a count, not as themes; a reserve name becomes a candidate only when it arrives with a documented behavior source. |

Net G-pool verdict: one admitted (G-ATAK, at G4, as T9
Common Picture, on the extracted behavior), the rest
category inspiration or source material. This is the
expected outcome under U2, not a shortfall: the pool's
value to this loop is as origination source material
(loop plan section 6, source 3), and admission stays
priced on behavior, not on names.

## Finalist full-build commissions (priced at G5, round 5)

Priced by the round 5 generator commission G5 under the
loop plan section 7 finalist rule, for the themes standing
under clause (a) as recorded at F4: **T1, T2, T4, T5**.
Each is a separate commission, staged from round 6, with
its own executor separate from that round's lanes, critic,
and fold (loop plan section 8). T3 stands rejected and is
not priced. T7 carries no standing and is not priced; its
pricing question stands for the round in which it earns
clause (a) or a nomination the fold accepts.

Common form of every commission below: the complete
surface set under the theme on the real register, both
full sample populations as served (EAF 1,727 register
lines; Motor Transport 80), the pack round trip standing,
the lane building its own chrome off the ports layer and
never importing the running app's shell. Heavyweight
verification applies to the build itself: the full gate
suite, the trace-form SaaS work-loop tests on the complete
surfaces for every weighted persona, and the pack round
trip, with the build graded as a full build under loop
plan sections 5 and 2, including S4's full-population
form. Decide as stated (order / transfer / accept) remains
SF2's programme wall on every build: it is scored against
SF2 in its two forms, never cured by a lane and never
silently dropped from the surface set. Price form, stated
unbundled per commission: one full-build executor run at
the old heavyweight lane weight (build), one heavyweight
verification run on the built artifact (verification), and
full-weight critic grading (grading). Verification and
grading depend on the build, so a commission's wall-clock
is those three parts in sequence; commissions run in
parallel with each other and with the round's lightweight
lanes, so the set's wall-clock is its longest commission,
not their sum. The long-duration classes that floor the
price are language-model-bound build work and critic and
verification runs; no part is priced as a lightweight
interval window.

- **FB-T1, T1 Dispatch Desk full build.** Scope: the
  queue as the whole surface on both full populations;
  the four-state system (queued, in scope, in work,
  worked) over the full register; the unit workbench with
  blocking items whole, evidence, the dispatch-to-count
  assignment with author and immediate per-unit queue
  consequence, the SF2 standing read in both forms
  (amended act served; order / transfer / accept named
  unserved, no as-stated act control anywhere), and the
  SF5 unscoped-unit workbench form (standing stated, no
  dispatch offered); Identify as the standing queue-head
  act, including the Custodian's find cell priced at
  round 5 (a named register item with no queue unit,
  reached from the desk); sessions advancing inside the
  unit's workbench with their standing on the unit's
  queue line and the close posting its consequence before
  the queue re-forms; non-computable state standing as
  itself on every unit. Priced checks: the theme record's
  six, at full-population weight, including density of 20
  or more units with state at desktop working size on the
  full EAF register and the hand-off round trip on the
  round's decisions. Price: one full-build executor run,
  one heavyweight verification run, one full-weight
  critic grading, in sequence.
- **FB-T2, T2 Crib Terminal full build.** Scope: the
  counter as the whole surface on both full populations;
  the place map and the location-order walk over full
  containers; the no-location tray worked whole as a queue
  over the full unlocated sets; issue, return, count, and
  receive at the counter with per-line confirmation and
  variance worked at the line; counted-only confirmation
  where on-hand is unstated; the receive loop with the
  outstanding remainder as computed remaining stops,
  data-gated under SF2 where a population serves no
  requisitions, in its served-count standing form; theme
  check 5 built and exercised (search moves the map; Key
  In at the counter resolves a fragment to its place and
  joins the walk at that stop), in the form round 5's
  L5.3 leaves it; the custody acts under the ratified
  custody vocabulary; the close posting the session's
  record. Priced checks: the theme record's five, at
  full-population weight, including one container counted
  end to end on both populations and the record standing
  after the round trip. Price: one full-build executor
  run, one heavyweight verification run, one full-weight
  critic grading, in sequence.
- **FB-T4, T4 Field Card full build.** Scope: the deck
  as the whole surface on both full populations, one
  subject whole per card at field-readable size; Identify
  as the deck's entry act from a cold open; the plate and
  place layers over the card, dismissal returning to the
  same card with its state intact; the conflict diptych
  on the register's conflicted identities, its stand act
  folding as a card-local working standing claiming no
  register write (the recording act is G-L4.3-2, priced
  to the programme, not to this build); refusal on the
  card in all its branches, the register-duplicate branch
  graded on the populations' uniqueness statements, never
  on a manufactured instance; the coverage-naming
  no-match refusal naming the full served register; a
  count session worked as a deck end to end on both
  populations, the close posting the record; the tray as
  the container-of-last-resort card run. Exclusion named:
  the deck-as-home claim is not built past the owner; it
  stands as an owner milestone beside T6, and this
  commission prices the complete surface set under the
  theme with that claim untouched. Priced checks: the
  theme record's five as amended, at full-population
  weight, including priced check 3's grammar-tension
  statement (where singular-first beat the locked grammar
  and where it failed a weighted persona's aggregate act)
  recorded on the build's record. Price: one full-build
  executor run, one heavyweight verification run, one
  full-weight critic grading, in sequence.
- **FB-T5, T5 Shadow Board full build.** Scope: the
  container set as the whole surface on both full
  populations, every designed container rendered whole
  and unpaged at physical proportion under the
  designed-board tier, the worst container first; holes
  with name, evidence whole, and requisition state, the
  hole's panel in place over its slot; presence and
  absence as the encoding, non-computable presence as its
  own slot state, never zero, never a hole with a false
  name; divergent counts as two readings side by side,
  never reconciled; hole-filling as the confirming act
  (count-confirm native; the receive leg data-gated under
  SF2 and stated as such); the counted-quantity entry at
  the slot panel defaulting to the designed quantity, and
  the undesigned slot's counted reading standing alone
  named as no design standing; the Session reading (the
  board re-rendered under a session's counted state);
  the staging check across surfaces and the tray form
  (theme checks 2 and 4, in the form round 5's L5.6
  prices them), the tray a named container of last
  resort with no unlocated item silently slotted; the
  unread cells' standing line rendering whole at the
  tier's cell size, measured on the build. Priced checks:
  the theme record's five as amended, at full-population
  weight, including check 5's two measures with the
  build's own chrome counted. Price: one full-build
  executor run, one heavyweight verification run, one
  full-weight critic grading, in sequence.

## Finalist full-build commission (priced at G6, round 6)

Priced by the round 6 generator commission G6 under the
loop plan section 7 finalist rule, for **T7 Console**,
standing as a finalist under clauses (a) and (b) as
recorded at F5 (clause (b): C5's nomination accepted at
F5; clause (a) completed on the same fold, keeps in
rounds 4 and 5, K4.6a to K4.6c and K5.2a to K5.2d). G5
priced no T7 build because no standing stood at its
pricing; this section is that pricing, recorded after
the standing stood. FB-T7 is a separate commission,
staged from round 7, with its own executor separate
from that round's lanes, critic, and fold (loop plan
section 8). Its lightweight line in round 6 is L6.6,
which is separate from this commission and builds no
part of it.

Common form, as for the G5 commissions above: the
complete surface set under the theme on the real
register, both full sample populations as served (EAF
1,727 register lines; Motor Transport 80), the pack
round trip standing, the build's own chrome built off
the ports layer and never importing the running app's
shell. Heavyweight verification applies to the build
itself: the full gate suite, the trace-form SaaS
work-loop tests on the complete surfaces for every
weighted persona, and the pack round trip, with the
build graded as a full build under loop plan sections
5 and 2, including S4's full-population form. Decide
as stated (order / transfer / accept) remains SF2's
programme wall on this build: it is scored against
SF2 in its two forms, never cured by the build and
never silently dropped from the surface set; the
Section Chief's decide form is not built, as L5.2
leaves it. Price form, stated unbundled: one
full-build executor run at the old heavyweight lane
weight (build), one heavyweight verification run on
the built artifact (verification), and one full-weight
critic grading (grading). Verification and grading
depend on the build, so the commission's wall-clock is
those three parts in sequence; the commission runs in
parallel with round 7's lightweight lanes and with any
other finalist commission standing in that round, so
its wall-clock is not added to theirs. The
long-duration classes that floor the price are
language-model-bound build work and critic and
verification runs; no part is priced as a lightweight
interval window.

- **FB-T7, T7 Console full build.** Scope: the console
  as the whole surface on both full populations: the
  role-scoped shell standing around every surface for
  the whole session, opening onto the home projection
  (the destination model with its served values and
  badges stating what needs work before the operator
  chooses anything); the shell and destination model
  in two forms, one grouped destination model (groups
  composed for the tracker's personas) rendered as a
  rail and as an index from the same model object, so
  the forms cannot drift, every destination at most
  two acts from the home projection, rows carrying
  their served values and attention badges only when
  positive, an unserved value leaving its row bare and
  no badge rendering at zero; the full destination
  set as L5.2 leaves it (Hold board, Awaiting order,
  Register with its singular segmented in place,
  Location queue, Identify, and the session
  destinations), each destination standing only with
  its surface behind it (P14); the Identify
  destination in full, a fragment keyed at the shell
  reaching its record in the destination's own form
  (results table with the singular segmented in place,
  Record and Provenance), its row bare in both forms
  of the model; the session destinations under the
  sessions advance model, count sessions standing as
  a Work destination carrying the served open-session
  count, a session opening onto its own surface and
  advancing line by line with its standing re-serving
  after each line, sessions standing in the tracker's
  session shapes on both full populations (the L5.2
  variant served its sessions from its extracts'
  scopes; at full weight no surface claims a session
  standing the served forms do not carry); the
  persona scopes in full, Supervisor, Custodian, and
  Section Chief scopes over the one model, each scope
  carrying only the destinations its acts serve that
  persona, the Section Chief's scope entry-free on
  every destination with no journal and no
  unsaved-work line in that scope, held surface state
  dropped on a scope switch and on a population
  switch; staged editing in the sheet over the surface
  (dismissal discarding the staging and leaving the
  record bit-identical, save committing and the list
  re-serving in place with scroll and selection kept),
  and consequential changes composed as staged sets
  with a served preview, a base that moved under the
  staging blocking the commit with the divergence
  named; check 5's journaled form in full, at
  full-population coverage (beyond the round 5
  extracts' coverage L5.2 proved it at, and beyond the
  wider extract coverage L6.6 prices at variant
  weight): the journal standing per population for
  staged sets and in-progress work alike, a staged-set
  card, an in-progress card for an open sheet naming
  the record and its staged value and standing only
  while the sheet stands, an in-progress card for
  each session with counted lines naming the session,
  its scope, and its counted standing, the journaled
  form carried to the session destinations' close
  sets (a session's close composed as a staged set
  against its base and committing through the same
  stale-base rule), and the base strip's unsaved-work
  line counting staged sets and in-progress items
  together, the base strip naming the serving pack
  and lineage; density at the theme's priced form,
  register and board surfaces rendering at least 25
  records per served page at desktop working size on
  the full EAF population, rows opening their singular
  on the row itself; and the receipt destination
  question in the form L6.6 prices it: receipt
  sessions as a destination in their fail-soft form,
  both populations serving zero requisitions, so the
  destination stands in the model only if its surface
  stands behind it in the same form the Identify
  destination earned its row (P14), its surface
  stating the served standing (zero requisitions
  served, the SF2 data gate named), never a
  manufactured receipt and no receipt row carrying a
  served value; where that form cannot stand on the
  full populations, the build record states the
  refusal and its ground and the model carries no
  receipt row. Priced checks: the theme record's
  eight, at full-population weight, including check 5
  in its full journaled form at full-population
  coverage with the Section Chief's entry-control
  census empty on every destination on both
  populations, the stale-base block exercised on a
  quantity set and on a session close set, and the
  receipt destination question answered on the
  rendered build in the form above. Price: one
  full-build executor run, one heavyweight
  verification run, one full-weight critic grading,
  in sequence.

## Finalist full-build commission (priced at G7, round 7)

Priced by the round 7 generator commission G7 under the
loop plan section 7 finalist rule, recording the
contingent pricing stated at F6, for **T9 Common
Picture**, standing as a finalist under clauses (a) and
(b) as recorded at F6 (clause (b): C6's nomination
accepted at F6; clause (a) completed on the same fold,
keeps in rounds 5 and 6, K5.1a to K5.1d and K6.1a to
K6.1b). G5 priced no T9 build and G6 priced none either,
T9's standing having completed only on the round 6
fold; this section is that pricing, recorded after the
standing stood and before the build stages. FB-T9 is a
separate commission, staged in round 7, with its own
executor separate from that round's lanes, critic,
fold, and generator (loop plan section 8). Its
lightweight line in round 7 is L7.1, which is separate
from this commission and builds no part of it; L7.1's
outcome is an input to the build's record, as the scope
below states.

Common form, as for the G5 and G6 commissions above:
the complete surface set under the theme on the real
register, both full sample populations as served (EAF
1,727 register lines; Motor Transport 80), the pack
round trip standing, the build's own chrome built off
the ports layer and never importing the running app's
shell. Heavyweight verification applies to the build
itself: the full gate suite, the trace-form SaaS
work-loop tests on the complete surfaces for every
weighted persona, and the pack round trip, with the
build graded as a full build under loop plan sections
5 and 2, including S4's full-population form. Decide
as stated (order / transfer / accept) remains SF2's
programme wall on this build: it is scored against
SF2 in its two forms, never cured by the build and
never silently dropped from the surface set. Price
form, stated unbundled: one full-build executor run
at the old heavyweight lane weight (build), one
heavyweight verification run on the built artifact
(verification), and one full-weight critic grading
(grading). Verification and grading depend on the
build, so the commission's wall-clock is those three
parts in sequence; the commission runs in parallel
with round 7's lightweight lanes and with FB-T7, so
its wall-clock is not added to theirs. The
long-duration classes that floor the price are
language-model-bound build work and critic and
verification runs; no part is priced as a lightweight
interval window.

- **FB-T9, T9 Common Picture full build.** Scope: the
  theme's complete surface set on both full
  populations: the one-screen picture at its priced
  density over the full populations (every container
  and place of the population on one screen at desktop
  working size, each marker carrying its counts and
  state, no item rows, as L6.1 built it in priced form,
  36 of 36 EAF markers on one screen); the marker
  radials and drill (tap-to-radial with served acts
  only, the drill at the slot and callout density its
  own form prices); sector zoom as the picture's
  navigation device, the full picture one act away from
  any zoomed view; the overlay lenses with their
  tri-state visibility and the viewport-following
  listing (with show-all off, the listing lists exactly
  the markers in the current view, selecting a row
  panning to the marker and opening its radial); edge
  indicators for shortfalls and holds outside the
  current view, naming their container; state on the
  marker (a session opened from a marker carrying its
  standing while open, a count-confirm's author standing
  on the marker, the close posting its consequence on
  the marker and its drill in the same act); package
  assembly by spatial selection (lasso, tap markers, or
  select from the overlay listing, the package face
  carrying its creator and its item count, its contents
  equal to the selection); tray honesty (no unlocated
  item rendered placed, tray items standing in the
  overlay listing only, named as the tray); and the
  unmarked marker state for a container whose on-hand
  the data does not state, never a zero hole count.
  The sector-zoom question stands in the scope as the
  round 7 staging record carries it: the build's record
  states, on evidence at full weight, whether the
  sector-zoom form C6 accepted as the theme's
  navigation amendment is the theme's settled navigation
  or a priced limit, read from L7.1's outcome.
  Exclusion named: the picture as the running app's
  home act is not part of this build; it stands as an
  owner milestone beside the T4 deck-as-home claim, and
  this commission prices the complete surface set under
  the theme with that claim untouched. Priced checks:
  the theme record's seven, at full-population weight,
  including find in at most 2 acts from a cold open on
  both populations, the viewport rule exercised with
  show-all off, and package by selection with creator
  and item count on its face. Price: one full-build
  executor run, one heavyweight verification run, one
  full-weight critic grading, in sequence.

## Staging state

Round 1 fires T1, T2, T3, T5 (lanes L1.1 to L1.4). The
staging pool holds T4, T6, T7. T6 fires only after its
claim is priced for the owner (master plan D5). Round 1's
staging record: `../rounds/round-1.md`, confirmed against
this catalog at G1 with no change (see that file).
