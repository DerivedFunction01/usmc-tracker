# T25 Transcription Intake

Originated at the round 12 origination pass O12 (the
round 12 generator commission G12), from the I/O
behavior gap register's IO-01 (transcription intake as
a propose-and-confirm loop, owner commission
2026-12-20). Reference behavior: the register's own
field analysis of the transcription paths in use today
— a photographed count sheet or pasted notes text
turned into values by hand or by AI with none of the
controls this theme prices — crossed with the ERP
staged-import form (row-level rejection, staged
landing) the register cites as the import-side analog.
No product's look stands anywhere in this record; the
behavior is extracted from the register's evidence
and the staged-import documentation it cites.

## Extraction: the behavior the evidence states

- **Machine reading lands as proposals, never as
  counts.** A photographed sheet or pasted notes text
  produces per-cell proposed values, each with its
  confidence and its region of the source artifact;
  nothing becomes a count by being read.
- **Confirmation is a risk-ordered queue.** The human
  works proposals in risk order — low confidence,
  high consequence first — not in sheet order; blanks
  must be confirmed as blank, because blank is the
  value naive transcription fills.
- **Validation is verbatim.** Normalization, merging,
  and blank-filling are mechanically rejected: the
  register's digit-variant part numbers (`MS9513-344`
  beside `3595AS635-1`, the register's own rows) are
  the acceptance test — a reading that "corrects" one
  into the other is refused, not thanked.
- **Disagreement is a standing, not an error.** A
  second reading that differs opens a disagreement
  queue; both readings stand until a human
  disposition joins them. An explicit illegible state
  exists and is a value, not a failure.
- **Paste is labelled presence-only.** Notes text
  mentions what it mentions; unmentioned rows land as
  nothing — never as zero, never as not-found.
- **Provenance is full-chain.** Every AI-assisted
  record carries the counter, the artifact, the
  reading instrument, and the confirmer.

## What does not transfer, stated before any mapping

The reading instrument itself (a camera pipeline, an
AI reader) is not built by a lane and is not this
theme's claim: the theme's surface begins where a
reading exists — a set of proposals over an artifact —
and its data leg at variant weight is a fixture
reading over a real count artifact (a photographed
count sheet of a served scope, its proposals composed
in the register's stated form), stated on the lane
record. Confirmed proposals land as count entries
through the served session acts; an unconfirmed
proposal lands nowhere. The theme designs no session
scope (SF5 untouched: intake over an unscoped item
states that standing) and no decision act (SF2
untouched).

## Mapping onto the tracker objects

| Intake behavior | Tracker object it maps onto |
|---|---|
| The source artifact | A photographed count sheet or a pasted notes text, standing as the intake's evidence |
| Per-cell proposal | A proposed value for one session line, with confidence and artifact region |
| Risk-ordered confirmation queue | Proposals ordered by confidence and consequence; the confirmer works the queue, not the sheet |
| Blank confirmation | A blank cell confirmed as blank standing as not counted, never filled |
| Verbatim validation | A proposal that normalizes, merges, or fills is rejected at intake with its ground |
| Double-read disagreement | Two readings of one cell standing as a disagreement until a human disposition joins them |
| Illegible state | A cell standing as illegible, a value the confirmer can confirm as such |
| Presence-only paste | Notes proposals covering mentioned rows only; unmentioned rows standing as untouched |
| Full-chain provenance | Counter, artifact, reading instrument, and confirmer standing on every confirmed record |

## The five commitments

**1. Organizing interaction model.** The confirmation
queue over proposals is the surface. A session opens
onto the artifact and its proposals standing as
proposals — the intake's objects are readings, not
records — and the model's claim is that transcription
is an adjudication over machine readings, not an
entry act.

**2. Navigation behavior.** Risk order, not sheet
order: the queue advances by confidence and
consequence; a proposal opens its artifact region
and its session line in place; the disagreement
queue is one act from any standing. Return is to the
queue at the proposal left. What is never more than
one act away: the source artifact, whole, and the
line a proposal would land on.

**3. Density and rhythm.** The queue stands at
register density over the intake's proposals, risk
first; an artifact region stands at readable size
when its proposal is worked. Rhythm is priced by
risk: high-confidence, low-consequence proposals
confirm in a glance-stream; the queue's tail is
slow, deliberate, and small by construction.

**4. Feedback and state behavior.** A proposal's
state is its reading standing: proposed (with
confidence), confirmed (landing as a count through
the served acts), rejected (with its verbatim
ground), disagreed (two readings standing), or
illegible (confirmed as such). Nothing lands by
default, by timeout, or by the queue emptying: an
unworked proposal at close stands as unworked, and
the intake's record states how many. A confirmed
blank stands as not counted. The artifact never
leaves the face of its proposals — a value without
its region is not confirmable.

**5. The work loop optimized.** The transcription
loop of the Maintainer and the Tool Room Custodian,
first: the count taken on paper or in notes — the
capture methods the field actually uses — lands
through a confirmation pass that makes its output
evidence instead of a second error source, priced so
the glance-cost falls where the risk is. Second,
QA's: full-chain provenance on every AI-assisted
record makes the intake auditable as a class.
Claimed metrics: every landed count standing with a
named confirmer and its artifact region; zero counts
landed unconfirmed; the digit-variant acceptance
pair (`MS9513-344` / `3595AS635-1`) never merged by
any act on the build.

## What it deliberately makes worse

The speed of naive paste, entirely: every AI-read
value costs a human glance, priced by risk order,
and a clean sheet still pays a confirmation pass a
manual re-type would not need. The intake also
cannot help a count that was wrong on the paper —
it makes transcription faithful, not counting true
(that is T12's ground, and the two themes are
adjacent, not merged). And the artifact must be
kept: storage and handling of photographed sheets is
a cost this theme imposes on every intake it serves.

## Build scope for one iteration

Round 12 stages this theme's first build as a
lightweight variant under the amended lane form: the
home act (one intake standing whole — its artifact,
its proposals with confidence and regions, its queue
in risk order) and three weighted interactions
(confirmation of proposals in risk order, a blank
confirmed as blank among them; a verbatim rejection —
the digit-variant pair refused its merge — and a
double-read disagreement standing for disposition;
the close, with unworked proposals standing counted
and named and confirmed values landed through the
served session acts), on a fixture reading over a
real count artifact for a served scope, captures and
traces on both populations where the interaction is
population-sensitive. The lane builds its own chrome
off the ports layer. Its finalist build scope,
reached only under loop plan section 7: the complete
intake surface set on the real register, both full
populations, the pack round trip.

## Priced checks (critic-verifiable)

1. Nothing lands unconfirmed: a scan of the landed
   counts against the intake record finds every one
   with a named confirmer; an unworked proposal has
   landed nowhere.
2. Risk order: the queue's order recomputes from
   confidence and consequence in the trace; sheet
   order appears nowhere as the working order.
3. Blank as blank: a confirmed blank stands as not
   counted on the landed session; no blank anywhere
   in the intake stands filled.
4. Verbatim: the digit-variant pair stands as two
   lines after intake; a proposal merging or
   normalizing them is rejected with its ground
   standing on the intake's face.
5. Disagreement stands: two differing readings of
   one cell stand as a disagreement with both
   readings whole until a named human disposition;
   neither is averaged or silently preferred.
6. Presence-only paste: a notes intake lands
   proposals for mentioned rows only; unmentioned
   rows stand untouched on the session, never as
   zero and never as not-found.
7. Provenance: every confirmed record carries
   counter, artifact, reading instrument, and
   confirmer; a record missing any stands as a
   defect on the build's face.

## Admission test, run at O12 (G12)

Axes as in section 3. The evidence: I/O register
entry IO-01, carrying its structural-difference
pre-test sketch (interaction model, feedback state,
and work loop differing), cited from the register as
the G12 brief prices — and the test run here in full,
in the standing form, against the running app and
every admitted theme. The loop it serves first — the
transcription moment, where field capture becomes
register evidence — is served by no admitted theme:
every admitted entry surface takes its values from
the person entering them, and none adjudicates a
machine's reading of an artifact.

- **Against the running app** (`r10-fold` at
  `40e77c9`): model differs (the confirmation queue
  over proposals, against the hold board home and
  its doors — the running app's photo act attaches
  evidence to an item and reads nothing); navigation
  differs (risk order, against movement between
  named surfaces); feedback differs (per-cell
  confidence, disagreement standing, verbatim
  rejection, against served standings per surface);
  work loop differs (read, propose, confirm, land,
  against the doors' loops). Four axes. Pass.
- **Against T1 Dispatch Desk:** model differs (a
  queue of readings awaiting confirmation, against
  a queue of work units — T1's queue holds work to
  do; this queue holds claims to judge, and its
  acts land counts, not assignments); feedback
  differs (confidence and disagreement, against
  four-state unit state); work loop differs
  (confirming an artifact's reading, against
  dispatching). Three axes. Pass.
- **Against T2 Crib Terminal:** model differs (the
  intake, against the counter — the counter's counts
  are entered by the counter at the line; here the
  values arrive already read and the work is
  judging them); navigation differs (risk order,
  against the location-order walk); work loop
  differs (transcription adjudication, against
  custody transactions). Three axes. Pass.
- **Against T3 Ledger** (rejected): model differs
  (proposals over an artifact, against the entry
  stream); feedback differs (confidence standings,
  against lineage); work loop differs (confirming
  readings into counts, against reading entries).
  Three axes. Pass.
- **Against T4 Field Card:** model differs (the
  intake queue, against the singular); navigation
  differs (risk order, against card advance); work
  loop differs (transcription, against identify and
  read). Three axes. Pass.
- **Against T5 Shadow Board:** model, navigation, and
  work loop differ (the intake, against one
  container's grid and its completeness read).
  Three axes. Pass.
- **Against T6 Grammar Refusenik** (owner-gated):
  model differs (a home, the queue, against no home
  and a query surface); feedback differs (confidence
  and verbatim rejection of readings, against
  accept-or-refuse of formulations — T6 parses what
  a person types; this theme judges what a machine
  read, and its verbatim rule refuses the reading,
  not the person); work loop differs (confirming,
  against querying). Three axes. Pass.
- **Against T7 Console** (the nearest on the staging
  axis; the adjacency is recorded): model differs
  (T7 stages a person's own edits against a live
  base and blocks the commit when the base moved;
  this theme confirms a machine's proposals against
  an artifact that cannot move — its conflicts are
  disagreements between readings, not divergences
  from a base); feedback differs (confidence,
  risk order, and disagreement standing, against
  stale-base blocking); work loop differs (intake
  adjudication ending in counts landed through the
  served session acts, against staged editing ending
  in a commit). Three axes. Pass.
- **Against T8 Docket** (gated): model differs (a
  queue of readings, against a docket of undecided
  matters); work loop differs (confirming a reading
  is not deciding a matter — the confirmed value
  lands as a count, and no disposition on any
  register item is taken); feedback differs
  (confidence, against dispositions). Three axes.
  Pass.
- **Against T9 Common Picture:** model, navigation,
  and work loop differ (the intake queue, against
  the spatial picture). Three axes. Pass.
- **Against T10 Task Card:** model differs (the
  intake, against the event and its bill);
  navigation differs (risk order across an artifact,
  against procedure order inside an event); work
  loop differs (landing a count taken elsewhere,
  against staging and reconciling the event's own
  requirements). Three axes. Pass.
- **Against T11 Audit Programme:** model differs (an
  entry surface over readings, against the read-only
  programme set); feedback differs (confidence
  standings over proposals, against provenance
  standings over records); work loop differs
  (confirming counts into the register, against
  auditing what stands there). Three axes. Pass.
- **Against the same-pass admissions:** nearest is
  T12 Count Tribunal (both serve the count's
  evidence): model differs (the tribunal's counter
  enters blind at the gear; this theme's confirmer
  judges a machine's reading of an artifact after
  the fact — different moments, different objects);
  feedback differs (tolerance classes over entered
  counts, against confidence over read ones); work
  loop differs (count, gate, recount, post, against
  read, propose, confirm, land). Three axes. The
  pair is recorded as adjacent in both records: the
  tribunal makes the count independent evidence at
  capture; the intake makes the transcription
  faithful after capture. Against every other
  same-pass admission the objects are disjoint and
  at least three axes differ from each. Pass.

**Verdict: admitted** to the catalog as an originated
theme, taking the next free local number, T25,
standing in the staging pool. It stages at round 12
as lane L12.2. No owner milestone attaches.

## Lineage

Originated at O12 from I/O register entry IO-01, on
the register's field analysis of the transcription
paths in use and the ERP staged-import form it cites.
Not a revival and not drawn from the dossier; its
sibling in the register, IO-02, stands originated
with it as T12 from the dossier's DS-1, the same
loop in two sources, recorded in both records.

## Amendment pointers

- 2026-12-20 — Strengthening (evidence): the intake
  artifacts are standardized forms with published
  layouts, so a reading's proposals compose against a
  known field contract rather than a free sheet.
  Pointer: `ooma-visual-dossier.md` section 6.
- 2026-12-20 — Strengthening (evidence): the period's
  identifiers are pre-keyed in a reserved block, so a
  proposal arrives with an identifier to match
  verbatim, this theme's own validation form.
  Pointer: `ooma-visual-dossier.md` section 6.
- 2026-12-20 — Correction (framing): intake is
  period-first, not artifact-first; proposals belong
  to a declared period that closes on a
  reconciliation. Pointer: `ooma-visual-dossier.md`
  section 6; designed form: `downtime-feature-plan.md`
  D-4.
- 2026-12-20 — Correction (rule): confirmation
  carries a segregation rule this record does not
  state (the confirmer is never the action's
  originator; the maintenance and material legs are
  confirmed by their own sides). Pointer:
  `ooma-visual-dossier.md` section 6; candidate
  OC-D2.
