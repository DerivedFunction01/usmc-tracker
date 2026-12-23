# Design Exploration Analysis: the External Agent's Critique, the Research, and the Iteration Mechanism

Owner's charge (2026-12-19 08:12 EST): analyze the external
agent's critique of the handoff package's design rules,
research how design exploration should run before a contract
locks, and produce the mechanism for iterating design concepts
first. Findings first: **the critique is right about phase and
mostly right about effect, wrong or overstated on three of its
seven claims, and it misses the root defect, which is the
package's, not the agent's: the package defines exactly one
design artifact, the mock, as a shippable commitment, and has
no artifact class for exploration at all.** Every convergence
rule in the package is a production rule; the failure was
applying the full production set to a greenfield exploration
task. The cure is not weaker rules. It is a phase the package
never had, specified in
[EXPLORATION-PROTOCOL-DRAFT.md](sandbox://workspace/eaf-inventory-research/EXPLORATION-PROTOCOL-DRAFT.md).

## 1. Audit: claim by claim against the package text

Rules are graded by purpose throughout: **integrity** rules
protect data truth or role truth; **convergence** rules protect
consistency with a chosen design; **production-discipline**
rules govern artifacts that claim to be shippable. A rule can
be sound and still be a defect at the wrong phase.

### Claim 1 — the five-component vocabulary forces sameness. CONFIRMED, as a convergence rule applied pre-choice.

`DESIGN-LANGUAGE.md`, Component vocabulary: "The flavors share
five components. A view is composed from these; a sixth
component is proposed in the view's design record with its
reason, or the view is recomposed from the five." The document's
own stated goal, in its opening paragraph: "so two designers
working from this package produce one system, not fourteen
unrelated pages." The agent's reading is exact, including the
justification route (a sixth is not banned, it is priced). The
rule's purpose is convergence: it is the right rule for keeping
a chosen system coherent and the wrong rule for discovering
what the system should be. In exploration it caps the
architecture space at recombinations of five parts.

### Claim 2 — the exemplar fixes the design; the agent built one spec three times. QUALIFIED.

The exemplar fixes one view completely: the Section Chief
exception view's four groups, their order ("the order is a
decision, with its reason"), its elements, fields, and states
are all specified. For the other thirteen views the exemplar's
own text claims less: "Other views are judged against this
record's completeness: every element named, every element's
served data and persona justification stated." That is a
completeness standard for records, not a layout template, and
rubric C10 checks records in those terms. The agent's
experience is nonetheless explained by the text: the brief
gives the exception view "special weight," every direction had
to include it, and the one fully specified view in the package
is the natural attractor for three builds that must all contain
it. Verdict: the exemplar does not fix every view's layout as
claimed; it fixes the weighted view's layout entirely and the
record form for the rest, which in practice anchored the
round. Convergence rule, phase-misapplied.

### Claim 3 — rubric C2, C8, C10 fail any divergent layout. QUALIFIED, one third exact.

- **C2 (Hierarchy)** checks the rendering against "the design
  record's stated order and reason": the designer's own record,
  not the exemplar's order. A divergent layout with its own
  record and reason passes C2. The agent's reading is stricter
  than the text.
- **C8 (Generic-table default)** is exact as claimed: "The view
  is composed from the design language's components" makes
  non-vocabulary composition a named fail. C8 is claim 1
  enforced at review.
- **C10 (Exemplar parity)** checks record completeness "in the
  exemplar's terms," not layout parity; see claim 2.
- The gate effect the agent reports is real regardless: the
  rubric's preamble states "A mock with any fail is not shown,"
  so any criterion that does bite, bites absolutely, with no
  phase in which divergence is legitimate. The defect is the
  missing phase, not any single criterion.

### Claim 4 — mock discipline removes the differentiating elements. CONFIRMED in effect; the mechanism already half-exists.

Skill 6: "A mock is a commitment about what will ship… A field
the backend does not serve is dropped from the mock, not
invented. The need behind it is filed as a backend gap." The
text contains **no** speculative-element exception: a marked,
labelled speculative layer is not admitted anywhere in the
package, so the agent's proposal is a genuine addition, not a
reading of an existing route. The gap-filing mechanism does
exist and the exemplar itself used it (the changed-since group
and the readiness trend were "designed and cut… Filed as a
backend gap"), which proves the package can name an unserved
need; what it cannot do is *show* one, even labelled. Trends,
change-since, and progress elements are precisely the elements
that differentiate directions, so the effect is as claimed.
Classification: production discipline, correct for mocks,
applied where the artifact should have been a probe. This is
the root defect in miniature: one artifact class, defined for
production, used for exploration.

### Claim 5 — interchangeability and the no-JavaScript flavor ban web interaction. QUALIFIED: real effect, misattributed source.

No governing document in the package states a no-JavaScript
rule. "Server-side rendered HTML, no JavaScript" is the header
of the existing web flavor's implementation
(`flavors/web/server.py`, and its README), a fact about the
reference build, not a rule. What the brief does state is the
interchangeability constraint: "Mocks must keep the flavors
interchangeable… No mock may hard-couple to one flavor's
output: no behavior, field, or layout that only works as one
flavor's artifact," softened by "Where flavors genuinely
differ in capability… the design states the capability in
backend terms… and notes the flavor rendering." Hover, pan,
and hotspots in a mock do hard-couple it to the web flavor, so
the practical ban the agent reports follows from the brief
plus the reference implementation's example. The agent
conflates implementation with rule, but the constraint it
points at is real, and its purpose is protecting an undecided
owner decision (the generation flavor) — a legitimate aim that
Phase 1 pricing should not have to pay in full: the protocol
records the degradation question per behavior instead of
pre-answering it.

### Claim 6 — map and plate rules block the key interactions. CONFIRMED for plates; QUALIFIED for the map.

Plates: skill 4 and rubric C7 admit no placeholder form. C7's
fail form includes "a manufactured callout, hotspot, or
placeholder plate image," and skill 4's verification states
"No placeholder image is manufactured for a plate with no held
asset." On the sample data, anchored callouts number zero, so
select-part-see-on-plate cannot be prototyped at all under the
current text. The agent is exact. The rule's purpose is
integrity, and it is a real one in production (a manufactured
callout in the register's plate layer would be a false source
claim); its defect is having no fenced prototype form.

Map: skill 3 makes the map an index ("counts shown on the map
are the backend's location roll-up, served at render time")
and the design language prices the location index component as
"counts from the backend roll-up." The text does not in so
many words forbid rendering other served state over the
geometry (a node's blocked or short contents are also
backend-served), but the component as defined is a count
chart, and C7/C8 review would price a state-overlay map as a
sixth component needing justification. The agent's "every map
becomes a count chart" is the predictable reading, if a
stricter one than the letter.

### Claim 7 — the typography rule is unjustified by offline. CONFIRMED as written; the agent's rebuttal is sound.

`DESIGN-LANGUAGE.md`, Typography and form: "one typeface stack
from the platform, three sizes at most per view." The rebuttal
holds: embedded fonts are fully offline-compatible, so the
offline constraint does not carry this rule. The rule's actual
stated reason is hierarchy discipline ("weight and spacing
carrying the hierarchy before size does"), which is a
convergence and anti-decoration device, defensible at
production, arbitrary as an exploration constraint. The
document does tie the section loosely to "server-rendered,
dependency-light surfaces," which is the justification the
agent attacks, and on that ground the agent wins.

### The agent's own share, and the keep-list

The agent's self-assessment (shared row markup, one data
shape, lean first build) is consistent with what the package's
own web flavor does (one generic `_table` helper builds every
view in `server.py`), which cuts both ways: the attractor is
in the package's reference code as much as in the agent. Its
keep-list is verified against the audit as the correct
integrity floor: no frontend derivation (skill 1),
non-computable never zero (skill 5), provenance visible
(skill 5), location as tree reference (skill 3), no entry
controls for the Section Chief (persona 7's designed absence,
exemplar), both populations (brief acceptance 1). Every item
on it is an integrity rule; none of the sameness is traced to
any of them. The critique's framing, "rules that forced it,"
should therefore be narrowed: the convergence and
production-discipline rules forced it, at the wrong phase;
the integrity rules did not, and the protocol keeps them at
full strength in every phase.

One fairness note the record requires: these rules were
written because a first build from this package was simplistic
and invented content, and they have caught real defect classes
(invented fields, filler prose, state substitution). The
critique's source is the agent whose work prompted them.
Neither fact rescues the phase error: the first build predated
the design documents entirely, so the rules were a cure
written for a package that had no design layer, then handed
to an exploration task as if they were one.

## 2. Research: how exploration is run before lockdown

Every claim below names its source. Items marked unverified
were not established from a first-party source in this pass.

- **Parallel design (Nielsen & Faber, "Parallel Design and
  Testing," IEEE Computer 29(2), 1996; NN/g summary).**
  Independent designers produce different designs for the same
  brief simultaneously; the designs are evaluated and merged,
  taking the best elements, and the merged design is then
  iterated. Measured result in the case study: usability
  improved 70% version 1 to version 2 under parallel design
  against 18% under traditional iterative design. NN/g's later
  synthesis adds the selection comparison: picking the best of
  four parallel versions measured 56% above the versions'
  average; merging measured 70%, a further gain over picking.
  NN/g guidance: at least 3 alternatives, about 5 at most;
  drafts cheap and partial (key screens only); independence
  during generation is what buys the diversity.
- **Parallel prototyping (Dow, Glassco, Kass, Schwarz,
  Schwartz & Klemmer, "Parallel Prototyping Leads to Better
  Design Results, More Divergence, and Increased
  Self-Efficacy," ACM Transactions on Computer-Human
  Interaction 17(4), 2010).** Controlled experiment: designers
  who created multiple prototypes before receiving feedback
  outperformed serial-feedback designers on measured
  performance (click-through) and expert rating, and
  independent raters found the parallel prototypes more
  diverse. The mechanism named is fixation: serial feedback
  steers refinement of one option toward a local optimum;
  parallel creation defers feedback until several options
  exist. This is the closest published analogue to the failure
  here: one design, reviewed early and hard, converging.
- **Set-based concurrent engineering (Ward, Liker, Cristiano
  & Sobek II, "The Second Toyota Paradox," Sloan Management
  Review 1995; Sobek, Ward & Liker, "Toyota's Principles of
  Set-Based Concurrent Engineering," Sloan Management Review
  1999; Kennedy, Sobek & Kennedy, Systems Engineering 17(3),
  2013).** Toyota practice: represent requirements as sets and
  ranges, develop sets of discrete alternatives in parallel,
  characterize trade-offs explicitly, and narrow the set
  gradually by elimination as granularity and evidence
  increase, committing late. The documented paradox is that
  delaying convergence coexists with faster overall cycles,
  because late commitment avoids the rework early commitment
  causes when information arrives. Directly transferable form:
  fix only the critical constraints up front (here, the
  integrity floor), carry the set, eliminate on evidence, and
  let the final specification wait until the selection gate.
- **The Double Diamond (Design Council, 2005; divergence-
  convergence after Bánáthy, 1996).** Two diverge/converge
  cycles: Discover/Define on the problem, Develop/Deliver on
  the solution. Its structural contribution here is that
  divergence is a named phase with its own legitimacy, closed
  by a gate, not a failure to converge; the second diamond is
  the one this programme skipped, jumping from a defined
  problem to a locked solution form.
- **Design-direction practice in product teams** (practitioner
  form, consistent with the sources above; no single canonical
  text verified in this pass — marked as practice, not
  research): directions are stated as named bets (what this
  direction optimizes, what it sacrifices), reviewed side by
  side against the same tasks and the same users' work, and
  the review's output is a selection or a merge, not a
  conformance verdict. This matches NN/g's merge step and
  SBCE's elimination step; the protocol adopts it in that
  sourced form.
- **Game and visual-modeling interfaces** (pattern families
  from common practice; cited as analogy, not as measured
  research — unverified as formal sources in this pass):
  state-column boards (pipeline states as columns, dwell
  visible) from kanban tooling; node-graph editors (Blender,
  Unreal Blueprints) for relation-dense data; factory-game
  spatial overlays (Factorio, Satisfactory) where system state
  is read off the spatial layout itself rather than off
  counts; deck/triage queues from operations tooling. Their
  transferable content is interaction patterns for dense
  state, and the seed set below uses them as patterns only.

### The owner's own surfaces, as seed sources

Extracted from the surfaces' own specifications; UI detail
beyond what the specifications state is marked unverified.

- **USMC pay monitor v2** (`~/workspace/usmc-pay-monitor-v2`,
  SPEC.md and its spec tree): a calendar contract (§2.6) with
  "useful dates" (§2.7) as a first-class domain object; a
  *computed status* (addendum Q57) rather than a stored one;
  points (§2.8); freshness as an explicit state (§2.10); a
  feature inventory organized as tiles and a Data view (§1).
  Patterns worth seeding: a surface organized around a
  calendar of consequential dates; status that is computed and
  dated, with staleness itself rendered as a state; small
  countable progress signals (points) over long cycles.
- **Steam Power employee tools** (`~/workspace/steampowernj`,
  SPEC.md and spec tree): an employee job-management system
  with a matching/assignment flow (bookings matched to crew by
  role: dispatcher, lead, helper; skills and certifications in
  the match), job lifecycle states, and a calendar in the
  employee surface. Patterns worth seeding: work presented as
  assignable job cards moving through lifecycle states; a
  dispatcher-shaped home whose act is assigning and clearing
  work, not reading tables. (Spec text verified at summary
  level; screen-level detail unverified in this pass.)

## 3. The mechanism

The full protocol is drafted at
[EXPLORATION-PROTOCOL-DRAFT.md](sandbox://workspace/eaf-inventory-research/EXPLORATION-PROTOCOL-DRAFT.md),
written to fold into the package's `docs/` on adoption. Its
load-bearing decisions, in brief:

- **Phases.** Framing, exploration, selection (the owner's
  gate), lockdown. The design language, exemplar, and rubric
  conformance apply only from lockdown.
- **Locking the contract** means deriving it: at lockdown the
  design language is rewritten descriptively from the chosen
  direction, the exemplar is replaced by the chosen direction's
  fullest view, and the rubric's conformance criteria re-point
  at both. Divergence is a defect only once there is a chosen
  system to diverge from.
- **Two rule sets.** The integrity floor (the critique's
  keep-list, verified above, plus the register fence: nothing
  exploration produces enters the register) binds in every
  phase. The convergence rules are suspended or relaxed in
  exploration, each with its fence: speculative elements
  visibly marked on the surface and filed as backend gaps;
  synthetic plates labelled synthetic and never registered;
  per-direction information architecture free; typography free
  within offline embedding; web-only interactions allowed with
  their degradation question recorded, not pre-answered.
- **A second artifact class.** The probe, beside the mock: a
  probe is labelled not-a-commitment wherever shown; a mock
  keeps its commitment meaning. At lockdown the chosen
  direction's probes are rebuilt as mocks, and no speculative
  element crosses by default.
- **Directions.** Three to five per round, admitted by a
  structural-difference test (at least two of: organizing
  object, home act, navigation model), each on both
  populations, each exercising the weighted interactions, each
  with a design record naming what it optimizes and
  sacrifices.
- **Evaluation.** Persona walkthroughs, three named task
  checks (blocked-event diagnosis; the awaiting-order
  decision; locate every instance of one part), the integrity
  subset as a pass/fail floor, and the owner's selection or
  merge as the gate. Losing directions are archived in the
  package as considered-and-not-chosen records.
- **Anti-collapse, both ways.** No conformance review before
  lockdown; and one round, one gate: exploration ends at the
  gate by selection, merge, or a recorded failed-round ruling,
  never by drift, and re-opening after lockdown is an owner
  ruling.

### Seed set (seeds, not commitments; the floor, not the menu)

From the external agent:

1. **Decision queue.** The home is a per-item queue of
   decisions (order, transfer, accept), worked top-down; the
   register and the map are behind the queue. Organizing
   object: the decision. Optimizes the Section Chief's and
   Material Control's acts; sacrifices browsing.
2. **Location-first with exceptions overlaid.** The location
   tree is the home; state (short, blocked, overdue) renders
   on the places themselves. Organizing object: the location.
   Optimizes the Custodian's and Supervisor's physical work;
   sacrifices cross-location item questions.
3. **Ageing and timeline.** Everything is placed by time:
   dues approaching, requisitions ageing in state, events on
   the MMP horizon. Organizing object: time. Optimizes the
   Auditor's and Material Control's forward view; sacrifices
   the present-state snapshot.

From the owner's surfaces:

4. **Calendar of consequential dates** (pay monitor pattern).
   The MMP and dues calendar is the home surface; every other
   view hangs off a date. Organizing object: the date.
   Distinct from seed 3 in home act (plan the cycle, not chase
   ageing).
5. **Assignment board** (Steam Power pattern). Work (events,
   counts, resolutions) presented as assignable cards moving
   through lifecycle states under a dispatcher-shaped home.
   Organizing object: the work item as a job.

Originated in this pass, from the register's own affordances
(in neither the agent's list nor the owner's surfaces):

6. **Pipeline flow board.** The requisition and AWP lifecycle
   is the home: requisitions as cards in state columns
   (identified, ordered, in transit, AWP, received), dwell
   time per state computed from the dated state changes the
   backend already records, shortfalls entering at the left as
   un-ordered demand. The data makes it natural: the register's
   requisition entity is a state machine with dated transitions
   and a computed lead time, which no current view renders as
   flow. Organizing object: the pipeline state.
7. **Containment stack.** Kits and containers are the home,
   navigated as nested containment: a kit opens as its stack
   of members with each member's state, a container as its
   boxes, checkout-to-asset as a visible nesting. The data
   makes it natural: containment is a first-class relation in
   the model (checkout to a person, a location, or another
   asset) and kit membership is served, but every current view
   flattens it into rows. Organizing object: the container.
8. **Relation graph.** Part, kit, event, and location as a
   navigable node graph: select a part, see the kits holding
   it, the events needing it, the locations storing it, in one
   traversal. The data makes it natural: the register is
   cite-by-ID throughout, so every edge the graph would draw
   already exists as a served relation; the current surfaces
   make the reader reconstruct each edge by navigation.
   Organizing object: the relation.
9. **Plate-first.** The manual page is the home: systems open
   on their plates (real where held, synthetic in probes),
   parts work starts from the diagram and lands on the
   register, not the reverse. The data makes it natural: the
   plate layer is the package's reason for existing as a
   workflow (the manual-flipping cost is the founding
   complaint), yet the plate view is currently one view among
   fourteen rather than an organizing surface. Organizing
   object: the plate.

A direction may also be originated outside all nine seeds;
the structural-difference test is what admits it.

## 4. Package changes adoption would make

Listed in full in the draft protocol's final section. In
summary: the protocol joins `docs/` and the builder's document
list with one new verification check; `FRONTEND-BRIEF.md`
gains the phase statement and Phase 1 deliverables;
`SKILLS.md` gains the probe as a second artifact class;
`CRITIC-RUBRIC.md` gains the phase split (integrity criteria
always on, C2/C8/C10 from lockdown); `DESIGN-LANGUAGE.md` and
`EXEMPLAR-EXCEPTION-VIEW.md` are not edited at adoption, only
re-roled as the pre-exploration draft contract, to be
rewritten from the chosen direction at lockdown. Tracker repo
and Drive are untouched by this analysis pass; adoption is the
owner's decision.
