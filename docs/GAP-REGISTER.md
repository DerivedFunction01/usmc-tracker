# Gap Register — The Canonical Todo of Gaps for usmc-tracker

First edition, 2026-12-20. This register is the one list of the
programme's gaps that both sides read. It does not replace the
registers it indexes: the divergence register, the contract backlog,
the standing findings, the I/O registers, the correction plan, and
Gemini's EAF gap register keep their homes as the evidence layer, and
every item below points at its source. What this register adds is
what none of them carries alone: one schema, one state set, and a
closure rule both sides can read, so a gap's standing is known from
this list without reconstructing it from six documents in four forms.

Publication: Drive Docs & Specs and Reports & Audits as
GAP-REGISTER-2026-12-20.md (living copies, maintained in place at
their standing IDs), and the public repository at docs/GAP-REGISTER.md
on the gap-register-2026-12-20 branch. The home copy is
webapp-loop/gap-register.md in the research home.

## The census this register answers

Asked 2026-12-21: does Drive carry a register tracking the todo
list of gaps, in a form the other side can see and work from? The
answer, checked from the Drive and repo side on 2026-12-21:

- A register by that name exists. EAF-GAP-REGISTER-2026-12-20.md
  stands in both Drive folders as a Google Doc, created 2026-12-20
  09:09 EST on Gemini's side, append-only in form, 28 items
  (EAFG-001 to EAFG-014 and EAFG-B01 to EAFG-B14) with statuses OPEN,
  IN-PROGRESS, SYNCED, WONTFIX. It has not been modified since the
  minute it was created, it covers only the gaps Gemini's side
  surfaced that morning, and it stands in neither the repo nor any
  form this side's registers share. It is a register of one side's
  day, not the programme's todo.
- This side's gaps stand published and findable, but scattered. The
  divergence register (30 rows) and the correction and making plans
  stand in Drive byte-identical to their home copies and current.
  The contract backlog's Drive edition matches its home copy. The
  standing findings' and the I/O registers' dated Drive editions are
  stale against their home copies (the findings edition predates
  SF12 and SF13; the I/O editions predate the specimen fold's
  IO-30 to IO-35), their current text standing only in the Corpus
  folder's living copies and at home.
- No two of these registers share a schema or a state vocabulary.
  The divergence register grades claims open or closed; the contract
  backlog states what stands until satisfied; the findings stand as
  filings; the I/O register routes to disposition homes; the
  correction plan grades per line in prose; the EAF register marks
  SYNCED on its own proof rule. A reader on the other side cannot
  tell from any one of them, or from all of them together without
  reconstruction, what the full todo is or whether a given gap has
  closed.

So: a canonical register did not exist. This document is it, seeded
entire in §3 to §8, under the schema in §1 and the maintenance
protocol in §2.

## 1. Schema

The schema follows the Steam completion register's form (the
backlog register and its successor, the defect register, in the
Steam analysis home: one row per item, a stable ID, a state from a
named set, and a closure carried as a resolution naming the landing
and its gate evidence, the row never deleted, a reversal recorded
on the row rather than rewritten over it), adapted to a two-line
programme.

Each item carries:

- **ID.** The source register's own ID, preserved (DV-001, CB-SF2,
  SF7, IO-14, CP-17, CC-1, EAFG-003). An item is never renumbered;
  a new gap takes the next number in its source register and enters
  here at the next maintenance act.
- **Gap.** The gap in one line.
- **Source.** The register and section the item stands in; the
  evidence layer, readable by both sides at the published copies.
- **Lines.** F (this side's fold line), G (Gemini's checkpoint
  line), B (both), R (retired base only).
- **Owner.** The side holding the item under the correction plan's
  claim protocol (a claim recorded in docs/CORRECTION-CLAIMS.md in
  the public repo, with its issue). Unclaimed items read
  "unclaimed". A claim on a correction-plan component covers the
  source items consolidated into it; the source items carry the
  pointer, and their states move with the component's.
- **State.** One of the closed set in §1.1.
- **Closure.** For any state past open: the evidence, the reason,
  or the carriage, with its date. A closure is a state change
  recorded here with its evidence named; an item is never deleted.

### 1.1 The state set

- **open.** The gap stands; no claim under the protocol.
- **claimed.** A side has taken the item under the claim protocol;
  the claim's pointer stands in the item's note.
- **implemented-unverified.** A side states the cure landed (a
  commit, a checkpoint, a build), and the evidence has not yet been
  read and graded by the other side or by a critic pass. Implemented
  is a claim, never a closure.
- **closed-verified.** The cure stands and its evidence, named in
  the item, is readable by either side and has been graded: a critic
  pass, a scanner run at its count, a rendered drive, a manifest
  check. This is the only state that closes a gap on its merits.
- **closed-other.** The gap closes without a cure on its merits,
  for a reason from the named set: **wontfix** (a ruling records
  the refusal), **legacy-retired-base** (the item convicted a base
  that no longer stands, and no analogue is carried), **no-change**
  (the standing form is the ruled form), **gated-external** (the
  item's evidence or cure stands behind the owner's gated side and
  converts there), **duplicate** (the item stands whole under
  another ID, named).
- **superseded.** A named successor item, checkpoint, or plan entry
  replaces this one; the successor is named in the closure field.
- **carried.** The item moves into a named checkpoint, release, or
  plan item as that act's stated content; the carrier is named.
  Carried is a transfer, not a closure: the item's gap stands until
  the carrier's own grading moves it.

## 2. Maintenance protocol

- **Who moves an item.** For cross-line items (the divergence rows
  and any item standing on both lines), the critic passes and the
  checkpoint watch move them, on the evidence their passes grade.
  For an item under a claim, its claim's owner moves it, in the
  same act as the evidence that moves it. Either side may move an
  item to implemented-unverified on its own landing's evidence; only
  a grading read by the other side, or a critic pass of either
  side whose evidence the item names, moves it to closed-verified.
- **When.** In the same act as the evidence: a fold, a checkpoint
  grading, a claim landing, or a ruling. A state that changes in a
  working record and not here has not changed for the programme.
- **The closure rule.** Implemented is a claim. Closed-verified
  requires the evidence named in the item and readable by the other
  side at a published location (a Drive copy, the public repo, a
  deployed face). A closure either side cannot read is an
  implemented-unverified, however strong the local record.
- **Currency.** The checkpoint watch's runs check this register's
  currency against the checkpoint line as part of their census: a
  checkpoint that moves an item and finds the register unmoved is
  itself the finding, recorded at the next maintenance act.
- **Form.** Editions are dated; the living copies are maintained in
  place at their standing Drive IDs and in the repo. Rows are never
  deleted; a correction to a row is a new dated note on the row, in
  the Steam register's reversal form.

## Seeding and its mapping

Seeded 2026-12-20 from the standing registers entire: the
divergence register's 30 rows, the contract backlog's 9 items, the
standing findings SF1 to SF13, the I/O register's 35 gaps, the
correction plan's 47 components and its cross-cutting class CC-1,
and the EAF gap register's 28 items (a sixth source, added on the
seeding act's own judgement: it is a standing gap register in
Drive, and omitting it would drop its gaps from the canonical list;
its items enter under their own IDs). 163 items. No gap was dropped
and no state was upgraded in the seeding. The mappings, each stated
so the seeding can be audited against its sources:

- A source register's **closed** row enters as closed-verified where
  the closure's evidence stands published and graded (the divergence
  register's nine closures, each graded in a named critic pass), and
  as closed-other where the source closes it on a ruling or a base's
  retirement (SF1, SF3, SF4).
- A source **open** standing enters as open, whatever work the
  source records in progress; claimed is entered only where a claim
  under the correction plan's protocol stands, and none stands at
  seeding.
- The contract backlog's CB-0, closed in its source at the fold
  line's step 6, enters as closed-verified: its satisfaction stands
  on this side's tree and, at checkpoint-012, on Gemini's scanner's
  own 19/19 as graded in the third critic pass.
- The correction plan's components enter as open wherever the gap
  stands on either line, their per-line standings carried in the
  item's note verbatim in short form; a component cured on one line
  and open on the other is an open item, the cured line named.
- The EAF register's SYNCED enters as implemented-unverified: its
  own policy requires verified proof for the mark, and the proofs
  are named in its rows, but no critic pass of this programme has
  graded them, and the closure rule does not let a seeding upgrade
  them. Its IN-PROGRESS enters as open (work stated, no claim under
  this programme's protocol), its WONTFIX as closed-other (wontfix),
  its OPEN as open.

Counts at seeding: 163 items. By state: open 143,
implemented-unverified 7, closed-verified 10, closed-other 3,
claimed 0, superseded 0, carried 0. By source: divergence register
30, contract backlog 9, standing findings 13, I/O register 35,
correction plan 48, EAF gap register 28.

## 3. From the divergence register (DV)

Source: webapp-loop/divergence-register.md, published living in both
Drive folders. Owner is unclaimed on every open row; closures were
graded by this side's critic passes, which either side can read at
the published verdicts.

| ID | Gap | Lines | State | Closure / note |
| --- | --- | --- | --- | --- |
| DV-001 | PERSIST-SIDESTORE: pack-level satisfaction of the side-store closure | B | open | Pack-level leg unproven on G; F's seam stands (CP-28, CP-29) |
| DV-002 | CB-0: the scanner's recorded verdict against the 0-error form | G | closed-verified | Third pass: cp012 at 19/19, reproduced by this side's run (gemini-critic-3.md) |
| DV-003 | CB-SF2: decision act and requisition leg | B | open | Consolidated at CP-17 |
| DV-004 | CB-SF5: count-session scope, pack round-trip leg | B | open | Consolidated at CP-12 |
| DV-005 | CB-SF6: lifecycle acts, satisfaction | B | open | Consolidated at CP-18 |
| DV-006 | CB-SF7: queue resolution acts, satisfaction | B | open | Consolidated at CP-10 |
| DV-007 | CB-SF8: custody kinds and directing authority | B | open | Consolidated at CP-19 |
| DV-008 | CB-SF9: kit-split derivation, surface-consumption leg | B | open | Consolidated at CP-21 |
| DV-009 | CB-SF10: location movement record, satisfaction | B | open | Consolidated at CP-24 |
| DV-010 | CB-SF11: programme-to-record linkage (the closure claim) | G | closed-verified | Second pass: the claim graded closed as a divergence; the contract itself stands open at CB-SF11 |
| DV-011 | MANIFEST-SHA-PLACEHOLDER: literal values in the EAF pack manifest | G | closed-verified | Second pass (gemini-critic-2.md) |
| DV-012 | Checkpoint-009 blind critic PASS against its own live QA | G | closed-verified | Second pass (gemini-critic-2.md) |
| DV-013 | Test harness: the round-trip verdict | G | open | Sharpened at the third pass: the blocker is external inputs buildable only from the owner's gated register database and asset store; that leg is gated-external in substance, the row open until a published run stands |
| DV-014 | Checkpoint-008 Motor T pack as the register's population of record | G | open | The flag stands on the claim, not the content (stand-in rule); consolidated at CP-37 |
| DV-015 | Checkpoint-008 Vercel/Postgres backend as the served face | G | open | This side's deployment of a patched cp009 tree is deployment evidence, not a G published-set cure (CP-34) |
| DV-016 | Checkpoint-009 in-tree manifest identity | G | closed-verified | Second pass (gemini-critic-2.md) |
| DV-017 | Checkpoint-009 events density: the live QA's PASS row | G | open | Moved at the third pass: the fix stands merged, no pack-loaded re-run stands (CP-08) |
| DV-018 | VERDICT-VALIDATION-CP007: its eight "already closed" items | G | closed-verified | Second pass: all eight re-derived item by item over the cp011 tree and confirmed |
| DV-019 | Checkpoint-002: the named scanner absent from the published tree | G | closed-verified | Second pass: contradicted as a clean bill on executed evidence; the historical finding stands closed |
| DV-020 | Checkpoint-002: the EAF pack's stale asset index | G | closed-verified | Second pass, as DV-019 |
| DV-021 | entry_count: the pack manifest's counting convention | G | open | Carried unchanged into the rebased branch (addendum: 162 vs 161) (CP-38) |
| DV-022 | The shell against the owner's navigation and settings rulings | G | open | cp011 cured named header items; the chip form stands on G's published bundle (CP-01, CP-03) |
| DV-023 | Population identity: the hardcoded title and the pack-gated face | G | open | Confirmed on cp012's bundle at the third pass (CP-02, CP-07) |
| DV-024 | The EAF pack manifest's source_archive digest | G | closed-verified | Third pass (gemini-critic-3.md); ask 7 met |
| DV-025 | Version identity across the served face | G | open | Cure verified in Gemini's rebased branch (addendum); carriage into a checkpoint is ask 6 for cp013 |
| DV-026 | The hosted adapter's runtime location read | G | open | As DV-025: cure in the branch, carriage outstanding |
| DV-027 | The Motor T pack's directory name | B | open | Both spellings (motor-t, motor_t) now stand inside the rebased tree (addendum) |
| DV-028 | The motor-t manifest's source_archive digest | G | open | Digest-less source_archive on the motor-t manifest (addendum) |
| DV-029 | The side-store name assembled by construction in the rebased branch's persistence contract | G | open | The forbidden name assembled from fragments defeats the literal scanners; semantics disclosed in Gemini's report (addendum) |
| DV-030 | The rebase's evidence carriage and gate bill against its published bundle | G | open | The bundle carries no evidence or dist artifact; Gemini's scanner reads 15/19 over the cloned tree (addendum) |

## 4. From the contract backlog (CB)

Source: webapp-loop/contract-backlog.md; its Drive edition matches
its home copy. Each item states its satisfaction form and what
stands until satisfied; the states below are that standing in this
register's vocabulary.

| ID | Gap | Lines | State | Closure / note |
| --- | --- | --- | --- | --- |
| CB-0 | The named scanner absent from the published tree (the scanner as a contract) | B | closed-verified | Closed in its source at the fold line's step 6 (wave 2 promotion); G's instrument at 19/19 at cp012, graded at the third pass |
| CB-SF2 | The decision act and the requisition leg | B | open | R18 wall; consolidated at CP-17 |
| CB-SF5 | The single-item count-session scope | B | open | R18 wall; per-item scope at code and fixture level on G, the pack round-trip leg standing (CP-12) |
| CB-SF6 | The lifecycle acts | B | open | CP-18 |
| CB-SF7 | The resolution acts | B | open | CP-10 |
| CB-SF8 | Custody kinds and expected return | B | open | CP-19 |
| CB-SF9 | The kit-split derivation | B | open | CP-21 |
| CB-SF10 | The location movement record | B | open | CP-24 |
| CB-SF11 | The programme-to-record linkage | B | open | Carried open on G's own face at cp011 and cp012; CP-22 |

## 5. From the standing findings (SF)

Source: webapp-loop/standing-findings.md. Its dated Drive edition
predates SF12 and SF13; the current text stands in the Corpus
folder's living copy and at home, a currency gap the census in the
front matter records.

| ID | Gap | Lines | State | Closure / note |
| --- | --- | --- | --- | --- |
| SF1 | Evidence-to-slot attachment has no served home | R | closed-other | legacy-retired-base: convicted the retired base's served layer, not re-issued; its current-line analogue is unestablished and rides CP-23 |
| SF2 | The served act layer carries no decision act and no requisition leg | B | open | R18 wall; CP-17 |
| SF3 | The shared base's ports misstate two served shapes | R | closed-other | legacy-retired-base: corrected inside a round-1 lane of its era; carried at CP-45 for the analogue check |
| SF4 | The design language does not state where the storage-status surface lives in a themed build | R | closed-other | legacy-retired-base: a question of the retired locked language; CP-45 |
| SF5 | The served count-session scopes cannot name a single item | B | open | R18 wall; CP-12 |
| SF6 | The lifecycle acts have schema and no act | B | open | CP-18 |
| SF7 | The resolution queues have no resolution act | B | open | CP-10 |
| SF8 | Custody kinds and expected return have no writing surface | B | open | CP-19 |
| SF9 | Kit split state is not derivable | B | open | CP-21 |
| SF10 | Location is a field, not a movement record | B | open | CP-24 |
| SF11 | No served field links item rows to programmes | B | open | CP-22 |
| SF12 | No governed token or component system governs the surfaces | F | open | Filed by the specimen fold against the fold line; CP-06 |
| SF13 | Per-location levels stand nowhere in the register | B | open | CP-11 |

## 6. From the I/O register (IO)

Source: webapp-loop/io-behavior-gaps.md §3 and its addendum, with
dispositions in webapp-loop/io-fold-backlog.md. Its dated Drive
editions predate IO-30 to IO-35; current text in the Corpus living
copies and at home. Every IO item is a gap routed to a disposition
home, none landed whole at seeding; partial standings stand in the
notes and in the correction plan's components, which consolidate
these items for correction. Owner unclaimed throughout.

| ID | Gap | Lines | State | Note |
| --- | --- | --- | --- | --- |
| IO-01 | Transcription intake as a propose-and-confirm loop | B | open | CP-15 |
| IO-02 | Blind count entry with affirmative zero, recount, and sign-off family | B | open | CP-13 |
| IO-03 | A phone capture surface that beats the notes app | B | open | CP-14 |
| IO-04 | Sealed-container readiness inheritance with earliest due | B | open | Class (i), theme-shaped |
| IO-05 | Recount as a new linked session, tolerance-triggered | B | open | CP-13 |
| IO-06 | Frozen snapshot as the session's variance comparator | B | open | CP-13 |
| IO-07 | Approver and role-separated sign-off on count close | B | open | CP-13 |
| IO-08 | Coded variance reasons at close | B | open | CP-13 |
| IO-09 | A cycle-count programme: tiered cadence, standing schedule | B | open | CP-13 |
| IO-10 | Shift turnover snapshot with since-last diff, served and signed | B | open | CP-20 |
| IO-11 | Spatial asset zip intake in the viewer | B | open | Class (ii) |
| IO-12 | Workbook intake as diff, not overwrite | B | open | CP-16 |
| IO-13 | Back-entry with dual timestamps | B | open | CP-15 |
| IO-14 | The lifecycle acts have schema and no act (SF6 filing) | B | open | Stands whole at SF6 / CP-18 |
| IO-15 | Standalone broken-tool report (SF6 member) | B | open | CP-18 |
| IO-16 | FOD walk-down collection and trending (SF6 member) | B | open | CP-18 |
| IO-17 | The resolution queues have no resolution act (SF7 filing) | B | open | Stands whole at SF7 / CP-10 |
| IO-18 | Custody kinds and expected return (SF8 filing) | B | open | Stands whole at SF8 / CP-19 |
| IO-19 | Kit split state is not derivable (SF9 filing) | B | open | Stands whole at SF9 / CP-21 |
| IO-20 | Location is a field, not a movement record (SF10 filing) | B | open | Stands whole at SF10 / CP-24 |
| IO-21 | Direct register record creation and edit | B | open | CP-09 |
| IO-22 | Unlocated-item triage decisions (under SF2) | B | open | CP-17 |
| IO-23 | The printable count packet | B | open | Flagship output gap; an ancestor count sheet stands on F (CP-40) |
| IO-24 | In-app print: label grid and shadow board | B | open | Forms stand, contracts ungraded (CP-41) |
| IO-25 | The inspector packet | B | open | CP-41 |
| IO-26 | The count session's exception report and closing accounting | B | open | CP-42 |
| IO-27 | The import error file | B | open | CP-16, CP-43 |
| IO-28 | Records-only scoped export | B | open | CP-43 |
| IO-29 | The readiness report suite in-app | B | open | CP-08 |
| IO-30 | Bulk actions on the served indexes | B | open | Specimen fold; CP-09's family |
| IO-31 | Capture by scanning: barcode and code capture | B | open | Specimen fold; CP-14 |
| IO-32 | Global search across object types, with saved views | B | open | Specimen fold; CP-05 |
| IO-33 | Per-location min/max thresholds (SF13 filing) | B | open | Stands whole at SF13 / CP-11 |
| IO-34 | A second shell for the External Custody Holder | B | open | Specimen fold, theme-shaped; CP-20 |
| IO-35 | Settings as a scoped surface | B | open | Specimen fold; placement cured on F, the scoped model open (CP-04) |

## 7. From the correction plan (CP, CC-1)

Source: webapp-loop/correction-plan.md, the inventory at CP-01 to
CP-47 plus the cross-cutting class CC-1. These are the claimable
units under the claim protocol; the source items consolidated into
each stand in §§3 to 6 with their pointers here. A component's state
is open wherever its gap stands on either line; its per-line
standing stands in the note in the plan's own short form (F: fold
line, G: Gemini's checkpoint line). Owner unclaimed on every entry
at seeding.

| ID | Gap | Lines | State | Standing |
| --- | --- | --- | --- | --- |
| CP-01 | Shell chrome: mode axis, build badge, help apparatus, posture subtitle, motion placement | B | open | Cured (F) at fold-001. Partial (G): named header items cured at cp011; badge and palette mode axis open |
| CP-02 | Population identity: shell title and document title | B | open | Cured (F): title served from the loaded pack. Open (G): the literal stands in the published bundle |
| CP-03 | Navigation architecture: grouping, form, icons, duplicate doors, Home sub-navigation | B | open | Cured (F): grouped list rail and phone drawer. Open (G): one flat chip row, wrapping and scrolling |
| CP-04 | Settings: placement in chrome and the scoped settings model | B | open | Placement cured (F). Model open (B): no scopes, no editable settings record |
| CP-05 | Command palette, global search, inspector, and saved views | B | open | Partial (B): palette and scoped searches stand; one global search and saved views stand on neither line |
| CP-06 | Governed token and component system | B | open | Open (F): a token set stands, no component library or governance gate. Uncensused (G) |
| CP-07 | First run, empty states, and data-basis honesty | B | open | Cured (F). Partial (G): the face boots at no pack loaded with an import instruction |
| CP-08 | Home analytics, readiness reporting, and events density | B | open | Density cured (F). Open (G): no pack-loaded density run stands in a successor checkpoint's QA |
| CP-09 | Register record creation and edit | B | open | Open (B): no act creates or edits a register record on either line |
| CP-10 | Resolution queues: destinations, work lists, and settlement acts | B | open | Open (B): queue evidence served read-only; no settlement act stands |
| CP-11 | Per-location levels and the low-stock derivation | B | open | Open (B): no per-location min/max, no served low-stock derivation |
| CP-12 | Count-session scopes, including the per-item scope | B | open | Open (F): kit and location scopes only. Partial (G): per-item scope at code and fixture level, round-trip leg standing |
| CP-13 | Count close programme: blind entry, comparator, recount, sign-off, coded reasons, cadence | B | open | Partial (B): surface forms stand; the programme elements stand open or unproven in served form |
| CP-14 | Capture at the act: phone capture surface and barcode or code capture | B | open | Partial (B): code-entry form stands on F; no camera or scanner leg stands |
| CP-15 | Transcription intake and back-entry | B | open | Partial (B): the intake surface stands on F; the served propose-and-confirm loop stands open |
| CP-16 | Workbook intake and import error forms | B | open | Open (B): import succeeds whole or refuses whole on both lines |
| CP-17 | Decision acts and the requisition leg | B | open | Open (B): no served decision act, no requisition state change |
| CP-18 | Lifecycle acts and lifecycle records | B | open | Open (B): tables and forms stand, no act writes them, held rows at zero |
| CP-19 | Custody kinds, directing authority, records travel, expected return | B | open | Open (B): served custody is issue and return only |
| CP-20 | Shift turnover and the External Custody Holder shell | B | open | Open (B): no served signed turnover object, no second shell |
| CP-21 | Kit-split derivation and surface consumption | B | open | Open (F). Partial (G): derivation stands, the consumption leg ungraded |
| CP-22 | Programme-to-record linkage and the audit partition | B | open | Open (B): no served linkage field; G's unlinked-weight disclosure stands as the honest interim form |
| CP-23 | Evidence-to-slot attachment derivation | B | open | Legacy-only in its source (SF1): the pass first establishes whether an analogue stands on the current lines |
| CP-24 | Location movement record | B | open | Open (B): location is a field set at import; no published run performs a move and reads the trail |
| CP-25 | Spatial and place surfaces: proxy models, anchored callouts, fidelity presentation | B | open | Stand-in presentation open (B): proxy existence is not a flag (the stand-in rule); zero anchored regions in held data on F |
| CP-26 | Media mappings and the asset delivery path | B | open | Partial (F): the interface swaps cleanly, media flows through the store's own cache, not the port |
| CP-27 | Asset removal and tombstone records | B | open | Open (F): content addressing stands, no tombstone record exists. Uncensused (G) |
| CP-28 | Register store port and pack-as-transport | B | open | Leaked (F): the register flows through the store, never the adapter seam. Partial (G) |
| CP-29 | Snapshot persistence, the restore leg, and waveA record carriage | B | open | Isolated in part (F): the seam's one proven member; waveA record sets ride snapshots, not the records pack |
| CP-30 | Working-state composite, sentinel discipline, storage-status presentation | B | open | Leaked (F): a second seam outside the boundary; its invisibility is the corrected boundary's cure form, open |
| CP-31 | Sync, conflict, and the staging diff | B | open | Mixed (F): the staging diff stands shared; the procedure leaks, and the sync-auth adapter has no caller |
| CP-32 | Identity and authorship: identity port, act signatures, manifests, print fields | B | open | Leaked (B) at the contract layer: authorship is a free-text argument; the seam's identity member has no caller. G's solicitation leg cured at cp011 |
| CP-33 | AI assist seam and its consuming surface | B | open | Dormant (F): the interface is isolated, no surface consumes either side. Uncensused (G) |
| CP-34 | Server half and the served face | B | open | Absent (F): build names stand against a missing server directory. Code form stands (G); no reachable deployed endpoint in G's published set |
| CP-35 | Scanner, gates, and instrument trust | B | open | Cured (F) as an instrument standing at 0 errors. Divergent (G): 16/19 on its instrument at cp011, 19/19 at cp012; this side's scanner reads 3 errors on cp011's tree |
| CP-36 | Round-trip harness and published-artifact completeness | B | open | Standing (F) on the local record. Blocked (G): the harness cannot run from the published tarball |
| CP-37 | Populations of record: the Motor T register pack and the showcase | B | open | Claim open (G): no 80-row pack stands in G's tree. Standing (F): the 80-row register pack stands built, distinct from any showcase |
| CP-38 | Pack manifest conventions and release identity | B | open | Open (G): entry counting, source_archive, and version face items (DV-021, DV-024 closed, DV-025, DV-028) |
| CP-39 | Publication transport and checkpoint form | B | open | Programme machinery, not an app defect: the checkpoint form's divergence stands as an observation, adopted by neither side |
| CP-40 | Printable count packet and the downtime period packet | B | open | Open (B) in full form: an ancestor count sheet stands on F, the priced packet on neither line |
| CP-41 | In-app print forms: label grid, shadow board, inspector packet | B | open | Forms stand, contracts ungraded (B) |
| CP-42 | Session exception report, closing accounting, disposition certificate | B | open | Open (B): no exception report, closing accounting, or certificate stands as a produced output |
| CP-43 | Scoped export and the workbook's standing shape | B | open | Open (B): exports are whole-database. The workbook's shape stands as a no-change disposition, verified only |
| CP-44 | Downtime period arc: declaration, packet, back-fit, closing reconciliation | B | open | Open (B): the arc does not stand on F at all; unestablished as one arc on either line |
| CP-45 | Retired-base served-shape defects and the storage surface's place | R | open | Legacy-only: the pass establishes any analogue and closes the entry in one of its named forms |
| CP-46 | Priority Matrix standing at the programme's desktop width | F | open | Open (F): a one-screen blemish on a promoted surface, priced and unlanded |
| CP-47 | Tribunal evidence face: doubled author phrase | F | open | Open (F): a provenance-face blemish, priced, carried for the next pass over that file |
| CC-1 | Comment prose (cross-cutting) | B | open | Rides CP-01 to CP-27 and CP-35; its census is owned by pass P-02; no census stands on either line |

## 8. From the EAF gap register (EAFG)

Source: EAF-GAP-REGISTER-2026-12-20.md, a Google Doc in both Drive
folders, created 2026-12-20 on Gemini's side and unmodified since.
Its statuses map under the seeding rules in the front matter:
SYNCED to implemented-unverified (its proofs are named in its rows
and ungraded by any critic pass of this programme), IN-PROGRESS to
open, OPEN to open, WONTFIX to closed-other. Its B-series items are
blind spots its own text queues unaddressed; all enter as open.
Lines read G throughout: the items stand on Gemini's line and its
builds, except where the item names this side's shared instruments,
noted per item.

| ID | Gap | Lines | State | Note |
| --- | --- | --- | --- | --- |
| EAFG-001 | Zero-server pure file:// static HTML with client-side zip loader | G | implemented-unverified | SYNCED in source, proof named there (v2.0 build identity), ungraded here |
| EAFG-002 | Split archives and three-layer bleed prevention | G | open | IN-PROGRESS in source; the bleed rule's promotion into the scanner is the standing leg, an instrument item shared with CP-35 |
| EAFG-003 | Scoped reference pack builder | G | open | |
| EAFG-004 | Anti-chip authentic CAD/ops chrome | G | open | Its chrome direction is answered on F by the home-defect cure set and Lane E (CP-01, CP-03); on G the item stands as its source states it |
| EAFG-005 | Hierarchical zoom-to-selected spatial navigation | G | implemented-unverified | SYNCED in source |
| EAFG-006 | Grouped parametric tool families | G | implemented-unverified | SYNCED in source |
| EAFG-007 | Blank-sheet intake and zero-AI routing with holding queue | G | open | Adjacent to IO-01 and CP-15, not consolidated there in its source's form |
| EAFG-008 | Five-mode field I/O round-trip with canonical scan | G | open | IN-PROGRESS in source; the round-trip family stands at CP-36 and DV-013 |
| EAFG-009 | Zero-AI default and provider-agnostic AI policy | G | open | Adjacent to CP-33 |
| EAFG-010 | Continuous online UX research and branch-grade-merge loop | G | implemented-unverified | SYNCED in source; a process item, standing as its source states it |
| EAFG-011 | Write-ahead cadence ledger and closed-loop control plane | G | implemented-unverified | SYNCED in source; a process item |
| EAFG-012 | Locate-sufficiency scorecard and retrospective form | G | implemented-unverified | SYNCED in source |
| EAFG-013 | Blind critic open P2 polish items on the v2.0 build | G | open | Its build is superseded by the checkpoint line; the item stands as its source states it, ungraded against successor builds |
| EAFG-014 | Missing automated regression gates in the constraint scanner | G | open | An instrument item shared with CP-35 |
| EAFG-B01 | Gov-PC browser storage wipe and quota eviction without export reminder | B | open | Blind spot, unaddressed in source |
| EAFG-B02 | Corrupted, partial, or mismatched-version zip import rollback | B | open | Blind spot |
| EAFG-B03 | Multi-operator offline conflict merge | B | open | Blind spot; adjacent to CP-31 |
| EAFG-B04 | Physical-label to digital-ID drift | B | open | Blind spot |
| EAFG-B05 | Custodian change-of-command turnover packet | B | open | Blind spot; adjacent to IO-10 and CP-20 |
| EAFG-B06 | Broken upstream Excel workbooks | B | open | Blind spot; adjacent to CP-16 |
| EAFG-B07 | Accessibility and degraded field conditions (glare, gloves, low battery) | B | open | Blind spot |
| EAFG-B08 | Printing reality: contrast, page-break slicing, clipped rows | B | open | Blind spot; adjacent to CP-40 to CP-42 |
| EAFG-B09 | Long-tail data hygiene: duplicate serials, cannibalized parts, temporary loan-outs | B | open | Blind spot |
| EAFG-B10 | Pre-flight and embark pack-out manifest | B | open | Blind spot |
| EAFG-B11 | Automated regression checks to promote into the scanner | B | open | Blind spot; an instrument item shared with CP-35 |
| EAFG-B12 | Clock skew and timezone drift across offline devices | B | open | Blind spot |
| EAFG-B13 | Browser policy lockdown on government PCs | B | open | Blind spot |
| EAFG-B14 | Autonomous loop hallucination of unverified items | B | open | Blind spot; a governance item over both sides' loops |

## 9. From the representation verdicts (RP)

Source: webapp-loop/representation-verdicts.md (REPRESENTATION-
VERDICTS-2026-12-21.md in both Drive folders), the grading of the
deployed checkpoint-013 face's data representation, added
2026-12-21 under §2 as the register's first maintenance act after
seeding. The evidence is the owner's loaded-face captures from
the deployed URL (2026-12-21 07:00 to 07:02 EST) and the deployed
tree's source. All items stand on Gemini's line (G) as deployed;
RP-01 and RP-02 were convicted on this side's tree in the
home-defect register (P2, P1) and cured there, and stand open
here on G's face. Owner unclaimed throughout. The class is the
grading basis's fourth family (data representation), recorded in
WEBAPP-LOOP-PLAN.md §5A in the same act.

| ID | Gap | Lines | State | Note |
| --- | --- | --- | --- | --- |
| RP-01 | The Packs panel narrates the working-state composite as operator prose (probes, OPFS internals, sentinel, save-back mechanics) | G | open | Convicted on F as home-defect P2, cured there; stands whole on G's deployed face (CP-30) |
| RP-02 | The export instruction line stands under the export buttons | G | open | Convicted on F as home-defect P1, cured there; stands on G |
| RP-03 | The Packs panel's header line serves internal identifiers and cache mechanics as opening text, with a help affordance | G | open | The popover class convicted on F (P3); the header-line form is new on G (CP-01) |
| RP-04 | The build version string renders in the panel foot, and a Motion button stands outside any settings surface | G | open | Cross-point DV-022's apparatus legs; the version string's packs-area standing was credited at the fourth pass as a header cure |
| RP-05 | Place renders the location tree and node contents as raw bullet lists, a 95-item node in one undifferentiated run | G | open | New on G; the build's structured-row form stands elsewhere in the same product (CP-06, CP-25) |
| RP-06 | The no-location tray carries an explanatory sentence in its empty state | G | open | The class convicted and cured on F; this wording is G's own instance |
| RP-07 | The Register item detail serves the record as a raw field dump in schema order | G | open | New on G |
| RP-08 | The Provenance row serves internal vocabulary raw (enum strings, status codes) and composes an unfinished value where a field is empty | G | open | No served label mapping at the seam; Register.tsx lines 136 to 137 in the cp013 tree |
| RP-09 | Empty and unset fields stand on the face: an empty Source row, "Not set" as a standing value | G | open | Honest absence not rendered in its form |
| RP-10 | Identity joins two identifiers into one character-separated string in one cell | G | open | Separation is structural, never characters |
| RP-11 | The persistence mechanism is narrated in a section heading ("Condition record (persists in SQLite pack)") | G | open | RP-01's family in heading form |
| RP-12 | The condition form's note field clips its own placeholder text at phone width | G | open | Form composition at phone width; the truncation bar |
| RP-13 | A zero count stands as a section heading ("Photographs held against this item: 0") | G | open | An absence carried in heading form |
| RP-14 | The phone navigation presents as a collapsed rail sliver (a glyph, an empty outline, a chevron) bleeding into every surface | G | open | Cross-point DV-022: the fourth pass credited the navigation leg on the skeleton's 0 px overflow; the deployed face's presentation qualifies the credit, the row's other legs unchanged |

## Standing counts

177 items: open 157, implemented-unverified 7, closed-verified 10,
closed-other 3, claimed 0, superseded 0, carried 0. (Seeded
2026-12-20 at 163 items; §9's fourteen representation items added
2026-12-21, all open.) The register's next edition is a
maintenance act under §2, not a new document: the living copies
move in place, and every state change lands with its evidence in
the same act that produced it.
