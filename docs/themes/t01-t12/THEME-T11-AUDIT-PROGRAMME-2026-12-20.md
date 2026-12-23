# T11 Audit Programme

Originated at the round 11 generator commission G11
(its origination pass O11, brought forward), on the
false-negative evidence named in the admission section
below. Reference behavior: programme audit against
records — the audited programme as the surface, its
exposure read from its own records' provenance, and
the finding drilled to the records that carry it. The
behavior is extracted from documents standing in the
local record, named in the extraction; no vendor page
stands anywhere in this record.

## Extraction: the behavior the local record states

- **The audited programmes are named objects.**
  NAMPSOP 10.31 Figure 10.31-2 names the EAF work
  centre's audited programmes (1000 QA, 1200 FOD, 1300
  Tool Control, 2000 METCAL, 2600 TD Compliance, 3700
  Material Control), and the register's fixture set
  serves the programme entity (programmes: PROG-MMP,
  PROG-AUDIT-1031, PROG-INDOCTRINATION, with their
  governing references and contents stated).
- **The Auditor's work is stated as an audit loop**
  (personas record, section 6): audits a programme
  against its records — calibration dues against the
  MMP list, FOD trending, TD kit compliance deadlines,
  shortage-list ageing — on read-only surfaces plus the
  audit views, with workbook exports as the hand-off.
  Its design pressure: records must show their
  provenance (verification status, basis class,
  settled-by) without a second system to check
  against; the audit is where the register's evidence
  discipline pays off or is exposed.
- **The provenance the audit reads is served on every
  row.** The register carries, per item row, basis
  class, verification status, and settled-by as served
  fields. As served in the EAF population: basis class
  held on 1,691 rows, documented on 18, proxy on 18;
  verification status provisional on all 1,727 rows;
  settled-by standing on all 1,727 rows. The proxy
  cluster is named by the records themselves: 11 rows
  of the Geoprobe holding and 7 of the ANALOGUE proxy
  family. The shortfall rows carry the same fields
  (basis class, settled-by) and their own standings.
- **What the audit cannot read is also a served
  fact.** The shortfall rows' need_date stands
  unpopulated on all 50 rows, and the
  calibration_absences table serves no rows in the
  store: shortage ageing by need date and calibration
  dues are not computable from served fields, and this
  theme prices them as standings to state, never as
  figures to fill. A theme that manufactured either
  would convict on the floor.

## What does not transfer, stated before any mapping

The audit records nothing. No persona is offered an
entry act on this theme's surfaces — not the Auditor
(who is read-only by the persona record) and not any
operator persona passing through: a finding is
evidenced and handed off, never corrected in place;
correction belongs to the surfaces that serve the
acts. The audit also does not re-serve the entry
stream: provenance here is read as programme exposure
standings computed from the rows' served fields, not
as a chronology of entries; that read is T3's ground,
and T3's folded elements stand in the running app
unmoved by this theme.

## Mapping onto the tracker objects

| Audit behavior | Tracker object it maps onto |
|---|---|
| The audited programme | A served programme entity (PROG-AUDIT-1031 and its named programmes; PROG-MMP beside it), standing with its governing reference and contents |
| Programme exposure | The programme's records' standings computed from their served provenance fields: counts by basis class and verification status, stated as the fields carry them |
| A finding | An exposure class drilled to its records: the proxy-basis rows, the documented-basis rows, a programme's provisional whole, each record's provenance standing whole (basis, source, verification status, settled-by) |
| Calibration dues / shortage ageing | Stated as not computable on served fields where the fields stand empty (calibration_absences serving no rows; need_date unpopulated), never filled |
| The audit's hand-off | The finding set carried out as a records export in the pack form, its contents equal to the drilled set |

## The five commitments

**1. Organizing interaction model.** The audit
programme is the surface. A session opens onto the
programme set standing as programmes — each named with
its governing reference and its exposure standing
(its records' provenance standings as counts by basis
class and verification status) — and choosing a
programme opens the programme's exposure, not a
register filtered to it.

**2. Navigation behavior.** Programme drill. Programme
to programme in one act; inside a programme, exposure
class to its records in one act, and a record opens
its provenance whole in place (basis, source,
verification status, settled-by, and the record's own
standings); return is to the programme at the exposure
class left, marked. No surface on the build offers an
entry act to any persona; movement is read movement
only. What is never more than one act away: any
programme's exposure, and any exposure class's
records.

**3. Density and rhythm.** The programme set whole on
one screen at desktop working size, every programme
with its exposure counts (the served set is three
programme entities; the audit programmes the persona
record names stand as the priced set's named members
in the form the extract states). At drill level,
records stand at register density with their
provenance fields standing. Rhythm is the audit's:
a sitting works programme by programme to a finding
set; nothing advances the auditor and no state
re-forms under the read.

**4. Feedback and state behavior.** Every standing on
the surface is computed in the build's data path from
the records' own served fields, with the fields
named; a standing the fields cannot compute renders
as not computable, with the empty field named (the
calibration standing, the need-date standing), never
as zero and never as a filled figure. The build is
read-only in fact, not in label: no entry control for
any persona stands anywhere on it, and the hand-off
export carries exactly the drilled finding set, no
record added or dropped.

**5. The work loop optimized.** The QA / Programme
Auditor's audit loop, first: arrive, read the
programme set's exposure, pick the programme, drill
its exposure classes to their records, read provenance
whole, and hand the finding set off as a records
export. Claimed metrics: any programme's exposure read
in 0 acts from the home (the counts stand on the
programme's face); any exposure class's records
reached in at most 2 acts from a cold open; every
standing on the build traceable to named served
fields, with no figure the fields do not carry.

## What it deliberately makes worse

Every operator loop. No weighted persona's act is
native here: the Maintainer, Custodian, Supervisor,
Material Control, Maintenance Control, and Section
Chief all reach their work as detours to the surfaces
that serve them first, and this theme prices that as
its cost — the audit's read is bought with the
operators' absence. Second, live work state: sessions
in flight and the queue's movement are not the audit's
facts, and a persona reading this surface for current
work reads standings, not state. Third, correction:
a finding found here is fixed elsewhere, so the
auditor's loop ends in a hand-off, never in the fix —
the surface states that boundary rather than
softening it. The theme claims no entry act, no
decision act, and no schedule figure the served fields
do not carry (SF2 stands untouched; the uncomputable
standings are stated, as recorded above).

## Build scope for one iteration

Round 11 stages this theme's first build as a
lightweight variant under the amended lane form: the
home act (the programme set standing with its exposure
standings) and three weighted interactions (exposure-
class drill to its records with provenance whole; the
proxy-basis finding drilled as one class; the finding
set handed off as a records export in the pack form),
on served sample data in the tracker's own shapes
through the ports layer or a served fixture extract
stated on the lane record with its coverage, captures
and traces on both populations where the interaction
is population-sensitive. The lane builds its own
chrome off the ports layer. Its finalist build scope,
reached only under loop plan section 7: the complete
audit surface set on the real register, both full
populations, the pack round trip.

## Priced checks (critic-verifiable)

1. Programme exposure read: the served programmes
   stand on the home with their records' basis-class
   and verification standings as served — the EAF
   population's all-provisional verification standing
   stated whole on the face, never smoothed into a
   verified figure.
2. The proxy-basis finding: the register's proxy-basis
   rows (18 in the EAF population, named by their own
   records) reached as one exposure class in at most
   2 acts from a cold open, each record's provenance
   standing whole (basis class, source, verification
   status, settled-by).
3. No-entry census: a document-wide control scan finds
   no entry control for any persona anywhere on the
   build — no form, no act that writes; the audit's
   read-only standing is a build fact, not a label.
4. Hand-off equality: the finding set carried out as a
   records export has contents equal to the drilled
   set (the proxy class as drilled), no record added
   or dropped, in the pack form.
5. Uncomputable standings stated: the calibration
   standing and the shortage need-date standing stand
   on the build as not computable on served fields,
   with the empty fields named; no due figure, ageing
   figure, or zero stands in their place.
6. Traceability: every standing on the home names the
   served fields it is computed from; a standing
   without named fields convicts.

## Admission test, run at G11 (O11)

Axes: organizing interaction model, navigation
behavior, feedback and state behavior, the work loop
optimized. Admission requires difference on at least
two axes against the running app and every admitted
theme, five commitments stated, a named sacrifice, and
priced checks. The commitments, sacrifice, and checks
stand above. The false-negative evidence this theme
originates from (loop plan section 6, source 2): the
QA / Programme Auditor's loop is served first by no
live admitted theme. It was served first by T3 Ledger,
whose line stands rejected at C4 (round 4); the
rejection postdates O3's reading, which recorded the
audit-first loop as claimed by T3, and no later pass
re-opened the source. T3's folded elements stand in
the running app; its home surface does not, and the
auditor reaches audit-first work in no admitted
theme's home. This candidate does not revive T3: its
model is the programme, not the entry, and the
pairwise test below is run against T3's record in
full.

- **Against the running app** (the r10-fold build,
  branch `r10-fold` at `40e77c9`): model differs (the
  audit programme as the surface, against the hold
  board home and its doors); navigation differs
  (programme drill over exposure classes, against
  movement between named surfaces); feedback differs
  (standings computed from provenance fields with the
  uncomputable stated, against surfaces re-serving
  their operational state); work loop differs (the
  programme audit, against the doors' operator loops).
  Four axes. Pass.
- **Against T1 Dispatch Desk:** model differs (the
  programme, against the work queue); navigation
  differs (drill, against queue-advance); feedback
  differs (provenance standings and stated
  uncomputables, against the four-state unit state);
  work loop differs (audit, against the decision
  loop). Four axes. Pass.
- **Against T2 Crib Terminal:** model differs (the
  programme, against the counter); navigation differs
  (drill, against the walk); work loop differs
  (audit, against the transaction loop). Three axes.
  Pass.
- **Against T3 Ledger** (rejected; the nearest theme,
  and the adjacency is recorded in full): model
  differs (the audit programme and its exposure, against
  the entry stream in which every fact is an entry and
  the register, holds, and sessions are views over it;
  this theme's object is the programme's compliance
  standing, which no entry view states); navigation
  differs (programme to exposure class to record,
  against chronological drill from entry to subject to
  the subject's entry history); feedback differs
  (standings computed from the rows' provenance fields,
  with uncomputable standings stated, against
  append-and-supersede semantics in which a correction
  is a new entry and the surface shows both); work
  loop differs (auditing a programme against its
  records to a finding set, against reading provenance
  as entry lineage — T3's priced checks were the
  divergence case worked as parallel entries and a
  pack's lineage read as a ledger; this theme's are
  the exposure read, the proxy finding, and the
  hand-off's equality). Four axes. The sacrifice names
  the adjacency from the other side: this theme does
  not re-serve the entry stream at all. If a critic
  later convicts this pair under S10 on a rendered
  build, the conviction amends both records under the
  loop's standing rule. Pass.
- **Against T4 Field Card:** model differs (the
  programme set, against the singular as home);
  navigation differs (drill, against card-advance);
  work loop differs (audit, against the Maintainer's
  at-the-gear loop). Three axes. Pass.
- **Against T5 Shadow Board:** model differs (the
  programme, against one container's slot grid);
  navigation differs (drill, against
  container-to-container); feedback differs (provenance
  standings, against hole-filling as the confirming
  act); work loop differs (audit, against completeness
  and staging). Four axes. Pass.
- **Against T6 Grammar Refusenik** (staging pool,
  owner-gated): model differs (a home, the programme
  set, against no home and a query surface); navigation
  differs (drill, against formulation). This theme does
  not argue against the locked grammar: the programme
  is an aggregate form and the record its singular, so
  the aggregate/singular movement stands; no owner
  milestone-2 pricing attaches. Pass.
- **Against T7 Console:** model differs (the programme
  set as the surface, against the role-scoped shell and
  its destination model — T7's scopes serve operators
  through destinations; this theme has no destination
  and no scope, its one read standing for every
  reader); navigation differs (programme drill,
  against grouped destination movement); feedback
  differs (provenance standings, against staged sheets
  and served nav values); work loop differs (audit,
  against operation). Four axes. Pass.
- **Against T8 Docket** (staging pool, gated): model
  differs (the audit programme, against the docket of
  undecided matters); navigation differs (drill,
  against call order); work loop differs (audit to a
  finding set, against the decision sitting). Three
  axes. Pass.
- **Against T9 Common Picture:** model differs (the
  programme set, against the spatial picture);
  navigation differs (drill, against spatial movement
  and radials); work loop differs (audit, against
  orientation and locate). Three axes. Pass.
- **Against T10 Task Card** (admitted at this same
  pass): model differs (the programme, against the
  maintenance event); navigation differs (programme
  drill, against procedure-order advance); feedback
  differs (provenance standings computed from record
  fields, against requirement standings from the
  event's three quantities); work loop differs (the
  audit, against the event worked end to end). Four
  axes. Pass.

The remaining G-prefixed candidates are unadmitted and
are not run against, per the catalog's standing rule.

**Verdict: admitted** to the catalog as an originated
theme, taking the next free local number after T10,
T11, and standing in the staging pool. It stages at
round 11 under the amended lane form as lane L11.2, in
the same act that records this admission (round 11's
staging record). No owner milestone attaches: the
theme contradicts no locked grammar, and its
read-only standing is the persona record's own
statement of the Auditor's surfaces.

## Lineage

Originated at O11 (the round 11 generator commission
G11's origination pass, brought forward from the
cadence slot), from the false-negative evidence named
in the admission section: the audit-first loop left
served first by no live theme at T3's rejection. Not
seeded from the local seed set and not drawn from the
G-pool. Not a revival of T3: T3's rejection stands,
its record stands whole, and this theme's model,
navigation, feedback, and loop were tested against
that record above and differ on all four axes; if the
rendered pair convicts under S10, the loop's standing
rule amends both records on that evidence.
