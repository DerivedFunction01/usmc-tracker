# OOMA Visual Dossier — Hunt Record, UX Read, and Restriction-Off Ideation

Generator input, originated 2026-12-20 under the owner's direction
(OOMA as a model source, widened past his named examples; the
visual record specifically hunted because the NAMP's text gives
only the general idea). Every claim below cites a tree node in
`ooma-tree.md`; every tree node cites its evidence in
`../ooma-visual/MANIFEST.md` (OV-nn). Inference is marked
[inference]. Evidence gaps are the tree's closing list and are
not filled here.

## 1. The hunt record

Searched 2026-12-20: screenshots and screen captures; training
video (YouTube, DVIDS, public Navy/Marine channels); user guides
and quick-reference material; slide decks; vendor and program
pages; NPS/DTIC theses and reports with figures; study material
derived from the courses (flashcards, Jeopardy sets, NAVEDTRA
training text). Public sources only; nothing gated was obtained
or worked around.

**Obtained and held** (12 items, `ooma-visual/`): the NAMP's own
NALCOMIS chapter and O-level documentation chapter (OV-01, OV-02,
owner-held copies of the public instruction) with the Work Order
Form facsimile rendered from them (OV-03, OV-04); the rollout
article in the Naval Safety Center's *Mech* with its workstation
photograph (OV-05…OV-07); the 2004 CNAL implementation deck
(OV-08, OV-09); two NPS studies (OV-10, OV-11); a current
Aviation Maintenance Advisory documenting a workflow the software
cannot express (OV-12). Reference-read: course-derived study sets
and training text (OV-13…OV-15) and the 1997 MMCO critique
(OV-16).

**The headline negative finding**: no public artifact shows an
OOMA screen being operated. No screenshot with legible UI, no
screen-capture video (NH-03). The actual user guides — the End
User Manual and Desk Top Reference Guides that would show every
screen — are named in the NAMP and the training text but are not
public (NH-01); the courseware is CAC-gated (NH-02). What the
public record holds instead is the system's *paper twin* (the WO
form facsimile, tree node 2.3.2), its *doctrine* (OV-01, OV-02),
its *sales and rollout account* (OV-05, OV-08), and its *failure
record* (OV-10, OV-12, OV-16). The tree is built so that this
shape is visible: the deeper a node sits toward an actual screen,
the more likely it carries an evidence gap on its face.

## 2. The UX read

**Screen model.** OOMA is a subsystem-partitioned forms
application: seven subsystems plus an ad hoc utility (tree §2–§9),
entered through one sign-on whose SMQ pre-decides which screens
and which fields a user may touch (node 1.1). Inside Maintenance,
everything starts from a VED — one display per equipment class
(Aircraft, SE, ALSS, MME, Uninstalled), each the electronic
successor of a physical pocket board (node 2.1). The unit of work
is the Work Order, and the WO is a *form* in the strict sense:
the held facsimile (node 2.3.2) is a dense grid of coded fields
over two narrative blocks. [Inference: the screen is the form;
the form's facsimile is published in the NAMP precisely because
the screen and its print are one object.]

**Navigation.** Menu descent by subsystem, then by equipment
class (the VED), then by query (Active Work Order Query, node
2.1.1) to the individual WO. There is no held evidence of
cross-links that skip the descent — no global search result, no
jump from a part to its work orders; the ad hoc utility (node 9)
is the only cross-cutting door, and it is a report builder, not a
navigation surface.

**Density and field discipline.** The WO carries ~40 coded
fields, most of them code-valued (Type WO, WUC, Trans, M/L, EOC,
Action Taken, Mal Code, Disc Code), each code set governed by an
appendix (node 2.3.2, OV-04). Identity is positional and
composite: the JCN's 9 characters encode organization, Julian
day, and serial (node 2.3). Discipline is enforced by pre-fill
(the system fills what it already knows: TEC, BUNO, T/M, MODEX,
received date/time) and by save-blocking required fields (work
center, discrepancy, initiator, up/down status) (node 2.3).
Free text exists in exactly two places: discrepancy and
corrective action. Everything else is a code, a stamp, or a
signature.

**Workflow enforcement points.** Approval is a state change with
side effects: Maintenance Control's approval assigns the JCN and
posts the WO to the AADB and the workload report in the same act
(node 2.3.1). Sign-off is a four-name chain (initiator, corrected
by, inspected by, Maintenance Control), each name posted by an
authorized login (node 11.1). Labor truth is enforced by
exclusion: a worker can be in work on only one job at a time
(node 2.4). Readiness truth is enforced by computation: SCIR is
derived from WO data, so the numbers a command reports are the
numbers the work produced (node 2.5). And the system's limits are
enforced on the users instead: when a workflow cannot be
expressed (node 2.3.4), the fleet invents a paper-shaped
workaround inside the system — a dummy work order, hand-carried
cross-references, a deletion — and the workaround, not a fix, is
what gets standardized by advisory.

**Print and form outputs.** Print is a first-class output, not
an export afterthought: the WO prints as its own form (node
10.2), the VED report set is a print catalogue (node 10), the
AADB summary tab exists to view *and print* per-aircraft data
(node 5.1), and the contingency for system-down is a printed log
(node 10.3). Reports are tabular and text-only; the held record
contains no graphical report and no what-if surface (node 10.1).

**Known weaknesses, as visible in the evidence.** (a) All data
entry is manual, so the system's ceiling is entry timeliness and
accuracy (OV-16, stated in 1997 and structurally unchanged in the
2024 NAMP). (b) The two configurations disconnect on deployment
and the requisition leg degrades to fax/email/telephone (node
0.2). (c) Expressiveness gaps are closed by user workaround, not
by the software (node 2.3.4, dated 2026 — current, not legacy).
(d) Dual documentation persists at the seams: hardcopy WO
signatures beside electronic ones (node 10.2), the physical board
beside the VED at rollout (node 0.1). (e) One subsystem slot
ships reserved-and-empty for two decades (node 8) — the system's
own map admits an unfinished room. (f) [Inference] A ~50-type
form zoo (node 2.3.3) means the documentation burden scales with
the taxonomy: every new maintenance shape needs a new form
definition before it can be recorded at all.

**Work loops imposed.** *Maintainer*: receive work from the VED
or workload report → open the WO → work → return to a terminal
to record hours, codes, and narrative → obtain CDI inspection →
sign. The loop's tax is the return trip: nothing is recorded at
the aircraft, everything is recorded at the workstation, after.
*Material controller*: watch requisitions ride the (H-Z) table
on other people's work orders (node 3.2) and the mid-tier leg to
I-level (node 3.1); expedite by telephone when the leg or the
part fails; the controller owns no object of their own in the
system — material state is a section of the maintenance record.
*Supervisor / Maintenance Control*: monitor the VED → approve
(creating the JCN and the AADB entry) → set priorities the VED
tracks → reconcile work-center boards against their own daily
(node 11.2) → sign. The supervisor's loop is approval and
reconciliation, both of which are acts the system makes them
perform by hand on data the system already holds.

## 3. Against the NAMP-only picture

The NAMP's text alone suggests a *documentation system*: its
chapters are procedures, field lists, and responsibilities, and a
reader pricing OOMA from the text expects a records tool with
reports. The visual and documentary evidence corrects that in
four places. First, the center of gravity is a *display*, not a
form: the VED is the starting point for all maintenance reporting
and the thing managers are trained on first (nodes 2.1, 5) — the
NAMP mentions VEDs inside a chapter on queries and reports, which
understates them. Second, the enforcement is *behavioral*, not
clerical: one-worker-one-job and computed SCIR are constraints on
people, boasted about as such at rollout (nodes 2.4, 2.5); the
text presents the same facts as data procedures. Third, the
system's age shows not in its look but in its *seams* — the
deployed disconnect, the dummy-WO workaround, the reserved-empty
subsystem (nodes 0.2, 2.3.4, 8) — none of which a NAMP reader
would predict, because the NAMP describes the system as it is
supposed to be used. Fourth, print is load-bearing (node 10):
the text's form facsimiles look like documentation of the system,
but the evidence says the printed WO, the printed reports, and
the printed contingency log are part of the system's operating
surface, not its appendix.

## 4. Ideation (a) — what is missing in OOMA that a successor anticipates

Each idea: behavior, persona served, the tree node it answers.

- **A1. Record at the point of work.** Capture on a device at the equipment (the count, the removal, the discrepancy) that becomes the record when confirmed, ending the return-trip-to-a-terminal loop. Serves: Maintainer. Answers: §2 work-loop tax; node 0.1 (workstation-bound entry).
- **A2. Material as a first-class object.** Requisitions, turn-ins, and custody with their own records and states, not a table riding on a work order. Serves: Material Controller/Custodian. Answers: node 3.2. (This is the tracker's own SF8/SF6 ground, arrived at independently from the incumbent's evidence.)
- **A3. Offline-first, sync-when-able.** The record keeps working disconnected and reconciles on reconnect, with the disconnection itself a visible state, never a silent fallback to fax and phone. Serves: all personas, expeditionary first. Answers: node 0.2.
- **A4. Expressiveness without a form zoo.** A new maintenance shape is recordable by composing governed fields, not by waiting for a new form definition and a client update. Serves: Maintainer, QA Auditor. Answers: node 2.3.3, node 8.
- **A5. Workarounds as defect telemetry.** When users must create dummy records to express real work, the system detects the pattern (duplicate parents, hand-carried cross-references) and surfaces it as a named system defect with a count, instead of the fleet standardizing it by message traffic. Serves: Supervisor, programme itself. Answers: node 2.3.4.
- **A6. The discrepancy book as a generated view, not a posting target.** Approval should not be the act that *creates* the book entry; the book is a view over work-order state, always current, nothing to post into. Serves: Maintenance Control. Answers: node 2.3.1.
- **A7. Reconciliation that runs itself.** The daily board-versus-control verification is a diff the system computes and presents for exception-handling, not a comparison two humans perform by eye. Serves: Supervisor. Answers: node 11.2.
- **A8. Provenance on every number.** A readiness figure carries its derivation (which work orders, which stamps) one act away, because the figure is computed — OOMA computes SCIR but presents the number bare. Serves: QA Auditor, Supervisor. Answers: node 2.5, node 10.1.

## 5. Ideation (b) — restrictions assumed off (Python, computer use, automation present)

The owner's named form: the machine has Python, general computer
use, and automation. Each idea states its mechanism and its
integrity-floor check (no invented data; non-computable never
zero; provenance visible).

- **B1. Scripted form filling, user as the switch.** A Python driver fills OOMA-class forms from the tracker's served records (the field lists in OV-04 are the contract), pausing at each signature block for the accountable human to sign in their own login. The machine types; the human attests. Floor: holds — every value comes from a served record with its lineage; nothing is attested by the script.
- **B2. Computer-use agent on the transcription legs.** A computer-use agent performs the back-fit class of work (node 11.3): reading the paper contingency log (node 10.3), count sheets, and turn-in documents, and keying them into the system of record, with each keyed record carrying its source image and a per-field confidence the human confirms on exceptions only. Floor: holds in propose-and-confirm form (the tracker's IO-01 shape); **refused** in unattended form — an agent that posts unconfirmed transcriptions invents data at the illegible fields, which is exactly the floor's failure case.
- **B3. Continuous reconciliation daemons.** Python jobs that never sleep on the supervisor's loop: VED-versus-book diffs (A7), requisition aging against the (H-Z) table's own date fields, high-time components approaching removal (the Component Removal Due report, node 10, run as a watch instead of a print). Exceptions surface; the human decides. Floor: holds — a watch reports served values and names non-computable ones as non-computable; it never fills a missing date with an estimate.
- **B4. Generated outputs the incumbent cannot produce.** From the same served data: the printable count packet designed for handwriting and photo return, the inspector packet, per-kit completeness views — outputs OOMA's fixed report catalogue (node 10) has no slot for. Floor: holds — generation is over served records; a field the source does not carry renders as its absence, not a zero.
- **B5. The workaround detector, automated.** A standing analysis over work-order data that finds dummy-parent patterns, deleted-after-completion records, and MCN cross-references typed into narrative fields, and files them as system-defect evidence with counts (A5, mechanized). Floor: holds — detection reports patterns in held data; it names no intent it cannot compute.
- **B6. Natural-language ad hoc, compiled to the query.** The ad hoc utility's field grid (node 9) gains a front door: a maintainer asks in words, the system compiles the question into the governed field set and *shows the compiled form* before running it, so the query that ran is the query on record. Floor: holds only in the compiled-and-shown form; **refused** as free-form answer generation over the data — an answer whose derivation is not shown is provenance-invisible by construction.
- **B7. Photo-to-record for the form zoo.** A completed paper WO (the form in OV-03 is a stable, published layout) is photographed; fields extract against the known layout; the result lands as a proposed record keyed to the image, confirmed by its signer. Floor: holds in propose-and-confirm form; refused unattended, same basis as B2.

## 6. The downtime paper trail — the tracker's price

OOMA has a paper trail when it is down, and the trail is not
improvised: it is a governed procedure with its own forms, its
own identifier namespace, its own intake discipline, and its
own closing verification (tree §12; OV-02 §15.4, OV-17 §8.6.5,
OV-18 §16.1.2.2, OV-23). This section prices what that evidence
carries for the tracker. The feature itself is designed and
planned in `downtime-feature-plan.md`; this section is the
evidence-side statement the generator originates from.

### (a) The behavior set a successor carries for its own downtime

- **DT-1. The down state is a declared act, not an absence.**
  A named authority decides and records the period's opening
  (Maintenance Control at O-level, the MMCO/Supply Officer at
  I-level), with its severity class and expected duration
  stated; the SA's downtime logbook is the system's own record
  that the period happened (tree nodes 12.1). Serves:
  Supervisor, System Administrator. The tracker form: a
  downtime period is a first-class record with a start, a
  scope, an authority, and a class — the surfaces show the
  period standing, not a blank where the system was.
- **DT-2. The system generates the paper it will run on.**
  The paper substitutes are the screens' own forms (Figure
  15-1 WO, Figure 15-2 VIDS/MAF) plus the period's register
  (the Contingency JCN Log) and the material documents (the
  DD 1348 family) — printed from the same data the screens
  carry, pre-filled with what the system already knows
  (tree nodes 12.2, 12.2.1). This is the output-forms class
  the register already carries (IO-23's count packet is its
  count-side member); the downtime evidence widens the class
  from count sheets to the whole period packet. Serves:
  Maintainer, Material Controller.
- **DT-3. The paper period runs as a period.** Identifiers
  minted on paper come from a reserved, recognizable block
  (contingency JCN serials 900–999, ranges dictated per work
  center against duplication); copies distribute by rule so
  the paper itself is auditable (work center, QA, the
  hardcopy ADB); the register is the period's spine
  (tree nodes 12.2.1, 12.2.2). Serves: Maintenance Control,
  QA Auditor.
- **DT-4. Back-fit is a segregated intake act, not data
  entry.** A named team, not the work's originators, keys the
  period; maintenance and supply never key each other's
  legs; access during back-fit is controlled and monitored;
  entry is ordered (one work center at a time, a stated
  sequence) and chronological for logbook material
  (tree nodes 12.4, 12.4.1, 12.4.2). Serves: the back-fit
  team (DBA/analyst persona), Material Controller.
- **DT-5. The period closes on a stated reconciliation.**
  Named roles validate the restored state against the paper
  (workload reports against the ADB, material status against
  the AWP forms, flight data against the summary), the
  affected modules are verified whole, and only then do
  normal operations resume; the paper is retained on a stated
  schedule after closing (tree node 12.5). Serves:
  Supervisor, Logs and Records, QA Auditor.

Where this evidence touches records that already stand: it
**strengthens T25 (Transcription Intake)** in two places —
the intake artifacts are standardized forms with published
layouts (OV-03, OV-20), so a reading's proposals can be
composed against a known field contract rather than a free
sheet; and the period's identifiers are pre-keyed in a
reserved block, so a proposal arrives with an identifier to
match verbatim, which is T25's own validation form. It
**corrects T25's framing** in two places — T25's intake is
artifact-first, and the downtime evidence says intake is
period-first: proposals belong to a declared period that
closes on a reconciliation (DT-1, DT-5), not to a loose pile
of sheets; and T25 names a confirmer without a segregation
rule, where the evidence's rule is explicit (the originator
never keys their own forms; the legs never cross). Both
corrections stand as pointers for T25's next amendment, in
`downtime-feature-plan.md`; IO-01's register entry gains the
same two pointers, and the plan names them. This dossier
edits neither record.

### (b) The discrepancy classes, restated as reconciliation requirements

The procedure names its failure classes by the machinery it
builds against them (tree node 12.4.3). Restated as
requirements on the tracker's back-fit act, each checked
against the integrity floor:

- **DC-1. Duplicate identifier.** A paper-minted identifier
  collides with a system-minted one at intake. Requirement:
  identifiers minted in the period come from the period's
  reserved block and are checked against the register whole
  before any lands; a collision surfaces as a conflict
  naming both records. Floor: holds — no renumbering in
  silence, because the identifier is the provenance.
- **DC-2. Twin record.** The paper action's subject already
  stands in the system (keyed before the failure, or keyed
  twice in back-fit). Requirement: a proposal whose subject
  already exists is a conflict to surface, never a silent
  overwrite and never a silent skip; the disposition joins
  the two on the record (the incumbent's own delete form is
  "Duplicate WO, refer to MCN …", OV-01 §13.2.2.2n). Floor:
  holds — both records stand until a human joins them.
- **DC-3. Sequence and logset error.** Entry out of
  chronological order, or flight data applied to the wrong
  logset — the class the NAMP's back-fit caution names
  outright. Requirement: intake enforces the period's
  sequence per subject and states the target set on the
  proposal's face before confirmation. Floor: holds.
- **DC-4. Stale-snapshot divergence.** The paper copies the
  period ran on were printed before it (shift-start
  snapshots), so paper state and restored state diverge in
  both directions. Requirement: closing validation compares
  the restored state against the period's register and
  names every divergence; a divergence is a finding, not an
  auto-correction. Floor: holds — the paper is evidence of
  what was believed, the system of what stands; neither
  overwrites the other silently.
- **DC-5. Orphan material documents.** Document numbers on
  the board with no electronic twin, and the inverse.
  Requirement: orphans are held in a named suspense state
  until the period's intake completes (the incumbent's own
  disposition), then dispositioned on the record; an orphan
  is never dropped to make the counts agree. Floor: holds —
  an unreconciled document is a stated standing, not a zero.
- **DC-6. Illegible or incomplete paper.** The preventive
  rule is ink and legibility; the failure disposition is the
  held text's gap (tree gap 7). Requirement, priced from the
  floor rather than from OOMA: an unreadable field lands as
  illegible, a stated value in T25's form — never estimated,
  never carried from a neighboring field. Floor: this class
  *is* the floor's case.
- **DC-7. Lost or unaccounted forms.** Copy distribution
  makes a missing copy detectable. Requirement: the period's
  register accounts for every form the period minted; a form
  in no copy and no register line is a named gap on the
  closing reconciliation. Floor: holds — absence is stated,
  never read as "nothing happened."
- **DC-8. Cross-boundary duplication.** Transfers and
  receipts caught up on both sides during the window
  duplicate log sets (the text's named watch) and
  cannibalizations taken during downtime return as the
  hardest back-fits (the text's named caution). Requirement:
  intake matches on the transfer's own identifiers across
  both sides before landing, and a downtime cannibalization
  proposal carries its pair (removal and installation) as
  one conflict-checked unit. Floor: holds.

### (c) What has no analog in the current loop

Checked against themes T1–T25, the I/O register, and this
dossier's own §4–§5 lists, two behaviors in the downtime
evidence stand with no analog anywhere in the loop. Both are
stated as origination candidate sketches for G13; the plan
carries them priced.

- **OC-D1. The reserved identifier block.** A namespace
  reserved before the fact, from which offline-born records
  mint their identifiers, so that on return a record's
  identifier alone states its birth (paper period, which
  period, which work center's range). Nothing in the loop
  reserves identifier space: T25's proposals arrive keyed by
  artifact and region, IO-13's back-entry carries dual
  timestamps, but no record can state "I was born on paper"
  from its own identifier. Serve-first ground: the Custodian
  and the back-fit team — the two personas who must tell
  paper-born from system-born records at a glance, during
  the period and at audit, without opening either.
- **OC-D2. Segregated back-fit as a designed act.** The
  intake team's composition is itself a control: originators
  never key their own work, the maintenance and supply legs
  never cross, and access narrows during intake. T25's
  confirmation names a confirmer in the provenance chain but
  states no segregation rule; no theme prices *who may not
  confirm*. Serve-first ground: the QA Auditor, whose loop
  the incumbent staffs by construction and the tracker
  currently serves with a provenance chain alone.

## 7. What this dossier does not claim

No held artifact shows an OOMA screen in operation; every
statement about screen layout beyond the WO form's structure is
marked as description-grounded or inference where it appears, and
the tree's standing evidence gaps are the honest boundary of
this hunt (five from the visual hunt, two more from the
downtime extension, §6). If NH-01 (the End User Manual) is ever obtained
through the owner's own channels, the tree's gap nodes convert
first, and this dossier's §2 should be re-read against them
before the generator originates further from it.
