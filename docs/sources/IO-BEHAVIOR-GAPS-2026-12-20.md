# I/O Behavior Gaps — Input/Update vs Export/Output

Owner commission 2026-12-20 08:52 EST, widened 08:54 EST: comparing
Gemini's builds and this side's builds, the tracker is missing
behaviors on inputs/updates and exports/outputs; ERP systems and
OOMA are named inspiration sources, as examples of an open model
set, not the set.

Personas are cited as P1–P9 per `../personas.md`: P1 EAF
Maintainer, P2 Tool Room Custodian / TCP Coordinator, P3 Work
Center Supervisor, P4 Material Control / Expediter, P5 Maintenance
Control / Production Control, P6 QA / Programme Auditor, P7 Section
Chief, P8 Gated-Side Operator, P9 External Custody Holder.

Disposition classes: (i) theme-shaped, routed to the generator as a
dossier-class input for G12, structural-difference pre-test
sketched; (ii) fold-level feature, a behavior a named finalist
build should carry; (iii) served-layer gap, filed in standing-
findings form (SF-class); (iv) export/output form, a document or
output the system must produce.

Evidence bases, all read in this pass: the both-sides census
(folded build at `r10-fold`/`40e77c9` and the Python served layer;
Gemini's GC4 v2.0 build string-censused in full); the field-capture
analysis of the owner's three named capture methods and two
transcription paths; the ERP/OOMA seed-domain research (40
behaviors, cited); the additional-domains sweep (39 behaviors,
cited). Working papers stand in the loop's evidence files for this
commission.

## 1. Census summary

This side: 33 input/update rows, 16 export/output rows. Twelve
served acts (register import rebuild, records/asset pack import,
count session open on kit or location scope, count entry,
unexpected line, close-with-adjustments, receipt act, custody
issue, custody return, dispatch-to-count, photo attach, pack
export as the save act). Five staged or UI-only forms (staged
session close, staged change set, take-next-blocked, package
assembly by spatial selection, operator name entry). Fourteen
behaviors modeled in schema or documents with no act anywhere
(§3 class iii). Thirteen served outputs (records pack, asset-delta
pack, pack builder, CLI CSV interchange, CLI full JSON dump, 11
CLI derivation reports, macro-free workbook, backend print forms,
plate payload, web-flavor views, handoff package with cold-rebuild
verify, storyboard publication, the single-file build itself).
Absent outright: in-app print (no `window.print` in the folded
build) and any records-only scoped export.

Gemini's side (GC4 v2.0, a fork of this lineage with an identical
core act layer): nine behaviors this side does not carry (§4).
Every Gemini-only input behavior writes a separate browser-local
IndexedDB (`eaf-wave-a-v1`: `triage_decisions`, `custody_events`,
`turnover_snapshots`), not the records pack; none round-trips
through pack export on the build evidence. Gemini routed around
SF2 locally; it did not cure it in the served layer. The same
SF2/SF5 walls stand in their served layer.

This side only: staged change sets with base-divergence blocking,
staged session closes, the dispatch-to-count workbench with
take-next-blocked, package assembly by spatial selection, the
whole Python operator surface, workbook export, backend-generated
print forms with signature blocks, the plate pointer-record
payload, the handoff package with cold-rebuild verify, storyboard
publication, and the R6 storage-status surface.

## 2. The model set: swept, rejected, nominated

Swept with behaviors extracted and cited: ERP class (SAP, Oracle,
NetSuite, GAO cross-vendor guide; 24 behaviors); OOMA/NALCOMIS
public sources (16 behaviors); pharmaceutical and controlled-
substance logging (5); library and archival RFID shelf-reading
(5); museum collection management (6); hospital supply, crash-cart
sealing/exchange and two-bin (6); election materials accounting
(5); scientific sample and lab inventory (5); WMS/3PL practice
(4); film/theatre production asset tracking (3, deliberately
shallow, vendor-weighted sources, corroborative only).

Rejected, with reasons on the record in the sweep: retail
stocktaking services (transferable content duplicates WMS/museum
with weaker authority; outsourced counting conflicts with the
Maintainer/Custodian/Gated-Side personas); restaurant and bar
inventory (its core method, tenthing, is refused under the floor
below; par/variance content duplicates hospital sources);
construction tool-crib systems (public material is vendor
marketing only, no first-party procedure readable, distinctive
behavior unestablished); aviation MRO beyond OOMA (the anti-persona
rule: OOMA is the mirrored authority; and ATA Spec 2000 is gated,
so no behavior could be grounded).

Nominated for future sweeps by the seed-domain research, not yet
swept: commercial AGE/GSE fleet management; aviation tool-control
and FOD tool-crib practice; MILSTRIP / DD 1348 document flow
including its downtime-form discipline; DoD/GAO property-
accountability audit practice beyond its counting chapters.

Unestablished, named not filled: OOMA allowance and inventory-
count procedures proper (public sources are rich on maintenance
and requisition, thin on allowance reconciliation; no claim is
made either way about an OOMA blind-count cycle); a DEA first-party
witnessed-count requirement for routine inventory (the two-
signature behaviors in this register rest on hospital and election
sources and must not be cited to DEA); RFID read accuracy in
metal-dense tool containers (no public first-party figures; a
measured trial is required before any RFID behavior is priced);
NetSuite base count internals; SAP Fiori field-level count
behavior; quantitative accuracy effect sizes for any model.

## 3. The gap register

### Class (i) — theme-shaped, to the generator for G12

**IO-01. Transcription intake as a propose-and-confirm loop.**
Missing: intake of a photographed count sheet or pasted notes text
as proposals, never as counts: per-cell value with confidence and
photo region; a risk-ordered confirmation queue in which blanks
must be confirmed as blank; verbatim validation that mechanically
rejects normalization, merging, and blank-filling (the register's
digit-variant part numbers, `MS9513-344` beside `3595AS635-1`, are
the acceptance tests); a double-read disagreement queue; an
explicit illegible state; paste intake for notes text labelled
presence-only, unmentioned rows landing as nothing; full-chain
provenance (counter, artifact, reading instrument, confirmer) on
every AI-assisted record. Evidence: the field analysis of
transcription paths 1 and 2 (the owner's named AI photo-to-text
route exists today with none of these controls); ERP staged import
with row-level rejection (E-22/E-23) is the import-side analog;
neither side's build carries any of it (this side's photo act
attaches evidence to an item; it reads nothing). Personas: P1, P2,
P6. Moment: transcription (input). Pre-test sketch against T1–T9:
interaction model differs (a confirmation queue over proposals,
not direct entry on a record); feedback state differs (per-cell
confidence, risk ordering, disagreement standing); work loop
differs (confirm-and-commit against an artifact, not enter-and-
save). Three axes; admission expected to pass. Sacrifice: the
speed of naive paste; every AI-read value costs a human glance,
priced by risk order.
Amendment pointers (2026-12-20): the downtime evidence
strengthens this entry's ground (the intake artifacts are
standardized forms with published layouts, the reading
contract; the period's identifiers are pre-keyed in a
reserved block, for verbatim matching) and corrects its
framing in two places (intake is period-first: proposals
belong to a declared period that closes on a
reconciliation; confirmation carries a segregation rule:
the confirmer is never the action's originator, and the
maintenance and material legs are confirmed by their own
sides). Pointer: `ooma-visual-dossier.md` section 6;
designed form: `downtime-feature-plan.md`.

**IO-02. Blind count entry with affirmative zero, recount, and
adjudication (the count tribunal).** Missing: a count surface on
which the counter never sees book quantity; zero as a deliberate
flagged act; blank standing as not counted; a different-counter
blind recount on variance beyond tolerance; tolerance-ranked
adjudication before anything posts. Evidence: census I-5 (session
lines are generated with expected quantities; variance is rendered
at entry, so entry is anchored by construction); SAP physical
inventory (blind entry against a frozen snapshot); DS-1 in
`ux-research-dossier-1.md`, which already carries this candidate
with its pre-test passed. Personas: P1, P2, P3, P6. Moment:
capture (input). Disposition: already routed; this entry records
that G12's dossier input and this register agree, and that the
fold-level pieces of the same family stand separately at IO-06
and IO-08.

### Class (ii) — fold-level features for named finalists

**IO-03. A phone capture surface that beats the notes app.**
Missing: offline-first session per scope; checklist in register
order and location order; three-state progress (counted / not
found / untouched) always visible; one-keypad entry with distinct
zero and not-found acts; duplicate-aware search over name, part
number, and etched number; prior count and required shown as
labelled reference, never pre-filled; free-text found-item capture
with photo at notes-app speed; untouched rows landing as nothing.
Evidence: field analysis method C (the one capture method an app
can beat, and only under these conditions; the notes app's deepest
defect is presence-only capture with no denominator); census I-4/
I-5 (the served session exists; no capture surface is priced to
the notes-app bar). Personas: P1, P2. Moment: capture. Fits: T4
Field Kit primary, T2 Crib second.

**IO-04. Sealed-container readiness inheritance with earliest due
on the outside.** Missing: a container face that inherits its
contents standing from a named last full check while its seal
stands unbroken (seal number logged), and displays the earliest
calibration/expiry due among its contents, computed, with a
non-computable due shown as non-computable. Evidence: hospital
crash-cart sealing/exchange (sweep §§4.1–4.2); census: no seal,
inheritance, or earliest-due behavior at any layer; P2 records
calibration absences today only as shortages with reasons.
Personas: P1, P2, P3, P6. Moment: capture and hand off (the check
at the container, before it goes out). Fits: T2 Crib, T9 Common
Picture. Floor form: the seal certifies no recorded opening since
a named check, never the contents themselves; provenance of the
last full check is displayed with the inheritance.

**IO-05. Recount as a new linked session, tolerance-triggered and
capped.** Missing: a variance beyond tolerance opens a recount as
a new session linked to the first, the first count preserved as
evidence; recounts capped; at the cap the variance terminates in a
named person's approve/reject decision, not another recount.
Evidence: ERP E-09/E-10 (SAP/Oracle recount documents); census
I-7 (close writes adjustments; no recount object exists).
Personas: P1, P2, P3. Moment: input (post-count). Fits: T2 Crib,
T5 Shadow (the count-bearing finalists).

**IO-06. Frozen snapshot as the session's variance comparator.**
Missing: at session open, the expected quantities the session will
be judged against are frozen into the session record with the
freeze moment recorded; all variance, at entry and at close, is
counted-vs-frozen, so counts entered hours after capture (paper,
connectivity gaps) are never judged against a book that moved
underneath them. Evidence: ERP E-02; census I-4/I-5 (lines carry
expected quantities; no freeze semantics are recorded anywhere).
Personas: P1, P2, P6. Moment: input. Fits: every count-bearing
finalist (T2, T5; T1 as dispatcher of sessions).

**IO-07. Approver and role-separated sign-off on count close and
receipt verification.** Missing: the close act writes author and
reason only; the schema's approver field on adjustments is never
written, and no sign-off chain locks a record. The OOMA form:
Corrected By, Inspected By, Supervisor, and clearing authority are
different people, each signature certifies a named assertion, and
after the inspector signs the record is superseded, never edited.
Evidence: census I-7 (approver unwritten) and I-9 (receipt act
carries no verification standing; P3's NAMPSOP verification role
exists only as initials on the paper forms, O-9); OOMA N-10/N-11.
Personas: P2, P3, P6. Moment: input (close/verify). Fits: T1
Dispatch, T2 Crib.

**IO-08. Coded variance reasons at close.** Missing: close reasons
are free text; no fixed vocabulary exists for why a line varied
(damaged, on loan, at calibration, consumed, not found, found
unlisted), so variance cannot be aggregated, trended, or audited
by cause. Evidence: WMS variance reason codes (sweep §7.3);
census I-7 (reason is a free field on the adjustment row); P6's
trending work (FOD 90-day form) has no coded input to trend.
Personas: P2, P6. Moment: input (close). Fits: T2 Crib, T5 Shadow.

**IO-09. A cycle-count programme: tiered cadence and a standing
count queue.** Missing: counting is session-by-session at a
persona's initiative; no cadence assigns what is due: 100% of the
controlled population on its cycle, ABC/sample cadence for the
rest, next-due generated per line, the due set standing as a queue.
Evidence: ERP cycle counting (SAP/Oracle ABC programmes); the
sweep's tiered-cadence runner-up (§§1.5/7.3); census: no due,
cadence, or queue derivation among O-7's eleven reports.
Personas: P2, P3, P6. Moment: input (work generation). Fits: T11
Audit Programme (its scheduling leg), T2 Crib.

**IO-10. Shift turnover snapshot with since-last diff, served and
signed.** Missing: no turnover object exists on this side at any
layer. Gemini carries the shape (G-I-5/G-O-3: snapshot of item,
open-loaner, damaged, and unlocated counts; diff of new loaners,
returns, newly flagged broken, unlocated delta) but unsigned (the
signed field stands null) and in the local side store. The fold
form: snapshot and diff as served records that round-trip, with a
signing act by outgoing and incoming. Evidence: census difference
list item 4; personas.md §2–§3 (the custodian's standing work is
shift-continuous). Personas: P2, P3, P7. Moment: hand off. Fits:
T9 Common Picture, T1 Dispatch.

**IO-11. Spatial asset zip intake in the viewer.** Missing: this
side's asset intake is the manifest/hash records asset pack only;
Gemini's viewer loads a spatial-assets zip directly (G-I-6). The
fold form adopts the intake under this side's discipline: the zip
is unpacked against a manifest with per-entry hashes, refused on
mismatch, as asset packs already are. Evidence: census G-I-6 vs
I-3. Personas: P1, P2. Moment: input. Fits: T4 Field Kit, T7
(spatial themes).

**IO-12. Workbook intake as diff, not overwrite.** Missing: the
workbook export (O-8) is one-way; a count workbook filled in the
field (the owner's method B) has no return path except manual
re-entry. The fold form: generated count workbooks under the
packet contract (locked ID/name columns, numeric quantity cells,
fixed-vocabulary status column, colour never read as data) intake
as a diff producing count records; deletion claims are recorded,
never executed at intake; two workbooks over one scope land as
standing conflicts, both records kept. Evidence: field analysis
§2.4/§6.3 (the Excel method's native failures are overwrite,
version fork, silent deletion, and font-colour-as-status, per the
held GM Toolkit sheets); census O-8 (export only). Personas: P2,
P4. Moment: transcription (input). Fits: T5 Shadow, T2 Crib.

**IO-13. Back-entry with dual timestamps.** Missing: a count taken
on paper and entered later carries one timestamp; when the count
was taken and when it was entered are indistinguishable, which
falsifies provenance for exactly the counts the field methods
produce most. The OOMA paper-fallback form (N-13), floor-priced:
both the paper's declared date/time and the entry date/time are
retained on the record. Evidence: OOMA N-13; field analysis §4.4;
census I-7/I-8 (no dual-timestamp form on close or staged close).
Personas: P1, P2, P6. Moment: transcription (input). Fits: T2
Crib, T4 Field Kit. Pairs with IO-25.

### Class (iii) — served-layer gaps, SF-class filings

**IO-14 (proposed SF6). The lifecycle acts have schema and no
act.** Turn-ins (census I-22), cannibalizations (I-24),
installations and consumption at maintenance-event close-out
(I-25), surveys/dispositions (I-26), and calibration absence
open/close (I-27) all stand as tables in `tracker/schema.py` and
rows in `docs/LIFECYCLE.md`, importing empty, with no act in the
app, the API, or the CLI. The register's terminal and in-process
states are therefore derivable but never writable: an item's
disposition is never recorded, a cannibalization P5 decides cannot
be entered, a calibration absence P2 manages has no opening act.
Personas: P1, P2, P4, P5, P6, P7. Moment: input. Filing form:
programme item for the backend, one act per table with author and
date, on the SF2 precedent.

**IO-15 (proposed SF6, named member). Standalone broken-tool
report.** No act lets P1 report a broken item at the gear, at the
moment found, outside a count session or a custody return (census
I-33); LIFECYCLE row 1 names broken-tool reports as discovery acts
and no surface offers one. Gemini carries the act locally (G-I-4,
`flag_broken`), which is demand evidence, not a cure. Personas:
P1, P2. Moment: capture (input).

**IO-16 (proposed SF6, named member). FOD walk-down collection
records.** No table and no derivation carry FOD collections or
their 90-day trending (census I-31; the web flavor's FOD page
renders the absence). P1 collects and P6 trends a programme the
register cannot record. Personas: P1, P6. Moment: input and output
(trending).

**IO-17 (proposed SF7). The resolution queues have no resolution
act.** The 233-row nomenclature queue and the 680-item location
queue are served read-only (census I-28/I-29); on this side they
close only by source-CSV correction and full re-import, or on the
gated side. A custodian who physically settles a row's name or
location has no act that records the settlement with settled-by,
which is the register's single largest standing queue of unwritable
knowledge (913 rows). Personas: P2, P6, P8. Moment: input.

**IO-18 (proposed SF8). Custody kinds and expected return.**
Served custody is issue-to-person and return (census I-10/I-11).
Transfers, loans, and subcustody stand as an unacted schema table
(I-23) with no directing authority, no records-travel flag, and no
expected return as a written field; P9's discipline (custody states
name the holder and the expected return, because an item "at MALS"
with no date is the current system's invisible shortage) has no
writing surface. Gemini's local loaner log (G-I-2: due-back in
hours, return-by-event) is the demand evidence. The elections
sweep's transfer form (what/who/witness/when/where/condition,
§5.1) is the record shape. Personas: P2, P4, P9. Moment: input and
hand off.

**IO-19 (proposed SF9). Kit split state is not derivable.** A kit
with a component out for calibration or issued separately must
read as split, its children listed with their own custody; today
no served derivation computes it (museum/lab parent–child records,
sweep §6.2; absent from the O-7 derivation set). A surface that
shows the kit whole while part of it is elsewhere states a false
completeness. Personas: P1, P2, P4. Moment: output (a served
derivation every surface consumes).

**IO-20 (proposed SF10). Location is a field, not a movement
record.** Location assignment happens at import (the tree is built
there); no act records a move as an authorised, dated, append-only
record over the finite location tree, with a normal location per
item (museum §3.3, lab §6.3). Without it, "where was it, when, on
whose act" is unanswerable and the spatial surfaces rest on
overwrite. Personas: all (P2 records, P6 audits, P8 rebuilds).
Moment: input.

**IO-21. Direct register record creation and edit.** No act
creates or edits a register item, brand, kit, or location (census
I-19); content changes only by CSV edit and re-import on this side.
P8's gated-side population of provisional rows is designed work,
but it is not a build act on either side. Filed as a served-layer
gap with that standing stated: the cure is either a gated-side act
set in the package's rebuild contract or a this-side act; the gap
is that neither exists. Personas: P2, P8. Moment: input.

**IO-22. Unlocated-item triage decisions (under standing SF2).**
Gemini's triage act (G-I-1: assigned with suggested-sibling-bay,
unverified, damaged, duplicate, deferred, plus note) is an SF2-
class decision act carried in a side store. This side has no
decision act at all beyond dispatch-to-count (I-13/I-21). No new
filing: the gap stands under SF2, and this entry records the
triage vocabulary and the sibling-bay suggestion as the decision
record's priced shape when SF2's cure lands, in served form.
Personas: P2, P5, P7. Moment: input (decide).

### Class (iv) — export/output forms the system must produce

**IO-23. The printable count packet.** The flagship output gap.
This side's print flavor produces a count sheet for one location
or container (O-9) as a bare list. The packet the field method
requires, generated per scope from the register: `ITM-#####`
printed per row (the register's only key; it appears on no source
sheet or physical item today); session ID and version data in the
header, counter and date fields printed blank for hand completion;
wide count boxes; duplicate names as separate rows with their
distinguishing data printed; `qty_required` printed only where
held (450 of 1,727 rows); three-state marks (a written value / a
not-found tick with the reason vocabulary: on loan, at calibration,
consumed, unknown / an untouched blank); a structured additions
page for found items not on the list; interruption and resume
lines; the NAMPSOP signature block; and superseded-packet flagging
at intake, so a stale printing can never silently intake. Evidence:
field analysis §§1.4/6.3 (paper cannot be beaten at capture; it is
beaten by being generated); ERP designed paper count sheets (SAP
MI21 class); census O-9 (the current form carries none of the
session, version, or three-state apparatus). Personas: P1, P2, P3.
Moment: output that becomes the capture medium.

**IO-24. In-app print: label grid and shadow board.** The folded
app has no print at all (census O-15); printing lives in a separate
Python flavor the personas do not open. Gemini's Print Studio
(G-O-1: printable QR label grid, per-container shadow board with
unreturned state, light-paper override, `window.print()`) is the
form to produce inside the app. Personas: P1, P2. Moment: output.

**IO-25. The inspector packet.** A single printable audit packet
(pack identity and hash, counts, closed sessions, imported lineage
standing) of the FSMAO/CGRI form Gemini produces in-app (G-O-2).
This side serves the underlying facts as CLI JSON and workbook
sheets (O-7/O-8) but produces no packet a P6/P7 can hand an
inspector. Personas: P6, P7. Moment: output.

**IO-26. The count session's exception report and closing
accounting.** A count's product must be its exceptions: the
status-aware not-seen list and the exception list computed against
the expected count, never a silently overwritten on-hand (library
§2.4, pharma §1.3); and at close, an all-category accounting in
which counted, not found, not counted, and illegible stand as named
categories, the open categories standing as open work, closed under
two signatures (elections §5.3; field analysis §4.4). Census: close
writes adjustment rows (I-7); no exception report or closing
accounting is produced by any surface. Personas: P2, P3, P6, P7.
Moment: output (session close).

**IO-27. The import error file.** Register import is a rebuild
that succeeds or refuses; pack import refuses on hash mismatch.
Neither produces the ERP form (E-22/E-23): a staged import with
row-level rejection and a downloadable, row-shaped error file, so
partial failure is enumerable, correctable, and re-runnable
without touching the good rows. For a register assembled from
scattered sheets, this is the import-side expression of the
provenance floor. Personas: P2, P8. Moment: output of an input act.

**IO-28. Records-only scoped export.** The records pack always
carries the whole database and the CLI JSON dump is likewise
whole-database (census O-16/O-6); no export produces records alone,
scoped by population or scope, for the auditor's or the gated
side's narrower need. Personas: P6, P8. Moment: output.

**IO-29. The readiness report suite in-app.** Shortfall-class
Pareto with drill-down, a pivot matrix, a bay heat-map, and a
readiness horizon timeline stand in Gemini's build as in-app
report surfaces (G-O-4, themes GT25–GT28). This side serves the
underlying derivations only as CLI JSON (O-7) and workbook sheets
(O-8); the folded build carries no equivalent report suite for
P5/P7's board work. Personas: P3, P5, P6, P7. Moment: output.

## 4. Gemini-only behaviors, disposition cross-reference

Triage decisions → IO-22 (SF2, served form priced). Standalone
flag-broken → IO-15. Local loaner log → IO-18 (its due-back and
return-by-event are the demand evidence; the parallel local log
itself is refused as a form, §5). Turnover snapshots and diff →
IO-10. Spatial zip intake → IO-11. In-app printing → IO-24, IO-25,
and the custody print view (folded into IO-10's diff report).
Readiness Ops suite → IO-29. Release-folder publication → no gap:
this side's handoff package with cold-rebuild verify (O-12) and
storyboard publication (O-13) cover the cold-reader need in a
stronger form; Gemini's release index and split manifest are a
publication form, not a user I/O behavior this side lacks.

## 5. Floor refusals and floor-priced forms

Refused outright: Oracle's documented assumed-zero for uncounted
tags (non-computable rendered as zero); bar tenthing (a visual
fraction as a quantity); pre-filled quantities confirmed by tap,
and "same as required / same as last time" one-tap entry (a
confirmation of a displayed number is not an observation);
unconfirmed AI output landing as counts; averaging or winner-
picking among conflicting counts (both records stand, a human
disposition is recorded); inferring counter, date, or not-found
reason from file metadata or prior records; completing an
incomplete session on the user's behalf at sync; net inventory
accuracy as a headline figure (absolute variance with the formula
printed is the admitted form); a parallel local custody log beside
the served record (Gemini's G-I-2 form: two custody truths can
diverge, and neither round-trips as one record).

Admitted only in floor form: estimated counts as a labelled
estimate class, exact-only for controlled populations; two-bin
no-count replenishment for consumables only, the signal recording
an event and never a quantity, refused for tools, kits, and
calibration items; seal inheritance as "no recorded opening since
a named check" (IO-04); expected counts and earliest dues shown as
computed with their inputs, a missing input rendering the value
non-computable, never zero (IO-04, IO-26); paper back-entry with
dual timestamps (IO-13); an approval regime of "never" only as an
explicit, header-visible policy recorded on the count, never a
system default.

## 6. Counts, highest-value gaps, adopt-outright

Entries: 29 total. Class (i) theme-shaped: 2 (IO-01, IO-02).
Class (ii) fold-level: 11 (IO-03–IO-13). Class (iii) served-layer:
9 (IO-14–IO-22, carrying five new SF filings: SF6 lifecycle acts
with two named members, SF7 resolution acts, SF8 custody kinds,
SF9 split state, SF10 movement record). Class (iv) output forms: 7 (IO-23–IO-29).

Five highest-value gaps by persona coverage:
1. **IO-14, the lifecycle acts** (P1, P2, P4, P5, P6, P7): six
   personas' daily acts are schema with no act; the register's
   terminal states are unwritable.
2. **IO-23, the printable count packet** (P1, P2, P3, and every
   downstream transcription consumer): the capture medium the
   field actually uses, generated instead of improvised; it is
   also IO-01's and IO-13's physical precondition.
3. **IO-01, propose-and-confirm transcription intake** (P1, P2,
   P6): the owner's AI photo route, given the controls that make
   its output evidence instead of a second error source.
4. **IO-02, the blind count tribunal** (P1, P2, P3, P6): the
   cheapest control in the model set against the most common count
   corruption, anchoring; already in the dossier as DS-1.
5. **IO-26, the exception report and closing accounting** (P2, P3,
   P6, P7): converts every count from an overwrite into an audited
   product with open work named.

Adopt outright from Gemini's builds (forms, not their storage):
the **in-app print forms** — Print Studio's QR label grid and
shadow board (GC4 v2.0 `print-studio` view) and the FSMAO/CGRI
inspector packet (GC4 v2.0 `audit` view) — produced inside the app
the personas open, curing O-15 whole (IO-24, IO-25); the **shift
turnover snapshot and since-last diff** (GC4 v2.0 `custody` view),
adopted as served, signed records (IO-10); and the **unlocated-item
triage vocabulary with suggested-sibling-bay assignment** (GC4
v2.0 `triage` view), adopted as the SF2 decision record's shape
(IO-22). None of the three is adoptable in Gemini's own form:
each writes the `eaf-wave-a-v1` side store and does not round-trip
in a pack export, so adoption means re-landing the behavior on
this side's served layer, not importing their code path.

Open questions carried from the evidence, unsettled: printer
availability at count tempo (decides IO-23's weight against
IO-03's); Motor Transport count conditions (held register rows are
EAF-dominated; per-population packet and phone layouts re-check
against MT practice before they freeze); real count-task scoping
(whole container vs one system across containers), a supervisor-
workflow decision the session model already supports both ways.
