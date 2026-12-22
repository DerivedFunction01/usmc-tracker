# Critic Blind-Spot Audit: Is Flow Quality Graded At All?

Scope: three critic forms read in full as they stand on 2026-12-21.
(1) `WEBAPP-LOOP-PLAN.md` sections 5 and 5A, with sections 2, 3 and 4
where they feed the critic. (2) The `gemini-checkpoint-watch` cron body
at `~/workspace/goals/eaf-inventory-tracker-research-and-prototype/crons/minutely/gemini-checkpoint-watch__interval@30m.md`.
(3) `~/workspace/custom-skills/harsh_ui_critic/SKILL.md`, whole.
No form was amended. Every amendment below is a finding for the record.

Method: each leg in each form is classified by what it actually
exercises. Presence: an element exists or responds. Completion: a named
path can be finished end to end. Dead ends: a path that stops, strands,
or cannot be entered. Flow quality, the audit's bar, is a different set:
economy of movement (acts, taps, re-entries to complete the act),
orientation (the operator can tell where they are, in the app and in a
multi-step act), reversibility (an act can be undone, cancelled, or
backed out of, and a wrong act is recoverable), state legibility
(states, confirmations, and changes are readable on the face as they
happen), and their kin (continuity across surfaces, error recovery,
no re-asking of known information). A form that walks a loop to
completion has graded completion. It has graded flow quality only
where its own text names a measure from the second set.

Headline verdict: flow quality is graded unevenly, and the split runs
by form. The loop plan grades completion and dead ends thoroughly, and
state legibility well, but its dedicated flow family names no economy,
orientation, or reversibility measure. The checkpoint watch grades
flow by label only: it carries no flow criterion or evidence rule of
its own. The harsh UI critic is the only form that grades economy and
reversibility in so many words, and it grades state legibility
strongly; its blind spots are orientation inside a multi-step act,
non-destructive back-out, and a purpose profile that expressly
de-prices step count for operator consoles, the tracker's own class.

## (a) Per-form findings

### Form 1: WEBAPP-LOOP-PLAN.md, sections 5 and 5A

BS-01 (plan, family (c) scope): CONVICTED, with a partial credit the
finding must carry. Family (c) in section 5 reads: "(c) UX/UI flow:
each surface's flow graded as an operator's flow against find /
decide / record / hand off, wider than the lane's declared loop: dead
ends, import-gated first runs, steps that exist to explain rather
than to work, and acts stranded between surfaces are findings with
the same standing as a functional conviction." Section 5A repeats the
same four classes for the Gemini leg. All four named classes are
presence, blockage, or purpose defects: a path stops, a first run is
gated, a step is filler, an act is stranded. None is a measure of how
well a working path flows. The widening sentence is the defect's
exact location: family (c) is expressly "wider than the lane's
declared loop", yet the one flow-quality measure the plan does carry,
act counts, lives only inside the declared loop. Stage 4: "Traces
run against the variant's surfaces; act counts are scored as
before. Each in-scope test is scored native / detour / impossible",
and section 3 commitment 5 prices a theme by "acts to complete the
loop; loops per session; misidentifications caught". So economy IS
graded, for the declared loop, in trace form. Outside that loop, on
the whole surface family (c) claims to grade, no act count, tap
count, or detour measure is named. A surface whose undeclared paths
take three times the necessary acts passes family (c) as written,
provided nothing dead-ends, strands, explains, or import-gates.

BS-02 (plan, orientation): CONVICTED. No leg in sections 2, 5, or 5A
asks whether the operator can tell where they are. The nearest text
is definitional, in section 3 commitment 2: navigation behavior is
"how the operator moves: the primary movement (drill, walk,
queue-advance, spatial, timeline), what selection does, how return
works, what is never more than one act away". Stage 3 grades a lane
against that commitment: "did it build the behavior it claimed, on
all five commitments?" That is fidelity to the lane's own claim, not
an orientation bar: a theme that claims weak navigation and builds
it passes fidelity, and no class in S1 to S10, and no family (b),
(c), or (d) item, convicts a surface with no active-location signal,
no current-object identity, and no progress position inside a
multi-step act such as a count session. Family (d) grades "density
and hierarchy at phone width first", which is composition, not
orientation.

BS-03 (plan, reversibility): CONVICTED. Reversibility appears only
as fragments of other commitments, never as a graded class. Section
3 commitment 2 mentions "how return works". Section 3 commitment 4
covers "how errors and conflicts are worked, not just shown", again
as a theme's own stated claim graded under fidelity. Theme T3's
record models correction as supersession ("a correction is a new
entry linked to the one it corrects, and the surface shows both"),
which is one theme's mechanism, not a critic test applied to every
lane. No S class, no stage of the grading order, and no family names
undo, cancel, back-out, abandon-and-resume, or confirmation before a
destructive act. A lane whose record act is one tap, irreversible,
and unconfirmed is convicted by nothing in the plan's critic text
unless it breaches the integrity floor.

BS-04 (plan, state legibility): NOT CONVICTED. This dimension is
graded properly, in three places. The integrity floor: "no frontend
derivation; non-computable never zero; provenance visible". S7
convicts "non-computable rendered as zero or empty; a blank on-hand
rendered as stock; a conflict averaged or hidden behind one number".
Family (d) requires that "internal state is never narrated as
operator text and internal vocabulary is never served raw, labels
and status standing display-ready as served", that "empty and unset
fields render as honest absence", and it binds an evidence rule: a
pass "does not grade this family from the empty state; it drives the
loaded state", and a pass that never reached the loaded state
"records the family as unexercised, never as passed". One limit,
recorded not convicted: this is legibility of rendered state.
Legibility of change, whether an act's confirmation, optimistic
versus confirmed status, and stale state are readable in the
interaction, appears only in section 3 commitment 4 as a theme
claim ("what confirms, what is optimistic vs. confirmed, how
stale/uncertain/non-computable states behave in the interaction"),
graded as fidelity to the claim, with no independent bar in
section 5.

BS-05 (plan, completion and dead ends): NOT CONVICTED. Completion is
the plan's strongest flow-adjacent grading, and the audit records it
as such, while noting it is not flow quality. S3's check: "per object
class, walk find, open, decide, record, hand off on one object; the
step that leaves the surface or does not exist convicts." Stage 4
runs find / decide / record / hand off "in executable trace form"
per weighted persona and fails a lane "for an in-scope test scored
detour or worse". Family (c) adds dead ends and stranded acts at
whole-surface scope, with promotion barred until cured: "a family
(b) or (c) finding convicts the surface, stands as a round-level
finding, and bars the lane's promotion until the defect is cured or
priced into the fold record".

### Form 2: the gemini-checkpoint-watch cron body

BS-06 (watch, flow carries no criterion of its own): CONVICTED. The
cron's whole grading instruction for flow is one parenthetical list:
"claim-by-claim grading under the four families (functional and
contract claims; shell and surface apparatus; UX/UI flow; and data
representation, added 2026-12-21) against the divergence register's
open rows and the previous pass's asks". The cron states no flow
class, no walk, no trace, and no measure. Everything flow-shaped in
a watch-triggered pass is inherited from section 5A by the pointer
"run the standing Gemini-critic leg over it (WEBAPP-LOOP-PLAN.md
section 5A and the form of webapp-loop/gemini-critic-2.md ...)".
BS-01 to BS-03 therefore pass through this form undiluted and
uncorrected: whatever section 5A's family (c) does not name, the
watch cannot catch, because the watch adds nothing.

BS-07 (watch, evidence asymmetry between families): CONVICTED. In
the same paragraph, the cron gives family (d) a concrete evidence
rule of its own: "The data-representation family is graded from the
loaded state, never the empty state: the pass drives the
checkpoint's face with a pack standing and a record opened ... and
reads the data surfaces as an operator reads them; a pass whose
drives never reached the loaded state records the family as
unexercised in the verdict, never as passed." No equivalent sentence
exists for family (c): no requirement to drive a flow, no
unexercised rule if no flow was walked, no act counted. As written,
a watch pass that graded apparatus and representation from driven
evidence and flow from the face alone would satisfy the cron's text
while recording no family as unexercised. The asymmetry is the
finding: the form knows how to bind an evidence rule to a family,
and has bound one to exactly one of the four.

### Form 3: harsh_ui_critic/SKILL.md

BS-08 (harsh critic, economy): NOT CONVICTED at the general bar.
Economy is graded in so many words, in "Walk the journeys as
personas": "Count the interaction cost of each task: clicks, taps,
swipes, and repeated entries, and flag any control that forces many
small steps where a direct manipulation exists (a stepper where the
value itself could be edited, a flow that re-asks known
information)." The customer-facing profile adds "journey interaction
cost on the primary flow, including the keyboard walk's stop count
to the primary actions and a skip affordance where that walk is
long". Re-asking known information, a flow-quality defect no other
form here names, is expressly in scope.

BS-09 (harsh critic, economy under the operator-console profile):
CONVICTED, narrowly, as a dilution for this programme's surface
class. The tracker is an operator console, and that profile states:
"The side is judged on scan efficiency, whether an expert reads
state at a glance, not on minimising step count." The general
journey leg in BS-08 still counts interaction cost, so economy is
not absent; but the profile that governs the tracker's surfaces
expressly retires step count as the bar and substitutes no other
economy measure in its place: no acts-to-complete-the-loop figure,
no detour scoring, nothing priced against the persona's work loop.
A console flow that doubles the acts to record a count while
keeping state glanceable is, under this profile's own sentence,
graded on the glance, not the acts. The plan (BS-01) prices exactly
that figure, "acts to complete the loop", and the harsh critic's
operator profile declines to.

BS-10 (harsh critic, reversibility): NOT CONVICTED for destructive
acts; a scope limit is recorded. The leg is explicit: "Audit
irreversibility: find every place one wrong tap can make a decision
that cannot be undone, on every persona's side, and flag missing
confirmation or undo." Error recovery is also graded, in the
rendered review's per-state bars: "errors preserve the user's
recoverable input and say whether a retry is safe; disabled
controls say why they are disabled". The limit: the leg's trigger
is a decision that "cannot be undone". Backing out of a
non-destructive act, cancelling a half-finished flow, abandoning
and resuming a multi-step act, and navigation return are named
nowhere in the skill; a flow that can only be exited by completing
it, where completion itself is harmless and reversible, is outside
the leg as written.

BS-11 (harsh critic, orientation): PARTIALLY CONVICTED. Orientation
at the shell level is graded. The navigation-architecture census
leg requires "a label on every item, exactly one item marked
active, and exactly one primary-navigation region per rendered
mode"; the mode-switch leg requires that "the header and navigation
landmarks stay mounted across it"; the keyboard walk requires that
"focus must be visible, and focus must never be entirely hidden".
An operator can therefore be graded as knowing which section they
are in. Orientation inside an act is not graded: no leg asks for
position or progress within a multi-step flow, the current object's
identity held on the face through the act, or what remains to be
done. The nearest text is the form-structure census leg, "a
per-section state summary (set, not set, needs attention) visible
without opening the section", which is form-section state, not
position in a journey. A nine-step count flow with no step
position, no current-line identity beyond the line itself, and no
remaining count passes every orientation-adjacent leg in the skill.

BS-12 (harsh critic, state legibility): NOT CONVICTED. This is the
skill's deepest flow-adjacent grading. The state matrix must be
exercised on every route: "loading, empty (first-use distinguished
from no-results and from unavailable), error, disabled, success,
and permission-denied". The per-state bars grade legibility of
change and confirmation, the exact gap recorded in BS-04: loading
prevents duplicate actions, errors preserve input and state retry
safety, disabled controls state their reason. The empty-state cause
matrix requires cause-specific text for "first use, no results,
cleared, no permission, failed load", and prices "a failed load
rendered as an empty result" as "a status-accuracy failure".
Consistency legs add state vocabulary uniformity across surfaces,
and the hard blocks include "a blank container rendering no state".

BS-13 (harsh critic, completion and dead ends): NOT CONVICTED, with
one naming gap recorded. Journeys are accepted "only by walking it
end to end as each persona the contract names ... performing the
real job ... in a real browser"; "Trigger every relevant control: a
visible signifier is not proof of a handler, and a dead click is
confirmed only by clicking"; severity prices a Blocker as "the task
cannot complete". The naming gap: stranding, an act begun on one
surface and completable on none, the plan's family (c) class "acts
stranded between surfaces", is not a named class in the skill; an
end-to-end walk would ordinarily surface it, but the skill files
findings by named leg and class, and no leg owns cross-surface
continuity as such.

## (b) Coverage table

Rows: flow-quality dimensions. Columns: what each form actually
exercises, from its own text. "Declared loop only" means the measure
exists inside a lane's or persona's named loop and nowhere wider.

| Dimension | Loop plan, sections 5 and 5A | Checkpoint watch cron | Harsh UI critic |
|---|---|---|---|
| Presence (element exists, responds) | Family (b): every chrome and control element must "name its determined real behavior and its operator"; dead or decorative controls are defects | Named only, as family (b) in the four-family list; no test stated | Dead-click sweep in the standing rendered legs; "a dead click is confirmed only by clicking"; every control triggered |
| Completion (path can be finished) | Stage 4 trace tests: find / decide / record / hand off, scored native / detour / impossible, per weighted persona | Named only, via the section 5A pointer | Journeys walked end to end as each persona, performing the real job; Blocker includes "the task cannot complete" |
| Dead ends and stranding | S3 walk convicts the step that "does not exist"; family (c) names dead ends and "acts stranded between surfaces" | Named only, via the section 5A pointer | Dead clicks confirmed by clicking; stranding not a named class (BS-13) |
| Economy of movement | Act counts scored, declared loop only (stage 4; section 3 metric "acts to complete the loop"); family (c)'s wider scope names no measure (BS-01) | No measure, no walk, no unexercised rule for flow (BS-06, BS-07) | Interaction cost counted per task, including re-asked information (BS-08); operator-console profile expressly grades "not on minimising step count" and substitutes no economy measure (BS-09) |
| Orientation (where am I) | No bar; navigation is a theme commitment graded as fidelity to the lane's own claim (BS-02) | Nothing | Shell level graded: exactly one nav item marked active, labels on every item, landmarks persist across mode switch, visible focus. Inside a multi-step act: no leg (BS-11) |
| Reversibility (undo, cancel, back out) | No class; fragments only: "how return works" in a theme definition, T3 correction-by-supersession as one theme's mechanism (BS-03) | Nothing | Destructive acts graded: irreversibility audit, "flag missing confirmation or undo"; error recovery graded. Non-destructive back-out and abandon-and-resume not named (BS-10) |
| State legibility (states and changes readable) | Rendered state graded properly: floor, S7, family (d) with a loaded-state evidence rule. Legibility of change in interaction is a theme claim only (BS-04) | Family (d) evidence rule restated in the cron's own text; the only family the cron binds an evidence rule to | Graded strongly: state matrix, per-state bars, empty-state cause matrix, status-accuracy failures, per-section state summaries (BS-12) |
| Continuity and error recovery (kin) | Family (c) names stranded acts and import-gated first runs; errors "worked, not just shown" is a theme claim, not a test | Nothing beyond the inherited pointer | Errors preserve input and state retry safety; continuity across surfaces not a named class (BS-13) |

Summary of the table: completion, dead ends, and rendered state
legibility are graded by the plan and by the harsh critic, and are
carried by the watch only as labels. Economy is graded by the harsh
critic generally and by the plan only inside a declared loop, and is
expressly de-priced by the harsh critic for operator consoles.
Orientation inside an act and non-destructive reversibility are
graded by no form. Reversibility of destructive acts is graded by
exactly one form, the harsh critic.

## (c) Priced amendments for convicted findings (findings only, none applied)

Prices are stated in each form's own cost terms. The plan prices a
lightweight lane as "one short executor run per lane", the round's
critic as "one fresh-context run over six rendered variants", and
the fold as "one run carrying the round's heavyweight verification
once". The harsh critic prices work as named legs of an existing
run's sweep, census, or journey set. The watch prices detection as
"mechanical and token-light" and grading as the standing leg it
fires.

BS-01 (plan, economy outside the declared loop): add one sentence
class to family (c) in sections 5 and 5A: act counts, on the stage 4
trace method, for the surface's principal undeclared paths, scored
native / detour / impossible on the same scale. Cost: no new seat
and no new run; the traces ride the existing critic run over the
round's rendered variants, extending traces the critic already
executes. Priced as a scope addition inside one critic run per
round, and inside the standing Gemini-critic leg per checkpoint.

BS-02 (plan, orientation): add one family (c) check class, a
where-am-I read on each graded surface: active-location signal,
current-object identity, and, inside a multi-step act, step position
and remaining count, read from the rendered face at phone width
first, on the family (b) and (d) evidence form. Cost: one check
class inside the existing critic run; no new instrument, no new
lane.

BS-03 (plan, reversibility): add one family (c) check class: for
every act the surface offers that changes standing data, the critic
records its exit: undo, correction path, cancel, or back-out, and
convicts an act with no exit and no confirmation as a flow finding
with family (c) standing. Cost: one check class inside the existing
critic run; the acts enumerated are the same acts stage 4 already
traces.

BS-06 and BS-07 (watch, no flow criterion, no flow evidence rule):
add to the cron's grading paragraph the same form of sentence it
already carries for family (d), bound to family (c): the pass walks
the checkpoint's principal flows against find / decide / record /
hand off and counts the acts; a pass whose drives walked no flow
records the family as unexercised in the verdict, never as passed.
Cost: no new job and no new schedule; detection stays mechanical
and token-light, and the grading run it fires carries the walks
inside the standing leg's existing pass. Priced as a paragraph
amendment to one cron body plus the walks inside one grading run
per new or changed checkpoint.

BS-09 (harsh critic, operator-console economy): amend the
operator-console profile to carry one economy figure beside scan
efficiency: acts to complete the persona's primary loop, counted on
the journey leg that already walks it, reported as a measure rather
than a minimisation bar. Cost: one counted measure inside the
existing journey leg of an existing run; no new leg, no new
viewport, no new evidence class.

BS-11 (harsh critic, orientation inside an act): add one census
leg, in the polish census's form, phone-width evidence required as
for every census leg: step position and current-object identity on
every multi-step flow in the contract, the remaining work readable
without leaving the act. Cost: one census leg inside the existing
census, which already runs on every run over the same rendered
surfaces.

BS-10 scope limit and BS-13 naming gap (harsh critic, recorded, not
convicted): no amendment priced as a conviction. For the record,
each would be one clause: the irreversibility leg extended from
decisions that cannot be undone to flows that cannot be exited
except by completion, and a named cross-surface continuity class in
the journey leg. Each is priced, if ever adopted, as a clause
inside an existing leg, not a new leg.

## Closing statement

Flow quality is graded at all, but only in pieces, and no single
form grades the whole of it. The plan grades the loop it declares
and the state on the face; the watch grades flow in name and binds
its only evidence rule to a different family; the harsh critic
grades cost, irreversibility, and state, and then declines to price
steps on the very class of surface this programme builds. The two
dimensions no form reaches, orientation inside an act and
non-destructive reversibility, are the audit's headline blind spots,
followed by the plan's missing economy measure outside the declared
loop.

## Addendum (2026-12-21): BS-14 — inconsistency as a class

Added under the owner's addition to the comparison act
(2026-12-21 10:44 EST): the audit answers for
inconsistency too. Question: does any standing critic leg
census inconsistency as a class — the same act or object
in different forms on different surfaces, one surface
behaving differently across its states, naming drift for
one thing, interaction patterns changing surface to
surface without a behaviour difference, a surface
disagreeing with its neighbours over the same underlying
state — or does every form catch instances one at a time?

BS-14 (all three forms, consistency census): CONVICTED.
No leg in any form censuses inconsistency as a class. The
plan's families grade surface by surface and lane by
lane; family (d)'s census is a census of displays, each
graded on its own face. The watch inherits the families
by label (BS-06) and adds nothing. The harsh critic's
census legs are pattern legs over one face at a time, and
its state matrix grades a surface's states against each
other, not a surface against its neighbours; its
separation and label legs catch drift instances where a
display exhibits them, which is instance-catching in
exactly the sense the question names. The standing proof
is the comparison act's IC-01: a copied empty-state
sentence convicted and cured on one line, standing
verbatim on the other line's five surfaces through six
critic passes, because no pass compares surfaces.

Priced amendment (a finding for the record, not applied):
one cross-surface consistency census leg inside the
existing census runs of whichever form adopts it,
comparing the named forms across the standing face —
empty-state forms, destination labels against surface
titles, population naming in its standings, keyboard
models, and per-width compositions of the same surface.
One leg inside an existing run; no new form, no new pass.
