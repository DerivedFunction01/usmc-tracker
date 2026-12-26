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

Publication: the single copy stands here, at docs/GAP-REGISTER.md
on the gap-register-2026-12-20 branch of the public repository. The
research-home file webapp-loop/gap-register.md is a pointer to this
copy and carries no document content. Drive editions are publication
copies issued at refresh stages, not living copies.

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
| DV-002 | CB-0: the scanner's recorded verdict against the 0-error form | G | archived (act V3) | Closed residue: the row stands whole and unedited in webapp-loop/gap-register-archive.md (batch 1, 2026-12-21), consumed by gemini-critic-3.md (the third pass graded CB-0 at 19/19 over checkpoint-012) |
| DV-003 | CB-SF2: decision act and requisition leg | B | open | Consolidated at CP-17 |
| DV-004 | CB-SF5: count-session scope, pack round-trip leg | B | open | Consolidated at CP-12 |
| DV-005 | CB-SF6: lifecycle acts, satisfaction | B | open | Consolidated at CP-18 |
| DV-006 | CB-SF7: queue resolution acts, satisfaction | B | open | Consolidated at CP-10 |
| DV-007 | CB-SF8: custody kinds and directing authority | B | open | Consolidated at CP-19 |
| DV-008 | CB-SF9: kit-split derivation, surface-consumption leg | B | open | Consolidated at CP-21 |
| DV-009 | CB-SF10: location movement record, satisfaction | B | open | Consolidated at CP-24 |
| DV-010 | CB-SF11: programme-to-record linkage (the closure claim) | G | archived (act V3) | Closed residue: the row stands whole and unedited in webapp-loop/gap-register-archive.md (batch 1, 2026-12-21), consumed by gemini-critic-6.md (checkpoint-015’s carriage of CB-SF11 open by name, graded in place) |
| DV-011 | MANIFEST-SHA-PLACEHOLDER: literal values in the EAF pack manifest | G | archived (act V3) | Closed residue: the row stands whole and unedited in webapp-loop/gap-register-archive.md (batch 1, 2026-12-21), consumed by gemini-critic-3.md (DV-024’s closure over the same pack-manifest ground) |
| DV-012 | Checkpoint-009 blind critic PASS against its own live QA | G | archived (act V3) | Closed residue: the row stands whole and unedited in webapp-loop/gap-register-archive.md (batch 1, 2026-12-21), consumed by gemini-critic-3.md (checkpoint-012’s bill and live QA graded over the successor line) |
| DV-013 | Test harness: the round-trip verdict | G | closed-verified | Closed-verified by the twenty-ninth pass (gemini-critic-29.md, finding 1): the named evidence act executed over the promoted checkpoint-038 tree in a clean npm ci environment on this side's harness (npm ci exit 0, 132 packages; fflate declared ^0.8.2, installed 0.8.4, resolving to node_modules/fflate/esm/index.mjs and importing cleanly), the sequential roundtrip runs closing for both populations (eaf exit 0, Phase 1 13/13 and Phase 2 10/10, session CS-MY0N7RBHVL5; motor-t exit 0, Phase 1 13/13 and Phase 2 10/10, session CS-MY0N8Q0GRA7), and the in-tree roundtrip summary's html_sha256 (809c24de...) verified against the shipped dist by direct hash; the environment difference (Node v24.22.1 here, Node 18 on the candidate's runs) is recorded on the closure's face in the verdict |
| DV-014 | Checkpoint-008 Motor T pack as the register's population of record | G | implemented-unverified | The flag stands on the claim, not the content (stand-in rule); consolidated at CP-37 Closing leg restated (2026-12-24, MTD-08's closure census): the row stands implemented-unverified with CP-37 on the same evidence and disposition; the population-of-record claim keeps its flag on the claim, per the stand-in rule. |
| DV-015 | Checkpoint-008 Vercel/Postgres backend as the served face | G | open | This side's deployment of a patched cp009 tree is deployment evidence, not a G published-set cure (CP-34) |
| DV-016 | Checkpoint-009 in-tree manifest identity | G | archived (act V3) | Closed residue: the row stands whole and unedited in webapp-loop/gap-register-archive.md (batch 1, 2026-12-21), consumed by gemini-critic-7.md (the in-tree manifest identity graded over the promoted checkpoint-016 in DV-034’s legs) |
| DV-017 | Checkpoint-009 events density: the live QA's PASS row | G | open | Moved at the third pass: the fix stands merged, no pack-loaded re-run stands (CP-08). Candidate pass (gemini-critic-cp016-candidate.md): moved at candidate grade, register-scale loaded captures standing for Home and Register on both packs; the priced events check still unstood. Candidate pass 2 (gemini-critic-cp016-r5.md): no movement; the r5 candidate's capture set broadens to thirty with four more faces standing, the priced events face probed in none of them |
| DV-018 | VERDICT-VALIDATION-CP007: its eight "already closed" items | G | archived (act V3) | Closed residue: the row stands whole and unedited in webapp-loop/gap-register-archive.md (batch 1, 2026-12-21), consumed by gemini-critic-3.md (the successor tree graded over the eight items’ ground) |
| DV-019 | Checkpoint-002: the named scanner absent from the published tree | G | archived (act V3) | Closed residue: the row stands whole and unedited in webapp-loop/gap-register-archive.md (batch 1, 2026-12-21), consumed by gemini-critic-3.md (checkpoint-012 graded with the named scanner standing in its tree) |
| DV-020 | Checkpoint-002: the EAF pack's stale asset index | G | archived (act V3) | Closed residue: the row stands whole and unedited in webapp-loop/gap-register-archive.md (batch 1, 2026-12-21), consumed by gemini-critic-3.md (checkpoint-012’s pack index ground re-derived in DV-021’s reading) |
| DV-021 | entry_count: the pack manifest's counting convention | G | open | Carried unchanged into the rebased branch (addendum: 162 vs 161) (CP-38) Reconciliation (2026-12-22, OH-01-W2-WRAPUP candidate tree): cured at candidate grade — the EAF pack manifests state entry_count 161 with format_counts 71 + 89 + 1 = 161 and the counting convention on the manifest's face; the 162-vs-161 discrepancy no longer stands in this tree. Closure awaits promoted evidence under the register's closure rule. |
| DV-022 | The shell against the owner's navigation and settings rulings | G | open | cp011 cured named header items; the chip form stands on G's published bundle (CP-01, CP-03) Reconciliation (2026-12-22, OH-01-W2-WRAPUP candidate tree): partially cured — the settings-class controls stand carried in the app shell in source (UnifiedApp.tsx); the chip form's rendered standing is a loaded-drive leg no static tree settles, and the CP-01/CP-03 ground is not fully cured in source. The row stands. |
| DV-023 | Population identity: the hardcoded title and the pack-gated face | G | open | Confirmed on cp012's bundle at the third pass (CP-02, CP-07) Reconciliation (2026-12-22, OH-01-W2-WRAPUP candidate tree): partially cured — the identity leg stands in manifest form (display_name 'EAF Tracker'); the population-identity leg stands in part (evidence/ax_skeleton.json still reads pack_pill 'eaf (65 items)' against the register population) and the pack-gated boot face is a runtime leg. The row stands. |
| DV-024 | The EAF pack manifest's source_archive digest | G | closed-verified | Third pass (gemini-critic-3.md); ask 7 met |
| DV-025 | Version identity across the served face | G | open | Cure verified in Gemini's rebased branch (addendum); carriage into a checkpoint is ask 6 for cp013 Reconciliation (2026-12-22, OH-01-W2-WRAPUP candidate tree): partially cured — version parity stands in the main (package.json, server router, api wrapper, and the app all read 3.17.0-oh01-w2); the standing leg is the tree's own evidence (ax_skeleton.json header_app_version 'v3.16.0 (oh01-r6)' against its version_banner on all six snapshots). The row stands. |
| DV-026 | The hosted adapter's runtime location read | G | closed-verified | As DV-025: cure in the branch, carriage outstanding. Candidate pass (gemini-critic-cp017-r3.md): the cure stands reversed in the checkpoint-017 r3 candidate's tree at candidate grade (the hosted config's ?pack= window.location.search read, this side's scanner convicting it at 2 errors over the tree; the mechanism is Gemini's ?pack= precedence cure for its r1 audit's P2-7); the item's source row stays closed on its checkpoint-014 evidence, and the promoted checkpoint-017 pass reopens it if the finalized tree carries the read. Candidate pass (gemini-critic-cp017-r5.md): the regression stands in the checkpoint-017 r5 candidate's tree at candidate grade for the second candidate running (the same ?pack= window.location.search read at config.ts line 14, this side's scanner convicting it at 2 errors over the tree); Gemini's r5 audit names the same read as its P2-1 promotion condition; the item's source row stays closed on its checkpoint-014 evidence, and the promoted checkpoint-017 pass reopens it if the finalized tree carries the read. Candidate pass (gemini-critic-cp017-r6.md): the regression stands in the checkpoint-017 r6 candidate's tree at candidate grade for the third candidate running (the same ?pack= window.location.search read at config.ts line 14, read in the tree by this side), against the candidate closure's FIXED claim, which cures a read in SpatialModelsPanel.tsx and does not reach the convicted file; the item's source row stays closed on its checkpoint-014 evidence, and the promoted checkpoint-017 pass reopens it if the finalized tree carries the read. Candidate pass (gemini-critic-cp017-r8.md): the regression stands in the checkpoint-017 r8 candidate's tree at candidate grade for the fourth candidate running (the same ?pack= window.location.search read at config.ts lines 14 to 17, read in the tree by this side); the candidate's closure does not claim the row at all, its register answering its r7-audit items; the item's source row stays closed on its checkpoint-014 evidence, and the promoted checkpoint-017 pass reopens it if the finalized tree carries the read Promoted pass (gemini-critic-8.md): the item REOPENS on promoted-tree evidence: the same ?pack= window.location.search read stands in the promoted checkpoint-017 finalized tree at src/adapters/hosted-web/config.ts lines 13 to 17, read in the tree by this side, and ADAPTER-BOUNDARY.md still states the rule it breaks; neither cure form stands. Gemini's devil's-advocate panel over r10 asserts the row CLOSED; the assertion fails on the tree it graded Promoted pass (gemini-critic-9.md): the item CLOSES on promoted-tree evidence: the promoted checkpoint-018's src/adapters/hosted-web/config.ts resolves the pack from the compile-time default and explicit overrides only, the ?pack= window.location.search read gone from the file itself; a census of window.location, location.search, and location.hash over src/adapters returns no read anywhere in the adapter layer; this side's scanner over the promoted tree reads 1,570 checks with 0 RUNTIME-SNIFF errors (its sole error the instrument's own PACK-MANIFEST artifact), and the tree's own widened adapter-runtime-sniff scanner corroborates (13 adapter files, 0 errors). The boundary document's rule stands unrestated because the code now stands inside it. The closure is IP-1's step 1 adapter leg |
| DV-027 | The Motor T pack's directory name | B | closed-verified | Seventh pass (gemini-critic-7.md): the promoted checkpoint-016 tree carries packs/motor-t/ only, no motor_t directory standing, and this side's contract scanner over the tree reads 0 errors, the PACK-MANIFEST error gone |
| DV-028 | The motor-t manifest's source_archive digest | G | open | Digest-less source_archive on the motor-t manifest (addendum) |
| DV-029 | The side-store name assembled by construction in the rebased branch's persistence contract | G | open | The forbidden name assembled from fragments defeats the literal scanners; semantics disclosed in Gemini's report (addendum) |
| DV-030 | The rebase's evidence carriage and gate bill against its published bundle | G | open | The bundle carries no evidence or dist artifact; Gemini's scanner reads 15/19 over the cloned tree (addendum) |
| DV-031 | The bundled skeleton as the predecessor's rendered record | G | archived (pass 23 pruning act, 2026-12-23) | Closed residue: the row stands whole and unedited in webapp-loop/gap-register-archive.md (batch 2, 2026-12-23), consumed by gemini-critic-14.md to gemini-critic-21.md (passes 14 to 21 graded over its ground, its closure and post-closure notes standing in those passes) |
| DV-032 | The motor-t pack's entry_count convention | G | open | The count reconciles under no stated convention; the EAF pack's form makes its count checkable (gemini-critic-6.md, finding 6). Seventh pass (gemini-critic-7.md): moved, not closed: checkpoint-016's motor-t count reconciles arithmetically on its face (154 against format_counts 64 + 83 + 7) and the EAF manifest states its convention by name, but the motor-t manifest states no convention on its own face, so the closing evidence stands unmet on its letter | Candidate note (gemini-critic-cp023-r1.md, finding 5): the candidate adds the entry_count_convention to packs/motor-t/manifest.json matching the eaf pack; the convention leg stands at candidate grade. | Reconciliation (2026-12-22, OH-01-W2-WRAPUP candidate tree): cured at candidate grade — the motor-t manifests state entry_count_convention on their face and entry_count 154 = 64 + 83 + 7. Closure awaits promoted evidence.
| DV-033 | Origin main stale against the checkpoint line (002 to 015) | B | closed-verified | Main advance 2026-12-21: checkpoint-015's tree whole on main at c9e7dc1, fresh-clone verified, published as checkpoint fold-002; the fold line's deltas accounted in the checkpoint's evidence record (reconciliation-verification.md). Successor accounting 2026-12-21: checkpoint-016's tree whole on main at 6b67812 over c9e7dc1, fresh-clone verified (tree 09611b85), published as checkpoint fold-003 (EAF-RELEASE-20261221-1712-fold-003) with channel twin REBASE-6b67812; the delta accounting carried forward in fold-003's evidence record, re-land items reading against the adopted flow-navigation design's sections beside their CP homes. Successor accounting 2026-12-22: checkpoint-017's tree whole on main at 156d16d over 6b67812, fresh-clone verified (tree 40cdf699), published as checkpoint fold-004 (EAF-RELEASE-20261222-0122-fold-004) with channel twin REBASE-156d16d; the delta accounting carried forward in fold-004's evidence record in the same form. Successor accounting 2026-12-22 (pass 9): checkpoint-018's tree whole on main at 4275fc6 over 156d16d, fresh-clone verified (tree 9c6d135e), published as checkpoint fold-005 (EAF-RELEASE-20261222-0216-fold-005) with channel twin REBASE-4275fc6; the delta accounting carried forward in fold-005's evidence record in the same form Successor accounting 2026-12-22 (pass 11): checkpoint-020's tree whole on main at 8e63751 over 1c6c1e6, tree 13e2413f, fresh-clone verified (586 tracked files), published as checkpoint fold-007 (EAF-RELEASE-20261222-0555-fold-007) with channel twin REBASE-8e63751; the delta accounting carried forward in fold-007's evidence record in the same form | Successor accounting 2026-12-22 (pass 12): checkpoint-021's tree whole on main at 56d36d2 over 8e63751, tree 3e5d2070, fresh-clone verified (586 tracked files), published as checkpoint fold-008 (EAF-RELEASE-20261222-0722-fold-008) with channel twin REBASE-56d36d2; the pre-advance main preserved in the rebase archive bundle usmc-tracker-pre-main-advance-cp021-2026-12-22.bundle (SHA-256 104839839fb0a3ea447c31feeb35ab4dcd4af09addf5364effb64bd4a5873e77, bundle-verified with clone-from-bundle proof before the push); DA-FOLD007-01's HEAD symref stands exported in fold-008's bundle, its cure applied at packaging; the delta accounting carried forward in fold-008's evidence record in the same form. Successor accounting 2026-12-22 (pass 13): checkpoint-022's tree whole on main at 5998bea over 56d36d2, tree bc0959dd, fresh-clone verified (587 tracked files), published as checkpoint fold-009 with channel twin REBASE-5998bea; DA-CP21F-01 cured in this promotion on this side's own --check run. Successor accounting 2026-12-22 (pass 14): checkpoint-023's tree whole on main at 969a7b1 over 5998bea, tree 8e0052f1, fresh-clone verified (590 tracked files), published as checkpoint fold-010 (EAF-RELEASE-20261222-1151-fold-010) with channel twin REBASE-969a7b1; the pre-advance main preserved in the rebase archive bundle usmc-tracker-pre-main-advance-cp023-2026-12-22.bundle (SHA-256 9fdaf74b160c0b3f19ad29935e3688589b64fac04dcfb9c15d093b396ccf4e19, bundle-verified with clone-from-bundle proof before the push); the delta accounting carried forward in fold-010's evidence record in the same form; none re-landed by hand. Successor accounting 2026-12-23 (pass 18, completed in the continuation act): checkpoint-027's tree whole on main at 92ba41d over d928684, tree 70acb928, fresh-clone verified (1258 tracked files), published as checkpoint fold-014 (EAF-RELEASE-20261223-0139-fold-014) with channel twin REBASE-92ba41d; the pre-advance main preserved in the rebase archive bundle usmc-tracker-pre-main-advance-cp027-2026-12-23.bundle (SHA-256 03936b03ea193fb1f2000cab9d767a619d57ae696f8408109100f3f415fd8b6b, bundle-verified with clone-from-bundle proof before the push); the delta accounting carried forward in fold-014's evidence record in the same form; none re-landed by hand.
| DV-043 | The checkpoint-022 r1 candidate publishes an empty folder | G | archived (pass 23 pruning act, 2026-12-23) | Closed residue: the row stands whole and unedited in webapp-loop/gap-register-archive.md (batch 2, 2026-12-23), consumed by gemini-critic-14.md (pass 14), the OH-01 W2-remediation candidate pass, and the S1 CP032-RC1 audit section 3 |
| DV-044 | The checkpoint-023 candidate's evidence regeneration is a header re-stamp | G | archived (pass 23 pruning act, 2026-12-23) | Closed residue: the row stands whole and unedited in webapp-loop/gap-register-archive.md (batch 2, 2026-12-23), consumed by gemini-critic-15.md (pass 15 graded the checkpoint-024 line over its ground) |
| DV-045 | The OH-01 candidate's in-tree manifest is its base checkpoint's finalized manifest | G | closed-verified | Filed by the OH-01 R1 candidate pass (gemini-critic-oh01-r1.md, finding 5), mirroring divergence register DV-045: the R1 candidate's in-tree RELEASE-MANIFEST.json is checkpoint-021's finalized manifest (version 3.13.0, FINALIZED_IMMUTABLE) against package version 3.16.0-oh01-r1, and the R2 candidate's is checkpoint-023's finalized manifest (version 3.15.0) against 3.16.0-oh01-r2 (gemini-critic-oh01-r2.md, finding 5); this side's cp016 manifest-version leg (manifest_version_matches_release) FAILs on both trees. The DV-034 class in its candidate form. Cure: a promoted tree whose in-tree manifest is its own, its version standing against its package version, the cp016 leg passing over it. Price: 0.25. Closing leg: this side's cp016 run over a promoted tree carrying its own in-tree manifest. | Reconciliation (2026-12-22, OH-01-W2-WRAPUP candidate tree): cured at candidate grade in its manifest-identity form — the in-tree RELEASE-MANIFEST.json is the candidate's own (release_id oh01-w2-wrapup-candidate; version matching package.json); its register-count leg stands as DV-047 ground in the divergence register. Closure awaits promoted evidence. State moved 2026-12-23 (the master plan's Step 2 accounting cure): the divergence register's DV-045 stands closed-verified on the sixteenth pass (gemini-critic-16.md: the closing evidence met on the promoted checkpoint-025 tree, the cp016 manifest-version leg PASS, the deployed /api/health answering 3.19.0-cp025-rc2), and this mirror moves with its source under the register's currency rule.
| DV-034 | The checkpoint-016 candidate's in-tree manifest identity | G | closed-verified | Filed at the candidate pass (gemini-critic-cp016-candidate.md): the r3 candidate's in-tree manifest is checkpoint-015's verbatim and no folder manifest stands; promotion requires a manifest of the checkpoint's own. Candidate pass 2 (gemini-critic-cp016-r5.md): the r5 candidate carries the standing unchanged (the in-tree file does not differ from the r3 candidate's; no folder manifest stands). Candidate pass 3 (gemini-critic-cp016-r6.md): the r6 candidate answers the folder leg in form (its folder RELEASE-MANIFEST.json is its own, release_id and version 3.8.0, CANDIDATE_READY_FOR_EVAL, zero self-graded PASS); its artifacts table verifies against nothing published (no tarball or dist files stand in the folder or anywhere in Drive) and the in-tree leg is unverifiable, no tree being published. Candidate pass 4 (gemini-critic-cp016-r7.md): the r7 candidate answers the folder leg in form for the second candidate running (its folder manifest its own, r7 revision, 3.8.0, CANDIDATE_READY_FOR_EVAL); the same two legs stand (its artifacts table's digests verify against nothing published, no r7 tarball standing anywhere; the in-tree leg unverifiable). Seventh pass (gemini-critic-7.md): the promoted checkpoint-016 cures the folder and digest legs (the folder manifest is the checkpoint's own, FINALIZED_PASS, its digests verifying against the published artifacts), and the in-tree leg is contradicted inside the promoted tree: its RELEASE-MANIFEST.json is the r7 candidate's verbatim (release_id naming the r7 candidate, status CANDIDATE_READY_FOR_EVAL, immutable false) inside the finalized checkpoint; the item stands open on the in-tree leg alone. Candidate pass (gemini-critic-cp017-r1.md): the checkpoint-017 r1 candidate answers both legs in form at candidate grade (its folder manifest is its own and its digests verify against the published artifacts, hashed by this side; the in-tree manifest is the same file, SHA-256 d96aa752..., correctly stamped as a candidate, with a promote_release.py stamp leg named for finalization); the closing leg is the promoted checkpoint-017's finalized stamp. Candidate pass (gemini-critic-cp017-r3.md): the r3 candidate answers both legs in form at candidate grade for the second candidate running (its folder manifest its own, its digests verifying against the published artifacts, hashed by this side; the in-tree manifest the same file, SHA-256 feab80fc..., its closure list the candidate's own; the promote tooling's screenshots leg hardened, --screenshots-dir required); the closing leg is the promoted checkpoint-017's finalized stamp. Candidate pass (gemini-critic-cp017-r5.md): the r5 candidate answers both legs in form at candidate grade for the third candidate running (its folder manifest its own, its digests verifying against the published artifacts, hashed by this side; the in-tree manifest the same file, SHA-256 44ae5122..., its closure list the candidate's own; the promote tooling's screenshots leg standing hardened); the closing leg is the promoted checkpoint-017's finalized stamp. Candidate pass (gemini-critic-cp017-r6.md): the r6 candidate answers both legs in form at candidate grade for the fourth candidate running (its folder manifest its own, its digests verifying against the published artifacts, hashed by this side; the in-tree manifest the same file, SHA-256 6b0896ed..., its closure list the candidate's own; the promote tooling further hardened, --min-screenshots fail-closed at a default of 32 with a --gate-report PASS check), one form tension standing on the candidate's face (its capture set is 26, below its tooling's floor of 32, and its closure names no tarball digest); the closing leg is the promoted checkpoint-017's finalized stamp. Candidate pass (gemini-critic-cp017-r8.md): the r8 candidate answers both legs in form at candidate grade for the fifth candidate running (its folder manifest its own, its digests verifying against the published artifacts, hashed by this side: offline 9ae97b0a..., hosted 15eaaed2...; the in-tree manifest the same file, SHA-256 fb38ff45...), the two r6 form items cured (the closure names the tarball's digest on its face, f5f5f228... verified; the capture set stands at 56, above the tooling's floor of 32), one form note standing (the manifest's closure list is keyed closed_in_cp017_r6, the r6 candidate's list carried verbatim); the closing leg is the promoted checkpoint-017's finalized stamp. The item stands open Promoted pass (gemini-critic-8.md): the item CLOSES: the promoted checkpoint-017's in-tree RELEASE-MANIFEST.json is the folder manifest field for field, FINALIZED_PASS, immutable, its own closed_in_cp017_r10 closure list, its artifacts table verifying (hosted 9523e558..., offline 2f398ac1...). One form note stands against the closure, not the item: no folder document names the finalized tarball digest f61a3519... Candidate pass (gemini-critic-cp019-r1.md): the manifest legs differ at candidate grade on the checkpoint-019 r1 candidate: the in-tree RELEASE-MANIFEST.json stands at the closure's named digest (2,462 B, SHA-256 a52f7470...), while the folder copy stands at 2,321 B (SHA-256 00abacde...), its content the in-tree content plus a retrieved_at field; the manifest's candidate_revision reads "r2-candidate" against its candidate "r1-candidate", its critic_reference names pass 8, and its screenshots block reads 56 against the folder's 57 files counted by this side. The item stays closed; the note stands against the candidate's form. Candidate pass (gemini-critic-cp019-r2.md): the r1 form defects stand cured in the main at candidate grade on the r2 candidate (the folder manifest is the in-tree file, 3,328 B, equal field for field apart from the retrieval stamp; candidate and candidate_revision both r2-candidate against checkpoint-019 at 3.11.0; generated_at 2026-12-22T08:42:48Z; the screenshots block reads 57, this side's count of the folder); one field stands (critic_reference naming Gemini's DEVILS-ADVOCATE-CRITIC-CP018-FINAL panel, not this side's standing pass). The item stays closed. Candidate pass (gemini-critic-cp019-r3.md): the form stands cured in the main for the second candidate running on the r3 candidate (the folder manifest is the in-tree file, 3,242 B; the identity fields the candidate's own; the screenshots count 57 derived from the folder, none stub-sized); one field stands (critic_reference naming Gemini's DA-CP019-R2 panel, not this side's r2 candidate verdict). The item stays closed. Candidate pass (gemini-critic-cp019-r4.md): the form stands cured in the main for the third candidate running on the r4 candidate (the folder manifest is the in-tree file, 3,267 B; the identity fields the candidate's own; the screenshots count 57 derived from the folder); one field stands (critic_reference naming Gemini's DA-CP019-R3 panel, not this side's r3 candidate verdict). The item stays closed Candidate pass (gemini-critic-cp019-r5.md): the top-level form regresses (the folder manifest the r4 candidate's, its digests the r4 artifacts', supersedes naming r3; the in-tree file the same stale file). The item stays closed. Candidate pass (gemini-critic-cp019-r6.md): the staleness stands cured in form (the folder manifest the r6 candidate's own, its artifacts verifying; the in-tree file the same file). The item stays closed; the closing leg is the promoted checkpoint's finalized in-tree stamp. Promoted pass (gemini-critic-10.md): the item REOPENS on the in-tree leg alone: the promoted checkpoint-019's folder manifest is its own and finalized (FINALIZED_IMMUTABLE, digests verifying), and its in-tree RELEASE-MANIFEST.json is the r6 candidate's manifest verbatim (MD5 e1efd5ef..., CANDIDATE_READY_FOR_EVAL, immutable false) inside the finalized checkpoint. The item stands open on the in-tree leg. Promoted pass (gemini-critic-11.md): the item CLOSES on promoted-tree evidence: the promoted checkpoint-020's in-tree RELEASE-MANIFEST.json is the finalized checkpoint's own (FINALIZED_IMMUTABLE, immutable true, candidate_revision null), stamped inside the tarball at promotion, its artifacts table verifying against the published artifacts hashed by this side; one form note stands (parent_candidate naming the r1 candidate where promoted_from_candidate_revision correctly reads r2-candidate). The item stands closed-verified |
| DV-035 | The offline artifact's Drive URLs | G | archived (act V3) | Closed residue: the row stands whole and unedited in webapp-loop/gap-register-archive.md (batch 1, 2026-12-21), consumed by gemini-critic-cp017-r1.md (the checkpoint-017 candidate’s offline artifact verified over this row’s ground) |
| DV-036 | The ports seam bypassed in its letter | G | implemented-unverified | Filed by the layout and separation audit (layout-separation-audit.md, verdict 3): 23 non-port core imports from views and themes in the promoted checkpoint-017 tree (derivation and xlsx writing called from components, core/data JSON imported by components, core/utils into the theme's io matcher), BiDashboard's direct localStorage, and the ESLint G1 enforcement standing as a ten-name denylist none of the reaches names. The seam's substance holds (zero SQL, store, or fetch in components). Claimed by IP-8 State moved 2026-12-23 (the master plan's Step 2 accounting cure): the divergence register's row stands implemented-unverified on the backend act's landing (origin main 405be15; the divergence register's landing act, its records commit 0f23399), and this mirror moves with its source under the register's currency rule. |
| DV-037 | The core imports the adapter layer | G | implemented-unverified | Filed by the layout and separation audit (verdict 1): src/core/waveA/waveAStateAdapter.ts line 4 imports createAdapters from src/adapters, the core constructing the adapter bundle against the hexagonal direction the boundary document claims; the adapters' own imports are clean. DV-026 cited as the boundary's other instance, not re-filed. Claimed by IP-8 State moved 2026-12-23 (the master plan's Step 2 accounting cure): the divergence register's row stands implemented-unverified on the backend act's landing (origin main 405be15; the divergence register's landing act, its records commit 0f23399), and this mirror moves with its source under the register's currency rule. |
| DV-038 | No single home for the domain model | G | implemented-unverified | Filed by the layout and separation audit (verdict 2): no model module in the promoted checkpoint-017 tree; the record's shape minted per port (AnalyticsItemRow, ShadowBoardItem, MediaMappingRecord, the spatial item types) and re-minted in the theme (IoCatalogItem, MroQueueItem, Q5FamilyRecord); 143 type declarations in core, 74 in the theme, none the record's definition. Claimed by IP-8 Reconciliation (2026-12-22, OH-01-W2-WRAPUP candidate tree): partially cured — a single model home now stands at src/models/ per the candidate's layer-boundaries document; that document states backward-compatible re-export shims remain at the legacy paths, so the re-minting is consolidated, not eliminated. The row stands. State moved 2026-12-23 (the master plan's Step 2 accounting cure): the divergence register's row stands implemented-unverified on the backend act's landing (origin main 405be15; the divergence register's landing act, its records commit 0f23399), and this mirror moves with its source under the register's currency rule. |
| DV-039 | Two component systems | G | open | Filed by the layout and separation audit (verdict 4): the src/ui kit (26 files) consumed by the theme through 3 re-export shims and by the views zero times, the theme implementing its own surface components in place; no document names the component layer of record. Claimed by IP-8 Reconciliation (2026-12-22, OH-01-W2-WRAPUP candidate tree): partially cured — src/ui stands with 30 files and views import from it in part; the theme still implements its own surface components, so the two-component-systems ground stands in part. The row stands. |
| DV-040 | The layout documents describe a tree that is not this one | G | open | Filed by the layout and separation audit (verdict 7): ADAPTER-BOUNDARY.md and AGENTS.md are checkpoint-007 texts and REPO-LAYOUT.md a checkpoint-001 text over the v3.9.0 tree; their counts (62/79 pack assets against the measured 71/89), server listing (packRegistry and pgStore omitted), and server-shares-themes claim all fail the fresh-clone census; the vendored sds_bundle layers scanner scans a Python backend/ tree that does not exist in the repo. Claimed by IP-8 |
| DV-041 | The candidate tree's server source stands empty | G | closed-verified | Filed by the checkpoint-019 r1 candidate pass (gemini-critic-cp019-r1.md, finding 2): the candidate's published tarball carries server/src/router.ts at 0 bytes (tarball listing, extracted file), where its closure claims the 3.11.0 version bump for that file; the compiled server/dist router still reads VERSION 3.10.0, and the candidate's 7/7 gate battery carries no server-compile or zero-byte leg, so the truncation passed every gate it ran. Cure: the router restored whole at 3.11.0 with the dist regenerated, and a gate leg compiling the server and failing on a zero-byte source file. Price: 0.5. Cross-point DV-015; claimed under IP-7's served-face ground. Candidate pass (gemini-critic-cp019-r2.md): the cure verifies in the r2 candidate's tarball at candidate grade (server/src/router.ts at 22,791 bytes, SHA-256 55308ec1..., VERSION 3.11.0; the compiled router.js regenerated at 24,800 bytes reading 3.11.0; Gemini's panel over the candidate concurring independently); the item stands open on its promoted-tree leg, and the candidate's gate battery still carries no server-compile or zero-byte leg. Candidate pass (gemini-critic-cp019-r3.md): the cure stands re-verified in the r3 candidate's tarball at candidate grade on the same figures; the item stands open on its promoted-tree leg, and the gate battery still carries neither leg. Candidate pass (gemini-critic-cp019-r4.md): the cure stands re-verified in the r4 candidate's tarball at candidate grade on the same figures; the item stands open on the same two legs Candidate pass (gemini-critic-cp019-r5.md): the cure stands re-verified in the r5 candidate's tarball at candidate grade, on the same figures; the item stands open on its promoted-tree leg and its battery leg. Candidate pass (gemini-critic-cp019-r6.md): the cure stands re-verified in the r6 candidate's tarball at candidate grade, on the same figures; the item stands open on the same two legs. Promoted pass (gemini-critic-10.md): the tree legs stand met in the promoted checkpoint-019 (the router source whole at 22,791 bytes, SHA-256 55308ec1..., VERSION 3.11.0; the dist regenerated); the battery leg stands unmet (the gate battery still 7 gates, no server-compile or zero-byte leg in its report). The item stands open on the battery leg alone | Candidate note (gemini-critic-cp022-r1.md, finding 4): the candidate publishes no gate report; the battery leg stands unmet. Promoted note (gemini-critic-13.md, finding 6): the tree legs stand met on checkpoint-022 and the battery leg stands unmet; the row stands open. Candidate note (gemini-critic-cp023-r1.md, finding 6): the candidate's gate report carries the same seven gates; the battery leg stands unmet. Candidate note (gemini-critic-cp023-r2.md, finding 6): the r2 candidate's gate report carries the same seven gates; the battery leg stands unmet. Candidate note (gemini-critic-cp023-r3.md, finding 6): the r3 candidate's gate report carries the same seven gates; the battery leg stands unmet. Candidate note (gemini-critic-cp023-r4.md, finding 6): the r4 candidate's unified battery carries the same seven gates; its two new instruments stand nowhere in its published tree, so no battery leg is verified from them; the row stands open on the battery leg alone. Candidate note (gemini-critic-cp023-r5.md, finding 4): the r5 candidate's battery is the same seven gates and its two new instruments stand nowhere in its published tree; the battery leg stands unmet. Promoted note (gemini-critic-14.md, finding 5): the promoted checkpoint-023's tree legs stand whole and the battery leg stands unmet on the same grounds; the item stands open on the battery leg alone. Candidate note (gemini-critic-oh01-r1.md, finding 4): the battery leg stands in the OH-01 R1 candidate: its blocking gate scanner stands in the candidate's Drive folder, not in its tree, and no dom geometry instrument stands in the tree. Candidate note (gemini-critic-oh01-r2.md, finding 6): the battery leg stands in the OH-01 R2 candidate: the blocking scanner stands in R1's folder and, on the R2 closure's face, in Gemini's scripts folder, but in neither candidate's tree, and its R2 report reached this side as a 0-byte download; the item stands open on the battery leg alone. | Reconciliation (2026-12-22, OH-01-W2-WRAPUP candidate tree): partially cured — the tree leg stands cured (server/src/router.ts at 22,761 bytes; the blocking scanner stands in tree); the battery leg stands (no gate report in the candidate's evidence/ carries a server-compile or zero-byte leg). The row stands. Promoted pass (gemini-critic-28.md, finding 7): the row CLOSES on promoted-tree evidence: the promoted checkpoint-037's gate report carries dv041:server-compile PASS and dv041:zero-byte-source PASS, both standing on this side's check.mjs re-run, and the tree legs stand whole at 3.28.0-cp037-rc1 with parity 9 of 9. The battery leg stands met; the row closes closed-verified. |
| DV-042 | The API wrapper's version comment stands two releases back | G | archived (pass 23 pruning act, 2026-12-23) | Closed residue: the row stands whole and unedited in webapp-loop/gap-register-archive.md (batch 2, 2026-12-23), consumed by gemini-critic-oh01-r2.md, gemini-critic-21.md finding 3, and the S1 CP032-RC1 audit |

## 4. From the contract backlog (CB)

Source: webapp-loop/contract-backlog.md; its Drive edition matches
its home copy. Each item states its satisfaction form and what
stands until satisfied; the states below are that standing in this
register's vocabulary.

| ID | Gap | Lines | State | Closure / note |
| --- | --- | --- | --- | --- |
| CB-0 | The named scanner absent from the published tree (the scanner as a contract) | B | archived (act V3) | Closed residue: the row stands whole and unedited in webapp-loop/gap-register-archive.md (batch 1, 2026-12-21), consumed by gemini-critic-3.md (Gemini’s instrument at 19/19 at checkpoint-012, graded at the third pass) |
| CB-SF2 | The decision act and the requisition leg | B | open | R18 wall; consolidated at CP-17 |
| CB-SF5 | The single-item count-session scope | B | implemented-unverified | R18 wall; per-item scope at code and fixture level on G, the pack round-trip leg standing (CP-12) Execution (2026-12-24, OH-07, landed on dev at 0edafee): the single-item count-session scope stands at code level and on the Sessions surface, the open form carrying the item scope with name-labelled register item options. Closure awaits the union gate account and two-state critic. |
| CB-SF6 | The lifecycle acts | B | implemented-unverified | CP-18. Execution (2026-12-24, OH-03, landed on dev at 4dded58): the performing port stands (useLifecycleActs, every act built through buildLifecycleActRecord) with the Inspector's act form and performed-acts list; closure awaits Union 1's gate account and critic at checkpoint-044 State note (2026-12-24, the Union 2 critic carriage): the Union 2 two-state critic's re-drive of RP-284's two convicted acts over the checkpoint-045 candidate (7f24aaf) stands as this row's performed-list evidence on that tree: the performed Turn-In stands in its record's performed list and the custody transfer stands on the Custody view, each read on a fresh mount. The same drive convicts the History limb on RP-284's record, which stands as RP-284's remaining leg; this row stands implemented-unverified, its closure riding RP-284's account as its face states. |
| CB-SF7 | The resolution acts | B | implemented-unverified | CP-10. Execution (2026-12-24, OH-03, dev 4dded58): buildQueueResolutionAct stands in the domain contracts and useQueueResolutions performs it; a location-assigning triage decision writes its queue-resolution act in the same performance; closure at Union 1 State note (2026-12-24, the Union 2 critic carriage): the Union 2 two-state critic's re-drive of RP-284's two convicted acts over the checkpoint-045 candidate (7f24aaf) stands as this row's performed-list evidence on that tree: the performed Turn-In stands in its record's performed list and the custody transfer stands on the Custody view, each read on a fresh mount. The same drive convicts the History limb on RP-284's record, which stands as RP-284's remaining leg; this row stands implemented-unverified, its closure riding RP-284's account as its face states. |
| CB-SF8 | Custody kinds and expected return | B | implemented-unverified | CP-19. Execution (2026-12-24, OH-03, dev 4dded58): every performed custody record is built through buildCustodyEventRecord, and transfer, loan, and subcustody stand performable on the Custody surface with directing authority and expected return; closure at Union 1 State note (2026-12-24, the Union 2 critic carriage): the Union 2 two-state critic's re-drive of RP-284's two convicted acts over the checkpoint-045 candidate (7f24aaf) stands as this row's performed-list evidence on that tree: the performed Turn-In stands in its record's performed list and the custody transfer stands on the Custody view, each read on a fresh mount. The same drive convicts the History limb on RP-284's record, which stands as RP-284's remaining leg; this row stands implemented-unverified, its closure riding RP-284's account as its face states. |
| CB-SF9 | The kit-split derivation | B | implemented-unverified | CP-21. Execution (2026-12-24, OH-03, dev 4dded58): useKitSplits serves deriveKitSplits and the Inspector's Containment segment consumes it; closure at Union 1 State note (2026-12-24, the Union 2 critic carriage): the Union 2 two-state critic's re-drive of RP-284's two convicted acts over the checkpoint-045 candidate (7f24aaf) stands as this row's performed-list evidence on that tree: the performed Turn-In stands in its record's performed list and the custody transfer stands on the Custody view, each read on a fresh mount. The same drive convicts the History limb on RP-284's record, which stands as RP-284's remaining leg; this row stands implemented-unverified, its closure riding RP-284's account as its face states. |
| CB-SF10 | The location movement record | B | implemented-unverified | CP-24. Execution (2026-12-24, OH-03, dev 4dded58): useItemMovements performs movements through buildLocationMovementRecord, a location-assigning triage decision writes the append-only movement record in the same performance, and History lists an item's movements; closure at Union 1 State note (2026-12-24, the Union 2 critic carriage): the Union 2 two-state critic's re-drive of RP-284's two convicted acts over the checkpoint-045 candidate (7f24aaf) stands as this row's performed-list evidence on that tree: the performed Turn-In stands in its record's performed list and the custody transfer stands on the Custody view, each read on a fresh mount. The same drive convicts the History limb on RP-284's record, which stands as RP-284's remaining leg; this row stands implemented-unverified, its closure riding RP-284's account as its face states. |
| CB-SF11 | The programme-to-record linkage | B | implemented-unverified | Carried open on G's own face at cp011 and cp012; CP-22. Execution (2026-12-24, OH-03, dev 4dded58): useProgrammeExposure serves getProgrammeExposureSummary on the Audit packet's Programme Linkage section in both its forms; closure at Union 1 State note (2026-12-24, the Union 2 critic carriage): the Union 2 two-state critic's re-drive of RP-284's two convicted acts over the checkpoint-045 candidate (7f24aaf) stands as this row's performed-list evidence on that tree: the performed Turn-In stands in its record's performed list and the custody transfer stands on the Custody view, each read on a fresh mount. The same drive convicts the History limb on RP-284's record, which stands as RP-284's remaining leg; this row stands implemented-unverified, its closure riding RP-284's account as its face states. |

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
| SF5 | The served count-session scopes cannot name a single item | B | implemented-unverified | R18 wall; CP-12 Execution (2026-12-24, OH-07, landed on dev at 0edafee): the served count-session scopes name a single item: the Sessions open form carries the item scope with name-labelled options served from the register. Closure awaits the union gate account and two-state critic. |
| SF6 | The lifecycle acts have schema and no act | B | implemented-unverified | CP-18; executed under OH-03 (dev 4dded58), stands whole at CP-18's movement State note (2026-12-24, the Union 2 critic carriage): the Union 2 two-state critic's re-drive of RP-284's two convicted acts over the checkpoint-045 candidate (7f24aaf) stands as this row's performed-list evidence on that tree: the performed Turn-In stands in its record's performed list and the custody transfer stands on the Custody view, each read on a fresh mount. The same drive convicts the History limb on RP-284's record, which stands as RP-284's remaining leg; this row stands implemented-unverified, its closure riding RP-284's account as its face states. |
| SF7 | The resolution queues have no resolution act | B | implemented-unverified | CP-10; executed under OH-03 (dev 4dded58), stands whole at CP-10's movement State note (2026-12-24, the Union 2 critic carriage): the Union 2 two-state critic's re-drive of RP-284's two convicted acts over the checkpoint-045 candidate (7f24aaf) stands as this row's performed-list evidence on that tree: the performed Turn-In stands in its record's performed list and the custody transfer stands on the Custody view, each read on a fresh mount. The same drive convicts the History limb on RP-284's record, which stands as RP-284's remaining leg; this row stands implemented-unverified, its closure riding RP-284's account as its face states. |
| SF8 | Custody kinds and expected return have no writing surface | B | implemented-unverified | CP-19; executed under OH-03 (dev 4dded58), stands whole at CP-19's movement State note (2026-12-24, the Union 2 critic carriage): the Union 2 two-state critic's re-drive of RP-284's two convicted acts over the checkpoint-045 candidate (7f24aaf) stands as this row's performed-list evidence on that tree: the performed Turn-In stands in its record's performed list and the custody transfer stands on the Custody view, each read on a fresh mount. The same drive convicts the History limb on RP-284's record, which stands as RP-284's remaining leg; this row stands implemented-unverified, its closure riding RP-284's account as its face states. |
| SF9 | Kit split state is not derivable | B | implemented-unverified | CP-21; executed under OH-03 (dev 4dded58), stands whole at CP-21's movement State note (2026-12-24, the Union 2 critic carriage): the Union 2 two-state critic's re-drive of RP-284's two convicted acts over the checkpoint-045 candidate (7f24aaf) stands as this row's performed-list evidence on that tree: the performed Turn-In stands in its record's performed list and the custody transfer stands on the Custody view, each read on a fresh mount. The same drive convicts the History limb on RP-284's record, which stands as RP-284's remaining leg; this row stands implemented-unverified, its closure riding RP-284's account as its face states. |
| SF10 | Location is a field, not a movement record | B | implemented-unverified | CP-24; executed under OH-03 (dev 4dded58), stands whole at CP-24's movement State note (2026-12-24, the Union 2 critic carriage): the Union 2 two-state critic's re-drive of RP-284's two convicted acts over the checkpoint-045 candidate (7f24aaf) stands as this row's performed-list evidence on that tree: the performed Turn-In stands in its record's performed list and the custody transfer stands on the Custody view, each read on a fresh mount. The same drive convicts the History limb on RP-284's record, which stands as RP-284's remaining leg; this row stands implemented-unverified, its closure riding RP-284's account as its face states. |
| SF11 | No served field links item rows to programmes | B | implemented-unverified | CP-22; executed under OH-03 (dev 4dded58), stands whole at CP-22's movement State note (2026-12-24, the Union 2 critic carriage): the Union 2 two-state critic's re-drive of RP-284's two convicted acts over the checkpoint-045 candidate (7f24aaf) stands as this row's performed-list evidence on that tree: the performed Turn-In stands in its record's performed list and the custody transfer stands on the Custody view, each read on a fresh mount. The same drive convicts the History limb on RP-284's record, which stands as RP-284's remaining leg; this row stands implemented-unverified, its closure riding RP-284's account as its face states. |
| SF12 | No governed token or component system governs the surfaces | F | open | Filed by the specimen fold against the fold line; CP-06 |
| SF13 | Per-location levels stand nowhere in the register | B | implemented-unverified | CP-11; executed under OH-03 (dev 4dded58) on the derivation's basis restated at CP-11: no per-location min/max setting stands in pack data, and levels derive from standing quantities and shortfall weight; the min/max limb stands open at IO-33 |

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
| IO-02 | Blind count entry with affirmative zero, recount, and sign-off family | B | implemented-unverified | CP-13 Execution (2026-12-24, OH-07, landed on dev at 0edafee): blind count entry stands under the served policy (blind default on), an affirmative zero records through the count act, and the recount and sign-off family stand in the act layer. Closure awaits the union gate account and two-state critic. |
| IO-03 | A phone capture surface that beats the notes app | B | implemented-unverified | CP-14 Execution (2026-12-24, OH-07, landed on dev at 0edafee): the capture surface stands as the Sessions directed queue with its armed scan form, as code capture; the surface leg reads with CP-14's limit (no camera leg stands). Closure awaits the union gate account and two-state critic. |
| IO-04 | Sealed-container readiness inheritance with earliest due | B | open | Class (i), theme-shaped |
| IO-05 | Recount as a new linked session, tolerance-triggered | B | implemented-unverified | CP-13 Execution (2026-12-24, OH-07, landed on dev at 0edafee): recount stands as a new linked session: the recount act spawns the linked per-item session and returns its id. Closure awaits the union gate account and two-state critic. |
| IO-06 | Frozen snapshot as the session's variance comparator | B | implemented-unverified | CP-13 Execution (2026-12-24, OH-07, landed on dev at 0edafee): the frozen snapshot stands as the session's variance comparator: the expected quantity is frozen at open and each capture is classified against it under the served policy. Closure awaits the union gate account and two-state critic. |
| IO-07 | Approver and role-separated sign-off on count close | B | implemented-unverified | CP-13 Execution (2026-12-24, OH-07, landed on dev at 0edafee): approver and role-separated sign-off stand on count close: a review act by the session's own counter is refused by the contract, and the close refuses the counter as their own attester. Closure awaits the union gate account and two-state critic. |
| IO-08 | Coded variance reasons at close | B | implemented-unverified | CP-13 Execution (2026-12-24, OH-07, landed on dev at 0edafee): coded variance reasons stand at close (damage, loss, overage, mislocated, count_error, recount_confirmed, provisional_found, with served labels), chosen per variance on the close form and written on the immutable adjustments. Closure awaits the union gate account and two-state critic. |
| IO-09 | A cycle-count programme: tiered cadence, standing schedule | B | implemented-unverified | CP-13 Execution (2026-12-24, OH-07, landed on dev at 0edafee): the cycle-count programme stands served: every location and kit scope with its class, tiered cadence (A 30, B 90, C 180 days), last closed count, and due flag, derived in queries and carried on the count port. Closure awaits the union gate account and two-state critic. |
| IO-10 | Shift turnover snapshot with since-last diff, served and signed | B | open | CP-20 |
| IO-11 | Spatial asset zip intake in the viewer | B | open | Class (ii) |
| IO-12 | Workbook intake as diff, not overwrite | B | open | CP-16 |
| IO-13 | Back-entry with dual timestamps | B | open | CP-15 |
| IO-14 | The lifecycle acts have schema and no act (SF6 filing) | B | implemented-unverified | Stands whole at SF6 / CP-18; executed under OH-03 (dev 4dded58) on CP-18's movement State note (2026-12-24, the Union 2 critic carriage): the Union 2 two-state critic's re-drive of RP-284's two convicted acts over the checkpoint-045 candidate (7f24aaf) stands as this row's performed-list evidence on that tree: the performed Turn-In stands in its record's performed list and the custody transfer stands on the Custody view, each read on a fresh mount. The same drive convicts the History limb on RP-284's record, which stands as RP-284's remaining leg; this row stands implemented-unverified, its closure riding RP-284's account as its face states. |
| IO-15 | Standalone broken-tool report (SF6 member) | B | open | CP-18 |
| IO-16 | FOD walk-down collection and trending (SF6 member) | B | open | CP-18 |
| IO-17 | The resolution queues have no resolution act (SF7 filing) | B | open | Stands whole at SF7 / CP-10 |
| IO-18 | Custody kinds and expected return (SF8 filing) | B | implemented-unverified | Stands whole at SF8 / CP-19; executed under OH-03 (dev 4dded58) on CP-19's movement State note (2026-12-24, the Union 2 critic carriage): the Union 2 two-state critic's re-drive of RP-284's two convicted acts over the checkpoint-045 candidate (7f24aaf) stands as this row's performed-list evidence on that tree: the performed Turn-In stands in its record's performed list and the custody transfer stands on the Custody view, each read on a fresh mount. The same drive convicts the History limb on RP-284's record, which stands as RP-284's remaining leg; this row stands implemented-unverified, its closure riding RP-284's account as its face states. |
| IO-19 | Kit split state is not derivable (SF9 filing) | B | open | Stands whole at SF9 / CP-21 |
| IO-20 | Location is a field, not a movement record (SF10 filing) | B | open | Stands whole at SF10 / CP-24 |
| IO-21 | Direct register record creation and edit | B | open | CP-09 |
| IO-22 | Unlocated-item triage decisions (under SF2) | B | open | CP-17 |
| IO-23 | The printable count packet | B | implemented-unverified | Flagship output gap; an ancestor count sheet stands on F (CP-40) Execution (2026-12-24, OH-10, landed on dev at 174ac3f): the printable count packet stands in its packet form, the header carrying batch, mode, grouping, count only, on the cured count sheet. The row moves to implemented-unverified on this evidence; its closing leg stands as the row's own decidable leg on the promoted tree (the union critic's account). It does not close on this act alone. |
| IO-24 | In-app print: label grid and shadow board | B | implemented-unverified | Forms stand, contracts ungraded (CP-41) Execution (2026-12-24, OH-10, landed on dev at 174ac3f): the label grid and shadow board forms stand with their contract cures landed in the RP-172 to RP-178 cures. The row moves to implemented-unverified on this evidence; its closing leg stands as the row's own decidable leg on the promoted tree (the union critic's account). It does not close on this act alone. |
| IO-25 | The inspector packet | B | implemented-unverified | CP-41 Execution (2026-12-24, OH-10, landed on dev at 174ac3f): the inspector packet's named contract cures stand landed on the faces the census named (CP-41). The row moves to implemented-unverified on this evidence; its closing leg stands as the row's own decidable leg on the promoted tree (the union critic's account). It does not close on this act alone. |
| IO-26 | The count session's exception report and closing accounting | B | implemented-unverified | CP-42 Execution (2026-12-24, OH-10, landed on dev at 174ac3f): the exception report, closing accounting, and disposition certificate stand as produced outputs at close (CP-42). The row moves to implemented-unverified on this evidence; its closing leg stands as the row's own decidable leg on the promoted tree (the union critic's account). It does not close on this act alone. |
| IO-27 | The import error file | B | open | CP-16, CP-43 |
| IO-28 | Records-only scoped export | B | implemented-unverified | CP-43 Execution (2026-12-24, OH-10, landed on dev at 174ac3f): the records-only scoped export stands (CP-43); the workbook's no-change disposition stands as filed. The row moves to implemented-unverified on this evidence; its closing leg stands as the row's own decidable leg on the promoted tree (the union critic's account). It does not close on this act alone. |
| IO-29 | The readiness report suite in-app | B | open | CP-08 |
| IO-30 | Bulk actions on the served indexes | B | open | Specimen fold; CP-09's family |
| IO-31 | Capture by scanning: barcode and code capture | B | implemented-unverified | Specimen fold; CP-14 Execution (2026-12-24, OH-07, landed on dev at 0edafee): capture by scanning stands as code capture: the scan lands on its line by id, part number, or NSN; a register item not on a line enters as an unexpected line; an unknown code opens the provisional form. No camera leg stands. Closure awaits the union gate account and two-state critic. |
| IO-32 | Global search across object types, with saved views | B | implemented-unverified | Specimen fold; CP-05 Execution (2026-12-24, OH-05, landed on dev at 5b83637): global search across object types stands in the palette; saved searches stand as its saved-views form in the same empty state. Closure awaits the union gate account and two-state critic. |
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
| CP-05 | Command palette, global search, inspector, and saved views | B | implemented-unverified | Partial (B): palette and scoped searches stand; one global search and saved views stand on neither line Execution (2026-12-24, OH-05, landed on dev at 5b83637): one global search stands as the palette whole; saved searches stand as a named group in the palette's empty state with its save act. Closure awaits the union gate account and two-state critic. |
| CP-06 | Governed token and component system | B | open | Open (F): a token set stands, no component library or governance gate. Uncensused (G) |
| CP-07 | First run, empty states, and data-basis honesty | B | open | Cured (F). Partial (G): the face boots at no pack loaded with an import instruction |
| CP-08 | Home analytics, readiness reporting, and events density | B | open | Density cured (F). Open (G): no pack-loaded density run stands in a successor checkpoint's QA |
| CP-09 | Register record creation and edit | B | open | Open (B): no act creates or edits a register record on either line |
| CP-10 | Resolution queues: destinations, work lists, and settlement acts | B | implemented-unverified | Implemented (B): the settlement act stands — buildQueueResolutionAct in the domain contracts (a queue settles only with its settled value and its settler named), performed through useQueueResolutions, and a location-assigning triage decision settles its queue in the same performance. Executed under OH-03 (dev 4dded58); closure awaits Union 1's gate account and critic at checkpoint-044 State note (2026-12-24, the Union 2 critic carriage): the Union 2 two-state critic's re-drive of RP-284's two convicted acts over the checkpoint-045 candidate (7f24aaf) stands as this row's performed-list evidence on that tree: the performed Turn-In stands in its record's performed list and the custody transfer stands on the Custody view, each read on a fresh mount. The same drive convicts the History limb on RP-284's record, which stands as RP-284's remaining leg; this row stands implemented-unverified, its closure riding RP-284's account as its face states. |
| CP-11 | Per-location levels and the low-stock derivation | B | implemented-unverified | Implemented (B) on the derivation's basis: deriveLocationLevels serves each location's levels (items standing, summed on-hand, shortfall items and units short, low-stock item ids named) from the register's standing quantities, consumed at Place's selected location; no per-location min/max setting stands in pack data, so no threshold leg stands and the min/max limb stands open at IO-33. Executed under OH-03 (dev 4dded58); closure at Union 1 |
| CP-12 | Count-session scopes, including the per-item scope | B | implemented-unverified | Open (F): kit and location scopes only. Partial (G): per-item scope at code and fixture level, round-trip leg standing Execution (2026-12-24, OH-07, landed on dev at 0edafee): the count-session scopes, including the per-item scope, stand at code level and on the Sessions surface. Its round-trip leg reads with DV-004: the per-item round trip was not run in this act and stands as that row's named next leg. Closure awaits the union gate account and two-state critic. |
| CP-13 | Count close programme: blind entry, comparator, recount, sign-off, coded reasons, cadence | B | implemented-unverified | Partial (B): surface forms stand; the programme elements stand open or unproven in served form Execution (2026-12-24, OH-07, landed on dev at 0edafee): the count close programme stands through the served session representation: blind entry under the served policy, the expected quantity frozen at open as the variance comparator, recount as a new linked per-item session, role-separated sign-off (the counter's self-review and self-close refused), coded variance reasons at close, and the cycle programme served whole with its tiered cadence and due flags. Closure awaits the union gate account and two-state critic. |
| CP-14 | Capture at the act: phone capture surface and barcode or code capture | B | implemented-unverified | Partial (B): code-entry form stands on F; no camera or scanner leg stands Execution (2026-12-24, OH-07, landed on dev at 0edafee): capture at the act stands on the scan leg as code capture: a scan resolves by id, part number, or NSN onto its line. No camera leg stands; this movement carries that limit on its face. Closure awaits the union gate account and two-state critic. |
| CP-15 | Transcription intake and back-entry | B | open | Partial (B): the intake surface stands on F; the served propose-and-confirm loop stands open |
| CP-16 | Workbook intake and import error forms | B | open | Open (B): import succeeds whole or refuses whole on both lines |
| CP-17 | Decision acts and the requisition leg | B | open | Open (B): no served decision act, no requisition state change |
| CP-18 | Lifecycle acts and lifecycle records | B | implemented-unverified | Implemented (B): the acts write — useLifecycleActs performs every kind through buildLifecycleActRecord, the Register Inspector carries the act form and the item's performed-acts list, and the storage round trip stands in the node suite for every act kind. Executed under OH-03 (dev 4dded58); closure at Union 1 State note (2026-12-24, the Union 2 critic carriage): the Union 2 two-state critic's re-drive of RP-284's two convicted acts over the checkpoint-045 candidate (7f24aaf) stands as this row's performed-list evidence on that tree: the performed Turn-In stands in its record's performed list and the custody transfer stands on the Custody view, each read on a fresh mount. The same drive convicts the History limb on RP-284's record, which stands as RP-284's remaining leg; this row stands implemented-unverified, its closure riding RP-284's account as its face states. |
| CP-19 | Custody kinds, directing authority, records travel, expected return | B | implemented-unverified | Implemented (B): every performed custody record is built through buildCustodyEventRecord, so directing authority binds at performance on the kinds that require it and expected return is carried; transfer, loan, and subcustody stand performable on the Custody surface beside checkout, return, and flag-broken. Executed under OH-03 (dev 4dded58); closure at Union 1 State note (2026-12-24, the Union 2 critic carriage): the Union 2 two-state critic's re-drive of RP-284's two convicted acts over the checkpoint-045 candidate (7f24aaf) stands as this row's performed-list evidence on that tree: the performed Turn-In stands in its record's performed list and the custody transfer stands on the Custody view, each read on a fresh mount. The same drive convicts the History limb on RP-284's record, which stands as RP-284's remaining leg; this row stands implemented-unverified, its closure riding RP-284's account as its face states. |
| CP-20 | Shift turnover and the External Custody Holder shell | B | open | Open (B): no served signed turnover object, no second shell |
| CP-21 | Kit-split derivation and surface consumption | B | implemented-unverified | Implemented (B): the derivation is served through useKitSplits and consumed in the Register Inspector's Containment segment, each kit's split standing read there. Executed under OH-03 (dev 4dded58); the consumption reading grades at Union 1 State note (2026-12-24, the Union 2 critic carriage): the Union 2 two-state critic's re-drive of RP-284's two convicted acts over the checkpoint-045 candidate (7f24aaf) stands as this row's performed-list evidence on that tree: the performed Turn-In stands in its record's performed list and the custody transfer stands on the Custody view, each read on a fresh mount. The same drive convicts the History limb on RP-284's record, which stands as RP-284's remaining leg; this row stands implemented-unverified, its closure riding RP-284's account as its face states. |
| CP-22 | Programme-to-record linkage and the audit partition | B | implemented-unverified | Implemented (B): getProgrammeExposureSummary is served through useProgrammeExposure on the Audit packet's Programme Linkage section, the linked partition and the unlinked disclosure both standing in served form. Executed under OH-03 (dev 4dded58); closure at Union 1 State note (2026-12-24, the Union 2 critic carriage): the Union 2 two-state critic's re-drive of RP-284's two convicted acts over the checkpoint-045 candidate (7f24aaf) stands as this row's performed-list evidence on that tree: the performed Turn-In stands in its record's performed list and the custody transfer stands on the Custody view, each read on a fresh mount. The same drive convicts the History limb on RP-284's record, which stands as RP-284's remaining leg; this row stands implemented-unverified, its closure riding RP-284's account as its face states. |
| CP-23 | Evidence-to-slot attachment derivation | B | open | Legacy-only in its source (SF1): the pass first establishes whether an analogue stands on the current lines |
| CP-24 | Location movement record | B | implemented-unverified | Implemented (B): movements perform through useItemMovements under buildLocationMovementRecord; a location-assigning triage decision writes its append-only movement record in the same performance, and the Inspector's History lists the item's trail. Executed under OH-03 (dev 4dded58); closure at Union 1 State note (2026-12-24, the Union 2 critic carriage): the Union 2 two-state critic's re-drive of RP-284's two convicted acts over the checkpoint-045 candidate (7f24aaf) stands as this row's performed-list evidence on that tree: the performed Turn-In stands in its record's performed list and the custody transfer stands on the Custody view, each read on a fresh mount. The same drive convicts the History limb on RP-284's record, which stands as RP-284's remaining leg; this row stands implemented-unverified, its closure riding RP-284's account as its face states. |
| CP-25 | Spatial and place surfaces: proxy models, anchored callouts, fidelity presentation | B | implemented-unverified | Stand-in presentation open (B): proxy existence is not a flag (the stand-in rule); zero anchored regions in held data on F Execution (OH-06, landed on dev at f4b1ec5): the row moves open to implemented-unverified on its spatial leg (structures and their contents stand as typed objects with anchored placement); the row's plate-fidelity leg is not this act's evidence and stands on OH-04's evidence (the media substrate and plate citation acts, landed on dev). |
| CP-26 | Media mappings and the asset delivery path | B | implemented-unverified | Partial (F): the interface swaps cleanly, media flows through the store's own cache, not the port Execution (2026-12-24, OH-04, landed on dev at 1c6770a): the media family's delivery flows through the port: Plates' both image legs, the media surface's resolver and plate path, Register's photographs through the register port. Closure awaits Union 2's gate account and two-state critic. |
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
| CP-37 | Populations of record: the Motor T register pack and the showcase | B | implemented-unverified | Claim open (G): no 80-row pack stands in G's tree. Standing (F): the 80-row register pack stands built, distinct from any showcase Closing leg restated (2026-12-24, MTD-08's closure census): the two populations stand distinct and never blended on the census's re-measured readings (the 80-row register pack the population of record, register_ver mt-reg-2026.12.24-mtd06 on the deployed face; the 612-row showcase beside it, each counted separately in every census); closing leg the promoted-tree critic account at the plan's promotion (Union 2's promotion critic over the checkpoint-045 face). |
| CP-38 | Pack manifest conventions and release identity | B | open | Open (G): entry counting, source_archive, and version face items (DV-021, DV-024 closed, DV-025, DV-028) |
| CP-39 | Publication transport and checkpoint form | B | open | Programme machinery, not an app defect: the checkpoint form's divergence stands as an observation, adopted by neither side |
| CP-40 | Printable count packet and the downtime period packet | B | implemented-unverified | Open (B) in full form: an ancestor count sheet stands on F, the priced packet on neither line Execution (2026-12-24, OH-10, landed on dev at 174ac3f): the count packet stands in the IO-23 packet form on the cured count sheet; the downtime period packet stands inside the CP-44 build. The row moves to implemented-unverified on this evidence; its closing leg stands as the row's own decidable leg on the promoted tree (the union critic's account). It does not close on this act alone. |
| CP-41 | In-app print forms: label grid, shadow board, inspector packet | B | implemented-unverified | Forms stand, contracts ungraded (B) Execution (2026-12-24, OH-10, landed on dev at 174ac3f): the print forms' named contract cures stand landed in the RP-172 to RP-183 and RP-225 to RP-228 cures, on the faces the census named. The row moves to implemented-unverified on this evidence; its closing leg stands as the row's own decidable leg on the promoted tree (the union critic's account). It does not close on this act alone. |
| CP-42 | Session exception report, closing accounting, disposition certificate | B | implemented-unverified | Open (B): no exception report, closing accounting, or certificate stands as a produced output Execution (2026-12-24, OH-10, landed on dev at 174ac3f): deriveSessionClosePacket derives the exception report, closing accounting, and disposition certificate whole from served records, served through the count-session port and rendered as a document section with its print act when a closed session is selected. The row moves to implemented-unverified on this evidence; its closing leg stands as the row's own decidable leg on the promoted tree (the union critic's account). It does not close on this act alone. |
| CP-43 | Scoped export and the workbook's standing shape | B | implemented-unverified | Open (B): exports are whole-database. The workbook's shape stands as a no-change disposition, verified only Execution (2026-12-24, OH-10, landed on dev at 174ac3f): listRecordsForExport serves the register's records alone under a location subtree or the whole register, with the records-only CSV download in the standing export form; the workbook's standing shape stands as the row's no-change disposition, verified only. The row moves to implemented-unverified on this evidence; its closing leg stands as the row's own decidable leg on the promoted tree (the union critic's account). It does not close on this act alone. |
| CP-44 | Downtime period arc: declaration, packet, back-fit, closing reconciliation | B | implemented-unverified | Open (B): the arc does not stand on F at all; unestablished as one arc on either line Execution (2026-12-24, OH-10, landed on dev at 174ac3f): the downtime arc stands whole in its bounded form (D-1 to D-5: the period record and its reserved identifier block, register-line minting, the back-fit proposal and decision builders with segregation, the reconciliation derivation and the closing builder; storage in the Wave A state with the delta bundle carrying the periods; the performing port and the Downtime surface). D-2's reproduced forms (the work order sheet, the VIDS/MAF sheet, the DD Form 1348-1A) are not built in this act: their ground is the held originals in the research tree, and they stand for their own act on those originals; the designed condition-tag form likewise stands for its own act, the packet's count sheet carrying the sign-off fields (counter, verifier) in the count sheet's standing form. The row moves to implemented-unverified on this evidence; its closing leg stands as the row's own decidable leg on the promoted tree (the union critic's account). It does not close on this act alone. |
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
| EAFG-B08 | Printing reality: contrast, page-break slicing, clipped rows | B | implemented-unverified | Blind spot; adjacent to CP-40 to CP-42 Execution (2026-12-24, OH-10, landed on dev at 174ac3f): the print block gains header repetition on every page, row keep-together across page breaks, and black-on-white for the produced documents. The row moves to implemented-unverified on this evidence; its full reading is a print-emulation critic leg on the promoted tree. It does not close on this act alone.. |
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

The alternatives act (2026-12-21, REPRESENTATION-ALTERNATIVES-2026-12-21.md, published beside the verdict in both Drive folders, with its route reference) amended RP-01 to RP-14 with their derived alternatives and filed RP-15 to RP-229 from the full display census of the loaded face: 294 displays counted, 214 census defects, 75 displays standing, and RP-229, the Motor T fixture's EAF schema identity, filed on the owner's verified finding. Every RP row from RP-15 carries its alternative, source, price and Playwright leg in its note.

| ID | Gap | Lines | State | Note |
| --- | --- | --- | --- | --- |
| RP-01 | The Packs panel narrates the working-state composite as operator prose (probes, OPFS internals, sentinel, save-back mechanics) | G | open | Convicted on F as home-defect P2, cured there; stands whole on G's deployed face (CP-30) Alternative: The storage block compacted to the operator facts as state lines behind the panel's details open: the summary line ("Storage: Healthy", or the divergence / unsaved state while either stands) is the face; probes, transports and eviction mechanics stand nowhere Source: cured-F (Lane C's pack-panel compaction). Price: 1. Sixth pass (gemini-critic-6.md, over checkpoint-015): the face leg is cured on the loaded face: the storage block renders as the one summary line ("Storage: Healthy", details collapsed, 24.92 px in the bundled QA record at all six cases) with the diagnostics inside the collapsed details, the form this row's alternative priced; the item stands open on the details' contents, which still narrate the composite when opened. |
| RP-02 | The export instruction line stands under the export buttons | G | open | Convicted on F as home-defect P1, cured there; stands on G Alternative: The line retires; the export block sequences its own acts, as Lane C's cured panel carries it Source: cured-F (Lane C). Price: 0.25 retire. Sixth pass (gemini-critic-6.md): the instruction line no longer stands under the export buttons on the loaded face (the bundled desktop storage capture); the instruction survives inside the storage help popover's text and the conditional unsaved-changes warning, so the item stands open in that reduced form. |
| RP-03 | The Packs panel's header line serves internal identifiers and cache mechanics as opening text, with a help affordance | G | open | The popover class convicted on F (P3); the header-line form is new on G (CP-01) Alternative: The header becomes the manifest line: population and item count as separate elements with the pack's standing; the help affordance drops with its popover class Source: cured-F (Lane C loaded panel; Lane A identity line). Price: 1. |
| RP-04 | The build version string renders in the panel foot, and a Motion button stands outside any settings surface | G | implemented-unverified | Cross-point DV-022's apparatus legs; the version string's packs-area standing was credited at the fourth pass as a header cure Alternative: The version string stands nowhere on the face; motion is derived from the OS setting, and its control, where one stands, stands inside the Settings surface Source: cured-F (Lane A's derivation; Lane E's settings form; the corrected shell's Nowhere list). Price: 0.25 retire. Execution (2026-12-25, the header cure act, landed on dev at 6a68b21): both limbs cured in the alternative's own form: the version string stands nowhere on the face (the Destinations drawer's foot span retired whole; the string it carried was a stale hardcoded form, G-C4 v3.32.0 (cp043-rc1) standing on a 3.35.0 tree), and the Motion control stands inside the Settings surface built in the same act (its own destination in the model of record), flipping the same OS-derivation state the drawer button flipped. Closing leg: the critic's loaded-face reading over a tree carrying the cure: no version string on any face, and the motion control standing on the Settings surface and nowhere else. |
| RP-05 | Place renders the location tree and node contents as raw bullet lists, a 95-item node in one undifferentiated run | G | open | New on G; the build's structured-row form stands elsewhere in the same product (CP-06, CP-25) Alternative: Two priced: (a) structured rows at phone width, the build's own Register row form and this surface's desktop table re-formed (name, on-hand, state as separate elements; node contents grouped) — the pick, because the build already carries the form; (b) the place-map / board form (T2's counter map, T5's board) as the surface's designed direction, priced programme and left as the standing direction behind (a) Source: own-build form (a, picked); seed-F T2/T5 (b). Price: 1 (a); 2–4 (b, not picked). Sixth pass (gemini-critic-6.md): the surface's form is cured in source and on the bundled mobile capture (collapsible hierarchy cards, Badge counts in singular and plural forms, PaginationBar standing in Place.tsx, no bullet tree); the density leg is unexercised, the loaded Place capture carrying 2 locations and 1 item against this row's 95-item node, so the item stands open on that leg. |
| RP-06 | The no-location tray carries an explanatory sentence in its empty state | G | open | The class convicted and cured on F; this wording is G's own instance Alternative: The tray states its state in the shared empty-state form: the tray's heading and a state line naming the tray's own state; the teaching sentence struck Source: cured-F (Lane D shared empty-state form). Price: 0.25 retire. |
| RP-07 | The Register item detail serves the record as a raw field dump in schema order | G | open | New on G Alternative: The detail composed as a record: identity line first, the exception/state zone, quantities, reference sections last; fields composed by the surface, not dumped in schema order Source: specimen (Stripe's inspector composition); seed-F T4 (one subject whole). Price: 1. |
| RP-08 | The Provenance row serves internal vocabulary raw (enum strings, status codes) and composes an unfinished value where a field is empty | G | open | No served label mapping at the seam; Register.tsx lines 136 to 137 in the cp013 tree Alternative: The backend serves display-ready basis and verification labels and the settler's name or the phrase's absence; the row composes only whole values Source: served-mapping ruling; this programme's provenance-display machinery (F's register rows carry basis in display form). Price: 2 (one served mapping; its Register and Identify consumers ride it). Sixth pass (gemini-critic-6.md): formatProvenance() stands in Register.tsx and the bundled QA record reads no truncated "settled by" and no raw-enum hits on the register, detail, or Place cases; the loaded detail capture's item carries no provenance row, so the cure grades on source and QA record and the item stands open pending a rendered provenance row. Candidate pass (gemini-critic-cp016-candidate.md): the class cure broadens at candidate grade beyond the Register: fmtLabel/fmtMeta stand in SpatialGraphTab.tsx and SpatialModelsPanel.tsx and the MediaMappingsTab copy reads formatted, graded from the loaded state on the candidate's captures and gate records; this row's own provenance leg is unchanged (no r3 detail capture stands; formatProvenance stands from cp015) and the row does not move on its own leg. Candidate pass (gemini-critic-cp017-r3.md): the class stands in three instances the cp016 r2 ban list did not name, all read in this side's live spatial DOM on the checkpoint-017 r3 candidate: "max_delta" rendered verbatim as a stat sub-line (SpatialModelsPanel.tsx line 290), the "iter-9" drive-anchor titles rendered on the surface (spatial-models-v2.1.json lines 158 to 166), and the "Drive ref" anchor label rendered in the offline build (SpatialModelsPanel.tsx lines 27 and 33); the r2 list itself reads zero in the live DOM, and the scanner's JSON extension stands in source. The row does not move on candidate evidence. Candidate pass (gemini-critic-cp017-r5.md): the class stands reduced to one softened instance on the checkpoint-017 r5 candidate: the raw form is cured (SpatialModelsPanel.tsx line 286 renders "max delta {value}" where r3 read "max_delta={value}" verbatim), the field name still serving as the stat's label; this side's live-DOM census over the spatial surface on both drives reads zero of the r2 ban list and zero of the r3 pass's further instances (the iter-9 titles, the Drive ref label) in the rendered text. The row does not move on candidate evidence. Candidate pass (gemini-critic-cp017-r6.md): the class stands where r5 left it on the checkpoint-017 r6 candidate: the softened form stands in source (SpatialModelsPanel.tsx line 285 renders "max delta {value}"), and on this side's spatial drives neither the raw nor the softened form rendered, the parity stat not standing on the faces reached; zero of the r2 ban list and zero of the r3 pass's further instances read in the live DOM. The row does not move on candidate evidence. Candidate pass (gemini-critic-cp017-r8.md): the class stands where r6 left it on the checkpoint-017 r8 candidate: the softened form stands in source (SpatialModelsPanel.tsx line 285 renders "max delta {value}"), and on this side's no-pack spatial drive the softened form rendered, the parity stat standing on the face reached, where at r6 it stood unrendered; zero of the r2 ban list and zero of the r3 pass's further instances read in the live DOM in either scope. The row does not move on candidate evidence. Promoted pass (gemini-critic-8.md): unexercised: the parity stat did not render on the spatial faces this pass reached; the item stands where the r8 pass left it, ungraded here |
| RP-09 | Empty and unset fields stand on the face: an empty Source row, "Not set" as a standing value | G | open | Honest absence not rendered in its form Alternative: Fields that hold nothing are absent from the detail; an unset condition stands as the surface's state line, never as a value; the dash list collapses to the fields that hold values Source: cured-F (honest-absence form); the programme's non-computable display machinery. Price: 1. Sixth pass (gemini-critic-6.md): the detail leg is cured: the bundled item-detail capture carries three rows only with the blank Source, Condition, and Identity rows omitted, the QA record reads no "Not set" and no empty Source in any case, and "Unassigned" stands in the select options; the Register list's standing dash values stand under RP-53 and RP-56, not here, and the item stands open on any remaining detail-form instance. Candidate pass 2 (gemini-critic-cp016-r5.md): the r5 candidate's item-detail captures for both packs show the detail form standing in this item's cured form at candidate grade: the condition record composed with no persistence narration, no "Not set" standing as a value, and no empty row on the fixture items' faces; the item stands open on any remaining detail-form instance. |
| RP-10 | Identity joins two identifiers into one character-separated string in one cell | G | open | Separation is structural, never characters Alternative: Part number and NSN as separate elements, the Field Card identity block's form Source: seed-F T4; cured-F (structural separation). Price: 1 (rides RP-07's recomposition). |
| RP-11 | The persistence mechanism is narrated in a section heading ("Condition record (persists in SQLite pack)") | G | open | RP-01's family in heading form Alternative: The heading names the record alone ("Condition record"); the persistence mechanism stands nowhere on the face Source: cured-F (Lane D heading discipline). Price: 0.25 retire. |
| RP-12 | The condition form's note field clips its own placeholder text at phone width | G | open | Form composition at phone width; the truncation bar Alternative: The form stacks at phone width: code select and note field on separate full-width rows, the placeholder readable whole Source: cured-F (Lane C/D phone form composition; the truncation bar). Price: 1 (rides RP-07's recomposition). |
| RP-13 | A zero count stands as a section heading ("Photographs held against this item: 0") | G | open | An absence carried in heading form Alternative: The section is headed by its act ("Photographs"); a count stands only while positive; zero is the section's state line or absent Source: cured-F (Lane B's positive-only rule). Price: 0.25 retire. |
| RP-14 | The phone navigation presents as a collapsed rail sliver (a glyph, an empty outline, a chevron) bleeding into every surface | G | archived (act V3) | Closed residue: the row stands whole and unedited in webapp-loop/gap-register-archive.md (batch 1, 2026-12-21), consumed by gemini-critic-7.md (the navigation form graded over the promoted checkpoint-016) |
| RP-15 | Shell header, pack status pill: Identifiers joined by a character; the loaded population's identity absent at the phone width grading is phone-first for | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Population name and item count as two separate elements in the controls row, standing at every width Source: cured-F (Lane A controls row; Lane E identity line). Price: 1. Leg: decidable — #/home, loaded, 390px: population name and item count each visible as separate elements. |
| RP-16 | Shell header, command palette button: A keyboard chord and an act name joined into one label; the chord is apparatus | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Button labeled Search alone; the chord lives in the palette's help scope Source: cured-F (Lane A). Price: 1. Leg: decidable — #/home, 390px: palette button's visible text is exactly "Search". |
| RP-17 | Shell header, polarity control group: A settings-class control standing permanently on the face, outside any settings surface (RP-04's family, a distinct control) | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Polarity as a three-state select inside a Settings surface; the header keeps title, pack chip, Search, Packs Source: cured-F (Lane A; Lane E settings form). Price: 1. Leg: decidable — #/home, 390px: no DAY/DUSK/NVG control visible in the header; a Settings surface contains the polarity select. Execution (2026-12-25, the header cure act, landed on dev at 6a68b21): cured in the alternative's own form. The Settings surface stands built as its own destination (the model's eighth group; view settings; src/views/Settings.tsx) carrying the three-state polarity selection in the kit SegmentedControl form, and the header keeps exactly title, pack chip, Search, Packs: the header's polarity group is removed, and the Destinations drawer's second polarity copy is removed with it (the control stood twice outside any settings surface, in the bar and in the drawer). The same act carries the operator stamp onto the surface, solicited there per FND 3.6 (the Packs drawer's export acts keep the value they stamp), and the motion control (RP-04's limb). Attribution, on the act record: no settings destination stood in the model and no settings surface stood in the tree; this row's alternative stood unclaimed through the frontend rework build, which re-expressed the seed shell's header placement in kit components against the design of record it was built under. Closing leg restated: the critic's loaded-face reading over a tree carrying the cure, on this row's own decidable leg. |
| RP-18 | Shell navigation, grouped nav list: Group names are the register's taxonomy, not the operator's work; rows carry no served values; abbreviation labels serve internal vocabulary raw | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Lane B's grouped navigation (Home; Find; Record; Decide; Plan; Hand Off; Audit), served counts on rows, exception badges only while positive, one model in rail and drawer forms Source: cured-F (Lane B; seed-F T7 P3/P4 to the same effect). Price: 2. Leg: judgement — badge/count presence is decidable; whether group names state the operator's work is a reading judgement. |
| RP-19 | Shell header, G-chord indicator (transient): Instruction standing where state belongs, and an incomplete one: a usable subset taught as the set | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Drop the indicator; the chord reference lives in the palette's Help scope, where the full set stands Source: cured-F (Lane D state-item reduction). Price: 0.25 retire. Leg: decidable — #/home, 390px: press g, no chord-list element becomes visible in the header. |
| RP-20 | MMP route header, status strip: Raw abbreviated vocabulary served raw; a zero exception count occupies the face in a live count's form | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Strip reduced to its state items with served labels (Overdue links, On hold), each standing only while positive Source: seed-F (T7 P4: badges render only when positive). Price: 1. Leg: decidable — #/mmp, zero overdue links, 390px: no strip item contains "OVD"; no zero-valued exception item visible. Execution (2026-12-24, OH-08, landed on dev at 767e8ac): the MMP strip's Overdue links and On hold cards render only while their counts are positive; zero-valued exception items no longer occupy the face. Closure awaits the union gate account and two-state critic. |
| RP-21 | Home, Readiness Ops sub-tab bar: A surface rendering its own navigation stack; phone form hides destinations by scroll silently; labels serve internal vocabulary raw | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Sub-tabs fold into their surfaces under the one destination model; where tabs remain, served labels with the active tab's count on the row Source: cured-F (Lane B P10 form). Price: 2. Leg: decidable — #/home, 390px: every sub-destination label visible without horizontal scrolling; none contains "BI" or "Mappings". |
| RP-22 | Home (BI tab), composition order: Hierarchy defeating scan: Home opens on filter apparatus before it states any state | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Home as decision-queue projection: KPI state first, charts second, slicers as a compact bar under the state they slice Source: seed-F (T1 Dispatch Desk; T7). Price: 1. Leg: judgement — order is measurable; whether it states work before apparatus is the grading judgement. |
| RP-23 | Home, SlicerBar preset bookmarks: A bookmark carrying a hidden settings change; a name stating the opposite of the state it selects; an unexplained acronym; the explaining line tooltip-only | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Saved views name their filter set and nothing else; polarity never rides a view; a view selecting unset-condition items is named for that state Source: specimen (Linear Views / Superhuman Splits). Price: 1. Leg: decidable — #/home, 390px: activate each preset; document polarity unchanged by any; every preset's name matches its active-filter chips. |
| RP-24 | Home, SlicerBar save-view form (expanded state): Internal narration standing as the view's only description, where the operator cannot read it in normal use | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: The view carries its filter set as its description, rendered as the active chips when applied; no stored prose description Source: specimen (Linear Views: the view is its query, displayed as the query). Price: 1. Leg: decidable — #/home, 390px: save a view, reload; no element or tooltip contains "snapshot". |
| RP-25 | Home, SlicerBar active filter chips (filtered state): Internal vocabulary served raw in the component that already has the display-ready labels in hand | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Chips render the facet option's served label, the same label the select showed Source: own-kit (the component's own facet-label data). Price: 1. Leg: decidable — #/home, filtered, 390px: chip text contains no underscore and equals the select option's label. |
| RP-26 | Home, KpiStrip Items in Slice card: "Slice" is the BI tool's vocabulary narrated as the operator's noun; the ring's percentage is unlabeled on the face | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Card named for its fact (Items, with Located as its own element); the ring carries its label as visible text or is dropped Source: seed-F (T1: home states are operator facts in operator words). Price: 1. Leg: decidable — #/home, 390px: no visible KPI label contains "Slice". |
| RP-27 | Home, KpiStrip slice badges (filtered state): Dataset-apparatus vocabulary standing as a state line on four cards at once; the same fact restated four times | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: One state line for the surface when filtered, on the Items card; unfiltered cards carry no badge Source: cured-F (Lane D state-item reduction). Price: 1. Leg: decidable — #/home, filtered, 390px: "Base:" appears zero times; the filtered-of-total statement appears at most once. |
| RP-28 | Home, KpiStrip Shortfalls class bar: Internal vocabulary served raw in the one place the bar explains itself; a constant standing as a data value | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Segment titles use the served class labels; the foot carries the shortfall count's state, not the facet count Source: own-kit (the build's own badge/distribution label mappings). Price: 1. Leg: decidable — #/home, 390px: no SVG title in the KPI strip contains an underscore. |
| RP-29 | Home, KpiStrip Damaged card badge: A summary restating its own value; at zero, an absence promoted into a badge | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Badge dropped; the value and its state line carry the card Source: cured-F (Lane D; a summary never restates its value). Price: 1. Leg: decidable — #/home, 390px: the Damaged card contains the damaged count exactly once. |
| RP-30 | Home, KpiStrip OH/REQ Pairs card: Internal data-quality vocabulary standing as a headline KPI; a dataset-completeness property, not a readiness fact; its static form breaks the strip's interaction model | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Two priced: retire the card (pick — the paired count already stands as the Variance card's subtitle) or rename and demote it into that card Source: seed-F (T1: home carries decision facts). Price: 0.25 retire (picked) / 1 demote. Leg: decidable — #/home, 390px: no KPI card label contains "OH/REQ" or "Pairs". |
| RP-31 | Home, ReadinessRing percentages: Identical readings mean different things on adjacent cards; no visible label names the whole | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Each ring's whole named as visible text beside it, or rings dropped where the foot states the two counts Source: own-kit (ReadinessRing already takes a label prop). Price: 1. Leg: decidable — #/home, 390px: every visible percentage is accompanied in its card by visible text naming its whole. |
| RP-32 | Home, chart card heads (set of four): Instruction where state belongs; a subtitle misstating the data it heads | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Subtitles state the slice's fact only (count and grouping actually served); titles name the chart alone Source: seed-G (the BI seed's Pareto heads state the measure). Price: 1. Leg: decidable — #/home, 390px: no chart subtitle contains "click"; no title contains "(80/20". |
| RP-33 | Home, ParetoChart: Data silently truncated with the curve implying the whole; label mapping derived in the front end, clipping as its fallback | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Backend serves a short label per system beside the full label; the chart renders top entries plus an Other aggregate carrying the remainder count Source: seed-G (Pareto form; labels served display-ready). Price: 1. Leg: decidable — #/home, >8 shortfall systems, 390px: an Other element exists; no two visible axis labels are identical. |
| RP-34 | Home, StackedVarianceChart: Identifiers joined and clipped; internal field names raw in the empty state; apparatus narration where a state belongs; silent truncation | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Row label = item name as its own element, ID separate (the DrillThroughTable two-column form); empty state in operator words; remainder stated as RP-33 Source: seed-G (BI variance form; cured-F empty-state pattern). Price: 1. Leg: decidable — #/home, 390px: no visible text contains "qty_on_hand" or "qty_required"; no axis label contains "·". |
| RP-35 | Home, DistributionBars set: An unset field standing as a category row (RP-09 family, new surface); class labels derived in the front end from storage vocabulary | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Unassigned stands as the surface's own absence state, not a bar; class labels served display-ready Source: own-kit (DistributionBars' structured form is the build's own). Price: 1. Leg: decidable — #/home, 390px: no bar label contains "Unassigned"; no class label is all-lowercase enum text. |
| RP-36 | Home, DrillThroughTable heading: Title and summary joined by characters; a name stating a function the surface does not perform | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Title as its own element; counts as separate state elements; named for what it is, a register preview Source: cured-F (structural separation; Lane A title-alone form). Price: 1. Leg: decidable — #/home, 390px: heading text contains no parenthesis; counts render as separate elements. |
| RP-37 | Home, DrillThroughTable desktop columns: Raw storage values admitted as the column's form; two quantities joined into one string; an empty field standing as a dash value; a button labeled by an identifier, not its act | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: On hand and Required as two columns with served values and honest absence; condition as the served label; plate button labeled Plate, the ID its own element Source: own-kit (the Register's structured rows; the kit Badge). Price: 1. Leg: decidable — #/home, 1440px: no header contains "(raw)"; no cell joins two quantities with " / "; no button's text is a bare plate identifier. |
| RP-38 | Home, DrillThroughTable scroll cue: Instruction where design belongs, misaddressed (it says Swipe on the desktop form) | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Retire the line; the table fits its columns or carries the kit's overflow form Source: cured-F (Lane D: instruction lines dropped). Price: 0.25 retire. Leg: decidable — #/home, 1440px: no visible element contains "Swipe horizontally". |
| RP-39 | Home, DrillThroughTable phone card form: Phone-width data loss: the fields that decide a shortfall row are absent at the width graded first | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: The card carries On hand, Required and Condition as separate labeled elements, per the Field Card anatomy Source: own-kit (the build's mobile card, completed); seed-F T4 to the same effect. Price: 1. Leg: decidable — #/home, 390px: each drill card contains an on-hand value, a required value, and a condition element. |
| RP-40 | Home, DrillThroughTable footer note: A note misstating what is showing; instruction prose duplicating the standing button | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Note dropped; the PaginationBar's own count is the surface's count Source: own-kit (PaginationBar). Price: 1. Leg: decidable — #/home, 390px: no visible text contains "for full traversal"; the only record count near the table is the PaginationBar's. |
| RP-41 | Home, DrillThroughTable empty states: The same state in two forms; the desktop form carries an instruction and the apparatus word "baseline" | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: One shared empty-state form stating the state alone, both widths Source: cured-F (Lane D shared empty-state form). Price: 1. Leg: decidable — #/home, empty slice, 390px and 1440px: empty-state text identical at both widths, containing no "Click". |
| RP-42 | CommandPalette, scope bar + placeholder: The finder's internal prefix syntax served as its own labeling; punctuation standing as scope names | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Scopes as named filter chips (Commands, Parts, Rooms, Help); placeholder "Search" and the object types it covers Source: specimen (VS Code palette; Stripe object search). Price: 1. Leg: decidable — palette open, 390px: no scope button's text begins with ">", "#", "@" or "?"; the placeholder contains no "·". Execution (2026-12-24, OH-05, landed on dev at 5b83637): scopes stand as named filter chips in words (All plus the standing types); the placeholder names the covered types in words; no scope text begins with a punctuation prefix. Closure awaits the union gate account and two-state critic. |
| RP-43 | CommandPalette, result row anatomy: Scope glyph, group and label joined into one string; hints naming UI mechanisms instead of the result's kind or destination | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Stripe-form rows: object name as the element, its type a separate badge, its destination the hint; no scope glyph in the row Source: specimen (Stripe object search). Price: 1. Leg: decidable — palette open, asset query, 390px: no result row contains "Accordion"; each row's type is a separate element from its label. |
| RP-44 | CommandPalette, result sets: The palette serves one population's rooms while another pack stands loaded; labels defining rooms by what they are not; text clipped at a fixed character count; identifiers joined into labels | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Palette data served from the loaded pack; each label a name element with its ID separate; long drill labels wrap or carry their full text in a second line Source: specimen (Shopify global search / Stripe object search over the standing object model). Price: 2. Leg: decidable — #/home, motor-t loaded, palette open, 390px: no result label contains "NON-EAF" or "NOT EAF"; no label is exactly 72 characters ending mid-word. | Candidate note (gemini-critic-cp023-r3.md, finding 8): Gemini's MEDIA-NAV-AND-BASEBUILD-AUDIT-2026-12-22.md instances verify on this side's read of the r3 and r4 trees: CommandPalette.tsx line 209 stands assetActions as an empty array (the palette serves no asset results at all) and line 210 caps part actions at items.slice(0, 120) against the motor-t pack's 612 rows; the audit's ground stands on this row's result-set leg, unlanded in both candidates. Execution (2026-12-24, OH-05, landed on dev at 5b83637): palette data is served from the loaded pack; the part scope is uncapped and population-whole; each result label is a name element with its code in a separate element. Closure awaits the union gate account and two-state critic.
| RP-45 | CommandPalette, command actions set: Programme-internal build codes and URL fragments as operator text; a raw enum in a command label; two mode commands promising surfaces the shell never renders | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Commands named for their destinations alone, hints in words; the mode commands either carry a real mode state or are retired Source: seed-G (the manifest's named modes are the seed form; the cure restores the mode or retires the labels). Price: 2. Leg: decidable — palette open, 390px: no command label matches an /A[0-9]/ prefix or contains "awaiting_order" or "#/"; activating Field Ops renders a Field Ops surface, not Readiness Ops. |
| RP-46 | CommandPalette, help actions set: A label stating one act while the row performs another; a help entry that does nothing standing as a command. No derivable alternative inside the current forms: whether help entries should be inert reference rows or commands that perform their act is a design derivation no seed, kit form or specimen in the index settles | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: priced-open (derivation: whether help rows are reference or commands, settled first; the rows then take that form) Source: priced-open. Price: 0.5 (derivation). Leg: judgement — whether a help row reads as a command or as reference is a presentation judgement; the act mismatch is decidable only once settled. |
| RP-47 | FieldOpsView (whole component): A complete surface standing unreachable: the seed's Field Ops mode has no rendered form, and its displays carry their own defects in waiting (joined identifiers, polarity values inside a button label, three names for one state) | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Two priced: wire it as the Field Ops mode (3) or retire the component and its palette command (0.25). Pick: retire — Home's state is already carried by ReadinessOpsPanel and the silhouette cards duplicate KpiStrip's counts; a second Home form is a second model Source: seed-G (the manifest names Field Ops a mode; the pick is taken against the seed on the duplication evidence). Price: 0.25 retire (picked) / 3 wire. Leg: decidable — static: no route or mode state renders FieldOpsView; #/home, 390px: the visible Home surface is the Readiness Ops panel only. |
| RP-48 | Home, no-pack dashboard card (not-ready variant): An act whose target lives in another, closed surface: with the drawer closed the button can silently do nothing; the card is titled with the dashboard's name rather than stating its state | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: The cured first-run form: the no-pack surface carries the import act itself (its own file input) and states the absence as its state Source: cured-F (Lane C: no-pack panel carries import acts alone). Price: 1. Leg: decidable — #/home, no pack, drawer closed, 390px: activating Import Pack opens a file chooser. |
| RP-49 | Home, SVG chart scaling at phone width: Content-bearing text shrunk past reading at phone width (the truncation family's sibling: not clipped, but illegible) | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: At phone width the charts take the build's HTML bar form (DistributionBars anatomy: label, track, count as real text); the SVG form stands at desktop width Source: own-kit (DistributionBars, same file). Price: 2. Leg: judgement — rendered size is computable; the legibility bar it must clear is a grading judgement. |
| RP-50 | Register, null-system group label: An empty field standing as a value: a placeholder label where a group name belongs | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: The group stands under a backend-served group label, or renders as a count-only row with no name element Source: cured-F (Lane D honest-absence form). Price: 1. Leg: decidable — Register, no filter, 390px: no element text equals (no system stated). |
| RP-51 | Register, drill-through filter banner: Identifiers joined into one string; internal filter keys served raw as operator text | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: The filter as separate served chips, one element per condition with its served label, the match count its own element, each chip clearable Source: seed-F (T7: served counts, exception badges). Price: 1. Leg: decidable — Register, filter active, 390px: banner contains no class=/loc=/cond= token and no ·-joined filter string. |
| RP-52 | Register rows table, State cell: Internal vocabulary served raw: the stored status string stands as the row's state | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Backend serves the display-ready state label; the cell renders it, tone carried by StatusDot/Badge Source: cured-F (F's Register rows with served labels). Price: 1. Leg: decidable — Register, system open, 390px: no State cell text matches a snake_case / raw enum pattern. |
| RP-53 | Register rows table, empty cells: Empty fields standing as values: silent blank cells in a standing column | G | closed-verified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Per-row absence in the surface's absence form; never a silent blank Source: cured-F (honest absence; Lane D). Price: 1. Leg: decidable — Register, system open, 390px: zero empty <td> elements in the rows table. Candidate pass 2 (gemini-critic-cp016-r5.md): does not move: the r5 candidate's register captures show the quantity column reading "—" on every row of both packs' loaded fixtures, the desktop table and the phone cards alike, read directly by this side; the dash values stand whole at the landing level in the composed form. Candidate pass (gemini-critic-cp017-r1.md): does not move: this side's loaded drive of the checkpoint-017 r1 candidate (the register of record's Motor T pack standing) reads the Qty (OH / REQ) column reading "-" on the two end-item rows, and the candidate's own tablet Register capture reads the dash across the showcase pack's rows; the dash stands as the value, in the hyphen glyph the typographic cure substituted. Candidate pass (gemini-critic-cp017-r3.md): does not move: this side's loaded drive of the checkpoint-017 r3 candidate reads the Qty (OH / REQ) column reading "-" on MT-00001 and MT-00002, and the candidate's own tablet Register capture reads the dash across the showcase pack's visible rows; the dash stands as the value on both populations. Candidate pass (gemini-critic-cp017-r5.md): does not move: this side's loaded drive of the checkpoint-017 r5 candidate reads the Qty (OH / REQ) column reading "-" on MT-00001 and MT-00002, and the candidate's own tablet Register capture reads the dash across the showcase pack's visible rows; the dash stands as the value on both populations. Candidate pass (gemini-critic-cp017-r6.md): does not move: this side's loaded drive of the checkpoint-017 r6 candidate reads the Qty (OH / REQ) column reading "-" on MT-00001 and MT-00002, the dash standing as the value, as on every candidate on this line. Candidate pass (gemini-critic-cp017-r8.md): does not move: this side's loaded drive of the checkpoint-017 r8 candidate reads the Qty (OH / REQ) column reading "-" on MT-00001 and MT-00002 on the desktop table, and on the phone every mobile Qty span (23 read) renders the compound form "Qty: - / {n}"; the candidate closure's R7-P2-5 mobile guard (Register.tsx line 492, qtyDisplay(item) !== "-") tests a string the surface never produces, the compound form passing it on every row, so the claimed cure does not reach the defect on either face. Promoted pass (gemini-critic-8.md): does not move: this side's loaded drive of the promoted bundle reads the Qty (OH / REQ) column reading "-" on MT-00001 and MT-00002 and the compound "- / {n}" below, and on the phone all 23 mobile Qty spans read "Qty: - / {n}"; the dash stands as the value on both faces of the finalized tree Promoted pass (gemini-critic-9.md): the item CLOSES on promoted-tree evidence: this side's loaded drive of the promoted checkpoint-018 bundle, the register of record's Motor T pack standing (80 items), reads the desktop Qty (OH / REQ) column reading "Not recorded" on MT-00001 and MT-00002 and the compound "Not recorded / {n}" on the rows below (25 rows read, zero dash cells, zero silent blanks), and on the phone all 23 mobile Qty spans reading "Qty: Not recorded / {n}" (zero dash spans); the source stands in the same form, both guards testing the string the surface now produces. The absence stands in an absence form on both faces, never as a value |
| RP-54 | Register rows table, FSC cell: A placeholder value standing as data; a client-side derivation standing in for a served field | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: FSC served display-ready by the backend; where none stands, the cell follows RP-53's absence form Source: cured-F (honest absence; served mappings are backend). Price: 1. Leg: decidable — Register, system open, 390px: no FSC cell text equals Unassigned. |
| RP-55 | Register, rows truncation line: Data as a truncated raw list: rows past 300 unreachable from the surface that lists them | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: The kit's PaginationBar pages the full set Source: own-kit (PaginationBar). Price: 1. Leg: decidable — Register, >300-row system, 390px: a PaginationBar renders; page 2 changes the first visible row ID. |
| RP-56 | Register, desktop inspector (split pane): Empty fields standing as — values, and raw vocabulary, in the inspector form (distinct from RP-07's full detail) | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Stripe-form inspector: identity header, then only fields that hold values, each display-ready; unset fields absent Source: specimen (Stripe object search + inspector). Price: 1. Leg: decidable — Register, 1280px, item selected: inspector contains no — cell and no raw enum token. |
| RP-57 | Register item detail, photograph list: Identifiers joined into a string: the asset's internal ID leads the row, the caption appended in the same text run | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Structured row: caption as the title element, the ID a separate code element (or absent where the operator has no act on it) Source: cured-F (structured-row form). Price: 1. Leg: decidable — Register, item with ≥1 photo, 390px: caption and ID occupy separate elements per photo row. |
| RP-58 | Register item detail, save / attach feedback: Internal state narrated as operator text: storage mechanism and internal asset ID narrated; an export instruction where the act's result belongs | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Result as a transient status (kit Toast) naming the act and the item; the export act offered as a button, not narrated Source: own-kit (Toast). Price: 1. Leg: decidable — Register, item open, 390px: after Save condition, no visible text contains SQLite or an internal asset ID. |
| RP-59 | Place, no-location tray heading: Counts and a mechanism word joined into a heading; loaded is internal loading vocabulary | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Heading is the tray name alone; the total a served count element; the loaded/total distinction, if kept, its own state line Source: cured-F (Lane B served counts; PackGateNotice state-line form). Price: 1. Leg: decidable — Place, 390px: tray heading contains no parenthesised count and no word loaded. |
| RP-60 | Place, no-location tray item rows: Identifier joined into the name string; rows carry no state; the 61st item silently unreachable | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Structured rows: name as title, ID as separate code element, on-hand its own element; the full set paged or scrollable Source: cured-F (structured-row form). Price: 1. Leg: decidable — Place, tray populated, 390px: name and ID in separate elements per row. |
| RP-61 | Plates, index and parts tables, empty cells: Empty fields standing as blank cells across both of the surface's tables (RP-53's class on this surface) | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: The same absence form per surface: served grade labels where held, absence form where not Source: cured-F (honest absence; Lane D). Price: 1. Leg: decidable — Plates index and detail, 390px: zero empty <td> across both tables. Execution (2026-12-24, OH-04, landed on dev at 1c6770a): the absence form (N/A, the surface index's own word) stands in the empty cells across both of the surface's tables. Closure awaits Union 2's gate account and two-state critic. |
| RP-62 | Plates, plate detail heading: Identifiers joined into a string; title and subject share one text run | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Field-card composition: plate ID as the title element, system as a separate summary element below it Source: seed-F (T4 Field Card). Price: 1. Leg: decidable — Plate detail, 390px: heading contains the plate ID only; the system name renders in a separate element. Execution (2026-12-24, OH-04, landed on dev at 1c6770a): the detail heading is the plate ID alone, the system a separate element under it. Closure awaits Union 2's gate account and two-state critic. |
| RP-63 | Plates, plate detail grade line: Data as prose: two graded values and a description composed into a sentence; grades carry no graded mark | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Grades as separate elements with provenance-grade marks (the reviewed-versus-derived distinction); description its own element Source: specimen (MyFitnessPal reviewed-versus-member marks). Price: 1. Leg: decidable — Plate detail, 390px: source grade and rendition grade in separate elements, neither inside a shared sentence node. Execution (2026-12-24, OH-04, landed on dev at 1c6770a): the grades stand as two badges, the description its own element. Closure awaits Union 2's gate account and two-state critic. |
| RP-64 | Plates, plate detail no-image state: Internal vocabulary served raw: payload and asset cache are the build's storage terms narrated to the operator | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: The surface's own state line naming the plate's state (No image held for this plate), in the shared empty-state form Source: cured-F (Lane D shared empty-state form). Price: 1. Leg: decidable — Plate detail, no image held, 390px: visible text contains neither payload nor asset cache. Execution (2026-12-24, OH-04, landed on dev at 1c6770a): the no-image state reads 'No image held for this plate.' Closure awaits Union 2's gate account and two-state critic. |
| RP-65 | Plates, anchored-callouts paragraph: Explanation where state belongs: the second sentence explains an absence of simulation, apparatus prose on a working face | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Retire the explanation sentence; the anchored count stands as its own row beside the parts table Source: cured-F (Lane D: explanatory tails struck). Price: 0.25 retire. Leg: decidable — Plate detail with ≥1 callout, 390px: no visible text contains simulated. Execution (2026-12-24, OH-04, landed on dev at 1c6770a): on this act's census over the successor tree: the 'simulated' sentence stands nowhere in the tree; the anchored count stands as its own heading beside the table. Cured by the rework before this act, read on this act's census. Closure awaits Union 2's gate account and two-state critic. |
| RP-66 | Identify, candidate rows: Identifiers joined into a string; provenance vocabulary served raw (RP-08's family on a surface RP-08 did not file) | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Structured candidate rows: name as title, part number and NSN as separate code elements, basis and status as served labels Source: cured-F (structured rows + served label mappings; rides RP-08's mapping). Price: 1. Leg: decidable — Identify, candidates standing, 390px: no candidate row contains a raw basis enum token; part number / NSN in separate elements. Execution (2026-12-24, OH-05, landed on dev at 5b83637): Identify candidate rows stand structured: name as title, part number and NSN as separate code elements in their own columns, the basis as its served-label column. Closure awaits the union gate account and two-state critic. |
| RP-67 | Identify, no-candidate state: Internal process narrated as operator text: the queue's build timing is the build's apparatus | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Shared empty-state form: the no-match state line, the queue standing as a named destination with its served count Source: cured-F (Lane D shared empty-state form). Price: 1. Leg: decidable — Identify, no match, 390px: the state region contains no build-process wording. Execution (2026-12-24, OH-05, landed on dev at 5b83637): the no-candidate line reads “No candidate. The fragment stands unmatched.” with no build wording. Substitution, stated on the act's face: the alternative's second leg (the queue standing as a named destination with its served count) stands unbuilt; no nomenclature-queue destination stands served in the model. Closure awaits the union gate account and two-state critic. |
| RP-68 | Identify, chosen-candidate panel: Data as a prose paragraph, closed by a pointer sentence telling the operator where else to read | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Field-card composition: the item whole on one card — ID, location, on-hand as separate elements, Register and Place as acts (buttons) on the card, not a narrated pointer Source: seed-F (T4 Field Card). Price: 1. Leg: decidable — Identify, candidate chosen, 390px: ID, location and on-hand in separate elements; no pointer-sentence text. |
| RP-69 | Sessions, open-session scope options: Identifier joined into the location label; a raw ID standing as a kit's whole label | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Options labelled by served names (locations in walk order, kits by name); IDs absent or in a separate element Source: seed-F (T2 Crib Terminal: place-first, walk order). Price: 1. Leg: decidable — Sessions, 390px: no <option> label is a bare ID; none matches the name (ID) single-string pattern. Execution (2026-12-24, OH-07, landed on dev at 0edafee): the Sessions open form's scope options are labelled by served names (locations in walk order, kits by name, items by name from the register item options); identifiers stand absent or in their own elements, not as the label. Closure awaits the union gate account and two-state critic. |
| RP-70 | Sessions, receipt requisition options: An identifier standing as the object's whole label | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Options labelled by the object's served identity (item, quantity outstanding), ID as a separate element Source: specimen (Stripe/Shopify object labels). Price: 1. Leg: decidable — Sessions, requisitions present, 390px: no requisition option label consists solely of an ID token. |
| RP-71 | Sessions, session list rows and detail heading: Identifiers and state joined into strings; session state the raw stored value; scope_ref a raw foreign key on the face | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Ledger entry form: state as a served label element, scope by its served name, opened/closed as separate elements; heading carries ID and state separately Source: seed-F (T3 Ledger). Price: 1. Leg: decidable — Sessions, ≥1 session, 390px: no list row contains scope followed by a raw ID; state renders as a separate element per row. Execution (2026-12-24, OH-07, landed on dev at 0edafee): the count port serves session rows with served state and scope labels, and the surface renders state as its own element and scope by its served name in the list rows and the detail heading. Closure awaits the union gate account and two-state critic. |
| RP-72 | Sessions lines table, Scan state cell: Internal vocabulary served raw: the stored enum stands as the line's state | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Backend serves the display-ready scan-state label; tone by StatusDot/Badge Source: cured-F (served label mappings). Price: 1. Leg: decidable — Session open, 390px: no Scan state cell text contains an underscore. Execution (2026-12-24, OH-07, landed on dev at 0edafee): line states are governed by the latest act and served with display-ready labels (deriveCountLineStates), so the line's state cell reads the served label, never the stored enum. Closure awaits the union gate account and two-state critic. |
| RP-73 | Sessions lines table, counted cell (closed session): An uncounted line's absence standing as a blank: under the count discipline blank means not counted, a distinct state from zero, and the face does not say it | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: The cell states Not counted as the line's state; zero stands only where a zero-count act recorded it Source: seed-F (T12 Count Tribunal: blank as not counted; zero only by act). Price: 1. Leg: decidable — Session closed with an uncounted line, 390px: that line's Counted cell is non-empty and reads as a not-counted state, not 0. Execution (2026-12-24, OH-07, landed on dev at 0edafee): line states stand served with display-ready labels, the uncounted state standing as its own label on the line; a blank stands nowhere as a line's state, and zero stands only where a zero-count act recorded it. Closure awaits the union gate account and two-state critic. |
| RP-74 | Sessions, close summary: The close's posted result composed as a prose run: counts comma-joined, a parenthetical explaining the close's semantics, an export instruction where the next act belongs | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Tribunal disposition form: the close as a structured summary (one element per count, variance lines as their own rows) with Export as a button on the summary Source: seed-F (T12 Count Tribunal). Price: 1. Leg: decidable — Session just closed, 390px: each close count in its own element; no export-instruction text. Execution (2026-12-24, OH-07, landed on dev at 0edafee): the close returns the full closing accounting and the surface renders it as structured lists (one element per count, findings and recounts as their own lines) plus the adjustments table; no export-instruction prose stands where the next act belongs. Closure awaits the union gate account and two-state critic. |
| RP-75 | Packs panel, operator name field: A settings-class field standing at the panel's head, away from the act it stamps; the placeholder restates its title | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Lane C's cured form: the field stands in the export block, labelled Operator name (export stamp) Source: cured-F (Lane C). Price: 1. Leg: decidable — Packs panel, 390px: the operator input's label reads Operator name (export stamp) and the input stands inside the export block. |
| RP-76 | Packs panel, divergence display: Instruction where state belongs: the second sentence directs a reconciliation process in prose; no act on the panel performs it, and the two diverged lines are not themselves displayed | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Divergence as a case: the two lines' identities and differing counts as separate elements, the reconcile disposition as an act on the case Source: seed-F (T12 Count Tribunal: discrepancy as a case). Price: 1. Leg: judgement — the struck instruction sentence is decidable; whether the served divergence string names the two lines readably depends on backend text no assertion on this file's strings settles. |
| RP-77 | Packs panel, missing-assets block: Internal vocabulary in the heading; identifiers and byte counts joined into row strings; a truncated list whose remainder is unreachable | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: The block as the import act with a served count; the wanted assets as structured rows (ID, kind, size separate) behind a show-all act Source: cured-F (Lane C import-acts form). Price: 1. Leg: decidable — Packs panel, missing assets present, 390px: heading contains no payloads; each wanted row's ID/kind/size in separate elements; a control reveals rows past the eighth. |
| RP-78 | Packs panel, messages list: Internal state narrated as a raw list: a running log of apparatus messages standing as a display, stale states beside current ones | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Latest state only, as a transient status (kit Toast) or a single current-state line; history belongs to the run record, not the panel face Source: own-kit (Toast). Price: 1. Leg: decidable — Packs panel after ≥2 pack acts, 390px: no standing list of past messages renders; at most one current-status element. |
| RP-79 | SpatialModelsPanel, CAD global status strip: Internal state narrated as operator text; internal vocabulary raw; identifiers joined | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Strip reduced to its one state item (scope); iteration/verdict/sync move off-face Source: cured-F (Lane D status-strip cure). Price: 1. Leg: decidable — #/spatial, loaded, 390px: strip contains exactly 1 item and no text matching /iter-\|v\d\|sync/. |
| RP-80 | SpatialModelsPanel, title + compliance HelpPopover: Explanation where state belongs; internal metadata on the face | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Drop the popover whole (Lane D cure); the title stands alone; nominal-only shown as a badge on a proxy asset itself Source: cured-F (Lane D). Price: 0.25 retire. Leg: decidable — #/spatial, 390px: no element [data-testid=help-spatial-models]. |
| RP-81 | SpatialModelsPanel, subtitle: Internal vocabulary served raw; restates the popover | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Strike; the per-asset stand-in badge carries the fact where it applies Source: cured-F; seed-F (the ladder's stand-in-on-its-face rule). Price: 0.25 retire. Leg: decidable — #/spatial, 390px: subtitle absent. |
| RP-82 | SpatialModelsPanel, Emit Sync button: Internal protocol as an operator action; no operator task named | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Retire; sync is machinery, not an operator act. Competing: keep as a labelled share action (1) — rejected, no recipient or task stands in the manifest Source: cured-F (Lane D: the Emit Sync cure). Price: 0.25 retire (competing 1, not picked). Leg: decidable — #/spatial, 390px: no button /Emit Sync/. |
| RP-83 | SpatialModelsPanel, sync status banner: Internal metadata on the face; identifiers joined; a raw boolean | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Retire; if confirmation is needed, StatusDot + the selected object's name only Source: own-kit (StatusDot). Price: 0.25 retire. Leg: decidable — #/spatial, emit clicked, 390px: banner absent or contains no /degraded_to_2d\|payload/. |
| RP-84 | M-31 card head: Internal state narrated; a self-grade parenthetical | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Strike the parenthetical and the parity badge; head = M-31 Source: cured-F (Lane D card-head cure). Price: 1. Leg: decidable — #/spatial, 390px: card head is the object name, no /(PASS\|iter\|parity)/. |
| RP-85 | M-31 card stat row: Internal metadata on the face; data as a raw dump | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Retire the row whole; the operator's facts are location and status, served by the picture Source: seed-F (T9 Common Picture). Price: 0.25 retire. Leg: decidable — #/spatial, 390px: no text /max_delta\|Parity/ in the card. |
| RP-86 | M-31 card, unverified flags stack: Identifiers joined; internal vocabulary raw (P2-4); the note itself is operator-relevant | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Keep the note; the head becomes entity name + a Badge for status; the flag ID drops Source: own-kit (Badge). Price: 1. Leg: decidable — #/spatial, 390px: flag head contains no /P2-/ and a Badge exists. |
| RP-87 | M-31 card, status overlays stack: A field name standing as a heading | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Head = entity name; the condition note stands; the status_overlays label drops Source: own-kit. Price: 1. Leg: decidable — #/spatial, 390px: no literal status_overlays rendered. |
| RP-88 | Drive anchors lists (×6 cards): Data as raw lists; internal metadata (Drive IDs) on the face | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Retire from the face; provenance behind the selected-object inspector only, as a link titled by document name, no ID string Source: cured-F (work-zone rule). Price: 1 (all repeats). Leg: decidable — #/spatial, 390px: no <code> matching a Drive-ID pattern in cards. |
| RP-89 | Q2 card head + ARFF badge: Self-grade parenthetical; an internal discrepancy count as a badge | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Head = Bay & Yard; the ARFF non-EAF state is already drawn on the plan itself Source: cured-F (Lane D). Price: 1. Leg: decidable — #/spatial, 390px: head has no /(PASS\|iter-)/. |
| RP-90 | Bay SVG, dimension / proxy micro-labels: Internal metadata on the face; an uncertain label standing; a dimensioned claim from proxy geometry (PAR-12) | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Keep measured bay dimensions; strike the named labels; a proxy area labeled only Proxy — not measured Source: seed-F (the ladder: PAR-12, stand-in on its face). Price: 1. Leg: decidable — #/spatial, yard, 390px: SVG text contains none of /privacy hits\|m\/px\|~3rd/. |
| RP-91 | Q2 card, layout assertions list: Internal state narrated: build assertions as an operator list | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Retire; a failed assertion is a defect, a passed one is silence. No seed form names this display; the price is the retirement only Source: priced-open. Price: 0.25 retire. Leg: decidable — #/spatial, 390px: .sm-assert-list absent. |
| RP-92 | Q2 card, Drill-Visit Items list: Data as a raw list instead of the surface's designed form: a parallel text dump beside the pins | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Selecting a pin opens its item in the contextual inspector; the list retires Source: cured-F (work-zone rule). Price: 2. Leg: decidable — #/spatial, pin 1 selected, 390px: the inspector names drill item 1 and no .sm-drill-list stands. |
| RP-93 | Graduated Queues section head + basis badge: Internal vocabulary served raw; identifiers joined | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Head = Reference Coverage; the proxy fact carried per-asset as a Stand-in badge Source: seed-F (the ladder). Price: 1. Leg: decidable — #/spatial, 390px: no /dimensional_claim\|basis:/ in the section head. |
| RP-94 | Q3A card head, meta, items: Internal metadata; identifiers joined; a raw list | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Items as selectable rows (name, count) opening in the viewer; the meta line retires Source: cured-F. Price: 1. Leg: decidable — #/spatial, 390px: the Q3A card contains no <code> basis text. |
| RP-95 | Q3B card head, meta, mesh items: Internal metadata (mesh topology) on the face | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Row = system name + status; topology moves to the viewer inspector for the selected model only Source: cured-F (work-zone rule). Price: 1. Leg: decidable — #/spatial, 390px: Q3B rows contain no /\dv \/ \d+f/. |
| RP-96 | Q3C card, proxy asset table: The Mesh column is internal metadata; an ID-as-code is the row title | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Table stands with columns Asset / Rows / State (a Stand-in badge); the Mesh column drops Source: own-kit; seed-F (the ladder). Price: 1. Leg: decidable — #/spatial, 390px: table headers are Asset/Rows/State, no Mesh column. |
| RP-97 | Q4 card head badge + meta + PAR-12 badge: Internal vocabulary raw; density defeating scan at phone width | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Head keeps the family count only; the ban shown only on a banned family itself as No model — size list only Source: seed-F (the ladder / PAR-12). Price: 1. Leg: decidable — #/spatial, 390px: Q4 head contains no /PAR-12\|dimensional_claim/. |
| RP-98 | Q4 card, parametric family chips: Internal vocabulary (BANNED · 0 OBJs, basis); code as title | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Chip = name, rows, variants; a banned chip = name + Size list only; code in the inspector Source: own-kit. Price: 1. Leg: decidable — #/spatial, 390px: no chip text /BANNED\|OBJ/. |
| RP-99 | SpatialModelsPanel, hygiene bar (footer): Internal metadata on the face; compliance narrated | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Retire the bar whole Source: cured-F (Lane D). Price: 0.25 retire. Leg: decidable — #/spatial, 390px: [data-testid=hygiene-bar] absent. |
| RP-100 | SpatialModelsPanel, RadialQuickMenu + last-action label: Internal state narrated (Action: inspect); a duplicate door | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Retire menu and label; actions live on their objects. No seed form names this display Source: priced-open. Price: 0.25 retire. Leg: decidable — #/spatial, 390px: no radial menu and no text /^Action:/. |
| RP-101 | AssetModelViewer header, pack status: Internal state narrated; pack provenance as standing face text | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Status only when a load fails, as an alert naming the file; idle state shows the model name only. The Load button stands Source: own-kit. Price: 1. Leg: decidable — #/spatial, viewer idle, 390px: pack-status contains no /embedded demo\|OBJ/. |
| RP-102 | AssetModelViewer header HelpPopover: The shortcut list is the popover's designed content and stands; the final sentence is an architecture tail | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Keep the shortcut list; strike the final sentence Source: cured-F (Lane D popover-tail cure). Price: 1. Leg: decidable — #/spatial, popover open, 390px: popover text contains no /Zero-CDN\|hydrator/. |
| RP-103 | AssetModelViewer sub-line: Internal metadata on the face | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Retire Source: cured-F. Price: 0.25 retire. Leg: decidable — #/spatial, 390px: .amv-sub absent. |
| RP-104 | AssetModelViewer, model select: Internal metadata in every option; a queue code raw | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Option = label only; topology in the inspector for the selected model Source: cured-F (work-zone rule). Price: 1. Leg: decidable — #/spatial, 390px: select options match no /\d+v\/\d+f\|\[Q/. |
| RP-105 | AssetModelViewer toolbar at phone width: The controls stand as controls (each a real behaviour); their density at 390px defeats the viewport (hierarchy defeating scan) | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Phone: presets + mode stay; the rest move into the selected-object inspector / overflow segment, per the CAD work-zone rule Source: specimen (CAD viewport-first discipline). Price: 2. Leg: judgement — phone toolbar crowding against viewport share needs rendered screenshot grading. |
| RP-106 | AssetModelViewer, 3D canvas HUD top: Topology counts are internal metadata; focus/isolated/slice state is the viewport's own and stands | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: HUD = the selected part's name + active state chips only; counts move to the inspector Source: cured-F (work-zone rule). Price: 1. Leg: decidable — #/spatial, part hovered, 390px: HUD names the hovered part and contains no /\dv \//. |
| RP-107 | AssetModelViewer, HUD bottom: Instruction where state belongs; internal vocabulary raw | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Retire the bottom HUD whole Source: cured-F. Price: 0.25 retire. Leg: decidable — #/spatial, 390px: [data-testid=viewer-hud-bottom] absent. |
| RP-108 | AssetModelViewer, property inspector (permanent): A viewport surface carrying panels that belong to a selected object standing permanently; Queue and PAR-12 are internal metadata | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: The inspector stands only while a part/model is selected; fields = name, place, status; Queue/PAR-12/Models-loaded drop Source: cured-F (work-zone rule). Price: 2. Leg: decidable — #/spatial, model selected no part, 390px: the inspector names the selected object; no-part state: the inspector is absent. |
| RP-109 | CadOutliner, row visibility toggles: The panel's architecture stands (it stands only when toggled on — contextual); the text abbreviations are clip-prone and cryptic at phone width | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: The eye icon with its aria-label (already present) replaces the text glyphs Source: own-kit (IconButton). Price: 1. Leg: decidable — #/spatial, outliner on, 390px: rows = group names, the selected row marked, eye buttons carry aria-labels. |
| RP-110 | BayHeatmapTab, card head + sub: Explanation where state belongs; internal vocabulary (leaf-normalized) narrated | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Title stands; sub = {n} bays · {total} items only; the non-metric fact is carried by the form itself (no axes, no scale) Source: seed-G (the bay heat-map seed). Price: 1. Leg: decidable — #/ops bay-heatmap, 390px: sub contains no /normalized\|Non-metric/. |
| RP-111 | BayHeatmapTab, unlocated tray banner: Internal phrasing (Strictly Separated narrates a rule); the tray itself is the designed absence form and stands | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Banner = No location assigned — {n} items + Inspect Source: seed-F (T2 place map; T9). Price: 1. Leg: decidable — #/ops, 390px: banner names the unlocated count, no /Strictly Separated/. |
| RP-112 | HorizonTimelineTab, card head + sub: Internal metadata on the face (adapter, backend, a truncated pack ID); a truncated identifier standing | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Sub = population name only Source: own-kit. Price: 1. Leg: decidable — #/ops horizon, 390px: sub contains no /StorageAdapter\|[0-9a-f]{12}/. |
| RP-113 | HorizonTimelineTab, title vs content: The named form is absent; data as raw lists instead of the surface's designed form | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Two priced: build the true horizon (events on a time axis by shift; 3) or rename the surface to its actual form, Loaners & Turnover (1). Pick: rename first; the timeline is priced open until a task needs projection Source: seed-G (the horizon timeline seed). Price: 1 rename (picked) / 3 build. Leg: judgement — whether the operator task needs a time axis is a task question, not a render assertion. |
| RP-114 | HorizonTimelineTab, turnover snapshot rows: An identifier as a heading; unloc abbreviation; a raw timestamp string | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Row title = formatted date/time; meta = items / open loaners / unlocated in full words, separate elements Source: own-kit. Price: 1. Leg: decidable — #/ops horizon, snapshot present, 390px: row title is not a snapshot ID; no /unloc/. |
| RP-115 | PivotMatrixTab, scroll cue: Instruction where state belongs; the table's own overflow is the cue | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Retire the cue; RP-116's phone form cures the need. No seed form names a scroll cue Source: priced-open. Price: 0.25 retire. Leg: decidable — #/ops pivot, 390px: no scroll-cue text. |
| RP-116 | PivotMatrixTab, matrix table at phone width: Density defeating scan; the label column truncated by scroll | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Phone: the T17 form — row label + total stand; status columns become a selected-row detail / one-status-at-a-time picker. The desktop table stands Source: seed-F (T17 Priority Matrix). Price: 2. Leg: decidable — #/ops pivot, 390px: no horizontal overflow of the card, row total visible without scrolling; 1440px: all 5 columns visible. |
| RP-117 | SpatialGraphTab, whole composition: A viewport surface carrying another surface's panels standing permanently; the entire spatial panel precedes the graph on phone | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Graph tab = graph only; SpatialModelsPanel is its own surface, linked not embedded Source: cured-F (work-zone rule). Price: 1. Leg: decidable — #/ops spatial-graph, 390px: no [data-testid=spatial-models-v16-panel] inside the graph tab. |
| RP-118 | SpatialGraphTab, KPI row: Internal metadata on the face; identifiers joined into strings | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Keep Entities and Edges counts only; the schema/mutation/fabrication sub-lines retire; the bindings sub = mapped media Source: own-kit. Price: 1. Leg: decidable — #/ops spatial-graph, 390px: KPI row has ≤2 cards and no /SQLite\|D2 Sidecar\|fabricated/. |
| RP-119 | SpatialGraphTab, search input: Internal vocabulary in the placeholder; text clipped at phone width | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Placeholder = Search ID or name… Source: own-kit. Price: 1. Leg: decidable — #/ops spatial-graph, 390px: placeholder contains no /role_tag\|iso_container/. |
| RP-120 | SpatialGraphTab, relation filter pills: Internal vocabulary served raw: snake_case predicates as operator labels | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Pills labelled in operator words (Contained in, Same as, Adjacent) from a label map in the port. The map's home is priced open (the port's label set is not in these files) Source: priced-open. Price: 1. Leg: decidable — #/ops spatial-graph, 390px: no pill text matches /_/. Candidate pass (gemini-critic-cp016-candidate.md): moves at candidate grade: the relation pills render through fmtLabel in source (SpatialGraphTab.tsx), and the loaded gate's DOM records read no raw snake_case on the subtab; no r3 capture of the subtab face stands, so the movement rests on source and gate record, not on a rendered capture. |
| RP-121 | SpatialGraphTab, entity list rows: Role tags joined into a string; untagged an unset field standing; the kind badge internal vocabulary | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Meta = the place/containment line (where it is); untagged rows show nothing; kind shown only in the inspector Source: seed-F (T9 Common Picture). Price: 2. Leg: decidable — #/ops spatial-graph, 390px: no row meta contains /untagged/ and no comma-joined tag string. |
| RP-122 | SpatialGraphTab, role tags section: Internal vocabulary raw in head and chips; explanation in the head | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Head = Roles; chips render as-is under the plain head (the tags are open data); the empty line retires (section absent when none). The label-map question is priced open with RP-120 Source: priced-open. Price: 1. Leg: decidable — #/ops spatial-graph, entity selected, 390px: section head is Roles, no /role_tag\|closed enum/. |
| RP-123 | SpatialGraphTab, edge button rows: Internal vocabulary raw (relation, grade, kind all on the row) | G | archived (act V3) | Closed residue: the row stands whole and unedited in webapp-loop/gap-register-archive.md (batch 1, 2026-12-21), consumed by gemini-critic-cp017-r5.md (the spatial graph ground graded over the checkpoint-017 candidates) |
| RP-124 | SpatialGraphTab, empty edge sections: Absence standing where a section heading already names it; sections with no edges stand permanently | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: A section renders only when it has edges (the same_as section already does this, :320) Source: own-kit. Price: 1. Leg: decidable — #/ops spatial-graph, entity with no topology edges, 390px: the topology section is absent. |
| RP-125 | SpatialGraphTab, scene bindings cards: Internal metadata on the face, wholesale: every field is mapping internals; identifiers joined | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: The binding's operator form is the media itself: thumbnail/plate opening in MediaViewer, labelled by what it shows + a stand-in badge where graded stand-in. The card retires Source: seed-F (the media-mapping ladder; stand-in on its face). Price: 3. Leg: decidable — #/ops spatial-graph, entity with bindings selected, 390px: the binding opens a viewer; no text /fallback_rank\|representation_rung\|provenance/ stands. |
| RP-126 | MediaMappingsTab, card head + sub: Internal vocabulary served raw throughout; identifiers joined; density defeating scan | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Title = Media; sub = {n} assets · {n} linked entities · {n} without media Source: own-kit. Price: 1. Leg: decidable — #/ops media, 390px: title/sub contain no /media_mappings\|BLOB\|photo_stand_in\|depicts/. Candidate pass (gemini-critic-cp016-candidate.md): moves at candidate grade in reduced form: the head reads "Corpus Media Mappings Overlay" and the named tokens stand nowhere in the head or sub at the lines read; the sub line still renders a code-styled field name ("evidences", MediaMappingsTab.tsx line 155), which stands as this row's remaining instance. | Candidate note (gemini-critic-cp023-r3.md, finding 8): the MEDIA-NAV audit's MediaMappingsTab instance verifies on this side's read: MediaMappingsTab.tsx accepts population as its only prop, with no routing, zoom, or entity-selection callbacks, standing as this row's anatomy ground in the r3 and r4 trees. Execution (2026-12-24, OH-04, landed on dev at 1c6770a): the surface's title is Media; the sub reads in the row's counts form (assets, linked entities, without media); the token instance is gone with the tab. Closure awaits Union 2's gate account and two-state critic.
| RP-127 | MediaMappingsTab, relation filter row + stand-in checkbox: Internal vocabulary served raw | G | archived (pass 23 pruning act, 2026-12-23) | Closed residue: the row stands whole and unedited in webapp-loop/gap-register-archive.md (batch 2, 2026-12-23), consumed by gemini-critic-10.md to gemini-critic-12.md (passes 10 to 12, its closure graded on the promoted checkpoint-019) |
| RP-128-P11 | Mobile spatial surface, ViewCube rail clipped at the portrait fold | G | closed-verified | Filed by the eleventh pass (gemini-critic-11.md, finding 9) from Gemini's final panel's DA-CP20F-01 (P2), on its named screenshot evidence: on portrait mobile 390x844 the stacked chrome (112px header, tab bar, viewer controls) pushes the docked ViewCube rail across the 844px bottom fold, its bottom half clipped until scrolled. Seed: Onshape / Fusion 360 viewport chrome (the panel's named benchmark): docked viewport controls stand whole inside the fold. Cure (the panel's priced form): tighten the stacked viewer toolbar spacing under 480px so the rail stands whole above the fold. Price: 0.5. Closing leg: this side's loaded drive of the cured face at 390x844 with the rail whole above the fold | Closed by the twelfth pass (gemini-critic-12.md, finding 3) on promoted checkpoint-021 evidence: the under-640px stage-height leg stands in gc4-18-cp020-polish.css, the panel's loaded sweep measures vcBot 818 against the 844 fold with zero canvas overlap, and the gate record concurs; the spatial leg rests on the panel's named sweep and the gate record, graded as evidence, this side's own four-viewport drive not run in the pass, stated on the verdict's face. Disambiguation (2026-12-23, the master plan's Step 2 accounting cure; registrar decision 1, left open by the fourteenth pass, taken in that act): this pass-11 filing row carries the -P11 suffix as RP-128-P11; the bare ID RP-128 names the alternatives-census row of the same number, standing open in this section.
| RP-129-P11 | Tablet spatial surface, TOPOLOGY metadata cell truncates against sibling whitespace | G | closed-verified | Filed by the eleventh pass (gemini-critic-11.md, finding 9) from Gemini's final panel's DA-CP20F-02 (P2), on its named screenshot evidence: on tablet 768x1024 the spatial metadata strip truncates TOPOLOGY to "4,668v / 2,892f /..." while the ASSET and QUEUE cells stand in ample whitespace; the strip's equal-width tracks price the widest cell at the narrowest cell's width. Cure (the panel's priced form): content-weighted tracks for the metadata strip (TOPOLOGY on a spanning or flexible track). Price: 0.25. Closing leg: this side's loaded drive of the cured face at 768x1024 with the TOPOLOGY value standing whole | Closed by the twelfth pass (gemini-critic-12.md, finding 3) on promoted checkpoint-021 evidence: the tablet inspector stands rebalanced in source (3-column grid, TOPOLOGY spanning 2 columns, overflow visible), the panel's sweep reads TOPOLOGY 4,668v / 2,892f / 34g unclipped on all four viewports, and the gate record concurs; the drive limitation stands as on RP-128-P11's closure. Disambiguation (2026-12-23, the master plan's Step 2 accounting cure; registrar decision 1, left open by the fourteenth pass, taken in that act): this pass-11 filing row carries the -P11 suffix as RP-129-P11; the bare ID RP-129 names the alternatives-census row of the same number, standing open in this section.
| RP-130-P11 | Portrait mobile header, DAY / DUSK / NVG theme toggle absent | G | closed-verified | Filed by the eleventh pass (gemini-critic-11.md, finding 9) from Gemini's final panel's DA-CP20F-03 (P2), on its named screenshot evidence: on portrait mobile 390x844 the theme segmented toggle disappears from the header entirely (it stands on tablet and landscape), leaving the field operator in portrait phone mode with no header-level NVG switch. Seed: Linear's compact top-bar status form (the panel's named benchmark): a compact single control survives the narrow bar. Cure (the panel's priced form): a compact theme switch standing on the portrait header. Price: 0.5. Closing leg: this side's loaded drive of the cured face at 390x844 with the theme switch standing and operable | Closed by the twelfth pass (gemini-critic-12.md, finding 3) on promoted checkpoint-021 evidence: the compact DAY / DUSK / NVG toggle stands in the under-640px header rules in source, the panel's sweep reads it at 44px inside a 117px header with zero overlaps, and the skeleton's mobile snapshots carry its footprint (header_polarity true); the drive limitation stands as on RP-128-P11's closure. Disambiguation (2026-12-23, the master plan's Step 2 accounting cure; registrar decision 1, left open by the fourteenth pass, taken in that act): this pass-11 filing row carries the -P11 suffix as RP-130-P11; the bare ID RP-130 names the alternatives-census row of the same number, standing open in this section.
| RP-131-P11 | Spatial hero card, raw internal identifiers served as operator text | G | closed-verified | Filed by the eleventh pass (gemini-critic-11.md, finding 9) from Gemini's final panel's DA-CP20F-04 (P2), on its named screenshot evidence: the tablet spatial hero summary exposes raw internal strings ("PRIMARY-ASSET Hero Overview", "P2-4 | M31-MOBILITY-BOX_held (unverified)"), ticket prefixes and SNAKE_CASE standing in visible UI prose, an instance of RP-08's class on the spatial face. Seed: RimWorld / UpKeep plain-label form (the panel's named benchmark): parts and warnings named in human labels. Cure: the hero card's strings through the shared label layer, as RP-127's line was cured. Price: 0.5. Closing leg: this side's loaded drive of the cured face reading zero raw internal tokens on the hero card | Closed by the twelfth pass (gemini-critic-12.md, finding 3) on promoted checkpoint-021 evidence: SpatialModelsPanel.tsx maps the hero title and humanizes the flag line in source, the raw tokens stand once each in the bundle as data keys and zero times in the rendered DOM on the panel's sweep, and the gate's ui_copy_raw_enum leg concurs. Disambiguation (2026-12-23, the master plan's Step 2 accounting cure; registrar decision 1, left open by the fourteenth pass, taken in that act): this pass-11 filing row carries the -P11 suffix as RP-131-P11; the bare ID RP-131 names the alternatives-census row of the same number, standing open in this section.
| RP-132-P11 | Zero-pack home at 1024px and below, no compact offline cue | G | closed-verified | Filed by the eleventh pass (gemini-critic-11.md, finding 9) from Gemini's r2 panel's carried DA-CP20R2-01 (P2): hiding the verbose header status pill at 1024px and below cured the tablet title collision (DA-CP20R1-01) and left the zero-pack home and landscape spatial views with no compact offline cue at all. Seed: Linear's compact single-dot status cue in the top bar (the panel's named benchmark). Cure (the panel's priced form): a compact offline cue inside Packs on the affected views. Price: 0.25. Closing leg: this side's loaded drive of the cured zero-pack face at 1024px and below with the cue standing and no header collision | Closed by the twelfth pass (gemini-critic-12.md, finding 3) on promoted checkpoint-021 evidence: the compact Offline cue stands in UnifiedApp.tsx with its at-and-below-1024px CSS leg in source, visible at 768, 390, and 844x390 and hidden at 1440x900 on the panel's sweep, and the deployed face's bundle carries the cue class; the drive limitation stands as on RP-128-P11's closure. Disambiguation (2026-12-23, the master plan's Step 2 accounting cure; registrar decision 1, left open by the fourteenth pass, taken in that act): this pass-11 filing row carries the -P11 suffix as RP-132-P11; the bare ID RP-132 names the alternatives-census row of the same number, standing open in this section.
| RP-230 | Tablet spatial inspector, MODELS cell double right border against the card edge | G | closed-verified | Filed by the twelfth pass (gemini-critic-12.md, finding 6) from Gemini's DA-CP021-R1 panel's DA-CP21R1-01 (P2, cosmetic), on its named screenshot evidence: on tablet 768x1024 the rebalanced 2-row inspector's MODELS: 29 loaded cell shows a faint double right border where the cell border meets the outer card edge, an edge effect of RP-129's cure. Cure (the panel's form): the cell's right border retired against the card edge. Price: 0.25. Closing leg: this side's loaded drive of the cured face at 768x1024 with the cell edge standing single | Closed by the thirteenth pass (gemini-critic-13.md, finding 4) on promoted checkpoint-022 evidence: the cure stands in source (border-right: none on the tablet inspector's nth-child(4) and nth-child(5) cells in gc4-18-cp020-polish.css) and the DA final-eval panel's live drive reads the MODELS: 29 loaded cell at border-right: 0px none on tablet 768x1024; the drive stands as the panel's named live drive plus this side's source read.
| RP-231 | The persona records carry no settled bounded_discovery persona set (evidence, primary loop, incumbent benchmark per persona) | G | open | Filed by the checkpoint-022 r1 candidate pass (gemini-critic-cp022-r1.md, finding 5) from Gemini's spec-sync audit's DA-SPEC-20261222-01 (P2, contract gap), on its named per-document evidence: PERSONA-CONSTRUCTION.md carries evidence and surfaces but no incumbent benchmark; SEED-PERSONA-NAVIGATION-2026-12-21.md carries the primary loop but no per-persona incumbent benchmark; UX-PERSONA-SEEDING-CLICK-REDUCTION-2026-12-20.md mixes two persona sets with no single settled record carrying all three fields per persona, against the synced harsh_ui_critic SKILL.md rule (synced 2026-12-22T13:39:15Z). Cure (the panel's form): one settled persona record carrying evidence, primary loop, and incumbent benchmark (the paper or incumbent tool flow's steps, time, and failure cost) per persona. Price: 1. Closing leg: the settled set standing in one named record, read by this side against the three source records | Candidate note (gemini-critic-cp023-r1.md, finding 4): the candidate's docs/BOUNDED-DISCOVERY-PERSONAS.md stands as one settled record carrying evidence, primary loop, and incumbent benchmark per persona; the benchmark entries name the incumbent class only, with no steps, time, or failure cost, so the row stands open on its benchmark leg. Candidate note (gemini-critic-cp023-r2.md, finding 4): the r2 candidate rewrites docs/BOUNDED-DISCOVERY-PERSONAS.md whole (15,214 bytes): named incumbent benchmarks now carry priced interaction cost (clicks and scrolls per flow, elapsed lead time, resumption cost), the unpriced shares named as research commissions RC-01 to RC-04; the benchmark leg stands at candidate grade in its priced form; the row closes only on promoted evidence. Candidate note (gemini-critic-cp023-r3.md, finding 4): the r3 candidate rewrites the record again (17,691 bytes), closing the seven persona_discovery gaps the r3 consolidated panel named, in the record's own terms (unsupported 31, unknown / RC 12, routes and Cmd+K designated); the literal word backstage stands at 0 (DA-CP23R3-02, a naming nit). Candidate note (gemini-critic-cp023-r4.md, finding 4): the r4 candidate grows the record again (21,942 bytes, the document's own separator counts at 0, unsupported 48, unknown / RC 22, the PER items addressed in the record's terms); the row closes only on promoted evidence.
| RP-232 | Typographic separators scanner accepts no --target flag (positional directory only) | G | open | Filed by the thirteenth pass (gemini-critic-13.md, finding 5) from Gemini's DA-CP022-R1 final-eval panel's DA-CP22R1-01 (P2, CLI nit), reproduced by this side in the pass: scripts/typographic-separators.mjs takes a positional directory only, and --target <dir> throws ENOENT on '--target/src'. Cure (the panel's form): the scanner accepts --target <dir> as an alias for the positional form, or its usage text states the positional form. Price: 0.25. Closing leg: --target <dir> returning the positional form's verdict over the same tree | Candidate note (gemini-critic-cp023-r1.md, finding 3): the candidate's scanner accepts --target and enforces the bullet ban; this side's run of both forms over the extracted tree returns PASS 0/0/0/0/0, so the closing leg stands met at candidate grade; the row closes only on promoted evidence. Candidate note (gemini-critic-cp023-r2.md, finding 2): this side's re-run of both scanner forms over the r2 tree returns PASS 0/0/0/0/0; the cure stands as graded at r1. Candidate note (gemini-critic-cp023-r3.md, finding 7): this side's re-run of both scanner forms over the r3 tree returns PASS 0/0/0/0/0; the cure stands as graded at r1. Candidate note (gemini-critic-cp023-r4.md, finding 7): re-verified over the r4 tree in both forms, PASS 0/0/0/0/0. | Reconciliation (2026-12-22, OH-01-W2-WRAPUP candidate tree): partially cured — the typographic scanner stands in tree in its current form (tools/gate/scanners/typographic-separators.mjs, with a --self-check script); whether the --target form now stands is a run leg a static tree cannot settle. The row stands.
| RP-233 | The motor-t pack data and its generator carry the SYN- synthetic identifier class beyond the cured triage-holds instance (FAKE-001 partial cure) | G | archived (pass 23 pruning act, 2026-12-23) | Closed residue: the row stands whole and unedited in webapp-loop/gap-register-archive.md (batch 2, 2026-12-23), consumed by the OH-01 R1 and R2 candidate passes (gemini-critic-oh01-r1.md, gemini-critic-oh01-r2.md) |
| RP-234 | OH-01 structure catalog specs/oh01/structure_catalog_v1.json stands at 3,110 lines against the 800-line cap | G | open | Filed by the OH-01 R1 candidate pass (gemini-critic-oh01-r1.md, finding 5): this side's line-cap leg FAILs on the OH-01 delta's own catalog in the R1 candidate tree. Candidate note (gemini-critic-oh01-r2.md, finding 5): the catalog stands at 3,110 lines in the R2 candidate tree in the same form, the line-cap leg FAILing as at R1. Candidate note (gemini-critic-oh01-r3.md, finding 7): the catalog stands at 3,110 lines in the R3 candidate tree in the same form, the line-cap leg FAILing as at R1 and R2. Cure: the catalog split along its real seams or carried in a form under the cap, in both candidate trees' successor. Price: 0.5. Closing leg: this side's line-cap run over a promoted tree reading the catalog under the cap. Candidate note (gemini-critic-oh01-w2-merge.md, finding 4): the catalog stands at 3,110 lines in the W2-merge tree, this side's line-cap leg FAILing as at R1, R2, and R3. Candidate note (the six-candidate grading act, 2026-12-22): the catalog stands at 3,110 lines in all six trees graded (REMEDIATION, WRAPUP, UNIFIED-KIT waves 1, 2, 2-remediated, 3), this side's line-cap leg FAILing on each. Candidate note (the Wave A batch and wave 4 candidate passes, 2026-12-22): the catalog stands at 3,110 lines in both trees, this side's line-cap leg FAILing on each. Candidate note (gemini-critic-unified-kit-wave5.md, finding 4): the catalog stands at 3,110 lines in the WAVE5 tree, this side's line-cap leg FAILing as at every candidate; the leg's violation count rises to 10 on the moved pack data files (spatial-overlay.json at 4,717, media-mappings.json at 1,938).
| RP-235 | This side's sds leg stands at 28 of 30 over the OH-01 additions | G | open | Filed by the OH-01 R1 candidate pass (gemini-critic-oh01-r1.md, finding 5): the sds scanner leg stands at 28 of 30 over the R1 candidate tree (living_dates FAIL, 1 error; prose_length FAIL, 1 error) where the base line stands at 30 of 30, the failures riding the OH-01 additions. Candidate note (gemini-critic-oh01-r2.md, finding 5): the leg stands at 28 of 30 over the R2 candidate tree in the same form (living_dates FAIL, 2 errors; prose_length FAIL, 1 error). Candidate note (gemini-critic-oh01-r3.md, finding 7): the leg stands at 28 of 30 over the R3 candidate tree in the same form (living_dates FAIL, 2 errors; prose_length FAIL, 1 error; 3 errors in all). Candidate note (gemini-critic-wave1.md, finding 5): the leg stands at 28 of 30 over the WAVE1 candidate tree with 5 errors (portability 1, prose_length 4), a regression riding that candidate's own rewritten gate scripts where its base stands at 30 of 30, recorded nowhere in its report. Cure: the OH-01 additions restated to the sds form (no living dates, prose within length). Price: 0.25. Closing leg: this side's sds run over a promoted tree at 30 of 30. Candidate note (gemini-critic-oh01-w2-merge.md, finding 4): the leg stands at 24 of 30 over the W2-merge tree with 14 errors (length, portability, living_dates, legacy_shims, prose_length, time_ownership), a worse form than R3's 28 of 30. Candidate note (the six-candidate grading act, 2026-12-22): the sds leg stands at 24 of 30 on every tree in the set, its error count rising along the chain (REMEDIATION and WRAPUP 14, UNIFIED-KIT wave 2 and wave 2-remediated 16, wave 3 20; wave 1 FAILing in the same form), against the candidates' own gate tables reading PASS on the legs they run. Candidate note (the Wave A batch and wave 4 candidate passes, 2026-12-22): the sds leg stands at 24 of 30 on both trees, with 17 errors on the Wave A tree (the chain's only fall) and 21 errors on the wave 4 tree, the chain's highest. Candidate note (gemini-critic-unified-kit-wave5.md, finding 4): the leg stands at 24 of 30 over the WAVE5 tree with 20 errors, down one from wave 4's 21.
| RP-236 | The loaded gate's EAF fixture population is a 65-row generated sequence in all three of its generations (names, IDs, part numbers, and NSNs in sequential generated form) | G | closed-verified | Filed by the OH-01 R3 candidate pass (gemini-critic-oh01-r3.md, finding 4) under the owner's lazy-fixture leg (2026-12-22): a population that reads as generated filler is a finding in substance, whatever its labels read; the fixture-label rule (section 16) governs labels, this row governs substance. The population is the fixture generator's sample, not pack data (packs/eaf carries no inventory seed in any tree on the line; the motor-t seed is register-grade content and stands apart). Census over scripts/gates/e2e/build_fixtures.py, all generations at range(1, 66), 65 rows, 65 of 65 names, IDs, and part numbers in the sequential generated form in each: the checkpoint-023 base and OH-01 R2 generate Synthetic Component 001..065, ITM-SYN-001..065, SYN-PN-0001..0065, SYN-KIT-A/B; the WAVE1 candidate (gemini-critic-wave1.md, finding 6) generates EAF Component 001..065, ITM-EAF-001..065, PN-EAF-0001..0065, the single kit KIT-EAF-A; OH-01 R3 generates EAF Gear Component 001..065, ITM-EAF-001..065, EAF-PN-0001..0065, EAF-KIT-A on every third row and EAF-KIT-B otherwise, NSNs fabricated in sequence on the even rows (5305-00-100-NNNN), the provenance column reading "verified baseline". The owner's screenshot of the R3 candidate's desktop Register face (v3.16.0 oh01-r3, 65 items, every row Unverified) is the R3 generation verbatim. The R3 blind critic closes its P2-1 on the label's evidence and grades the replacement identifiers domain-authentic (OH01-R3-BLIND-VISUAL-CRITIC.md, Lens 3); under the substance leg the closure stands in its label leg only. Cure: the generator's sample population drawn from realistic register content (hand-authored rows or rows derived from the standing packs' real content), no field standing in sequential generated form, the loaded gate still exercising both packs. Price: 1. Closing leg: this side's census over a promoted tree's fixture generator reading no sequential generated population in names, IDs, part numbers, or NSNs, with the loaded gate exercised over both packs on the same tree. | Candidate note (gemini-critic-oh01-w2-merge.md, finding 7): the W2-merge candidate's generator stands apart from the three censused generations (an explicit named-item list of 65 register-form items; the S3 audit's sequential census reads 0 hits and this side's grep concurs); the row stands open against the generations it censuses, no closure on candidate evidence. | Reconciliation (2026-12-22, OH-01-W2-WRAPUP candidate tree): the candidate's populations census clean — 0 sequential-pattern hits in names, IDs, part numbers, and NSNs (its fixture generator carries an explicit named-item list of 65 EAF items; every pack population reads 0); the candidate does not carry this row's ground in substance. The row stands: its closing leg is a promoted-tree census, and the candidate's manifest omits this row from its carried list with no accounting. | Closure (gemini-critic-29.md, finding 3): the closing leg stands met on the promoted checkpoint-038 tree: this side's lazy-fixture census over the tree's fixture generator reads no sequential generated population in names, IDs, part numbers, or NSNs (the generator builds both populations from the pack seeds and carries no range generation; the EAF population is the explicit 65-item named M-31 list at 0 sequential hits; the Motor T seed's sequences are fleet unit numbering and per-vehicle SL-3 replication over distinct named items, the seed standing apart under this row's own text), and the loaded gate stood exercised over both packs on the same tree at 32/32 on this side's re-run. Closed-verified.
| RP-237 | The pack-name gate stands uncured in core code: 1,229 hardcoded-pack-name hits under the candidate's own installed gate, the core of them real leaks in server dispatch, core interfaces, and rendered UI copy | G | closed-verified | Filed by the OH-01 W2-merge candidate pass (gemini-critic-oh01-w2-merge.md, finding 5): this side's re-run of the in-tree no-hardcoded-pack-names scanner over the W2-merge tree returns 1,229 hits over 286 files, the figure the handoff, the S1 audit, and the S3 audit all print. The S1 audit's classification (its P1-1 to P1-6) places real leaks in server/src/packRegistry.ts (hardcoded pack IDs, display names, binary dispatch), server/src/store.ts and pgStore.ts (packId ternaries), src/themes/g-c4-unified/ops/SpatialModelsPanel.tsx (rendered pack copy), AssetModelViewer.tsx and SpatialGraphTab.tsx (hardcoded mesh-pack defaults), src/models/ioTypes.ts and waveA forms (hardcoded EAF identifiers), and core interfaces carrying pack-specific typed properties; the pack-bound data and fixture-script hits (src/core/data 654, scripts 303) stand as the panel's P2 scope question, not as the row's ground. Cure: the P1 files take their pack identity from the loaded pack manifests, as the merge's own architecture already does in build.mjs and its eight consuming files. Price: 1. Closing leg: this side's run of the installed gate over a promoted tree with the core, server, and UI hits at 0. | Candidate note (the six-candidate grading act, 2026-12-22): the count falls along the chain on the other side's scanner (W2-merge 1,229, REMEDIATION 1,123 with three of six core groups standing, WRAPUP 1,090 with all six core groups at zero, wave 2-remediated 0). The WRAPUP core leg stands cured at candidate grade. The wave 2-remediated zero is a scoped zero: its report states that compiled outputs, root metadata, and the gate harness stand scoped out of both scanners, so the zero and the earlier totals are not counts of one population; the cure stands partial in that part. The row stands open on its promoted-tree closing leg. Candidate note (gemini-critic-unified-kit-wave5.md, finding 5): the WAVE5 candidate's canonical pack-name count falls to 270 hits over 25 files with zero in src, server, and specs on the builder's and panels' reads (from 1,090 at wave 4), the cleanup cherry-picked from the Wave A batch; the remaining hits stand in scripts, the lock file, and the built artifacts, and the row stands open on its promoted-tree closing leg. State note (2026-12-23, the Step 7 challenge-gates act): the row CLOSES on its closing leg. The canonical scanner (no-hardcoded-pack-names.mjs, derivation cured inside the gate reorganization, landed on main at 4344c3c) ran over the promoted checkpoint-039 tree in this act and reads content_hits 0 and path_hits 0 over 348 files and 659 paths, core, server, and UI at zero on the promoted tree exactly as the closing leg states. Remainder disposition, stated on the row as the act requires: the pack-bound data and fixture-script hits stand outside the scanner's conviction surface by the design of both standing forms (machinery and paths are the surface; pack content is skipped by both), and the gate-reorganization lane's measured decision built no cross-pack content leg, so those hits stand as records, not leaks, and no leg of this row remains.
| RP-238 | No unit-test suite stands over the tracker's application logic: test-form code is 413 of 46,867 code lines on the promoted tree (test share 1 percent of source), against every application-scale tree in the comparison set carrying a unit suite at 53 to 71 percent | B | closed-verified | Filed by the code-quality audit (code-quality-audit-2026-12-22.md, section 6), the like-for-like census over the promoted tree at origin main 969a7b1 (checkpoint-023) and the kit-user set at their mains: test LOC over source LOC reads tracker 413 / 46,454 (1 percent), steampowernj 116,474 / 196,354 (59 percent), steampower-v1-only 53 percent, usmc-pay-monitor-v2 71 percent, edgar-sec 68 percent, supreme-octo-robot 66 percent. The tracker's test-form population entire is three node scripts (tools/test-workstate.mjs, tools/test-db-inline.mjs, tools/roundtrip.mjs) and the gate specs; its verification stands in gate form (the unified battery at 5 of 5 and the loaded gate at 31 of 31 over the promoted tree, gemini-critic-14.md), which exercises the built face and the tree's form and gives no per-function regression net over the 46 files of src/core domain logic or the server, where the peers' suites stand. The audit's live runs over the promoted tree (tsc and eslint clean, the three node scripts green) confirm the gate form green on what it carries; the gap is the missing form, not a failing one. Cure: a unit suite over src/core and server/src in the tree's own stack, run in its check chain, offline and fixture-fixed in the starter form. Price: 2. Closing leg: this side's census over a promoted tree reading a unit suite standing over src/core and server with its run green in the tree's check chain, the test share restated on the row. Execution (2026-12-24, the consolidation remainder act of the rework plan's Step 10 rounds; record: the maintenance entry of this act at this register's tail, with the harness contract standing in the tree at tests/unit/HARNESS.md): the spine stands built and landed on dev at 6fbf2d3 (the spine commit over the union tip, with its landing reconciliation restating the bundle's module paths to the folder-density homes the grouping cure moved them to), wired into the check chain as npm run test:unit, 8 suite files and 115 tests over src/core and server/src in the tree's own stack, offline and fixture-fixed, with the harness contract and every exclusion and substitution named in tests/unit/HARNESS.md; on the landed tree its run reads 115 pass, 0 fail in the parallel form and typecheck stands clean. The test share restated in the audit's instrument form on the landed tree: test-form code 3,208 lines over 53,924 source lines, a 5.95 percent share, against the filing basis of 413 over 46,454 (1 percent). CS-08's test-completion scope stands executed in the same act, the harness and the completion landing together, CS-01's own unit leg having stood unexecuted; nothing of CS-08's named coverage was dropped, and where the plan's named surfaces had moved the spine covers the successor surface, each substitution stated in HARNESS.md. The row moves to implemented-unverified on this union evidence; its closing leg stands restated as the checkpoint-044 promotion census: this side's census over the checkpoint-044 promoted tree reading the suite standing with its run green, read with Union 1's gate account, on which the row closes. It does not close on this act alone. Closing census (2026-12-24, the Union 1 act, over the promoted checkpoint-044 tree: branch checkpoint-044-2026-12-24 at 5bcc156, candidate closed at its own build e9c7a92 and promoted FINALIZED_IMMUTABLE as UNIFIED-KIT-CP044-2026-12-24, release index seq 55): the suite stands on the promoted tree in its landed form (tests/unit with its suites over src/core and server/src, harness.mjs, run.mjs, and the harness contract at tests/unit/HARNESS.md), wired in the check chain as npm run test:unit; its run over a clean clone of the promoted tree reads 115 tests, 115 pass, 0 fail; Union 1's gate account over the union tree reads the same suite green as part of the tree's health (typecheck clean, test:db 7/7, test:workstate ALL PASS, test:roundtrip CLOSED). The test share restated on the promoted tree in the audit's instrument form, its composition stated: test-form code 2,620 lines (tests/unit code files 1,788 plus the three standing node test scripts at 832) over 47,756 source lines (src, server/src, api, tools, scripts), a 5.5 percent share, against the landed tree's restatement of 3,208 over 53,924 (5.95 percent) under its wider aggregate and the filing basis of 413 over 46,454 (1 percent). CS-08's conditioned movement resolves on the same account: its test-completion scope stood executed in the spine act and its closure rode this row's census, which now reads green on the promoted tree; CS-08 stands closed on this evidence with this row. The row's closing leg stands met in full. Closed-verified. |
| RP-239 | The W2 merge candidate's blocking scanner stands at 1,328 lines against the 800-line cap the battery it completes itself enforces | G | implemented-unverified | Filed by the code-quality audit (code-quality-audit-2026-12-22.md, section 3) from the candidate census: scripts/gates/scanner/eaf_blocking_gate_scanner.py stands at 1,328 lines in the OH-01 W2 merge candidate tree, the only over-cap file in any tree the audit measured (the promoted tree and every comparison tree carry none; the spec cap is 800, backend/foundation/scanners/structure/length.py in the starter). The file is the blocking scanner whose in-tree presence cures DV-041's battery leg at candidate grade (gemini-critic-oh01-w2-merge.md, finding 3, this side's re-run reproducing its 4 of 7 PASS and 1,233 blocking errors figure for figure); the cure instrument breaches the file-length leg of the battery it joins. Candidate grade only: no promoted tree carries the file. Cure: the scanner decomposed along its real seams under the cap, its reported figures unchanged. Price: 0.5. Closing leg: this side's line-cap run over a promoted tree reading the blocking scanner's files under 800 lines with the scanner's figures reproducing as at candidate grade. | Candidate note (the six-candidate grading act, 2026-12-22): the scanner stands at 1,328 lines in five of the six trees graded and at 1,337 in the wave 2-remediated tree, this side's line-cap leg FAILing on each. Candidate note (the Wave A batch and wave 4 candidate passes, 2026-12-22): the scanner stands at 1,434 lines in the Wave A tree (grown by its FAKE-003 classification work) and at 1,328 in the wave 4 tree, this side's line-cap leg FAILing on each. Candidate note (gemini-critic-unified-kit-wave5.md, finding 3): the scanner stands split in the WAVE5 tree (eaf_blocking_gate_scanner.py at 763 lines, eaf_blocking_gate_checks.py at 627, both under the cap, and this side's cb0 leg passes 19 of 19 on the strength of it), and the split instrument crashes at runtime on this side's own run (NameError at eaf_blocking_gate_checks.py line 428, UI_SEPARATOR_SUFFIXES undefined), the S1 panel's P0; its figures do not reproduce from the tree it stands in. The row stands open. State note (2026-12-23, the Step 7 challenge-gates act): the row moves to implemented-unverified. On the promoted checkpoint-039 tree the blocking scanner stands decomposed along its seams (scripts/gates/scanner/blocking_gate_scanner.py at 766 lines, blocking_gate_checks.py at 746 lines, both under the 800-line cap), the line-cap leg passed at the gate reorganization's landing and the union landing, and the reorganization proved per-gate runs reproduce the combined run's per-gate statuses. Caveat named on the row: the candidate-grade 1,233-error figure was a property of the W2-merge tree, not of the scanner, so what reproduces is the per-gate verdict form, not that figure; closure is the verifier's promoted-tree run in the row's closing-leg form.
| RP-240 | The tracker's controls are styled native elements standing in place of the kit primitives built for the same acts: 283 app-surface control natives (button 195, input 37, select 19, table 21, details 4, summary 4, textarea 3), 229 of them carrying direct styling, against kit consumption of Button 28 uses, Select 5, Input 9, Checkbox 1, Modal 1 tree-wide, with Card, Toolbar, SectionTabs, Tooltip, and StatusDot at zero uses anywhere | B | open | Filed by the CSS and HTML hack audit (css-html-hack-audit-2026-12-22.md, Class 1), the mechanical census over the promoted checkpoint-023 tree (origin main 969a7b1) and the OH-01-W2-WRAPUP candidate, the counts identical on both trees, the kit's own internals under src/ui excluded throughout (a native inside the primitive that wraps it is the kit's form, not an instance). The convicted population is the one where a kit form exists and the native stands in its place: button, select, and input at 253 instances, 203 of them styled directly, concentrated in src/themes/g-c4-unified (228 of the 283 app natives, 204 styled) against src/views (55 natives, 25 styled). Duplication stands in 18 (element, class) groups in two or more files: native button.amv-mini-btn at 31 instances in 10 files, native buttons carrying the kit Button's own classes (ui-btn ui-btn-primary) hand-applied at 7 instances in 7 files, button.linklike at 16 in 6, the bi-nav-btn forms at 13 across 7, select.amv-select at 4 in 3 (nine files hold raw selects: SlicerBar, IoWorkspacePanel, SmartPasteImporter, MmpKanbanBoard, AssetModelViewer, PrintStudioView, WorkPackagesPanel, Register, Sessions). Coexistence stands in MediaMappingsTab.tsx, kit Button and styled native buttons in one surface (lines 280 and 318). The table, details, and textarea populations (361 table-family elements in 15 files among them) are recorded in the audit as natives without a kit counterpart and are not convicted on this row's ground. Cure: each repeated (element, class) form replaced once by its kit primitive (Button and IconButton, Select, Input, Checkbox), appearance carried by the primitives' variant and size props and the ui.css and token definitions, the single-place remainder following the same form. Price: 3. Closing leg: this side's census over a promoted tree reading app-surface styled natives at or near zero outside src/ui, with kit Button, Select, Input, and Checkbox uses standing where the natives stood, the counts restated on the row. | Candidate note (the six-candidate grading act, 2026-12-22): the builder's scanner reads the population falling along the kit waves (wave 1: 200 blocking hits over 38 files, the S1 panel reproducing the count exactly; wave 2: 63; wave 2-remediated and wave 3: 0 over the same 38 files, the layout warnings standing at 24). The candidate-grade zero stands on the scanner's population; the row's closing leg remains the canonical census over a promoted tree. The row stands open. Census annotation (2026-12-25, mobile surface census over the candidate at 20099b2; record webapp-loop/mobile-surface-census-2026-12-25.md): the rendered face of this row's class at phone widths; browser-chrome select elements at 28px height stand on Register, Plates, Media, Custody, MMP, Print Studio, I/O, and the Packs drawer at 390 and 360 in both pack states (the captures, visually inspected; the drivers' measures agree). The canonical census the row's closing leg names reads these surfaces in the same pass.
| RP-241 | The G-C4 theme is maintained as an override stack: 217 full selector texts are defined in more than one stylesheet on the promoted tree (221 on the WRAPUP candidate; 116 on the reconciliation's selector instrument), the theme's last seven sheets are correction layers carrying 37 to 38 percent of its CSS, and specificity escalation runs through 384 html body prefixed definitions (423 on the candidate) with zero !important declarations in either tree | B | open | Filed by the CSS and HTML hack audit (css-html-hack-audit-2026-12-22.md, Class 3), extending the reconciliation's leg 2 (register-reconciliation-2026-12-22.md: 116 selectors in more than one stylesheet, .bi-header in 6 files) over the promoted checkpoint-023 tree and the OH-01-W2-WRAPUP candidate. Chains on this census's instruments: .bi-header stands at 11 definitions across 7 files (tokens-layout-01 and 02, gc4-02, gc4-03, gc4-09, gc4-11, gc4-12-r7-stabilization), .bi-header-top at 8 across 6, .bi-controls at 7 across 5; the chain-length distribution reads 178 selectors in exactly 2 files, 20 in 3, 11 in 4, 5 in 5, 2 in 6, 1 in 7 on the promoted tree. 63 selectors on the promoted tree (68 on the candidate) have their latest definition standing in a polish or stabilization sheet, a definition whose place in the stack is to counteract an earlier one. The polish stack (gc4-12-r7-stabilization through gc4-18-cp020-polish) carries 2,665 of the theme's 7,260 CSS lines promoted and 2,846 of 7,441 on the candidate, whose gc4-18 grew by 181 lines rather than folding back. Escalation: no !important declaration stands in either tree; the escalation channel is the html body prefix, 384 definitions promoted and 423 on the candidate, concentrated in gc4-14 through gc4-18, where the chains for html body .amv-stage, html body .bi-header-top (9 definitions promoted, 11 candidate), and the header utility buttons exist only in prefixed form. Duplication in the second form: 20 groups of one declaration block re-authored under different selectors, the largest under 20 selectors, the 44px touch-target block under 19, the flex-row block under 14. Cure: the polish stack folded back into the sheets that own each surface (gc4-01 to gc4-11, ui.css for the kit), one definition per selector at its owning sheet, tokens in the token sheets, the html body prefixed forms retired with the stack, one cure per chain and per shared block rather than per definition. Price: 2.5. Closing leg: this side's census over a promoted tree reading full selector texts in more than one file at zero, no polish or stabilization sheet standing as a separate layer, and html body prefixed definitions at zero, the counts restated on the row. | Candidate note (the six-candidate grading act, 2026-12-22): wave 3 deletes the seven patch sheets (gc4-12 to gc4-18), the S1 panel verifying all seven physically absent from tree and archive, which is this row's cure direction at candidate grade; the consolidated mass stands in part in gc4-11-work-packages.css at 1,126 lines against the cap, and wave 3's anti-slop leg FAILs at 17 findings where the chain's other trees PASS at 9. The row stands open on its promoted-tree closing leg. Candidate note (gemini-critic-unified-kit-wave4.md, finding 5): wave 4 migrates 11 tables, 4 key-value tables, and 3 headers onto three new kit primitives (DataTable, KeyValueTable, SectionHeader), layout warnings falling 24 to 6 on the builder's scanner, and gc4-11 stands at 1,129 lines against the cap in its tree; the cure direction at candidate grade, the closing leg standing. Candidate note (gemini-critic-unified-kit-wave5.md, finding 4): gc4-11 stands at 1,117 lines against the cap in the WAVE5 tree on this side's line-cap run; the closing leg stands.
RP-242 | The unified-kit wave 3 media face regresses on its kit migration: the .mm-row asset cards' move to the kit Button, with src/ui/ui.css newly injected, breaks the media face's rendered form (the wave's own S2 visual panel FAILs the candidate on it, 1 P1) | G | open | Filed by the UNIFIED-KIT wave 3 candidate pass (gemini-critic-unified-kit-wave3.md, finding 3) on the S2 panel's direct inspection of the rendered media captures (UNIFIED-KIT-WAVE3-S2-VISUAL-AUDIT-2026-12-22.md, Reports & Audits 1WEJn0qIIzprJjl6ud-nrTAVHCnQVRF6n): the panel records the wave 2 S2 items closed live and the geometry gate clean on both packs, so the regression is wave 3's own delta. This side's loaded drive loads the candidate 31 of 31; its legs do not read the cards' rendered form, so the finding stands beside the drive's pass. The data-representation family filed it: a representation regression no gate total outweighs. Cure: a successor whose media face renders the cards in their pre-migration form, or a kit form that preserves it. Price: 0.5. Closing leg: a promoted tree whose loaded media captures read clean on a visual panel and on this side's drive. Candidate note (the WAVE3-R1 panel set and wave 4 pass, 2026-12-22): the R1 S2 blind audit closes the wave 3 media stacking item (S2-P1-01) live on the R1 candidate, and wave 4 carries the R1 line forward; the closure is the panel's at candidate grade, and this row's closing leg (a promoted tree whose loaded media captures read clean on a visual panel and on this side's drive) stands, the more so as this side's drive crashes on both new trees before it can read the media face (RP-243). Candidate note (gemini-critic-unified-kit-wave5.md, finding 5): the WAVE5 S2 panel verifies the place-tree and media legs live at candidate grade on its own drive, and wave 5 carries the R1 line forward; this side's drive on the WAVE5 tree reads no loaded media face (the pack-load leg fails, RP-244), so the closing leg stands as before.
| RP-243 | The Packs drawer does not dismiss on the Wave A batch and wave 4 candidate trees: its scrim (bi-drawer-scrim, aria-hidden) intercepts pointer events with the drawer standing open, and this side's loaded gate crashes at its RC-02 reopen attempt, so no loaded drive completes on either tree | G | open | Filed by the Wave A batch and wave 4 candidate passes (gemini-critic-unified-kit-wave-a-batch.md, finding 2; gemini-critic-unified-kit-wave4.md, finding 2): this side's Playwright loaded gate, its script byte-identical to the wave 3 pass's (which loads every prior tree in the chain 31 of 31), times out clicking the Packs button on both trees, the call log reading the bi-drawer-scrim intercepting pointer events across all retries, and dies uncaught at line 224 with no report written. The regression's first appearance stands in an ungraded intermediate (the WAVE3-R1 or PATHHYGIENE candidates). Both verdicts record the data representation family UNEXERCISED, never passed, on this ground. Cure: the drawer dismisses on Escape and outside click and its scrim does not intercept, in both lines' successor. Price: 0.5. Closing leg: this side's loaded gate completing over a promoted tree, 31 of 31, the drawer legs among them. Candidate note (gemini-critic-unified-kit-wave5.md, finding 2): the drawer leg stands cured at candidate grade on the WAVE5 candidate: this side's loaded gate, byte-identical script, reads RC-01 PASS on the tree (escape=true, outside_click=true), the S2 wave 5 panel concurring on its own drive; the gate's remaining failure on that tree is the pack-load leg, filed as RP-244. The row stands open on its promoted-tree closing leg.
| RP-244 | The WAVE5 candidate does not load a pack under this side's standing loaded drive: the pack-load leg FAILs with the face standing at "Embedded assets active. No inventory pack." after import, so no loaded drive completes on the tree and the data-representation family stands unexercised on it | G | open | Filed by the UNIFIED-KIT wave 5 candidate pass (gemini-critic-unified-kit-wave5.md, finding 2): this side's Playwright loaded gate, its script byte-identical to the wave 4 pass's (MD5 2df6e4a3ab35943f463e00ac104e1c8f in both trees), reads 30 of 31 over the candidate's published offline artifact with the standing EAF and motor-t fixture packs: RC-01 passes (the RP-243 drawer cure standing), and L-01 FAILs (pack_load_failed), every later leg running on the unloaded face. The candidate's own READY record claims its loaded gate at 31 of 31; the claim does not stand against this side's drive. The DV-048 class on the kit line, succeeding RP-243's ground: the drawer now dismisses and the load itself fails. Cure: a successor whose tree loads the standing fixture packs under the standing drive, 31 of 31. Price: 0.5. Closing leg: this side's loaded gate completing over a promoted tree, 31 of 31, the pack standing and a record opened. |
| RP-245 | No rendered-appearance leg stands in the tracker's gate: nothing in the battery reads the painted face for color, so rendered color against the token contract, contrast pairs measured off the rendering, painted-invisible text, and clipped or undersized content all reach the face unmeasured | B | open | Filed on the owner's direction (2026-12-22 21:51 EST) on the evening's verified ground: this side's census of the standing gate finds the loaded Playwright gate asserting structure and geometry only, and the tree's one contrast instrument (scripts/scanner/core_checks.py, its checks_json_integrity leg) validating values recorded in checks.json against the WCAG AA floor, a record's claims rather than anything the browser paints; a declaration can stand verified while the face is wrong, the class Steam's rendered-appearance proofs convicted on its production face in December 2026 (a card at white-on-white, ratio 1.00, measured on the rendering). The reference instrument stands sent over in this act: STEAM-RENDERED-APPEARANCE-BUNDLE-2026-12-22.zip (69,503 bytes, MD5 4ffa10bac2f9d3572998e05b2966ed05; Docs & Specs 1tWK9C6ARZmEnC8xUz7m_Wi0axPbfWfYz, Reports & Audits 1qDY4wYm8N6ZHvmyW12FQ_ujcSXcNpPvI, both records read back at size and MD5 equal to the home zip), Steam's machinery as it stands in steampowernj (tools/gate/contrast-pairs.mjs and its gate wiring in tools/gate/check.mjs and package.json, the painted-invisible, axe, truncation, and geometry specs, the qa-measure family, the employee theme-style spec, and the fixtures, surface census, and configuration they require), image assets excluded under the owner's ruling and the exclusion verified against the archive's own listing (27 entries, no image file among them), a contents note at its root naming each piece and the check class it carries. First run, recorded as observed: contrast-pairs executed in its own home in this act (35 of 35 ruled pairs at or above their bars, report-only; its --self-test passing), a home run and not a tracker measurement; the bundle's in-page probes (qa-measure-painted, qa-measure-truncation, qa-measure-geometry), unmodified, were driven against the deployed checkpoint-023 face (v3.15.0) at the loaded state, the EAF fixture pack imported in the standing gate's own form (the pack pill reading "eaf (65 items)"), the drive run through a local mirror of the deployed origin because Chromium's direct egress tunnel fails on this machine while node fetch rides it, the mirror forwarding the origin's bytes unaltered: painted-invisible 0 over 192 measured elements on the loaded home and 0 over 184 on the register, clipped 0 and overlaps 0 on both, geometry overlaps 0, scroll width equal to viewport width on desktop and mobile. The run's one conviction is the geometry measure's small-target class: 12 register row buttons at 160 by 17 (the register's first page of row buttons, the record-opening act itself), recorded here as the run's evidence at P2 weight; no separate row is filed on it. The token-contract and axe classes stand unrun against the tracker (their pairs, routes, and fixtures are Steam's own), recorded as the reference instrument, never as run. Cure: the tracker-native adoption of the bundle's form, claimed by the consolidation plan's CS-01 in this act's amendment to that plan: a rendered-appearance leg in the tracker's own gate home carrying the five classes (computed color against the tracker's own token contract, contrast pairs measured off the rendered face, painted-invisible, clipping and target measurement, and axe: axe-core run over the tracker's surface census at the contract viewports in both themes, critical and serious violations failing, with its red-proof test (a planted violation the leg must catch) standing as part of the leg) across the face's themes and polarities at the loaded state, wired into the standing battery. Price: 1; the price is not changed by the 2026-12-22 fifth-class amendment below and is rechecked at the consolidation plan's pre-adoption challenge gate with the fifth class in scope. Closing leg: the battery over a promoted tree carrying the rendered-appearance leg with its run standing in the tree's gate record, and this side's probes over the promoted face reading the five classes measured, the counts restated on the row. Amendment 2026-12-22 (the fifth class, on the owner's approval of 2026-12-22 22:29 EST): axe stands named here as the fifth class of the cure and the closing leg, in the form stated in the cure; as the row stood at filing, axe stood in this row only as a class unrun against the tracker, and CS-01 could have landed and this closing leg passed with the axe leg never adopted or run. Census instance note (standing-face-census-2026-12-23.md): the standing-face census records this class's instances on the checkpoint-034 face at 390: the "?" help buttons (.help-pop-btn) at 22x22 on Work Pkgs, I/O, Pivot Matrix, Bay Heat-Map, Horizon, Spatial, and Media Mappings; the Place tree's disclosure chevrons at 22x36; the Spatial "Snap to Isometric view" button at 20x20; each below the 24px floor and far below the 44px touch form the face itself applies to its strip controls at the same widths. Recorded on this row in the form the Steam bundle's twelve register buttons took; no separate row. | State note (2026-12-23, the Step 7 challenge-gates act): the row's rendered-appearance leg stands executed in resolved form by the gate reorganization (landed on main at 4344c3c): the DOM family's canonical form is the rendered snapshot pair, the standalone geometry and appearance gates dropped, their unique checks (badge overlap, painted-invisible, target floors) standing in the capture producer as the rendered/dom-extras leg, which fails closed until the first capture under the rendered contract; contrast-pairs stands canonical at 39 pairs, 0 under bar, and axe stands as the canonical form. The row stands open on its closing census alone, which reads on that first capture, carried by the reconcile-and-frontend-rework plan's Step 3.
| RP-252 | The loaded gate's pack-load leg (L-01) fails on the promoted checkpoint-024 tree: the face's pill reads 'Embedded assets active. No inventory pack.' after the primary pack's import on this side's re-run of the tree's own playwright_loaded_gate.mjs (30 of 31 PASS, page and console errors 0), against the checkpoint verdict's loaded-gate 31/31 claim and the S3 CP024 audit's RP-244 closed-verified | G | archived (pass 27 pruning act, 2026-12-23) | Closed residue: the row stands whole and unedited in docs/GAP-REGISTER-ARCHIVE.md on this branch (pass 27 pruning batch, 2026-12-23), consumed by gemini-critic-27.md (pass 27 graded its ground over the promoted checkpoint-036 tree, L-01 PASS on this side's re-run of the tree's own loaded gate, the loaded gate at 32 of 32) |
| RP-254 | The loaded gate's rapid-route-clicks leg (RC-04) fails on the promoted checkpoint-025 tree on this side's re-run of the tree's own playwright_loaded_gate.mjs (29 of 31 PASS, page and console errors 0): 12 clicks land, then a 1500ms click timeout on the navigation rail, against the checkpoint verdict's loaded-gate 31/31 claim and the S2 CP025 audit's PASS | G | archived (pass 23 pruning act, 2026-12-23) | Closed residue: the row stands whole and unedited in webapp-loop/gap-register-archive.md (batch 2, 2026-12-23), consumed by gemini-critic-19.md to gemini-critic-21.md (passes 19 to 21) and the S3 CP032-RC1 audit section 6 |
| RP-255 | The Motor T pack's vehicle models are one parametric template standing under ten vehicle names: seven archetype meshes (three cuboids, chassis, cab, and hood, plus four octagonal-prism wheels; 88 vertices and 58 faces for five of the seven) serve the M1151A1, M1152A1, M1165A1, JLTV M1279, MTVR MK23, MTVR MK36 wrecker, and M1102 trailer, the variants and families distinguished by scale parameters and header text only, and two are geometrically false against the named thing: the MTVRs are 6x6 trucks rendered with four wheels on two axles, and the M1102 is a single-axle trailer rendered with an object named cab and four wheels | G | closed-verified | Filed by the Motor T model fidelity census (motor-t-model-fidelity-census-2026-12-23.md, section 2), this side's mesh census over every OBJ in packs/motor-t/assets of the promoted checkpoint-025 tree (origin main 82ad150; the tree's dist-hosted asset copy byte-identical to the pack tree, so the deployed face serves the censused files): vertex, face, and object counts, object names, bounding boxes, and headers read file by file. The five 88-vertex files share identical counts and object names (chassis, cab, hood, wheel_-1.1_-1.6 and kin); the HMMWV three stand within 0.10 m of each other on every axis; the MK36 adds one cuboid named boom (96 vertices, 64 faces, 8 objects) and keeps four wheels; the trailer drops the hood, keeps the cab (80 vertices, 52 faces, 6 objects). Three archetypes each serve three named variants (ARCH-MTVR for MK23 / MK25 / MK27, ARCH-JLTV for M1278 / M1279 / M1280, ARCH-TRAILER for M1102 / M105). No group in any mesh names a part the pack's own lookup cites (no control arm, ball joint, or any suspension, steering, or drivetrain part stands in any mesh), the geometric depth under MT-01's whole-vehicle finding. Each file's header declares its own standing ("LOD 0 reference proxy", "dimensional_claim: false"), and the pack manifest carries basis "proxy"; the declaration stands in the files, one layer below the surfaces that present the same files under OEM spec data (curb weight, GVWR, payload, dimensions sourced to OEM spec PDFs in archetypes.json). The same programme's EAF pack carries the contrast (its M998 at 1,408 vertices, 924 faces, 15 objects; its MTVR MK23 at 780 vertices, 870 faces). Cure, stated as the fidelity standard a replacement model must meet: each archetype's mesh carries the named thing's configuration facts in its geometry as separately named groups (axle and wheel count and placement as the type stands, body configuration, and the parts the pack's own figures cite), and no two unlike named vehicles share one template's geometry beyond class-common structure. Price: 3. Closing leg: this side's mesh census over a promoted tree reading every Motor T archetype at the filed standard, the counts and group lists restated on the row. Cross-point MT-01, MT-02, FL-03. Execution (2026-12-24, the Step 10 model-fidelity round; record step10-model-fidelity-round-2026-12-24.md in webapp-loop): the row's ground was re-measured against the current tree before any build, the checkpoint-025 census it rests on no longer describing the tree. The geometry limb stands cured by the prior asset acts, verified file by file in the round's census: the seven archetypes at 536 to 1,492 vertices with configuration facts as named groups (the MTVR pair at six named wheel groups over three axle positions, the instrument reading (3 axles, 6 wheels) against the reference and agreeing; the M1102 with drawbar A-frame, lunette ring, and jack leg at (1, 2), agreeing, and no cab object; the HMMWV three distinguished by their variant groups; the JLTV in cab-forward form). The view limb stood uncured and is cured in this round: the standing producer packs/motor-t/scripts/project_svg_views.mjs regenerated the 21 vehicle views from each model's own OBJ geometry, and the skeleton census reads every censused motor-t SVG its own skeleton (46 skeletons over 46 files). The round's delta stands landed on dev at 82c399a (typecheck clean, test:db 9/9, test:unit 115 pass / 0 fail on the landed tree). The row moves to implemented-unverified on this evidence; its closing leg stands restated as this side's mesh census over a promoted tree (the union critic's account), the counts restated on the row at closure. It does not close on this act alone. Closure (2026-12-24, the Union 2 two-state critic over the checkpoint-045 candidate at 7f24aaf): the closing leg's census over the promoted tree stands in the critic's account: motor-t 13 models and 37 SVGs, zero template reuse, zero shared skeletons, the configuration checks all agreeing (JLTV M1279 (2,4), MTVR MK23 (3,6) v1658, MK36 (3,6) v1372, M1102 (1,2) v1256). The counts stand restated on the row at closure as the leg names. Closed-verified. Credit (2026-12-25, the Union 2 successor two-state critic over the re-closed checkpoint-045 candidate at 971ecbe): the closing leg's census reads satisfied on this tree also: motor-t 13 models and 37 SVGs, zero template reuse, zero shared skeletons, the configuration checks all agreeing (JLTV M1279 (2,4), MTVR MK23 (3,6) v1658, MK36 (3,6) v1372, M1102 (1,2) v1256). The row stands closed-verified. Credit (2026-12-25, the Union 3 two-state critic over the checkpoint-046 candidate at b9e9bbd): the closing leg's census reads satisfied on this tree also: motor-t 13 models and 37 SVGs, zero template reuse, zero shared skeletons, zero configuration disagreements. The row stands closed-verified. |
| RP-256 | The Motor T pack's tool models are one cuboid standing under 48 product names: every MT-TOOL file (MT-TOOL-01 to MT-TOOL-48, twelve commercial product classes at four variants each) is a single cuboid of 8 vertices, 6 faces, and 1 object, the variants within a class differing by a small length increment only, so a Snap-on torque wrench, a Fluke 88V multimeter, a Hein-Werner jack, a Stertil-Koni lift, a Lincoln welder, and a Shell Rotella 55-gallon drum (a cylinder rendered as a rectangular box) are indistinguishable in geometry; their 48 SVG views are one drawing skeleton | G | closed-verified | Filed by the Motor T model fidelity census (motor-t-model-fidelity-census-2026-12-23.md, section 3), the same census over the promoted checkpoint-025 tree: all 48 tool OBJs at 8 / 6 / 1 without exception, bounding boxes read per file (the GMTK case at 0.644 to 0.722 m across its four variants, the drum at 0.574 to 0.644 x 0.58 x 0.88), each header naming its real product with the "(parametric LOD 0)" declaration; the SVG skeleton census (titles, label text, and fill colors stripped, the remaining drawing hashed) reads all 48 tool SVGs as one skeleton. The seed's 60 tool rows carry no asset key (the seed schema carries no mesh or asset field on any row), so the files are not keyed to the rows that name the same products. Cure, stated as the fidelity standard: each tool class's model carries the named product's distinguishing form as named geometry (a wrench's bar, head, and handle; a drum's cylinder; a jack's frame, saddle, and casters; a meter's body, screen, and dial), variants differing in the product's own variant facts, not in a size parameter alone. Price: 2. Closing leg: this side's census over a promoted tree reading each tool class at its distinguishing form, the counts restated on the row. Cross-point MT-02, MA-07. Execution (2026-12-24, the Step 10 model-fidelity round; record step10-model-fidelity-round-2026-12-24.md in webapp-loop): the row's ground was re-measured against the current tree before any build. The geometry limb stands cured by the prior asset acts: the 48 tool models stand in the common pack at 204 to 938 vertices with each class's distinguishing form as named groups. The view limb stood uncured and is cured in this round: the standing producer packs/motor-t/scripts/project_svg_views.mjs regenerated the 48 tool icons from their own models' geometry, and the skeleton census reads the common pack's tools each its own skeleton (48 over 48; no shared skeleton over the pack's 80 SVGs). The round's delta stands landed on dev at 82c399a (typecheck clean, test:db 9/9, test:unit 115 pass / 0 fail on the landed tree). The row moves to implemented-unverified on this evidence; its closing leg stands restated as this side's mesh census over a promoted tree (the union critic's account), the counts restated on the row at closure. It does not close on this act alone. Closure (2026-12-24, the Union 2 two-state critic over the checkpoint-045 candidate at 7f24aaf): the closing leg's census stands satisfied for 46 of the 48 tools: the common pack reads 88 models and 100 views with the three HMMWV homed there, the 48 tools at 236 to 1154 vertices, each carrying at least 5 named groups, each its own skeleton. One exception stands named on this row's face and does not hold the closure: exact template reuse in two TW50 pairs, MT-TOOL-05-TW50-v1 identical to MT-TOOL-07-TW50-v3 and MT-TOOL-06-TW50-v2 identical to MT-TOOL-08-TW50-v4, the known Wave 3A finding (two geometry shapes across four register items) reported to the wave's owner at intake; the pairs stand as that finding's account, not this row's residue. Closed-verified with the exception named. Credit (2026-12-25, the Union 2 successor two-state critic over the re-closed checkpoint-045 candidate at 971ecbe): the closing leg's census reads satisfied whole on this tree: common 88 models and 100 views with the three HMMWV homed there, the 48 tools at 236 to 1154 vertices, each carrying at least 5 named groups, each its own skeleton, and template reuse at zero in every pack. The exception named on this row's face stands discharged on this account: the two TW50 pairs no longer collide, the fix round's collapse cures having subdivided the copied items (MT-TOOL-07-TW50-v3 at 796 vertices and 668 faces, MT-TOOL-08-TW50-v4 at 904 and 776, the donors MT-TOOL-05-TW50-v1 at 760/632 and MT-TOOL-06-TW50-v2 at 868/740 standing unchanged). The row stands closed-verified, its exception discharged. Credit (2026-12-25, the Union 3 two-state critic over the checkpoint-046 candidate at b9e9bbd): the closing leg's census reads satisfied on this tree also: the tree's own census over all four packs reads zero template reuse, zero shared skeletons, and zero configuration disagreements in every pack. The row stands closed-verified, its exception standing discharged on the Union 2 successor account. |
| RP-257 | The Motor T pack's bay and yard scene models stand as cuboids under facility names: six of the seven bay assets (battery hazmat station, lift pit, dispatch desk, parts cage, POL berm rack, tool crib) are one cuboid each at 8 vertices, 6 faces, 1 object, the wash and fuel island is one cuboid, and the yard frame is two; only the garage shell (five cuboids: slab and four walls) and the yard frame carry any structure, and the six bay ortho SVGs are one drawing skeleton, a rectangle with a label | G | closed-verified | Filed by the Motor T model fidelity census (motor-t-model-fidelity-census-2026-12-23.md, section 4), the same census over the promoted checkpoint-025 tree: the bay and yard OBJ counts read file by file (mt_garage_shell at 40 / 30 / 5 with groups floor_slab, north_wall, west_wall, east_wall, south_lintel; mt_yard_frame at 16 / 12 / 2; the remaining seven at 8 / 6 / 1), and the SVG skeleton census reading the six bay orthos as one skeleton and the five yard detail SVGs as one skeleton. The Stertil-Koni lift stands twice in the pack as two unlike cuboids (the bay lift pit asset and MT-TOOL-41 to 44), neither carrying the lift's form. The garage floorplan and yard layout SVGs carry their proxy basis as visible text on the drawing, the pack's honest exceptions, recorded as standing. Cure, stated as the fidelity standard: each scene asset carries the named facility's distinguishing structure as named geometry (the cage's frame and drawers, the lift's column and arms, the island's pumps and rack), at the garage shell's structural level or above. Price: 1. Closing leg: this side's census over a promoted tree reading the scene assets at forms that distinguish the named facilities, the counts restated on the row. Cross-point SH-01 (the bay and yard surfaces), MT-01. Execution (2026-12-24, the Step 10 model-fidelity round; record step10-model-fidelity-round-2026-12-24.md in webapp-loop): the row's ground was re-measured against the current tree before any build. The geometry limb stands cured by the prior asset acts: the bay and yard models stand at 352 to 1,992 vertices with the named facilities' structure as named groups (the parts cage's posts and drawers, the lift pit's curbs and grates, the POL berm's walls and drum rack, the wash island's trench and grates). The view limb stood uncured and is cured in this round: the six bay orthos and five yard details were regenerated by the standing producer packs/motor-t/scripts/project_svg_views.mjs from their models' geometry and stated facts, and the skeleton census reads them each their own skeleton. The round's delta stands landed on dev at 82c399a (typecheck clean, test:db 9/9, test:unit 115 pass / 0 fail on the landed tree). The row moves to implemented-unverified on this evidence; its closing leg stands restated as this side's mesh census over a promoted tree (the union critic's account), the counts restated on the row at closure. It does not close on this act alone. Closure (2026-12-24, the Union 2 two-state critic over the checkpoint-045 candidate at 7f24aaf): the closing leg's census stands in the critic's account: the bay and yard scene models read 9 models at 992 to 2354 vertices with 8 to 71 named groups each, each its own skeleton. Closed-verified. Credit (2026-12-25, the Union 2 successor two-state critic over the re-closed checkpoint-045 candidate at 971ecbe): the closing leg's census reads satisfied on this tree also: the bay and yard scene models at 9 models, 992 to 2354 vertices, 8 to 71 named groups each, each its own skeleton, zero template reuse. The row stands closed-verified. Credit (2026-12-25, the Union 3 two-state critic over the checkpoint-046 candidate at b9e9bbd): the closing leg's census reads satisfied on this tree also: zero template reuse, zero shared skeletons, and zero configuration disagreements in every pack. The row stands closed-verified. |
| RP-258 | No standing detection duty censuses rendered-model fidelity: the §5G lazy-fixture census reads text populations (names, identifiers, values in sequence), the media audits grade media claims and viewer behavior, and the blind challenger measures interaction cost on a drive, so a placeholder mesh, a realistic name over a cuboid, passes every standing check that a lazy text population fails; the Motor T pack's 64 placeholder models stood through the Motor T audit, the media-augmentation audit, three generations of fixture census, and the pack's own basis declarations unread as claims | B | closed-verified | Filed by the Motor T model fidelity census (motor-t-model-fidelity-census-2026-12-23.md, section 5), the instrument-by-instrument account standing there: the Motor T parts-lookup audit recorded the vehicle meshes as "whole-vehicle with no figure decomposition" (MT-01's evidence) and graded the lookup consequence, never the geometry (a three-cuboid proxy stood under "whole-vehicle"); the media-augmentation audit graded the claims on its record, none of which asserted a fidelity level; the §5G census's instrument reads fields, and a cuboid named for a Fluke 88V carries a realistic name, part number, and provenance class; the challenger grades what a user can do, and a cuboid that renders and orbits costs the persona nothing. The builder's side stated the fidelity in the files (manifest basis "proxy", every header's "dimensional_claim: false") and no instrument compared the declaration layer against the surfaces presenting the same files under product names and OEM spec data. Cure: a model-fidelity census leg standing in the §5G detection set, run wherever the lazy-fixture census runs (per named model: vertex, face, and group counts; template-reuse detection across unlike names; the named thing's configuration facts checked against its public reference form; the pack's basis declarations read against its surfaces), its first run over both packs recorded. Price: 0.5. Closing leg: the leg standing in the detection set's text (WEBAPP-LOOP-PLAN.md §5G and its MASTER-PLAN.md twin) with its first run's counts recorded on this row. Cross-point RP-236 (the text census this leg extends into geometry), RP-255 to RP-257 (its first convictions). Execution (2026-12-24, the Step 10 model-fidelity round; record step10-model-fidelity-round-2026-12-24.md in webapp-loop): the cure stands built. The instrument, tools/model_fidelity_census.py, stands in the tree, landed on dev at 82c399a, and the leg stands in the detection set's text as its fourth duty in WEBAPP-LOOP-PLAN.md section 5G and in MASTER-PLAN.md section 6G's twin statement, in the research home. The first run over the standing packs stands recorded here: motor-t 16 models and 46 views, common 74 models and 80 views, eaf 71 models and 89 views, generic-structures 19 models and 38 views; no exact or normalized template reuse, no shared view skeleton, no single-object model, and no configuration disagreement in any pack, and every named archetype's measured axle and wheel counts agree with its reference. The row moves to implemented-unverified; its closing leg stands restated as the verifier's census over a promoted tree (the union critic's account). It does not close on this act alone. Closure (2026-12-24, the Union 2 two-state critic over the checkpoint-045 candidate at 7f24aaf): the verifier's census over the promoted tree stands executed as the leg names, the instrument reading all four packs (motor-t 13 models and 37 views, common 88 and 100, eaf 74 and 89, generic-structures 20 and 40) with no template reuse, no shared skeleton, and no configuration disagreement. Closed-verified. Credit (2026-12-25, the Union 2 successor two-state critic over the re-closed checkpoint-045 candidate at 971ecbe): the verifier's census over this tree reads all four packs (motor-t 13 models and 37 views, common 88 and 100, eaf 74 and 89, generic-structures 20 and 40) with no template reuse, no shared skeleton, and no configuration disagreement. The row stands closed-verified. Credit (2026-12-25, the Union 3 two-state critic over the checkpoint-046 candidate at b9e9bbd): the verifier's census over this tree reads all four packs (motor-t 13 models and 37 views, common 88 and 100, eaf 74 and 89, generic-structures 20 and 40) with no template reuse, no shared skeleton, and no configuration disagreement. The row stands closed-verified. |
| RP-259 | The bookmarks strip on the Home BI dashboard never renders in the form its own design specifies for it: the theme's designed form for the class (tokens-layout-01.css) is a borderless text tab, no full border, no radius, a 2px bottom rule carrying the state, 12px text, and the rendered buttons measure at every censused width a 1px solid border on all four sides, a 4px radius, and 11 to 11.5px text, the kit Button's base form defeating the class's design, with the class redefined under five further sheets (gc4-03, gc4-04, gc4-07, gc4-09b, gc4-11, ui-part2) so what renders at any width is the stack's residue; at 1024 and below and on coarse pointers a touch-target rule inflates the boxes to 44px tall, and on the owner's capture from the live face (2026-12-23) the five controls stand as five card-sized bordered boxes floating in an otherwise empty card | G | closed-verified | Filed by the critic surface examination (critic-surface-examination-2026-12-23.md, finding F-1), this side's Playwright drive of the deployed checkpoint-032 face (v3.25.0-cp032-rc1) in the loaded state, motor-t pack standing (pill "motor-t (612 items)"), the strip censused at six widths (1440, 1024, 834, 660, 528, 390) with computed styles read from the rendered face, and the owner's two captures standing as the operator's rendered evidence. The behavior under the form is real and stands acquitted in the same examination: each bookmark applies its saved view and takes the active mark, and a view saved through "+ Save view" persists across a reload; the conviction is on form, not function. Cure, stated as the standard the surface must meet: one definition for the class, rendering the designed form (borderless tab, bottom rule carrying state) at every width, the kit Button's base not restyling it and no later sheet redefining it. Price: 1. Leg: decidable — loaded face, motor-t standing, at 1440, 834, and 390: each bookmark button's computed border and radius equal the designed form's values at all three widths. Cross-point RP-241 (the G-C4 override stack; this class is a measured instance on a named surface), RP-240 (styled kit-form defeat, the native-control mirror of this row's kit-base direction). Census note (standing-face-census-2026-12-23.md, the checkpoint-034 re-measurement): the buttons now measure at every width a 0px top border, a 2px solid bottom rule, and 12px text (95x26 at 1440, 93x32 at 834 and below), the border and text at the designed form's values; the radius stands at 2px (active) to 3px against the designed form's none, so the leg does not pass on its radius clause and the row stands open; the one-definition limb is source-grade and was not re-read in the census run. Closure (2026-12-24, the Step 10 round carriage, the round's delta landed on dev at 66a952c): the strip's residue stood as four dead rule lines in src/ui/views.css, every selector in them censused at zero emitters across src/; the lines are removed on the landed tree and zero definitions of the class stand anywhere in the tree, the one-definition limb in its terminal form. The composition is dead with the discard, and the Union 1 critic's drive over the union tree (union1-two-state-critic-2026-12-24.md) reads the Home face standing in its successor form with no strip standing on it, at 390 scrollWidth equal to clientWidth. On the RP-264 and RP-266 discard precedent the cure standard stands met in the successor form. Closed-verified. |
| RP-260 | The bookmarks strip at phone widths is a horizontal scroll strip with its scroll affordance suppressed: at 528 and 390 the row computes to flex-wrap nowrap with overflow-x auto, scrollWidth 548 against clientWidth 470 and 348, MT Clean Check and "+ Save view" standing off-canvas, the scrollbar suppressed by two sheets (scrollbar-width none; the webkit scrollbar display none), so the strip is a horizontal chip scroll with the scroll cue removed, against the standing shell ruling (no horizontal chip scroll), and this side's phone capture reproduces the mid-word clip at the card's edge ("Night Shif") that a prior cure recorded in the source had named and claimed to remove | G | closed-verified | Filed by the critic surface examination (critic-surface-examination-2026-12-23.md, finding F-2), the same drive and census as RP-259: the row's scrollWidth, clientWidth, overflow, and wrap values read from the rendered face at 528 and 390, the capture set standing in surface-exam-watch/. The prior cure's form stands in the tree's gc4-09b sheet as a comment naming the DA-CP18 clip on this exact strip; the mask it removed was replaced by the scroll form, and the visible symptom persists in the new form, a closed-claim failure of the same class RP-254's row records for the loaded gate. Cure, stated as the standard: the strip wraps or groups at phone width so every bookmark and the save control are reachable without horizontal scrolling, per the shell ruling; no control in the strip is clipped at any width. Price: 1. Leg: decidable — loaded face, motor-t standing, 390px: .bi-bookmark-row scrollWidth equals clientWidth, and all five controls' bounding boxes stand inside the card. Cross-point RP-259 (the same strip's desktop form), ZP section (the orientation census's strip rules). Census note (standing-face-census-2026-12-23.md, the checkpoint-034 re-measurement): the scroll form does not stand on this build: at 528 and 390 the row computes flex-wrap wrap, overflow-x visible, scrollWidth equal to clientWidth (470 of 470, 348 of 348), no control clipped; the strip's phone form is three bookmarks standing, the fourth (MT Clean Check) folded behind a count control aria-named "More bookmarks (1)", and Save view icon-only with its accessible name carried. The leg's five-boxes clause is not literally met, the folded bookmark's box standing in the closed fold, and the row stands open on that clause with the measurement recorded; no horizontal scrolling remains in the strip's operation. Closure (2026-12-24, the Step 10 round carriage): no horizontal-scroll strip renders on the Home surface or anywhere in the shell on the landed tree (dev 66a952c); the Union 1 critic's drive over the union tree reads the phone form directly (union1-two-state-critic-2026-12-24.md: at phone width 390, Home fits, scrollWidth 390), and the successor phone navigation stands as the destinations drawer on the RP-264 closure's reading. On the RP-264 discard precedent the cure standard (the strip wraps or groups so every control is reachable without horizontal scrolling, no control clipped at any width) stands met in the successor form. Closed-verified. |
| RP-261 | The header's mobile nav toggle is labeled with the current route's name under a hamburger glyph: the control is a menu toggle (aria-expanded, aria-controls on the grouped nav rail; its click opens and closes the rail and never navigates, the hash unmoved on probe), but its text is the active route's label read off state ("Home" while home is active, "Register" after this drive navigated to the register through it), so glyph and label name two different acts and the act the label names, going home, is not among the acts the control performs; at 834 it stands in the header's control row (74x44) among three true action controls in the same bordered-box form, at 390 as a full-width 356x44 bar, and below 1024 it is the only visible navigation control on the face, the face's wayfinding gated by the one control whose label misstates its act | G | closed-verified | Filed by the critic surface examination (critic-surface-examination-2026-12-23.md, finding F-4), the same drive: the toggle measured hidden at desktop (0x0, correctly), 74x44 at 834, 356x44 at 390; the click probe recorded on the phone form (rail takes its open class, aria-expanded flips to true, location.hash unchanged), and the label probe recorded after navigating to the register, the toggle then reading "Register". The owner's second capture (2026-12-23) shows the control in its header-row form, "☰ Home" beside the polarity, search, and packs controls. The rail it opens is the designed grouped form and stands acquitted in the same examination (C-10); the conviction is on the toggle's label and glyph pairing alone. Cure, stated as the standard: the toggle reads as the menu control it is (a menu label, or icon-only with an accessible name naming the menu act), and no control on the face pairs a menu glyph with a destination label; a route's name stands on the surface as state, never as a control's text. Price: 0.5. Leg: decidable — loaded face at 390 and 834: the toggle's accessible name names the menu act, and no header control's text equals the active route's label. Cross-point SN section (the navigation comparison rows), DV-031 (the skeleton snapshot set whose header_overlaps field has stood absent three checkpoints while this control's form went unmeasured). Census note (standing-face-census-2026-12-23.md, the checkpoint-034 re-measurement): the form stands as filed on this build: the toggle measures 72x44 at 834, 768, and 660, 478x34 at 528, and 356x34 at 390, hidden at 1440 and 1024, its text the active route's name at every width, and the 390 probe recording the rail opening with the hash unmoved; the leg fails on this build as on the last. State note (2026-12-24, the Step 10 round carriage): the cure is executed and landed on dev at 66a952c in the cure's own named alternative form: the toggle stands icon-only, its accessible name "Menu, current destination {label}" naming the menu act with the destination carried as state, and the destination stands as state on DestinationNav's active item (aria-current="page"); no CSS of the toggle's own moves with the change, and typecheck reads clean with test:unit 115 pass / 0 fail on the landed tree. The row stands implemented-unverified: its closing leg is restated as the critic's loaded-face reading of the toggle over the landed tree at 390 and 834 (the accessible name naming the menu act, and no header control's text equal to the active route's label). Closure (2026-12-24, the Union 2 two-state critic over the checkpoint-045 candidate at 7f24aaf): the leg passes whole. At 390 and 834 the toggle's accessible name is "Menu, current destination {Home|Register}", its visible text empty (icon-only), its box 44x44, aria-expanded flipping to true on click with the hash unmoved, and no header control's text equals the active route's label at either width on either destination; no page errors. The row closes on the leg as restated. Closed-verified. |
| RP-262 | The BI dashboard's slicer collapse control is suppressed at exactly the widths where the apparatus it collapses is largest: from 660 to 1024 the Filters / Show toggle renders at 0x0 while the five-field slicer grid stands permanently open and wraps to two and three rows (the bar measures 195px at 1024, 211px at 834, 284px at 660, against 99px at desktop), so the operator at tablet widths carries the full filter apparatus with no means to dismiss it; at phone widths the inverse form stands, the grid collapsed behind the toggle (which works as probed: the grid opens to 355px, aria-expanded flips) and the card carrying the strip, the toggle row, and nothing else | G | closed-verified | Filed by the critic surface examination (critic-surface-examination-2026-12-23.md, finding F-3), the same drive and census as RP-259: the toggle's box measured 0x0 at 1440, 1024, 834, and 660 with the grid standing open at 121, 137, and 210px at the three smaller of those widths, and the toggle standing 44px tall at 528 and 390 with the grid at display none; the phone behavior probe stands in census2.json. The desktop form (toggle suppressed, grid open at one row, 57px) is proportionate and is not convicted; the conviction is the 641 to 1024 band, where suppression and the multi-row grid coincide. Cure, stated as the standard: wherever the grid stands open beyond one row, its collapse control renders with it, in the same form at every width. Price: 0.5. Leg: decidable — loaded face, motor-t standing, 834px: the toggle renders with a nonzero box and aria-expanded, and a click collapses the grid. Cross-point RP-259 (the same bar's strip), RP-04 (apparatus standing outside its designed surface, the header instance). Census note (standing-face-census-2026-12-23.md, the checkpoint-034 re-measurement): the form stands as filed on this build: the toggle measures 0x0 at 1440, 1024, 834, 768, and 660 while the bar measures 180px at 1024, 184 at 834, and 255 at 768 and 660 against 101 at desktop, the grid standing open at 118px at 834; at 528 and 390 the toggle renders full-width over the collapsed grid. The leg fails at 834 on this build as on the last. State note (2026-12-24, the Union 2 two-state critic over the checkpoint-045 candidate at 7f24aaf; the row's first critic reading of the successor FilterBar form): the convicted band reads cured. The successor FilterBar (search input, System select at 72 options, Status select) stands at one clustered row, 46px, at 1440, 834, and 660, with no horizontal overflow; at the leg's named width, 834, the multi-row condition the collapse toggle existed for never arises. A phone-width finding stands against the cure standard's letter: at 390 the bar wraps to two clustered rows (82px: the search row, then System and Status) with no collapse control standing, where the standard reads that wherever the grid stands open beyond one row, its collapse control renders with it; that finding stands filed as RP-295. The row stands open; its closing leg stands restated as the collapse control standing with the bar at 390, read by a critic at that width (the band reading at 660, 834, and 1440 stands satisfied on this account and is not re-owed). Movement (2026-12-25, the F-A5 FilterBar cure act, landed on dev at 9ff0b39): the cure stands in the bar's own form: the FilterBar measures its composed row on render and on resize, and wherever the facet group stands open beyond one row the collapse control renders with it, in the same form at every width (a ghost Button labeled Filters with a chevron and aria-expanded, controlling the facet group; collapsed, the bar stands at its one-row form with the active-filter reading carried on the row; at one-row widths no control stands and the bar is unchanged). Verification on the landed tree (Playwright drive over the offline artifact built from dev at 9ff0b39, motor-t loaded at 612 items, clustered-extent readings, no page errors anywhere): at 1440, 834, and 660 one clustered row, the bar at 46px, no control standing, document overflow 0; at 390 two clustered rows, the bar at 82px, the control standing at 77x44 with aria-expanded true; at 390 with the System facet set to BN-MT-HQ, a click on the control collapses the bar to one row at 46px with aria-expanded false and the collapsed row carrying the active-filter reading (BN-MT-HQ), and a second click expands it back to the two-row form. Typecheck clean; test:unit 187/187 on the landed tree. The row moves open to implemented-unverified on this cure. Closing leg restated: the union critic's loaded-face re-drive of the FilterBar at 390 over the promoted tree; closure is the verifier's on that account. State note (2026-12-25, the Union 2 successor two-state critic over the re-closed checkpoint-045 candidate at 971ecbe): the band reading stands confirmed on this tree also: one clustered row at 46px at 1440, 834, and 660, no horizontal overflow. At 390 the bar stands in its pre-cure form on this tree (two clustered rows at 82px, no collapse control standing), the candidate's cut predating the F-A5 cure; the cure stands landed on dev at 9ff0b39 and rides checkpoint-046. The row stands implemented-unverified; its closing leg stands as restated, the union critic's loaded-face re-drive of the FilterBar at 390 over the promoted tree carrying the cure. Closure (2026-12-25, the Union 3 two-state critic over the checkpoint-046 candidate at b9e9bbd): the closing leg's re-drive stands on this tree: the FilterBar stands at one clustered row, 46px, no collapse control and no horizontal overflow at 1440, 834, and 660; at 390 the bar stands open at two rows (82px) with its collapse control standing with it, collapses with the System facet set (BN-MT-HQ) to one row at 46px carrying the active-filter reading, and re-expands to the open form. Closed-verified. |
| RP-263 | No standing instrument censuses rendered chrome composition or component intent: the checkpoint passes grade the claims a checkpoint states (pass 23's family-(b) leg attacked checkpoint-032's stated delta, the storage line, the manifest, the version, the screenshot set, and the header appears in that verdict once, as a field name in the builder's snapshot set), the loaded gate asserts text hygiene, pack standing, route presence, document overflow, and one storage line's height and drives the home route past the bookmarks panel without an assertion on it, the battery's static legs read text and tree and its rendered legs are the loaded gate and a text-shaped anti-slop spec, and the two instruments that measure rendered geometry and appearance (dom_geometry_gate.mjs, appearance_probe_gate.mjs) stand in the tree's gate folder unwired into the battery's seven legs, the geometry gate's clipping check in any case excusing any element inside a deliberate scroll container; the bookmarks panel's form and the nav toggle's label stood through every pass on the checkpoint line unmeasured, and were convicted only when the owner captured them himself | B | implemented-unverified | Filed by the critic surface examination (critic-surface-examination-2026-12-23.md, section 2), the instrument-by-instrument account standing there with its evidence: gemini-critic-23.md's text (the header's single appearance, the header_overlaps field absent for the third consecutive checkpoint, recorded in that verdict as a standing field and not as a finding), the loaded gate's assertion set read from its script (playwright_loaded_gate.mjs: text-defect rules, pack pill, storage-line height, route text presence, document overflowX), the battery's leg list read from its run record (cb0_constraints, cp016_static, anti_slop_static, file_line_cap, sds_scanners, playwright_loaded_gate, anti_slop_dom), and the two unwired gates' presence and scope read from the tree (dom_geometry_gate.mjs at 429 lines with its DOM-004 ancestor-scroll excuse; appearance_probe_gate.mjs at 533 lines), neither referenced by run_all_gates.py. Cure: a component-intent census leg standing in the §5G detection set (per rendered control on the graded surfaces: its determined act probed, its form read against its class's designed form, its grouping and label-intent graded, at phone width first), and the geometry and appearance gates wired into the battery or their absence recorded as a named gap wherever the battery's verdict is cited. Price: 0.5. Closing leg: the leg standing in the detection set's text (WEBAPP-LOOP-PLAN.md §5G and its MASTER-PLAN.md twin) with its first run's counts recorded on this row, and the battery's leg list carrying the two gates or the named absence. Cross-point RP-258 (the same instrument-gap class in geometry fidelity; the two rows are the census set's missing legs, one per axis), RP-245 (the rendered-appearance leg, whose tracker-native adoption this row's wiring leg completes on the chrome surfaces). State note (2026-12-23, the RP-263 programme act): the spec half stands closed by the spec landing (spec-driven-starter 66e5a75, synced). The programme half stands executed in the same act: the cadence declared in WEBAPP-LOOP-PLAN.md §5A and MASTER-PLAN.md §6A and published to the plans' Corpus copies (MD5-verified), the census leg standing in the detection set's text (§5G and §6G, published in the same act), and the first standing-face census run over the promoted checkpoint-034 face (standing-face-census-2026-12-23.md, published to Drive Docs & Specs and Reports & Audits, MD5-verified): 20 of 20 surfaces and 140 of 140 surface-widths reached, 7,525 elements censused, three classes filed (RP-264, RP-265, RP-266), one class recorded on RP-245, and the RP-259 to RP-262 ground re-measured on the promoted build with the measurements recorded on those rows (RP-259 and RP-260 changed in form, neither closing on its leg as written; RP-261 and RP-262 standing as filed). The row stands open on the closing leg's remaining limb alone: the battery's leg list carrying dom_geometry_gate.mjs and appearance_probe_gate.mjs or the named absence wherever the battery's verdict is cited, the repo-side wiring act that stood outside the census act's tasking. State note (2026-12-23, the gate-reorganization landing): the remaining limb stands discharged by landing. The gate and scanner reorganization landed on main at 4344c3c (the gate-reorg commit rebased onto the Step 1 governing-surface main; pushed, and standing in origin main's ancestry under its current tip): one runner (tools/gate/check.mjs), one scanner home, one registry (tools/gate/registry.mjs). The DOM family resolved to the duplication census's canonical form: dom_geometry_gate.mjs and appearance_probe_gate.mjs dropped as standalone implementations, their unique checks (badge overlap, painted-invisible, target-size floors) standing in the capture producer as the rendered/dom-extras leg, discovered and run by the runner; over the landed tree that leg fails closed on the missing snapshot until the next evidence capture, as designed. The battery's leg list therefore carries the geometry and appearance coverage in its resolved form, not the two files' names and not a named absence. The wiring limb was the row's whole remaining scope; the row stands implemented-unverified, closure the verifier's. |
| RP-264 | The BI dashboard's sub-tab bar is a horizontal scroll strip at phone widths: at 390 and 660 the bar (.gc4-subtab-bar) neither wraps nor groups, Spatial standing at x=341 with its right edge past the viewport and Media Mappings at x=402, both inside a scrolling ancestor, and the rendered capture at 390 shows the bar clipped mid-word at the card's edge ("Spati") with the last tab off the face, the face's surface-navigation strip in the horizontal scroll form the standing shell ruling bans | G | closed-verified | Filed by the standing-face census (standing-face-census-2026-12-23.md, finding F-1), this side's Playwright drive of the deployed checkpoint-034 face (fold-021, main c4d7068) in the loaded state, motor-t pack standing (pill "motor-t (612 items)"), the bar's boxes and scroll state read at seven widths (1440, 1024, 834, 768, 660, 528, 390) and the 390 capture standing in the run's papers (standing-face-census-watch/). Six entries is a set that wraps or groups, as the bookmarks strip on the same surface now does (RP-260's census re-measurement, recorded on its row). Cure, stated as the standard: the bar wraps or groups at phone width so every tab stands on the face without horizontal scrolling. Price: 0.5. Leg: decidable — loaded face, motor-t standing, 390px: .gc4-subtab-bar scrollWidth equals clientWidth, and all six tabs' bounding boxes stand inside the bar. Cross-point RP-260 (the same class on the bookmarks strip), RP-266 (the Register's strip). Closure (2026-12-23, the checkpoint-040 Step 3 blind verification, webapp-loop/checkpoint-040-step3-blind-verification-2026-12-23.md): the leg's substance stands met on the reworked face. The BI composition and its sub-tab bar are dead with the discard; the blind drive over the promoted checkpoint-040 at 390x844 finds the phone navigation standing as the destinations drawer (scrollWidth equal to clientWidth at 390, no sideways scroll in the navigation form, every destination group reachable through it). The cure standard (no horizontal-scroll surface navigation at phone width) stands met in the drawer's form. Closed-verified. |
| RP-265 | Pack standing is invisible at tablet and phone widths: the header pack pill ([data-testid=pack-status-pill], the strip item carrying the standing pack's name and count) measures 0x0 at 1024, 834, 768, 660, 528, and 390 on every surface and renders only at 1440, and no other chrome at those widths states the standing pack, the only other carrier being the Packs drawer closed in the standing state, while every surface's population is the standing pack's, so the operator at those widths works a population whose identity the face does not state | G | closed-verified | Filed by the standing-face census (standing-face-census-2026-12-23.md, finding F-2), the same drive as RP-264: the pill's box read on 20 surfaces at seven widths (zero at every width below 1440), the 390 Home and Register captures standing as the rendered evidence (no pack name or count anywhere in the header chrome). Cure, stated as the standard: the standing pack's name and count stand visible in the shell at every width. Price: 0.5. Leg: decidable — loaded face at 834 and 390, on Home and Register: the standing pack's name and item count read in the header chrome without opening the drawer. Cross-point RP-244 (the pack-load pill form), the blind challenger's pack gate (challenger-motor-t-2026-12-23.md: the records surfaces gated behind a pack the face does not offer standing). Closure (2026-12-23, the checkpoint-040 Step 3 blind verification): the leg stands met verbatim on the reworked face. The blind drive reads the standing population's name and item count in the header chrome, without opening any drawer, at 1440, 834, and 390 on Home and Register alike ("Common Shop and Kit Library" / "common (84 items)"), and again after an import at 390 ("motor-t (528 items)"). The cure the row states is the face's standing form at every width. Closed-verified. |
| RP-266 | The Register's system selector is a 71-entry horizontal scroll strip at every width: the strip (All plus 71 system tabs) stands in a scrolling container at all seven censused widths, its content running to x=7641 against the 390 viewport and its last tabs standing past the edge at 1440 (the census's Register capture shows MT-HV-A-002 cut at the card's edge), a filter selector whose only overflow form is horizontal scrolling at desktop width as at phone width, against the standing shell ruling | G | closed-verified | Filed by the standing-face census (standing-face-census-2026-12-23.md, finding F-3), the same drive as RP-264: the tabs' boxes and the strip's scroll state read at seven widths, the 1440 and 390 Register captures standing in the run's papers. The strip's scale is what makes the cure a grouped or select form rather than a wrap. Cure, stated as the standard: the system selector renders in a non-scroll form with every system reachable. Price: 0.5. Leg: decidable — loaded face, motor-t standing, at 1440 and 390: the system selector renders without horizontal scrolling (grouped, wrapped, or select form) and all 71 systems are reachable without a horizontal scroll. Cross-point RP-264 and RP-260 (the strip class), SN section (the navigation comparison rows). Closure (2026-12-23, the checkpoint-040 Step 3 blind verification): the leg stands met in its select form. The Register's system scope stands as a native Select ("All systems (84)" with one option per system), no horizontal scrolling at 1440 or at 390, the selector standing fully on the face at 390, every system reachable through the select. Measured on the common standing's 10 systems; the form is population-independent. Closed-verified. |
| RP-269 | The canonical gate fails after npm ci: re-running tools/gate/check.mjs on a tree where the documented install step has run fails the blocking scanner (6/7, 10 errors, all inside node_modules), where the same gate on the clean tree passes 37/37 runners and 88/88 checks, so the gate's verdict is a function of run order and a verifier who installs before gating reads a red gate on a clean checkpoint | G | closed-verified | Filed by the twenty-ninth pass (gemini-critic-29.md, finding 6): corroborated on this side's own cleanroom run over the promoted checkpoint-038 tree (npm ci exit 0, 132 packages; the post-install gate at exit 1, runners 36/37, checks 87/88, the single failing runner scripts/gates/scanner/blocking_gate_scanner.py at 6/7 with 10 errors in node_modules), and recorded first by the checkpoint-038 panel S1 audit as its P2-2. The defect is the scanner's scope, not the tree's content. Cure: the blocking scanner excludes node_modules and the gate's other generated-state directories from its walk, so the canonical gate's verdict is install-invariant. Price: 0.5. Leg: decidable: on a promoted tree after npm ci, node tools/gate/check.mjs --target . exits 0 with the blocking scanner at 7/7. Vehicle: the gate and scanner reorganization running on main (todo backend-gate-reorg) is the natural carrier; the row is filed against the promoted checkpoint's form and does not re-price that act's census products. Cross-point DV-013 (the roundtrip act whose clean-install environment surfaced the run-order fact). State note (2026-12-23, the RP-269 cure act, rework plan Step 6): diagnosis reproduced on this side over origin main 77eba2a in a pristine clone. Before npm ci the canonical gate reads 44/48 runners and 89/93 checks; after npm ci (exit 0; 10 symlinks in the tree, all node_modules/.bin) exactly one leg flips, blocking:release_bundle_hygiene PASS errors=0 to FAIL errors=10, the totals moving to 43/48 and 88/93; every other leg is identical in both states (blocking:autodiscovered_scanners errors=2 in both, the designed inheritance of css-aggregate and folder-density). Root cause: check_release_bundle_hygiene's REL-004 extracted-tree symlink sweep walked root.rglob("*") unpruned, the blocking family's sole unpruned walk (walk_files and the scanner_extensions walk both prune the family's SKIP_DIRS set); REL-004's subject is the release bundle, and install state is never bundle content. Cure, on lane branch gate-tail-rp269 at 137d07f: the sweep prunes SKIP_DIRS in the walk_files form, and the function stands decomposed into its own module (scripts/gates/scanner/blocking_gate_hygiene.py, re-exported from blocking_gate_checks.py) because its home file stands in the length creep band at 746 lines and may not grow (the decomposition takes that module to 506 lines); no leg's conviction is weakened, the tarball legs untouched. Proof in both directions over the cured tree: the full canonical gate before npm ci and after npm ci reads identically (43/48 runners, 88/93 checks, leg tables identical, hygiene PASS errors=0 in both states; the failing legs in both are the designed standing set, plus the worktree-form denylist .git-pointer artifact in both states alike), and directory symlinks planted at dist-hosted/ and src/ on the post-install tree convict as exactly 2 REL-004 errors naming the planted paths (removed after the run). The row's filed leg (gate exit 0, blocking 7/7, on a promoted tree after npm ci) was written against the checkpoint-038 form, where the clean tree passed entire; on current main the designed standing findings keep the whole gate red in both install states, so the cure's decidable form is install-invariance of the verdict, proven leg by leg above. The row stands implemented-unverified on this landing evidence (branch gate-tail-rp269 in the fan-out union); closure is the verifier's at the union's critic pass. Closure (2026-12-23, the union's critic pass, this act): the row's state note named closure as the verifier's at the union's critic pass, and the union landing record carries the decidable form the note settled on, install-invariance of the verdict: the full canonical gate over the union tree reads identically before and after npm ci (61 legs, zero status diffs, blocking:release_bundle_hygiene PASS with an identical summary in both states). The cure stands in the JS form on main at df3297a. Closed-verified. |
| RP-270 | The Identify surface's search act is inert: its "Search the register" act, given a fragment taken from a standing register record, produces no effect of any kind | G | closed-verified | Filed by the checkpoint-040 Step 3 blind verification (webapp-loop/checkpoint-040-step3-blind-verification-2026-12-23.md, drive task A8): the blind challenger searched five fragments drawn from records it had read on the Register ("GMTK-01", "Snap-on", "GMTK", "Tool", "5180") and in every case the face did not change at all: no resolution, no candidate list, no message, and none of the resolution's designed acts (open in Place at the location, join the open session or walk). The surface stands composed ("Identify — Name this thing from a fragment", its fragment field) with its one act unwired or ineffective. Cure: the fragment search resolves against the register and renders the singular record in the Inspector form inside the sheet, with its place and join acts standing on the resolution, per the design of record's Identify section. Price: 1. Leg: decidable — loaded face: a fragment of a standing record's name or number resolves to that record with its acts standing; a fragment matching nothing states its absence. Closure (2026-12-24, the checkpoint-041 two-state blind re-verification, webapp-loop/checkpoint-041-two-state-blind-reverification-2026-12-24.md): the drive over the deployed face searched the Step 3 drive's five fragments and every one produced its candidate list (GMTK-01 four candidate rows, Snap-on seven, GMTK seven, Tool twenty-eight, 5180 seven); the GMTK resolution stood with its acts (Open in Place, with the Place and Sessions acts standing on it), Open in Place landed on Place, and the no-match fragment ZZZZQQ answered in the face's own absence form (Candidates: 0; the fragment stands unmatched and enters the nomenclature resolution queue). The row's leg stands met in full. Closed-verified. |
| RP-271 | A count session cannot be opened: the session-open form's Scope dropdown carries only "Choose scope" under both scope kinds, so its one committing act can only ever refuse | G | closed-verified | Filed by the checkpoint-040 Step 3 blind verification (drive task A10): on the Sessions surface the Count tab reads "No session selected. Open one from the Sessions tab.", and the open form offers Scope kind (Location scope / Kit scope) and Mode (Sighted / Blind), but the Scope dropdown contains exactly one option, "Choose scope", under both kinds; "Open session" answers "Choose a scope first". Measured under the common standing (84 items, its systems standing as locations on Place's board); the coordinator's probe did not complete the re-measurement under motor-t, which stands as this row's verification leg. Cure: the scope select is served the standing population's locations and kits, and a session opens on a chosen scope with its lines standing in the advance form. Price: 1. Leg: decidable — loaded face, motor-t standing: the Scope dropdown carries the population's locations, a session opens, and its header figures stand. Cross-point RP-270 (the same unwired-act class on the Find axis). Closure (2026-12-24, the checkpoint-041 two-state blind re-verification, webapp-loop/checkpoint-041-two-state-blind-reverification-2026-12-24.md): under motor-t standing on the deployed face, the Scope dropdown carries seventeen options (Choose scope plus the population's sixteen locations) and a session opened on MT-GARAGE, its opened header standing on the face. The kit kind stands as the cure record measured it: kits stand unserved in every pack, so under Kit scope the dropdown carries Choose scope alone, the served absence, recorded on this closure, not the row's defect. The row's leg stands met. Closed-verified. |
| RP-272 | Plates stand without their images in the served form: every plate's detail states no image payload is held, so no marker exists for the two-way sync to select, and one plate's anchored count disagrees with its own detail | G | closed-verified | Filed by the checkpoint-040 Step 3 blind verification (drive task A7): the index states "4 plates in this population"; every plate detail opened (PLT-MT-F20, PLT-MT-GARAGE, PLT-MT-GMTK) states "No image payload for this plate is held in the asset cache.", no plate image renders, and no marker stands on any plate, so the design's two-way hotspot/list sync has no positional half to operate (a callout row click selects the row; nothing else changes). Count limb: the index credits PLT-MT-GARAGE with 2 anchored callouts and its detail repeats "Anchored callouts served for this plate: 2" while listing "Parts on this plate: 1" with a single callout row. Cure: the served form fetches or stands the plates' image payloads so the plate renders at reading size with its hotspots, and the anchored count a plate's index and detail state is the count its callout list carries. Price: 1. Leg: decidable — loaded face: a plate renders its image with markers standing, a marker click selects its callout row and a row click centers its marker, and index, detail, and list counts agree per plate. Closure (2026-12-24, the checkpoint-041 two-state blind re-verification, webapp-loop/checkpoint-041-two-state-blind-reverification-2026-12-24.md): eleven plates stand in the index and every plate's image renders at reading size (naturalWidth 1200 on all eleven); the counts agree on every reading the leg names, the index's anchored count, the detail's stated callout count, and the callout list's rows (PLT-MT-F144 eight on all three readings, PLT-MT-GARAGE two on all three, the list rows equal to the index count on all eleven plates, forty-five callouts in sum); markers stand on the nine plates whose served geometry carries item mappings, a marker click activates its callout row, and a row click activates its marker, probed in both directions on PLT-MT-F144. The two scene plates (PLT-MT-GARAGE, PLT-MT-YARD) carry no item markers, their assets depicting locations and zones rather than items, so the marker half stands unexercised on those two plates on the served geometry, recorded here; the row's image and count legs stand met on all eleven. Closed-verified. |
| RP-273 | The face's pack standing does not carry the mounts composition: motor-t stood through the face reads 528 items, its own records, against the 612 the server composes for the same pack | G | closed-verified | Filed by the checkpoint-040 Step 3 blind verification (drive tasks A11, A15, B3; coordinator probe P3): switching the standing population to motor-t through the Packs drawer stands the header at "motor-t (528 items)" and Home at ITEMS 528; importing the motor-t records pack in the standalone build stands the same 528. The server's composed read for the same pack (GET /api/inventory?pack_id=motor-t) totals 612: 528 own plus the 84 mounted from common under the pack's declared mounts, the composition the common-pack migration landed and the checkpoint's counts verify. The face's pack model therefore stands the records form un-composed, and every count the face states for a mounting pack understates the served population by the mounted records. Cure: the face's pack standing composes over the mounts closure as the server's does, so a mounting pack's stated count is its composed count. Price: 1. Leg: decidable — loaded face: motor-t stood through the Packs drawer reads 612 in the header chrome and on Home, matching the served composed total. Cross-point RP-265 (the header identity this count stands in). Closure (2026-12-24, the checkpoint-041 two-state blind re-verification, webapp-loop/checkpoint-041-two-state-blind-reverification-2026-12-24.md): motor-t stands at 612 composed on every face reading the leg names: the opening header (motor-t, 612 items) and Home at open, the Packs drawer's switch back to motor-t with the header and Home at 612, and the standalone build's import of the motor-t records pack, which stood the same 612 where the checkpoint-040 drive's import read 528. The row's leg stands met in full. Closed-verified. |
| RP-274 | The model inspect act opens an inline viewer page rather than the full-screen inspect route, and return from it does not restore the working surface's state | G | closed-verified | Filed by the checkpoint-040 Step 3 blind verification (drive task A13): the full record's "Inspect model" opens an inline "Asset Viewer" page; the full-screen form stands only behind its "Expand" act. On return (Close, then the Register breadcrumb) the Register's standing state was not restored: the drive's search text was gone and the table stood reset to its unfiltered total, against the design's return law (close returns to the working surface with its state field-for-field restored: filter, scroll, selection, staged work). The viewer's disclosure limb stands acquitted: for a record with no embedded model the face states the absence and names its substitute basis on its face. Cure: the inspect act opens the full-screen route of the design, and return restores the invoking surface's state field-for-field. Price: 1. Leg: decidable — loaded face: Inspect model opens full-screen without an intermediate act; after return, the Register's search text, selection, and scroll stand as they were left. Closure (2026-12-24, the checkpoint-041 two-state blind re-verification, webapp-loop/checkpoint-041-two-state-blind-reverification-2026-12-24.md): Inspect model opens the full-screen route directly, with no intermediate act (the Expand standing on the deployed face is the viewer's own control inside the route, probed in place); Escape returns to the Register with the search text (GMTK), the selection, and the scroll position (16 before, 16 after) standing as they were left. The row's leg stands met in full. Closed-verified. |
| RP-275 | No destructive or discard act stands on any surface: a record created on the face cannot be removed, and the corpus's armed-state form has no act to arm | G | closed-verified | Filed by the checkpoint-040 Step 3 blind verification (drive task A14 and its census): the challenger scanned all 15 destinations, their tabs, and their forms for any control matching delete, discard, remove, or destroy in text, aria-label, or title and found none, on any face, in either state. Its own probe task, created on the MMP board under instruction ("ZZ challenger probe", MMP-PMC-001), offers only a status dropdown and stands irremovable as this row's standing specimen. The design of record's controls table presumes destructive acts (delete, discard, close-with-loss) carrying the armed state; the build carries none, so the armed-state claim stands unexercised and ordinary operator error (a mistaken task, a wrong draft) has no cure on the face. Cure: the surfaces whose records are operator-created carry their destructive acts in the corpus's form (the verb repeated on the armed face, the arm lapsing), priced per surface at the register rounds' triage. Price: 1. Leg: decidable — loaded face: an operator-created record (an MMP task) can be discarded through a labeled act whose armed face repeats the verb, and the record then stands nowhere. Closure (2026-12-24, the checkpoint-041 two-state blind re-verification, webapp-loop/checkpoint-041-two-state-blind-reverification-2026-12-24.md): an MMP task the drive created (ZZ reverify discard probe) carries its Discard act; the first click arms it, the armed face repeating the verb (Discard task?), the second click discards, and the task stands nowhere, including after a reload. The armed-state form the corpus presumes now has its act. The row's leg stands met in full. Closed-verified. |
| RP-276 | The page overflows horizontally at phone width on the standing surfaces: at 390 the document measures 434 to 448 against a 390 viewport | G | closed-verified | Filed by the checkpoint-040 Step 3 blind verification (drive tasks A2, A3, B4): document scrollWidth reads 434 on Home and 448 on Register at innerWidth 390 in the served state, and 435 on Register in the standalone state after import; the destinations drawer itself measures clean (scrollWidth equal to clientWidth), and on Register the overflow is driven by the table. The tablet band measures clean (768 of 768 on Place). Cure: the phone form of each standing surface fits its viewport, the table's responsive form carrying label and total within the width. Price: 0.5. Leg: decidable — loaded face at 390x844 on Home and Register: document scrollWidth equals innerWidth with the surfaces' content standing. Cross-point RP-264 (the navigation-strip class, closed on the drawer's form; this row is the page-level remainder). Closure (2026-12-24, the checkpoint-041 two-state blind re-verification, webapp-loop/checkpoint-041-two-state-blind-reverification-2026-12-24.md): at 390 by 844 the document reads scrollWidth 390 against innerWidth 390 on Home and on Register in the hosted state, and on Register in the standalone state after import, where the checkpoint-040 drive read 435. The row's leg stands met in full. Closed-verified. |
| RP-277 | The no-pack state is unreachable in the shipped builds: the standalone build opens with a population already standing, and no unload act stands anywhere | G | closed-verified | Filed by the checkpoint-040 Step 3 blind verification (State B): in a fresh browser profile the standalone build opens on the common population standing (header naming it, Home carrying its counts), so the briefed without-pack condition never occurs; the Packs drawer offers Switch, Import, and Export acts and no unload, and the served build likewise mounts a population at open. The design's no-pack forms (the surface naming itself and its state, the import act standing alone, no pack-derived value anywhere) therefore stand unexercised in both states of the two-state grading, recorded as unexercised in the verification record, not passed. Cure: a population can be unloaded (or a fresh profile opens unloaded in the standalone target), and the no-pack forms stand as the design states them. Price: 1. Leg: decidable — fresh profile, standalone build: the first face stands in the no-pack form, and the Packs surface's import acts stand alone with no dead controls. Closure (2026-12-24, the checkpoint-041 two-state blind re-verification, webapp-loop/checkpoint-041-two-state-blind-reverification-2026-12-24.md): the no-pack state stands reachable in both builds. The hosted face's Unload pack act, armed in the corpus form, leaves No pack mounted standing across a reload, the no-pack Home naming its state with no pack-derived value standing, and the Packs surface's import acts standing (the pack-dependent acts standing disabled, their honest absence, recorded on this closure). The standalone build in a fresh profile opens on No pack mounted as its first face, the import acts standing in Packs. The briefed condition the checkpoint-040 verification recorded as unexercised stands exercised in both forms. Closed-verified. |
| RP-278 | Internal machinery and interface-explaining prose stand on operator faces, against the design's rule that machinery stands on no face | G | closed-verified | Filed by the checkpoint-040 Step 3 blind verification (the drive's first census, both states): Custody's top line reads "HTTP API (/api/state): common, 0 loaners, 0 snapshots"; the Audit packet carries a "Pack Integrity and SHA-256 Lineage" block with the active pack's full SHA-256; the Packs drawer's storage block narrates its probing ("composite: OPFS (database file in the origin private file system) selected at open; first member probed serves") and, in the standalone state, prints a raw platform error ("opfs declined: SecurityError: It was determined that certain files are unsafe for access within a Web application...") where storage state is reported; the Plates detail carries an explainer sentence in place of the missing behavior ("Callout rows carry no anchor geometry, so selection syncs between the callout and its part, and no positional highlight is simulated."); the MMP board stands a keyboard-hint line on its face ("J K nav, H L col, 1 - 5 move, Enter zoom"), where the design carries key systems in the palette's help scope, never as instruction lines on a face. The lazy-fixture limb of the same census stands clean: no face in either state calls its data synthetic, fictional, fake, or a prototype. Cure: machinery and narration come off the faces; storage and integrity stand as state lines in the kit's forms, and a behavior a surface cannot perform stands as its honest absence, not as a paragraph. Price: 0.5. Leg: decidable — loaded face: none of the censused strings stands on its surface, and the storage and packet surfaces state their facts as state lines. Cross-point RP-272 (the Plates behavior the explainer sentence replaces). Closure (2026-12-24, the checkpoint-041 two-state blind re-verification, webapp-loop/checkpoint-041-two-state-blind-reverification-2026-12-24.md): none of the censused strings stands on its surface in either state: Custody carries no storage-backend machinery line, the Audit packet no SHA-256 lineage heading and no full SHA-256, the Packs drawer no composite probing narration, the Plates detail no explainer sentence, the MMP board no keyboard-hint line; and the standalone storage fact stands as a state line (Storage: Healthy (synced)), no raw platform error anywhere. The lazy-fixture limb of the same census stands clean in both states. Closed-verified. |
| RP-279 | The structures population cannot be stood through the face: the Packs drawer's switch list carries three populations and generic-structures is not among them | G | closed-verified | Filed by the checkpoint-040 Step 3 blind verification (drive task A15): the switch list offers Common Shop and Kit Library, EAF Tracker, and Motor Transport / HMMWV Fleet Showcase only. The structures population stands served (its record in /api/packs, inventory_count 0, an asset population) with no face act that stands it, so OI-4's reduced third-population proof, carried by this drive on the design's recommendation, fails in its drive form: no headline counts or surface reads under that population could be taken. Cure: the population stands reachable through the packs surface in the form its served record supports, or the model record states it as a non-standing library and the proof's form is restated against the populations that stand. Price: 0.5. Leg: decidable — loaded face: the structures population stands through a face act with its surfaces rendering its served state, or the governing record restates its standing. The full loop-by-loop third-population proof stands as the named follow-on either way. Closure (2026-12-24, the checkpoint-041 two-state blind re-verification, webapp-loop/checkpoint-041-two-state-blind-reverification-2026-12-24.md): generic-structures stands in the Packs switch list, and stood through it the header reads generic-structures (0 items) with its surfaces rendering its served empty-records state and no page errors. The reduced third-population proof's drive form, failed at checkpoint-040, stands passed in this form; the full loop-by-loop proof remains the named follow-on, as the row states. Closed-verified. |
| RP-280 | The face's opening population is not the served default: the client mounts common at open while the server declares motor-t as its default pack | G | closed-verified | Filed by the checkpoint-040 Step 3 blind verification (coordinator probe P1, on the drive's State A observation): the served face opens reading "No pack mounted" with ITEMS 0, then mounts the common population within seconds and stands on it (the Packs drawer marks common Active); GET /api/packs for the same build declares default_pack_id motor-t. The opening selection is a served fact the two ends state differently, and an operator opening the tracker meets a different population than the service declares as its default. Cure: the client's opening selection reads the served default, or the served default is restated to the population the client opens on, one form standing on both ends. Price: 0.5. Leg: decidable — served face at open: the standing population is the one /api/packs declares as default. Closure (2026-12-24, the checkpoint-041 two-state blind re-verification, webapp-loop/checkpoint-041-two-state-blind-reverification-2026-12-24.md): the deployed face opens on motor-t, the population the same build's /api/packs declares as default_pack_id, read from the service in the same act. One form stands on both ends. Closed-verified. |
| RP-281 | The full record's segmentation diverges from the design of record's Inspector segments, and stands as a separate page beside the panel form | G | closed-verified | Filed by the checkpoint-040 Step 3 blind verification (drive task A4): the side panel at desktop and the drawer at tablet stand in the design's forms, but the panel's "Open full record" leads to a separate page whose tabs read Record, Condition, Media (0), against the design's Inspector segmentation for the singular record (Record, Containment, Lifecycle, History) in the one detail form. The divergence is filed as measured; whether Condition and Media are the design's segments under served names or a second detail paradigm is the register rounds' reading against the ports' served segment record. Cure: the singular record's detail stands in the one Inspector form with its segments as the design names them, or the design record is amended on served evidence. Price: 0.5. Leg: decidable — loaded face: the record's detail, in its standing form, carries the four named segments or the amended design record that renames them. Closure (2026-12-24, the checkpoint-041 two-state blind re-verification, webapp-loop/checkpoint-041-two-state-blind-reverification-2026-12-24.md): the singular record's detail stands in the one Inspector form carrying Record, Containment, Lifecycle, and History, and no separate full-record page or act stands anywhere on the face. The row's leg stands met in full. Closed-verified. |
| RP-282 | The Motor T pack stands in no deployed face: every records surface is gated behind importing a records pack file, and the face offers no pack to import | G | closed-verified | Filed by the register act taking up the blind Motor T challenger verdict (2026-12-23), under amendment F-3 of the adopted Motor T full-detail plan: the plan's challenge (MOTOR-T-FULL-DETAIL-PLAN-CHALLENGE-2026-12-23.md, finding F-3) searched this register for a row carrying the challenger verdict's first pack-level finding and found none (CP-07, the nearest row, is the first-run honesty row, claimed by the overhaul's OH-02, and does not carry this ground), and the adoption (owner ruling, 2026-12-23 22:48 EST) named this filing a condition of MTD-05's staffing. Evidence: the challenger verdict (docs/research/CHALLENGER-MOTOR-T-2026-12-23.md, pack-level finding 1), a blind drive over the deployed checkpoint-037 face: every records surface (Register, Identify, Plates, Triage, Place, Sessions, and the content of Custody, MMP, and Work Pkgs) gated behind importing a records pack file, and the face offering no pack — no standing pack list, no server load, no demo load, nothing behind either Import button but a file picker; of fourteen maintainer tasks, zero completed and one partial, eleven ending at this gate. The ground is what the face offers a visitor, not a drive's brief: no pack stands on the face to be loaded. It stands on the deployed face as measured, and stands until a successor deployment carries the pack. Cure: the Motor T full-detail plan's MTD-05, under the plan's §2 fifth clause — the pack served from the deployment's own store, the records surfaces loaded on a cold open with no file supplied, the search corpus covering the loaded population, and work written on the face reading back on a cold reopening. Price: carried in MTD-05 at 3; the row carries no price of its own. Claim: claimed whole by the Motor T full-detail plan at MTD-05, recorded in this act's maintenance entry; the plan's claim ledger restates on this filing, as that entry accounts. Leg: decidable — deployed face, cold open, no file supplied: the records surfaces stand loaded on the Motor T pack, an NSN or part number entered cold returns its row, and the write-and-cold-reopen test stands passed twice; MTD-05's closing census is this leg, read whole at MTD-08's closure census. Cross-point CP-07 (the first-run form this row is not), RP-265 (its closure note cross-points this same pack gate), RP-277 (the no-pack state's standing in the shipped builds, a distinct ground). Closing census, part one (2026-12-24, MTD-05's closing census over the checkpoint-041 deployment, dpl_Fuggk1ZEnwbsR7B3SSvAipCU1cPh, version 3.30.0-cp041-rc1; record webapp-loop/motor-t-mtd05-closing-census-part1-2026-12-24.md): the cold-open ground stands discharged entire on the deployment's own responses, read with no file supplied — /api/packs answering default_pack_id motor-t with the pack's showcase title, register_ver mt-reg-2026.12.24-mtd02, and inventory_count 612; the origin's pack registry serving records-pack-motor-t.zip from the deployment's own store with starter records embedded; /api/health ok on postgres-pooled; /api/inventory answering the composed 612; the labeled part's NSN (4330-01-398-8484) returning its row cold (HMMWV 6.5L Oil Filter (PH5 eq), part 05715388, MT-BAY-07, on hand 36) and the stamped number A910162 returning its replacement (HMMWV Primary Fuel Filter, NSN 4330-01-190-3579, on hand 28); PLT-MT-F144's payload standing at its same-origin path. The row stands open on part two alone: the write-and-cold-reopen test in served form, passed twice, on the first deployed face carrying MTD-05's landing (main b65d21d, which checkpoint-041 predates), under the write policy then standing — read on this deployment's own health response as demo_read_only true, state writes refused without the deployment's write token, which stands as part two's named residue for a ruling, not a silent pass. Closing census, part two (2026-12-24, MTD-05's closing census in full over the checkpoint-043 deployment, the first deployed face carrying MTD-05's landing and the token-gated writes client leg; record webapp-loop/motor-t-mtd05-closing-census-part2-2026-12-24.md): the owner's ruling (2026-12-24 08:08 EST) enabled token-gated writes on production; the write token stands generated in the act and set on the project's production environment as DEMO_WRITE_TOKEN, named here by its existence and home alone, its value held only in that environment and in the driving process; the read-only standing stands unlifted (DEMO_READ_ONLY as it stood), and the deployment's own responses read it so: /api/health demo_read_only true with a tokenless state write refused 403 DEMO_READ_ONLY. Job 10 in served form, passed twice over production (checkpoint-043, deployment dpl_EjQZyUN8vKgA4Wox5kVRa2zFJdBi, version 3.32.0-cp043-rc1): run one, the token entered on the settings surface of the writing profile, a card written on the board, the API read-back confirming it stands served, the writing profile closed entire, a fresh profile cold-opening and reading it back; run two, the second card likewise, a third fresh profile reading both. The test cards were then discarded through the face's own Discard act, and the production board's resulting served state carries the six standing tasks and neither test card. With part one's cold-open ground discharged entire, this row's closing leg stands met in full. Closed-verified. |
| RP-283 | The deployed API function cannot resolve its server imports: the wrapper imports the server's TypeScript sources in extensionless form, and both builders emit the import unresolved | G | closed-verified | Filed by the deployment-function cure act (2026-12-24), on the ground the checkpoint-040 closing act's deployment failure and the successor act's re-fire stand on. Evidence, two firings in both builder forms (checkpoint-040 closing act, webapp-loop/checkpoint-040-closing-act-2026-12-23.md, Act 3; the successor act's outcome on todo rework-step8-deployment-successor): the local prebuilt builder's firing (dpl_4XwwcGtRRqYMAodc4gTUP1PqxkcJ) and the remote builder's re-fire each produced a function whose runtime log names ERR_MODULE_NOT_FOUND, "Cannot find module '/var/task/server/src/pgStore' imported from /var/task/api/index.js"; /api/health answered 500 FUNCTION_INVOCATION_FAILED while the static face served the checkpoint build; rollback to the checkpoint-037 deployment executed, and production stands on the checkpoint-037 face throughout. Root: the wrapper (api/index.ts) imports the server's TypeScript sources across directories in extensionless form ("../server/src/pgStore", "../server/src/router", "../server/src/store"), which the platform's function runtime does not resolve, and the tree's vercel.json buildCommand carried only build:hosted, the build:server step dropped. The working form's evidence: the deployed checkpoint-037 face's staging wrapper imports the compiled server build with explicit .js extensions ("../server/dist/server/src/pgStore.js" and siblings, under a // @ts-nocheck line for the compiled build's lack of .d.ts) and its vercel.json buildCommand runs "npm run build:server && npm run build:hosted"; that face's /api/health answers today. Cure (this act, lane branch api-function-bundle-cure-2026-12-24 at d35270e): the wrapper's three imports restated to the compiled build in the working face's form, vercel.json's buildCommand restored to the two-step form, and the tracked server/dist regenerated by build:server (only server/dist/api/index.js moves; every other compiled file byte-identical to its standing form). The backend's structure does not move: server/ keeps its homes and the boundary gate's verdicts stand. Proof, local and complete before any firing: the deploy build (cached Vercel CLI, vc build over the cured tree, the builder itself running the restored buildCommand) emits the function with the compiled server files traced at the named paths under server/dist/server/src/, and the emitted entry, imported in a Node process standing in the function's emitted layout and invoked with real http request/response objects, answers GET /api/health 200 in the file-store configuration (store_backend json-file-store) and GET /api/inventory?pack_id=motor-t 200 at total_rows 612 composed, with /api/packs listing common beside the standing packs; the reorganized gate over a clean clone of the lane branch reads preflight 68/68, runners 58/61, checks 74/77, its failing set identical to the union tree's landing gate (the folder-density pair, dom-extras fail-closed pre-capture, the autodiscovered inheritance). No third firing stands until this cure lands and a successor checkpoint carries it. Price: 0.5. Claim: claimed by this cure act; the row enters implemented-unverified on the cure's landing. Leg: decidable — the successor checkpoint carrying this cure deploys, and its read-back answers /api/health ok with store_backend postgres-pooled, /api/packs listing common beside eaf, generic-structures, motor-t, and motor-t inventory at 612; the row closes on that read-back. Cross-point RP-282 (the pack standing in no deployed face, whose deployment ground this row's defect blocks). Closure (2026-12-24, the checkpoint-041 deployment act): the successor checkpoint carrying this cure stands cut as checkpoint-041 (branch checkpoint-041-2026-12-24 at effb9ef; release UNIFIED-KIT-CP041-2026-12-24, published as release index seq 52), its descent claims including this cure at d35270e verified at promotion and read independently against git ancestry. The deployment fired from the published checkpoint tree in the remote-builder form (deployment dpl_Fuggk1ZEnwbsR7B3SSvAipCU1cPh, Ready, promoted to production in the same act), and the read-back answers every leg of this row's closing form: /api/health status ok with store_backend postgres-pooled and version 3.30.0-cp041-rc1; /api/packs listing common beside eaf, generic-structures, motor-t with default motor-t; /api/inventory?pack_id=motor-t at total_rows 612; the static root byte-identical to the checkpoint's hosted artifact. The row's leg stands met in full. Closed-verified. |
| RP-284 | Performed acts stand nowhere on their listing surfaces: a lifecycle act records on a register record and a custody transfer performs under its directing authority, and neither act's record stands on the surface that lists it | G | closed-verified | Filed by the Union 1 two-state critic (2026-12-24; record webapp-loop/union1-two-state-critic-2026-12-24.md), on legs the critic itself exercised over the locally served union build (dev 8277006, the tree checkpoint-044 promotes). Evidence: on the Register record TOOL-GMTK-01, a Turn In lifecycle act performed through the Inspector's Lifecycle segment answered "Act recorded.", its validation binding in the same drive ("Act failed: Workflow validation failed: note is required." with the note empty), yet the segment's performed list read "No lifecycle acts stand performed on this record" immediately after and again on a fresh mount in the same profile, and the record's History showed no movement. On the Custody view, a Transfer performed with From, To, and Note set was refused without its authority in the domain contract's own words ("Workflow validation failed: directingAuthority is required for custody kind transfer.") and accepted with the authority set, yet no record of it stands anywhere on the Custody view, immediately or on a fresh mount. Mechanism, source-grade: the act layer's writes and lists ride src/core/waveA/waveAStateAdapter.ts partitions keyed by packSha256 (putLifecycleAct against listLifecycleActs); the write and the read disagree, or the transfer record type carries no listing surface. The forms, the validation, and the authority semantics stand; the performed record's standing is the gap. Cross-points: the OH-03 act-layer rows standing implemented-unverified on the OH-03 carriage (the CB-SF set and its cross-referenced rows), whose performed-list and record-standing limbs this evidence convicts and whose closure waits on this row's cure. Cure: reconcile the act layer's write and read to one partition and keying, so a performed act stands on its listing surface. Price: 1. Leg: decidable — the critic's two acts re-driven on the cured face: a lifecycle act performed on a record stands in its performed list and its History, and a custody transfer stands on the Custody view, each read again on a fresh mount. Execution (2026-12-24, the RP-284 cure act, landed on dev at 0fe8760; lane branch rp284-act-listing-cure at d13b083, cherry-picked onto the standing dev tip for the landing): the mechanism as verified reads otherwise than the filed source-grade form in one respect. Write and read did not disagree with each other; they agreed on a partition the server cannot serve: the act layer partitioned wave-a state by the records pack's lineage SHA (the records manifest's pack_id), the hosted adapter sent that SHA as its mos identity, and the server registry resolves only registry pack ids and mos ids (resolvePackId throws UnknownPackError), so every hosted wave-a load and save read 404; loads mapped the 404 to empty state, and saves were refused unseen because waveAStateAdapter.saveState discarded the StorageSaveResult. Stacked behind it, a second defect proven at the wire under a resolvable key: saveState fabricated the envelope's baseHash from the new state, so the adapter's If-Match (the loaded etag) and the body's base_hash disagreed by construction and the save read 409 PRECONDITION_MISMATCH; the same save with the loaded hash carried forward read 200. The offline adapter performs no OCC and keys IndexedDB by the SHA directly, which is why every suite stood green and only the hosted drive convicted the class. Cure, at the root: the lineage SHA rides the snapshot key (wave-a:<sha>) in both targets, so acts stay partitioned per records-pack generation; loadEnvelope returns the loaded baseHash and all seven write paths (triage, custody, turnover, lifecycle, queue resolutions, movements) carry it forward unchanged as the OCC precondition; the composition-root bundle factory gives a wave-a bundle the mounted pack's registry id as its mos identity when the requested SHA is the loaded records pack's own, read from the loaded manifest's population key. Validation and authority behavior unchanged. One stated consequence: the offline wave-a namespace string changes form, so wave-a snapshots a browser persisted under the old namespace are orphaned, not migrated. Drive evidence (instruments and results in the lane's drive home, rp284-drive): before the cure, on the uncured tree, all three convicted surfaces reproduced (the Turn In act answered recorded with its performed list reading none, the custody transfer standing nowhere, the triage assignment performed with no movement in History); after the cure all eight readings pass: the act stands in its performed list, the movement stands in History, the transfer stands on the Custody view's All Events listing, each immediate and on a fresh mount, with no page errors. The Custody table's default filter is unreturned checkouts, so transfers list under its All Events form; the default-filter form itself stands under RP-155/RP-157, not this row. Verification on the landed tree: typecheck clean, test:workstate ALL PASS, test:db ALL PASS, test:unit 141 pass / 0 fail. Closing leg restated: the union critic's re-drive of the two convicted acts on the promoted tree; closure is the verifier's on that account. State note (2026-12-24, the Union 2 two-state critic over the checkpoint-045 candidate at 7f24aaf): the closing leg's re-drive stands executed and reads mixed. The performed-list and custody limbs close on this tree: validation binds verbatim on both acts (the empty note refused in the contract's words; the transfer without authority refused for its directingAuthority), the Turn-In with its note stands performed and reads in a fresh profile ("Turn-In Dec 25, 2026, 3:47 AM: Union 2 critic re-drive (anonymous-session)"), and the custody transfer (CL9-BAT-6TL, Holder A to Holder B, authority "Union 2 Critic Authority") stands on both mounts, absent under the default Unreturned only filter and present in the All Events form. The History limb stands convicted: the same record's History segment reads "No adjustments, shortfalls, or movements stand on this record." in a fresh profile while the Turn-In act stands performed on it, and the leg expressly names History. No page errors during the re-drive. The row stands implemented-unverified; its closing leg stands restated as the cure of the History limb (a performed act standing in its record's History as it stands in its performed list) plus the critic's re-drive of that reading. The OH-03 act-layer rows riding this account move on their performed-list limbs in this same act, recorded on their rows. State note (2026-12-25, the F-A4 History-limb cure landing): the History limb stands cured on this landing's evidence. The cure (transport fa4-history-limb-2026-12-24 at 9ad8067, 4 files) landed on dev at 8998286: the Register's History segment now composes all five performed-act families — a per-item custody serving port (useItemCustodyEvents) stands beside useItemMovements, lifecycle acts and custody events render in the History segment in their standing line forms, and the empty sentence's condition spans all five families, so it stands only on a record with no acts. Landing verification: typecheck clean and test:unit 204/204 on the landed tree; the cure's drive form re-run over the landed tree in the local full-stack form (writes enabled, motor-t mounted) — a custody transfer (CL9-AIR-FLT, Holder A to Holder B, directing authority given) and a Turn-In performed through the face's own paths, and the record's History reads both acts standing beside its standing shortfall ("Custody transfer Dec 25, 2026, 8:57 AM: Holder A to Holder B" in the segment's line form) in the same profile and again in a fresh profile; the performed list and the Custody All Events form stand as before; the empty sentence stands verbatim on an act-free record; zero page errors on the driven faces. The row stands implemented-unverified; its closing leg stands restated as the successor union critic's re-drive of this row's account over the promoted tree, reading the History segment as well as the performed list and the custody forms. State note (2026-12-25, the Union 2 successor two-state critic over the re-closed checkpoint-045 candidate at 971ecbe): the re-drive reads on this tree also: validation binds verbatim on both acts, the Turn-In with a note answers "Act recorded." and stands performed, and the custody transfer (CL9-BAT-6TL, Holder A to Holder B, under the critic's authority) stands accepted and listed, so the performed-list and custody limbs close on this tree also. The History limb stands convicted on this tree also (F-A4): the same record's History segment reads "No adjustments, shortfalls, or movements stand on this record." immediately after the performed Turn-In and again on a fresh mount. The History cure stands landed on dev at 8998286 and rides checkpoint-046; this candidate carries neither it nor any later dev cure. The row stands implemented-unverified; its closing leg stands as restated, the successor critic's re-drive over the promoted tree carrying the cure, reading the History segment as well as the performed list and the custody forms. Closure (2026-12-25, the Union 3 two-state critic over the checkpoint-046 candidate at b9e9bbd): the row closes whole on this account. The performed list stands (a Turn-In with a note answers "Act recorded." and stands in the Lifecycle segment with its note; validation binds verbatim on both act families, the empty-note Turn-In refused with the note-required reading and the custody transfer without its authority refused with the directingAuthority reading). The custody limb stands (the transfer CL9-BAT-6TL stands accepted and listed on the Custody face immediately in the acting profile). The History limb stands (performed on the same record as the Turn-In, the record's History segment reads both acts standing, in the same profile and in a fresh profile, and the empty sentence stands only on an act-free record). One limit recorded in the Union 2 passes' own form: the Custody face's two tabs in a fresh profile carry the item but not the receiving holder's name; the transfer's fresh-profile persistence stands proven on the record's History, and the limb closes on that pair. Closed-verified. |
| RP-285 | The Motor T records DB's asset registrations stand at their pre-intake bytes for 48 assets: the wave intake replaced the bay, yard, hmmwv, mtvr-jltv, and trailers iter-1 meshes and their ortho, front, side, and top SVGs in place, and the records DB's sha256, storage_key, and byte_size for those rows were never restated | F | closed-verified | Filed by the zip-key-gap characterization act (2026-12-24; record webapp-loop/motort-zip-key-gap-2026-12-24.md), which closed the MTD-03 tranche 4 landing's named exception (59 records-DB storage keys absent from the rebuilt asset-pack zip) as not a zip defect: the contract's §6.6 relation holds whole (all 51 files[] asset entries stand in the zip under their content-addressed keys, and the remaining 11 keys are plate text layers, a records-side class the zip never carried by design, their bytes hash-matching the DB 11 of 11), and convicted this residue on the records side. Evidence: 48 rows (16 model_3d and 32 drawing) whose sha256, storage_key, and byte_size all name the pre-intake bytes, byte_size disagreeing with the standing loose file on 48 of 48, while the rebuilt zip carries the current bytes of every one of those source paths under its new key (read per row, 48 of 48). The intake act's own record states records did not change in that act; the assets they describe did, so the DB's binding of them went stale in the same act: a restatement miss against the pack-asset contract §8's same-act duty (new bytes, hash restated in every binding manifest, same act), class R-2 in the module-ownership census. Cure: restate the 48 rows' sha256, storage_key, and byte_size to the current carried values and regenerate tracker.db and the records zip with db_sha256, db_bytes, and pack_id restated. Execution (2026-12-24, the motor-t records restatement act, landed on dev at df77a01; act record webapp-loop/motort-records-restate-48-2026-12-24.md): the census over the standing tree read exactly the characterization's 48 rows and no others; each row's new values were re-derived from the standing loose file and re-verified twice, at census and again immediately before the write, the derived key standing in the asset zip with the zip's carried record agreeing on all three values, 48 of 48; the records pack was rebuilt in the standing form (new pack_id e2a685300c536d48, parent 5a73cea29f0f54fb, the tranche-4 records pack; db_sha256 the new pack_id; db_bytes 6,950,912; counts unchanged: items 528, locations 16, plates 906, assets 968), and no file outside the zip binds the records zip's bytes or the old pack_id. Verification on the landed tree, read by the landing act: the characterization's reconciliation reads R − Zm at exactly the 11 text_layer keys, the named non-defect set; zero asset rows remain stale against their standing files; the records zip stands internally consistent; test:db ALL PASS; composed populations unchanged. Closing leg: the union critic's reconciliation re-read over the promoted tree (R − Zm at the 11 text layers only, zero stale rows); closure is the verifier's on that account. Closure (2026-12-24, the Union 2 two-state critic over the checkpoint-045 candidate at 7f24aaf): the closing leg stands satisfied on the critic's reconciliation re-read over the candidate tree: the records pack_id e2a685300c536d48, parent 5a73cea29f0f54fb, matches this row's face; Credit (2026-12-25, the Union 3 two-state critic over the checkpoint-046 candidate at b9e9bbd): the closing leg's reconciliation re-read reads satisfied on this tree also: |R| 968, |Zm| 992; R − Zm reads exactly the 11 text_layer keys; Zm − R reads 35, explained whole (the 21 rendition OBJs and 4 plate SVGs of the Union 2 account, plus the OH-04 ingest's 10 carried payloads: 6 page PNGs, 3 JSON, 1 PDF); rows bound in the zip with disagreeing sha256 or byte_size zero. The row stands closed-verified. |R| 968, |Zm| 982; R − Zm reads exactly the 11 text_layer keys; stale rows zero across all 51 carried-class rows, the 12 Humvee rows whose source paths moved to the common pack verified hash-bound (their keys standing in the asset zip, sha256 and byte_size agreeing 12 of 12); Zm − R reads 25, explained not convicted (21 LOD1/2/3 rendition OBJs of bay and yard assets and 4 plate SVGs, payloads bound by other surfaces). Closed-verified. |
| RP-286 | The Common records DB's asset registrations stand at their pre-intake bytes for all 96 assets: the pack intake replaced the 48 tool families' OBJ meshes and SVG drawings in place, and the records DB's sha256, storage_key, byte_size, and id for those rows were never restated | F | closed-verified | Filed by the common records rekey act (2026-12-24; record webapp-loop/common-records-rekey-2026-12-24.md), executing the records-line act the common intake left standing in its section 10 items: the records DB's asset rows, and so the records zip, still keyed the tool payloads by their pre-intake hashes in the DB's own carriage, the DB rebuild being the records line's act, not an asset act's. Evidence: all 96 rows (48 model_3d and 48 drawing, the 48 tool families' obj and svg payloads whole) stale in one class, every row's sha256, byte_size, and storage_key naming the pre-intake predecessor payload (359 to 472 bytes against the standing 3,736 to 54,600), zero of the 96 row keys standing in the asset zip while 96 of 96 current keys, derived from the pack manifest's files[] and verified against the standing loose files, stand in it; the join is exactly 1:1, every row's source standing in files[] and every files[] payload carrying its row, and no lawful non-carried class stands in this pack, both DB kinds being carried classes. The registrations date from the pack's founding migration (2026-12-23) and were never restated; the intake's 48 byte-identical files were identical between the staged wave zips and the standing tree, both already post-dating the DB's registrations, so the drawing rows are stale on the same measured ground as the model rows: a restatement miss against the pack-asset contract §8's same-act duty (new bytes, hash restated in every binding manifest, same act), class R-2 in the module-ownership census. Cure: restate the 96 rows' sha256, storage_key, byte_size, and id to the current carried values (the id restated with the hashes because common's asset ids are hash-derived identically in both records forms, so a row restated in its hashes but not its id would misname itself against the carried record for its own payload) and regenerate the records zip with db_sha256, db_bytes, and pack_id restated. Execution (2026-12-24, the common records rekey act, landed on dev at f1a0e8c; act record webapp-loop/common-records-rekey-2026-12-24.md): every row's new values were re-derived from the standing loose file and re-verified twice, at census and again immediately before the write, the derived key standing in the asset zip with the zip's carried record agreeing on id, sha256, storage_key, and byte_size, 96 of 96; the records pack was rebuilt in the standing form (exactly tracker.db and records-manifest.json; new pack_id 2eadc2e91af45238, parent 6475793f64bdaeda, the founding migration's records pack; db_sha256 the new pack_id; db_bytes 159,744; counts unchanged: items 84, locations 11, plates 4, assets 96), and no file in the tree binds the records zip's bytes or the old pack_id. Verification, read by the act and by the landing act on the landed tree: the census's reconciliation over the rebuilt pack reads the stale set at zero, R − Zm empty and Zm − R empty, the two sets equal at 96 each, every row agreeing with the carried record on id, storage_key, and byte_size; the records zip stands internally consistent; test:db ALL PASS; populations and all non-restated content unchanged. Named, not absorbed: media_mappings carries three asset ids (four rows) matching neither the pre-cure row ids nor the current carried ids, dangling references standing as re-homed; they bind no stale key and stand for the records line's own reading. Closing leg: the union critic's reconciliation re-read over the promoted tree (stale set zero, R − Zm and Zm − R both empty); closure is the verifier's on that account. Closure (2026-12-24, the Union 2 two-state critic over the checkpoint-045 candidate at 7f24aaf): the closing leg stands satisfied on the critic's reconciliation re-read over the candidate tree: pack_id 2eadc2e91af45238, parent 6475793f64bdaeda; R − Zm empty and Zm − R empty; stale rows zero of 96, the id-derivation and carried-id agreement read with the hashes. Closed-verified. Movement (2026-12-25, the Union 2 successor two-state critic over the re-closed checkpoint-045 candidate at 971ecbe): the closing leg's re-read FAILS on this tree, and the row returns closed-verified to implemented-unverified. The first pass read common clean on the prior cut at 7f24aaf (R − Zm empty, Zm − R empty, stale 0 of 96), and the closure above stands on that account; the divergence on the re-closed candidate is the fix round's own product (finding F-B1, carried whole on this face; no separate row is filed for it): the content family's collapse cures changed the payloads of MT-TOOL-07-TW50-v3 and MT-TOOL-08-TW50-v4, and files[], the disk files, and the rebuilt asset zip (pack_id d1268807…) carry the cured payloads under their new hash-derived ids (AST-MT-0F0CBDCDE9D5, 36,463 bytes; AST-MT-33C404FCE48E, 41,606 bytes), while the records DB still keys both rows to the pre-cure payloads (AST-MT-1618AAB2DA23, sha256 1618aab2da23…, 34,735 bytes, storage key 16/1618aab2…obj; AST-MT-382F5F67F59B, sha256 382f5f67f59b…, 39,878 bytes, storage key 38/382f5f67…obj): those two keys are exactly the R − Zm pair, and the rows' carried ids match nothing the zip carries, stale 2 of 96, class R-2 (manifest/records restatement miss): the zip was rebuilt in the fix round and the records restatement did not ride with it. Motor-t's re-read on the same tree stands satisfied whole (RP-285). The cure form is the records line's own: restate the two TW50 rows (AST-MT-1618AAB2DA23, AST-MT-382F5F67F59B) to the carried payloads (AST-MT-0F0CBDCDE9D5, AST-MT-33C404FCE48E) in the rekey form and rebuild the records zip; the cure stands recorded as in flight inside the fix-round-to-dev act (the re-union landing the fix round's delta on dev, its records composition re-derived against dev's standing zips). Closing leg restated: the union critic's reconciliation re-read over a tree carrying that restatement (stale set zero, R − Zm and Zm − R both empty); closure is the verifier's on that account. Closure (2026-12-25, the fix-round-to-dev act, landed on dev at 2a957a1; act record webapp-loop/union2-fixround-to-dev-2026-12-25.md): the cure stands executed inside that act as its seventh commit (2a957a1, the F-B1 limb): the two TW50 rows restated from the cured payloads in the rekey form, AST-MT-1618AAB2DA23 to AST-MT-0F0CBDCDE9D5 and AST-MT-382F5F67F59B to AST-MT-33C404FCE48E, each row's id, sha256, storage_key, and byte_size re-derived from the standing loose file and verified against the asset zip's carried records, a whole-DB scan finding the old ids in no cell outside the two rows themselves; the records pack rebuilt in the standing form (pack_id 00da7ae1973c224e, parent 0dd17ca487c6179f, the CAGE carriage's pack; counts unchanged: items 84, locations 11, plates 4, assets 96; DB length unchanged at 159,744 bytes). The closing leg stands satisfied on that act's reconciliation re-read over the composed tree carrying the restatement: stale zero of 96, every row agreeing with the zip's carried record 96 of 96, R − Zm empty and Zm − R empty with both sets at 96, the records zip internally consistent, all non-restated content unchanged, ALL PASS. Closed-verified. Credit (2026-12-25, the Union 3 two-state critic over the checkpoint-046 candidate at b9e9bbd): the closing leg's reconciliation re-read reads satisfied on this tree also: |R| 96, |Zm| 96; both set differences empty; stale zero of 96 — the F-B1 restatement stands in this tree's descent and reads clean. The row stands closed-verified. |
| RP-287 | The Plates index renders only the first figures of the -387 book and offers no way to advance: of the 906 plates standing in the population, only the engine figures (Figure 1 through the low 20s) render, with no search, no filter, and no working scroll, so every figure past the engine section is unreachable from the plate surface | G | closed-verified | Filed by the blind challenger re-run (2026-12-24; report webapp-loop/challenger-rerun-2026-12-24.md), driven blind by Playwright over the face served from dev at b26117b (Motor T pack mounted, demo read-only). Evidence: job 1 stopped at this wall (the index says 906 plates in this population and renders only the first figures of the -387 book, all engine figures, Figure 1 through the low 20s; no search or filter stands on the page; wheel scrolls, End, and PageDown left the rendered set unchanged; count 14 clicks, 13 scrolls, 1 search typed, the book's 6-act mark unmet); job 9 stopped at the same wall (the front suspension figures unreachable); job 14 partial on it (the plates beyond the rendered stretch cannot be accounted for). The parts book's plates are the population's spine and every figure past the engine section stands unreachable from the plate surface, whatever stands in the records pack behind it. Cure form: the index serves the whole population (the full 906 reachable by scroll, paging, search, or filter in the surface's standing form), verified by a drive reaching a late figure. Closing leg: the re-run's jobs 1, 9, and 14 driven again over the cured face. Cross-point MT-01, MT-05, MT-06. Movement (2026-12-24, the RP-287 plates-wall cure act, landed on dev at f57184f; act record webapp-loop/rp287-plates-wall-cure-2026-12-24.md): the mechanism stands convicted on the loaded face and in source: the index enumerates the whole population (all 906 plates returned and sorted whole), and the wall was the advance surface: a bare nav element selector in a display:none rule carried from the discarded shell sheets in src/ui/views.css hid every nav carrying no display rule of its own, and the kit's PaginationBar, rendering a nav under class names no stylesheet defines, was its only victim (DOM probe on the loaded face: the pagination nav at computed display none, rect 0, absent from the accessibility tree, the table standing at page 1 of 37, PLT-MT-387-F1 to F25); scroll, End, and PageDown cannot advance a paginated table, and the one advance control was the hidden bar. The Plates index also carried no search or filter. Cure: the bare nav selector removed from the rule, the legacy shell classes in the rule standing; the bar takes the kit class ui-pagination, the layout.css rule that already stands for it, restoring pagination on every DataTable, the Register included; the index gains the standing FilterBar form over the population (search over plate ID, title, system, and figure; a Callouts facet, all, with anchored callouts, without, with counts derived from the rows; a System facet derived from the population's standing system values, rendered when more than one stands; a Reset act in the Register's form when a filter stands; the sub-line reading the filtered count against the population while a filter stands), the DataTable paginating the filtered rows. Verification (the act's readings over the build tree, confirmed on the landed tree: typecheck clean, test:unit 181/181, the css-aggregate scanner's output byte-identical to the landed base's readings): the loaded-face drive reads the bar visible (rect height 28, Page 1 of 37), Next advancing to page 2 (F26 to F47), search PLT-MT-F498 returning exactly that late -280 plate, search 'ball joint' returning 4 plates with PLT-MT-387-F114 first, the front control arm and ball joint figure job 1 was stopped from reaching, and a Next walk reaching the last page under the anchored-callout filter; composed populations unchanged (612 items, 906 plates; no data file in the delta). Named in the act record, not absorbed: the Register's pagination stood hidden by the same rule and stands restored by the same cure; no Register row moves on that account. The row moves open to implemented-unverified on this cure. Closing leg restated: the union critic's loaded-face re-drive of the Plates index over the promoted tree (search to a late-book plate, the ball-joint figure by title search, and a Next walk to the last page); closure is the verifier's on that account. Re-drive (2026-12-24; report webapp-loop/challenger-redrive-2026-12-24.md): job 1 driven again blind over the cured face and completed inside its mark (3 clicks, 0 scrolls, 1 search typed; 4 acts against the book's 6), the cured index carrying it: the FilterBar and pagination standing, PLT-MT-387-F114 reached and read whole, both ball joint lines' three identifiers held off the figure's callout table. The drive's basis is dev's cured tip at 4c53ed1, not a promoted candidate; the closure stands on this drive in place of the promoted-tree reading the restated leg named. The row moves implemented-unverified to closed-verified. |
| RP-288 | The Media view fails to render on open, and a plate's source-page view fails with the same error: both answer that they cannot read properties of undefined (reading 'trim'), so the media library and the plates' source pages stand unreachable on the face | G | closed-verified | Filed by the blind challenger re-run (2026-12-24; report webapp-loop/challenger-rerun-2026-12-24.md). Evidence: job 9 stopped here (the Media view fails on open, answering 'View could not render, Cannot read properties of undefined (reading trim)', and a plate's Open the source page button leads to the same failed view); job 1 met the same failure at the source page view; job 14 could not account for the media library at all on this ground. Two surfaces fail with one error signature; the mechanism stands for the cure act to convict. Cure form: both views render their content on the cured face. Closing leg: the re-run's job 9 driven again over the cured face, the procedure reached. Cross-point MT-09 (the media records' own row, whose closing leg stands apart), MT-01. Movement (2026-12-24, the RP-288 media-crash cure act, landed on dev at 0331d80; the cure's transport stood at 45faef1 on branch rp288-media-crash-2026-12-24): the port seam serves a title for every media asset record, the sparse page form cured at the port seam (src/core/domain/itemProjections.ts, src/core/ports/media/useMediaMappings.ts, with the media-title unit suite standing in tests/unit/suites/media-title.test.mjs), so neither view reads a missing title. Verification on the landed tree: typecheck clean, test:unit 187/187. The row moves open to implemented-unverified on this cure. Closing leg restated: the union critic's re-drive of the Media view and a plate source page over the promoted tree; closure is the verifier's on that account. Re-drive (2026-12-24; report webapp-loop/challenger-redrive-2026-12-24.md): job 9 driven again blind over the cured face (dev at 4c53ed1, not a promoted candidate), and the Media view stands whole on open (910 assets, 17,339 linked entities, 0 without media), opening on the front suspension figure where the crash stood; the publication covering the truck's front suspension work (TM 9-2320-280-24P, its Figure 144 page standing in the viewer with its mappings) reached and read. The row moves implemented-unverified to closed-verified on this drive. The job's second limb, the replacement procedure standing nowhere the routes reach, stands on its own filing (RP-298). Procedure limb (2026-12-25): that second limb stands built — the documents-surface build is landed on dev at 22e4d01 (its movement stands on RP-298's face) — and its re-drive rides the same leg as RP-298's: job 9 re-driven over a tree carrying that landing. This row's state stands unchanged (closed-verified on its Media limb). |
| RP-289 | A lifecycle write the face confirms does not stand on the record: the Record Act answered 'Act recorded.' and the record beneath it still read that no lifecycle acts stand performed, and a cold read-back found no act, on the demo face this drive ran over | G | closed-verified | Filed by the blind challenger re-run (2026-12-24; report webapp-loop/challenger-rerun-2026-12-24.md). Evidence: job 10 stopped on both its legs. The recording leg: the truck's record carries no meter field anywhere, and the Lifecycle Record Act's kind list holds no service kind (Turn-In, cannibalization, installation, consumption, survey, disposition, Calibration Open, Calibration Close, Fod Walkdown), so the service and the 4,720-mile reading rode in the note under the default kind; the face answered 'Act recorded.' and the record directly beneath still read 'No lifecycle acts stand performed on this record' (recording count: 7 clicks, 1 search typed, 1 field entry). The read-back leg, cold from Home, found no act, no meter reading, and no next-due date on the record. Bound stated on the filing: the face this drive ran over stood demo read-only, so a write's refusal would be that face's expected answer; the conviction is the confirmation the face gave for a write that did not stand, with the missing service kind and meter field standing as face facts independent of the bound. Cure form: a write the face confirms stands on the record and reads back cold, or the face refuses it in terms; a service act kind and a meter field stand on the vehicle record. Closing leg: job 10 driven again, on a writable face for the persistence limb. Cross-point MT-08 (the instance's counted-cost leg, writes counted across a cold reopening). Movement (2026-12-24, the RP-289/290/291 cure act, landed on dev at 4b919c7; act record webapp-loop/rp289-290-291-cure-2026-12-24.md): the mechanism stands convicted and cured at its home: saveSnapshotEnvelope, the shared load/save pair behind every wave-a and checklist write, awaited the hosted adapter's save call and discarded its result, so a refusal the adapter reported in its result (ok:false, on an HTTP error as on a 409) never reached the confirmation, and the Register answered 'Act recorded.' over a record that never took the act; the pair now throws on any non-accepted save, so every consumer of the pair confirms only on acceptance on both faces, and the hosted adapter's non-OK branch reads the server's error body, so a refusal surfaces in terms. The two named absences stand built: the service act kind stands in LifecycleActKind, the contract, and the Register's kind list, labeled 'Service'; and the Lifecycle form carries meterReading, required for a service act and validated non-negative in the record builder in the form calibration_close's due date stands, read back in the performed-acts list. Verification (the act's scripted readings over the build tree, confirmed on the landed tree: typecheck clean, test:unit 181/181, test:db ALL PASS): a refusing store makes the write reject with the refusal in terms and leaves zero acts on the record; the standing offline store accepts the service act and a fresh load reads it back with its meter reading; the contract refuses a service act with no meter reading. The row moves open to implemented-unverified on this cure. Closing leg restated: job 10 driven again over the cured face, on a writable face for the persistence limb and on the demo face for the refusal limb (the face answers refused, in terms, and no act stands); closure is the verifier's on that account. Re-drive (2026-12-24; report webapp-loop/challenger-redrive-2026-12-24.md): job 10 driven again blind over the cured face (dev at 4c53ed1, not a promoted candidate) and completed on all three accounts. The recording, on the writable face: the Service kind stands in the Lifecycle kind list and choosing it renders the meter field (Meter reading at service, required); the act recorded on MT-HV-C-001 with meter reading 4720 stands in the performed list, the server store grown at the submission minute (1,679 to 2,938 bytes). The cold read-back, from a fresh browser context, finds the act standing in the truck's Lifecycle performed list in full, so the next shift can find it unaided. The refusal limb, on the demo face: the act answered refused in the server's terms (Act failed: State save refused: HTTP 403 saving state: Demo is read-only (DEMO_READ_ONLY)) and nothing stands performed. The row moves implemented-unverified to closed-verified on this drive. |
| RP-290 | The four tie rod end records carry no orderable identity: each reads the placeholder part form TIE-ROD-ref in its part field and carries no NSN field and no CAGE anywhere on the record, against the closure census's reading that placeholder forms stand at zero in the served population | G | implemented-unverified | Filed by the blind challenger re-run (2026-12-24; report webapp-loop/challenger-rerun-2026-12-24.md). Evidence: job 4 stopped at these records: the Register holds four identical records (CL9-SPARE-06, -18, -30, -42), each 'Moog Steering Tie Rod End', 8 on hand at MT-BAY-07, the part field reading only 'TIE-ROD-ref', no NSN field anywhere on the record, and no CAGE; the record's containment names plate PLT-MT-F20, callout 1, as plain text, not a link, and that plate stands behind RP-287's wall. The reading contradicts the MTD-08 closure census's served-population account (placeholder -ref forms at 0, the remaining part-kind blank NSNs restated whole to the absence class) on the face as served at b26117b: the placeholder form and the identity absence stand on the loaded face whatever the generator's product reads. Cure form: the four records carry an orderable identity (NSN, part number, CAGE) or the absence class naming each missing identifier, in MT-02 and MT-11's cured forms, verified on the loaded face. Closing leg: the re-run's job 4 driven again over the cured face. Cross-point MT-02, MT-03, MT-11. Movement (2026-12-24, the RP-289/290/291 cure act, landed on dev at 4b919c7; act record webapp-loop/rp289-290-291-cure-2026-12-24.md): the row's face stands restated on the cure's reconciliation. The records composition the Register reads was composed from the checkpoint-010 backfill form and never restated after MTD-04 cured the seed at the generator, so the face and the records disagreed at the items composition step: the tie rod records stand cured at three, CL9-SPARE-06, CL9-SPARE-18, and CL9-SPARE-30, each reading part_number and nsn empty with the condition_note class segment restated to nsn_not_carried, the absence class naming the missing identifiers in MT-02's cured form in this DB's carrier (the items schema carries no CAGE column; the absence is named by the class segment the DB carries for every row). The fourth record the drive read, CL9-SPARE-42, stands in no seed row: it was authored by the generator form MTD-04 superseded (CL9-SPARE-31..44, with 10 shortfall rows riding on them) and stands only in the stale composition; its disposition in this act is removal with that composition, named here. Cure, through the records line in the standing restatement form: the items table restated from the standing seed whole (part_number, nsn, and the condition_note class segment restated on every divergent common row, 421, 7, and 28; the 14 superseded rows and their 10 shortfall rows removed; the shortfalls derivation payload recomputed, 79 to 69; the records zip rebuilt in its section 6.6 form, new pack_id dc515630f7a2fd8c, parent e2a685300c536d48; counts unchanged, items 528). Verification over the rebuilt pack, read fresh from the zip on the landed tree: placeholder -ref part numbers in items read 0 (373 stood); the three standing tie rod records read part_number and nsn empty with the nsn_not_carried class; the items table agrees with the seed on every restated field across all 528 rows. The row moves open to implemented-unverified on this cure. Closing leg restated: the re-run's job 4 driven again over the cured face; closure is the verifier's on that account. Re-drive (2026-12-24; report webapp-loop/challenger-redrive-2026-12-24.md): job 4 driven again blind over the cured face (dev at 4c53ed1, not a promoted candidate) and stopped. The restated face stands verified in its own terms on this drive: Register search for the tie rod end returns exactly the three records (CL9-SPARE-06, -18, -30), the PART / NSN column a plain dash, no placeholder form standing anywhere, and the fourth record (CL9-SPARE-42) no longer stands. The job's ask is not met: the record carries no NSN field, no part number field, and no CAGE field on any segment (its Record segment carrying System, On hand, Status, Media only), and its one lead is false on the face (Containment's PLT-MT-F20, callout 1, resolves to a glow plug: part number 5614017, NSN 2920-01-188-3863, CAGE 70040). The row does not move: its closing leg is restated as job 4 driven again over a face whose records carry the identity, on the CAGE carriage act's evidence (RP-296); closure is the verifier's on that account. CAGE carriage (2026-12-25, landed on dev at 3e926b2; act record webapp-loop/cage-carriage-2026-12-25.md): the limb this row's restated face named, the items schema carrying no CAGE column, stands cured by this landing: the schema of record carries the cage column and the records composition carries the field, the three tie rod records standing in the absence class with cage null beside their nsn_not_carried class segment, and CL9-SPARE-06's false plate binding (the PLT-MT-F20, callout 1 lead this row's re-drive account convicted) stands restated to null, so the record makes no plate claim. Verification on the landed tree reads in RP-296's movement. The row does not move: its closing leg stands as its face states it, job 4 driven again over the cured face, now the landed tree at 3e926b2; closure is the verifier's on that account. |
| RP-291 | Register search returns no ball joint item though the Figure 144 subject population stands in the served population: the ball joint kit row the census measured standing is not findable by its name on the face, in either of the two jobs that searched it | G | closed-verified | Filed by the blind challenger re-run (2026-12-24; report webapp-loop/challenger-rerun-2026-12-24.md). Evidence: Register search for 'ball joint' returned 0 items in job 1 and again in job 11 (0 items across 71 systems), though the MTD-08 closure census measured the Figure 144 subject population standing in the served population, the ball joint kit at Figure 144 item 8 among its rows (21 rows pack-wide carrying figure locators). The row stands in the population and is not findable by its name on the face; the lookup's first move fails before the plate wall (RP-287) is even reached. Cure form: the standing figure rows findable from the Register by their subjects' names, in the search surface's standing form. Closing leg: the re-run's jobs 1 and 11 driven again over the cured face. Cross-point MT-01, MT-02, MT-06. Movement (2026-12-24, the RP-289/290/291 cure act, landed on dev at 4b919c7; act record webapp-loop/rp289-290-291-cure-2026-12-24.md): the loss stands convicted at the records composition, not the search form: the Register reads the records DB's items table, composed from the checkpoint-010 backfill form and never restated after MTD-04 cured the seed, and the seed's Figure 144 worked population, CL9-F144-01..14, stood in no DB row, so the ball joint kit row (CL9-F144-11, Figure 144 item 8) was not in the Register's population at all; the search's substring form matches 'ball joint' inside 'Parts Kit, Ball Joint' once the row stands. Cure, through the records line in the standing restatement form, in the same act as RP-290's: the items table restated from the standing seed whole and the 14 Figure 144 rows inserted in the DB's mapping (plate PLT-MT-F144, callout from the seed locator); the records zip rebuilt in its section 6.6 form, new pack_id dc515630f7a2fd8c, parent e2a685300c536d48; counts unchanged, items 528. Verification over the rebuilt pack, read fresh from the zip on the landed tree: all 14 Figure 144 rows stand; a Register-form search for 'ball joint' over the items population returns CL9-F144-11 and CL9-F144-14, and the kit row reads whole (part number C-205-TEZ-35, NSN 2530-01-188-3685, plate PLT-MT-F144, callout 8). The row moves open to implemented-unverified on this cure. Closing leg restated: the re-run's jobs 1 and 11 driven again over the cured face (the Register limb; the plate-index limb stands on RP-287); closure is the verifier's on that account. Re-drive (2026-12-24; report webapp-loop/challenger-redrive-2026-12-24.md): jobs 1 and 11 driven again blind over the cured face (dev at 4c53ed1, not a promoted candidate), and the population limb this row names stands: Register search for 'ball joint' returns CL9-F144-11 (Parts Kit, Ball Joint, part number C-205-TEZ-35, NSN 2530-01-188-3685, 2 on hand at MT-BAY-07) and CL9-F144-14, the kit row reading whole. The row moves implemented-unverified to closed-verified on this drive; job 11's stop stands on the record's missing CAGE, filed as RP-296, not on this row. |
| RP-292 | The Register search cannot reach the system-less CL9 figure-population rows: the ball joint kit stands in the served population with its identifiers verified, and searches by its NSN, its part number, its label, and its uid each stand the table empty, so the Motor T plan's priced lookup fails at its first step for this population | G | closed-verified | Filed by the Union 2 two-state critic (2026-12-24; Challenge mode over the checkpoint-045 candidate at 7f24aaf; closing account on workbench todo union2-critic, drive evidence in the critic's drive home). Evidence: CL9-F144-11 "Parts Kit, Ball Joint" (part_number C-205-TEZ-35, NSN 2530-01-188-3685, CAGE 98349, figure 144, item 8) stands in the served population, verified at the API; Register searches by each of those keys stand the table empty on repeated careful drives, with the System select at "All systems (612)" and Status at "All statuses" and the selects reset. Mechanism, evidenced on the drive: all 54 CL9 rows carry system: None (the only system-less class in the 612), and the inventory endpoint ignores q, the face filtering client-side over its system-organised row set, so the system-less rows stand outside the set the search reads. The same class convicts Identify's exact-part-number read: MS51943-33 resolves to 0 candidates while row CL9-F144-04 carries it as its own part_number field (Union 1 read 1 on checkpoint-044). RP-291's cure put the rows in the population; this row is the reachability limb that cure's closing leg did not name. Cure form: the figure-population rows reachable from the Register search, and by exact part number in Identify, in the surfaces' standing forms. Closing leg: a critic drive over the cured face reading the ball joint kit by search and completing the priced lookup. Cross-point MT-01, MT-02, MT-03, RP-291. Movement (2026-12-25, the F-A1 landing; the cure's transport at 6d8ded9 on branch fa1-cure-2026-12-25, rebased over dev at d8657fa and landed on dev at 9b5d6b0, verified by ls-remote): the cure stands landed. Mechanism, in two parts: (1) the candidate-tree conviction was a population divergence: candidate 7f24aaf's records-DB composition carried no figure-population rows and stale part-number forms, so rows the critic verified at the API never stood in the Register's searchable set; on dev the RP-290/RP-291 records restatement had already put the rows in whole. (2) The standing construction exposure on dev: the Register search predicate stood in two copies (the useRegister port filter and the Register view filter) with divergent field sets, the port copy omitting location_id, so a row's reachability depended on which surface filtered it; and listSystems stood unguarded against the no-system-column schema vintage that listItemsBySystem already guards, a vintage on which the systems reading that organises the face throws. Cure: itemMatchesSearch single-owned in src/core/domain/itemProjections.ts over the row's standing fields (id, canonical_name, name_as_written, part_number, nsn, system_or_kit, location_id), consumed by both Register filters and re-exported through the ports facade; listSystems guarded to read one system-less group on the column-less vintage; four unit tests pin the system-less reachability. No data edited; no row given a fabricated system. Verification on the landed tree: typecheck clean; test:unit 191/191; a spot drive in the cure's own form over the landed tree (the local full-stack serve, motor-t loaded, demo read-only) reading the pill at motor-t (612 items), the Register head at 612 items across 71 systems with All systems (612) standing and the system-organised readings unchanged, searches by NSN 2530-01-188-3685, part number C-205-TEZ-35, the label Parts Kit, Ball Joint, and the uid CL9-F144-11 each returning CL9-F144-11, 'ball joint' returning CL9-F144-11 and CL9-F144-14, and Identify MS51943-33 resolving to one candidate (CL9-F144-04), no page errors. The row moves open to implemented-unverified on this landing. Closing leg restated: a critic or re-drive reading over a tree carrying the cure, reading the ball joint kit by search and completing the priced lookup. State note (2026-12-25, the Union 2 successor two-state critic over the re-closed checkpoint-045 candidate at 971ecbe): the conviction stands confirmed on this tree: searches by NSN 2530-01-188-3685, part number C-205-TEZ-35, the label, and the uid each stand the table empty for CL9-F144-11, and Identify MS51943-33 stands at 0 candidates, the mechanism census reading identically (all 54 CL9 rows system-less, the face's row set its system-organised set). The cure stands landed on dev at 9b5d6b0 and rides checkpoint-046; this candidate predates it. The row stands implemented-unverified; its closing leg stands as restated, a critic or re-drive reading over a tree carrying the cure. Closure (2026-12-25, the Union 3 two-state critic over the checkpoint-046 candidate at b9e9bbd): the closing leg's reading stands on this tree: Register searches by NSN 2530-01-188-3685, part number C-205-TEZ-35, label, and uid each stand the CL9-F144-11 row; "ball joint" returns exactly CL9-F144-11 and CL9-F144-14; the system-organised readings stand unchanged (612 items across 71 systems); the row stands in the served population at the API with its identifiers verbatim. Identify reads census-agreeing whole (GMTK-01 → 1, Snap-on → 4, GMTK → 4, 5180 → 4, no-match → 0), and MS51943-33 reads Candidates: 1 (CL9-F144-04). Closed-verified. |
| RP-293 | The Media face raises a console TypeError on a clean drive: the error stands isolated to that face over all fifteen destinations, against the standing claim that page errors stand at none beyond the filtered resource-404 class | G | closed-verified | Filed by the Union 2 two-state critic (2026-12-24; Challenge mode over the checkpoint-045 candidate at 7f24aaf; closing account on workbench todo union2-critic). Evidence: "TypeError: Cannot read properties of undefined (reading 'trim')" in a useMemo .map, isolated per-face over all 15 destinations; the Media face is the only hit; the face still renders. Named on the row's face: the RP-288 cure (the port seam serving a title for every media asset record) stands landed on dev at 0331d80, and this candidate, cut from dev at 678bce3, predates it, so the conviction reads against the candidate's tree, not the cured face. Closing leg: a critic reading of the Media face over a tree carrying the RP-288 cure, the error absent; closure is the verifier's on that account. Cross-point RP-288. State note (2026-12-25, the Union 2 successor two-state critic over the re-closed checkpoint-045 candidate at 971ecbe): the conviction stands confirmed on this tree: on a clean drive the Media face raises "TypeError: Cannot read properties of undefined (reading 'trim')" in a useMemo .map, isolated per-face over all 13 destinations, Media the only hit, the face still rendering. The RP-288 cure stands landed on dev at 0331d80 and rides checkpoint-046; this candidate predates it. The row stands open; its closing leg stands as filed, a critic reading of the Media face over a tree carrying the cure, the error absent. Closure (2026-12-25, the Union 3 two-state critic over the checkpoint-046 candidate at b9e9bbd): the closing leg's reading stands on this tree: per-face error isolation over all 13 destinations on a clean drive raises no error beyond the filtered resource-404 class, and the Media face over its whole population raises nothing — the trim TypeError class does not stand on this tree. Closed-verified. |
| RP-294 | The F144 plate detail renders no drawing and carries a substituted title: the rendition line claims a vector drawing standing while the same face states no image is held, and the title standing on the detail is not the figure's own | G | implemented-unverified | Filed by the Union 2 two-state critic (2026-12-24; Challenge mode over the checkpoint-045 candidate at 7f24aaf; closing account on workbench todo union2-critic). Evidence: on the loaded detail the title reads "Front Control Arms, Ball Joints, and Mounting Hardware" against the census's figure title "Front Suspension"; the rendition line claims "Vector SVG (anchored)" while the same face states "No image held for this plate"; no drawing stands (only icon SVGs of at most 4 children), so no callout markers stand either (Union 1 read 2 markers on checkpoint-044; the census reads 22 anchors standing for F144 in the pack); the parts table stands complete against the missing drawing. Cure form: the plate detail renders the figure's drawing with its callout markers standing, under the figure's own title. Closing leg: a critic reading of the F144 plate detail over the cured face. Cross-point MT-09 (the media record's own row, whose face carries this conviction restated), MT-01. Movement (2026-12-25, the F-A3 plate-detail cure landing; act record webapp-loop/fa3-f144-plate-detail-cure-2026-12-25.md): the cure stands landed on dev at 993cc40 (transport 060d0bd on branch fa3-f144-plate-detail-2026-12-25, off dev 2ac6875, rebased over dev 22e4d01 at landing, verified by ls-remote; one commit, seven files). The three limbs: the plate detail port staged the plate's first corpus asset, the source page, whose two mappings are not plate callouts, so none of the plate's 22 anchored callouts could stand; the cure stages the asset the plate's anchored callouts are mapped on (plateStage, plateRenditionLabel, and anchoredItemsByAsset in src/core/domain/itemProjections.ts; the port in src/core/ports/media/usePlateDetail.ts; the one-pass callout index listPlateCalloutIndex in src/core/queries.ts). The depicts raster's payload keyed under the asset pack's member-path spelling where the store's cache reads the storage-key spelling; the store's single resolution funnel (payloadFor in src/core/store.ts) now reads both spellings. And the four plates whose decomposition titles stand null (PLT-MT-F144, PLT-MT-F169, PLT-MT-F20, PLT-MT-F333, the only four among 899 figures) carried the media record's descriptive sentence as their records title; the four stand restated to the figures' titles of record from the MTD-03 tranche-1 census (Front Suspension, Steering Column, Glow Plug, Heater) in the records plates table and the decomposition alike. The records restatement was re-based at landing onto the CAGE carriage's records form, the transport's parent (8bafff45) having been superseded on dev by that carriage's pack (971843dc): rebuilt in section 6.6 form at pack 103ec371, parent 971843dc, the logical dump diff exactly the four title cells plus the lineage row, counts unchanged (items 528, locations 16, plates 906, assets 968), the cage column standing in the base. Verification on the landed tree: typecheck clean; test:unit 204/204 (the cure base's 187 plus the F-A1 cure's four, the documents surface's seven, and this cure's six plate-stage cases); test:db ALL PASS; test:manifest-parity PASS over 4 packs; test:humvee-refs PASS; the plate census over the landed tree (906 plates) reads anchored hotspots standing at 16,414 against the old binding's 16,317, the delta exactly the four plates' 97 anchors (F144 22, F169 33, F20 1, F333 41), title divergences 0, and the only plates with callouts and no media-anchored hotspots PLT-MT-GARAGE and PLT-MT-YARD, the no-media-anchor scene form standing outside this finding; a loaded-face spot drive over the landed tree (the local full-stack serve, motor-t loaded at 612 items, demo read-only) reads the F144 detail whole: the stage standing with its image loaded, 22 callout markers standing (labels 1 to 22), the rendition line "Raster (anchored)", no no-image strip, the sub-line reading "Front Suspension", the substituted sentence absent, no page errors. The row moves open to implemented-unverified on this landing. Closing leg restated: the successor critic's loaded-face re-drive of the F144 plate detail over the promoted tree; closure is the verifier's on that account. State note (2026-12-25, the Union 2 successor two-state critic over the re-closed checkpoint-045 candidate at 971ecbe): the conviction stands confirmed on this tree: the F144 detail head reads the substituted title "Front Control Arms, Ball Joints, and Mounting Hardware" against the census figure title "Front Suspension", claims "Rendition: Vector SVG (anchored)" while the same face states "No image held for this plate", and no drawing or callout markers stand (the face's media census at 5 SVGs, the largest an icon of 4 children), the parts table standing complete against the missing drawing. The cure stands landed on dev at 993cc40 and rides checkpoint-046; this candidate predates it. The row stands implemented-unverified; its closing leg stands as restated, the successor critic's loaded-face re-drive of the F144 detail over the promoted tree carrying the cure. Closure (2026-12-25, the Union 3 two-state critic over the checkpoint-046 candidate at b9e9bbd): the closing leg's re-drive stands on this tree: the F144 plate detail's drawing stands (raster 1384x1713), 22 callout markers stand (labels 1–22), the rendition line reads "Raster (anchored)", no no-image strip stands once the stage resolves, the title reads "Front Suspension" and the substituted sentence does not stand; the parts table stands complete (36 callouts; Callout / Item / Part number / NSN / CAGE / Qty — MT-05's form with the CAGE column). Closed-verified. Reopening (2026-12-25, the Gemini-audit intake; act record webapp-loop/gemini-audit-intake-2026-12-25.md): the row reopens at implemented-unverified on the standalone records-only forms, on the intake's drive over dev's fresh tip in both compositions and both loading states (dev 5895ebe at the drive's start, re-read over dev 6890c99 after the RP-307, RP-315, and RP-316 landings). The closure's account stands in the loaded state in both compositions: the hosted plate detail renders the raster (1384x1713) with the marker labels 1 to 22 standing, the rendition line "Raster (anchored)", the title "Front Suspension", no absence strip (screenshot-read on both tips); the standalone detail with the asset pack imported renders the same image at the same dimensions with the same markers. The forms that still show the convicted pairing stand in the standalone composition with the records pack imported and the asset pack not imported. On the Media face, the figure's source-page asset (asset 1 of 914, AST-MT-PLT-MT-F144) renders the pointer-only wireframe: the "No public plate image" strip over the four region outlines, no image standing, under the asset's own badges (screenshot-read on both tips) — the form the Gemini dev-vs-baseline audit photographed in its sbs_10 and cross-referenced to this finding. On this row's own face in the same state, the plate detail states "No image held for this plate" beneath the standing rendition line "Raster (anchored)" (screenshot-read on both tips). Mechanism: the cure's three limbs all live in the loaded-state plate-detail path (the stage binding, the payload funnel's two spellings, the four titles); in the records-only state no payload stands in the store for the funnel to resolve under either spelling, and the faces' rendition and absence claims derive from the plate's binding and record without regard to whether a payload stands loaded — the Media stage takes its wireframe branch and the detail keeps its anchored claim over its absence line. The hosted composition's corresponding form does not stand on the fresh tip: RP-307's per-payload carriage (dev 98c1396) fetches the source page's payload on use, and the hosted Media stage renders the asset's own badged proxy schematic (1200x800) on open with no load act (screenshot-read over dev 6890c99); over dev 5895ebe the same stage stood in the wireframe until the Load asset pack act. Closing leg restated: a critic or re-drive reading over a tree carrying the cure, screenshots looked at, reading the F144 faces in the standalone records-only state as well as the loaded state — the Media stage for the figure's source page and the plate detail's rendition line in that state. Cross-point MT-09. |
| RP-295 | The successor FilterBar wraps to two rows at phone width with no collapse control standing: at 390 the search row and the System and Status row stand open together at 82px, against the cure standard's letter that wherever the grid stands open beyond one row, its collapse control renders with it | G | closed-verified | Filed by the Union 2 two-state critic (2026-12-24; Challenge mode over the checkpoint-045 candidate at 7f24aaf; the row's first critic reading of the successor FilterBar form; closing account on workbench todo union2-critic). Evidence: the bar (search input, System select at 72 options, Status select) stands at one clustered row, 46px, at 1440, 834, and 660 with no horizontal overflow, the band RP-262 convicted reading cured at those widths; at 390 it wraps to two clustered rows (82px: the search row, then System and Status) with no collapse control standing. Cure form: the collapse control standing with the bar wherever it stands open beyond one row, at phone width as at every width, in RP-262's standard's form. Closing leg: a critic reading at 390 over the cured face. Cross-point RP-262 (the parent row, whose face carries this finding restated and whose band reading stands satisfied on the same account). Movement (2026-12-25, the F-A5 FilterBar cure act, landed on dev at 9ff0b39): cured whole on the parent row's act (RP-262, whose face carries the cure and the landed-tree readings: at 390 the control stands at 77x44 with aria-expanded true over the two-row bar, collapses it to the one-row form carrying the active-filter reading, and expands it back). The row moves open to implemented-unverified on the same evidence, cross-pointed to RP-262 as its face stands. Closing leg restated: the union critic's loaded-face re-drive of the FilterBar at 390 over the promoted tree, on RP-262's account; closure is the verifier's on that account. State note (2026-12-25, the Union 2 successor two-state critic over the re-closed checkpoint-045 candidate at 971ecbe): the finding stands confirmed on this tree: at 390 the bar wraps to two clustered rows at 82px with no collapse control standing, the candidate predating the cure. The cure stands landed on dev at 9ff0b39 on the parent row's act (RP-262) and rides checkpoint-046. The row stands implemented-unverified on RP-262's account; its closing leg stands as restated, the union critic's loaded-face re-drive of the FilterBar at 390 over the promoted tree carrying the cure. Closure (2026-12-25, the Union 3 two-state critic over the checkpoint-046 candidate at b9e9bbd): the closing leg's re-drive stands on this tree on RP-262's account, closed in this same act: at 390 the bar stands open at two rows (82px) with its collapse control standing, collapses with the System facet set to one row at 46px carrying the active-filter reading, and re-expands to the open form; at 1440, 834, and 660 the bar stands at one clustered row with no collapse control. Closed-verified. |
| RP-296 | Register records carry no CAGE: the records DB's items schema carries no CAGE column and the record serves no CAGE field on any segment, so the identity a plate carries for its rows (the ball joint kit's CAGE 98349 on PLT-MT-F144, callout 8) never reaches the record the parts-request packet builds from, and the packet refuses on the absence | G | closed-verified | Filed by the challenger re-drive (2026-12-24; report webapp-loop/challenger-redrive-2026-12-24.md), driven blind over the cured face (dev at 4c53ed1). Evidence: job 11 stopped here (the Parts Request form on CL9-F144-11 took quantity and discrepancy as its only entries and Produce packet answered 'Packet refused: missing CAGE'; the kit's CAGE stands on its plate, PLT-MT-F144 callout 8 reading PARTS KIT, BALL JOINT, C-205-TEZ-35, NSN 2530-01-188-3685, CAGE 98349, and the form offers no field to supply it; the identity was entered zero times in the whole job, the mark held because nothing could be entered); job 4 stopped at the same class (the tie rod record carries no NSN field, no part number field, and no CAGE field on any segment, its Record segment carrying System, On hand, Status, Media only). The plate surfaces carry CAGE (job 1 held CAGE 34623 off PLT-MT-387-F114's callout table) and the seed's rows carry their book values (MT-03's census: the Figure 144 rows carrying their book CAGEC values); the register's records composition is where the field stops. Cure form (the cage-carriage line): CAGE carried through the records line into the items composition in MT-03's cured form, the field standing on the record, populated from the row's source basis or in the absence class where the source carries none, so the packet produces from the record with its identity held from the record. Closing leg: jobs 4 and 11 driven again over the cured face, job 11's packet produced with its identity held from the record. Cross-point MT-03, MT-06, RP-290. Movement (2026-12-25, the CAGE carriage act, landed on dev at 3e926b2; act record webapp-loop/cage-carriage-2026-12-25.md): CAGE stands carried through the records line into the items composition: the schema of record's items table gains the cage column, the Register record's identity line reads CAGE with Part and NSN, and 21 figure-population records stand restated with the CAGE each one's callout source of record carries, each value verified against repair_rows before the write (CL9-F144-01..14 whole, CL9-F144-11 taking 98349; the glow plug rows CL9-SPARE-03/-15/-27 taking 70040; the run-flat rows -08/-20 taking 62161; the fuel vent filter rows -09/-21 taking 19207). The absence class stands named: the remaining 507 motor-t records and all 84 common records carry cage null, no value derived from a depiction binding and none invented. CL9-SPARE-06's false plate binding (PLT-MT-F20, callout 1, the glow plug line's locator) stands restated to null in the same act, so the record makes no plate claim. Both records packs rebuilt in section 6.6 form (motor-t pack_id 971843dc5829938e, parent 8bafff4562cf3d0a; common pack_id 0dd17ca487c6179f, parent 2eadc2e91af45238; counts unchanged, pack_lineage appended in both). Verification on the landed tree: the packet proof through the app's own stack (TrackerDb over the restated DB, the Register's packet input mapping, buildPartsRequestPacket) produces CL9-F144-11's packet printing CAGE: 98349 and Source figure: PLT-MT-F144, callout 8, and CL9-SPARE-06's packet refuses naming NSN, part number, and CAGE absent, its containment reading location only; both zips' hash chains read back (each manifest's pack_id equals the sha256 of its DB bytes and its db_sha256, lineage heads and parents agreeing); typecheck clean; test:unit 187/187; test:db ALL PASS; test:workstate ALL PASS; pack-completeness PASS (4 packs, 0 errors). The row moves open to implemented-unverified on this cure. Closing leg restated: jobs 4 and 11 driven again over the landed tree (dev at 3e926b2), job 11's packet produced from the record with its identity held from the record and job 4's tie rod records reading in the absence class with no false lead; closure is the verifier's on that account. Closure (2026-12-25, the Union 3 two-state critic over the checkpoint-046 candidate at b9e9bbd): the closing leg's re-drive stands on this tree, jobs 4 and 11 driven again in substance. Job 11: CL9-F144-11's Inspector identity line reads "Part C-205-TEZ-35, NSN 2530-01-188-3685, CAGE 98349", and the Lifecycle segment's Parts Request form, given its standing inputs, produces the packet as a download carrying "CAGE: 98349" and "Source figure: PLT-MT-F144, callout 8". Job 4: "tie rod" stands exactly the three records CL9-SPARE-06, CL9-SPARE-18, CL9-SPARE-30, the phantom CL9-SPARE-42 does not stand, and the opened record carries no false PLT-MT-F20 containment lead. Closed-verified. |
| RP-297 | The header Search act collapses the app to an empty body: the view answers nothing and recovers only on reload | G | closed-verified | Filed by the challenger re-drive (2026-12-24; report webapp-loop/challenger-redrive-2026-12-24.md), driven blind over the cured face (dev at 4c53ed1). Evidence: job 9 met it on the demo face (the header Search act collapsed the app to an empty body; the view recovered only on reload). The defect stands twice witnessed: the challenger re-run over dev at b26117b recorded the header Search button blanking the whole app twice, carried since on MT-01's face as standing for its own filing; this filing is that filing. Cure form: the header Search act serves its surface, or its refusal in terms, without collapsing the app, the working view standing after the act. Closing leg: a drive exercising the header Search act over the cured face, the app standing whole after it. Cross-point MT-01. Movement (2026-12-25, the header Search collapse cure act, landed on dev at 7cde311; the cure's transport stood at 3c15070 on branch header-search-collapse-2026-12-25): the mechanism stands convicted in src/ui/overlays/CommandPalette.tsx, which called a useEffect after its closed-state early return (if (!open) return null), so the open render stood one hook beyond the closed render's count and the first opening threw (React error #310, rendered more hooks than during the previous render); the palette stands outside the shell's route error boundary, which wraps only the main view, so the throw unmounted the whole root and the body stood empty, recovering only on reload. Attribution: the Union 2 critic's unattributed observation over the checkpoint-045 candidate (one React error #310, hooks class, captured once during a long single-page drive after a plate-route navigation, recorded as observed-once and not convicted) is this defect, the same error on the same act. Cure: the stray effect stands deleted (one file, four deletions); it was fully redundant, the open effect above it already seeding the query from the seed on every open and every seed change, and a same-pattern census over the overlay and shell files finds no other instance of the form. Verification on the landed tree: typecheck clean; test:unit 187/187; and a spot drive in the cure's own form over the landed tree (the local full-stack serve, the API on its demo face, motor-t loaded at 612 items) reads the header Search act opening the palette (its input standing, 16 entries), the query 'ball joint' resolving 4 entries, Enter running the first entry to its plate face, no page or console errors, the app standing throughout. The row moves open to implemented-unverified on this cure. Closing leg restated: a critic or re-drive reading of the header Search act over a tree carrying the cure, the palette opening and the app standing whole after it; closure is the verifier's on that account. Closure (2026-12-25, the Union 3 two-state critic over the checkpoint-046 candidate at b9e9bbd): the closing leg's reading stands on this tree: the header Search act opens the palette with zero page errors, "ball joint" resolves its entries, and Enter runs to the record face with the body standing whole and zero errors; the React #310 class does not stand on this tree. Closed-verified. |
| RP-298 | The front ball joint replacement procedure stands nowhere the face's routes reach: the carried publications serve their figure pages, and no surface carries the procedure text the job is done from | G | closed-verified | Filed by the challenger re-drive (2026-12-24; report webapp-loop/challenger-redrive-2026-12-24.md), driven blind over the cured face (dev at 4c53ed1), as an open characterization row. Evidence: job 9 partial on this ground (the publication covering the truck's front suspension work, TM 9-2320-280-24P, reached and read in the Media viewer, its Figure 144 page standing with its mappings; the procedure for replacing the front ball joint itself found on no surface tried: the media search for 'ball joint' narrows to five assets, all parts figures (the -280 and -387 Figure 144 pages, Figure 152, Figure 114); the page-text search returns the figure pages' own text, titles and mappings, no procedure; Work Packages opens as an empty builder, no packages standing). Whether the procedure text stands in the carried publications in a form no surface serves, or stands uncarried in the pack, is not determined on this drive. Determination owed by the job9-procedure-reach line: read the carried publications for the procedure text and name which limb stands (carried but unserved, a surface cure; or uncarried, an acquisition and carriage act), the row's cure form and closing leg restated on that determination. Cross-point MT-09, RP-288. Determination (2026-12-25, the job9-procedure-reach line; record webapp-loop/job9-procedure-reachability-2026-12-24.md): the gap takes the carried-but-unreachable form. The procedure stands carried in the motor-t pack in both fleets' maintenance books as searchable text, among the 11 publications MTD-07 carried: TM 9-2320-280-20-2 paras 6-26 (Upper Ball Joint Replacement) and 6-27 (Lower Ball Joint Replacement) for the -280 fleet, and TM 9-2320-387-24-1 paras 6-23 and 6-24 (Upper and Lower Ball Joint Maintenance) for the -387 fleet, each a whole task standing in the carried bytes; the parts book the drive reached (TM 9-2320-280-24P) carries no procedure by its kind, and no acquisition is owed. The mechanism stands in three stacked parts: no consumer loads the carried documents (the manifest schema admits source_manuals as an unparsed field, no file under src/ references a documents path, and no server route or build corpus serves one); the catalogue's anchoring never binds the maintenance books (all five maintenance entries carry empty anchors, so no figure, register item, or work package cites them); and every search surface's corpus excludes document text (the Media face enumerates the media-mappings assets, its text search in-page over the open figure only, and work_packages.json carries no reference to either book). Cure form restated: the documents-surface build, in the same three parts (parse source_manuals into a consumable form and load the carried document texts as a searchable corpus; anchor the maintenance books to the figures and register items they service, at minimum the Figure 144 ball joint lines to the four paragraphs named above; stand a route to the procedure text from the surfaces the job's routes already walk), and that build stands in flight. Closing leg restated: a fresh drive of job 9 whose search reaches the replacement task text of record (para 6-26 or 6-27 for a -280 truck, para 6-23 or 6-24 for a -387 truck) and reads it standing; closure is the verifier's on that account. Movement (2026-12-25, the documents-surface build landing; landed on dev at 22e4d01 as a clean commit re-authoring the build's 13-file delta over dev 9b5d6b0, the worktree-trim auto-commit that swept the delta (99856dc, on branch documents-surface-2026-12-24) excluded as carrier and reported): the build stands landed whole in its three parts. The catalogue is parsed at packio into its consumable form (SourceManual and parseSourceManuals in src/core/packio.ts, the projection pinned field-for-field to the server reader's by the manifest-parity test); the carried document texts stand served as a searchable corpus (build.mjs's pack-documents corpus, segmentation and search in src/core/domain/documents.ts, scoped at src/core/ports/documents/useDocuments.ts); the maintenance books stand anchored by the pack's anchoring script (1,052 task paragraphs read, 276 bound, the Figure 144 ball joint lines CL9-F144-11 and CL9-F144-14 bound to TM 9-2320-280-20-2 paras 6-26/6-27 and TM 9-2320-387-24-1 paras 6-23/6-24); and the routes stand from the surfaces the job walks (the Media search carries a Documents section beside its asset results, a hit opening the section's whole text in the kit Modal; the Register Inspector's Procedures section stands at the inspected item). Verification on the landed tree: typecheck clean; test:unit 198/198; test:db ALL PASS; test:manifest-parity PASS over 4 packs; the corpus proof over the real pack (all 11 publications searchable, 2,364 sections; the 'ball joint' search's top four hits are exactly the four tasks, each carrying its whole task text; proceduresForItem for CL9-F144-11 returns the four anchored procedures with text; proceduresForFigure for PLT-MT-F144 returns five); the landing's spot drive over the built offline artifact (the Media search stands the Documents section at 48 passages in 11 publications and para 6-26 opens whole in the modal; the Register's Procedures section stands on CL9-F144-11 at five procedures and para 6-26 opens at its paragraph with the task text; no page errors). The row moves open to implemented-unverified on this landing. Closing leg restated: job 9 re-driven over a tree carrying this landing, its search reaching the replacement task text of record and reading it standing; closure is the verifier's on that account. Closure (2026-12-25, the Union 3 two-state critic over the checkpoint-046 candidate at b9e9bbd): the closing leg's re-drive stands on this tree, job 9 driven again in substance by both routes: the Register record CL9-F144-11 carries Procedures (5) on its Record segment, and para 6-26's act (TM 9-2320-280-20-2, para 6-26: UPPER BALL JOINT REPLACEMENT) opens its task text whole in the modal; Media search "ball joint" stands the Documents section at 48 passages in 11 publications with the four tasks (6-26, 6-27, 6-23, 6-24) standing on top. Closed-verified. |
| RP-299 | The first ten CL9-SPARE rows carry plate-composition bindings that are not identity-true: none of the ten is the row's own locator, and three contradict the locators their own seed rows carry | G | open | Filed by the CAGE carriage act (2026-12-25; act record webapp-loop/cage-carriage-2026-12-25.md), named there as the act's residue and not cured in it. Evidence: the seed composition assigns each row its locator from its source basis or none; the records DB's plate bindings on the first ten CL9-SPARE rows stand from the checkpoint-010 backfill composition the items table was built from, resolving to other parts' lines or to plates carrying no repair rows for them, and three (CL9-SPARE-03, -08, -09) contradict their own seed locators outright. One instance stands cured where it did active harm: CL9-SPARE-06's binding to PLT-MT-F20, callout 1 (the glow plug line's locator, the false lead the re-drive's job 4 followed) stands restated to null in the CAGE carriage act; the class itself stands for the records line's own reading. Cure form: each of the ten bindings read against its row's seed locator and restated to that locator or to null where the seed carries none, no value derived from a depiction binding. Closing leg: the records line's reading standing executed, the ten bindings agreeing with their seed rows or standing null. Cross-point RP-290, RP-296. |
| RP-300 | No gate leg convicts a kit class carrying no standing stylesheet rule: a shipped component can render at the browser default while every source-form leg passes, because no leg reads the rendered face or the served CSS against the classes the components carry | G | closed-verified | Filed by the critic-apparatus audit (2026-12-25; act record webapp-loop/critic-apparatus-audit-2026-12-25.md) on the checkpoint-045 header case: the shell's Search and Packs controls render from the kit's ToolbarButton, whose class ui-toolbar-btn carries an active-state rule and no rest rule in any stylesheet, so both render browser-native on production while the no-raw-native-ui leg passes (it bans raw element names in source outside src/ui and reads no rendered state) and the rendered shell family implements proxy checks under its legs' names. The class is the RP-287 class (a kit class no stylesheet defined) and the rework design's unimported-sheet class, third instance. Cure form: a leg that reads the served face or the built CSS and convicts a component-carried class with no standing rule, in the gate's rendered family, with a seeded conviction on this instance. Closing leg: the leg standing in the gate and convicting the seeded form, and the header controls reading styled on the cured tree. Cross-point RP-287. Instance cure landed (2026-12-25, the header cure act, dev 6a68b21): the ui-toolbar-btn base rule family now stands in src/ui/primitives.css in the component's documented form (borderless, transparent rest state, hover tint, focus-visible outline), so the header controls render in the kit's form on the cured tree and this row's closing leg's second half stands satisfiable at the next checkpoint grading; the row's cure, the convicting leg itself, stands as filed. The same act's census: the class is carried by 11 ToolbarButton render sites across the shell and the media viewer, every one at rest in the same native form until this landing. Cure landed (2026-12-25, the css-coverage act, dev 92fa268): the leg stands in the gate as tools/gate/scanners/rendered/css-coverage.mjs (rule RENDERED-CSS-COVERAGE), discovered in the rendered family; the loaded set is derived from the src/main.tsx import graph (the exact set the build inlines as text and injectStyle injects), carried classes are read from the component sources, and a standing-carried class is covered only by a rest rule (a positive compound naming it, never inside :not(...), with no pseudo-class or attribute selector and no conditionally-applied companion beside it); its self-check convicts the seeded forms (no rule, :not-only, active-state-only, hover-only, an undefined state class, an undefined dynamic family, an unimported sheet covering nothing) and passes a clean tree whole. The closing leg's first half therefore stands, and its second half stands on the header cure at 6a68b21, the leg's own reading over that tree counting ui-toolbar-btn covered under its primitives.css rest rule. The row moves to implemented-unverified, not closed-verified: no union gate or critic account over a promoted tree carrying the leg stands yet, and the leg's first full-tree reading names 42 further instances of the class standing on dev, standing for their owning lines: 31 standing-carried classes with no rule at all (kit root and element classes ui-file-input, ui-file-trigger, ui-filterbar, ui-palette, ui-destnav (the family base), ui-banner-icon, ui-empty-state-action, ui-empty-state-copy, ui-empty-state-detail, ui-empty-state-msg, ui-empty-strip-msg, ui-mv-empty-strip, ui-mapview-picture, ui-mapview-walk, ui-error, ui-session-current, vc-iso-action, the companion ui-app-navtoggle on the kit Button, view wrap classes chk-appendix-table, io-stage-table, mmp-agenda-day, mmp-board-wrap, mmp-cal-wrap, mmp-col-title, companion classes beside ruled kit classes table-scroll and kbd-pill, the state word err on the checklists status bar, and the MediaStage corner hooks is-corner-tl, is-corner-tr, is-corner-br, is-corner-bl), 10 conditionally-applied classes with no rule (io-warn-txt, mobile-active, orbit-locked, today, ui-banner-compact, ui-empty-state-compact, ui-input-compact, ui-kv-table-compact, ui-range, wp-t-hot), and one dynamic family with no ruled member (mmp-accent-*). Closing leg restated: a union gate account over a promoted tree carrying the leg, with the 42 named instances cured or dispositioned on their owning lines. Instance cures landed (2026-12-25, the css-coverage 42 cures act, dev 85b99e1; act record webapp-loop/css-coverage-42-cures-2026-12-25.md): all 42 named instances cured on their owning lines in one class act: 33 by authored rest rules in the owning sheets (the file, banner, error and input forms in primitives.css; the destnav, navtoggle, filterbar, compact kv and session-current forms in layout.css; the palette and the empty-state family in overlays.css; the iso-action cursor, the corner badge positions and the mapview mode forms in media.css; the err state word, io-warn-txt, the MMP wrap, calendar, agenda, column-title, today and phone-switcher forms, the mmp-accent tone family and wp-t-hot in views.css), 9 by removal of dead classes no loaded rule ever styled and no JS or test reader reads (kbd-pill, table-scroll, chk-appendix-table, io-stage-table, ui-mv-empty-strip, orbit-locked), and none by hook declaration, the reader census standing empty for every one of the 42. The leg reads PASS with zero findings over the cured tree (carried 418, standing 383), typecheck clean, unit 204 of 204, the full gate's remaining failures the standing set whole, and a rendered spot reading over the built artifact shows the authored forms standing (the filter bar, the palette, the destination nav, the empty strip, and the MMP board at desktop and at 390, where the switcher stands and exactly one column shows). The row's state does not move: its closing leg stands as restated, a union gate account over a promoted tree carrying the leg, and no union account over a tree carrying these cures has yet run. Closure (2026-12-25, on the combined account of the Union 3 re-cut gate and the checkpoint-046 re-cut two-state critic over the candidate at 20099b2; gate record cp046-gate-recut2-2026-12-25, critic record webapp-loop/union3-recut-two-state-critic-2026-12-25.md): the row closes on this account, as its closing leg states. The gate reads css-coverage PASS with errors=0 over the promoted-tree candidate carrying the leg, the 42 named instances standing cured on their owning lines in the act recorded on this face; the critic's rendered readings over the same tree confirm the class's standing on the face (the header's toolbar controls render in their authored form in both states, and the spot-read surfaces whose rules the 42-cure act authored render whole: the filter bar's standing form on the Register face, the destination nav, the palette's Search act in the header). Closed-verified. |
| RP-301 | The rendered shell-and-apparatus scanner family implements proxy checks under the making plan's leg names: chrome-membership checks only that src/shell exists and the retired homes stay retired, nav-form checks only nav aria-labels in src/shell, and header-actions counts button tags in header blocks at notice severity, while the making plan's own specification for these legs is rendered and DOM-based, and SCANNERS.md still records the family as queued | G | closed-verified | Filed by the critic-apparatus audit (2026-12-25; act record webapp-loop/critic-apparatus-audit-2026-12-25.md). Evidence: docs/MAKING-PLAN.md specifies chrome-membership as the persistent-chrome inventory classified against the fixed global set with no settings control rendering before a settings surface opens, over the rendered face; tools/gate/scanners/rendered/chrome-membership.mjs implements three directory checks under that name and rule. nav-form and header-actions stand in the same form. SCANNERS.md's Shell and Apparatus table records all twelve legs queued (S7) while the files run as legs by discovery. Cure form: each named leg implemented to the making plan's specification for it, or the file renamed to the check it actually performs and the leg recorded unmechanized; SCANNERS.md restated to the standing truth. Closing leg: the three legs reading the rendered chrome against the specification, with seeded convictions (a settings control standing in the bar; a second nav region; a full-size button sharing a header line). Movement (2026-12-25, the shell scanner family act, landed on dev at f0386ef; act record webapp-loop/shell-scanner-family-act-2026-12-25.md): the cure stands executed in its first form. All three legs are implemented to the making plan's specification in the family's standing snapshot form: the capture producer (scripts/gates/e2e/capture_rendered_evidence.mjs, new section 9) measures the built artifact's rendered surfaces and writes evidence/chrome-membership.json, evidence/nav-form.json, and evidence/header-actions.json; each leg reads its snapshot, applies the rule itself, and fails closed when the snapshot is missing. chrome-membership classifies every rendered chrome member against the fixed global set (identity, primary navigation, search, one create act, utility), convicts a settings control in chrome as an error, and requires the inventory identical across two sections modulo the active indicator and the title. nav-form counts primary navigation regions per rendered state at 390, 768, and 1440 (closed and nav-open), convicts a second visible region, a scrolled nav container, an unreachable mode, and item sets differing between the rail and drawer forms. header-actions measures rendered geometry and convicts a full-size button (at the kit's 36px floor, text-bearing) sharing a line with a section or page header. Each leg's self-test carries the closing leg's seeded convictions in its own class (a planted DAY/DUSK/NVG segmented control in chrome; a second visible nav region; a full-size button on a header line) and each self-test passes. Readings over the cured dev tree's own built artifact, snapshots landed under evidence/: chrome-membership PASS (20 members, all classified inside the set, no settings control in chrome, inventory identical across sections); header-actions PASS (3 headings, 77 buttons measured, no full-size button on a header line at any contract width); nav-form FAIL on one conviction of standing shell content, filed as RP-304 in this act's carriage (at 1440 in the nav-open state the rail and the drawer stand visible together). SCANNERS.md's Shell and Apparatus table is restated to the implemented truth in the same landing (the table now carries 13 legs including css-coverage, each row stating the form it runs in; component-roles and duplicate-labels state their standing source-form subsets with their rendered forms named unmechanized). The row moves open to implemented-unverified on this landing. Closing leg restated: a union gate or critic account over a promoted tree carrying the family, reading the three legs on that tree's captured evidence, with RP-304's conviction cured or read standing on that account; closure is the verifier's on that account. Closure (2026-12-25, on the combined account of the Union 3 re-cut gate and the checkpoint-046 re-cut two-state critic over the candidate at 20099b2; gate record cp046-gate-recut2-2026-12-25, critic record webapp-loop/union3-recut-two-state-critic-2026-12-25.md): the row closes on this account, as its closing leg states. The gate reads the family at its implemented values over this tree (chrome-membership 18 members PASS, nav-form 5 readings PASS, header-actions 76 buttons PASS), and the critic's account over the same tree reads the shell whole from the instance, the rendered chrome inventory on the face agreeing with the family's readings (17 destinations in six groups plus the identity line, the pack chip, Search, and Packs; the counts the rail carries are the served counts; no settings control in chrome). The family's convictions in this pass are the appearance findings F-D1 to F-D4, filed as their own rows (RP-311 to RP-314), not the family's implementation. Closed-verified. |
| RP-302 | Checkpoint grading never staffed the standing-face census the critic instance's cadence declares: the checkpoint-044 and checkpoint-045 critic passes were claim-set Challenge runs whose named legs carried no shell-apparatus leg, so the shell header's appearance and placement stood ungraded in both states at both checkpoints while State B read PASS whole | G | open | Filed by the critic-apparatus audit (2026-12-25; act record webapp-loop/critic-apparatus-audit-2026-12-25.md). Evidence: the instance declares a standing census at each checkpoint promotion; the union critic reports' named legs are register claims (the one header-adjacent leg, RP-261, graded the menu toggle's geometry and accessible name); the generic critic's census modules carry the legs that convict this case (control chrome extended; chrome membership) and its core states a delta or claim commission never substitutes for the standing-face census. Cure form: the standing-face census staffed as its own commission at each checkpoint promotion, or the checkpoint critic's contract carrying the shell apparatus as a named leg set in both states; a checkpoint report states the census standing on its face. Closing leg: the next checkpoint's grading carrying a standing-face census over the shell in both states, its findings filed as rows. |
| RP-303 | The critic instance carried no shell surface, two shipped classes missing from its taxonomy, and a wrong location for the flow-navigation design of record, so a run following the instance graded without the design and without a shell leg | G | closed-verified | Filed and cured in the same act by the critic-apparatus audit (2026-12-25; act record webapp-loop/critic-apparatus-audit-2026-12-25.md). Cure: the instance restated on transport branch critic-instance-restatement-2026-12-25 (commit 7a6ea16): the shell named as a graded surface with its checks (chrome membership against the settings boundary, the bar's forms at both widths, control appearance against the kit); the undefined-class and settings-in-chrome classes added to the taxonomy; the approved-design location cured to the design's single copy on the records branch, with the rework design's restatement named. Closing leg: the restatement landed on dev and a critic run's contract citing the shell surface from the instance. Landing (2026-12-25, the css-coverage act, dev 57a9f0d): the restatement stands on dev in its own commit, three edits and no more, its content verified against this row's account. The transport commit 7a6ea16 stands in no reachable store (not on origin; the audit lane's clone's branch of that name carries only its carriage commit), so the restatement was re-authored from the audit lane's own edit script, whose three asserted edits reproduce the account exactly on dev's standing instance file. The closing leg's first half stands; the row stays implemented-unverified on its second half, a critic run's contract citing the shell surface from the instance. SDS cure (2026-12-25, the sds-instance-cure act, dev c61ccfb): the landed instance itself drew two convictions at the next full gate reading, sds:living_dates (1) and sds:portability (1), both on its approved-design locations line, which carried three ISO dates (the records branch's name, the design file's dated name, the rework design's dated plan path) and a specific plan-file reference. The line is restated in generic form: the flow-navigation design named by title at its single copy on the records branch, in that branch's designs directory, and the frontend rework design named beside it in the programme's plan home; no date and no specific plan path stands, and the instance's substance (the shell as a graded surface with its checks, the two taxonomy classes, the cannot-reach form) stands whole, verified against the audit record's account of the three edits. Both legs read PASS over the cured tree (living_dates files=481 errors=0; portability files=866 errors=0); the full gate otherwise stands at its pristine-dev readings exactly (runners 56/63 and checks 72/79 against pristine 54/63 and 70/79 in the same unbuilt-clone form, the delta being the two cured legs), typecheck clean, unit 204 of 204. The row's state does not move: its closing leg's second half has not run. Closure (2026-12-25, the checkpoint-046 re-cut two-state critic over the candidate at 20099b2; record webapp-loop/union3-recut-two-state-critic-2026-12-25.md): the row closes on this account. The closing leg's second half stands satisfied: this run's contract cited the shell surface from the restated instance and graded it in both pack states and at phone width, from visually inspected screenshots: chrome membership against the settings boundary (the Settings surface carrying exactly the design's set, the polarity selection standing only on that surface, the header in both states carrying the identity line, the pack chip, Search, and Packs and nothing else, the destinations drawer rendering destinations only), the bar's forms at both widths, and control appearance against the kit (the header's Search and Packs in the kit's borderless toolbar form in every header screenshot; the RP-287-class defect the owner photographed at checkpoint-045 does not stand on this tree). The convictions the shell grading produced are F-D1 to F-D4, filed as their own rows (RP-311 to RP-314). Closed-verified. |
| RP-304 | At desktop width the shell stands two primary navigation regions at once: the topbar menu toggle opens the destinations drawer while the rail stands visible, so an intentional open at a rail width duplicates the standing region | G | closed-verified | Filed by the shell scanner family act (2026-12-25; act record webapp-loop/shell-scanner-family-act-2026-12-25.md), as the first conviction of the nav-form leg implemented under RP-301. Evidence: the leg's rendered reading over the cured dev tree's built artifact (evidence/nav-form.json, captured from dev at 6a68b21's build): at width 1440 in the nav-open state, two primary navigation regions stand visible, the rail at 208px and the drawer at 447px, each carrying the same 17 destination items; at 390 and 768 the rail stands display:none and the drawer alone stands in the open state, reading clean. The design's forms are the rail at desktop widths and the drawer at compact widths (flow-navigation design of record); the build stands the toggle, and with it the drawer, at every width. Cure form: the drawer and its toggle standing only where the rail does not (the compact form), or the drawer not rendering while the rail stands, in the shell's own form; the cure belongs to the shell line. Closing leg: the nav-form leg reading the cured tree's captured evidence with no rendered state standing two primary regions. Cross-point RP-301 (the leg that convicted it), RP-17 (the header placement family). Movement (2026-12-25, the RP-304 cure act, landed on dev at 87b0d15; lane record on workbench todo rp304-drawer-duplication): the cure stands executed at the shell's mode derivation, in the design's own form (flow-navigation design §3.3: a left rail standing open at desktop widths with no collapse form, and a compact bar plus drawer on phone). The shell now derives the below-desktop mode once in src/shell/App.tsx (useBelowDesktop, the standing matchMedia form of the two existing copies in Register and Triage, on the rail's own CSS boundary at 1279px), and the menu toggle and the destinations Drawer render only in that mode: at rail widths the rail stands alone and no drawer form stands, whatever the nav state; at compact widths the toggle and drawer stand as before. The leg was not tuned. Verification on the landed tree: fresh rendered evidence captured from the cured build (dist/tracker-app.html, 26,409,184 bytes) by the producer's own shellMeasure and section-9 loop, snapshots restated under evidence/ in the same landing; nav-form PASS (5 readings, item counts 17, no rendered state standing two primary regions; at 1440 no toggle stands, so no nav-open state is producible there), chrome-membership PASS (18 members; the toggle member stands at compact widths only), header-actions PASS (76 buttons, no full-size button on a header line). Rendered readings: at 1440 the rail stands alone with the grouped list, the topbar carrying identity, Search and Packs and no toggle; at 390 the drawer opens over the face with the same grouped list. Typecheck clean; test:unit 204 pass, 0 fail. The row moves open to implemented-unverified on this landing. Closing leg restated: a union gate or critic account over a promoted tree carrying the cure, reading the nav-form leg on that tree's captured evidence with no rendered state standing two primary regions; closure is the verifier's on that account. Closure (2026-12-25, the checkpoint-046 re-cut two-state critic over the candidate at 20099b2, with the Union 3 re-cut gate over the same tree; critic record webapp-loop/union3-recut-two-state-critic-2026-12-25.md, gate record cp046-gate-recut2-2026-12-25): the row closes on this account. The gate's nav-form leg reads PASS on fresh evidence (5 readings, no rendered state standing two primary regions), and the critic's screenshots read the cure at both widths: at 1440 no menu toggle stands in the header and no drawer form stands beside the rail (shots-a-header-desktop.png); at 390 the toggle stands, and behind it the drawer stands alone with the same grouped list (shots-a-compact-drawer.png). The duplication does not stand at either width. Closed-verified. |
| RP-305 | The vehicle configuration field does not stand on the Inspector: the served population carries configuration on the vehicle rows and no view code reads it, so the field both Union 2 passes read standing as its own Inspector field stands nowhere on the checkpoint-046 tree | G | closed-verified | Filed by the Union 3 two-state critic (2026-12-25; Challenge mode over the checkpoint-046 candidate at b9e9bbd; record webapp-loop/union3-two-state-critic-2026-12-25.md, finding F-C1), on MT-10's subject. Evidence: MT-HV-C-001 at the API carries configuration "GEP 6.5L / 4L80E / NV242", and both Union 2 passes read the configuration standing on the Inspector as its own field on their trees (971ecbe and 7f24aaf); on this tree the Inspector for MT-HV-C-001 renders System / On hand / Status / Media / Procedures on its Record segment and no configuration on any of its four segments, the Inspect model surface does not carry it, and no view code under src/ reads the item configuration field. The field was lost between the checkpoint-045 candidate and this one, in the interval holding the Register decomposition and the fix-round-to-dev composition (the structure family and the act that ported Register hunks into RegisterInspector.tsx). Cure form: restore the field's rendering in the Inspector's identity/record form. Closing leg: a critic or re-drive reading of the Inspector over a tree carrying the cure, the configuration standing as its own field. Cross-point MT-10 (its closing leg restated on the same account). Movement (2026-12-25, the F-C1 cure act, landed on dev at 88a98a2; carriage in the cp046-recut2 act): the cure stands executed in the CAGE carriage's form. The items schema of record gains configuration TEXT after cage (src/core/db.ts); both records zips stand rebuilt to that schema (the MT records pack 2e511ac4, parent 103ec371, its 60 platform values restated from the pack inventory seed by uid, every other table and every shared items column proven identical; the common records pack 5dbbc55d, parent 00da7ae1, no common seed row carrying a configuration, all 84 records in the absence class); the Register Inspector's Record segment renders Configuration as its own field after Part No. whenever the row carries it, and rows without it render no field. The loss mechanism stands grounded in the same act: on the checkpoint-045 tree the configuration string stood in the items table's part_number column, and the fix-round-to-dev recomposition restated the rows faithfully from the seed, where the value stands in the seed's own configuration field, into a table carrying no configuration column to receive it. Reading on the cured tree, API to face: the server serves MT-HV-C-001 with configuration \"GEP 6.5L / 4L80E / NV242\" (exactly 60 rows carry it), and the face drive over the built standalone artifact with the rebuilt records pack imported through the face's own act reads System / Configuration / On hand / Status on MT-HV-C-001's Inspector, no Configuration field on CL9-F144-11's Inspector, and no page errors; the app-stack proof through the database reads 5 of 5 (60 of 528 MT rows carry it, 0 of 84 common). Typecheck clean; test:unit 204 of 204 on that tree; pack-completeness and pack-layout PASS. The row moves open to implemented-unverified on this carriage. Closing leg restated: the successor critic's Inspector reading over the promoted tree carrying the cure, the configuration standing as its own field; closure is the verifier's on that account. Closure (2026-12-25, the checkpoint-046 re-cut two-state critic over the candidate at 20099b2; record webapp-loop/union3-recut-two-state-critic-2026-12-25.md): the row closes on this account. The Inspector reading over this tree, both limbs, screenshot-verified (shots-a-inspector-mthv001.png): MT-HV-C-001's Record segment renders System / Configuration / On hand / Status with the configuration standing as its own field in the form the Union 2 passes read, its value "GEP 6.5L / 4L80E / NV242" agreeing with the API's served row exactly (60 of 612 rows carry a configuration; this row is one); CL9-F144-11, which carries no configuration at the API, renders no Configuration field and no empty apparatus in its place. The F-C1 regression does not stand on this tree. Closed-verified. |
| RP-306 | The hosted document carries the publications corpus as base64 decoded eagerly at module load: the documents corpus is 15,525,692 of the checkpoint-046 document's 26,425,044 bytes (58.8%), paid in transfer, decode, and parse on every load whether or not any documents surface is opened | G | implemented-unverified | Filed by the perf attribution census (2026-12-25; act record webapp-loop/perf-attribution-census-2026-12-25.md), measured over the checkpoint-046 candidate at 20099b2. Evidence: the corpus stands as 10,922,142 B of raw text in 11,618,833 B of JSON, base64-embedded by build.mjs's virtual:pack-documents plugin (the bundle's longest base64 run, 15,525,692 B), and decoded at module load by the standing form (atob over the whole string, a per-byte Uint8Array loop, TextDecoder, JSON.parse) on the main thread. The candidate document totals 26,425,044 B identity and 6,721,597 B on the wire compressed, against the deployed checkpoint-045 document's 11,142,320 B identity and 3,389,592 B wire; under the census's phone profile (Fast 3G, 4x CPU) the candidate's Home stands content at 50.3 s cold and 42.4 s on a warm reload that transfers ~0 B. Cure form: the corpus leaves the document for a lazily fetched asset, fetched by the documents port on first use per pack or per manual (the corpus already stands as files under packs/*/documents/); the offline single-file target keeps its embedded form by its own design. Closing leg: a re-run of the perf census over a tree carrying the cure, the document's composition and the warm-reload readings standing at the cured values. Cure landed at dev a193610 (act record webapp-loop/perf-cures-1-4-2026-12-25.md): build.mjs collects the pack documents once for both targets; the hosted target carries the source_manuals catalogue only and marks each pack lazy, the offline single-file target embedding the corpus whole as before; the documents port fetches a lazy pack's texts on first use, per manual file, cache-first through the asset cache, and builds the corpus when they land, Media and the Register Inspector stating the load in the kit's forms. Readings over the cured tree in the census's harness and profile: the hosted document stands at 10,959,719 B identity and 3,214,269 B on the wire (3,189,878 B measured per cold load) against the census's 26,425,044 and 6,721,597, the corpus's base64 run gone and the remaining runs at the census's own values; Home cold content 32.8 to 41.5 s across three runs against 50.3 s, Home warm content 28.0 s against 42.4 s with its longtask residual the still-embedded mass at RP-308; the documents legs driven before and after read identical on every leg (11 documents; "ball joint" at 48 passages in 11 publications with the four tasks on top; Procedures (5) on CL9-F144-11 with para 6-26's text whole). The row stands implemented-unverified: its closing leg (the perf census re-run over the promoted tree) has not run. |
| RP-307 | Pack mount fetches the pack's whole asset-pack zip and hashes every carried payload on ingest: 104,191,764 B for motor-t, fetched by fetch() at mount on every cache-cold session, then unzipped with a SHA-256 pass over every payload before any payload can render | G | implemented-unverified | Filed by the perf attribution census (2026-12-25; act record webapp-loop/perf-attribution-census-2026-12-25.md). Evidence: src/core/store.ts standAssetPayloads fetches packs/<pack>/asset-pack-<pack>.zip whole into an arrayBuffer on mount and ingestAssetPack SHA-256-hashes every carried payload into the asset cache. Probed in isolation (Register, loopback network unthrottled, 4x CPU): the fetch's first byte arrived 134.3 s into the load (it starts after the document parse and records mount), 104,191,764 B received by 157.2 s, and ingest ran as a single 54.3 s longtask inside a 240 s window holding 191.5 s of longtask; at the Fast 3G profile rate the transfer alone is ~8.7 minutes, and the fetch stands in the request list of every records-mounting route's cold load. A second load in the same browser profile fetched no zip (the asset cache stood populated): the cost is cache-cold, which is every first visit and every visit after a cache eviction or a pack-lineage change. Cure form: payloads served per file under /packs/ (they already stand extracted in the hosted tree) and fetched by the media port as surfaces render them, the manifest hash verified on use; the mount-time whole-zip fetch and its hash-every-payload ingest are removed, and the import act's zip path stands for the offline target. Closing leg: a re-run of the perf census over a tree carrying the cure, a cache-cold data-face load standing with no whole-zip fetch in its request list and no ingest longtask in its profile. Cure landed on dev at 98c1396 (2026-12-25; workbench todo perf-cure-payload-carriage): the whole-zip mount fetch and its ingest are removed from the mount path; the hosted build derives a served payload index per pack from its asset pack (packs/<pack>/asset-payloads.json: storage key to served path and the manifest's declared hash; a payload's served path is the tree file its content hash names, cross-pack source paths resolved in the same pass, any member no tree file carries extracted from the archive at its member path; the asset pack is read as fetched state standing in the tree, never assumed tracked, per the owner's zip-home ruling), and the store fetches payloads per file on use through the payloadFor seam (the seam of record: TrackerStore.payloadFor/assetUrl over the AssetCache adapter in src/core/assets.ts; no consumer names the served path form), verifying each fetched payload against the declared hash before it is cached or returned, a mismatch refused and never cached; the index is read once on first use, never at mount, and missingAssets reads through it. The import act's zip path (loadAssetPack/ingestAssetPack) stands whole for the offline target. Readings over the cured tree in the census harness's form (phone profile, Fast 3G + 4x CPU, cache-cold fresh profile; probe home ~/workspace/perf-cure-payload-verify/): zero asset-pack zip requests across the Register mount and the Media open; the mount's only /packs/ traffic was the three closure payload indexes (motor-t, common, generic-structures, ~350 KB in place of the 104,191,764 B zip); the Register stood and a Media open fetched exactly its one plate payload (the F144 front-suspension SVG) and rendered it; no ingest longtask stands, the ingest's input never arriving (the longtask mass that remains on this host is the document decode, RP-308's class). A corrupted-payload A/B convicted hash-on-use: the same payload served with appended bytes was fetched and refused, never rendered (0 blob images against the clean serve's 1). Index derivation verified whole: 1,490 entries across the four packs (common 96, eaf 301, generic-structures 101, motor-t 992 = 645 carried + 347 archive members beside the carried set), every entry's served file hash-equal to its declared hash, zero extraction fallbacks. Typecheck clean, test:unit 208/208, test:db and test:workstate ALL PASS, manifest parity PASS, pack-completeness PASS, pack-layout at its standing notices. The row stands implemented-unverified: its closing leg (the perf census re-run, RP-310's act after cures 1 to 3) has not run. Carriage M1/M2 account (2026-12-25; act record webapp-loop/carriage-m1-m2-2026-12-25.md): the cure's index home and served form move to the adopted payload carriage design's form (design of record .plans/2026-12-25-payload-carriage-design.md, acts M1 and M2, landed on dev at c9f82cc and 0785709): the carriage index is derived server-side at read time from the pack's asset pack and served through the API (GET /api/carriage in the standing pack_id form), each entry carrying its object URL in the content-addressed form of the design's D-1 (packs/<pack-id>/<2-hex>/<sha256>.<ext>); the store's resolution stands as this row's cure states it (AssetCache first, per-payload fetch on use, hash verified through sha256Hex before caching or return, a mismatch refused and never cached), reading the API index on the hosted-web target only and never at mount. Publication and carriage scope is motor-t and common (the owner's adoption refinement): a pack outside the scope answers 404 CARRIAGE_NOT_IN_SCOPE and contributes no served payloads, its payloads standing by the import act; the 12 cross-pack payloads motor-t binds from common's tree stand in motor-t's index at motor-t-prefixed object URLs, verified by name in the act record. The build's static derivation of asset-payloads.json and its copy of the pack trees into dist-hosted retire: the hash-addressed static bridge emits each in-scope pack's payloads at their object paths from its asset pack, hash-verified at emission, and the bridge retires at the design's M7 cutover for the published packs (the M3 publication stands in the public store ahead of it). Readings over the landed tree (probe home ~/workspace/carriage-m1-m2-verify/): index, manifest, and bridge in whole agreement for both in-scope packs (motor-t 992 = 645 carried + 347 archive members, common 96; declaration mismatches 0, bridge objects missing 0, hash or size mismatches 0; all 1,088 bridge objects hash-verified against their own paths); eaf and generic-structures read 404 CARRIAGE_NOT_IN_SCOPE at the API; a seeded-profile drive with a cold AssetCache shows the Register mount fetching no zip, no carriage index, and no payload object, and a Media open reading the closure indexes (motor-t 200, common 200, generic-structures 404) and fetching exactly its one plate payload from its object path and rendering it, the corrupted-object A/B fetching the tampered plate object and refusing it on hash, never rendered (0 blob images against the clean serve's 1). The carriage-form leg (act M6) reads PASS over the built tree (0 asset-pack zips under the served tree, the client census clean over 206 files, 0 static indexes standing in the server-derivation form the leg provides for); the document-weight-budget leg reads FAIL at its standing values (hosted document 11,067,078 B against the 2,000,000 B budget; the starter records, media mappings, and embedded meshes families retire under later acts, outside M1/M2's scope). Typecheck clean, test:unit 209/209, test:db and test:workstate ALL PASS, manifest parity PASS over 4 packs on the landed tree. The row does not move: its closing leg stands as stated above. |
| RP-308 | Every load of the hosted face decodes and parses about 25 MB of embedded base64 data on the main thread before any face stands: the bundle's data modules all ride the one form (base64 string, atob, per-byte loop, JSON.parse at module load), so warm reloads that transfer ~0 B still stand blocked for tens of seconds and input queues behind the saturated main thread | G | open | Filed by the perf attribution census (2026-12-25; act record webapp-loop/perf-attribution-census-2026-12-25.md), the class beyond the corpus instance at RP-306. Evidence: of the checkpoint-046 document's 26,425,044 B, ~1.3 MB is application code and CSS; the rest is embedded data in the one decode form (media mappings 5,267,648 B, starter records 2,432,796 B — the zips base64-encoded and the map JSON base64-encoded again, 1,368,417 B of zips carried in 2,432,796 B — embedded meshes 557,024 B, the spatial and MMP modules the remainder). Warm reloads under the phone profile (Fast 3G, 4x CPU, ~0 B transferred): Home content 42.4 s with 20.3 s of longtask, Media content 204.9 s with 184.0 s; DOM Content Loaded stands at 47 to 54 s on every route. Interactions on the loaded face: typing ten characters into Register search took 6,004 ms of wall for the keystrokes, results standing at 6,192 ms; opening the Inspector took 8,215 ms; opening a media item 10,103 ms. A CPU 1x control still reads Register content at 91.9 s with 63.9 s of longtask, so the mass is the work, not the throttle. Cure form: the embedded data modules load with the destinations that use them (per-destination chunks in the hosted target; the starter records single-encoded), the initial document carrying code and the shell's own data; records mount becomes an explicit load on the faces that need it. Closing leg: a re-run of the perf census over a tree carrying the cure, warm-reload and interaction readings standing at the cured values. Cross-point RP-306 (the corpus instance of this form). |
| RP-309 | /favicon.ico returns the whole application document on production: the SPA rewrite serves index.html for the icon path, so a fresh browser visit downloads the document a second time as its icon | G | implemented-unverified | Filed by the perf attribution census (2026-12-25; act record webapp-loop/perf-attribution-census-2026-12-25.md). Evidence, read on the deployed face by curl: GET https://usmc-tracker.vercel.app/favicon.ico returns 200 with content-type text/html and 11,142,320 B identity (3,389,592 B compressed), byte-equal in size to GET / on the same face; vercel.json's rewrite sends every non-api, non-packs path to /index.html and no icon file stands in the hosted tree. Cure form: an icon file stands in the hosted tree (or an explicit empty response stands at the path) and the rewrite excludes it. Closing leg: a curl reading of the cured face, /favicon.ico returning an icon payload (or the stated empty form) at icon size, and GET / unchanged. Cure landed at dev a193610 (act record webapp-loop/perf-cures-1-4-2026-12-25.md): assets/favicon.ico (4,286 B, a real 32x32 icon) stands in the repo, the build emits it at the output root for both targets with the document's head naming it, and vercel.json's rewrite excludes favicon.ico beside api/ and packs/. Read on the cured tree served in the census harness's form: GET /favicon.ico answers 200 with the asset's 4,286 B byte-identical, where the same tree before the cure answered the whole 26,425,044 B document; GET / answers the document unchanged in form. The row stands implemented-unverified: its closing leg is restated as the curl reading of the deployed face after the next promotion. |
| RP-310 | The media face carries a mount and render longtask mass beyond the shared embedded-data decode mass: on a warm reload its main thread stands saturated far past every other face on the same decode base, and the mass is not yet separated between mappings processing and grid render | G | open | Filed by the perf attribution census (2026-12-25; act record webapp-loop/perf-attribution-census-2026-12-25.md). Evidence (checkpoint-046 candidate at 20099b2, phone profile Fast 3G + 4x CPU, warm reloads transferring ~0 B): Media's longtask total stands at 184.0 s against Home's 20.3 s and Register's 84.5 s on the same document decode; its cold load's content marker never stood inside 120 s; six 1200px grid scrolls took 4,306 ms of wall with 2,181 ms of longtask across 20 tasks, and opening the first media item took 10,103 ms. The media mappings module is the bundle's second-largest embedded payload (5,267,648 B of base64 over 3,950,734 B of JSON, 17k mappings) and the grid renders no <img> elements, its faces standing as inline SVG/canvas. Cure form: after RP-306 to RP-308 land, the residual is profiled and cured at its mechanism (mappings processing and grid render the named suspects; this census does not separate them and no cure is priced from an unseparated mass). Closing leg: the perf census re-run over the cured tree, the media face's warm longtask total standing in the other faces' band. |
| RP-311 | The destnav active state renders the current destination's name white on the Home card's white ground, and the destination count keeps its slate color against the active fill on the rail and drawer rows | G | open | Filed by the checkpoint-046 re-cut two-state critic (2026-12-25; Challenge mode over the candidate at 20099b2; record webapp-loop/union3-recut-two-state-critic-2026-12-25.md, finding F-D1). Evidence: on the Home face, the destination card for the current destination renders only its count ("69") on the face; the name stands in the DOM and not on the rendered card (screenshot shots-a-home-card69.png, a clipped capture of the card alone; the same form at 390 in shots-a-compact-bar.png; in State B the card stands wholly blank, no name and no count). Source-grade observation recorded with the finding: the card and the rail row share the destnav item form; its active state turns the name's color to white (rgb 255,255,255) for the rail's blue fill, and the card carries no fill, so the name renders white on the card's white ground; the count element carries no active-state color at all and keeps its slate (rgb 70,83,102) against the blue fill on the active rail row and the drawer's active row, readable in neither screenshot at the label's contrast (shots-a-header-desktop.png, shots-a-compact-drawer.png). Class: the appearance family, a state rule standing without its ground, the undefined-class class's sibling (RP-300). Cure form: the active state carries its ground in both forms (the card takes the fill, or the card's active name takes a standing color), and the count gains an active-state color on the filled forms. Closing leg: a critic or re-drive reading over a tree carrying the cure, screenshots looked at, the current destination's name and count standing readable on the card and on the filled forms, in both states. Cross-point RP-300, RP-301. |
| RP-312 | The Packs panel's Switch buttons wrap their labels mid-word at the panel's standing desktop width | G | open | Filed by the checkpoint-046 re-cut two-state critic (2026-12-25; Challenge mode over the candidate at 20099b2; record webapp-loop/union3-recut-two-state-critic-2026-12-25.md, finding F-D2). Evidence: each Switch button in the pack table renders "Switc" over "h" (screenshots shots-a-packs-drawer.png, shots-b-packs-panel-final.png); the button is too narrow for its label at the panel's standing desktop width. At 390 the same panel gives the buttons room and the labels stand whole (shots-b-standalone-register-390.png), so the defect is the desktop panel's sizing, not the label. Class: the never-truncate rule for button labels, cured by sizing and layout, never by prose beside them. Cure form: widen the action column or the button so the label stands on one line at the panel's standing width. Closing leg: a critic or re-drive reading over a tree carrying the cure, screenshots looked at, the Switch labels standing whole at the panel's desktop width. |
| RP-313 | The phone compact bar does not carry the current destination's name on its face, against the flow design's phone form | G | open | Filed by the checkpoint-046 re-cut two-state critic (2026-12-25; Challenge mode over the candidate at 20099b2; record webapp-loop/union3-recut-two-state-critic-2026-12-25.md, finding F-D3). Evidence: at 390 the bar carries the menu toggle, the population identity name, and the pack chip with Search and Packs (screenshot shots-a-compact-bar.png); the current destination's name stands only in the toggle's accessible name ("Menu, current destination Home") and in the drawer's active row behind the open. The design tension is named on the finding: the flow design's phone form (§3.3) states the compact bar carries the current destination's name and one open, and its §2 makes the identity line permanent with the population's name; on desktop both stand (the identity line plus the rail's active row), while at phone width the bar is the only standing chrome and the destination's name is not on it. Cure form: the bar carries the destination's name beside the open, in the design's reconciliation of the two statements. Closing leg: a critic or re-drive reading over a tree carrying the cure, screenshots looked at, the destination's name standing on the compact bar's face at phone width. Cross-point RP-301. |
| RP-314 | The Packs panel solicits the operator write token at its head, ahead of any act, in both pack states | G | open | Filed by the checkpoint-046 re-cut two-state critic (2026-12-25; Challenge mode over the candidate at 20099b2; record webapp-loop/union3-recut-two-state-critic-2026-12-25.md, finding F-D4), charged to both states' shell family and filed once. Evidence: the panel's head carries the "Operator write token" field ("Write token for this deployment"; "Presented only on board writes. A guarded deployment refuses a write without it.") above the pack table in State A (screenshot shots-a-packs-drawer.png) and in the no-pack state (shots-b-packs-panel-final.png). The flow design (§3.6) places solicitation at the act that uses the value (the operator stamp at the settings surface and at the export act); the token is not the operator stamp, and the design names no panel-head home for it; the field's own line states its use is at board writes, which is where its solicitation belongs. Recorded on this face, not convicted: in the no-pack state the panel carries the full management form (pack table, storage detail, export and unload acts standing disabled) where the first-run form adopted at the design's §2 stands the import acts alone with no operator field solicited ahead of any act; the disabled acts read honestly as disabled, and that limb is recorded, not convicted. Two further observations stand recorded with the finding, unfiled: a bare "?" glyph beside the mounted pack's line in both states, unexplained on the face; and the hosted form's header carrying an "Offline" badge beside Packs in both states on the pass's local serve, a served state element the pass did not grade. Cure form: the token is solicited at the write acts it gates (or on the settings surface), and the no-pack panel takes the first-run form. Closing leg: a critic or re-drive reading over a tree carrying the cure, screenshots looked at, the panel's head in both states carrying no solicitation ahead of any act and the no-pack panel standing in the first-run form. Cross-point RP-303, RP-17. |
| RP-128 | MediaMappingsTab, pack status badge: The failure string stands (the operator needs it); the success detail is internal narration | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Failure badge stands; success collapses to Pack loaded — {n} assets Source: own-kit. Price: 1. Leg: decidable — #/ops media, pack loaded, 390px: success badge text ≤ 6 words. Reconciliation (2026-12-22, OH-01-W2-WRAPUP candidate tree): the candidate manifest's RP-128-P11 reopening form is not adopted under the pass-14 registrar decision; no regression evidence stands in the tree against the pass-12 promoted closure of this ID's filing row, and this census row stands as filed. Disambiguation (2026-12-23, the master plan's Step 2 accounting cure; registrar decision 1, left open by the fourteenth pass, taken in that act): the bare ID stands for this census row; the pass-11 filing row of the same number carries the -P11 suffix (RP-128-P11), closed-verified, standing above in this section. Execution (2026-12-24, OH-04, landed on dev at 1c6770a): success collapses to 'Pack loaded — {n} assets'; the failure detail stands. Closure awaits Union 2's gate account and two-state critic. |
| RP-129 | MediaMappingsTab By Asset, asset detail KV: Internal metadata on the face, wholesale; hash and pack as operator data | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: KV keeps: Title, Shows (linked entities), State as a stand-in badge where applicable. Hash/pack/grade/BLOB rows retire Source: seed-F (stand-in on its face). Price: 1. Leg: decidable — #/ops media, asset selected, 390px: detail contains no /SHA-256\|BLOB\|source_pack\|rendition/. Reconciliation (2026-12-22, OH-01-W2-WRAPUP candidate tree): the candidate manifest's RP-129-P11 reopening form is not adopted under the pass-14 registrar decision; no regression evidence stands in the tree against the pass-12 promoted closure of this ID's filing row, and this census row stands as filed. Disambiguation (2026-12-23, the master plan's Step 2 accounting cure; registrar decision 1, left open by the fourteenth pass, taken in that act): the bare ID stands for this census row; the pass-11 filing row of the same number carries the -P11 suffix (RP-129-P11), closed-verified, standing above in this section. Execution (2026-12-24, OH-04, landed on dev at 1c6770a): on the successor form, stated: no asset-detail KV and no asset list rows stand; the asset's face is its title, its mappings table, and its viewer page, with hash, pack, and grade narration standing nowhere on the surface in internal form. Closure awaits Union 2's gate account and two-state critic. |
| RP-130 | MediaMappingsTab By Asset, linked entities list: Identifiers joined into strings; region coordinates as raw numbers (mapping internals) | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Button = entity label + relation word; the region shows on the image as the hotspot (MediaViewer already draws it), never as coordinates Source: own-kit (+ the viewer's designed state). Price: 1. Leg: decidable — #/ops media, asset selected, 390px: the linked list contains no coordinate string. Reconciliation (2026-12-22, OH-01-W2-WRAPUP candidate tree): the candidate manifest's RP-130-P11 reopening form is not adopted under the pass-14 registrar decision; no regression evidence stands in the tree against the pass-12 promoted closure of this ID's filing row, and this census row stands as filed. Disambiguation (2026-12-23, the master plan's Step 2 accounting cure; registrar decision 1, left open by the fourteenth pass, taken in that act): the bare ID stands for this census row; the pass-11 filing row of the same number carries the -P11 suffix (RP-130-P11), closed-verified, standing above in this section. Execution (2026-12-24, OH-04, landed on dev at 1c6770a): mapping rows are entity label plus relation word and act on the entity; the region stands on the image as its named point, never as coordinates. Closure awaits Union 2's gate account and two-state critic. |
| RP-131 | MediaMappingsTab By Asset, asset list rows: An ID as the row title; internal grade/hash meta; a raw stand-in token as a badge | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Row title = asset title; badge = Stand-in where applicable, else the rendition state in words; the meta line retires Source: own-kit (Badge). Price: 1. Leg: decidable — #/ops media, 390px: row title is not an asset ID; no /SHA-256/ in the list. Reconciliation (2026-12-22, OH-01-W2-WRAPUP candidate tree): the candidate manifest's RP-131-P11 reopening form is not adopted under the pass-14 registrar decision; no regression evidence stands in the tree against the pass-12 promoted closure of this ID's filing row, and this census row stands as filed. Disambiguation (2026-12-23, the master plan's Step 2 accounting cure; registrar decision 1, left open by the fourteenth pass, taken in that act): the bare ID stands for this census row; the pass-11 filing row of the same number carries the -P11 suffix (RP-131-P11), closed-verified, standing above in this section. Execution (2026-12-24, OH-04, landed on dev at 1c6770a): on the successor form, stated: no asset list rows stand; the asset's face is its title, its mappings table, and its viewer page, with hash, pack, and grade narration standing nowhere on the surface in internal form. Closure awaits Union 2's gate account and two-state critic. |
| RP-132 | MediaMappingsTab By Entity, entity list rows: Identifiers joined into strings; a kind code raw | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Row = the entity label where the port serves one, else the ID; sub = linked asset titles count only. Label availability in the port is unverified from these files, priced open Source: priced-open. Price: 1. Leg: decidable — #/ops media, By Entity, 390px: no row sub is a dot-joined relation string. Reconciliation (2026-12-22, OH-01-W2-WRAPUP candidate tree): the candidate manifest's RP-132-P11 reopening form is not adopted under the pass-14 registrar decision; no regression evidence stands in the tree against the pass-12 promoted closure of this ID's filing row, and this census row stands as filed. Disambiguation (2026-12-23, the master plan's Step 2 accounting cure; registrar decision 1, left open by the fourteenth pass, taken in that act): the bare ID stands for this census row; the pass-11 filing row of the same number carries the -P11 suffix (RP-132-P11), closed-verified, standing above in this section. Execution (2026-12-24, OH-04, landed on dev at 1c6770a): on the successor form, stated: the by-entity direction stands as the entity index (the row is the entity label; an entity's assets are title plus relation word, the state in words, no grade parenthetical). Closure awaits Union 2's gate account and two-state critic. |
| RP-133 | MediaMappingsTab By Entity, artifacts linked detail: An ID in the heading; a grade parenthetical internal | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Head = entity label/ID once; rows = asset title + relation word; grade only as a stand-in badge Source: own-kit. Price: 1. Leg: decidable — #/ops media, entity selected, 390px: rows contain asset titles and no grade parenthetical. Execution (2026-12-24, OH-04, landed on dev at 1c6770a): on the successor form, stated: the by-entity direction stands as the entity index (the row is the entity label; an entity's assets are title plus relation word, the state in words, no grade parenthetical). Closure awaits Union 2's gate account and two-state critic. |
| RP-134 | MediaMappingsTab Gaps, intro line: Explanation where state belongs | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Retire; the table speaks. No seed form names this line Source: priced-open. Price: 0.25 retire. Leg: decidable — #/ops media, gaps mode, 390px: no intro paragraph. Execution (2026-12-24, OH-04, landed on dev at 1c6770a): on this act's census: no intro paragraph stands over the successor gaps table. Cured by the rework before this act, read on this act's census. Closure awaits Union 2's gate account and two-state critic. |
| RP-135 | MediaMappingsTab Gaps, gaps table reason badge: The table is the designed form for gaps and stands; the reason badge is internal vocabulary | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Reason badge label-mapped to operator words (No photo, No plate, …). The map's home is priced open with RP-120 Source: priced-open. Price: 1. Leg: decidable — #/ops media, gaps mode, 390px: table rows = coverageGaps count; no badge matches /_/. Execution (2026-12-24, OH-04, landed on dev at 1c6770a): gap reasons are label-mapped through the label home; no underscored token stands. Closure awaits Union 2's gate account and two-state critic. |
| RP-136 | MediaMappingsTab, mobile Drawer viewer state: An ID in the drawer title; the drawer form itself stands | G | closed-other | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Title = asset title only Source: own-kit. Price: 1. Leg: decidable — #/ops media, entity link tapped, 390px: drawer open with viewer; title contains no asset ID. Closure (2026-12-24, OH-04 carriage, on the act record's evidence): closed-other (superseded) — the drawer form stands nowhere on the successor surface; entity acts navigate by route, and no ID stands in a drawer title because no drawer stands. |
| RP-137 | GroupedFamilyAccordion, toolbar zip chip: Internal provenance narrated; the counts stand | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Drop the zip chip; counts stand Source: own-kit. Price: 0.25 retire. Leg: decidable — #/spatial, Q4, zip hydrated, 390px: no text /Q5 .zip live/. |
| RP-138 | GroupedFamilyAccordion, family row (collapsed): The kit breakdown joined into a string; delta is internal vocabulary for unreturned | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Kits as separate chips/elements; the count word = unreturned Source: seed-F (T5 Shadow Board). Price: 1. Leg: decidable — #/spatial, 390px: family row contains no /delta/; kit values are separate elements. |
| RP-139 | GroupedFamilyAccordion, panel head (expanded): Internal metadata (mesh stats, PAR-12 count) on the face | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Head = family name + Inspect Archetype; stats retire Source: cured-F. Price: 1. Leg: decidable — #/spatial, family expanded, 390px: panel head contains no /PAR-12\|\dv \//. |
| RP-140 | GroupedFamilyAccordion, instance matrix table: An unset field standing (— for no etched ID); raw status strings served unmapped | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: The unset etched cell renders empty; status through StatusDot + a mapped word Source: own-kit. Price: 1. Leg: decidable — #/spatial, family expanded, 390px: no cell text is exactly —; status cells contain a StatusDot. |
| RP-141 | MroTriageCockpit, pick-path strip status message: Internal interaction state narrated; instruction in the idle value | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: The strip stands; the message slot shows only act outcomes that change data; the idle value is empty Source: own-kit. Price: 1. Leg: decidable — #/spatial, cockpit idle, 390px: status message empty, no /\[j\/k\]/. |
| RP-142 | MroTriageCockpit, queue rows: The sub joins three identifiers into one string; each is a distinct fact the operator scans for | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Sub becomes three separate elements (etched, zone, status badge) Source: own-kit (Badge). Price: 1. Leg: decidable — #/spatial, 390px: row sub facts are separate elements; status is a badge. |
| RP-143 | MroTriageCockpit, instant peek pane: Two identifiers joined in one value cell | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Item and Etched split into two KV rows Source: cured-F (work-zone form). Price: 1. Leg: decidable — #/spatial, row selected, 390px: peek names the selected item; no unselected-item panel stands. |
| RP-144 | MroTriageCockpit, peek collapsed state: A hotkey instruction in the label | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Label = Show Peek Source: own-kit. Price: 1. Leg: decidable — #/spatial, peek hidden, 390px: reopen button present without (Space). |
| RP-145 | MroTriageCockpit, P-485 diff drawer: Before/After values are raw joined strings in storage shape | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Before/After as two KV rows each (Location, Status) with the changed value highlighted — a diff form, not a string pair Source: specimen (SaaS console diff form). Price: 2. Leg: decidable — #/spatial, P-485 open, 390px: drawer shows Location and Status as separate rows; no /LOC:.*STAT:/ string. |
| RP-146 | MediaViewer, header grade badges row: The stand-in badge is required on its face but served as a raw token; the NVG note stands permanently and is false in DAY; the token count is internal metadata | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Stand-in badge label = Stand-in photo / Provisional proxy (Badge, words); the NVG note renders only under NVG polarity; the token badge retires; figure/section badges stand Source: seed-F (stand-in on its face) + own-kit. Price: 1. Leg: decidable — viewer, stand-in page, DAY, 390px: badge text is Stand-in photo; no NVG note; no /selectable tokens/. Execution (2026-12-24, OH-04, landed on dev at 1c6770a): stand-in badges stand in words (Stand-in photo, Provisional proxy); the token-count badge is retired; the NVG note stood polarity-gated. Closure awaits Union 2's gate account and two-state critic. |
| RP-147 | MediaViewer, hotspot labels: An identifier joined into a string, served on the image face | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Hotspot label = the entity label (the port serves it in the mapping data); the relation word stands as a badge in the linked list, not on the image. Label availability via viewer props unverified, priced open Source: priced-open. Price: 2. Leg: decidable — viewer, loaded page with regions, 390px: hotspot labels contain no /:/ joined ID string. Execution (2026-12-24, OH-04, landed on dev at 1c6770a): hotspot labels are the port's entity labels; the relation word stands in the linked list's Relation column, not on the image. Closure awaits Union 2's gate account and two-state critic. |
| RP-148 | MediaViewer, unloaded-pack wireframe banner: The degraded form stands; the banner hash is internal metadata on the face | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Banner = Media pack not loaded + Load button; the hash retires Source: seed-F (the ladder's floor; stand-in honesty). Price: 1. Leg: decidable — viewer, no pack, 390px: wireframe + Load button present; banner contains no /SHA-256/. Execution (2026-12-24, OH-04, landed on dev at 1c6770a): no hash stands on the wireframe; the load act stands on the surface's filter bar and the empty state's button rather than inside the wireframe, stated against the alternative's letter. Closure awaits Union 2's gate account and two-state critic. |
| RP-149 | MediaViewer, keyboard hints footer + lightbox toolbar: Instruction where state belongs, standing on a phone surface; an ID joined into the lightbox toolbar string (the modal title itself stands) | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Footer retires on touch/phone and moves into the header HelpPopover form on desktop; lightbox toolbar = title only Source: cured-F (footer); own-kit (toolbar). Price: 0.25 retire (footer) / 1 (toolbar). Leg: decidable — viewer, 390px: .ui-mv-hints not displayed; lightbox open: toolbar contains no page ID string. Execution (2026-12-24, OH-04, landed on dev at 1c6770a): the lightbox toolbar carries the title only; the footer leg stood cured in the standing CSS (the hints footer is display:none at phone widths), read on this act's census. Closure awaits Union 2's gate account and two-state critic. |
| RP-150 | Custody, header subtitle: Internal metadata on the face; identifiers joined into strings | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Backend name struck; population as a heading element, loaner and snapshot counts as separate state items Source: seed-G (the A3/A4 face carries custody state, not the adapter). Price: 1. Leg: decidable — #/custody, loaded, 390px: no element text contains "StorageAdapter"; counts are separate elements. |
| RP-151 | Custody, not-loaded state: Instruction where state belongs | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: EmptyStrip naming the absent pack as state only Source: own-kit (EmptyStrip). Price: 1. Leg: decidable — #/custody, no pack, 390px: strip text names the pack state and contains no imperative verb. |
| RP-152 | Custody, action banner: Internal state narrated as operator text | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Outcome as a state item on the affected row (a returned/flagged badge); the banner retires Source: own-kit (Badge/StatusDot). Price: 1. Leg: decidable — #/custody, after a return, 390px: the loaner row carries a Returned badge; no banner element exists. |
| RP-153 | Custody, Quick Check-Out form: Identifiers joined into strings; instruction where state belongs | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Crib-terminal form: item ID and nomenclature as separate elements per option row; required shown as the field's state marker Source: seed-F (T2 Crib Terminal). Price: 2. Leg: decidable — #/custody, loaners tab, 390px: select option text does not join ID and name with /—/ in one node. |
| RP-154 | Custody, CAL-overdue lockout (opened state): The blocked state narrated as banner prose; the blocker buried in the form | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Blocked-closeout form: the hold as a row carrying item, cal due date, and blocker (waiver) as separate elements Source: seed-F (T23 Blocked Closeout). Price: 2. Leg: decidable — #/custody, cal-overdue item selected, 390px: the hold row carries date and blocker as separate elements. |
| RP-155 | Custody, loaners header + toggle: A count joined into the control label; two views conflated in one button | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: SectionTabs for Unreturned / All Events, the count as a Badge on each tab Source: own-kit (SectionTabs, Badge). Price: 1. Leg: decidable — #/custody, loaded, 390px: two tab elements exist; neither tab label contains a parenthesised count. |
| RP-156 | Custody, loaner row: Identifiers joined into strings | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: The A3+A4 seed form restored: borrower, elapsed, bay as separate elements in the row Source: seed-G (A3+A4 custody loaners). Price: 1. Leg: decidable — #/custody, loaded, 390px: each loaner row has ≥3 distinct meta elements, none containing "·". |
| RP-157 | Custody, All Events variant: Internal vocabulary served raw; identifiers joined | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Event rows with kind as a display-ready state badge, note as its own element Source: seed-G (A4 custody event face). Price: 1. Leg: decidable — #/custody, All Events on, 390px: no row text matches /^RETURNED ·/; kind appears as a badge element. |
| RP-158 | Custody, Capture Snapshot form: Unset fields standing (placeholder as the only label) | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Turnover form with labelled fields, per the A3 diff form Source: seed-G (A3 shift turnover). Price: 1. Leg: decidable — #/custody, turnover tab, 390px: every input has an associated visible label element. |
| RP-159 | Custody, Previous Turnover card: Identifiers joined into strings; a raw timestamp as display | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Diff card: from/to as separate elements, timestamp display-ready, snapshot ID struck Source: seed-G (A3 turnover diff). Price: 1. Leg: decidable — #/custody, turnover with snapshot, 390px: no element contains "→" joining the shift pair; no text ends in "Z". |
| RP-160 | Custody, Current State KV: Data as a raw list; a delta without its two terms | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Diff table: previous, current, delta as three columns per measure Source: seed-G (A3 turnover diff). Price: 2. Leg: decidable — #/custody, turnover, 390px: the diff display has separate previous/current/delta elements per measure. |
| RP-161 | Custody, Live Diff lists: Identifiers joined into strings; data as a prose dump | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: One row per changed item: ID, borrower/note as separate elements Source: seed-G (A3 turnover diff). Price: 1. Leg: decidable — #/custody, turnover with diff, 390px: diff items are list items, none containing ", " joining two item IDs. |
| RP-162 | Custody, print-only hand-receipt block: Internal metadata on the print face; a truncated identifier as display | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Binder face per seed: population and status as separate lines, pack ID struck; signature lines stand as the form's own fields Source: seed-G (A3 print binder). Price: 1. Leg: decidable — #/custody, turnover, print emulation, 390px: print block contains no "…" truncated ID and no "·"-joined meta line. |
| RP-163 | Triage, not-loaded state: Instruction where state belongs | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: EmptyStrip naming the absent pack as state Source: own-kit (EmptyStrip). Price: 1. Leg: decidable — #/triage, no pack, 390px: empty element present; text contains no imperative. |
| RP-164 | Triage, header subtitle: Internal metadata on the face; internal state narrated | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Counts only, as separate state items; adapter/mutation text struck Source: seed-G (A1 inbox face). Price: 1. Leg: decidable — #/triage, loaded, 390px: header contains neither "StorageAdapter" nor "SQLite". |
| RP-165 | Triage, status strip: The strip as joined label:count chips; the last action narrated with raw IDs | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Strip reduced to state items (dot + count per status); the last action as the queue row's own badge Source: cured-F (Lane D status-strip cure). Price: 1. Leg: decidable — #/triage, after an action, 390px: no toast contains "→"; each status is a separate element with its count. |
| RP-166 | Triage, queue panel meta line: Instruction where state belongs | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: The key map struck from the face; the keyboard model remains behaviour, documented in the help popover only Source: own-kit (the build's HelpPopover chrome). Price: 1. Leg: decidable — #/triage, loaded, 390px: queue panel contains no text matching /Keys:/. |
| RP-167 | Triage, queue rows (windowed): Density defeating scan at phone width (ID and name on one line, the window unexplained) | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Task-card rows: nomenclature as title, ID as a secondary element, decision as a badge Source: seed-F (T10 Task Card). Price: 2. Leg: decidable — #/triage, loaded, 390px: each queue row has title and ID as separate elements; no row overflows horizontally. |
| RP-168 | Triage, context rail KV: Empty/unset fields standing | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Unset fields omitted; present identifiers only, per the Linear-style detail rail Source: specimen (Linear triage detail). Price: 1. Leg: decidable — #/triage, item without NSN selected, 390px: rail contains no "—" value cell. |
| RP-169 | Triage, Suggested Sibling Bays: Identifiers joined into strings; absence as prose | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Bay buttons with ID and name as separate elements; the empty case as honest absence (section omitted) Source: seed-G (A1 suggested bays). Price: 1. Leg: decidable — #/triage, item with suggestions, 390px: each bay button has ID and name as separate elements. |
| RP-170 | Triage, note field + action grid: Instruction where state belongs; keyboard apparatus on button labels | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Buttons labelled by decision only; placeholder struck Source: seed-G (A1 action model). Price: 1. Leg: decidable — #/triage, loaded, 390px: no action button label matches /\(\w\)$/. |
| RP-171 | Triage, empty filter state: Absence as a heading | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: EmptyStrip in the rail Source: own-kit (EmptyStrip). Price: 0.25. Leg: decidable — #/triage, Triaged filter with none triaged, 390px: an EmptyStrip renders in the rail. |
| RP-172 | Print Studio, not-loaded state: Instruction where state belongs | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: EmptyStrip naming the absent pack Source: own-kit (EmptyStrip). Price: 1. Leg: decidable — #/print-studio, no pack, 390px: empty element text contains no imperative. Execution (2026-12-24, OH-10, landed on dev at 174ac3f): the not-loaded state is the kit EmptyStrip naming the absent pack's state; the instruction prose is struck. The row moves to implemented-unverified on this evidence; its closing leg stands as the row's own decidable leg on the promoted tree (the union critic's account). It does not close on this act alone. |
| RP-173 | Print Studio, header subtitle: Internal metadata on the face (implementation as description) | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Subtitle struck; the title stands alone Source: seed-G (A6 print form). Price: 0.25. Leg: decidable — #/print-studio, loaded, 390px: header contains no "SVG" text. Execution (2026-12-24, OH-10, landed on dev at 174ac3f): the header subtitle is struck; the title stands alone. The row moves to implemented-unverified on this evidence; its closing leg stands as the row's own decidable leg on the promoted tree (the union critic's account). It does not close on this act alone. |
| RP-174 | Print Studio, location picker options: Identifiers joined into strings | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Picker rows with ID, name, count as separate elements Source: own-kit (Select/Card list). Price: 1. Leg: decidable — #/print-studio, shadow layout, 390px: no option text matches /— .*\(\d+ items\)/. Execution (2026-12-24, OH-10, landed on dev at 174ac3f): picker options carry the location name; the id and count stand as separate elements on the board header row. The row moves to implemented-unverified on this evidence; its closing leg stands as the row's own decidable leg on the promoted tree (the union critic's account). It does not close on this act alone. |
| RP-175 | Print Studio, shadow board print header: Instruction/explanation on the print face; identifiers joined | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Header carries location name and item count only; the chip struck Source: seed-G (A6 shadow-board sheet). Price: 1. Leg: decidable — #/print-studio, shadow layout, print emulation: sheet header contains neither "grease pencil" nor a ":"-joined population chip. Execution (2026-12-24, OH-10, landed on dev at 174ac3f): the board header carries the location name and item count as separate elements; the population chip is struck. The row moves to implemented-unverified on this evidence; its closing leg stands as the row's own decidable leg on the promoted tree (the union critic's account). It does not close on this act alone. |
| RP-176 | Print Studio, shadow board table: Identifiers joined into strings; empty fields standing | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: PN and NSN as separate columns; unset cells blank (the form's own blank) Source: seed-G (A6 shadow-board sheet). Price: 2. Leg: decidable — #/print-studio, shadow layout, print emulation: separate PN and NSN header cells exist; no cell text is "—". Execution (2026-12-24, OH-10, landed on dev at 174ac3f): PN and NSN stand as separate columns; unset cells print blank. The row moves to implemented-unverified on this evidence; its closing leg stands as the row's own decidable leg on the promoted tree (the union critic's account). It does not close on this act alone. |
| RP-177 | Print Studio, shadow board footnote: Explanation where state belongs; it explains an absence symbol RP-176's cure removes | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Footnote struck with the dash form Source: cured-F (form-spec agnosticism: the form's fields are its own). Price: 0.25. Leg: decidable — #/print-studio, shadow layout, print emulation: no footnote element follows the table. Execution (2026-12-24, OH-10, landed on dev at 174ac3f): the dash footnote is struck with the dash form. The row moves to implemented-unverified on this evidence; its closing leg stands as the row's own decidable leg on the promoted tree (the union critic's account). It does not close on this act alone. |
| RP-178 | Print Studio, QR label cards: Internal metadata on the face (the payload is machine data); an empty field standing | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: The label carries ID and title only; the payload stays inside the QR Source: seed-G (A6 QR label grid). Price: 1. Leg: decidable — #/print-studio, QR grid, 390px: no card contains a payload-string element; no card text is "—". Execution (2026-12-24, OH-10, landed on dev at 174ac3f): the QR label cards carry ID and title only; the payload stays inside the QR. The row moves to implemented-unverified on this evidence; its closing leg stands as the row's own decidable leg on the promoted tree (the union critic's account). It does not close on this act alone. |
| RP-179 | Audit Packet, sheet header meta: Internal metadata on the face; a raw timestamp | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Generated date display-ready; backend struck Source: seed-G (A2 packet, sanitized face). Price: 1. Leg: decidable — #/audit, loaded, print emulation: sheet contains no "Backend:" text and no ISO timestamp string. Execution (2026-12-24, OH-10, landed on dev at 174ac3f): the generated date is served display-ready (generatedAtLabel, formatted in the shared date home) and the storage line is struck. The row moves to implemented-unverified on this evidence; its closing leg stands as the row's own decidable leg on the promoted tree (the union critic's account). It does not close on this act alone. |
| RP-180 | Audit Packet, §1 Pack Integrity table: Data as a raw dump (the hash); internal vocabulary raw; identifiers joined | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Programme summary rows: lineage as a Valid/Invalid state badge, counts as separate rows, the hash struck from the brief face Source: seed-F (T11 Audit Programme). Price: 2. Leg: decidable — #/audit, loaded, print emulation: no 64-char hex string appears; lineage renders as a badge element. Execution (2026-12-24, OH-10, landed on dev at 174ac3f): section 1 strikes the pack hash, carries lineage as a Valid or Invalid state badge, and splits the overflow tray and triage counts into their own rows. The row moves to implemented-unverified on this evidence; its closing leg stands as the row's own decidable leg on the promoted tree (the union critic's account). It does not close on this act alone. |
| RP-181 | Audit Packet, §2 Shortfall classes table: Internal vocabulary served raw | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Classes with display-ready labels served by the backend; counts as state columns Source: seed-F (T11 Audit Programme). Price: 2. Leg: decidable — #/audit, shortfalls present, print emulation: class cells are not mono/code elements. Execution (2026-12-24, OH-10, landed on dev at 174ac3f): the shortfall class labels are served from the packet port (label on each class row); the view's own mapping is struck. The row moves to implemented-unverified on this evidence; its closing leg stands as the row's own decidable leg on the promoted tree (the union critic's account). It does not close on this act alone. |
| RP-182 | Audit Packet, §3 KSD Gaps table: Internal vocabulary served raw | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Coverage section: each gap as a coverage row with a display-ready label and count Source: seed-F (T11, coverage form). Price: 1. Leg: decidable — #/audit, loaded, print emulation: no heading text matches /^KSD/. Execution (2026-12-24, OH-10, landed on dev at 174ac3f): section 3 stands as Coverage with display-ready rows. The row moves to implemented-unverified on this evidence; its closing leg stands as the row's own decidable leg on the promoted tree (the union critic's account). It does not close on this act alone. |
| RP-183 | Audit Packet, §4 Damaged log on the print face: The print face carrying screen apparatus; empty fields standing | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: The full log printed as the packet's table (print is the pagination); unset notes blank Source: seed-G (A2 packet print form). Price: 2. Leg: decidable — #/audit, >8 damaged, print emulation: no PaginationBar renders inside the article; all damaged rows are present. Execution (2026-12-24, OH-10, landed on dev at 174ac3f): unset damaged notes print blank. The row moves to implemented-unverified on this evidence; its closing leg stands as the row's own decidable leg on the promoted tree (the union critic's account). It does not close on this act alone. |
| RP-184 | MMP Kanban, board bar keys hint + help popover: Instruction where state belongs; explanation in the popover (Lane D's popover-tail class) | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Hint struck; popover reduced to the sign-off rule as a state note Source: own-kit (the build's HelpPopover, cured form). Price: 1. Leg: decidable — MMP kanban, loaded, 390px: board bar contains no "nav" hint text. Execution (2026-12-24, OH-08, landed on dev at 767e8ac): the board bar hint is struck and the help popover is reduced to the sign-off rule. Closure awaits the union gate account and two-state critic. |
| RP-185 | MMP Kanban, quick-add form (opened state): Internal vocabulary served raw | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Card-authoring form with display-ready category/priority/role labels served by the backend Source: seed-F (T10 Task Card). Price: 2. Leg: decidable — MMP kanban, add form open, 390px: no option text matches a raw-code pattern. Execution (2026-12-24, OH-08, landed on dev at 767e8ac): quick-add options are labelled through the label home with display-ready category, priority, and role labels. Closure awaits the union gate account and two-state critic. |
| RP-186 | MMP Kanban, sign-off dialog (signing state): An identifier as the display; the signing state narrated | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Docket row: task title as the heading, UID secondary, initials as the form's own field Source: seed-F (T8 Docket). Price: 1. Leg: decidable — MMP kanban, move-to-Done attempted, 390px: dialog heading text is the task title, not the task_uid. Execution (2026-12-24, OH-08, landed on dev at 767e8ac): the sign-off dialog is headed by the task title with the UID secondary. Closure awaits the union gate account and two-state critic. |
| RP-187 | MMP Kanban, empty column body: Absence as a heading (a dash standing for no tasks) | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Column body empty (honest absence); count 0 in the header carries the state Source: own-kit (EmptyStrip form, suppressed in column). Price: 0.25. Leg: decidable — MMP kanban, empty column, 390px: column body has no text content. Execution (2026-12-24, OH-08, landed on dev at 767e8ac): empty columns render nothing; the header count carries the state. Closure awaits the union gate account and two-state critic. |
| RP-188 | MMP Kanban, card line 1: An identifier as the primary display; punctuation as the overdue signal | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Card with title primary (line 1), UID secondary; overdue as a badge with text Source: seed-F (T10 Task Card). Price: 2. Leg: decidable — MMP kanban, loaded, 390px: no card date text starts with "!"; overdue cards carry a text badge. Execution (2026-12-24, OH-08, landed on dev at 767e8ac): cards lead with the title, carry overdue as a text badge, and stand the UID secondary. Closure awaits the union gate account and two-state critic. |
| RP-189 | MMP Kanban, card line 2: Internal vocabulary served raw | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Role as a display-ready label served by the backend Source: cured-F (label mappings served display-ready). Price: 1. Leg: decidable — MMP kanban, loaded, 390px: no card role text matches /^[A-Z_]{4,}$/. Execution (2026-12-24, OH-08, landed on dev at 767e8ac): card roles render as display-ready labels served through the label home. Closure awaits the union gate account and two-state critic. |
| RP-190 | MMP Kanban, card line 3: Identifiers joined into strings; absence labelled as text | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Node and item as separate elements; unlinked state as the element's absence; move select labelled by column name only Source: specimen (Teams-style kanban card). Price: 2. Leg: decidable — MMP kanban, loaded, 390px: no crumb element contains "·"; no card text is "Unlinked". Execution (2026-12-24, OH-08, landed on dev at 767e8ac): node and item stand as separate elements, the unlinked state stands as the element's absence, and move options are labelled by column name only. Closure awaits the union gate account and two-state critic. |
| RP-191 | MMP Calendar, toolbar help popover: Internal metadata/explanation in the popover | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Popover struck or reduced to the print/ics actions' state Source: cured-F (Lane D popover-tail cure). Price: 0.25. Leg: decidable — MMP calendar, loaded, 390px: popover text contains neither "RFC" nor "11-column". Execution (2026-12-24, OH-08, landed on dev at 767e8ac): the calendar help popover is struck. Closure awaits the union gate account and two-state critic. |
| RP-192 | MMP Calendar, export/import bar + status message: Internal state narrated as operator text; a filename as the message | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Completion as a state item (count + format badge); filename struck Source: own-kit (Badge). Price: 1. Leg: decidable — MMP calendar, after .ics export, 390px: status element contains no ".ics" filename string. Execution (2026-12-24, OH-08, landed on dev at 767e8ac): export and import statuses carry counts and format words only; no filename stands in the message. Closure awaits the union gate account and two-state critic. |
| RP-193 | MMP Calendar, import error state: Internal vocabulary served raw (the exact class A2's sanitized fallback forbids) | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Sanitized fallback text per A2: one display-ready failure line, no code Source: seed-G (A2 sanitized fallback). Price: 1. Leg: decidable — MMP calendar, malformed import, 390px: alert text matches no code prefix. Execution (2026-12-24, OH-08, landed on dev at 767e8ac): the import error is one sanitized display-ready line with no code prefix. Closure awaits the union gate account and two-state critic. |
| RP-194 | MMP Calendar, layer filter row: Internal vocabulary served raw; identifiers joined into strings | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: One display-ready label per layer, served by the backend Source: cured-F (label mappings display-ready). Price: 1. Leg: decidable — MMP calendar, loaded, 390px: no layer label contains "/". Execution (2026-12-24, OH-08, landed on dev at 767e8ac): layer labels stand as single display-ready labels without slashes. Closure awaits the union gate account and two-state critic. |
| RP-195 | MMP Calendar, month cell events: Identifiers joined into strings | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Event chip with title only; category carried by the dot tone + text band Source: seed-F (T10 Task Card, calendar form). Price: 1. Leg: decidable — MMP calendar, month mode, desktop: no event button text contains "·". Execution (2026-12-24, OH-08, landed on dev at 767e8ac): month event chips carry the title only; the category rides the tone and text band. Closure awaits the union gate account and two-state critic. |
| RP-196 | MMP Calendar, agenda table (print walkdown): Internal vocabulary served raw; an empty field standing | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Bench queue table: display-ready category/role; node blank when unset Source: seed-F (T20 Bench). Price: 2. Leg: decidable — MMP calendar, agenda mode, print emulation: no cell is a mono raw code; no cell text is "—". Execution (2026-12-24, OH-08, landed on dev at 767e8ac): the agenda reads category through the label home, leaves the node cell blank when unset, and carries overdue as a badge in the task cell. Closure awaits the union gate account and two-state critic. |
| RP-197 | Work Packages, toolbar status items: Internal state narrated in code; a symbol-only signal | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: DAG state as a Valid/Invalid badge; contention as a labelled count item Source: cured-F (Lane D status-strip cure). Price: 1. Leg: decidable — WP panel, loaded, 390px: toolbar contains no /DAG d=/; the contention item contains a text label. Execution (2026-12-24, OH-08, landed on dev at 767e8ac): the DAG state stands as a Valid or Invalid badge and contention as a labelled count item. Closure awaits the union gate account and two-state critic. |
| RP-198 | Work Packages, toolbar action buttons: Text clipped at phone width (a label shortened to fit the bar) | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Full "Save Selection" label; the bar wraps/sizes to the label Source: own-kit (Button, sized to label). Price: 1. Leg: decidable — WP panel, loaded, 390px: a button with exact text "Save Selection" exists; no button text is "Save Sel". Execution (2026-12-24, OH-08, landed on dev at 767e8ac): the Save Selection label stands in full; no shortened label stands on the bar. Closure awaits the union gate account and two-state critic. |
| RP-199 | Work Packages, status / error bars: Internal vocabulary served raw; internal state narrated | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Sanitized error line per A2; success as the new package's row state Source: seed-G (A2 sanitized fallback). Price: 1. Leg: decidable — WP panel, invalid compose submitted, 390px: error bar matches no code prefix. Execution (2026-12-24, OH-08, landed on dev at 767e8ac): every error line passes through one sanitizer that strips machine codes, and success lines state the act without narrating identifiers. Closure awaits the union gate account and two-state critic. |
| RP-200 | Work Packages, compose form (opened state): Identifiers as the only display; an unset field standing (placeholder as label) | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Builder form: child options carry name primary, UID secondary; a labelled name field Source: seed-F (T20 Bench). Price: 2. Leg: decidable — WP panel, New form open, 390px: each child option contains a package name, not only a UID. Execution (2026-12-24, OH-08, landed on dev at 767e8ac): compose children are labelled by name with the identifier secondary, and the name field carries a label. Closure awaits the union gate account and two-state critic. |
| RP-201 | Work Packages, Save Selection form (opened state): Identifiers as the display; the catalogue truncated silently at six | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Checkbox rows with item name primary, UID secondary, the full catalogue scrollable Source: own-kit (Checkbox list). Price: 2. Leg: decidable — WP panel, Save Sel open, 390px: every checkbox row contains a non-UID name element. Execution (2026-12-24, OH-08, landed on dev at 767e8ac): the save-selection form offers the full catalogue labelled by item name in a scrollable list. Closure awaits the union gate account and two-state critic. |
| RP-202 | Work Packages, intake form (opened state): Data as a raw dump standing in the input; internal column names as the face | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Empty intake with the expected columns as a separate header element; the sample behind a sample action Source: cured-F (the T25-class intake form via the I/O register). Price: 1. Leg: decidable — WP panel, Intake open, 390px: textarea value is empty on open. Execution (2026-12-24, OH-08, landed on dev at 767e8ac): intake starts empty with the expected columns as a separate header element and a Sample act that fills the header line. Closure awaits the union gate account and two-state critic. |
| RP-203 | Work Packages, package row (collapsed): Identifiers joined into strings; density defeating scan at phone width | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Task-card row: name as title, verdict as badge, readiness and target as separate state items, contention as a labelled badge Source: seed-F (T10 Task Card). Price: 2. Leg: decidable — WP panel, loaded, 390px: each package row has the verdict as a badge element; no element text matches /T-\d+d/ joined with the date. Execution (2026-12-24, OH-08, landed on dev at 767e8ac): package rows lead with the name, the verdict as a badge, readiness and target as separate labelled items, contention as a labelled badge, and the variant tag naming its parent package. Closure awaits the union gate account and two-state critic. |
| RP-204 | Work Packages, drawer head (expanded state): Identifiers joined into strings; internal state served raw (the run state enum) | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Prep date, owner (display-ready) and state as separate items; state as a badge Source: cured-F (Lane D strip cure; label mappings). Price: 1. Leg: decidable — WP panel, package expanded, 390px: drawer head has ≥3 separate elements, none containing "·". Execution (2026-12-24, OH-08, landed on dev at 767e8ac): the drawer head carries Prep, Owner, and State as separate items, the state as a badge. Closure awaits the union gate account and two-state critic. |
| RP-205 | Work Packages, contention banner + lines: Identifiers joined into strings; internal vocabulary raw | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Blocked-closeout rows: contended item, required/available as separate values, conflicting packages by name Source: seed-F (T23 Blocked Closeout). Price: 2. Leg: decidable — WP panel, contention expanded, 390px: no contention line contains " vs "; item/required/available are separate elements. Execution (2026-12-24, OH-08, landed on dev at 767e8ac): contention lines name the contended item from the catalogue with required and available as separate values and conflicting packages named by package name. Closure awaits the union gate account and two-state critic. |
| RP-206 | Work Packages, requirement lines: Internal vocabulary served raw; identifiers joined; data as a raw dump | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Bench rows: item name primary, blocker/reason as a display-ready badge, quantities as separate labelled values, assigned units as separate chips Source: seed-F (T20 Bench). Price: 3. Leg: decidable — WP panel, package expanded, 390px: no line contains bracket-joined UIDs; reason renders as a non-mono badge. Execution (2026-12-24, OH-08, landed on dev at 767e8ac): requirement lines lead with the item name, the reason as a labelled badge, quantities as separate labelled values, assigned units as separate chips, and location as its own element. Closure awaits the union gate account and two-state critic. |
| RP-207 | Work Packages, archetype strip (drawer foot): Data hidden in a tooltip; an identifier + single metric as the display. No seed form names this display; whether archetype specs belong on this drawer at all is a programme call | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: priced-open: archetype specs as their own row set (name, payload, tow as labelled values), the derivation priced as the open work Source: priced-open. Price: 1. Leg: judgement — whether the specs belong on this drawer is a programme call, not a render assertion. Execution (2026-12-24, OH-08, landed on dev at 767e8ac): archetypes render as rows with Payload, Tow, GVW, and Curb as separate labelled values and no tooltip. Closure awaits the union gate account and two-state critic. |
| RP-208 | Work Packages, drawer action buttons: Internal vocabulary served raw | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Buttons named by the output form (pull sheet / field count sheet), per the I/O register's named forms Source: cured-F (io-behavior-gaps output forms). Price: 1. Leg: decidable — WP panel, package expanded, 390px: no button text matches /\(C\+A\)\|\(B\)/. Execution (2026-12-24, OH-08, landed on dev at 767e8ac): the drawer export buttons are named by output form: Pull Sheet, Field Count Sheet, and Calendar. Closure awaits the union gate account and two-state critic. |
| RP-209 | I/O Workspace, top status strip: An absence standing as a strip item; the mode narrated in parentheses | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Strip reduced to present state items only; the snapshot item appears when frozen; mode carried by the toggle's pressed state Source: cured-F (Lane D status-strip cure). Price: 1. Leg: decidable — IO panel, no snapshot, 390px: strip contains no "No Snapshot" text. |
| RP-210 | I/O Workspace, export header + guard toggle: Identifiers joined into strings; an instruction/example where the control's label belongs | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Subtitle struck (the buttons carry the formats); toggle labelled display-ready ("IDs as text") Source: own-kit (the button set carries the formats). Price: 1. Leg: decidable — IO panel, Export tab, 390px: header contains no "·"-joined format list; toggle label contains no "=" formula. |
| RP-211 | I/O Workspace, export profile select + buttons: Internal vocabulary served raw; data hidden in tooltips | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Buttons named by output form per the I/O register (delta file, backup file, workbook, field count sheet) Source: cured-F (io-behavior-gaps output forms). Price: 2. Leg: decidable — IO panel, Export tab, 390px: no button text contains "BOM" or "eaf-delta-v1". |
| RP-212 | I/O Workspace, XLSX ready bar: Internal metadata on the face; internal state narrated | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Bar struck; workbook availability is the Export button's enabled state Source: cured-F (Lane D status cures). Price: 0.25. Leg: decidable — IO panel, Export tab, 390px: no element contains "SheetJS" or "_META". |
| RP-213 | I/O Workspace, TSV preview: Data as raw lists/dumps | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Workbook preview as sheet-per-entity tables (profile columns as a rendered table, first rows) Source: specimen (Excel sheet-per-entity table model). Price: 3. Leg: decidable — IO panel, Export tab, desktop: preview renders as a table element, not a textarea, with the profile's column headers. |
| RP-214 | I/O Workspace, Audit Log empty state: Absence as a heading; instruction where state belongs | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: EmptyStrip naming the absent batches Source: own-kit (EmptyStrip). Price: 0.25. Leg: decidable — IO panel, Audit tab, no batches, 390px: an EmptyStrip renders; no element contains "Go to Paste". |
| RP-215 | I/O Workspace, Audit Log table: Internal vocabulary served raw; identifiers joined; an empty field standing | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Audit programme timeline: display-ready source labels, a full display-ready timestamp, undone as a state badge naming the reversing batch as a separate element, empty action cell blank Source: seed-F (T11 Audit Programme, timeline form). Price: 2. Leg: decidable — IO panel, Audit tab with batches, 390px: no source cell matches a raw code; no cell text is "—". |
| RP-216 | Count Grid, header keys line + popover: Instruction where state belongs | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Keys line struck; keyboard behaviour only Source: own-kit (the build's HelpPopover, cured form). Price: 0.25. Leg: decidable — IO Grid tab, loaded, 390px: grid header contains no "Keys:" text. |
| RP-217 | Count Grid, grid table at phone width: Density defeating scan; duplicate identifier columns | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Phone form as field cards, one item per card (anchor, name, count cell, state); desktop keeps the Excel table Source: seed-F (T4 Field Card). Price: 3. Leg: decidable — IO Grid tab, loaded, 390px: items render as cards, not a 9-column table; exactly one identifier element per item. |
| RP-218 | Count Grid, Book cell in blind mode: Internal state narrated as a cell value (a word standing for hidden data) | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: The Book column omitted entirely in blind mode (honest absence — the Sessions blind form, group 2's stands, already does this) Source: cured-F (honest absence renders as absence). Price: 1. Leg: decidable — IO Grid tab, blind on, 390px: no cell text is "MASK"; no Book column header exists. |
| RP-219 | Count Grid, paste notice: Internal state narrated (paste mechanics as the message) | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Staging-style result: applied rows as a count item, trimmed rows listed for review Source: seed-F (T25 Transcription Intake). Price: 1. Leg: decidable — IO Grid tab, oversize column pasted, 390px: notice lists trimmed rows as elements rather than a "(K trimmed)" parenthetical. |
| RP-220 | Smart Paste, header action buttons: Internal apparatus on the face (prompt/sample machinery as operator controls) | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: The intake face carries paste/commit only; prompt and samples move behind the help/sample affordance of the intake seed form Source: seed-F (T25 Transcription Intake). Price: 1. Leg: decidable — IO Paste tab, loaded, 390px: header contains no "AI Prompt" or "Sample" button. |
| RP-221 | Smart Paste, staging table cells: Data as a raw dump; identifiers joined; text clipped (ellipsis at cell width) | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Intake staging rows: the source line as its own element, the matched item with ID and name as separate elements, no truncation Source: seed-F (T25 Transcription Intake). Price: 2. Leg: decidable — IO Paste tab, staged, 390px: the matched cell has ID and name as separate elements; no element uses text-overflow ellipsis on the name. |
| RP-222 | Smart Paste, candidate picker (ambiguous state): Text clipped; identifiers joined into strings | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Match candidates as a list of rows: confidence badge, ID, full name as separate elements Source: seed-F (T26 Point-of-Use Match). Price: 2. Leg: decidable — IO Paste tab, ambiguous row staged, 390px: candidate names render in full (no 26-char truncation) as list elements. |
| RP-223 | Smart Paste, flags column: Internal vocabulary served raw | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Display-ready flag labels served by the backend ("Two possible matches", "Blank or zero?") Source: cured-F (label mappings served display-ready). Price: 1. Leg: decidable — IO Paste tab, flagged row staged, 390px: no chip text matches /^[A-Z_]{4,}$/. |
| RP-224 | Smart Paste, Confidence + Before cells: Internal state narrated (MASKED as a value); confidence without its basis | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: The Before column omitted in blind mode; confidence as a band badge (High/Check) with % secondary Source: seed-F (T25 Transcription Intake). Price: 1. Leg: decidable — IO Paste tab, staged blind, 390px: no cell text is "MASKED"; confidence renders as a badge element. |
| RP-225 | Printable Count Sheet, screen header segmented control: Internal vocabulary served raw | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Display-ready grouping labels served by the backend ("Family") Source: cured-F (label mappings display-ready). Price: 1. Leg: decidable — IO Print tab, loaded, 390px: no grouping button text contains "Q5-FAM" or "*". Execution (2026-12-24, OH-10, landed on dev at 174ac3f): the grouping labels are display-ready (Pick Path, Room / Bay, Family). The row moves to implemented-unverified on this evidence; its closing leg stands as the row's own decidable leg on the promoted tree (the union critic's account). It does not close on this act alone. |
| RP-226 | Printable Count Sheet, AI-read header line (print face): Internal metadata on the print face; instruction where the form's header belongs; identifiers joined | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Struck from the packet; the count packet's header carries batch, mode, grouping, count only (the IO-23 flagship form) Source: cured-F (IO-23 printable count packet). Price: 1. Leg: decidable — IO Print tab, print emulation: the print surface's first element contains no "AI-TSV" text. Execution (2026-12-24, OH-10, landed on dev at 174ac3f): the AI-read header line is struck from the packet; the header carries batch, mode, grouping, count only. The row moves to implemented-unverified on this evidence; its closing leg stands as the row's own decidable leg on the promoted tree (the union critic's account). It does not close on this act alone. |
| RP-227 | Printable Count Sheet, print meta line: Identifiers joined into strings (separation by characters) | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Each meta item as its own element in a row Source: cured-F (IO-23 packet; separation structural). Price: 1. Leg: decidable — IO Print tab, print emulation: meta items are separate elements; no element contains "·" joining two label:value pairs. |
| RP-228 | Printable Count Sheet, print footer: Internal metadata on the face; a false state (a page count asserted, not measured) | G | implemented-unverified | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: The page field struck (the browser's print footer owns pagination); counter/verifier/date fields stand as the form's own. No seed form names a print footer; the price is the derivation only Source: priced-open. Price: 0.5. Leg: decidable — IO Print tab, catalogue long enough to paginate, print emulation: footer contains no "1 OF 1" text. Execution (2026-12-24, OH-10, landed on dev at 174ac3f): the asserted page field is struck from the footer; the counter, verifier, and date fields stand as the form's own. The row moves to implemented-unverified on this evidence; its closing leg stands as the row's own decidable leg on the promoted tree (the union critic's account). It does not close on this act alone. |
| RP-229 | Motor T fixture and pack machinery's schema identity: One population's schema names stamped across the other population's fixture and pack, against the population-agnostic rule (making plan R1: populations enter as packs and data only). The rows themselves are clean: all 612 censused, zones, parent systems, categories and labels Motor T throughout, zero EAF items, locations or systems in the data. The leakage is in the fixture and pack machinery's identity, not the rows. The schema strings are the same internal vocabulary the census convicts where it reaches the face in provenance and basis lines (RP-08's family); here it stands one layer below the face, in the pack's own identity | G | open | From the alternatives census (REPRESENTATION-ALTERNATIVES-2026-12-21.md). Alternative: Two priced: (a) population-agnostic schema names, pack_id carrying the population — the schema family renamed once to the product's own names, the population stated only in the pack's manifest and id; (b) Motor T-native schema names (an mt- family), curing this pack's stamps. Pick: (a). (b) treats the instance and preserves the mechanism — a schema family per population is the clone-and-fill form that produced the leak, and every consumer then carries N families; (a) removes the population from the schema's identity entirely, which is R1's form, and the third population arrives with no name work at all Source: making plan R1 (the rule the row stands against); the derivation is this act's. Price: 2 (a, picked: one schema family renamed across both packs, their generators, fixtures and consumers, with the pack contract's version bump) / 1 (b, not picked: this pack's stamps only, the class left standing for the next population). Leg: decidable — static, packs/motor-t + the motor-t fixtures: no file carries an eaf- schema token; each pack file's schema name equals the agnostic family name; the population appears only in pack_id / manifest fields. |
| RP-315 | The Excel count grid (IO-S03) does not stand: the pre-makeover I/O surface carried a keyboard-driven rapid count grid as its Grid tab (cell entry, tally +1, SKIP versus 0-missing toggle, paste-a-column, per-cell note, count-grid keyboard help); the current I/O surface carries Paste, Smart Paste, Print, Export, and Audit Log and cites IO-S03 in a header comment, but no grid component stands anywhere in the tree. The rework design prescribes the opposite of this loss (the count grid standing as DataTable's session-grid rendering inside the I/O surface, with DataTable completed carrying that rendering); the survival form was named and never built. | G | implemented-unverified | Makeover-regression census (webapp-loop/makeover-regression-census-2026-12-25.md), class (b) unprescribed loss. Evidence: the paired I/O captures (the pre tab strip reads Paste, Grid, Print, Export, Audit Log; the current strip reads Paste, Print, Export, Audit Log, every other element near-identical); zero ExcelCountGrid or CountGrid occurrences in current src. Cure ground (pre-makeover form): shell/io/ExcelCountGrid.tsx at 77eba2a (222 lines) and its embedding at the IoWorkspacePanel grid tab. Cure: build the DataTable session-grid rendering and stand it in the I/O surface as its grid section with the pre grid's acts whole. Price: 6 (session-grid rendering 3, I/O embedding with the grid's acts 2, verification 1). Closing leg: a loaded-face reading over a tree carrying the restoration, the grid's acts performed (tally, paste column, skip toggle, per-cell note). Cure landed on dev at 945c926 (2026-12-25; workbench todo rp315-count-grid): the DataTable member carries its session-grid rendering (DataTableSessionGrid in src/ui/layout/DataTable.tsx: the session's lines whole, unpaged, in the member's own column model, table form, and phone priority form, with a cellClassName column hook both renderings apply), and the I/O surface's Grid tab stands again between Paste and Print (src/views/handoff/io/CountGrid.tsx) over the panel's standing catalog, draft counts, and commitBatch path, the panel's handleCommitGridDrafts restored with it. The pre capability stands whole, re-expressed in the current kit and never transplanted: cell entry (digits to qty, 0 to 0 MISSING, blank to SKIP), Enter and arrow keys advancing line by line with focus and select, Tab from a cell to its note field, the + key and the tally button counting +1, Space toggling SKIP against 0 MISSING, vertical column paste with row-count validation and its notice, per-cell notes, the keyboard help popover, the counted summary, and Commit Batch through the panel's one commit path with source grid. The io-grid-input rest and state rules are re-authored in views.css from the pre form through the kit Input, with the css-aggregate baseline restated at the measured 1080 for those 3 lines in the D-3 form. Readings over the cured tree: typecheck clean, test:unit 208/208, both builds standing; the affected gate legs PASS (css-coverage errors=0, css-aggregate at the restated baseline, anti-slop 10/10, typographic-separators, no-hardcoded-pack-names 0 hits, no-raw-native-ui, served-vocabulary 0 hits over 9,215 strings, line-cap, eslint clean on the delta); folder-density carries exactly one error standing on the base tip itself (tools/gate/scanners band-unregistered, another lane's scanner addition; this delta touches no file there) and it is not cured here. Loaded-face drive over the built hosted artifact (drive home ~/workspace/rp315-count-grid/, screenshots inspected): the grid stands in both pack states with its five catalog rows; a keyboard session driven across all rows (entry landing COUNTED, Enter advancing focus to the next row's cell, Space toggling to 0 MISSING, + tallying to qty 1, Tab reaching the note field with the note landing, a two-line column paste filling rows 4 and 5 with the standing notice "2 pasted at row 4"), the summary reading 5/5 entered, the batch committed and standing in the Audit Log as BATCH-001 with source grid and its Undo act, the Paste, Print, and Export tabs opened and undisturbed, and the phone form at 390 standing on its priority columns (Item, Count Cell, State, Note) with entry working, zero page errors. One drive note stands on the act record: the records-pack import through the Packs panel timed out repeatedly under this host's load in both drive orders, so the mounted-state shots carry the shell's starter identity and the no-pack shots the unmounted face; the grid's rows derive from the panel's own unscoped catalog (buildInitialCatalog with no pack argument, frozen at mount), identical in both states in the pre form and in this one, so the distinction does not reach this surface's content. The row stands implemented-unverified: its closing leg is restated as the successor critic's loaded-face reading of the grid over the promoted tree, which has not run. |
| RP-316 | The sub-custody hand-receipt wet-signature block does not stand: the pre-makeover Custody turnover surface carried the turnover statement with Outgoing RO and Incoming RO signature-and-rank lines headed by the UNSIGNED DRAFT banner (UNSIGNED DRAFT - NOT LEGALLY BINDING until signed on paper); the current Custody carries the subcustody act, the turnover snapshots with their diff, and a Signed column reading Unsigned draft, but no signature block stands anywhere in the tree (zero signature occurrences in current src). No design passage names the block in either direction; the prescribed turnover delta statement stands, the signature block is simply absent. | G | implemented-unverified | Makeover-regression census (webapp-loop/makeover-regression-census-2026-12-25.md), class (b) unprescribed loss. Cure ground (pre-makeover form): shell/waveA/CustodyTurnoverView.tsx at 77eba2a, the wa-sig-line block and the unsigned banner. Cure: restore the signature block on the turnover statement in its pre form (the banner standing while no signature stands, the two signature-and-rank lines). Price: 1.5 (statement block 1, verification 0.5). Closing leg: a loaded-face reading over a tree carrying the restoration, the turnover statement read with the block standing. Movement (2026-12-25, the RP-316 signature block restoration act, landed on dev at 6890c99): the block stands restored on the Custody turnover face in the current kit's forms, from the pre-makeover form at 77eba2a - the UNSIGNED DRAFT banner at the turnover tab's head in the kit StatusBanner form (its text as this row states it; the pre form's wave parenthetical is not restored), and at the tab's foot the receipt block: its title, Population and Status as separate lines (the pack identifier struck, per RP-162's standing alternative for this block), and the three ruled signature lines (Outgoing RO Signature & Rank, Incoming RO Signature & Rank, Date / Time (UTC/Local)) under ui-sig-grid/ui-sig-line rules in layout.css, the grid collapsing to one column at phone width and the block unbroken in print. Verification on the landed tree: typecheck clean, test:unit 208/208, the affected gate legs at their standing values (css-coverage errors=0, css-aggregate restated at the measured 1083 on the composition with RP-315, typographic-separators, no-hardcoded-pack-names, no-raw-native-ui, folder-density, line-cap, anti-slop all PASS); loaded-face readings over the built artifact with the motor-t records pack mounted, screenshots taken and looked at at 1440, 390, and under print emulation - the banner and the block standing, the tab's other content (snapshot form, latest diff, snapshots table) undisturbed, zero page errors. The row moves open to implemented-unverified on this restoration. Closing leg restated: the successor critic's loaded-face reading of the Custody turnover statement over the promoted tree carrying the restoration; closure is the verifier's on that account. |
| RP-317 | Two Place spatial forms stand simplified against their pre-makeover forms. (1) The spatial graph: the pre Place spatial face rendered a 1-hop ego graph around the selected entity (linked nodes drawn, relation-predicate filter, entity search); the current MapView Walk mode renders the same containment data as an entity table with the selected entity's edges as a key-value list (Edge 1, Contained In: X to Y). The rework design names the graph as a mode of the picture; a table inside Walk is not the picture's graph mode. (2) The grouped-family accordion: the pre Place face carried grouped parametric tool families with a drawer-slot silhouette preview, per-family check acts, and etched/ctrl identification; the current Place carries structures and placement and Print carries the shadow-board form, but the interactive accordion with its silhouette preview stands nowhere, and no design passage names it in either direction. | G | implemented-unverified | Makeover-regression census (webapp-loop/makeover-regression-census-2026-12-25.md), class (c) simplifications. Evidence: the paired Place captures (the pre ego graph rendered with MT-GARAGE centred and its contained-in neighbours linked; the current Walk face as table plus edge list); zero silhouette occurrences in current src. Cure grounds (pre-makeover forms): shell/ops/SpatialGraphTab.tsx at 77eba2a (388 lines); shell/ops/GroupedFamilyAccordion.tsx at 77eba2a (271 lines). Cure: render the graph as a spatial mode of MapView's picture from the overlay edges, and restore the family accordion with its silhouette preview on the Place face. Price: 8 (graph rendering 4, accordion with silhouette preview 3, verification 1). Closing leg: a loaded-face reading over a tree carrying the restorations, the graph read as a rendered graph and the accordion's preview read standing. Restoration landed at dev b70b745: the ego graph stands as a mode of the Place picture (MapView's internal Picture/Graph sub-mode; the EgoGraph kit member renders the selected entity's 1-hop neighbourhood as linked nodes, same-as edges in the emphasis form and placeholder-grade edges dashed, node activation re-centring through the standing walk selection, neighbours ordered same-as then containment then topology then the rest and capped at ten with the remainder counted and pointed at Walk's list, the entity table and edge list standing unchanged as the data's other readings), and the grouped-family accordion stands as a Board section after Structures (its pre surface's spatial panel home has no counterpart on the current Place face; Board is the standing face and the structures sibling stands there) carrying one family open at a time, the family filter, the unreturned-only toggle, session-local check acts never written, the instance matrix capped at forty rows with unreturned rows first, families carrying no instance rows in the family-level summary form, and the drawer-slot silhouette preview rendered from each family's own OBJ geometry through the standing ortho engine, the slot strip carrying the shown instances with unreturned slots in the dashed ghost form; grouped families reach the view through useGroupedFamilies in the overlay port's mounts-closure form, the merge and mapping single-owned in domain/spatial/groupedFamilies (the instance-carrying record wins per family, mesh stats and kit breakdown filled from the closure's other record), archetype geometry carried by the build virtual module virtual:pack-q5-archetypes. The pre Inspect Archetype act is not restored: no standing surface opens a Q5 archetype, and the silhouette preview is the archetype's geometry reading on the face. Verified by a loaded-face drive over the restoration tree in both populations with screenshots inspected (the graph standing in Picture mode with MT-GARAGE centred and its eight bays linked, a node click re-centring on MT-BAY-01, Walk's table standing; the accordion reading 11 families and 722 instance rows in the eaf population with the silhouette and the ghost slot strip standing and a Return act moving the counts from 20 to 19 unreturned, and the families at family level in the motor-t population), zero page errors, and by typecheck clean, test:unit 209/209, both builds, and the affected gate legs at their standing values on the landed composition. Its closing leg is restated as the successor critic's loaded-face reading over the promoted tree, the graph read as a rendered graph standing as a mode of the picture and the accordion's silhouette preview read standing. |
| RP-318 | The MRO triage pick-path form does not stand: the pre Place spatial face carried the MRO Triage Cockpit as its Branch C (a directed pick-path sequence over the bay zones, an instant peek at the selected item, a barcode/etched-ID quick scan, and the NAVSUP P-485 inline diff); the current Triage is the inbox queue form the design prescribes kept whole, and it is whole, but the pick-path capability has no successor anywhere (no pick order, no pick-path overlay, no peek on any face). The rework design's Triage passage names only the queue form; the cockpit's loss is unprescribed, not a prescribed replacement. | G | implemented-unverified | Makeover-regression census (webapp-loop/makeover-regression-census-2026-12-25.md), class (c) simplification. Cure ground (pre-makeover form): shell/ops/MroTriageCockpit.tsx at 77eba2a (403 lines). Cure: restore the pick-path sequence over the Place board with the instant peek and the quick scan, in the kit's forms. Price: 5 (sequence and overlay 2.5, peek 1, quick scan 0.5, verification 1). Closing leg: a loaded-face reading over a tree carrying the restoration, a pick sequence driven end to end. Cure landed at dev 636c64f (act record webapp-loop/rp318-pick-path-restoration-2026-12-25.md): the form stands on the Triage surface below the queue form, which is undisturbed, under the coordinator's brief (the pre form's only embedding stood on the Place panel passing no items, so the form rendered with an empty queue; the sequence's population is the triage queue's own standing derivation). MroPickPath composes the directed sequence over the queue's items in their pick order (buildMroQueue projecting the standing I/O catalog derivation into the surviving MroQueueItem type, beside buildInitialCatalog), the KIT LOADOUT strip with its four closed-type stops in the pre walking order, the instant peek in the kit Inspector form, the quick scan (a match moves the cursor and toggles the item's standing), and the NAVSUP P-485 inline diff with its blind mode standing below the split; the status labels stand at the one label home. Two stated deviations from the pre interaction form: the keyboard handler is scoped to focus standing inside the section (the surface carries its own global j/k handler for the queue form), and the peek's Frame Zone act navigates to Place, the map's current home; the pre Inspect 3D act has no named successor on this surface and is not restored, and no stand-in stands in its place. Verified on the landed tree: typecheck clean, test:unit 209/209, css-coverage errors=0, css-aggregate at the restated 1156 baseline, folder-density, line-cap, served-vocabulary, no-hardcoded-pack-names, and no-raw-native-ui PASS, every remaining gate leg at its standing value read identical on the dev baseline; a loaded-face drive over the built offline artifact with the motor-t pack mounted, screenshots inspected (the queue form reading as before; the strip standing with its four stops; stop 3 framing Bay 1 and the peek reading its item; the j walk moving the selection; Space hiding and reopening the peek; the scan of TAG-01058 posting its turn-in and restating the P-485 AFTER column; blind mode masking BEFORE; the section standing at 390). The row stands implemented-unverified: its closing leg is restated as the successor critic's loaded-face reading over the promoted tree, a pick sequence driven end to end on the face it promotes. |
| RP-319 | Explanatory prose, internal naming, version strings, and wave vocabulary stand on the tracker's served faces, and no gate leg censuses served strings against the internal vocabulary to keep them out: HelpPopover explainers and standing rule paragraphs on the record, plan, and handoff surfaces; the media fixture-provenance labels served as face labels with raw grade values standing as badges; the IO seed family in labels, button titles, download messages, and the workbook sheet name; checklist template version and hash fragments on the Checklists face; pack-id hash fragments in the packs drawer; a wave form in a pack display name and in an adapter error text | G | implemented-unverified | Filed by the prose-naming-purge act (2026-12-25; act record webapp-loop/prose-naming-purge-2026-12-25.md), on the owner's order over the deployed face; the class is the module-ownership census's R-4 (served-label and raw-code surfaces), whose label tables MO-08 made single-owned. Evidence: the census over the built artifact's served strings (7,808 unique strings extracted by TS-AST from src, server, build.mjs, and the pack manifests; 2,366 proven in the built bundle's string set; every conviction site-read in source) convicts 29 named instances across the four classes: 20 explanatory prose (eight HelpPopover explainers, the drawer's storage popover and field hint, standing rule paragraphs, the catalogue note, the divergence banner's directive suffix, a toolbar title, and four the new leg itself raised: the missing-pack policy clause, the model viewer's controls instruction, the model absence tail, the inventory sheet's instruction row), the internal-naming families (the media stand-in family at the label home and its view literals, the raw grade badges on the viewer and Plates, the IO seed family, the packs drawer hash fragments, the MMP fixture checkpoint wording, the canonical-tab select label), 3 version-string instances (the checklist template meta line and execution version span, the workbook Summary schema fragment), and 2 wave instances (the generic-structures display name in both manifests, the adapter bundle error). The one version-reading surface stands with its warrant: the API health version field, the deployment's own version reading consumed by tooling, rendered on no face. Cure form: served labels derive from the single-owned label home (humanLabels.ts); a convicted string is replaced by the shippable form (the thing's name, its state, or honest absence) or removed where the surface stands whole without it; no cure adds prose; where a string is load-bearing (a storage key, an export filename) the served label is separated from the stored key rather than the key renamed. Movement (2026-12-25, the prose-naming-purge act, landed on dev at 5895ebe; lane record on workbench todo prose-naming-purge): the cure stands executed whole on that landing, and the keeping leg stands with it as tools/gate/scanners/served-vocabulary.mjs in the gate family (VOCAB-001 internal terms and register row ids, VOCAB-002 version strings and assembled version/hash label fragments, VOCAB-003 explanatory prose position-scoped; the vocabulary carried as data at tools/gate/scanners/data/served-vocabulary.json; readings narrow and stated in the scanner: module specifiers are not text, key-shaped strings are stored keys, refusal- and absence-opening strings are operative text, SQL statements and model-prompt payloads and export-file legend rows stand outside the face screens in their stated forms, the checklist-template home is content of record, src/adapters is adapter protocol text). The leg's self-check passes all twelve checks (seeded popover prose, static paragraph, row id, version string and fragment, wave term, stand-in, and seed each convict; the clean fixture passes whole) and the leg reads the cured tree clean over 9,067 served strings; the census re-run over the rebuilt artifacts reads every convicted string absent, residues only in the examined-and-standing classes; typecheck clean; test:unit 208 of 208; the scanners suite exit 0; the loaded-face spot reading over the cured build (Packs drawer, I/O workspace, Work Packages, Checklists, Media) reads the cured forms standing and no convicted string on any read face. The row moves open to implemented-unverified on this landing. Closing leg restated: a union gate or critic account over a promoted tree carrying the cure and the leg, the leg reading clean on that tree and the convicted surfaces read on the face; closure is the verifier's on that account. |
| RP-320 | No rendered leg pairs a standing foreground with the ground beneath it in the pack-loaded states: contrast is graded at token declarations (contrast-pairs, reading :root scopes against the token contract's named pairs) and in the anti-slop audit not at all (its check list records contrast sampling dropped as a separate implementation), and the one rendered pass that computes a foreground-against-ground reading (the capture producer's dom-extras painted-invisible pass, contrast under 1.5 against the effective background) is bound to the population the producer drives, the standalone artifact over file:// in the no-pack state, where the pack-loaded surfaces and states never stand | G | open | Filed by the detection-gap audit, second round (2026-12-25; act record webapp-loop/detection-gap-audit-2-2026-12-25.md, structural reasons S-1 and S-2), specimen F-D1 (RP-311's defect class): the destnav item form's active rule paints the destination name white for the rail's fill, the Home destination card carries the same form with no fill, and the name renders white on the card's white ground, convicted by the re-cut critic's screenshot reading and by no leg. Evidence: scripts/gates/e2e/capture_rendered_evidence.mjs loads dist/tracker-app.html over file:// with no pack mounted, waits 600 to 1200 ms, and reads the first face plus home and register chrome; in the no-pack state the card stands wholly blank, so the name element never enters the painted-invisible population; the count limb stands only on the pack-loaded rail and drawer. Cure form (the audit's C-1): the capture producer gains the pack-loaded hosted drive (the import act against the hosted serve, both pack states read at the contract widths) beside its standalone drive, and the dom-extras painted-invisible pass and the shell family readings run over that state; the legs stand, their population is the cure. Price: 4 (one producer drive form in the standing harness, its evidence set, and the legs' readings over it). Closing leg: a gate reading over a promoted tree whose producer evidence includes the pack-loaded hosted state, the painted-invisible pass reading that state with no standing instance, or convicting instances that are then cured and re-read; closure is the verifier's on that account. Cross-point RP-311, RP-300. |
| RP-321 | Label fit is graded only as clipping over a nav and header selector population, and no drive opens the standing panels: a control label wrapping mid-word inside a panel stands in no leg's population and in no leg's conviction form, though the house rule bars button labels truncating | G | open | Filed by the detection-gap audit, second round (2026-12-25; act record webapp-loop/detection-gap-audit-2-2026-12-25.md, structural reasons S-3 and S-2), specimen F-D2 (RP-312's defect class): the Packs panel's Switch buttons render "Switc" over "h" at the panel's standing desktop width. Evidence: tools/gate/scanners/rendered/truncation.mjs reads evidence/truncation.json, whose producer pass grades the selector population `nav a, nav button, header button, h1, h2` and convicts only clipping (scrollWidth over clientWidth with overflow hidden); the Switch buttons stand in a panel aside, outside the selector set, and wrapping overflows nothing; and the producer opens no panel in any drive, so no rendered leg of any form carried the buttons. Cure form (the audit's C-2): the producer opens the standing panels and drawers in its drive, and a rendered text-fit leg grades every control label in every opened surface for fit, clipped or wrapped against the control's single-line form. Price: 5 (the producer's panel acts plus one leg in the rendered family's snapshot form, its self-test with seeded convictions (a clipped label, a wrapped label, a clean panel), and its SCANNERS.md entry). Closing leg: the text-fit leg's first readings over a promoted tree, the Packs panel among the opened surfaces, reading clean or convicting instances that are then cured and re-read; closure is the verifier's on that account. Census instance (2026-12-25, mobile surface census over the candidate at 20099b2; record webapp-loop/mobile-surface-census-2026-12-25.md): the Media plate caption field runs off-frame at 360 while standing whole at 390 (media__default.png, visually inspected); the clip stands inside an overflow-hidden container and the drivers' overflow measure reads 0 on the cell, an instance of this row's class (fit graded where the population and the measure cannot see it), standing for the text-fit leg's first readings. Cross-point RP-312. |
| RP-322 | Required content per form is held by no leg as data: the chrome family grades the inventory of what stands against the fixed global set and navigation region counts per state, so an absent content the design prescribes for a form is neither an inventory violation nor a region defect, and no leg can find it missing | G | open | Filed by the detection-gap audit, second round (2026-12-25; act record webapp-loop/detection-gap-audit-2-2026-12-25.md, structural reason S-1), specimen F-D3 (RP-313's defect class): the phone compact bar carries the menu toggle, the population identity, and the pack chip with Search and Packs, and not the current destination's name, which the flow design's phone form (section 3.3) prescribes for the bar. Evidence: tools/gate/scanners/rendered/chrome-membership.mjs classifies every standing chrome member against the global set and convicts barred members (a settings control in chrome); nav-form counts primary navigation regions per rendered state; every member of the compact bar classifies lawfully, and the design's per-form content prescriptions stand in prose in the flow design, held by no leg as data. Cure form (the audit's C-3): the per-form content prescriptions are declared as data (per width and form, the named contents each form must carry, the compact bar's destination name the seed entry), and the chrome family is extended to grade standing content against the declarations. Price: 5 (the declaration file and its design-side restatement, one leg extension with seeded convictions, and its SCANNERS.md entry). Closing leg: the extended chrome reading over a promoted tree with the declarations standing, the compact bar's content among the graded forms; closure is the verifier's on that account. Cross-point RP-313, RP-301. |
| RP-323 | Credential solicitation placement is expressed nowhere: no leg models where a credential input may stand relative to the acts that use its value, the flow design's placement (section 3.6, solicitation at the act) stands in prose held by no leg, and the panels that would carry the reading are opened by no drive | G | open | Filed by the detection-gap audit, second round (2026-12-25; act record webapp-loop/detection-gap-audit-2-2026-12-25.md, structural reasons S-5 and S-2), specimen F-D4 (RP-314's defect class): the Packs panel solicits the operator write token at its head, ahead of any act, in both pack states. Evidence: chrome-membership's population is chrome, not panel interiors; the loaded gate's text screens read the field's label as lawful operator text, which it is; the capture producer opens no panel. Residue named on this face: whether a surface is a write act is a design judgment; the cure's leg grades placement against the declaration, and the declaration's currency is the design line's to keep. Cure form (the audit's C-4): the solicitation's declared homes stand as data (the settings surface and the write acts the design names), and a rendered census of credential inputs across the surfaces the producer opens convicts one standing outside its declared homes. Price: 3 (one leg in the rendered family's form over the producer's opened surfaces, its declaration data, its self-test, and its SCANNERS.md entry). Closing leg: the placement leg's first readings over a promoted tree, the Packs panel among the opened surfaces in both pack states; closure is the verifier's on that account. Cross-point RP-314. |
| RP-324 | No leg probes a served route: every leg reads the tree, the built files, or a file:// drive, so a hosted rewrite answering a non-document route with the whole application document stands outside every leg's population | G | open | Filed by the detection-gap audit, second round (2026-12-25; act record webapp-loop/detection-gap-audit-2-2026-12-25.md, structural reason S-4), specimen RP-309's defect class: on production /favicon.ico returned the whole 11,142,320 B application document, convicted by a hand-run curl reading and by no instrument; the hosted face's rewrite table (vercel.json) is read by no leg for its answers. Cure form (the audit's C-5): a served-route probe set in the gate's form: the standing routes probed against the local hosted serve, a document answer convicted where a non-document answer is owed, the favicon form the seed conviction. Price: 2 (one probe leg, its route table as data, its self-test, and its SCANNERS.md entry). Closing leg: the probe set's first readings against a promoted tree's hosted serve, reading clean over the standing route table; closure is the verifier's on that account. Cross-point RP-309. |
| RP-325 | No leg weighs the built document or censuses its carriage form: the gate family's one byte ceiling is a CSS regression baseline restated to the measured value, and the built artifact's composition and fetch forms are observed by no standing leg, so a document carrying its data as eagerly decoded embedded mass, and a mount fetching a whole pack zip, pass every leg by construction | G | open | Filed by the detection-gap audit, second round (2026-12-25; act record webapp-loop/detection-gap-audit-2-2026-12-25.md, structural reasons S-4 and S-3), specimens RP-306, RP-307, and RP-308's defect classes (the checkpoint-046 document at 26,425,044 B with about 25 MB of base64 decoded and parsed on the main thread before any face stands; the 104,191,764 B asset-pack zip fetched whole at mount with a 54.3 s ingest longtask). Evidence: no leg in tools/gate/registry.mjs reads a built artifact's weight against a budget or its fetch forms against a carriage rule; css-aggregate's ceiling is restated upward to the measured value in the D-3 cure form; release-manifest-freshness compares recorded sizes to built sizes (identity, never budget); the unit suites bundle modules into temp dirs and never read the built artifact; the loaded gate asserts content and copy, its waits fixed timeouts that absorb any duration. Cure form (the audit's C-6): the document-weight-budget leg and the carriage-form census leg stand designed in the payload carriage design (its D-6 and D-7, act M6) and are in flight under that design's migration. Price: 2 for the pair, carried in the carriage design and not counted again in the audit's own total. Closing leg: the two legs' first readings over a promoted tree, standing in the gate family with their seeded convictions passing; closure is the verifier's on that account. Cross-point RP-306, RP-307, RP-308. |
| RP-326 | The Asset Viewer's viewport renders nothing for a loaded model: the stage canvas stands at zero width in the standing form, and the FIT act does not cure it | G | open | Filed by the Gemini-audit intake (2026-12-25; act record webapp-loop/gemini-audit-intake-2026-12-25.md), from the reconciliation inspection of the Gemini dev-vs-baseline audit (its dev_24), verified by the intake's own drive over dev 5895ebe (hosted composition, generic-structures standing). Evidence: the viewer opens on "[Q1] M-31 MCEAGS Hero" with its topology standing (4,668v / 2,892f / 34g) and MODELS reading 29 loaded, and the viewport area stands blank in the opening screenshot and again after the FIT act (the intake's shots viewer-gs-initial.png and viewer-gs-after-fit.png, both looked at); the stage canvas reads attribute width 960, height 260, clientWidth 0, clientHeight 260 — the canvas is laid out at zero width, so no rendering can stand in it. Source-grade observation recorded with the finding: the viewer's stylesheet (src/ui/media.css) carries multiple conflicting generations of the stage and wrap rules (.amv-stage at two heights, the non-fullscreen .vc-wrap row form standing inside the same wrap), the accumulation the sibling findings RP-327 and RP-328 stand in. Cure form: the stage canvas takes a standing width in the non-fullscreen form and the selected model renders in the viewport on open, the FIT act framing it. Closing leg: a critic or re-drive reading over a tree carrying the cure, screenshots looked at, the selected model standing rendered in the viewport on open and after FIT. Census annotation (2026-12-25, mobile surface census over the candidate at 20099b2; record webapp-loop/mobile-surface-census-2026-12-25.md): the blank stage's population extends to phone widths, the motor-t hosted viewer at 390 and 360 (7 models loaded, stage blank; inspect__default.png, visually inspected) and the standalone built-in queue at 360 (the M-31 specimen of this row's filing account, 4,668v / 2,892f / 34g, 29 loaded); the row's closing leg reads at phone widths on the same terms. Cross-point RP-327, RP-328. |
| RP-327 | The Asset Viewer's REAR and FIT buttons stretch the full width of the toolbar row | G | open | Filed by the Gemini-audit intake (2026-12-25; act record webapp-loop/gemini-audit-intake-2026-12-25.md), from the reconciliation inspection of the Gemini dev-vs-baseline audit (its dev_24), verified by the intake's own drive over dev 5895ebe (hosted composition, generic-structures standing). Evidence: the REAR button's bounding rect reads 608 by 44 and the FIT button spans the remainder of the row (the intake's shot viewer-gs-initial.png, looked at); the two acts stand as full-width bars where the row's other controls (the orbit lock, the cube) stand at their own sizes. Mechanism: the action row and its buttons carry flex growth in src/ui/media.css (.vc-action-row at flex 1 1 auto, .vc-action-btn at flex 1 1 0) inside the non-fullscreen .vc-wrap row form. Class: button sizing — a button is sized by its label and its act, never stretched to its container (the never-truncate family's sibling form). Cure form: the action row sizes its buttons to their labels. Closing leg: a critic or re-drive reading over a tree carrying the cure, screenshots looked at, REAR and FIT standing at label width in the toolbar row. Cross-point RP-326, RP-328, RP-312. |
| RP-328 | The Asset Viewer's ViewCube renders black on black: its faces carry no rest fill in any loaded sheet and its labels take the ink color on the black ground | G | open | Filed by the Gemini-audit intake (2026-12-25; act record webapp-loop/gemini-audit-intake-2026-12-25.md), from the reconciliation inspection of the Gemini dev-vs-baseline audit (its dev_24), verified by the intake's own drive over dev 5895ebe (hosted composition, generic-structures standing). Evidence: the cube renders as a solid black hexagon with its TOP, FRT, and SIDE labels barely legible (the intake's shots viewer-gs-initial.png and viewer-gs-after-fit.png, looked at); the computed fill of a .vc-face polygon reads rgb(0, 0, 0). Mechanism: .vc-face carries no rest rule in any loaded stylesheet — only the state rules at views.css:17 (.vc-face:hover and .vc-face.active) and .vc-corner.active at views.css:18 — so the SVG polygons take the default black fill while .vc-label fills with var(--bi-ink). Class: RP-300's class, a carried class standing only in state-qualified rules with no rest rule, on the viewer's own surface. Cure form: the cube's faces carry a rest fill in a loaded sheet and the labels stand readable against it in both polarities. Closing leg: a critic or re-drive reading over a tree carrying the cure, screenshots looked at, the cube's faces and labels standing readable; the css-coverage leg's reading over the cured tree is the class's keeping check, its population over SVG-carried classes the cure act's to state. Cross-point RP-300, RP-326. |
| RP-329 | The Register's ID column wraps item identifiers mid-token at phone width | G | open | Filed by the Gemini-audit intake (2026-12-25; act record webapp-loop/gemini-audit-intake-2026-12-25.md), from the reconciliation inspection of the Gemini dev-vs-baseline audit (its sbs_09), verified by the intake's own drive over dev's fresh tip (standalone composition, eaf records pack, 390x844). Evidence: every sampled identifier cell wraps mid-token — AM2-BOL-191, AM2-CLP-164, AM2-CNR-128, AM2-END-134, AM2-HLF-109, and AM2-JIG-211 each lay out across four line rects at 43px, the break falling inside the token ("AM2-BOL-" over "191"); the intake's shot mobile-register-390.png, looked at, reads the same form down the column. Class: the never-truncate family — an identifier stands whole on its face, cured by sizing and layout, never by prose beside it. Cure form: at phone width the ID column takes the width its identifiers need, or the table's phone form carries the identifier unbroken. Closing leg: a critic or re-drive reading over a tree carrying the cure at phone width, screenshots looked at, the identifiers standing unbroken down the column. Coordination: the mobile surface census in flight reads the same surface; the register was read fresh at filing (records tip 0de8a7d) and no row of that census yet carries this finding. Census annotation (2026-12-25, mobile surface census over the candidate at 20099b2; record webapp-loop/mobile-surface-census-2026-12-25.md): the class's population on this tree reads wider than the filing's eaf sample; the Register's motor-t identifiers wrap mid-token at 390 and 360 (CL9-BAT-6TMF broken after its second hyphen; register__default.png, visually inspected), the Plates index identifiers wrap on every row at both widths (PLT-MT-387-F1 broken before its figure segment), the Inspector's header chip (CL9-AIR-FLT) wraps, and the MMP card dates wrap inside the date token (2026-12-22, 2027-01-12); the row's closing leg reads these populations on the same terms, and the filing's coordination note stands answered by this census. Cross-point RP-312. |
| RP-330 | Icon-only buttons carry a visible border in their rest form across the app: the overlay close button is the named specimen of a 19-element class, 11 of them bordered at the census base | G | implemented-unverified | Filed and cured under the owner's ruling (2026-12-25; act record webapp-loop/icon-button-kit-2026-12-25.md): "If some buttons that only have a lucide icon and nothing else, it shouldn't have a border. The close button comes into mind. Consider which buttons should be its own kit, an a way to flag it in the tests or scanner." Census on this row's face (component sources plus the loaded stylesheet set, cross-checked on the rendered face in both pack states over the hosted build of dev a193610): 19 icon-only button elements in the app. Bordered at the base, 11: the Modal close, the Drawer close, the Toast dismiss, and the Toolbar overflow act, all riding the IconButton member composing Button and taking the .ui-btn 1px border whole; the ZoomStage zoom trio and the ModelViewer stage-zoom pair and the MMP calendar month pair standing as direct Button consumers under the .ui-btn and .amv-mini-btn rules (the stage pair's winning rule the ancestor-scoped .amv-stage-zoom .amv-mini-btn). Borderless already, 8: the MediaViewer toolbar six on the ToolbarButton member, the App nav toggle, and the Place scene collapse toggle. Rendered readings at the base: the Drawer close 1px solid at 36 by 36 in the pack state, the MMP pair 1px solid in both states, the Place pair transparent in both states. No governing document prescribes a bordered icon-only form. Settlement: IconButton is the kit's one icon-button member, its form restated borderless on its own element (border 0, transparent background, hover tint, focus-visible ring, hit areas compact 28 / default 36 / touch 44 with the 44px compact-width floor); the overlay close button and the toast dismiss are its named forms; its variant prop is struck, no consumer having used a non-default variant; ToolbarButton stands as its own member for toolbar rows under the same invariant. Cure landed at dev 19f2ba0 (over 0785709, ls-remote verified): the member rewritten standalone, every direct consumer repointed to it (ZoomStage trio, ModelViewer stage pair, MMP month pair, App nav toggle), the .amv-stage-zoom .amv-mini-btn rule retired whole, css-aggregate baseline restated at the measured 1159 on the composition with RP-315 through RP-318 and the fd-shell-cures delta (this act net +3). The flag: scanner leg icon-button-border (rule ICON-BUTTON-BORDER) in the shell family, registered in the registry and SCANNERS.md — a source census of icon-only elements (the member's composition derived from the member's own definition) graded against the loaded stylesheet set's rest-border cascade with ancestor compounds matched against each element's JSX ancestors; self-test PASS with seeded convictions in the direct, class-carried, raw, ancestor-scoped, ternary-icon, and member-composed forms, a bordered labelled button and a borderless icon-only button passing. Readings: base tree FAIL icon_only=19 bordered=11; cured and landed trees PASS icon_only=19 bordered=0. Verification on the loaded face: both pack states at 1440 and 390, zero page errors, 17 rendered icon-only readings with 0 bordered; screenshots inspected for the Packs drawer close in both states, the MediaViewer six, the MMP calendar surface, and the 390 home and nav-open faces (the nav toggle and the destinations drawer close standing as the member at 44 by 44). Named unexercised on the drive: the Toast dismiss (the member at compact size; no toast fired in the drives) and the Plates and ModelViewer zoom captures (their surfaces repeatedly failed to stand in drive sessions on the throttled host; both pairs are repointed to the member at compact size and their form is read by the leg's cascade over the landed tree). Standing checks on the landed tree: typecheck clean, test:unit 209/209, css-coverage errors=0, css-aggregate PASS, folder-density PASS, no-raw-native-ui PASS. Closing leg: the successor critic's loaded-face reading over the promoted tree, the Plates and ModelViewer zoom forms and the Toast dismiss named in its scope. Cross-point RP-300 (the undefined-class class, sibling apparatus), RP-326 through RP-328 (the Asset Viewer's own surface findings, untouched by this act). |
| RP-331 | The standalone folder form (payload carriage M4, design D-4) | G | implemented-unverified | The build emits the folder form: a thin index.html at the hosted weight budget (measured 1,011 B), per-destination chunks, the packs exploded in place at content-addressed member paths with registry.json, the served payload index derived per pack with every entry at its member path (1,490 payloads, census closed against the manifests). Driven offline from its own tree: every surface stands, the corpus answers, mesh and media payloads render, zero external requests. The single-file form under the same act meets its 5,000,000 B budget (3,821,057 B) with the import act exercised (tamper refused on payload hash; 645 carried payloads imported; a surface standing on an imported payload). Closing leg: M7's re-census and the successor critic account. |
| RP-332 | The Asset Viewer's header row stands half-clipped at the shell header boundary at phone widths: the viewer's title, the model select's text, and the Expand act are cut at the top, and the 2D toggle stands half-height at 360 | G | open | Filed by the mobile surface census (2026-12-25; Challenge mode over the candidate at 20099b2; record webapp-loop/mobile-surface-census-2026-12-25.md). Evidence: the Inspect default captures at 390 and 360 in both pack states (inspect__default.png, visually inspected): the "Asset Viewer" title is sliced at its midline, the model select's text is cut, the Expand act stands half out of frame at the right, and at 360 the 2D toggle likewise stands half-height; the row stands under the shell header with its upper half behind the header's boundary. Class: surface header geometry, a surface's own header row must stand whole inside the surface at phone widths. Cure form: the viewer's header row stands whole within the surface at 390 and 360, its title, select text, and acts uncut. Closing leg: a critic or re-drive reading over a tree carrying the cure at phone widths, screenshots looked at, the header row standing whole in both states. Cross-point RP-326, RP-327, RP-328. |
| RP-333 | The help affordance renders as a bare question-mark glyph standing after headings and status lines, with no label, frame, or named form | G | open | Filed by the mobile surface census (2026-12-25; Challenge mode over the candidate at 20099b2; record webapp-loop/mobile-surface-census-2026-12-25.md). Evidence (captures visually inspected): the Packs drawer's pack-status line ("motor-t (612 items) ?"), the MMP board head, the Work Packages heading row, and the I/O headings (I/O Staging and Export, Smart Paste, Count Sheet, Exports, Audit Log) each carry a lone "?" standing as the surface's help act, at 390 and 360 in both pack states. Class: control appearance, a kit act stands in the kit's form; a bare glyph is not a form. Cure form: the help act stands in a named kit form (the kit's help affordance with its standing frame and label behavior) on every surface that carries it. Closing leg: a critic or re-drive reading over a tree carrying the cure at phone widths, screenshots looked at, no bare glyph standing on the named surfaces. Cross-point RP-330 (the icon-only class's sibling), RP-240. |
| RP-334 | The Settings Motion row carries no control: its state text stands detached up-right of its label and nothing in the row acts | G | open | Filed by the mobile surface census (2026-12-25; Challenge mode over the candidate at 20099b2; record webapp-loop/mobile-surface-census-2026-12-25.md). Evidence: the Settings default captures at 390 and 360 in both pack states (settings__default.png, visually inspected) read identically (the surface is pack-independent): the Polarity row carries its segmented control in line, while the Motion row's "Motion on" text floats up-right of the "Motion" label and no toggle or control stands in the row. Class: settings row form, a settings row carries its label and its control in the row's standing alignment. Cure form: the Motion row carries its control in line with its label, in the form the Polarity row stands in. Closing leg: a critic or re-drive reading over a tree carrying the cure, screenshots looked at, the Motion row standing with its control in line. Cross-point RP-04 (the settings surface's standing account). |
| RP-335 | Kit touch targets stand under the kit's size floor at phone widths: the Work Packages Sites steppers at 24 by 24 and the help buttons at 28 wide across MMP, Work Packages, and I/O | G | open | Filed by the mobile surface census (2026-12-25; Challenge mode over the candidate at 20099b2; record webapp-loop/mobile-surface-census-2026-12-25.md). Evidence: the census drivers' target measures (the ledgers' smallTargets readings) read the Sites stepper buttons at 24x24 in both pack states and the help buttons at 28 wide on the MMP, Work Packages, and I/O surfaces, against the kit's 36px floor the shell family's header-actions leg states; the captures (wp__default.png, visually inspected) show the steppers standing small beside the surface's standing buttons. Population extension (2026-12-25, the census supplement): the Media viewer's toolbar buttons measure 28 wide in the standalone State A captures (media__default.png, visually inspected), the same sub-floor width standing on a further surface. The 28px-high native selects on the same surfaces ride RP-240's carriage and are not re-filed here. Class: touch-target floor, a tappable control stands at or over the kit's floor at phone widths. Cure form: the named controls stand at the floor in their kit forms. Closing leg: a critic or re-drive reading over a tree carrying the cure at phone widths, the drivers' target measures reading no sub-floor control on the named surfaces. Cross-point RP-240, RP-333. |
| RP-336 | The no-pack Identify surface's absence sentence names a different destination: it reads "Import a records pack to open the register." on the Identify face | G | open | Filed by the mobile surface census (2026-12-25; Challenge mode over the candidate at 20099b2; record webapp-loop/mobile-surface-census-2026-12-25.md). Evidence: the State B Identify default captures at 390 and 360 (identify__default.png, visually inspected): under the Identify title and its "Name this thing from a fragment" subline, the surface's only sentence directs the operator to open the register, a destination the sentence's own surface is not. Class: absence-form accuracy, a surface's absence sentence names its own surface and its own act. Cure form: the sentence names Identify and the import act that opens it. Closing leg: a critic or re-drive reading over a tree carrying the cure, screenshots looked at, the State B Identify sentence naming its own surface. Cross-point RP-313 (the shell naming family). |
| RP-337 | A bare destination word stands displaced at the title row's left on two mounted surfaces: "Place" above the Print Studio title and "Home" beside the Audit packet title | G | open | Filed by the mobile surface census (2026-12-25; Challenge mode over the candidate at 20099b2; record webapp-loop/mobile-surface-census-2026-12-25.md). Evidence: the mounted Print Studio captures at 390 and 360 (print-studio__default.png, visually inspected) carry the word "Place" standing alone, offset up-left of the "Print Studio - QR and Shadow Board" title; the mounted Audit captures carry "Home" in the same position beside the "FSMAO / CGRI Inspector Packet" title. No other mounted surface carries the word. Class: header composition, a surface's title row carries its title and its named acts, not a stray destination word. Cure form: the title rows stand without the displaced word, or the word stands in a named form the design prescribes, cited. Closing leg: a critic or re-drive reading over a tree carrying the cure, screenshots looked at, both title rows standing clean. Cross-point RP-313. |

Evidence supplement (2026-12-21, the loaded-state drive at
desktop width: the deployed face read read-only through the
browser route at about 07:07 EST, motor-t standing at 612
items in that profile; recorded in full at §8 of the
representation verdicts, no item's state changed):

- RP-01, RP-02, RP-04: confirmed verbatim on the panel
  (the composite prose bullets, the export instruction
  line, the version footer and Motion toggle); the panel's
  own displayed pack identifiers truncate by ellipsis on
  the face.
- RP-05: refined. At desktop width a node's contents
  render as a table with columns and per-row Detail
  buttons; the raw bullet-list form is the phone-width
  rendering of the same surface, and the item stands as
  the narrow form's degradation, the owner's phone capture
  its evidence.
- RP-08: second instance, the Register detail for vehicle
  item MT-HV-A-001: "Provenance — status: settled by" with
  the settler blank.
- RP-09: confirmed at scale on the same detail: some
  twenty fields standing as "—" (NSN, NIIN, FSC, UIC,
  part number, manufacturer, serial, model, condition,
  service dates, hours, miles, source, barcode, and more).
- RP-14: unamended. This drive observed the navigation at
  desktop width only (a grouped horizontal bar under the
  header) and carried no viewport control; the phone-width
  sliver stands on the owner's captures.

## 10. From the seed and persona comparison (SN)

Source: webapp-loop/seed-persona-navigation.md
(SEED-PERSONA-NAVIGATION-2026-12-21.md in both Drive
folders), the comparison of the current flow and
navigation (origin main at checkpoint-015) against the
original seeds on both sides and the persona set, added
2026-12-21 under §2. The owner's working assumption
governed: an element is sloppy until the comparison
clears it. Twenty-four elements were compared; ten
stand (recorded in the account, not filed here) and
fourteen verdicts of degraded or never-built are filed
below as thirteen rows (the home element and its flow
filed once, SN-04). Every row carries its seed reference
and its persona reference on its face; its alternative
is the seed form or the persona-derived form, priced in
the correction plan's terms. The published flow criteria
(FC-01 to FC-24, webapp-loop/flow-criteria-dossier.md)
grade alongside the seeds and personas; each row names
the criteria it fails. All items stand on Gemini's line
(G), owner unclaimed.

Design reference (added 2026-12-21, the flow and
navigation design act): the alternatives in this
section are the target forms of the flow and navigation
design of record, webapp-loop/flow-navigation-design.md
(FLOW-NAVIGATION-DESIGN-2026-12-21.md in both Drive
folders). Each row's alternative reads as the design's
section named in the design's section 12 mapping
(SN-01 and SN-02 to its section 3; SN-03 to section
3.4; SN-04 to section 4; SN-05 to sections 3.1 and 4;
SN-06 to section 3.5; SN-07 to section 3.7; SN-08 to
section 3.9; SN-09 to section 6.4; SN-10 to sections
3.7 and 6.5; SN-11 to section 5 (P4); SN-12 to sections
5 (P3, P5) and 6.6; SN-13 to section 6.7). The owner
adopted the design whole as the design of record on
2026-12-21. These alternatives therefore read as the
adopted design's sections. No row's state changes on
the adoption: a row closes only on a correction's
evidence, under section 2's closure rule.

| ID | Gap | Lines | State | Note |
| --- | --- | --- | --- | --- |
| SN-01 | The destination set and its grouping: fourteen destinations in four system-kind groups (Ops / Inventory / Workflow / Tools) stand where the programme's cured model carries twenty-six in seven work-named groups; twelve destinations the work names separately (Bench, Tribunal, Scan, Intake, Guardrails, Priority Matrix, Loadout, Logic Form, Events, the Audit Programme, and their kin) have no rows | G | open | Seed: T7 Console commitment 2 (one grouped destination model composed for the personas; a destination with no served surface earns no row); Lane B's cured model (26 destinations, 7 groups). Persona: P2's shortage screen standing, P3's MMP board, P4's pipeline, P6's programme views, P7's exception view. Alternative: the Lane B model restored on the current base, destinations re-standing as their served surfaces stand, the grouping by the operator's work. Source: seed-F (T7; Lane B). Price: 3. Fails FC-05, FC-06 in part. The DV-033 accounting records Lane B as not carried; this row is its flow form. |
| SN-02 | The desktop navigation form: the grouped model renders as a horizontal bar inside the header, one form only, where the seed renders the same model in two forms (a rail and an index) that cannot drift | G | open | Seed: T7 Console commitment 2 (rail and index from one model); Lane E's cured rail (216 px, grouped list standing open, rows carrying icon, count, and text badges). Persona: P7 and P3 scan standing state while a surface is worked. Alternative: the rail form on desktop from the same NAV model, Lane E's form as the derivation. Source: seed-F (T7; Lane E). Price: 1. Fails FC-06; passes FC-01 at desktop. |
| SN-03 | Served values and attention badges on destinations: the nav rows render icon and label only; no count, state, or badge stands on any destination, so the work's weight must be discovered inside each surface one at a time | G | implemented-unverified | Seed: T7 Console commitments 2 and 4 (rows carry served values; badges render only when positive; an unserved value leaves its row bare, never a zero); Lane B's served counts (Register's item count, Home's shortfalls, Place's unlocated, the port surfaces' counts). Persona: P7's first screen, P3's blocked lists, P5's priorities all begin at the nav's values. Alternative: Lane B's count-and-badge form restored through the ports, positive-only. Source: seed-F (T7; Lane B). Price: 2. Fails FC-18. Never built on this line. Execution (2026-12-24, OH-05, landed on dev at 5b83637): served values stand on the nav rows from the shell's standing ports (Home's shortfall count, positive only; Register's item total; Place's location count; Plates' plate count; Sessions' session count); a row with no served value stands bare. Closure awaits the union gate account and two-state critic. |
| SN-04 | The home projection and the decision flow: a session opens onto an analytics dashboard (BI Pareto, slicers, KPI strip, charts) and the decision queue stands as a drill-through below them, where every seed that names a home names the work itself and the Section Chief's first screen answers what needs a decision | G | open | Seed: T1 Dispatch Desk commitment 1 ("there is no home separate from the queue"; priorities carry author and date); T2 (the counter's place map); T9 ("there is no home separate from the picture"); T7 (the destination model stating what needs work). Seed-G concurrence: the dashboard is the manifest's own Readiness Ops form, carried. Persona: P7 (the exception view is the first screen), P5 (decides what waits and what cannibalizes). Alternative: the home recomposed to the decision form: the queue of what needs work first (T1's form) over the destination model stating its state (T7's form), the analytics as a destination inside it. Two priced: queue-as-home (3) or destination-model home (2). Pick: destination-model home first (2), because the shell already carries the model and N1's cure rides it; the queue stands as its first destination's form. Source: seed-F (T7 picked; T1). Price: 2 picked / 3. Fails FC-09, FC-24 in part. |
| SN-05 | Home's sub-navigation: a six-tab axis inside Home (BI Pareto, Pivot Matrix, Bay Heat-Map, Horizon, Spatial Graph, Media Mappings) stands as a second navigation, and two of its tabs duplicate destinations standing elsewhere in the model (Media; the spatial matter), the same matter reachable by two unlike paths | G | open | Seed: Lane A's shell cure (the mode switcher struck whole on F; Home is one surface in every state). Seed-G: the manifest's named modes are the axis's origin. Persona: no persona works in a mode; each loop crosses surfaces. Alternative: the tabs that are destinations (Media, Spatial) retire into their destinations; the remaining tabs stand as the surface's own views under one name. Source: cured-F (Lane A). Price: 1. Fails FC-06 in its own terms. Cross-point RP-113 (the Horizon tab's named form). |
| SN-06 | The command palette's command set: labels carry the wave codes (A1 / A2 / A3/A4 / A6) and route fragments as hints, and a Modes group offers commands the shell's handler discards (onMode maps to Register or Home; FieldOpsView has no caller), so the expert path misleads at the moment it is used | G | archived (act V3) | Closed residue: the row stands whole and unedited in webapp-loop/gap-register-archive.md (batch 1, 2026-12-21), consumed by gemini-critic-cp017-r5.md (the palette legs graded over the checkpoint-017 candidates) |
| SN-07 | The Identify trigger: Identify is a destination to navigate to (one act on desktop, two on phone), with no shell-standing trigger, no chord, and a resolution that lands on the Identify surface, where the seeds name a standing trigger, one act from anywhere, resolving into the unit or the item's place | G | implemented-unverified | Seed: T1 commitment 2 (Identify a standing queue-head act, one act from the board, never a separate home); T2 commitment 2 (a fragment keyed at the counter resolves to its place and joins the walk); T7 commitment 2 (Identify a standing shell destination, one act from anywhere). Persona: P1 reports at the gear, fragment in hand; P2 verifies etched numbers mid-transaction. Alternative: the trigger restored as a shell-standing act (palette and chord entry, one act from any surface) resolving into the item's record and place. Source: seed-F (T1, T2, T7). Price: 2. Fails FC-09, FC-17. Never built in its seed form. Execution (2026-12-24, OH-05, landed on dev at 5b83637): Identify stands as a shell act from any surface: the palette act and the G-I chord open it, and the match resolves into the item's place and the open session. Closure awaits the union gate account and two-state critic. |
| SN-08 | Deep links and return: links land on a view with one parameter and drill-through lands on a named Register item, but no return form stands: nothing restores a surface's position and state on return, where the seeds name return to the queue at its re-formed position, back along the walk, and deep links landing inside a segment of the singular record | G | implemented-unverified | Seed: T7 commitment 2 (group to destination to singular and back; deep links land inside a segment); T1 commitment 2 (return to the queue at the position it gives); T2 commitment 2 (return back along the walk); the fold line's restore cure (eleven ports re-reading their snapshot at open). Persona: every loop crosses surfaces and returns (P1, P2, P5, P6). Alternative: a return form across surfaces: each surface's standing state restored on return, the fold line's restore cure as the derivation for the state half. Source: seed-F (T7; cured-F restore cure). Price: 2. Fails FC-07, FC-16 in part. The checkpoint-016 r7 candidate claims opsTab and drillOptions persisted in URL query and history.state, surviving reload and Back/Forward on both packs (its closure P2-1, its manifest concurring) — this row's ground in part, at builder-record grade only: one builder, two documents, no tree and no capture standing. Seventh pass (gemini-critic-7.md): the state half of the return form stands in the promoted checkpoint-016's source (UnifiedApp.tsx reads and writes opsTab and drillOptions in history.state and the URL query, lines 173 to 255, read by this side), and Gemini's blind critic verified the reload persistence live on both packs, its record published in the checkpoint folder; the row moves on that leg and stands open on the queue-position and walk-return legs, which no checkpoint claims. Execution (2026-12-24, OH-05, landed on dev at 5b83637): deep links in the locate form land inside the named record on the honouring surface (the router consumes #/locate/... and the landing map names the surface per kind); the state half stood already and stands. Closure awaits the union gate account and two-state critic. |
| SN-09 | The Place flow: a 463-node tree the operator descends, node detail beside it, where the seeds name the place as a walk (locations in walk order, the tray the standing exception stop, search moving the map), a board, or a picture centered on the operator's standing place | G | open | Seed: T2 commitment 2 (the walk); T5 Shadow Board (the place as a standing board); T9 Common Picture (the picture as the place's form). Persona: P1's spatial read ("where is it"), P2's container work. Alternative: two priced: (a) the board form (T5): locations as a standing board with their state, the tree as its index — the pick, because the board serves both the read and the scan; (b) the walk form (T2) as the session form inside it, priced as the programme direction behind (a). RP-05's structured-row cure (a) stands as the display leg beneath both. Source: seed-F (T5 picked; T2). Price: 2 (a) / 2–4 (b, the standing direction). Fails FC-04 in part. Cross-point RP-05. |
| SN-10 | The Identify flow: query entry and a candidate list stand, but no scan or camera entry stands, and the match resolves onto the Identify surface rather than into the item's place or the session at hand, where the seeds name the scan as the entry and the match at the point of use | G | open | Seed: T13 Scan-to-Run (the scan is the entry; the run follows the match); T26 Point-of-Use Match (the match where the item is used). Persona: P1 at the gear, P2 at the counter. Alternative: the scan entry (IO-31's leg) plus the match landing into the item's place and the open session. Source: seed-F (T13, T26). Price: 2. Fails FC-17, FC-09 in part. Cross-point IO-31, SN-07. |
| SN-11 | The shortfall-to-requisition flow: shortfalls stand as data on three surfaces and no surface raises, states, or tracks a requisition; the requisition document number has nowhere to stand, and the Expediter's whole loop (raise, ordered / referred / in-transit / received, the AWP holds it answers) has no flow on the current base | G | open | Seed: T8 Docket (the requisition as a docketed unit with its states and its document number), gated in its record on the served decision act. Persona: P4 Material Control / the Expediter, whose work in the tracker is this loop entire. Alternative: the docket form on the served decision act, priced as CB-SF2's backend act set; this row is the flow face of that wall and carries its pointer, not a second price. Source: seed-F (T8); the contract backlog. Price: under CB-SF2. Fails FC-09 absolutely (the act does not exist). Never built on either line. Cross-point CB-SF2, SF2. |
| SN-12 | The MMP priority flow: the board stands as kanban and calendar over tasks, but priorities are the operator's slicer selections, not served data with an author and a date, and the blocked matter the board shows names no procedure it blocks (no Requirement Link) | G | implemented-unverified | Seed: T17 Priority Matrix (the priority as a served, versioned record). Persona: P5 (priorities are data with an author and a date, not a sort order chosen once); P3 (the blocked list must name the procedure each missing item blocks). Alternative: the priority record served and sorting the board, and the requirement link standing on blocked rows. Source: seed-F (T17); personas.md P3/P5 design pressure. Price: 2. Fails FC-18 in part. Execution (2026-12-24, OH-08, landed on dev at 767e8ac): the MMP priority record stands served (four priorities ranked, author Maintenance Chief, dated 2026-12-15, each with its basis), the rank derivation orders the board by the record, and HOLD_PARTS cards with a requirement reference render the blocked procedure by name. Closure awaits the union gate account and two-state critic. |
| SN-13 | The transcription confirmation flow: smart paste stages with clean / flagged / ambiguous states, but the propose-and-confirm back-fit — the transcribed record's discrepancies proposed by the system and decided class by class before anything posts — does not stand, so transcription posts through the grid's own path without the confirmation discipline that makes it trustworthy | G | open | Seed: T25 Transcription Intake (intake is period-first, propose-and-confirm; nothing posts silently); the downtime plan's D-4 (the same form for the contingency period). Persona: P1 and P2, whose standing field practice (handwriting on the printed sheet, the exact spreadsheet's cells, the phone note, transcribed after) is the flow's requirements evidence (the owner's field evidence, 2026-12-20). Alternative: D-4's propose-and-confirm form over the standing staging: discrepancies proposed per class, confirmed or corrected, then posted. Source: seed-F (T25); downtime-feature-plan D-4. Price: 2. Fails FC-22 and FC-14 in part. Cross-point IO-01, the downtime plan. |

## 11. From the inconsistency census (IC)

Source: §9 of the seed and persona comparison
(seed-persona-navigation.md), the inconsistency axis
added under the owner's direction of 2026-12-21:
inconsistency censused as a named class, in its five
forms — the same act or object in different forms on
different surfaces; the same surface behaving
differently across its states; naming and vocabulary
drift for one thing; interaction patterns changing
surface to surface without a behaviour difference;
a surface disagreeing with its neighbours over the same
underlying state. Each row names the surfaces it spans.
The blind-spot audit's BS-14 records that no standing
critic leg censuses this class. All items stand on
Gemini's line (G), owner unclaimed.

Design reference (added 2026-12-21, the flow and
navigation design act): the alternatives in this
section read as the consistency law of the flow and
navigation design of record, webapp-loop/
flow-navigation-design.md (FLOW-NAVIGATION-DESIGN-
2026-12-21.md in both Drive folders), section 9, with
IC-01 and IC-08 reading its section 8 and IC-02 its
sections 7 and 9, per the design's section 12 mapping.
The owner adopted the design whole as the design of
record on 2026-12-21; these alternatives read as the
adopted design's sections. No row's state changes on
the adoption.

| ID | Gap | Lines | State | Note |
| --- | --- | --- | --- | --- |
| IC-01 | The no-pack state speaks in one copied sentence on five surfaces ("Import a records pack to open the register") and names the wrong surface on three of them. Spans: Register, Identify, Place, Plates, Sessions | G | open | Evidence: the checkpoint-015 source, the sentence verbatim at Identify.tsx:15, Place.tsx:21, Plates.tsx:15, Register.tsx:109, Sessions.tsx:28. The class was convicted on F (home-defect register E2) and cured there (Lane C's per-surface empty states; Lane D's shared PackGateNotice form). Alternative: the shared form: each surface's empty state names its own surface and state, in Lane D's shared component. Source: cured-F (Lane C, Lane D). Price: 1. |
| IC-02 | Place's node contents are a structured table at desktop width and a raw bullet list at phone width: one surface, two compositions across its states, no behaviour difference behind them. Spans: Place (desktop and phone forms) | G | open | Evidence: RP-05's evidence supplement (the loaded-state drive against the owner's phone capture). Alternative: RP-05's picked cure (structured rows at phone width) closes this row with it. Source: own-build form. Price: rides RP-05. Cross-point RP-05. |
| IC-03 | One matter under two names in two homes: Media the route, Media Mappings the Home tab. Spans: the shell navigation, Home | G | open | Alternative: one destination under one name; the tab retires into the route (SN-05's cure). Source: cured-F (Lane A). Price: rides SN-05. Cross-point SN-05. |
| IC-04 | One destination under two labels: "Work Pkgs" in the navigation, "Work Packages" on the surface itself. Spans: the shell navigation, Work Packages | G | implemented-unverified | Evidence: UnifiedApp.tsx:92 against WorkPackagesPanel.tsx:234 (checkpoint-015 tree). Alternative: the surface's full name in the nav row; nav labels never shorten a destination's name. Source: cured-F (Lane B's rows carry full names). Price: 0.25 retire. Execution (2026-12-24, OH-05, landed on dev at 5b83637): the destination and its surface both read “Work Packages” in the nav row, on the surface itself, and in the chord indicator's title. Closure awaits the union gate account and two-state critic. |
| IC-05 | One population named three ways on one face: the pack_id "motor-t" in the header pill, the display name in the title, and the pack directory's two spellings (motor-t in the checkpoint tree, motor_t on the fold line) standing across the programme. Spans: the shell header, the packs and their manifests | G | open | The owner's named specimen of the class. Alternative: DV-027's settlement (one directory spelling) plus the pill carrying the display name the title carries. Source: the register's DV-027; Lane A's identity form. Price: rides DV-027; the pill leg 0.25. Cross-point DV-027, RP-229. |
| IC-06 | Three keyboard systems with no shared model: the shell's G-chords, Triage's letter keys (j/k/b/u/d/x/s/z), MMP's board keys; and the chord indicator's title names a destination the model does not carry ("I Inventory" for Register). Spans: the shell, Triage, MMP | G | open | Evidence: UnifiedApp.tsx (the chord map and the indicator's title), the route reference's Triage and MMP states. Seed reference: A1's keys are a surface form (seed-G); no seed names three unconnected systems. Alternative: one keyboard model stated in the shell, the chord map naming the model's own destinations, surface keys standing as its named local extensions. Source: seed-G (A1) and the shell's own chord form, unified. Price: 1. |
| IC-07 | The count act in two compositions: Sessions' session form and the I/O workspace's Count Grid, both blind/book, with different advance and commit forms for the same underlying act. Spans: Sessions, I/O (Grid) | G | implemented-unverified | Seed reference: T2's advance model is one form (the session is the surface, advancing line by line; the grid is its desktop rendering in the I/O register's Excel-form terms). Alternative: one count form with the grid as its wide rendering, the session form at phone width, one commit path. Source: seed-F (T2). Price: 2. Cross-point §10's F5 standing note in the account. Execution (2026-12-24, OH-07, landed on dev at 0edafee): the grid's retirement resolves the count act's two compositions to the one session form: one advance form and one commit path stand. Closure awaits the union gate account and two-state critic. |
| IC-08 | The empty state in two forms for the same state: the kit's EmptyStrip where a surface uses it (Place, Register, Audit, and their kin), bespoke instruction prose where it does not (Custody, Triage, Print Studio). Spans: Custody, Triage, Print Studio, against Place, Register, Audit Packet | G | open | Evidence: src/ui/overlays/EmptyStrip.tsx and its standings against RP-151, RP-163, RP-172's bespoke states. Alternative: the shared EmptyStrip form on every surface, Lane D's shared-form cure in this class. Source: own-kit (EmptyStrip); cured-F (Lane D). Price: 1. Cross-point RP-151, RP-163, RP-172. |

## 12. From the zoom and orientation census (ZP)

Source: webapp-loop/zoom-orientation-account.md
(ZOOM-ORIENTATION-2026-12-21.md in both Drive
folders), added 2026-12-21 under §2. The owner's
direction (2026-12-21 11:53 EST, addition 11:56 EST):
certain views require a separate popup for a zoom-in
rather than squishing into the available width, and
orientation is the other escape beside the popup. The
act derived the rule as FC-25 to FC-31, a numbered
addition to the flow criteria dossier, from the
pattern's sources (Baymard's product-image and
back-button research; Amazon's and eBay's published
zoom thresholds; NN/g's product-page and overlay
guidance; the games' inspection forms at their
publishers' sources — War Thunder's hangar, armour,
and X-ray modes and Protection Analysis, Destiny 2's
inspect screen, Tarkov's inspect window, World of
Tanks' Armor Inspector, EVE's fitting simulation)
and the seeds' size discipline (T5 amendment 1;
FB-T9's sector zoom; T9's ATAK extraction). One seed
gap is recorded in the account: neither side's seeds
name a game inspect form; the dossier's games sweep
mined loops, not viewer surfaces. Each surface was
graded on both legs, popup and orientation. Standing,
recorded in the account and not filed: the media
viewer (carries both legs whole), the item detail
surface (the focused surface itself), Place (its own
axis), the drill-through table (the simplification
form standing), the bay heat map (recorded with its
ground). All items stand on Gemini's line (G), owner
unclaimed.

| ID | Gap | Lines | State | Note |
| --- | --- | --- | --- | --- |
| ZP-01 | The 3D asset viewer has no focused form: a manipulation-class viewer (orbit, X-ray, isolate, slice, explode, outliner pick) stands embedded at the foot of a card panel inside a Home sub-tab, its canvas floored at 240 by 220 px, its own zoom a camera slider inside that stage | G | open | Rule: FC-25 (i) and (iv), FC-26 (webapp-loop/zoom-orientation-account.md §2). Sources: the games' inspection forms (War Thunder's modes on the full-size hangar model; Destiny 2's inspect screen) — the class opens dedicated at working size, its manipulations inside. Evidence: the checkpoint-015 source (AssetModelViewer.tsx whole; SpatialModelsPanel.tsx:483; SpatialGraphTab.tsx:125). Alternative: the viewer opens as a focused surface (the kit Modal's form or a dedicated route) carrying the same model, its toolbar, outliner, and inspector, return restoring the panel as it stood. Source: games (§2.1 of the account); own-kit (Modal). Price: 2. Cross-point RP-105, RP-117. Candidate note (gemini-critic-cp016-r7.md): the r7 candidate's anti-squish sweep claims cures in this row's surface class (SVG text and labels at the 10px floor across the spatial panels; the viewer status face cured at zero models), at builder-record grade only — no focused form is claimed, and the source and captures stand unpublished. The row does not move. Candidate pass (gemini-critic-cp017-r1.md): the checkpoint-017 r1 candidate answers the focused form at candidate grade: the fullscreen viewer stands in source as a portal dialog (role dialog, aria-modal true) carrying the same model with its toolbar and controls, opened from the Expand control and closed on Escape in this side's drive of the published bundle, and the candidate's landscape fullscreen capture reads the form standing; the return leg stands in part (focus return claimed; the working surface's state restoration on return not separately driven). The row does not move on candidate evidence. |
| ZP-02 | The 3D asset viewer's orientation: width-needing content (stage, outliner, inspector — three columns of one act) served in portrait with no axis form standing: no orientation request, no landscape form, no axis simplification of its own | G | open | Rule: FC-28, FC-29. Evidence: the checkpoint-015 tree carries no orientation request and no orientation media query in any stylesheet (the only landscape strings are spreadsheet page-setup values). Alternative: the FC-29 order — request landscape where the platform grants it (a rotate state where it does not), the toolbar shed to the inspector/overflow in the constrained axis (RP-105's priced cure), the focused form of ZP-01 as the third form. Source: seed-F (T5 amendment 1, chrome counted); RP-105. Price: 1 (rides ZP-01's surface). Cross-point RP-105. Candidate note (gemini-critic-cp016-r7.md): the r7 candidate's anti-squish sweep claims the portrait spatial height floor (65vh) among its P0 cure classes, at builder-record grade only — no axis form (landscape request, rotate state, or axis simplification) is claimed, and the evidence stands unpublished. The row does not move. Seventh pass (gemini-critic-7.md): moved on the height-floor leg: the promoted checkpoint-016's r7 stabilization sheet carries the portrait spatial floor (66vh min-height for the spatial surfaces in portrait at phone width, read by this side in the extracted tree) and the sweep records stand in-tree at PASS; no axis form stands in the tree (no orientation request, no rotate state), so the row stands open on the axis legs. Candidate pass (gemini-critic-cp017-r1.md): the checkpoint-017 r1 candidate answers the axis leg's first form at candidate grade: the fullscreen path requests screen.orientation.lock("landscape") inside the gesture (errors swallowed) and unlocks on exit, and the portrait hint stands ("Rotate to landscape for a wider view."), read in source and on the candidate's landscape capture; the rotate state where the lock is refused does not stand (the hint is a prompt, not a state). The row does not move on candidate evidence. Candidate pass (gemini-critic-cp017-r3.md): the axis leg's touch-target sizing now stands but is media-gated to portrait: the 44px rules stand behind the <=640px media block in the polish stylesheet, so this side's census reads 84 sub-44 controls (54 sub-24) at each of 844x390 and 768x1024 on the r3 candidate's spatial surface, against a cured portrait surface; the row's axis class stands in the sizing form, and the cure (the sizing keyed to the coarse pointer or to width and height jointly) attaches to this row in the verdict's convictions. Candidate pass (gemini-critic-cp017-r5.md): the gate leg is cured at candidate grade on the r5 candidate: the 44px block now stands behind @media (max-width: 1024px), (max-height: 500px), (pointer: coarse) (the polish stylesheet, line 256), and this side's census of the spatial surface reads 2 sub-44 visible boxes at each of 390x844, 844x390, and 768x1024 (the help buttons at 22x22, their 44px hit targets standing in source), against r3's 84 at each wider viewport; the scope leg stands in two instances outside the widened block's scopes (the BI empty state's Import Pack button at 78x20 on the phone home; the media surface's 35 sub-44 controls at 390x844, its zoom controls at 36x29 among them), and the remaining cure (the rule stated over the control classes themselves) attaches to this row in the verdict's convictions. The row does not move on candidate evidence. Candidate pass (gemini-critic-cp017-r6.md): the scope leg moves in both directions on the checkpoint-017 r6 candidate: the media surface's viewer controls are cured on this side's phone drive (the seven .ui-mv-controls buttons at 44x44, one 85x44, against r5's 36x29 zoom controls), the BI empty state's Import Pack button stands at 78x20 for the third candidate running, and a new sub-44 class stands on the phone spatial surface (12 sub-44 visible boxes, 8 sub-24: the ViewCube snap controls the candidate's AMV-UI unification introduced, Snap to Isometric view at 8x8 among them, and the header controls at 36 tall), the spatial census at 844x390 and 768x1024 reading only the two help buttons as at r5; the remaining cure (the rule stated over the control classes themselves) attaches to this row in the verdict's convictions. The row does not move on candidate evidence. Candidate pass (gemini-critic-cp017-r8.md): the scope leg moves in both directions on the checkpoint-017 r8 candidate: the media surface's viewer controls stand cured on this side's phone drive (44x44, as at r6), the BI empty state's Import Pack button stands at 78x20 for the fourth candidate running, and the phone spatial ViewCube snap class stands exactly as at r6 (12 sub-44, 8 sub-24, the isometric snap at 8x8); new instances stand in the candidate's own compaction (the phone home's header controls at 36 tall; the landscape spatial header controls at 32 tall, the 844x390 census reading 5 sub-44 against r6's two help buttons; the phone media surface at 31 sub-44, its relation chips at 27 tall among them), and the R6-LAND-05 cure's landscape head clips its own controls on the same surface (the .amv-head locked at 38px against its 44px controls, a 6px clip under overflow hidden, measured on this side's drive, the cure's canvas figures verifying exactly beside it: top 165, bottom 391, height 226, visible 225); the fullscreen stage stands capped at 46 percent of the landscape viewport's height inside a full-height dialog (the R7-FS-CLIP-01 cap unscoped by orientation; Gemini's r8 audit's P1-01 concurs, its ViewCube-disappearance companion not standing on this side's drive); the remaining cure (the rule stated over the control classes themselves, the head's height keyed to its controls, the stage cap scoped to portrait) attaches to this row in the verdict's convictions. The row does not move on candidate evidence. Promoted pass (gemini-critic-9.md): the scope closes in part and stands in part on the promoted checkpoint-018. Closed in part: the phone media surface reads 1 sub-44 control on this side's census at 390x844 (the stand-in checkbox input at 24x24, of 50 visible controls), the tabs, rows, and pagination standing at 44 on the builder's verify figures with the 44px rules standing in the polish CSS in source; the mobile Pareto clip is cured on the builder's figures (pareto_right_clipped false, fully above the fold) with the responsive-SVG form standing in source; the landscape head stands unclipped on this side's drive (clientHeight 46, scrollHeight 46). Standing in part: the ViewCube face hit areas (the builder's own verify at 48x24 and 24x36; this side's phone census reading the same geometry, the REAR and FIT groups at 32x19 in the 80px phone cube; the ISO snap's transparent hit circle at 20px across in source), the landscape head's model select at 240x36 on this side's drive, and the media checkbox input at 24x24. The row stands open on those legs, its cure the scope stated over the control classes Candidate pass (gemini-critic-cp019-r1.md): the scope moves in both directions on the checkpoint-019 r1 candidate. The phone media surface stands compacted (53 visible controls, 1 sub-44, the checkbox input, on this side's census; the media frame's top at 699 above the 844 fold, its bottom at 981 below it). The ViewCube hit expansion stands in source (gc4-17-cp019-media.css, ::after inset -12px -6px on the rear and fit buttons) and reaches 44x43 on the builder's standing visible figures (32x19), one pixel short on the height axis, the face polygons and ISO snap standing outside it. The landscape header rule stands in source (the max-height 500px block at min-height 44px) and fails in part on this side's drive at 844x390 (the theme buttons at 44, the search, packs, and home buttons at 32 tall in a 34-tall header). The row does not move on candidate evidence. Candidate pass (gemini-critic-cp019-r2.md): the scope moves in source and stands on the driven face on the checkpoint-019 r2 candidate. The ViewCube expansion is widened in source (gc4-17-cp019-media.css, the rear and fit ::after at inset -13px -8px with a min-height 20px / min-width 32px rule), its arithmetic over the builder's standing visible figures (32x19) reaching 48 wide by 45 tall; on this side's spatial drive the cube's faces render as SVG text and polygons (REAR and FIT labels at 6px rendered height, TOP/FRT/SIDE at 7px), no button[data-testid="viewcube-*"] element standing on the driven face, and the orbit lock button reads 54.6x17.4 visible. The landscape header's widened selector (header button, .gc4-topbar button, .gc4-header button at min-height 44px in the max-height 500px block) fails on this side's drive at 844x390 exactly as at r1 (the header at 34 tall, the theme buttons at 44, the search, packs, and home buttons at 32 tall); Gemini's devil's-advocate panel over the candidate records the same failure and adds the spatial canvas leg (the landscape canvas at height 198px, min-height 196px in gc4-16-r8-polish.css lines 384 to 390, read by this side in source) and the media callout badge overlap leg (badges "1" and "2" overlapping 5.8x4.3px at 390x844 on the panel's drive; the in-tree media overlay guard's 4-label legend scope does not cover the callout badges, so the leg stands at the panel's grade). The phone media census stands as at r1 (53 visible controls, 1 sub-44, the checkbox input; the media frame's top at 699, its bottom at 981). The remaining cure (the sizing stated over the control classes as they render) attaches to this row in the verdict's convictions. The row does not move on candidate evidence. Candidate pass (gemini-critic-cp019-r3.md): the scope moves in both directions on the checkpoint-019 r3 candidate. The landscape header leg closes at candidate grade on this side's drive (the header at 36 tall, every header button at 44 at 844x390, the 32px override's removal standing on the driven face); the ViewCube legibility leg stands cured on this side's drive (the cube's labels at 11 to 12px rendered on the rebuilt 100x100 viewBox, the lock button at 72x44); the landscape canvas reads 782x242 on this side's drive, its zoom controls below the fold (the canvas bottom at 425, the Fit control's bottom at 415); the badge-overlap leg is answered (the rebuilt guard's scope covering the callout badges, its negative test against r2 catching the 5.8x4.3px overlap, the r3 face at zero overlaps). Standing: the phone media Load Pack button past the viewport's right edge (right 423 against 390, the panel recording it clipped mid-word); the landscape media face at 18 sub-44-height controls on this side's census (the relation filters at 27, the callout chips at 24, Prev and Next at 32); the bay floorplan's legibility leg (26 of its 32 labels under 10px on this side's desktop drive, the panel's DA-CP19R3-P0-01, its cure the zoomable or level-of-detail form); the phone spatial relation chips past the edge (facing 433, part of 493, same as 565). The phone media census reads 42 visible controls, 1 sub-44 (the checkbox input), the media frame's top at 641, its bottom at 947. The row does not move on candidate evidence. Candidate pass (gemini-critic-cp019-r4.md): the scope moves in both directions on the checkpoint-019 r4 candidate. The media legs land: the phone media face clips nothing on this side's drive (the wrap standing in source), and the landscape media sub-44-height set falls from 18 to 4 residuals (a 13x13 icon input, the pager select at 32, two text rows), the relation filters and callout chips at 44. The composition leg stands contradicted: the wrap pushes the wireframe stage to and below the fold (the phone frame's top at 791 against r3's 641, its bottom at 1097; the landscape frame's top at 391 against the 390 fold), the panel measuring top 875 and 409 in its figures. The bay legibility leg stands in its collision form (zero of 32 labels under 10px on this side's desktop drive; 6 pairwise label collisions over the same labels, the panel counting 8 to 10 per viewport; the cure the zoomable or level-of-detail form, the font bump inside fixed boxes now measured in both directions). The landscape canvas regresses to 782x238 on this side's drive (2px under the 240 floor r3 met at 242; the panel measuring the same 238), its docked Fit control cured in the same delta (44x44, bottom 371, above the fold). The spatial relation chips stand past the phone's edge exactly as at r3 (433, 493, 565), the delta's wrapping not reaching that strip. The row does not move on candidate evidence Candidate pass (gemini-critic-cp019-r5.md): the scope moves on the checkpoint-019 r5 candidate. The bay legibility leg moves from size to collision (32 labels at or over 10px; exactly one true pairwise collision on this side's drive, the panel counting its set higher with badge-glyph pairs included); the landscape canvas stands at 782x242 with its Fit dock at 44x44; the media drawer stands collapsed on phone and landscape (its summary at 46px), the wireframe inside the fold on both; the phone media census stands at 42 controls, 1 sub-44 (the checkbox input); the landscape media residuals stand at 4, as at r4; the desktop bay wrap stands open (clientWidth 664 against scrollWidth 740). The row does not move on candidate evidence. Candidate pass (gemini-critic-cp019-r6.md): the bay collision leg closes at candidate grade on the r6 candidate (zero true collisions at every viewport on this side's drives) and the spatial button-overlap census stands at zero at every viewport; the desktop bay wrap stands open on the same figures (664 against 740; the closure's full-width claim falling on desktop, the panel's DA-CP19R6-01); every other figure stands as at r5. The row does not move on candidate evidence. Promoted pass (gemini-critic-10.md): the scope stands as graded on the r6 candidate, the promoted tree being that tree whole: closed in part further (the bay collisions at zero, the button overlaps at zero, the landscape canvas and dock, the drawer form, the landscape media residuals at 4) and standing in part (the desktop bay wrap at 664 against 740, the phone checkbox input at 24x24, the ViewCube REAR and FIT faces at 40x23 hidden at tablet and landscape, the mobile header at 118px against the 112 to 115 band). The row stands open on those legs |
| ZP-03 | The 2D orthographic five-view cannot be read at size: five projections (side, front, rear, top plan, isometric) render as small inline SVG cards with no open-large form, no zoom, and no way to take one projection to reading size | G | open | Rule: FC-25 (iii). Sources: NN/g's product-page must-have (an enlarged view of the images); Baymard's measured abandonment where enlargement fails. Evidence: the checkpoint-015 source (AssetModelViewer.tsx, the amv-ortho-grid). Alternative: a projection opens focused at reading size (the C6 media viewer's form re-used), in landscape where the device stands portrait. Source: own-kit (MediaViewer). Price: 1. |
| ZP-04 | The bay and yard plan's yard level in portrait: the plan's sector zoom stands (Yard to Bay to Tool Room under a breadcrumb, Back by Esc), but no axis form stands, so the whole 540-unit yard frame renders at phone width with its labels at roughly 4 to 7 px effective, below the legible floor, and the focused zones are reached only after the yard level has been read | G | open | Rule: FC-28, FC-29; the popup leg stands answered by the sector form and is not the row. Sources: seed-F (FB-T9: sector zoom as the picture's navigation device, the full picture one act away; T5 amendment 1). Evidence: the checkpoint-015 source (SpatialModelsPanel.tsx:270-305); RP-90's label instances on the same face. Alternative: the FC-29 order at the yard level — landscape on request, or the portrait form opening on the operator's standing zone with the yard one act away (FB-T9's form inverted for the narrow axis). Source: seed-F (FB-T9). Price: 1. Cross-point RP-90, SN-09. Candidate pass (gemini-critic-cp017-r3.md): the plan surface's density leg stands against the closure's anti-squish bill: this side measured 9 pairwise text collisions in the bay-plan SVG at 1440x900 on the checkpoint-017 r3 candidate (Gemini's own r3 audit measured 12 across viewports), the sweep's script standing in neither candidate tree; the collisions are this row's density leg, distinct from its size leg, and their cure (the SVG text re-layout to zero pairwise intersections at the standing viewports) is priced inside this row's surface claim. Candidate pass (gemini-critic-cp017-r5.md): the density leg is cured at candidate grade on the r5 candidate: this side's pairwise measurement of the published bundle reads 0 intersecting text boxes in the bay-plan SVG (32 texts) and 0 in the relation-graph SVG (12 texts) at each of 1440x900, 390x844, 844x390, and 768x1024, and the scroll cue stands on the shell at phone width (the r4 audit's P2-A answered); the sweep's script still stands in neither candidate tree, its zero as a count on the builder's record, this leg carried by this side's own measurement. The row does not move on candidate evidence. Candidate pass (gemini-critic-cp017-r6.md): the density leg stands cured at candidate grade on the r6 candidate: this side's pairwise measurement of the published bundle reads 0 intersecting text boxes in the bay-plan SVG (32 texts) and 0 in the relation-graph SVG (12 texts) at each of 1440x900, 390x844, 844x390, and 768x1024, and the scroll cue stands on the shell at phone width with the sub-tab bar clipping 0px, as at r5. The row does not move on candidate evidence. Candidate pass (gemini-critic-cp017-r8.md): the density leg stands cured at candidate grade on the r8 candidate: this side's pairwise measurement of the published bundle reads 0 intersecting text boxes in the bay-plan SVG (32 texts) and 0 in the relation-graph SVG (12 texts) at each of 1440x900, 390x844, 844x390, and 768x1024, and the scroll cue stands on the shell at phone width with the sub-tab bar clipping 0px, as at r5 and r6. The row does not move on candidate evidence. |
| ZP-05 | The plate detail's image cannot be enlarged: the held plate image renders as a plain inline image at the column's width, with no zoom, pinch, lightbox, or open act, while the parts table below it keys to the callouts the image carries | G | implemented-unverified | Rule: FC-25 (ii) and (iii), FC-26. Sources: Baymard (images that could not be zoomed sufficiently a direct cause of abandonment; 40 percent of top mobile sites failing pinch/tap zoom); Amazon's and eBay's published enablement thresholds (the zoom exists because the asset resolves finer than its rendering). Evidence: the checkpoint-015 source (Plates.tsx:64-66). Alternative: the plate image opens in the kit's own media viewer form (C6 of the account: inline zoom and pan, the full-screen lightbox), the build's standing form one surface over. Source: own-kit (MediaViewer). Price: 1. Cross-point RP-61 to RP-65 (the detail's composition rows). Execution (2026-12-24, OH-04, landed on dev at 1c6770a): inline zoom and pan stood on the shared stage; an Enlarge act now opens the plate on the shared stage in a modal, the lightbox leg standing. Closure awaits Union 2's gate account and two-state critic. |
| ZP-06 | The item detail's photographs never render: photographs held against an item stand as a text list of internal IDs and captions, no image at any size, so the condition evidence the detail serves cannot be looked at, let alone enlarged | G | implemented-unverified | Rule: FC-25 (ii) — the row stands past the rule's floor: the media does not reach the face in any size. Evidence: the checkpoint-015 source (Register.tsx, the photographs block); the checkpoint's loaded mobile item-detail capture reads the same detail form. Alternative: each held photograph renders in the detail and opens in the kit's media viewer form, as ZP-05's cure on the plate. Source: own-kit (MediaViewer). Price: 1. Cross-point RP-57 (the list's composition). Execution (2026-12-24, OH-04, landed on dev at 1c6770a): the item detail's photographs render (image and caption) and each opens in the viewer form; a photograph with no resolvable rendition reads 'No rendition held for this photograph.' Closure awaits Union 2's gate account and two-state critic. |

## 13. From the spatial hiddenness census (SH)

Source: webapp-loop/spatial-hiddenness-account.md
(SPATIAL-HIDDENNESS-2026-12-21.md in both Drive
folders), added 2026-12-21 under §2. The owner's
question (2026-12-21 16:59 EST): with all the 3D
models and the 2D SVGs made, does the spatial
capability feel hidden, played from a game, game
engine, or CAD perspective. The act censused the
promoted checkpoint-016 tree on main (6b67812) for
the corpus's presence: the packs hold 308 spatial
asset files (EAF 161: 71 OBJ, 89 SVG; Motor T 147:
64 OBJ, 83 SVG), an embedded mesh pack of 29
loadable EAF models, 7 Motor T archetypes with mesh
paths, and a Motor T bay and yard scene contract.
The verdict is hidden, in four ways: by name (no
destination announces it; the spatial matter is the
fifth of six sub-tabs inside Home, labelled Spatial
Graph), by path (two acts and a full panel's scroll
to the viewer at the panel's foot), by carriage
(the viewer's embedded pack is an empty constant in
the shipped bundle; the 29-model pack file is read
by no code path; the only load act is a file the
operator supplies), and by extent (no face states
the corpus's counts or an item's model coverage).
On Motor T, the population the deployment serves,
the panel returns an isolation paragraph while the
pack carries its own corpus whole. The manipulation
toolset itself (orbit, ViewCube, X-Ray, isolate,
slice, explode, outliner) was attacked against the
seeds and stands, recorded in the account, not
filed. The grading's seeds: War Thunder's hangar
and Destiny 2's and Tarkov's inspect forms (the
publishers' sources, through the zoom account
§2.1), the CAD viewport-first anchor (the
home-defect register; the design §6.4), T9's ATAK
extraction, and Figma and VS Code on a narrower
ground; the game-engine leg is recorded in the
account as a seed-corpus gap (the specimen register
holds no engine and no CAD tool), the second such
gap filed (the first: DV-017's). Four design gaps
in the adopted design are priced in the account
(DG-1 the model of record gives the capability no
home, 1; DG-2 carriage nowhere stated, 0.5; DG-3 no
extent or coverage statement designed, 0.5; DG-4
the population condition's loophole, 0.25) and
stand as the rows' cure forms. DG-1's cure form stands executed in the OH-06 act (2026-12-24, landed on dev at f4b1ec5): the model of record carries the capability as a named entry (the Models entry, Find group, served, the inspect view); DG-2 to DG-4 stand as priced. All items stand on
Gemini's line (G), owner unclaimed.

| ID | Gap | Lines | State | Note |
| --- | --- | --- | --- | --- |
| SH-01 | The spatial capability has no name in the navigation model: 14 destinations in four groups, none announcing the models or the viewer; the spatial matter stands as the fifth of six sub-tabs inside Home, labelled Spatial Graph, a relation graph's name over the model library | G | implemented-unverified | Seeds: War Thunder's hangar (the vehicle is the surface, its modes layered over it; the zoom account §2.1); T9's ATAK extraction (the map is the whole display, no home separate from it). Evidence: the checkpoint-016 source (UnifiedApp.tsx, the destination model; ReadinessOpsPanel.tsx, the sub-tab bar). Cure form: the design gap DG-1 in the account §5 (the model of record carries the capability as a named entry, its home decided on the record), then the entry rendered under the design §3.2's row-admission rule. Price: 1. Cross-point SN-01 (the model that lost destinations), RP-117. Candidate note (gemini-critic-cp017-r1.md): the checkpoint-017 r1 candidate answers the surface leg at candidate grade (the surface heads name the capability: "Spatial Models & Bay", "Spatial Models & Fleet Archetypes", "Asset Viewer") and stands on the destination leg: the navigation destination still reads "Spatial Graph" in this side's drive of the loaded face, DG-1's named entry not standing. The row does not move on candidate evidence. Candidate pass (gemini-critic-cp017-r3.md): the naming moves a step at candidate grade: the Home sub-tab now reads "Spatial" and the palette entry reads "Spatial Graph & 3D/2D Viewer" in this side's drives of the r3 candidate (the r1 pass read the destination as "Spatial Graph"), and the row stands on the destination leg: DG-1's named entry still does not stand. The row does not move on candidate evidence. Candidate pass (gemini-critic-cp017-r5.md): the naming stands where r3 left it at candidate grade: the Home sub-tab reads "Spatial" and the palette entry reads "Spatial Graph & 3D/2D Viewer" in this side's drives of the r5 candidate, and the row stands on the destination leg: DG-1's named entry still does not stand; Gemini's r5 audit names the same palette leg in its rubric. The row does not move on candidate evidence. Candidate pass (gemini-critic-cp017-r6.md): the naming stands where r5 left it on the checkpoint-017 r6 candidate (the pass did not re-attack the destination leg beyond the standing reads; the candidate claims no movement on it), and the row stands on the destination leg: DG-1's named entry still does not stand. The row does not move on candidate evidence. Candidate pass (gemini-critic-cp017-r8.md): the naming stands where r5 and r6 left it on the checkpoint-017 r8 candidate (the Home sub-tab reads "Spatial" and the palette entry reads "Spatial Graph & 3D/2D Viewer" on this side's drives), and the row stands on the destination leg: DG-1's named entry still does not stand. The row does not move on candidate evidence. Execution (OH-06, landed on dev at f4b1ec5): the row moves open to implemented-unverified on the destination leg cured in this act: DG-1's named entry stands in the model of record (the Models entry, Find group, served, the inspect view); the row's remaining legs read at the union critic. |
| SH-02 | The 3D viewer ships empty: its embedded pack is an empty constant in the source and in the built artifact ("No models embedded"), the EAF pack's 29-model embedded mesh pack is referenced by no code in src, server, api, tools, or scripts, and the viewer's only load path is a .zip the operator supplies (button or drag-and-drop), so arrival to manipulating a model has no route through the face | G | open | Seeds: CAD viewport-first (the home-defect register's anchor; the design §6.4): the viewport first, its object standing. Evidence: the checkpoint-016 source (AssetModelViewer.tsx, the empty embedded pack and the zip hydrator as its only load path; the tree-wide search for the mesh pack's readers) and the hosted artifact's own strings. The manipulation toolset stands and is not the row (the account §3, H7). Cure form: DG-2's standing-state clause (the viewer opens on the loaded pack's model set; the file-supplied load an additional act, not the only one), then the carriage leg through the pack and ports seam for both populations. Price: 2. Cross-point ZP-01 (the focused form), SH-03, SH-05. Candidate note (gemini-critic-cp017-r1.md): the checkpoint-017 r1 candidate answers the carriage leg at candidate grade: the meshes are wired through build-time virtual modules in build.mjs (the EAF pack's embedded-meshes file at model_count 29, the Motor T pack's embedded-meshes-mt.json at 7 archetypes, both counted by this side), "No models embedded" reads zero in both artifacts, and this side's drive of the published bundle reads 29 models standing in the no-pack scope; the zip load stands as an additional act, not the only one. The row does not move on candidate evidence. Candidate pass (gemini-critic-cp017-r3.md): the carriage leg re-verifies at candidate grade on the r3 candidate: "No models embedded" reads zero in both artifacts and this side's drives read 29 models standing in the no-pack scope on desktop and phone. The row does not move on candidate evidence. Candidate pass (gemini-critic-cp017-r5.md): the carriage leg re-verifies at candidate grade on the r5 candidate: "No models embedded" reads zero in both artifacts and this side's drives read 29 models standing in the no-pack scope on desktop and phone. The row does not move on candidate evidence. Candidate pass (gemini-critic-cp017-r6.md): the carriage leg re-verifies at candidate grade on the r6 candidate: "No models embedded" reads zero in both artifacts and this side's drives read 29 models standing in the no-pack scope ("29 embedded (EAF)"). The row does not move on candidate evidence. Candidate pass (gemini-critic-cp017-r8.md): the carriage leg re-verifies at candidate grade on the r8 candidate: "No models embedded" reads zero in both artifacts and this side's drives read 29 models standing in the no-pack scope ("29 embedded (EAF)"). The row does not move on candidate evidence. |
| SH-03 | The Motor T branch of the spatial panel hides a pack that carries its own spatial corpus: on the population the deployment serves by default, the panel returns one paragraph ("EAF reference models are hidden to keep packs strictly isolated") while the Motor T pack in the same tree carries 147 asset files, 7 archetypes with mesh and SVG paths, and a bay and yard scene contract | G | open | Evidence: the checkpoint-016 source (SpatialModelsPanel.tsx, the isMt branch) against the pack's own files (packs/motor-t/assets, archetypes.json, bay_yard_scene_contract.json, the manifest's archetype_count 7). The relation graph stands on the population (17 entities, 18 edges); only the models are withheld. Cure form: DG-4 (the design's population condition stated against the pack's own contents; isolation governs data scoping, never a pack's own assets), then the branch cure: the pack's scene contract and archetypes stand in the panel as the EAF population's do. Price: 1. Cross-point SH-02. Candidate note (gemini-critic-cp017-r1.md): the checkpoint-017 r1 candidate answers the branch leg at candidate grade: with the register of record's Motor T pack standing in this side's drive, the panel head reads "Spatial Models & Fleet Archetypes" with "7 embedded (Motor T)" and "7 models loaded", and the isolation paragraph does not stand. The row does not move on candidate evidence. Candidate pass (gemini-critic-cp017-r3.md): the branch leg re-verifies at candidate grade on the r3 candidate: with the Motor T pack standing in this side's drive, the panel head reads "Spatial Models & Fleet Archetypes" with "7 embedded (Motor T)" and "7 models loaded", and the isolation paragraph does not stand. The row does not move on candidate evidence. Candidate pass (gemini-critic-cp017-r5.md): the branch leg re-verifies at candidate grade on the r5 candidate: with the Motor T pack standing in this side's drive, the panel head reads "Spatial Models & Fleet Archetypes" with "7 embedded (Motor T)" and "7 models loaded", and the isolation paragraph does not stand. The row does not move on candidate evidence. Candidate pass (gemini-critic-cp017-r6.md): the branch leg re-verifies at candidate grade on the r6 candidate: with the Motor T pack standing in this side's drive, the panel head reads "Spatial Models & Fleet Archetypes" with "7 embedded (Motor T)", and the isolation paragraph does not stand. The row does not move on candidate evidence. Candidate pass (gemini-critic-cp017-r8.md): the branch leg re-verifies at candidate grade on the r8 candidate: with the Motor T pack standing in this side's drive, the panel head reads "Spatial Models & Fleet Archetypes" with "7 embedded (Motor T)", and the isolation paragraph does not stand. The row does not move on candidate evidence. |
| SH-04 | No face states the spatial corpus's extent or an item's model coverage: no model count, mesh count, or coverage figure stands on the panel, the viewer, Home, or any destination; the extent statements exist only inside pack manifest files no surface reads aloud, and the item record carries no model standing in either direction | G | open | Seeds: the engines' asset browser announcing its library (recorded in the account as a seed-corpus gap; the narrower ground is Figma's and VS Code's surface membership); the design's own served-count form for destinations (Lane B's model, counts served, badges only while positive). Evidence: the checkpoint-016 source and pack manifests (EAF entry_count 161 with format counts; Motor T assets-154, archetype_count 7, stated in files only); the viewer's face stating "No models embedded" and its inspector "0 loaded" (SH-02's ground). Cure form: DG-3's statement forms (the corpus's counts on the spatial surface, served from the pack manifest; a model standing on the item record in both directions). Price: 1. Cross-point SH-01. Candidate note (gemini-critic-cp017-r1.md): the checkpoint-017 r1 candidate answers the spatial-surface leg at candidate grade (the viewer's face states its counts on both populations, "29 embedded (EAF)" and "7 embedded (Motor T)" with the models-loaded counts, and the status strip's MODELS figure stands on the candidate's palette capture) and stands on the item-record leg: no model standing in either direction was read on any item record in the pass. The row does not move on candidate evidence. Candidate pass (gemini-critic-cp017-r3.md): the spatial leg re-verifies at candidate grade on the r3 candidate (29 EAF models standing no-pack; 7 Motor T archetypes standing loaded, the panel head and models-loaded counts reading as at r1) and the row stands on the item-record leg: the detail read on this side's drive stood with no model standing and no model act. The row does not move on candidate evidence. Candidate pass (gemini-critic-cp017-r5.md): the spatial leg re-verifies at candidate grade on the r5 candidate (29 EAF models standing no-pack; 7 Motor T archetypes standing loaded, the panel head and models-loaded counts reading as at r1) and the row stands on the item-record leg: the detail read on this side's drive stood with no model standing and no model act; Gemini's r5 audit names the same leg in its rubric. The row does not move on candidate evidence. Candidate pass (gemini-critic-cp017-r6.md): the spatial leg re-verifies at candidate grade on the r6 candidate (29 EAF models standing no-pack; 7 Motor T archetypes standing loaded, the panel head and embedded counts reading as at r1) and the row stands on the item-record leg: the detail read on this side's drive stood with no model standing and no model act. The row does not move on candidate evidence. Candidate pass (gemini-critic-cp017-r8.md): the spatial leg re-verifies at candidate grade on the r8 candidate (29 EAF models standing no-pack; 7 Motor T archetypes standing loaded, the panel head and embedded counts reading as at r1) and the row stands on the item-record leg: the detail read on this side's drive stood with no model standing and no model act, and no Open Spatial Map jump stood on the detail face. The row does not move on candidate evidence. |
| SH-05 | No act on an item record reaches its model: the Register detail offers no inspect-model act and the plate path reaches the plate, not the model; the one path is the command palette's spatial jump, unsigned and undiscoverable except by palette search, landing in the empty viewer of SH-02 | G | open | Seeds: Destiny 2's inspect and Tarkov's inspect (one act from the record to the full-screen inspect, its acts inside; the zoom account §2.1). Evidence: the checkpoint-016 source (CommandPalette.tsx, the jump's only emitter; SpatialModelsPanel.tsx, its listener; the Register and Plates surfaces' acts). Cure form: an inspect act on the item record in the inspect class's form, landing on the model under the design §3.9's jump law with FC-31; rides SH-02's carriage. Price: 1. Cross-point ZP-05, ZP-06 (the plate and photograph legs), SH-02. |

## 14. From the Motor T parts-lookup audit (MT)

Source: webapp-loop/motor-t-parts-lookup-audit.md
(MOTOR-T-PARTS-LOOKUP-AUDIT-2026-12-22.md in both
Drive folders), added 2026-12-22 under §2. The audit
measured the parts-lookup job (a HMMWV discrepancy to
the exact part identity and into the supply chain)
against its incumbent, the multi-book TM lookup,
counted in the Steam v2 form (interaction cost per
persona task), on the checkpoint-018 tree on main
(4275fc6), its Motor T fixture pack (612 seed rows),
and the Motor T register of record (80 rows). Two
owner bounds stand on the section (2026-12-22): the
pack is a fixture population, so the pack rows below
are fixture-quality facts, never claims about a live
register; and no cure adds explainer prose to the UI,
the provenance distinction carried structurally
(served labels, states, elements) in the RP-08
family's cured form. The verdicts the rows rest on:
the lookup's visual leg (a) cannot be performed in
the tracker for Motor T; leg (b) completes only in
part over the register of record (part number and
NSN in 3 counted acts, nomenclature-first) and fails
outright on the fixture pack, with CAGE carried
nowhere; leg (c) has no tracker act at all. Gemini's
verdict (the tracker does not beat the TM PDF on any
of the three) stands on all three, graded on this
side's counted evidence, with the (b) qualification
recorded in the account. MT-01 to MT-06, MT-09 to
MT-11 stand on Gemini's line (G); MT-07 and MT-08
stand on this side's own programme record (B).

| ID | Gap | Lines | State | Note |
| --- | --- | --- | --- | --- |
| MT-01 | No RPSTL figure is embedded or reachable for Motor T: the plate carriage for the five figures the register's rows cite (PLT-MT-F144, F169, F333, F20, APPB) stands incomplete, rasters unembedded and external-referenced, callouts unanchored to any illustration, so the visual find that opens the lookup cannot be performed | G | closed-verified | Evidence: the checkpoint-018 tree (packs/motor-t carries no plate raster; media-mappings.json's F144 record, "External image reference (not embedded)"; Plates.tsx, the detail's fallback where no image payload is held; the HMMWV archetype meshes, whole-vehicle with no figure decomposition). Cure form: the five cited figures' rasters embedded in the asset pack under their plate IDs, the plate records whole (MT-09 inside it), and the plate_callouts anchoring the register rows already carry (62 of 80 rows carry plate and callout) served against the illustrations, so the plate detail's parts table keys to the figure it names. Price: 3. Cross-point ZP-05 (the plate image's zoom form), SH-02 (carriage), MT-09. Residue closure (2026-12-24, the MTD-07 carriage): the PLT-MT-APPB limb's standing residue, named in MTD-03's account — the one cited figure MTD-03 left undecomposed, its source (TM 9-2320-280-10 Appendix B) standing outside MTD-01's acquired set — closes on MTD-07's carriage, landed on dev at 23d1966 (act record webapp-loop/motort-mtd07-publications-packet-2026-12-24.md): the book stands acquired and carried in the pack (packs/motor-t/documents/tm-9-2320-280-10.txt, the pack manifest's source_manuals populated), its Appendix B COEI and BII lists carrying the plate's 20 rows' items, NSN-exact on the specimen (BAG, TOOL, ENVELOPE TYPE, 5140-00-772-4142 = MT-00051), and no figure decomposition is owed, the appendix standing outside MTD-01's 904-figure census by that census's own rule. The row does not move: its remaining ground stands for MTD-08's closure census. Movement (2026-12-24, MTD-08's closure census; act record webapp-loop/motor-t-mtd08-closure-census-2026-12-24.md): the plate carriage stands built whole on the census's re-measured readings over dev at 23d1966: 906 plates standing in the records pack, the decomposition at 899 of the censused 904 figures with rasters embedded under their plate identities, every cited figure whole with its rows keyed both directions (the plate surface reads the figure's rows off its anchored callouts; a part row names its figure and callout). The row moves open to implemented-unverified on this census. Closing leg: the blind challenger re-run's job 1 drive over the promoted face (the lookup from the figure at or under the book's 6 counted acts to the three identifiers); the drive stands unexercised, its home Union 2's promotion critic over the checkpoint-045 face, and the row closes only on it. Challenger re-run (2026-12-24; report webapp-loop/challenger-rerun-2026-12-24.md): the drive stands executed, driven blind by Playwright over the face served from dev at b26117b (Motor T pack mounted, demo read-only), and job 1 stopped: none of the three identifiers was held, the road to the figure walled at the Plates index, which renders only the first figures of the -387 book (the engine figures, Figure 1 through the low 20s) of the 906 plates the index claims, with no search or filter on the page and wheel scrolls, End, and PageDown all leaving the rendered set unchanged (job 1 count: 14 clicks, 13 scrolls, 1 search typed, against the book's 6-act mark). The one plate the drive could open (Figure 1) carries the callout table with part number, NSN, and CAGE columns, so the data form stands where a figure is reachable; the wall is the index, filed in this act as RP-287. The drive also records the header Search button blanking the whole app twice, standing on this face for its own filing, and Register search for the ball joint returning no items (RP-291). The row does not close: its closing leg is restated as job 1 driven again over a face whose plate index reaches the whole population (RP-287 cured), the lookup read at or under the book's 6 counted acts to the three identifiers. State note (2026-12-24, the Union 2 two-state critic over the checkpoint-045 candidate at 7f24aaf): the lookup now fails at a step before the plate wall. The Figure 144 subject population stands in the Register's population on RP-291's cure, and its rows' identifiers stand verified in the served population and on the plate table; but the Register search cannot reach the system-less CL9 figure-population rows (RP-292): CL9-F144-11, the ball joint kit, searched by its NSN, its part number, its label, and its uid, stands the table empty on repeated drives with the System select at All systems (612) and Status at All statuses. The row does not close: its closing leg stands restated as job 1 driven again over a face whose Register search reaches the figure-population rows, the lookup read at or under the book's 6 counted acts to the three identifiers (the plate-index limb stands on RP-287). Re-drive (2026-12-24; report webapp-loop/challenger-redrive-2026-12-24.md): job 1 driven again blind over the cured face (dev at 4c53ed1, the cured tip, not a promoted candidate) and completed inside the mark the restated leg names: 3 clicks, 0 scrolls, 1 search typed, 4 acts against the book's 6, the lookup read to the three identifiers for both ball joint lines on the figure (callout 9, PARTS KIT, BALL JOINT UPPER FRONT: part number 6007755, NSN 2530-01-413-1366, CAGE 34623; callout 17, BALL JOINT LOWER, FRONT: part number 6006645, NSN 3040-01-422-9390, CAGE 34623), PLT-MT-387-F114 reached through the cured plate index and read whole. The leg's search limb stands evidenced on the same drive set over the same face: job 11's Register search for the ball joint returned the figure-population rows (CL9-F144-11 and CL9-F144-14, the kit row reading whole), the reach the critic's account above did not find on the candidate tree (that conviction stands on RP-292, over checkpoint-045's candidate at 7f24aaf, a tree this drive did not run). The restated closing leg stands satisfied whole on this drive, and the row moves implemented-unverified to closed-verified on it, the drive's basis stated here on the face. Landing note (2026-12-25, the F-A1 landing, dev at 9b5d6b0): the F-A1 cure stands landed on dev, and the landing's spot drive over the landed tree credits the search reach this row's accounts named (RP-292): the Register search returns the ball joint kit by NSN, part number, label, and uid, and Identify resolves MS51943-33 to one candidate. The row does not move: it stands closed-verified on the re-drive's account above, and this note records the landing's evidence against the search limb. Recut note (2026-12-25, the Union 2 successor two-state critic over the re-closed checkpoint-045 candidate at 971ecbe): the priced lookup stands convicted on that candidate in F-A1's form (the Register search cannot reach the system-less CL9 rows; the row's identifiers verified in the served population and on its plate table), the candidate predating the F-A1 cure, which stands landed on dev at 9b5d6b0 and rides checkpoint-046. The row does not move: it stands closed-verified on the re-drive's account over the cured face, and this note records the recut account against the candidate tree only. |
| MT-02 | The fixture pack cannot serve the lookup even as a fixture: the seed schema carries no figure, item, or CAGE field (26 row keys), the pack holds no ball joint or control arm row (the Figure 144 subject), and its only steering-adjacent rows are four identical tie rod ends at the placeholder part number TIE-ROD-ref with blank NSNs | G | implemented-unverified | Evidence: packs/motor-t/inventory_seed.json read whole by this side (612 rows; the part kind at 54 rows, the suspension search returning only the four tie rod rows). Cure form: the seed schema gains figure, item, and CAGE fields; the worked population of the figures MT-01 carries stands as rows with real-form identifiers; placeholder part-number forms (the -ref suffixed strings) struck from the fixture at its generator. Price: 2. Fixture-quality bound on its face. Cross-point MT-01, MT-03, MT-11. Closing leg restated (2026-12-24, MTD-08's closure census): every element of the cure form verified on the landed tree (the schema holds figure, item, and CAGE; the Figure 144 subject population stands as rows with real-form identifiers; placeholder forms read 0 at the generator's product); closing leg the re-run's jobs 1 to 3 on the promoted face; the drive stands unexercised, its home Union 2's promotion critic over the checkpoint-045 face, and the row closes only on it. Challenger re-run (2026-12-24; report webapp-loop/challenger-rerun-2026-12-24.md): jobs 2 and 3 completed on the face (the labeled part's NSN, part number, stock, and condition read whole off its record; the number off the old part resolved to its record whole), so the schema's fields serve the lookup where a record is reachable. Job 1 stopped at the Plates index wall (RP-287), and job 4 read this row's own basis rows, the four tie rod end records, standing on the face with the placeholder part form TIE-ROD-ref in the part field and no NSN field and no CAGE anywhere on the record, against the closure census's reading of placeholder forms at zero in the generator's product; that conviction is filed in this act as RP-290. The row does not close: its closing leg is restated as jobs 1 to 3 driven again over the cured face, job 1 completing at or under the book's 6 counted acts. State note (2026-12-24, the Union 2 two-state critic over the checkpoint-045 candidate at 7f24aaf): the schema's fields serve the lookup where a record is reachable, and the figure-population rows stand verified in the served population; the reachability limb fails at the search step on this tree (RP-292): the Register search stands the CL9 figure rows empty under every key, and Identify's exact-part-number read is the same class (MS51943-33 resolving to 0 candidates while row CL9-F144-04 carries it as its own part_number; Union 1 read 1 on checkpoint-044). The row does not close: its closing leg stands restated as jobs 1 to 3 driven again over a face whose search reaches the figure-population rows, job 1 completing at or under the book's 6 counted acts. Re-drive (2026-12-24; report webapp-loop/challenger-redrive-2026-12-24.md): job 1 of the leg's three jobs driven again blind over the cured face (dev at 4c53ed1, not a promoted candidate) and completed at or under the book's 6 counted acts (4 acts); the face's search reached the figure-population rows on this drive (job 11's Register search returning CL9-F144-11 whole: part number C-205-TEZ-35, NSN 2530-01-188-3685), against the candidate-tree reading the critic's account above records (RP-292); and the placeholder forms stand at zero on the records the drive opened (job 4's three tie rod records reading a plain dash in the PART / NSN column). Jobs 2 and 3 were not driven again in this set, so the leg stands satisfied in part only. The row does not move: its closing leg stands as restated (jobs 1 to 3 driven again over a face whose search reaches the figure-population rows), with job 1's limb now evidenced on this face. Landing note (2026-12-25, the F-A1 landing, dev at 9b5d6b0): the search limb of this row's restated closing leg stands credited by the landing's evidence: the cure single-owns the Register search predicate and guards the systems reading, and the landed tree's spot drive reads the figure-population rows reachable by every search key (CL9-F144-11 by NSN, part number, label, and uid; the two kit rows on 'ball joint'; Identify MS51943-33 at one candidate). The row does not move: jobs 2 and 3 stand un-driven in the re-drive set, and the leg stands as restated with its search limb now evidenced on the landed tree. Recut note (2026-12-25, the Union 2 successor two-state critic over the re-closed checkpoint-045 candidate at 971ecbe): the priced lookup stands convicted on that candidate in F-A1's form, its search step failing for the system-less CL9 population, the candidate predating the F-A1 cure, which stands landed on dev at 9b5d6b0 and rides checkpoint-046. The row does not move: its closing leg stands as restated, its search limb evidenced on the landed tree as the F-A1 landing note above records. |
| MT-03 | CAGE is carried nowhere: no field in the fixture pack's seed schema, none in the register's schema (25 columns), none in any view, so the Repair Parts List row's third identifier can never land in the tracker | G | implemented-unverified | Evidence: tree-wide search of src, server, and packs/motor-t (the string stands only as the physical parts cage in prose). Cure form: CAGE as a served field in both schemas, the register's rows populated from their source basis, and the item identity block carrying it as its own element beside part number and NSN (RP-10's structural form). Price: 1.5. Cross-point RP-10. Closing leg restated (2026-12-24, MTD-08's closure census): CAGE stands as a served field in both schemas (the register's populated-or-absence-formed per row, 47 populated and 33 named absences; the seed's cage key standing, the Figure 144 rows carrying their book CAGEC values; the packet and identity block carrying it as its own element); closing leg the re-run's identity reads (jobs 2, 3, and 11) on the promoted face; the drive stands unexercised, its home Union 2's promotion critic over the checkpoint-045 face, and the row closes only on it. Challenger re-run (2026-12-24; report webapp-loop/challenger-rerun-2026-12-24.md): jobs 2 and 3 completed, their accounts reading NSN and part number whole off the records they opened; no completed job's account records a CAGE read on an item surface, and job 11 stopped at its threshold, the ball joint's identity never held (Register search returned no ball joint item, RP-291), so the identity reads this row's leg names stand satisfied in part only. The row does not close: its closing leg is restated as job 11 completed over the cured face, the packet's identity (NSN, part number, CAGE) held from the record with the CAGE read standing in the drive's account. State note (2026-12-24, the Union 2 two-state critic over the checkpoint-045 candidate at 7f24aaf): the identity this row names stands verified where it can be read: CL9-F144-11's NSN, part number, and CAGE (2530-01-188-3685, C-205-TEZ-35, 98349) stand in the served population at the API, and the F144 plate's parts table carries the CAGE column over its 36 callouts. The read the leg names, job 11's packet identity held from the record on the face, still cannot run: the record stands unreachable by Register search on this tree (RP-292). The row does not close: its closing leg stands restated as job 11 completed over a face whose search reaches the figure-population rows, the packet's identity (NSN, part number, CAGE) held from the record with the CAGE read standing in the drive's account. Re-drive (2026-12-24; report webapp-loop/challenger-redrive-2026-12-24.md): job 11 driven again blind over the cured face (dev at 4c53ed1, not a promoted candidate) and stopped at the packet. The leg's search limb stands on this face (job 11's Register search returned the ball joint record, CL9-F144-11, reading whole; the candidate-tree unreachability the critic's account above records stands on RP-292). The identity limb does not: CAGE stands read on the plate surfaces the drive opened (job 1 holding CAGE 34623 off PLT-MT-387-F114's callout table; job 11 reading CAGE 98349 off PLT-MT-F144, callout 8), but the register record the packet builds from carries no CAGE, the Parts Request form offers no field to supply it, and Produce packet answered 'Packet refused: missing CAGE', so the packet's identity was never held from the record. The leg stands unsatisfied. The row does not close: its closing leg is restated as job 11 completed over a face whose register records carry CAGE from their source basis (the CAGE carriage act, RP-296), the packet produced with its identity held from the record and the CAGE read standing in the drive's account. CAGE carriage (2026-12-25, landed on dev at 3e926b2; act record webapp-loop/cage-carriage-2026-12-25.md): the register's records now carry CAGE from their source basis in this row's cured form: the items schema carries the cage column, 21 figure-population records stand populated with the CAGE their callout source of record carries, each verified against repair_rows before the write (CL9-F144-11 carrying 98349), and the absence class stands named per row at cage null. The packet production reads the identity from the record on the landed tree: the proof through the app's own stack produces CL9-F144-11's packet printing CAGE: 98349 with the source figure standing (PLT-MT-F144, callout 8). Verification on the landed tree reads in RP-296's movement. The row does not close: its closing leg stands restated as job 11 completed over the landed tree (dev at 3e926b2), the packet's identity (NSN, part number, CAGE) held from the record with the CAGE read standing in the drive's account. Landing note (2026-12-25, the F-A1 landing, dev at 9b5d6b0): the search limb of this row's restated closing leg stands credited by the landing's evidence: the Register search reaches the figure-population rows by every key on the landed tree, in the F-A1 cure's form, so the reach job 11's first step needs now stands on the tree its leg names. The row does not move: its leg stands as restated, job 11 completed over the CAGE carriage act's cured face (RP-296) with the packet's identity held from the record. Recut note (2026-12-25, the Union 2 successor two-state critic over the re-closed checkpoint-045 candidate at 971ecbe): on that candidate the priced lookup stands convicted in F-A1's form at its first step, so the packet step stands unreached there; the candidate predates both the F-A1 cure (landed on dev at 9b5d6b0) and the CAGE carriage (landed on dev at 3e926b2), which ride checkpoint-046. The row does not move: its closing leg stands as restated, job 11 completed over the landed tree. |
| MT-04 | The fixture pack's per-row provenance class (catalog_ref_type: military NSN verified, NSN proxy verified, OEM verified, commercial verified, commercial proxy) is carried in the seed and served on no surface, so the operator cannot tell a TM-verified row from a proxy row where the pack is the population in front of them | G | implemented-unverified | Evidence: inventory_seed.json's counts_by_ref_type against a tree-wide read for the field's consumers (the generator script alone). Cure form: the class served as a label and state on the row's surfaces through the shared label layer, in the RP-08 family's cured form; no prose, per the owner's bound on this section. Price: 1 (rides RP-08's mapping). Cross-point RP-08, RP-66 (the register side's served provenance, which stands). Closing leg restated (2026-12-24, MTD-08's closure census): the provenance class is carried whole and the label layer names every class the pair serves, the absence class included, in the single label owner's table; closing leg the re-run's loaded-surface read of the class on the promoted face; the drive stands unexercised, its home Union 2's promotion critic over the checkpoint-045 face, and the row closes only on it. Challenger re-run (2026-12-24; report webapp-loop/challenger-rerun-2026-12-24.md): the drive's fourteen accounts record no read of the provenance class on any surface (condition codes and note text are read throughout; the class itself is nowhere named in the accounts), so this row's closing leg stands unexercised by the re-run, not failed and not satisfied. The row does not close: its closing leg stands as restated, a loaded-surface read of the class by name, owed to a drive or critic pass that performs it. |
| MT-05 | The plate detail's parts table omits NSN (its columns are callout, item, part number), the lookup's decisive identifier, so the figure-first path costs a second surface per part | G | implemented-unverified | Evidence: Plates.tsx, the parts table's three columns, against listPlateParts serving the item rows whole (the NSN stands on the row, unserved on this surface). Cure form: NSN as its own column in the plate parts table, served from the item row, its absence in RP-53's cured form. Price: 0.5. Cross-point RP-61 (the same surface's empty cells), RP-53 (closed). Movement (2026-12-24, MTD-08's closure census; act record webapp-loop/motor-t-mtd08-closure-census-2026-12-24.md): the plate detail's parts table carries NSN as its own column served from the item row (the plate view's column set on dev: callout, item, part number, NSN), its absence in the cured form. The row moves open to implemented-unverified on this census (source-grade reading). Closing leg: the union critic's loaded-face reading of the plate table on the promoted tree. Credit (2026-12-24, the Union 2 two-state critic over the checkpoint-045 candidate at 7f24aaf): the closing leg's reading stands in the critic's promotion account: the F144 plate's parts table states 36 callouts (census 36) with columns Callout, Item, Part number, NSN, CAGE, Qty, the NSN standing as its own column served from the item row. The row stands implemented-unverified on the account's form; its state is unchanged in this act. Credit (2026-12-25, the Union 2 successor two-state critic over the re-closed checkpoint-045 candidate at 971ecbe): the closing leg's reading stands in the critic's promotion account on this tree also: the F144 plate's parts table states 36 callouts (census 36) with columns Callout, Item, Part number, NSN, CAGE, Qty, the NSN standing as its own column served from the item row. The row stands implemented-unverified on the account's form; its state is unchanged in this act. |
| MT-06 | No parts-request handoff exists: the item row cannot produce the packet that ends the re-entry into GCSS-MC, and ERO/SR stands only as pre-seeded strings on fixture holds | G | closed-verified | Evidence: a tree-wide search of src returns no LTI surface, no NAVMC 10560 form, no Service Request or ERO creation, and no Parts Request act; triage_holds.json's ero_sr values are SYN-ERO strings on seeded holds. Bound: the GCSS-MC submission itself stands outside the tracker under the anti-persona ruling (the supply system is not replaced). Cure form: a parts-request packet generated from the item row (NSN, part number, CAGE under MT-03, quantity, the discrepancy note) in the standing export machinery's form, carried out of the tracker without re-entry of the identity. Price: 2. Cross-point DV-003 (CB-SF2, the requisition leg's standing form), MT-03. Execution (2026-12-24, MTD-07, landed on dev at 23d1966; act record webapp-loop/motort-mtd07-publications-packet-2026-12-24.md): the packet stands built in the cure's form — builder src/core/domain/governance/partsRequestPacket.ts (buildPartsRequestPacket, renderPartsRequestPacket) carried through the ports facade src/core/ports/facades/partsRequest.ts, the Register Inspector's Lifecycle segment producing the packet from the inspected row with NSN, part number, and CAGE read from the row, quantity and discrepancy the only entered values, an incomplete identity refusing with each missing identifier named, and the rendered packet naming GCSS-MC submission as its external act; the scripted specimen produced the packet from register row MT-00013 (PLT-MT-F144, callout 8) carrying NSN 2530-01-188-3685, part number C-205-TEZ-35, CAGE 98349, quantity 2, identity entered once; typecheck clean, test:unit 179/179, manifest parity PASS over 4 packs, test:db PASS on the landed tree. Closing leg: the union critic's loaded-face drive of the Register Inspector packet production; closure is the verifier's on that account. Challenger re-run (2026-12-24; report webapp-loop/challenger-rerun-2026-12-24.md): job 11 stopped at its threshold. The drive confirms the hand-over mechanism stands on the face (an item's Lifecycle tab carries a Parts Request block: Quantity requested, Discrepancy the request answers, Produce packet), and no packet was produced in the drive, because no ball joint item stands findable in the Register to hang it on (search returned 0 items across 71 systems, RP-291) and the identity the packet would carry was never held (job 1 stopped at the plate wall, RP-287); the identity was entered zero times in the job, not by meeting the mark but because no record stands on the face to carry it. The row does not close: its closing leg is restated as job 11 completed over the cured face, the packet produced from the ball joint record with its identity entered at most once. State note (2026-12-24, the Union 2 two-state critic over the checkpoint-045 candidate at 7f24aaf): this drive produced no packet, on the same threshold as the re-run's: the ball joint record stands unreachable by Register search on this tree (RP-292), so the packet production the closing leg names stood unexercised in the drive, neither passed nor convicted. The face reading does not stand on this tree: the readiness states the vehicle-state join serves (60 vehicles; FMC 51, NMCM 5, NMCS 2, HOLD 2; 9 deadlined, each with its reason) stand served at the API and on none of the Readiness face's four sub-views (Overview, Pareto, Pivot, Horizon), the face presenting item shortfall and bay density (ITEMS 612, SHORTFALLS 79) in their place. The row does not close: its closing leg stands restated as job 11 completed over a face whose search reaches the ball joint record, the packet produced from it with its identity entered at most once, and the readiness states standing on the Readiness face. Re-drive (2026-12-24; report webapp-loop/challenger-redrive-2026-12-24.md): job 11 driven again blind over the cured face (dev at 4c53ed1, not a promoted candidate) and stopped at the packet's refusal. The leg's search limb stands on this face: the ball joint record stands findable in the Register (job 11's search returning CL9-F144-11; RP-291 closed on this drive), against the candidate-tree reading the critic's account above records (RP-292). The packet limb does not: the record's Lifecycle Parts Request form stands and took quantity and discrepancy as its only entries, the identity entered zero times because nothing could be entered, and Produce packet refused in terms naming the missing identifier ('Packet refused: missing CAGE'), the kit's CAGE (98349) standing on its plate (PLT-MT-F144, callout 8) and nowhere on its record. No packet was produced, so the leg stands unsatisfied; the readiness-states limb the critic's account restated stands untouched by this drive. The row does not close: its closing leg is restated as job 11 completed over the CAGE carriage act's cured face (RP-296), the packet produced from the ball joint record with its identity entered at most once, the readiness limb standing as restated above. CAGE carriage (2026-12-25, landed on dev at 3e926b2; act record webapp-loop/cage-carriage-2026-12-25.md): the packet production's named refusal ground for the Figure 144 kit stands removed: CL9-F144-11's record carries CAGE 98349 from its callout source of record, and the packet assembles from the record on the landed tree, the proof through the app's own stack printing CAGE: 98349 and Source figure: PLT-MT-F144, callout 8. Verification on the landed tree reads in RP-296's movement. The row does not close: its closing leg stands as restated, job 11 completed over the landed tree (dev at 3e926b2), the packet produced from the ball joint record with its identity entered at most once, the readiness limb standing as restated above. Recut note (2026-12-25, the Union 2 successor two-state critic over the re-closed checkpoint-045 candidate at 971ecbe): the readiness-states limb stands restated on this account: on that candidate none of FMC, NMCM, NMCS, or HOLD stands on the Readiness face's landing view, the states standing served at the API only, and the four-sub-view sweep stands as the first pass left it; the packet limb stands unreached on that tree, the lookup standing convicted at its search step. The row does not move: its closing leg stands as restated, the packet limb on the CAGE carriage's cured face (RP-296) and the readiness limb standing as restated here. Note (2026-12-25, the Union 3 two-state critic over the checkpoint-046 candidate at b9e9bbd): the readiness-states limb stands restated on this account, the third consecutive pass in the same form: vehicle state stands at the API (60; FMC 51, NMCM 5, NMCS 2, HOLD 2; 9 deadlined, each with a reason) and on none of the Readiness face's four sub-views, each located and opened in the pass. The packet limb's ground closes in this same act (RP-296 closed-verified on its re-drive). The row does not move: its closing leg stands as restated, the readiness limb standing as restated here. Readiness cure (2026-12-25, landed on dev at 382b9a8; act record webapp-loop/mt06-readiness-cure-2026-12-25.md): the readiness limb stands cured at its mechanism: the client never loaded the vehicle-state derivation (the server served it at /api/vehicle-state and no port, domain module, or view read a vehicle field), so the cure carries the payload into the build in the mmp-tasks plugin form (a pack-vehicle-state virtual module keyed by pack), derives the composition whole in the Plan domain home (the total, the deadlined count, and one count per standing category in the canonical order), surfaces it on the Analytics port keyed by the mounted population, and the Readiness Overview carries a Vehicle readiness StatCard strip in the rework design's form, standing only where the mounted pack serves a vehicle population. The label home gains NMCM, NMCS, and HOLD beside FMC. Verification on the landed tree: typecheck clean, test:unit 208 of 208, the affected gate legs at their standing values (folder-density, pack-layout, no-hardcoded-pack-names, typographic-separators, line-cap, and css-coverage all PASS); the act's loaded-face drive reads the API ground truth first (60 vehicles; FMC 51, NMCM 5, NMCS 2, HOLD 2; 9 deadlined) and the Overview on both build forms reads the identical six cards (Vehicles 60, FMC 51, NMCM 5, NMCS 2, HOLD 2, Deadlined 9) with zero page errors. The row does not move: its closing leg stands restated as the successor critic's loaded-face reading of the Readiness face over the promoted tree carrying the cure, the packet limb standing closed on the Union 3 account above. Closure (2026-12-25, the checkpoint-046 re-cut two-state critic over the candidate at 20099b2; record webapp-loop/union3-recut-two-state-critic-2026-12-25.md): the row closes whole on this account. The successor critic's loaded-face reading this face's closing leg names stands executed: the Readiness Overview's Vehicle readiness strip stands on the face (screenshot shots-a-readiness.png, visually inspected) reading Vehicles 60, FMC 51, NMCM 5, NMCS 2, HOLD 2, Deadlined 9, agreeing exactly with this tree's API vehicle-state counts, read first from the API (60 vehicles; FMC 51 / NMCM 5 / NMCS 2 / HOLD 2; 9 deadlined). The three-pass restatement is discharged: the categories stand on the face, not only at the API. The packet limb already stood closed on the Union 3 account. Closed-verified. |
| MT-07 | personas.md carries no Motor T maintainer persona: the standing set is nine EAF/NAMP-side personas, and the parts-lookup job (the 3521/3531 maintainer population's core supply task) is no persona's stated work | B | implemented-unverified | Evidence: personas.md read whole (2026-12-19 standing text); the audit's part 1 names the task under this gap. Cure form: the persona authored from the governing documents' evidence (the RPSTL, LTI, and GCSS-MC workflow the incumbent's books name), with its work, surfaces, and design pressure stated in the set's form, and entered in the set. A persona-deepening act stood commissioned in parallel (2026-12-22) and reconciles to this row when it lands. Price: 0.5. Movement (2026-12-24, MTD-08's closure census; act record webapp-loop/motor-t-mtd08-closure-census-2026-12-24.md): the Motor T Maintainer persona stands authored and entered in the settled set (personas.md, its section 10) in the set's form, its evidence, primary loop, and incumbent benchmark on its face, its MMP leg recorded as a gap with its ground. The row moves open to implemented-unverified on the persona's standing as confirmed by the census. Grading leg: the plan's drive set (the blind challenger re-run), standing unexercised, its home Union 2's promotion critic over the checkpoint-045 face, and the row closes only on it. Challenger re-run (2026-12-24; report webapp-loop/challenger-rerun-2026-12-24.md): the grading drive stands executed over the persona's whole task set, and its verdict over the persona's primary loop is adverse: the parts-lookup jobs stopped (job 1 at the plate wall, RP-287; job 4 at the tie rod records' missing identity, RP-290; job 9 at the Media crash and the plate wall, RP-288; job 11 at the missing ball joint record, RP-291); the readiness jobs completed in whole or in the limbs the face carries (job 6 complete; job 7's deadline line held whole by a record-by-record sweep, no pool-wide deadline view standing; job 5 partial, the truck's open work and on-order state carried on no surface the drive could find); and the service job (job 8) partial, its task standing with its due date while no vehicle is named anywhere on it and the card does not open, the persona's MMP leg gap the census recorded, now evidenced on the face. The row does not close: its grading leg is restated as the drive set driven again over the cured face. Re-drive (2026-12-24; report webapp-loop/challenger-redrive-2026-12-24.md): five of the drive set's jobs (1, 4, 9, 10, 11) driven again blind over the cured face (dev at 4c53ed1, not a promoted candidate), and the persona's primary loop reads advanced against the re-run's adverse account: job 1 completed inside its mark (the front ball joint's three identifiers held for both lines), job 10 completed on both faces (the service recorded with its meter reading on the writable face and read back cold; refused in terms on the demo face), job 9 partial (the publication reached and read; the replacement procedure carried on no surface the routes reach, RP-298), and jobs 4 and 11 stopped at the one class (the register records carry no CAGE, RP-296). The remaining jobs of the set (2, 3, 5, 6, 7, 8, 12, 13, 14) were not driven again in this set, so the grading leg stands satisfied in part only. The row does not close: its grading leg stands as restated (the drive set driven again over the cured face), with the five re-driven jobs' accounts standing as partial evidence on this face. |
| MT-08 | No tracker critic instance file exists in the harsh_ui_critic instances form, and no counted task drive (clicks, taps, scrolls, repeated entries per persona task) had ever been run on the tracker before this audit | B | closed-verified | Evidence: no instance file stands for the tracker in any carrier's instances home, against Steam's steampower-v1-only instance (surfaces, flows, personas for the acceptance walk) and steampowernj instance (the clicks/steps burden scored at its line 19); the coverage account in the audit's part 3 (the RP rows priced presentation, the palette scope was graded for existence, the personas served flow comparison, none ran a counted task). Cure form: the instance file authored (the tracker's surfaces, flows, and personas declared; the counted-cost leg named for the lookup and its kin tasks), homed where the skill's instance layer reads it. Price: 0.5. Movement (2026-12-24, on the critic instance standing landed; the movement the MTD-08 carriage held, its condition then unmet): the instance file stands authored in the skill's instances form and landed on dev at b26117b (docs/qa/harsh-ui-critic/instances/inventory-tracker.md), its content verified against the closure census's account (the tracker's surfaces, flows, and personas declared; the counted-cost leg named for the lookup and its kin; the project's shipped defect taxonomy; the cadence at each checkpoint promotion; the mode defaults). The row moves open to implemented-unverified on the instance's standing. Closing leg: the counted task drive standing as the instance's first run (the blind challenger re-run, driven blind over the promoted face at Union 2's promotion critic over the checkpoint-045 face); the drive stands unexercised and the row closes only on it. Closure (2026-12-24, on the blind challenger re-run; report webapp-loop/challenger-rerun-2026-12-24.md): the counted task drive stands executed as the instance's first run, driven blind by Playwright over the face served from dev at b26117b (Motor T pack mounted, demo read-only; the cloud browser channel refused the loopback address, so the drive ran on this machine against the same served face, recorded in the report's preamble), fourteen jobs counted in the set's form. The run's account: the closing account reads 5 completed, 3 partial, 6 stopped against the set's basis verdict of 0 of 14 completed (one partial) over the checkpoint-025 face; the report's section-by-section recount reads 6 completed, 3 partial, 5 stopped (job 7's section reads complete; the closing account's lists name thirteen of the fourteen jobs), and the discrepancy stands on the report's face, carried here unreconciled. The row closes on its leg's own terms: the leg was the drive standing as the instance's first run, not a pass mark, and the run stands with its verdict recorded; the convictions it returned stand filed as RP-287 to RP-291 in the same act, and the rows whose legs it could not satisfy carry its evidence on their faces. |
| MT-09 | The F144 media asset record's fields stand shifted in both baked copies: title reads "documented" and the figure's descriptive sentence sits in rendition_grade, where every sibling plate carries the figure title in title and a grade token in rendition_grade | G | implemented-unverified | Evidence: src/core/data/media-mappings.json and src/core/data/spatial-overlay.json, the AST-MT-PLT-MT-F144 record read against AST-MT-PLT-MT-F169's. Cure form: the record repaired at its source and both baked copies regenerated from it, the figure's title standing in title. Price: 0.25. The carriage leg stands at MT-01. Closing leg restated (2026-12-24, MTD-08's closure census): the F144 media record stands repaired at its source (title reads the figure's title, rendition_grade carries the grade token, in the pack's media-mappings of record); closing leg the promoted-tree critic account (Union 2's promotion critic over the checkpoint-045 face). State note (2026-12-24, the Union 2 two-state critic over the checkpoint-045 candidate at 7f24aaf): the promoted-tree critic account convicts the plate detail face in a new form. On the loaded detail, no drawing stands: the rendition line claims "Vector SVG (anchored)" while the same face states "No image held for this plate", and only icon SVGs of at most 4 children stand, so no callout markers stand either (Union 1 read 2 markers on checkpoint-044; the census reads 22 anchors standing for F144 in the pack); the title reads "Front Control Arms, Ball Joints, and Mounting Hardware" against the census's figure title "Front Suspension", the substitution standing on the face the source repair was to cure; the parts table stands complete against the missing drawing. The conviction stands filed as RP-294. The row does not close: its closing leg stands restated as the critic's reading of the F144 plate detail over a cured face, the drawing standing with its markers and the title the figure's own. Landing note (2026-12-25, the F-A3 cure landing, dev at 993cc40; act record webapp-loop/fa3-f144-plate-detail-cure-2026-12-25.md): the cure this row's closing leg names stands built and landed, and its account reads: the plate detail staged the plate's first corpus asset (the source page, a proxy whose mappings are not plate callouts) where the plate's 22 anchored callouts stand mapped on the depicts raster, and that raster's payload keyed under the member-path spelling the store's funnel did not read, so neither drawing nor markers could stand; the face's title read the records plates row, which carried the descriptive sentence for exactly the four figures whose decomposition titles stand null. The cure stages the anchored asset, resolves both payload spellings at the store's funnel, and restates the four titles (PLT-MT-F144, PLT-MT-F169, PLT-MT-F20, PLT-MT-F333) to the census titles of record in the plates table and the decomposition alike, the records pack rebuilt in section 6.6 form re-based onto the CAGE carriage's form (pack 103ec371, parent 971843dc). On the landed tree the plate census reads the four plates' anchored hotspots standing whole (22, 33, 1, 41) with title divergences 0 across the 906 plates, and the landing's spot drive reads the F144 detail with its drawing standing, 22 markers, the rendition line "Raster (anchored)", and the title "Front Suspension", no page errors. The finding's own row (RP-294) moves open to implemented-unverified in this act. The row does not move: its closing leg reads on the same account, the successor critic's loaded-face re-drive of the F144 plate detail over the promoted tree. Recut note (2026-12-25, the Union 2 successor two-state critic over the re-closed checkpoint-045 candidate at 971ecbe): the conviction stands confirmed on that candidate in F-A3's form (no drawing stands on the F144 plate detail and the substituted title stands), the candidate predating the cure, which stands landed on dev at 993cc40 and rides checkpoint-046. The row does not move: its closing leg reads on the successor critic's loaded-face re-drive of the F144 plate detail over the promoted tree carrying the cure, as restated. |
| MT-10 | 54 fixture vehicle rows carry slash-joined drivetrain configuration strings in the part_number field (28 the string "GEP 6.5L / 4L80E / NV242" verbatim, 16 Caterpillar C12 / Allison HD4070P, 8 Banks 6.6L / Allison 2500SP, 2 Caterpillar C12 / Century Wrecker Body): a configuration stands where a part number belongs | G | implemented-unverified | Evidence: inventory_seed.json counted by this side (the part_number census over 612 rows). Cure form: the configuration moved to its own served field in the fixture generator, part_number holding a part number or the absence form. Price: 0.5. Fixture-quality bound on its face. Closing leg restated (2026-12-24, MTD-08's closure census): configuration strings in part_number read 0 on the census, the strings standing in the served configuration field on all 60 platform rows; closing leg the promoted-tree critic account (Union 2's promotion critic over the checkpoint-045 face). Credit (2026-12-24, the Union 2 two-state critic over the checkpoint-045 candidate at 7f24aaf): the closing leg's reading stands in the critic's promotion account: configuration stands as its own field on the vehicle row's Inspector (M1152A1 reading "GEP 6.5L / 4L80E / NV242"), and the Inspector's readings carry human labels only, no raw snake_case codes. The row stands implemented-unverified on the account's form; its state is unchanged in this act. Credit (2026-12-25, the Union 2 successor two-state critic over the re-closed checkpoint-045 candidate at 971ecbe): the closing leg's reading stands in the critic's promotion account on this tree also: configuration stands as its own field on the vehicle row's Inspector (M1152A1 reading "GEP 6.5L / 4L80E / NV242"), and the Inspector's readings carry human labels only, no raw snake_case codes. The row stands implemented-unverified on the account's form; its state is unchanged in this act. Conviction (2026-12-25, the Union 3 two-state critic over the checkpoint-046 candidate at b9e9bbd; finding F-C1, filed as RP-305 in the cp046-critic carriage act): the closing leg's reading fails on this tree: the served population carries configuration on the vehicle rows (MT-HV-C-001 at the API: "GEP 6.5L / 4L80E / NV242"), and both Union 2 passes read the configuration standing on the Inspector as its own field on their trees, but on this tree the Inspector renders System / On hand / Status / Media / Procedures on its Record segment and no configuration on any of its four segments, the Inspect model surface does not carry it, and no view code under src/ reads the item configuration field. The field was lost in the interval holding the Register decomposition and the fix-round-to-dev composition. The row stands implemented-unverified; its closing leg is restated as the configuration rendering's re-drive over a tree carrying the cure, on RP-305's face. |
| MT-11 | The fixture's part kind cannot demonstrate the lookup's second bullet: 44 of its 54 rows carry a blank NSN (238 blank of 612 in the pack; every blank in the OEM verified, commercial verified, or commercial proxy classes, the two NSN verified classes carrying theirs whole) | G | implemented-unverified | Evidence: inventory_seed.json counted by this side, matching critic pass 2's count (374 of 612 carry an NSN) and the seed's own verified_nsn_lines field. Cure form: the fixture's part-kind NSNs backfilled from the same public sources its verified classes used, or the rows' class restated to name the absence; the trust question priced inside the fixture bound, no live-register claim. Price: 1. Cross-point MT-02. Closing leg restated (2026-12-24, MTD-08's closure census): part-kind blank NSN reads 23 of 54 against the basis 44, every remaining blank restated to the absence class naming it, NSN filled pack-wide 395 of 612 against the basis 374; closing leg the promoted-tree critic account (Union 2's promotion critic over the checkpoint-045 face). |

## 15. From the media-augmentation audit (MA)

Source: webapp-loop/media-augmentation-audit.md
(MEDIA-AUGMENTATION-AUDIT-2026-12-22.md in both
Drive folders), added 2026-12-22 under §2. The audit
recovered the original media plan from the founding
handoff zip (the media-mapping substrate, the plate
contract's bidirectional callout binding, the
plate-first seed's coupled surface and zoom-to-part,
the location-first seed's search-moves-the-drawing)
and graded checkpoint-021 (v3.13.0, main 56d36d2)
against it in Challenge mode, with external seed sets
(base-building games as the placement-map model
class; professional parts-catalogue targeting). The
verdicts the rows rest on: media does not augment
search in either direction; media-first entry falls
(geometry focus in the 3D viewer stands as geometry
only, terminating at mesh-group names); targeting is
scattered across at least twelve surfaces with the
one cross-cutting finder's asset scope empty. Pass
12's near-pass over the checkpoint does not cover
this ground (its finding 8 leaves SH-01, SH-04,
SH-05, ZP-03, ZP-05, ZP-06 unattacked; IP-5
untouched). No cure adds explainer prose to the UI,
per the owner's standing bound. MA-01 to MA-10 stand
on this side's record (B).

| ID | Gap | Lines | State | Note |
| --- | --- | --- | --- | --- |
| MA-01 | No search result leads to media: Register, Identify, and BI results exit to records or inline text only; the Register detail's media leg is a text list of photo IDs and captions with no image, viewer, or click; Identify's candidate lands on an inline panel, never on its plate or location photo as the plan's identify form requires | B | implemented-unverified | Evidence: Register.tsx (search fields and the photographs-held text block), Identify.tsx and searchIdentifyCandidates, DrillThroughTable.tsx, in the checkpoint-021 tree; the plan at docs/EXPLORATION-SEEDS.md (identify-in-hand) and docs/FRONTEND-BRIEF.md (the plate view). Cure form: every search result carries its media exit as a served element (plate, media, model where the mode set holds one), landing with the item's region or callout highlighted; the Register detail's photo leg renders the rendition and opens the viewer on the item. Price: 2. Cross-point ZP-06, SH-04, MT-01. Execution (2026-12-24, OH-04, landed on dev at 1c6770a): the Register leg renders each photograph's rendition and opens it in the viewer form; the Identify leg lands the chosen candidate on its plate at its callout. The BI leg stands on no successor surface (its successor forms, Audit and Home, carry no media leg); the substitution is stated here, not silently dropped. Closure awaits Union 2's gate account and two-state critic. |
| MA-02 | No media surface leads back to a record: the Media tab's asset and entity modes switch selection inside the tab only, its props carry no routing callback, and media regions highlight in place (and on a real image layer are aria-hidden with no handlers), so pointing at media can never select or open the part it depicts | B | implemented-unverified | Evidence: MediaMappingsTab.tsx (props and mode switches), MediaViewer.tsx (the region layer's two forms, no region or entity callback), UnifiedApp.tsx (no callback passed), checkpoint-021 tree. Cure form: region and asset selection carries the depicted entity as a served act (open the record, open the plate at the callout), wired through the app's routing in the plan's bidirectional form. Price: 1.5. Cross-point SH-04, ZP-05. Execution (2026-12-24, OH-04, landed on dev at 1c6770a): region, asset, and entity selection carry the depicted entity through the app's routing in both directions the successor surfaces hold (viewer regions act on the entity, or on its plate at the callout; mapping rows act on their depicted entity). Closure awaits Union 2's gate account and two-state critic. |
| MA-03 | The coupled plate surface the plan makes the home act does not exist: the plate detail is a plain image beside a parts table, with no callout or hotspot overlay, an image that does not click, and rows that do not click, so neither direction of the plan's select-a-part / select-a-callout pair can be performed | B | open | Evidence: Plates.tsx (the detail's image, table, and callout count sentence), checkpoint-021 tree; the plan at docs/PLATE-CONTRACT.md (view behaviour) and docs/EXPLORATION-SEEDS.md (plate-first, sharpened). Cure form: the plate detail as one coupled surface (callout overlays served from plate_callouts against the illustration, selection shared both directions, row selection moving the plate view to the part), on the Motor T figures MT-01 carries and the EAF plates the package grades. Price: 3. Cross-point MT-01, MT-05, ZP-05, IP-5. Motor T leg (2026-12-24, MTD-08's closure census): the coupled plate surface stands for the Motor T figures: the plate detail renders the one overlay component with hotspot points served from the anchored mappings, selection shared both directions between the overlay and the parts table (a row selection moves the plate view to the part; a callout selection selects its row). The Motor T leg reads satisfied on this census (source-grade reading). The row does not move in this act: its state is the owning carriage's, its EAF legs standing outside the Motor T population. |
| MA-04 | The list-to-map zoom-to is dead code: the spatial panel's jump listener handles part, model, and zone kinds and no emitter emits them (the palette emits family and drill kinds only), so no list, search result, or alert can centre the view on a part; the MMP and work-package zoom-to-node act passes a node ID nothing consumes and lands on the default focus entity | B | open | Evidence: SpatialModelsPanel.tsx (the listener's kinds), CommandPalette.tsx (jumpToSpatial's call sites), UnifiedApp.tsx (onZoomToNode) against ReadinessOpsPanel and SpatialGraphTab (no route param consumed), checkpoint-021 tree; the seed at Dwarf Fortress list-to-map zoom-to (seed set A12). Cure form: the jump kinds emitted from the surfaces that name a part, model, zone, or node, and consumed at the spatial surface, the act landing framed on its target. Price: 1.5. Cross-point SH-01, SH-05. |
| MA-05 | No one targeting surface exists: part and assembly targeting is scattered across at least twelve surfaces (rail, Home sub-tabs, palette, Register, Identify, BI, spatial graph, grouped families, spatial models, media tab, plate index, place tree) with five separate searches; the palette, the only cross-cutting finder, declares its asset scope empty and caps part actions at 120 items against a 612-row population | B | implemented-unverified | Evidence: the surface census in the audit's part 2 (UnifiedApp.tsx destinations, ReadinessOpsPanel sub-tabs, CommandPalette.tsx assetActions empty and the 120-item slice), checkpoint-021 tree. Cure form: the palette completed as the single targeting surface (asset, plate, model, and entity scopes served; the part scope uncapped and population-whole; families and drills on every pack), and the rail naming the spatial destination, the scatter recorded as the defect it cures. Price: 2. Cross-point SH-01, DV-017. Execution (2026-12-24, OH-05, landed on dev at 5b83637): the palette stands completed as the single targeting surface: records served population-whole (the 120-item slice removed), plate, place, and session scopes served and grouped by type; the work-package and document scopes omitted for want of a served population, as the act record states. Closure awaits the union gate account and two-state critic. |
| MA-06 | The shipped media corpus cannot exercise the viewer built for it: of 16 assets in media-mappings.json, zero carry a view, thumbnail, PDF, or text-layer key and 12 of 16 are external references not embedded, so the viewer falls to its wireframe branch and its in-page search matches an empty span set, zero hits by construction | B | implemented-unverified | Evidence: src/core/data/media-mappings.json counted in the checkpoint-021 tree; MediaViewer.tsx (the fallback branch and the text-span search); MediaMappingsTab.tsx (the fabricated storage keys). Cure form: the shipped assets carry their rendition keys (or embedded renditions) and text layers where the source holds them, in the package's rendition form, so the viewer's zoom and search legs run on the corpus as shipped; external-only assets read as the absence they are. Price: 2. Cross-point SH-02, MT-09. Execution (2026-12-24, OH-04, landed on dev at 1c6770a): the EAF assets resolve on the media surface through the port's plate delivery path; Motor T's corpus stood keyed under the Motor T acts; an asset with no rendition reads as the absence it is. Closure awaits Union 2's gate account and two-state critic. |
| MA-07 | The media region data is templated, not callouts: 60 mappings use 20 distinct rectangles, every plate mapping is the full frame, and item mappings cycle identical small boxes, so a region cannot name the part it claims to depict even where a surface learns to use it | B | open | Evidence: media-mappings.json's region census in the checkpoint-021 tree, against the plan's hotspot form (docs/PLATE-CONTRACT.md: normalized coordinates anchored per item) and the Motor T register's 62 source-stated callouts. Cure form: regions derived from the plate callouts and the photo observation record per item, one anchored region per depicted item, the templated set struck. Price: 2.5. Cross-point MT-01, MA-03. Motor T leg (2026-12-24, MTD-08's closure census): the templated region form stands struck for Motor T: 16,416 item mappings carrying 16,402 distinct region values derived from the plate callouts, the register's 44 measured hotspot regions standing on their rows, and the decomposition's 16,403 anchored callouts behind them. The Motor T leg reads satisfied on this census. The row does not move in this act: its state is the owning carriage's, as MA-03. |
| MA-08 | No placement map exists and no generic-structure vocabulary is carried: nothing can be placed, moved, or ghost-previewed on any map; the location tree's kinds (site, space, storage unit, container, position) stand as text and tree nodes, and no typed structure (shelf with positions, tool cabinet with drawers and slots, kit case, crate, locker, shadow board, drum, fuel can, bench, publications shelf, bay) exists in the build's data or surfaces, so the personas' places have no objects to select, open, or search | B | implemented-unverified | Evidence: the checkpoint-021 tree (the bay SVG's zones and the viewer's mesh groups are the only selectable spatial objects); personas.md as deepened 2026-12-22 and register/locations.csv (the Grey Shelf's positions, the toolboxes' drawers, the GM kits' 199 slot rows, the kit cases, the ISO container, LOC-002 to LOC-037); the seed set in the audit's part 3 (Factorio ghost placement, RimWorld catalogue and inspect pane, Satisfactory three-state validity). Cure form: structures as typed served objects with their behaviour (holds, contains by position or slot, is searched, is placed), a placement act in ghost-preview form with three-state validity, select-to-inspect anchored to the selection, and the catalogue grouped by area then type; the vocabulary table in the audit is the catalogue's first form, the chair standing as its furniture bound (no containment, no address, no search semantics). Price: 5. Cross-point SH-01 to SH-05, IP-5. Execution (OH-06, landed on dev at f4b1ec5): the vocabulary stands as typed served objects (the structure catalogue carried in the generic-structures library pack's data home and mounted by eaf and motor-t), the placement act stands in its three states with tri-state validity and enumerated snapping, and the catalogue stands grouped by area then kind; the ghost-preview leg stands as the ghost state's form on the board surface the register picked; the loaded-face drive grades at the union critic. The row moves open to implemented-unverified on this evidence. |
| MA-09 | The map carries no named overlays and no saved views: the plan's lens set (located-ness, fullness, last-verified age, shortfall presence) has no surface, and no bookmarked view of a bay, shelf, or room can be named and jumped to | B | implemented-unverified | Evidence: the checkpoint-021 tree (no lens or bookmark form on any spatial surface); the plan at docs/EXPLORATION-SEEDS.md (location-first, sharpened); the seeds at Oxygen Not Included overlays and camera bookmarks and Cities: Skylines II info views (seed set A8 to A10). Cure form: the four lenses as named single-act overlays recolouring the one drawing, and named saved views with a whole-site home view. Price: 1.5. Cross-point SH-05, MA-08. Execution (OH-06, landed on dev at f4b1ec5): the five named layers stand as served readings over the one surface, and named saved views stand with a whole-site home (a view with no location) and family following. The row moves open to implemented-unverified on this evidence. |
| MA-10 | The 3D viewer's selection terminates at mesh-group names: its inspector serves asset, queue, topology, models, and basis, with no part number, NSN, location, or record link for the model or any group, so the one working geometry focus (select, then FIT) cannot complete the act it starts | B | implemented-unverified | Evidence: AssetModelViewer.tsx (the inspector's served fields, hitTestGroup, frameSelected), CadOutliner.tsx (group name strings only), checkpoint-021 tree. Cure form: viewer groups bound to register items where the mesh's segmentation names them (the served identity on the inspector, the record one act from the selection), unbound groups reading as unbound. Price: 0.5 (the binding's data leg rides MA-07). Cross-point ZP-01, SH-04. Execution (OH-06, landed on dev at f4b1ec5): viewer groups bind to register items by part number or nomenclature; the inspector's focus line serves the identity (part number, NSN, location, record) with the record one act from the selection; unbound groups read as unbound. The row moves open to implemented-unverified on this evidence. |
| MA-11 | Spatial navigation to the EAF side's own instruments cannot complete: the Geoprobe and DCP stand 3 acts away behind a shared Q3B card and a model dropdown (the palette and spatial-graph routes to them dead), the M31's default standing is a fallback accident (its model_id "PRIMARY-ASSET" is not a key in the embedded pack), and no instrument's viewer selection can land on its register record at any cost, no model-to-item key existing | B | open | Evidence: SpatialModelsPanel.tsx, AssetModelViewer.tsx (the allModelList fallback), spatial-overlay.json (the three plate entities with no scene bindings), CommandPalette.tsx, checkpoint-021 tree; the audit's part 4. Cure form: each held instrument a named destination in the targeting surface (MA-05) with its model keyed as the pack keys it, and the viewer-to-record binding of MA-10 extended to the instrument level (the model's register identity on its face, the record one act away). Price: 1.5. Cross-point MA-05, MA-10, SH-01. |
| MA-12 | The SE checklist module does not exist in the app: the preservation checklists for DCP-F83, VIPIR-L204, and NAN-4 are a work package in the held record (typed steps, hold points gated by qualification, keyed warning and caution callouts, per-step completion closing in a sign-off and the Inspected By block, the inventory appendix bound to kit rows), and the build carries kit-level references only (two work-package modules naming the checklists in notes, archetypes, catalog items, meshes), no step, hold point, callout, or completion state of any checklist, and NAN-4 nowhere; the tree's own integration spec (specs/SE-CHECKLIST-AUGMENTATION.md, proposed at checkpoint-011) stands with none of its named deliverables built | B | implemented-unverified | Evidence: ~/workspace/se-checklist-generator/ (README.md, RULEBOOK.md, SE-Standard.md, the three assets' data); the checkpoint-021 tree (workPackageSchema.ts with no steps field, mmpSchema.ts, Sessions.tsx, media-mappings.json's zero work_package_step mappings, the absent migration and module the spec names). Cure form: the checklist package imported as served work-package content in the generator's own data form (sections, typed steps with their recorded-value blanks and choices, hold points with criteria and recorded values gated by qualification, warning and caution keys opening their consolidated text in place, the inventory appendix bound to the register's kit rows, per-step completion with the sign-off and Inspected By acts as served states), its steps' media bound under MA-18's named points. Price: 4. Cross-point MA-18, IP-6. Execution (2026-12-24, OH-08, landed on dev at 767e8ac): the checklist module stands built in the generator's data form: the three SE checklists (DCP-F83, VIPIR-L204, NAN-4) served as templates with sha256 content hashes, typed steps, hold points gated by qualification, warnings consolidated once and cited by key, the inventory appendix bound to kit rows with unbound rows named in the coverage derivation (17 of 20, 2 of 33, 3 of 15 bound; none fabricated), executions issued under version snapshots with per-step sign-off, a second-hand inspecting sign-off, and the Inspected By close; test:checklists 29/29 on the landed tree. Closure awaits the union gate account and two-state critic. |
| MA-13 | The counting flow's find does not reach its count: Place, Register, and Plates selections carry no count act, so a found container is re-found in Sessions from an unsearchable whole-population dropdown of locations by name or kits by bare ID, the find repeated as re-selection at 4 to 5 acts | B | implemented-unverified | Evidence: Place.tsx, Register.tsx, Plates.tsx (no session navigation), Sessions.tsx (the scope selects), queries.ts (the whole-population scope lists), checkpoint-021 tree; personas.md FR-1.5 and FR-1.6. Cure form: a count-this act on the place, register, and plate surfaces carrying the selected node, kit, or item into the session's scope, the dropdown reduced to the fallback it is. Price: 1. Cross-point SF5, MA-05. Execution (2026-12-24, OH-07, landed on dev at 0edafee): the count-this acts stand on Place (the selected location), Register (the item, in the Inspector head), and Plates (the selected callout's item); each opens the session through the count port under the served policy's mode and navigates to it, the scope dropdown standing as the fallback. Closure awaits the union gate account and two-state critic. |
| MA-14 | Counting semantics fail the count-session seed: line order is register-ID order, not the walk order of the container; every line costs a typed quantity entry with no scan and no one-act confirm; missing has no state during the run (blank reads not-scanned, typed 0 records found); and an item not in the register is a dead end from which no variance can be raised, against the persona bound of a variance raisable in at most 2 acts at the gear | B | implemented-unverified | Evidence: sessions.ts (position over ORDER BY item id, the scan_state derivation), Sessions.tsx (the blur-commit line form, the unexpected-line rejection note), checkpoint-021 tree; the seed at docs/EXPLORATION-SEEDS.md (the count session). Cure form: lines served in the scope's physical walk order (position data on the location and kit records), a confirm act per line at the expected quantity with entry reserved for variances, an explicit missing state during the run, and the not-found line's dated photo of the empty place the seed names. Price: 2. Cross-point MA-15, SF5. Execution (2026-12-24, OH-07, landed on dev at 0edafee): sessions open in the stored walk order (insertion order, the only stored sequence, stated as the basis on the act's face); the surface stands as a directed queue with a one-act confirm at the expected quantity in sighted mode, the armed scan form, the damaged split, skip under a coded reason, and an explicit not-found state; unexpected lines and provisional found codes enter the count instead of dead-ending. Closure awaits the union gate account and two-state critic. |
| MA-15 | Session close is not the posting moment the seed makes it: close applies one shared reason (empty accepted) to qty-mismatch lines only, posts nothing for not-scanned or unexpected lines, updates no on-hand quantity, births no shortfall, verifies or corrects no location, proposes no recount, and lists no adjustments, so a count's consequences live off the record and the shortage surfaces read only pre-existing imported rows | B | implemented-unverified | Evidence: sessions.ts (closeCountSession), Sessions.tsx (the close row and the counts-only summary), queries.ts (listAllShortfalls over imported rows), checkpoint-021 tree. Cure form: close as posting (per-variance reason with recount proposed first, shortfalls born from variances into the shortage surfaces, quantities and locations posted from the count, the adjustment list as the session's report, attestation and counter identity on the session record). Price: 2.5. Cross-point SF2, MA-14. Execution (2026-12-24, OH-07, landed on dev at 0edafee): close stands as the posting moment: on-hand posts for counted, auto-approved, and approved lines; adjustments are written immutable with per-variance coded reasons; a not-found line posts at zero and births a count_variance shortfall; an unexpected line's location is corrected as mislocated; the counter is refused as their own attester and the close refuses, naming the lines, while any line stands uncounted or pending review; the full closing accounting is returned. Closure awaits the union gate account and two-state critic. |
| MA-16 | A parallel count surface counts a fiction: the I/O Excel count grid works over a capped 28-item seed catalogue held in page state, never the register, and its counts leave as downloaded files without reaching a session, a count line, or the register | B | implemented-unverified | Evidence: ExcelCountGrid.tsx, ioTypes.ts (the PINNED_SEED catalogue), IoWorkspacePanel.tsx (the useState-held batch), checkpoint-021 tree. Cure form: the grid bound to the register and the open session as its lines' fast entry form, or the surface retired in favour of MA-14's confirm form; a count that cannot post is not a count surface. Price: 1. Cross-point MA-14, MA-15, IO rows in §6. Execution (2026-12-24, OH-07, landed on dev at 0edafee): ExcelCountGrid.tsx is deleted and the I/O workspace loses its Grid tab and commit path; the grid stands retired in favour of the session confirm form, the register's second cure form. Closure awaits the union gate account and two-state critic. |
| MA-17 | Citations are inert: a register item's source_ref renders as free text with no document, page, or figure field to target; a plate's source document is not rendered; the spatial overlay's scene bindings (13, two carrying page and figure payloads) render as plain text; the media tab fabricates its citation face (page from list index, figure from plate ID, PDF key null); and the tree's only source link opens a Drive file at its top for model artifacts, so no citation anywhere opens the source document at the snippet, page, or figure it cites, and a cited image cannot be opened from its citation (Register photographs render as text rows) | B | implemented-unverified | Evidence: Register.tsx (the source row, the photograph rows), Plates.tsx, SpatialGraphTab.tsx (the binding source div), MediaMappingsTab.tsx (the fabricated page fields), media-mappings.json (no manual or key fields on any of 16 assets), SpatialModelsPanel.tsx (DriveAnchorRef), checkpoint-021 tree; the plan's citation binding at docs/SPATIAL-REPRESENTATION.md (the substrate's region form). Cure form: structured citation targets as served fields (document asset, page, figure, region) on items, plates, and bindings, and one citation element that resolves the target and opens the document at its page and figure (or the image) in the viewer, wired on every surface that renders a citation. Price: 2.5. Cross-point MA-06, MA-18. Execution (2026-12-24, OH-04, landed on dev at 1c6770a): on the legs that stand: the fabricated citation face is cured (citation fields are the document's own manual metadata; figure and section no longer derive from plate ID or system), and the plate's citation resolves to its source page in the viewer. Residue standing on this row: the item leg (items carry source_ref as free text only; no structured citation target stands served on an item to resolve) and the scene-binding leg (the spatial overlay's scene bindings rendered on a surface, SpatialGraphTab, that does not stand in the successor tree) — both stand as named residue for the data act that serves citation fields on items. Closure awaits Union 2's gate account and two-state critic. |
| MA-18 | No named-point layer exists: media regions are per-citation rectangles with no name (labels synthesized from relation and entity ID, 16 of 60 sharing one full-frame rectangle), rendering only in the viewer's numbered boxes whose click navigates nowhere, while the plate surface fetches plate_callouts and renders a count sentence over a bare image and the plate_callouts schema carries no coordinates, so the M31 deck's callout form (an open ring on the part, a leader to a numbered badge in dead space, declared once per image and rendered wherever the image is cited) has no counterpart in the build | B | implemented-unverified | Evidence: media-mappings.json (the region census), MediaViewer.tsx and MediaMappingsTab.tsx (the box rendering and synthesized labels), Plates.tsx (the count sentence), the plate_callouts schema in the tree's fixtures, checkpoint-021 tree; the standard on record in ~/memory/topics/eaf-m31.md (owner ruling 2026-12-08). Cure form: named points declared once per image (point, label, item binding, coordinates carried on plate_callouts and the media mappings), and one overlay component in the M31 form consumed by Plates, the viewer, and Register photographs, a point's act landing on its item under MA-02 and MA-03. Price: 2.5. Cross-point MA-02, MA-03, MA-07. Execution (2026-12-24, OH-04, landed on dev at 1c6770a): one named-point component in the M31 form (NamedPointOverlay) stands, consumed by Plates and the viewer; Register photographs consume the viewer form for their opening. Data ground stated: coordinate points on a held photograph do not stand in the records data (its mappings carry region_kind 'subject', naming the depicted item, no coordinates). Closure awaits Union 2's gate account and two-state critic. |

## 16. From the fixture-label ruling (FL)

Source: the owner's ruling of 2026-12-22 10:41 EST
(a fixture population does not call itself synthetic,
fictional, or fake), recorded as a standing rule in
the loop plan's §5D and the master plan's §6D and
reconciled there with the stand-in rule of 2026-12-20.
The census the rows rest on ran over three locations.
(a) The build as it stands on main at checkpoint-022
(the published tree; the deployed staging copy
identical file for file): 138 occurrences of the three
words in 34 files (synthetic 95, fake 43, fictional
0). Exactly one unique string is displayed on a served
surface (FL-01; four occurrences counting its compiled
bundle copies, and the string is a denial, not a
label); 18 occurrences stand in served seed data
(FL-02), 14 in served asset files whose header text no
surface renders (FL-03), 4 in a data-only fixture
population whose directory name is itself the label
(FL-04), and 13 in the tree's own documentation of
that population (riding FL-04). The remaining 85 stand
in code only (test builders, test doubles, scanner
word-lists, and 33 incidental substrings in minified
bundles that are not labels at all); no row is filed
on a code-only instance, no operator surface or served
payload carrying one, and the generators of the served
instances ride their rows. (b) This side's standing
documents: 52 hit lines, 70 occurrences, 17 files; 11
lines in this side's own voice labelling a fixture
population, 23 quoting Gemini or the build, 18
analytical (the stand-in rule's own text, scanner
names, concept discussion). The own-voice instances
stand amended in the ruling's act: the fixture bounds
restated in the loop plan §2, the making plan (four
places), the layout proposal, and the
flow-navigation design; the stand-in rule's terms
amended by note in the correction plan and the making
plan's R7; the descriptions at MT-06 and in the
parts-lookup audit restated. Quoted and analytical
instances stand as the records they are; the verdict
files' 36 occurrences stand in the graded record,
outside this section; the rebase record's negative
assertions (the packs carry no such rows) stand as
dated scan records. (c) Gemini's published checkpoint
documents: 4 occurrences all-time, none at
checkpoint-022, and no Gemini document instructing or
describing such a label on a served surface; the two
population-adjacent instances (checkpoint-016's
manifest verification note, checkpoint-017 r5's
critic) stand in Gemini's own published record and
take no row. No cure adds explainer prose, per the
owner's standing bound; every cure carries provenance
structurally. The UI-displayed subtotal is FL-01 alone
at 0.25; the section is priced 1.5 in all.

| ID | Gap | Lines | State | Note |
| --- | --- | --- | --- | --- |
| FL-01 | The one UI-displayed instance: the unified theme's StackedVarianceChart empty state reads "Honest absence: no synthetic OH/REQ ratio is plotted", the banned word standing on a served operator face (in a denial, not as a population label; the ruling's sharpening prices every UI-displayed instance a cure regardless) | B | open | Evidence: src/themes/g-c4-unified/charts.tsx:447 in the checkpoint-022 tree, and its compiled copies in dist/tracker-app.html, dist-hosted/tracker-app.html, and dist-hosted/index.html. Cure form: the notice restated without the banned word (the absence stated plainly: no OH/REQ ratio is plotted); no provenance is owed on that surface and none is added. Vehicle: the checkpoint line's ordinary work; the theme ground is claimed by overhaul OH-02 if it lands first. Price: 0.25. Cross-point OH-02. Candidate note (gemini-critic-oh01-r1.md, finding 4): the OH-01 R1 candidate carries the pre-cure "synthetic" form at candidate grade (the word stands in packs and src, among it this row's instance at src/themes/g-c4-unified/charts.tsx line 447, "no synthetic OH/REQ ratio is plotted"); the row stays open. Candidate note (gemini-critic-oh01-r2.md, finding 3): the OH-01 R2 candidate carries the cured form at candidate grade (the instance reading "no estimated OH/REQ ratio is plotted", charts.tsx line 447, and the word "synthetic" at 0 across packs and src); the row stays open on promoted evidence. |
| FL-02 | The Motor T triage holds label themselves in served data: evidence_note reads "Synthetic hold seeded for 2026-12-20" on all nine holds (18 occurrences counting the hosted copy), served by GET /api/triage and as the hosted pack file, and the holds' ero_sr values carry the same word in abbreviated identifier form (SYN-ERO-2101 and kin) | B | implemented-unverified | Evidence: packs/motor-t/triage_holds.json (the nine evidence_note values), server/src/packRegistry.ts and server/src/store.ts (the field served), scripts/generate-motor-t-pack.py:193 (the generator string), checkpoint-022 tree; no frontend component renders the field in this tree, so the label stands in the served payload and the hosted file. Cure form: the note restated in operator terms (the hold's ground and waiver reference, as the record carries them), the ero_sr values restated in requisition form, and the holds carrying their provenance as a served class on the record in the RP-08 family's form, so the fact the word carried is carried structurally; the generator string cured with its product. Vehicle: the checkpoint line's ordinary work. Price: 0.5. Cross-point OH-09 (Motor T whole), MT-04. Closing leg restated (2026-12-24, MTD-08's closure census): the holds read in operator terms (evidence notes restated, no self-labelling form anywhere in the file), ero_sr in requisition form (ERO-2101 and kin), and each of the 11 holds carries its provenance as a served basis field; closing leg the promoted-tree critic account (Union 2's promotion critic over the checkpoint-045 face). State note (2026-12-24, the Union 2 two-state critic over the checkpoint-045 candidate at 7f24aaf): the closing leg stands unexercised by this account, with its ground: the Unlocated Triage Inbox stands empty on this population (0 of 0 triaged, the UNLOCATED count at 0 corroborating), so no triage holds stand on the face to read in ERO form. The leg is neither passed nor convicted; the row stands implemented-unverified with its leg unchanged. State note (2026-12-25, the Union 2 successor two-state critic over the re-closed checkpoint-045 candidate at 971ecbe): the closing leg stands unexercised on this account also, with its ground: the Triage face stands in its ERO form with the Unlocated Triage Inbox empty on this population, so no triage holds stand on the face to read in ERO form. The leg is neither passed nor convicted; the row stands implemented-unverified with its leg unchanged. |
| FL-03 | The Motor T spatial assets label themselves in their file headers: "(synthetic LOD 0 proxy)" on all seven LOD-0 vehicle and trailer meshes (14 occurrences counting the hosted copies); the files are served and the header text is rendered on no surface | B | implemented-unverified | Evidence: packs/motor-t/assets/obj/ (the seven .obj headers), scripts/motor_t_assets.py:130 (the generator), checkpoint-022 tree; the EAF assets' header form (basis and photo_stand_in carried as fields) is the tree's own structural carriage. Cure form: the headers restated "(LOD 0 proxy)", provenance carried by the assets' basis fields as the EAF assets carry it; the generator cured with its product. Vehicle: the checkpoint line's ordinary work. Price: 0.25. Cross-point MA-06 (the shipped media corpus). Closing leg restated (2026-12-24, MTD-08's closure census): all seven LOD-0 vehicle and trailer mesh headers read in the cured form (title carrying (LOD 0 proxy), provenance on the basis line), and no self-labelling form stands anywhere in the pack's mesh set, the generator cured at its emission sites; closing leg the promoted-tree critic account (Union 2's promotion critic over the checkpoint-045 face). |
| FL-04 | A whole fixture population stands under the banned word as its name: the fixtures/synthetic/ directory, its pack metadata (unit_label "SYNTHETIC MOTOR T FLEET (60 VEH)", a classification value carrying "SYNTHETIC EXAMPLES ONLY", the notes sentence, the array key fleet_vehicles_60_synthetic), its own README's self-description, and the tree documents that describe it by that name | B | open | Evidence: fixtures/synthetic/motor_t_work_packages.json (:6, :7, :203, :643), fixtures/synthetic/README.md, README.md:78, AGENTS.md:35, ADAPTER-BOUNDARY.md:28, checkpoint-022 tree; the population is data-only (not served, excluded from production manifests on its own attestation). Cure form: the population renamed in realistic terms (directory, keys, unit_label, and classification restated to match, the classification carrying its attestation without the banned word), its non-canonical standing carried by its manifest position and attestation fields, structurally; the describing documents restated with the name. Vehicle: the checkpoint line's ordinary work. Price: 0.5. Cross-point DV-013 (the round-trip verification population). |

## Standing counts

445 items: open 417, implemented-unverified 7, closed-verified 18,
closed-other 3, claimed 0, superseded 0, carried 0. (Seeded
2026-12-20 at 163 items; §9's fourteen representation items added
2026-12-21, all open; the alternatives act added RP-15 to RP-229
the same day, all open, and amended RP-01 to RP-14 in place.
Maintenance 2026-12-21 (the seed and persona comparison,
seed-persona-navigation.md): SN-01 to SN-13 filed open in §10,
each carrying its seed and persona references; ten compared
elements stand and are recorded in the account, not filed;
IC-01 to IC-08 filed open in §11 from the same act's
inconsistency census, each row naming the surfaces it spans.
Maintenance 2026-12-21 (the main-advance act): DV-031 and DV-032,
open in their source register since the sixth critic pass, mirrored
into §3; DV-033 (origin main stale against the checkpoint line)
filed and closed-verified in the same act on the reconciliation's
evidence. Maintenance 2026-12-21 (the checkpoint-016 candidate
pass, gemini-critic-cp016-candidate.md): DV-034 and DV-035 filed
open in §3 from the candidate grading; DV-017's §3 note carries
its candidate-grade movement; §9 candidate notes stand on RP-08,
RP-120, RP-123, RP-126, and RP-127, no §9 state changing.
Maintenance 2026-12-21 (the checkpoint-016 r5 candidate pass,
gemini-critic-cp016-r5.md): §3 candidate notes appended to
DV-017, DV-034, and DV-035; §9 candidate notes appended to
RP-09, RP-53, RP-123, and RP-127, no state changing.
Maintenance 2026-12-21 (the checkpoint-016 r6 candidate pass,
gemini-critic-cp016-r6.md): the r6 candidate publishes no repo
tree (its folder carries the closure report, a folder manifest
of its own, and a screenshots folder listing empty), so every
cure claim whose evidence lives in the tree stands unverifiable
at candidate grade; §3 candidate notes appended to DV-034 (the
folder-manifest leg answered in form; the digest-verification
and in-tree legs standing) and DV-035 (the cure claimed in the
row's closing form, unverifiable); §9 candidate notes appended
to RP-123 and RP-127 (their cures claimed on the builder's
single record), no state changing; the standing asks DV-013,
DV-014, DV-017, DV-023, DV-027, DV-028, and DV-032 are carried
open by name in the candidate's own manifest, a form first,
their substance unchanged.) Maintenance 2026-12-21 (the zoom
and orientation census, zoom-orientation-account.md): ZP-01 to
ZP-06 filed open in §12, each carrying the rule (FC-25 to
FC-31) and its sources on its face; five compared surfaces
stand and are recorded in the account, not filed (the media
viewer carrying both legs, the item detail surface, Place,
the drill-through table, the bay heat map); the checkpoint-016
candidates carry one candidate-grade note in the account
(Gemini's own flow audit naming the siloed-routes and
zoom-preservation gap, FC-31's instance), no state changing.
Maintenance 2026-12-21 (the flow and navigation design act,
flow-navigation-design.md): §10 and §11 gained a design
reference in their source blocks: their rows' alternatives
read as the sections of the flow and navigation design of
record named in the design's section 12 mapping, and §12's
rule reads as the design's section 7, which adopts FC-25 to
FC-31 as the design's orientation law (the reconciliation
between the design and the zoom and orientation account
executed in that section). No item added and no state
changing; the register stands at 424 items.
Maintenance 2026-12-21 (seventh pass, gemini-critic-7.md, over
the promoted checkpoint-016): DV-027 and DV-035 close in §3,
SN-06 closes in §10, RP-123 closes in §9, each on evidence
re-derived from the promoted tree; DV-031, DV-032, and DV-034
move in §3, SN-08 moves in §10, RP-127 and ZP-02 move in §§9
and 12; the standing asks DV-013, DV-014, DV-017, DV-023, and
DV-028 are graded in place and stand open. The register stands
at 424 items: 399 open, 7 implemented-unverified, 15
closed-verified, 3 closed-other.
Maintenance 2026-12-21 (the spatial hiddenness census,
spatial-hiddenness-account.md): SH-01 to SH-05 filed
open in §13, each carrying its seed comparison and
its cure form; the account's four design gaps (DG-1
to DG-4) stand priced in the account as the rows'
cure forms, for the design's next amendment; the
manipulation toolset, the bay and yard sector plan,
and the media viewer stand and are recorded in the
account, not filed. The standing counts head is
restated in this act to the register's true figures
(its open count had stood at the pre-seventh-pass
figure). The register stands at 429 items: 404 open,
7 implemented-unverified, 15 closed-verified, 3
closed-other.
Maintenance 2026-12-21 (the checkpoint-017 r1 candidate
pass, gemini-critic-cp017-r1.md): the first candidate of
the checkpoint-017 line publishes a complete form (the
tarball at its named digest, both dist artifacts
verifying, 52 captures standing in their folder), and no
item changes state on candidate evidence. Candidate notes
appended: §3 DV-031 (the folder half met at candidate
grade; the in-tree half standing) and DV-034 (both
manifest legs answered in form at candidate grade); §9
RP-53 (the quantity dash standing on this side's drive
and the candidate's own capture); §12 ZP-01 (the focused
form standing at candidate grade) and ZP-02 (the axis
leg's first form standing at candidate grade); §13 SH-01
(the surface leg answered, the destination leg standing),
SH-02 (the carriage leg answered at candidate grade),
SH-03 (the branch leg answered at candidate grade), and
SH-04 (the spatial-surface leg answered, the item-record
leg standing). The register stands at 429 items, its
counts unchanged.
Maintenance 2026-12-21 (the checkpoint-017 r3 candidate
pass, gemini-critic-cp017-r3.md): the third candidate of
the checkpoint-017 line publishes a complete form (the
tarball at its named digest, both dist artifacts
verifying, 52 captures standing in their folder, both
manifests' screenshots counts derived at 52), and no
item changes state on candidate evidence. Candidate
notes appended: §3 DV-026 (the source row's cure
reversed in the candidate tree at candidate grade, the
?pack= runtime location read; the row's reopening
reserved to the promoted pass), DV-031 (the folder half
met again, the r1 packaging defect cured; the in-tree
half standing), and DV-034 (both manifest legs answered
in form for the second candidate running; the promote
tooling hardened); §9 RP-08 (the jargon class's r3
instances read in this side's live DOM: max_delta, the
iter-9 titles, the Drive ref label), RP-53 (the quantity
dash standing on this side's drive and the candidate's
own capture), and RP-127 (the "evidences" chip standing
in source and on this side's rendered drive); §12 ZP-02
(the axis leg's sizing media-gated to portrait) and
ZP-04 (the bay-plan SVG's text collisions measured
against the closure's anti-squish bill); §13 SH-01 (the
naming step: the sub-tab "Spatial", the palette entry
"Spatial Graph & 3D/2D Viewer"; the destination leg
standing), SH-02 and SH-03 (the carriage and branch
legs re-verified at candidate grade), and SH-04 (the
spatial leg re-verified; the item-record leg standing).
The register stands at 429 items, its counts unchanged.

Maintenance 2026-12-21 (the checkpoint-017 r5 candidate
pass, gemini-critic-cp017-r5.md): the fifth candidate of
the checkpoint-017 line publishes a complete form (the
tarball at its named digest, both dist artifacts
verifying, 52 captures standing in their folder, both
manifests' screenshots counts reading 52), the r4
candidate standing ungraded between r3 and r5 as a
delta link, and no item changes state on candidate
evidence. Candidate notes appended: §3 DV-026 (the
source row's cure standing reversed in the candidate
tree at candidate grade for the second candidate
running, the ?pack= runtime location read), DV-031
(the folder half met again; the in-tree half standing),
and DV-034 (both manifest legs answered in form for
the third candidate running); §9 RP-08 (the jargon
class reduced to one softened instance: the raw
"max_delta" form cured, the "max delta" label
standing), RP-53 (the quantity dash standing on this
side's drive and the candidate's own capture), and
RP-127 (the "evidences" chip standing in source and
on this side's rendered drives); §12 ZP-02 (the sizing
gate cured on the spatial surface; the scope leg
standing on the BI empty state's button and the media
surface's viewer controls) and ZP-04 (the bay-plan
SVG's text collisions cured at candidate grade on this
side's own pairwise measurement; the scroll cue
standing); §13 SH-01 (the naming standing where r3
left it; the destination leg standing), SH-02 and
SH-03 (the carriage and branch legs re-verified at
candidate grade), and SH-04 (the spatial leg
re-verified; the item-record leg standing). The
register stands at 429 items, its counts unchanged.

Maintenance 2026-12-22 (the checkpoint-017 r6 candidate
pass, gemini-critic-cp017-r6.md): the sixth candidate of
the checkpoint-017 line publishes a complete form (the
tarball's MD5 agreeing with the folder's record, both
dist artifacts verifying, 26 captures standing in their
folder, both manifests' screenshots counts reading 26),
its gate report standing whole at PASS for the first
candidate on the line, and no item changes state on
candidate evidence. Candidate notes appended: §3 DV-026
(the source row's cure standing reversed in the
candidate tree at candidate grade for the third
candidate running, against the closure's FIXED claim at
a different file), DV-031 (the folder half met again;
the in-tree half moved in part, two cp017_r6 records
standing in evidence/, the skeleton and loaded legs
standing), and DV-034 (both manifest legs answered in
form for the fourth candidate running; the promote
tooling's floor tension and the closure's unnamed
tarball digest recorded); §9 RP-08 (the jargon class's
softened instance standing in source, unrendered on the
faces reached), RP-53 (the quantity dash standing on
this side's drive), and RP-127 (the "evidences" chip
standing in source and on this side's rendered drives);
§12 ZP-02 (the media viewer controls cured on this
side's drive; the BI empty state's button standing; the
phone spatial ViewCube snap class standing new) and
ZP-04 (the bay-plan SVG's text collisions standing
cured at candidate grade on this side's own pairwise
measurement at four viewports); §13 SH-01 (the naming
standing where r5 left it; the destination leg
standing), SH-02 and SH-03 (the carriage and branch
legs re-verified at candidate grade), and SH-04 (the
spatial leg re-verified; the item-record leg standing).
The register stands at 429 items, its counts unchanged.

Maintenance 2026-12-22 (the checkpoint-017 r8 candidate
pass, gemini-critic-cp017-r8.md): the eighth candidate
of the checkpoint-017 line (the r7 candidate ungraded
between r6 and r8, a delta link)
publishes a complete form (the closure naming the
tarball's digest on its face, verified by this side's
hash; both dist artifacts verifying; 56 captures
standing in their folder above the promote tooling's
floor of 32, both manifests' screenshots counts
reading 56), its gate report standing whole at PASS
for the second candidate running, and no item changes
state on candidate evidence. Candidate notes appended:
§3 DV-026 (the source row's cure standing reversed in
the candidate tree at candidate grade for the fourth
candidate running, the closure not claiming the row),
DV-031 (the folder half met again; the loaded leg
moved, the base's set replaced by candidate-line
captures; the r7 candidate's records standing in the
set; the skeleton leg standing), and DV-034 (both
manifest legs answered in form for the fifth candidate
running; the r6 form items cured; the closure list's
r6 keying recorded); §9 RP-08 (the jargon class's
softened instance standing in source, now read
rendered on this side's drive), RP-53 (the quantity
dash standing on this side's drives on both faces, the
closure's mobile guard missing the compound form), and
RP-127 (the chip leg cured at candidate grade on this
side's rendered drives, two prose residues standing in
the same file); §12 ZP-02 (the media viewer controls
standing cured; the BI button and the ViewCube class
standing; the header controls on both axes and the
phone media surface standing new; the landscape head's
clip on the R6-LAND-05 cure's own surface; the
fullscreen landscape stage capped) and ZP-04 (the
bay-plan SVG's text collisions standing cured at
candidate grade on this side's own pairwise
measurement at four viewports); §13 SH-01 (the naming
standing where r5 and r6 left it; the destination leg
standing), SH-02 and SH-03 (the carriage and branch
legs re-verified at candidate grade), and SH-04 (the
spatial leg re-verified; the item-record leg
standing). Gemini's devil's-advocate audit of the r8
candidate stands in Drive and is graded as evidence in
the verdict. The register stands at 429 items, its
counts unchanged.

Maintenance 2026-12-22 (the checkpoint-017 promoted
pass, gemini-critic-8.md): the promoted checkpoint-017
(G-C4 v3.9.0) is graded over the promoted tree and
this side's loaded drives of the promoted bundle. One
item changes state on promoted evidence: §3 DV-034
closes (both manifest legs finalized and verifying).
§3 DV-026's mirror carries the row's REOPENING on
promoted-tree evidence (the ?pack= runtime read
standing in the finalized config.ts, the boundary
rule unrestated). §3 DV-031 carries a promoted note
(the skeleton re-stamped, its snapshots identical in
content to the checkpoint-016 r6 skeleton; the r8 and
r9 records standing in evidence/ beside the r10
pair). §9 notes appended: RP-53 (the quantity dash
standing on this side's loaded drive on both faces),
RP-127 (the chip leg closed on the promoted tree;
the header sub-line and strong-label residues
standing in source and rendered, a third instance at
line 336), RP-08 (unexercised in this pass; stands
where r8 left it). §12 ZP-01 and ZP-02 carry the
pass's sizing figures (the landscape head clip cured,
its controls standing at 22px; the cube face hit
areas standing on Gemini's own r10 verify; the phone
media surface standing; the fullscreen dialog stage
at 66 percent with the cube present). The standing
asks (§3 DV-013, DV-014, DV-017, DV-023, DV-028,
DV-032, and CB-SF11 in its home) stand open, carried
by name in the finalized manifest. Pruning (the V3
form): the eligibility test ran over DV-034 and the
standing closed set; no item was eligible (each cited
in standing records), and no item moves to the
archive. The register stands at 429 items, its counts
unchanged: rows standing whole 416, closed residue
lines 13, archive rows 13, all-time total 429.
Maintenance 2026-12-22 (the layout and separation
audit, layout-separation-audit.md): a fresh-clone
census of the promoted checkpoint-017 tree at origin
main 156d16d, measuring the directory layout and the
model and component separation against the tree's own
boundary documents, the Steam layout censused the same
way, and the external bars. Five items filed open in
§3 from the audit's convictions: DV-036 (the ports
seam bypassed in its letter, 23 non-port core imports
and a ten-name enforcement denylist), DV-037 (the
core imports the adapter layer), DV-038 (no single
home for the domain model), DV-039 (two component
systems), and DV-040 (the layout documents and the
vendored layer machinery describing a different
tree), each claimed by IP-8 in
implementation-plans.md. Acquittals recorded in the
audit and not filed: the adapters' own imports, the
server's separation, and the generated, evidence, and
fixture placement. No item changes state. The
register stands at 434 items: open 409,
implemented-unverified 7, closed-verified 15,
closed-other 3; rows standing whole 421, closed
residue lines 13, archive rows 13, all-time total
434.
Maintenance 2026-12-22 (the checkpoint-018 promoted
pass, gemini-critic-9.md): the promoted checkpoint-018
(G-C4 v3.10.0) is graded over the promoted tree and
this side's loaded drives of the promoted bundle.
Three items change state on promoted evidence: §3
DV-026 closes (the runtime location read cured in
config.ts itself; this side's scanner at 0
RUNTIME-SNIFF errors), §3 DV-031 closes (the skeleton
regenerated in substance; the evidence set's
membership the checkpoint's own records only), and
§9 RP-53 closes (the quantity absence reading "Not
recorded" in its forms on both faces of this side's
loaded drive). §9 RP-127's relation legs close on the
promoted tree through the shared label layer; the
item stands open on the rendition_state instance at
MediaMappingsTab.tsx line 232. §12 ZP-02 carries the
pass's sizing figures (the phone media surface at 1
sub-44 control; the Pareto clip cured on the
builder's figures; the cube face hit areas, the
landscape head's select, and the media checkbox input
standing). §3 DV-030 carries an instance (the
skeleton's generator script and the gate report's
cited outputs not standing in the published tree).
The standing asks (§3 DV-013, DV-014, DV-017, DV-023,
DV-028, DV-032, and CB-SF11 in its home) stand open,
carried by name in the finalized manifest. The
verdict's plan-impact account grades IP-1 to IP-8
against the checkpoint (IP-1 to IP-4 taken up and
landed in part; IP-5 and IP-7 untouched; IP-6 not
landed; IP-8 untouched in substance with one pre-state
census update). Pruning (the V3 form): the
eligibility test ran over DV-026, DV-031, RP-53, and
the standing closed set; no item was eligible (each
cited by the ninth pass, by the plans that claim it,
or by standing mirrors), and no item moves to the
archive. The register stands at 434 items: open 406,
implemented-unverified 7, closed-verified 18,
closed-other 3; rows standing whole 421, closed
residue lines 13, archive rows 13, all-time total
434. Maintenance 2026-12-22 (the Motor T parts-lookup
audit, motor-t-parts-lookup-audit.md): MT-01 to MT-11
filed open in §14 from the audit's counted task drive
(the first counted task drive run on this programme),
its first-hand pack verification, and its coverage
account; no standing item moves. The register stands
at 445 items: open 417, implemented-unverified 7,
closed-verified 18, closed-other 3; rows standing
whole 432, closed residue lines 13, archive rows 13,
all-time total 445.
Maintenance 2026-12-22 (the checkpoint-019 r1
candidate pass, gemini-critic-cp019-r1.md): the r1
candidate (G-C4 v3.11.0, base checkpoint-018) is
graded in Challenge mode over the published tree
and this side's drives of the published bundle.
One item is filed open: §3 DV-041 (the candidate
tarball's server/src/router.ts at 0 bytes against
its closure's version-bump claim; the compiled
dist at 3.10.0; no server-compile or zero-byte leg
in its 7/7 gate battery). §3 candidate notes
appended: DV-031 (the skeleton's snapshots
identical in content to checkpoint-018's under the
candidate's own generator stamp, its identity
fields naming the base checkpoint; the item stays
closed, reopening reserved to the promoted pass)
and DV-034 (the folder and in-tree manifest legs
differing by a retrieved_at field; the manifest's
candidate_revision naming the base candidate, its
critic_reference naming pass 8, its screenshots
block reading 56 against the folder's 57). §9
RP-127 carries a candidate note (its last standing
instance, the line-232 rendition rendering,
answered at candidate grade through the shared
label layer; the item stands open on the promoted
tree). §12 ZP-02 carries the pass's sizing figures
(the phone media compaction; the ViewCube
expansion at 44x43; the landscape header's action
buttons at 32 on this side's drive). The verdict's
plan-impact account grades IP-1 to IP-8 against
the candidate (IP-3 and IP-4 landed in part
further at candidate grade; IP-2 contradicted at
candidate grade in its evidence leg; IP-8
untouched in substance with one pre-state census
update, no flip condition met). The standing asks
(§3 DV-013, DV-014, DV-017, DV-023, DV-028,
DV-032, and CB-SF11 in its home) stand open,
carried by name in the candidate's manifest.
Pruning (the V3 form): no item closes in this
pass and no standing closed item was eligible
(each cited by standing verdicts, plans, or
mirrors); no item moves to the archive. The
register stands at 446 items: open 418,
implemented-unverified 7, closed-verified 18,
closed-other 3; rows standing whole 433, closed
residue lines 13, archive rows 13, all-time total
446.
Maintenance 2026-12-22 (the checkpoint-019 r2
candidate pass, gemini-critic-cp019-r2.md): the r2
candidate (G-C4 v3.11.0, base checkpoint-018,
superseding the r1 candidate) is graded in
Challenge mode over the published tree and this
side's drives of the published bundle, as a delta
over the r1 candidate's graded state. One item is
filed open: §3 DV-042 (the api/index.ts version
comment at 3.9.0 against the release's 3.11.0,
surfaced in the rebuilt dist). §3 candidate notes
appended: DV-041 (its cure verifies in the
tarball at candidate grade: server/src/router.ts
at 22,791 bytes, SHA-256 55308ec1..., VERSION
3.11.0, the compiled router.js regenerated at
the same version, Gemini's panel over the
candidate concurring; the item stands open on
its promoted-tree leg, and the candidate's gate
battery still carries no server-compile or
zero-byte leg), DV-031 (the re-stamp form
persists in content under cured identity: the
skeleton's snapshots and the verify record's
screenshot hashes identical in content to
checkpoint-018's, its identity fields now the
candidate's own; the item stays closed,
reopening reserved to the promoted pass), and
DV-034 (the r1 form defects cured in the main:
the folder manifest is the in-tree file, the
identity fields the candidate's own, the
screenshots count 57 derived from the folder;
one field standing, critic_reference naming
Gemini's DA-CP018 panel; the item stays closed).
§9 RP-127 carries a candidate note (its legs
re-verified on the r2 bundle's drives; the item
stands open on the promoted tree). §12 ZP-02
carries the pass's sizing figures (the ViewCube
expansion's arithmetic at 48x45 in source over
elements the driven face does not carry in that
form, its cube labels at 6 to 7px rendered; the
landscape header's action buttons at 32 on this
side's drive, as at r1, Gemini's panel
concurring; the panel's spatial canvas and media
callout legs carried at its grade). The verdict's
plan-impact account grades IP-1 to IP-8 against
the candidate (IP-2 landed in part further and
contradicted in part; IP-4 landed in part
further in source, standing in part on the
driven face; IP-7 untouched in substance, its
ground moved by DV-041's verified cure; IP-8
untouched in substance, no flip condition met).
The standing asks (§3 DV-013, DV-014, DV-017,
DV-023, DV-028, DV-032, and CB-SF11 in its home)
stand open, carried by name in the candidate's
manifest. Pruning (the V3 form): no item closes
in this pass and no standing closed item was
eligible (each cited by standing verdicts, plans,
or mirrors); no item moves to the archive. The
register stands at 447 items: open 419,
implemented-unverified 7, closed-verified 18,
closed-other 3; rows standing whole 434, closed
residue lines 13, archive rows 13, all-time total
447.
Maintenance 2026-12-22 (the checkpoint-019 r3
candidate pass, gemini-critic-cp019-r3.md): the r3
candidate (G-C4 v3.11.0, base checkpoint-018,
superseding the r2 candidate) is graded in
Challenge mode over the published tree and this
side's drives of the published bundle, as a delta
over the r2 candidate's graded state. No item is
filed and no item closes. §3 candidate notes
appended: DV-031 (the skeleton leg standing
verbatim; the verify record's spatial leg
regenerated in fact, its home leg standing),
DV-034 (the form cured in the main for the second
candidate running; critic_reference standing),
DV-041 (the cure re-verified; the battery leg
outstanding), and DV-042 (the wrapper comment
standing in the r3 source and dist). §9 RP-127
carries a candidate note (its legs re-verified on
the r3 bundle's drives; the item stands open on
the promoted tree). §12 ZP-02 carries the pass's
sizing figures (the landscape header leg closed at
candidate grade; the ViewCube labels at 11 to 12px;
the canvas at 242 with its controls below the
fold; the badge guard's scope cured; the phone
media action row past the viewport edge; the
landscape media sub-44 set; the bay legibility
leg). The verdict's plan-impact account grades
IP-1 to IP-8 against the candidate (IP-2 landed in
part further and contradicted in part; IP-4 landed
in part further, standing in part on the driven
face; IP-8 untouched in substance, no flip
condition met). The standing asks (§3 DV-013,
DV-014, DV-017, DV-023, DV-028, DV-032, and CB-SF11
in its home) stand open, carried by name in the
candidate's manifest. Pruning (the V3 form): no
item closes in this pass and no standing closed
item was eligible (each cited by standing verdicts,
plans, or mirrors); no item moves to the archive.
The register stands at 447 items: open 419,
implemented-unverified 7, closed-verified 18,
closed-other 3; rows standing whole 434, closed
residue lines 13, archive rows 13, all-time total
447.
Maintenance 2026-12-22 (the checkpoint-019 r4
candidate pass, gemini-critic-cp019-r4.md): the r4
candidate (G-C4 v3.11.0, base checkpoint-018,
superseding the r3 candidate) is graded in
Challenge mode over the published tree and this
side's drives of the published bundle, as a delta
over the r3 candidate's graded state. No item is
filed and no item closes. §3 candidate notes
appended: DV-031 (the skeleton leg standing
verbatim for the fourth candidate running; the
verify record's spatial leg regenerated again),
DV-034 (the form cured in the main for the third
candidate running; critic_reference standing),
DV-041 (the cure re-verified; the battery leg
outstanding), and DV-042 (the wrapper comment
standing in the r4 source and dist). §9 RP-127
carries a candidate note (its legs re-verified on
the r4 bundle's drives; the item stands open on
the promoted tree). §12 ZP-02 carries the pass's
figures (the media target and clipping legs
landed; the media stage at and below the fold in
both orientations; the bay legibility leg in its
collision form; the landscape canvas at 238; the
spatial relation chips standing). The verdict's
plan-impact account grades IP-1 to IP-8 against
the candidate (IP-2 landed in part further and
contradicted in part; IP-4 landed in part further
and contradicted in part in the same delta; IP-8
untouched in substance, no flip condition met).
The standing asks (§3 DV-013, DV-014, DV-017,
DV-023, DV-028, DV-032, and CB-SF11 in its home)
stand open, carried by name in the candidate's
manifest. Pruning (the V3 form): no item closes
in this pass and no standing closed item was
eligible (each cited by standing verdicts, plans,
or mirrors); no item moves to the archive. The
register stands at 447 items: open 419,
implemented-unverified 7, closed-verified 18,
closed-other 3; rows standing whole 434, closed
residue lines 13, archive rows 13, all-time total
447.
Maintenance 2026-12-22 (checkpoint-019 r5 candidate
pass, gemini-critic-cp019-r5.md, delta over r4): the
candidate answers the DA panel's r4 findings and
cures three of the four hard legs standing from r4
(the landscape canvas and dock, the media drawer
form, the phone media wrap); the bay legibility leg
moves from size to collision (one true pair on this
side's drive). No item is filed or closed; notes
appended to §3 DV-031, DV-034, DV-041, DV-042, §9
RP-127, and §12 ZP-02. The verdict's plan-impact
account grades IP-1 to IP-8 against the candidate
(IP-2 contradicted in part; IP-4 landed in part
further and contradicted in part). The standing
asks stand open, carried by name in the candidate's
manifest (its top-level identity stale, recorded on
§3 DV-034). Pruning (the V3 form): no item closes
in this pass and no standing closed item was
eligible; no item moves to the archive. The
register stands at 447 items: open 419,
implemented-unverified 7, closed-verified 18,
closed-other 3; rows standing whole 434, closed
residue lines 13, archive rows 13, all-time total
447.
Maintenance 2026-12-22 (checkpoint-019 r6 candidate
pass, gemini-critic-cp019-r6.md, delta over r5): the
candidate answers the DA panel's r5 findings,
Gemini's panel returning PASS_WITH_P2_NOTES; the P0
and P1 and the r5 manifest staleness stand cured,
the bay collisions and spatial button overlaps
stand at zero on this side's drives, and the
panel's surviving P2 (the desktop bay wrap) stands
confirmed. No item is filed or closed; notes
appended to §3 DV-031 and DV-034. The standing asks
stand open, carried by name in the candidate's
manifest. Pruning (the V3 form): no item closes in
this pass; no item moves to the archive. The
register stands at 447 items: open 419,
implemented-unverified 7, closed-verified 18,
closed-other 3; rows standing whole 434, closed
residue lines 13, archive rows 13, all-time total
447.
Maintenance 2026-12-22 (tenth pass,
gemini-critic-10.md, the promoted checkpoint-019,
G-C4 v3.11.0, graded as the promotion of the r6
candidate, its tree byte-identical to that
candidate's): 1 item closes on promoted evidence
(§9 RP-127, the rendition line through humanLabel
in the promoted tree) and 2 items reopen on
promoted evidence (§3 DV-031, the skeleton and home
captures carried from checkpoint-018's set; §3
DV-034, the in-tree manifest the r6 candidate's
verbatim inside the finalized checkpoint). §3
DV-041 stands open (tree legs met, battery leg
unmet), §3 DV-042 stands open, §12 ZP-02's scope
stands closed in part further and standing in part,
and the sizing scope's remaining legs stand as
graded. The verdict's plan-impact account grades
IP-1 to IP-8 against the checkpoint (IP-3 landed in
its RP-127 leg; IP-2 contradicted in part; IP-4
landed in part and contradicted in part). The
standing asks (§3 DV-013, DV-014, DV-017, DV-023,
DV-028, DV-032, and CB-SF11 in its home) stand open,
carried by name in the checkpoint's folder
manifest. Pruning (the V3 form): RP-127 closes in
this pass and is not yet consumed, so it is not
eligible; DV-031 and DV-034 leave the closed set;
no item moves to the archive. The register stands
at 447 items: open 420, implemented-unverified 7,
closed-verified 17, closed-other 3; rows standing
whole 434, closed residue lines 13, archive rows
13, all-time total 447.
Pruning, first execution (act V3, 2026-12-21, the
visibility and order plan's section 7 lifecycle,
decision D5): the eligibility test ran over the
standing closed set (19 rows by their cells). 13 rows
returned (consumed and uncited) and stand whole in
webapp-loop/gap-register-archive.md, batch 1, each
with its consuming record named there; their places
above stand as one-line closed residues in their
sections' tables. 6 rows were tested and held: DV-024
(cited by CP-38), DV-027 (cited by IC-05), DV-033
(cited by SN-01), and SF1 (cited by CP-23), each on
the uncited limb; SF3 and SF4 on the consumed limb
(no later standing record has graded or built over
their ground; CP-45's analogue check stands
unexecuted). Reconciling numbers, which every later
pruning act rechecks: rows standing whole 416, closed
residue lines 13, archive rows 13, all-time total
429; standing-whole plus archived equals the all-time
total, and the residue count equals the archive
count. Standing whole by state: open 404,
implemented-unverified 7, closed-verified 3 (DV-024,
DV-027, DV-033, held above), closed-other 3 (SF1,
SF3, SF4, held above). One pre-existing form stands
recorded, not absorbed: RP-14's state cell reads
"closed" where the schema's word is closed-verified,
so the register's merits-closed rows by cell (16,
RP-14 among the archived 13) and its stated
closed-verified count (15) have differed by that row
since the sixth pass; the four numbers above are
stated on rows, not on that count.

The register's next edition is a
maintenance act under §2, not a new document: the living copies
move in place, and every state change lands with its evidence in
the same act that produced it.

Maintenance 2026-12-22 (the checkpoint-020 promoted
pass, gemini-critic-11.md): the promoted checkpoint-020
(G-C4 v3.12.0) is graded over the promoted tree, this
side's re-run scanner legs, and this side's live drive
of the deployed hosted face, with the r1 and r2
candidates graded in their own passes in the same act.
One item changes state on promoted evidence: §3 DV-034
closes (the in-tree manifest the finalized checkpoint's
own, stamped inside the tarball at promotion). §3 DV-031
carries a promoted note (the skeleton header stamped;
its snapshots differing from checkpoint-019's only in
the mobile header height, the two desktop loaded home
captures checkpoint-019's files byte for byte); §3
DV-041 and DV-042 carry promoted notes (the tree legs
met and the battery leg standing; the wrapper comment
standing at 3.9.0 against 3.12.0). §9 filings: RP-128
to RP-132, from Gemini's final panel's four new P2s
and its carried DA-CP20R2-01, each with its cure in the
panel's priced form. §12 ZP-02 carries the pass's
figures (the bay scroll and ViewCube visible-box legs
cured on the promoted tree; the mobile rail's fold leg
filed at RP-128). §3 DV-033 carries the fold-007
successor accounting (main at 8e63751, tree 13e2413f,
fresh-clone verified). The standing asks (§3 DV-013,
DV-014, DV-017, DV-023, DV-028, DV-032, and CB-SF11 in
its home) stand open, carried by name in the finalized
manifest. Pruning (the V3 form): the eligibility test
ran over DV-034 and the standing closed set; no item
was eligible (DV-034 not yet consumed by a later
standing record; each other closed row cited in
standing records), and no item moves to the archive.
The register stands at 452 items: open 424,
implemented-unverified 7, closed-verified 18,
closed-other 3; rows standing whole 439, closed
residue lines 13, archive rows 13, all-time total 452.

Maintenance 2026-12-22 (the checkpoint-021 promoted
pass, gemini-critic-12.md): the promoted checkpoint-021
(G-C4 v3.13.0) is graded over the promoted tree, this
side's re-run scanner legs, and this side's live drive
of the deployed hosted face, with the r1 candidate
graded in its own pass in the same act. Five items
change state on promoted evidence: §9 RP-128 to RP-132
close closed-verified (finding 3, their cures standing
in source, in the gate record, and in the DA panel's
loaded sweep, the drive limitation stated on each
row). One item is filed: §9 RP-230 (finding 6, the
DA-CP21R1-01 tablet inspector nit). §3 DV-031 carries
a promoted note (the pins and header legs cured; all
six bundled loaded captures checkpoint-020's byte for
byte and four of six skeleton snapshots identical at
every value; the row stands open, the DA panel's
closure claim graded an overclaim); §3 DV-041 and
DV-042 carry promoted notes (the tree legs met and
the battery leg standing; the wrapper comment standing
at 3.9.0 against 3.13.0). §3 DV-033 carries the
fold-008 successor accounting (main at 56d36d2, tree
3e5d2070, fresh-clone verified). The standing asks
(§3 DV-013, DV-014, DV-017, DV-023, DV-028, DV-032,
and CB-SF11 in its home) stand open, carried by name
in the finalized manifest. Pruning (the V3 form): the
eligibility test ran over the five rows closing in
this pass and the standing closed set; no item was
eligible (the five are not yet consumed by a later
standing record; each other closed row cited in
standing records; DV-034, consumed by this pass's
grading over its ground, stands held on the citation
limb, recorded here as its holding limb), and no item
moves to the archive. The register stands at 453
items: open 420, implemented-unverified 7,
closed-verified 23, closed-other 3; rows standing
whole 440, closed residue lines 13, archive rows 13,
all-time total 453.

Maintenance 2026-12-22 (the checkpoint-022 r1
candidate pass, gemini-critic-cp022-r1.md): the
checkpoint-022 r1 candidate folder publishes an empty
form (one empty screenshots subfolder and nothing
else), so no item changes state on candidate evidence
and every tree claim stands unverifiable at candidate
grade. Two items are filed: §3 DV-043 (finding 1, the
empty candidate publication, mirroring the divergence
register) and §9 RP-231 (finding 5, the spec-sync
audit's DA-SPEC-20261222-01 persona settled-fields
contract gap). §3 candidate notes stand on DV-031
(no evidence of any kind in the candidate; the capture
leg stands), DV-041 (no gate report; the battery leg
stands), and DV-042 (no tree; the wrapper comment
stands as graded at pass 12). Pruning (the V3 form):
the eligibility test ran over the standing closed set;
no item was eligible (each closed item cited in
standing records, its holding limb the citation limb;
the five items closing at pass 12 not yet consumed by
a later standing record, their holding limb the
consumption limb), and no item moves to the archive.
The register stands at 455 items: open 422,
implemented-unverified 7, closed-verified 23,
closed-other 3; rows standing whole 442, closed
residue lines 13, archive rows 13, all-time total 455.

Maintenance 2026-12-22 (the media-augmentation
audit, media-augmentation-audit.md): the audit
recovered the original media plan from the founding
handoff zip and graded checkpoint-021 against it in
Challenge mode, with external seed sets. Ten items
are filed: §15 MA-01 to MA-10 (search-to-media
exits, media-to-record navigation, the coupled
plate surface, the dead part-jump and zoom-to-node
acts, the one targeting surface, the shipped
corpus's viewer carriage, the templated region
data, the placement map and generic-structure
catalogue, map overlays and saved views, and the
viewer selection's record binding), total priced
21.5. No item changes state on this evidence (the
act grades the standing checkpoint; the rows it
convicts already stand open in their homes, cited
as cross-points). Pruning (the V3 form): the
eligibility test ran over the standing closed set;
no item was eligible (each closed item cited in
standing records, its holding limb the citation
limb; the five items closing at pass 12 not yet
consumed by a later standing record, their holding
limb the consumption limb), and no item moves to
the archive. The register stands at 465 items:
open 432, implemented-unverified 7,
closed-verified 23, closed-other 3; rows standing
whole 452, closed residue lines 13, archive rows
13, all-time total 465.

Maintenance 2026-12-22 (the checkpoint-022 promoted
pass, gemini-critic-13.md): the promoted checkpoint-022
(G-C4 v3.14.0) is graded over the promoted tree, this
side's re-run scanner legs, and this side's live drive
of the deployed hosted face, with the r1 candidate
graded in its own pass earlier in the day. Three items
close closed-verified: section 3 DV-031 (finding 3, the
capture leg met at last), section 3 DV-043 (finding 1,
the promoted form whole), and section 9 RP-230
(finding 4, the border cure in source and the panel's
live drive). One item is filed: section 9 RP-232
(finding 5, the typographic scanner's --target nit).
Section 3 DV-041 and DV-042 carry promoted notes (the
battery leg and the wrapper comment standing); section
3 DV-033 carries the fold-009 successor accounting
(main at 5998bea, tree bc0959dd, fresh-clone verified)
and the DA-CP21F-01 cure. The standing asks (section 3
DV-013, DV-014, DV-017, DV-023, DV-028, DV-032, and
CB-SF11 in its home) stand open, carried by name in
the finalized manifest. Pruning (the V3 form): the
eligibility test ran over the three rows closing in
this pass and the standing closed set; no item was
eligible (the three are not yet consumed by a later
standing record; each other closed row cited in
standing records), and no item moves to the archive.
The register stands at 456 items: open 420,
implemented-unverified 7, closed-verified 26,
closed-other 3; rows standing whole 443, closed
residue lines 13, archive rows 13, all-time total 456.

Maintenance 2026-12-22 (the media-augmentation
audit's supplement, owner directions 2026-12-22
09:41 and 09:43 EST): the same account grows parts
4 to 8 (the EAF instruments' spatial navigation,
the SE checklist module as a work package, the
counting flow counted end to end, interactive
references and the named-point form, and the
closing in-app completeness accounting over the
deepened personas' flows, the Motor T side covered
in full). Eight items are filed: §15 MA-11 to
MA-18, total priced 17, the section standing at
38.5. No item changes state on this evidence.
Pruning (the V3 form): the eligibility test ran
over the standing closed set; no item was eligible
(each closed item cited in standing records, its
holding limb the citation limb; the five items
closing at pass 12 not yet consumed by a later
standing record, their holding limb the
consumption limb), and no item moves to the
archive. The register stands at 473 items: open
440, implemented-unverified 7, closed-verified 23,
closed-other 3; rows standing whole 460, closed
residue lines 13, archive rows 13, all-time total
473.

Maintenance 2026-12-22 (the checkpoint-023 r1
candidate pass, gemini-critic-cp023-r1.md): the
candidate form stands whole, its manifest verifying
byte for byte, and this side's scanner re-run concurring
at 5/5 static PASS with its loaded gate re-run at 31/31.
One item is filed: section 3 DV-044 (finding 5, the
evidence-regeneration re-stamp, mirroring the divergence
register). Candidate notes stand on section 3 DV-032
(the convention leg), DV-041 (the battery leg), and
DV-042 (the wrapper comment), and on section 9 RP-231
(the settled persona record standing, its benchmark leg
standing) and RP-232 (the --target cure standing at
candidate grade). No item closes on candidate evidence.
Pruning (the V3 form): the eligibility test ran over
the standing closed set; no item was eligible (each
closed item cited in standing records, its holding limb
the citation limb; the items closing at pass 13 not yet
consumed by a later standing record, their holding limb
the consumption limb), and no item moves to the archive.
The register stands at 474 items: open 441,
implemented-unverified 7, closed-verified 26,
closed-other 3; rows standing whole 461, closed
residue lines 13, archive rows 13, all-time total 474.

Maintenance 2026-12-22 (the checkpoint-023 r2
candidate pass, gemini-critic-cp023-r2.md): the
candidate form stands whole, its manifest verifying
byte for byte, and this side's scanner re-run concurring
at 5/5 static PASS with its loaded gate re-run at 31/31.
No item is filed and no item closes on candidate
evidence. Candidate notes stand on section 3 DV-044
(the byte leg standing at candidate grade on the
disclosed header-badge mechanism), DV-041 (the battery
leg), and DV-042 (the wrapper comment), and on section
9 RP-231 (the benchmark leg standing at candidate grade
in its priced form) and RP-232 (the cure re-verified).
Pruning (the V3 form): the eligibility test ran over
the standing closed set; no item was eligible (each
closed item cited in standing records, its holding limb
the citation limb), and no item moves to the archive.
The register stands at 474 items: open 441,
implemented-unverified 7, closed-verified 26,
closed-other 3; rows standing whole 461, closed
residue lines 13, archive rows 13, all-time total 474.

Maintenance 2026-12-22 (the fixture-label ruling
act): the owner's ruling of 2026-12-22 10:41 EST (a
fixture population does not call itself synthetic,
fictional, or fake) carried into the programme.
FL-01 to FL-04 filed open in §16 on the
three-location census the section's preamble records;
the UI-displayed subtotal is FL-01 alone at 0.25 and
the section is priced 1.5 in all. This side's
own-voice instances stand amended in the same act
(the fixture bounds restated in the loop plan §2, the
making plan, the layout proposal, and the
flow-navigation design; the new standing rule at loop
plan §5D and master plan §6D; the stand-in rule's
terms amended by note in the correction plan and the
making plan's R7; MT-06's description restated in
§14; the overhaul challenge's author list gaining an
eleventh item). Pruning (the V3 form): the
eligibility test ran over the standing closed set; no
item was eligible (each closed item cited in standing
records, its holding limb the citation limb), and no
item moves to the archive. The register stands at
478 items: open 445, implemented-unverified 7,
closed-verified 26, closed-other 3; rows standing
whole 465, closed residue lines 13, archive rows 13,
all-time total 478.

Maintenance 2026-12-22 (the checkpoint-023 r3
candidate pass, gemini-critic-cp023-r3.md): the
candidate form stands whole, its manifest verifying
byte for byte, and this side's scanner re-run concurring
at 5/5 static PASS with its loaded gate re-run at 31/31.
No item is filed and no item closes on candidate
evidence. Candidate notes stand on section 3 DV-044
(the captures carried at r2's bytes, the skeleton
banner fields completed), DV-041 (the battery leg), and
DV-042 (the wrapper comment), on section 9 RP-231 (the
record extended over the seven named gaps) and RP-232
(the cure re-verified), and on RP-44 and RP-126 (the
MEDIA-NAV audit's verified instances). Pruning (the V3
form): the eligibility test ran over the standing closed
set; no item was eligible (each closed item cited in
standing records, its holding limb the citation limb),
and no item moves to the archive. The register stands
at 474 items: open 441, implemented-unverified 7,
closed-verified 26, closed-other 3; rows standing whole
461, closed residue lines 13, archive rows 13, all-time
total 474.

Maintenance 2026-12-22 (the checkpoint-023 r4
candidate pass, gemini-critic-cp023-r4.md): the
candidate form stands whole, its manifest verifying
byte for byte, and this side's scanner re-run concurring
at 5/5 static PASS with its loaded gate re-run at 31/31.
One item is filed: RP-233 (FAKE-001's cure partial, the
SYN- class standing in three pack files and the pack
generator). No item closes on candidate evidence.
Candidate notes stand on section 3 DV-042 (its closing
leg met at candidate grade), DV-044 (the captures graded
in place), and DV-041 (the battery leg; the candidate's
two new instruments unpublished in its tree), and on
section 9 RP-231 (the record grown again) and RP-232
(the cure re-verified). Pruning (the V3 form): no item
was eligible on the citation limb, and no item moves to
the archive. The register stands at 475 items: open 442,
implemented-unverified 7, closed-verified 26,
closed-other 3; rows standing whole 462, closed residue
lines 13, archive rows 13, all-time total 475.

Maintenance 2026-12-22 (the checkpoint-023 r5
candidate pass, gemini-critic-cp023-r5.md): the
candidate form stands whole, its manifest verifying
byte for byte, and this side's scanner re-run concurring
at 5/5 static PASS with its loaded gate re-run at 31/31.
No item is filed and no item closes on candidate
evidence. Candidate notes stand on section 3 DV-041
(the battery leg; the candidate's two instruments
unpublished in its tree), DV-042 (its cure re-verified),
and DV-044 (the evidence set carried from r4 byte for
byte), and on section 9 RP-233 (its cure standing at
candidate grade: the SYN- class at 0 across the pack
files, their mirror, and the pack generator) and
RP-231 (the persona record's stale r4-candidate label
standing at four hits, the r5 panel's P2, graded as a
document-hygiene nit with no item filed). Pruning (the
V3 form): no item was eligible on the citation limb,
and no item moves to the archive. The register stands
at 475 items: open 442, implemented-unverified 7,
closed-verified 26, closed-other 3; rows standing whole
462, closed residue lines 13, archive rows 13, all-time
total 475.

Maintenance 2026-12-22 (the fourteenth pass,
gemini-critic-14.md, over the promoted
checkpoint-023): three items close closed-verified on
promoted evidence: section 3 DV-042 (the wrapper
comment at the release's own v3.15.0, source and dist),
section 3 DV-044 (the promoted checkpoint's bundled
captures and skeleton snapshots differing in bytes from
base checkpoint-022's on every file), and section 9
RP-233 (the SYN- class at 0 in the promoted tree's
pack files and pack generator, its stated closing leg).
Promoted notes stand on section 3 DV-041 (the battery
leg standing, the two new instruments unpublished in
the promoted tree). The OH-01 substrate contract
documents are graded in the pass (finding 6): the
contract lock's claim list carries DV-041, DV-042,
DV-044, and RP-232 among its 43 entries, the DV-042
and DV-044 claims overtaken by this pass's closures in
the same hour; the disambiguation log's RP-128 to
RP-132 proposal is graded as a Gemini document with no
register edit made, its own registrar decision
standing; the folder's three JSON artifacts stand
unverifiable from this side's read (0-byte Drive CLI
downloads). Pruning (the V3 form): the eligibility
test over the standing closed set returns none (the
three items closing in this pass are unconsumed by any
later standing record, and every standing closed item
is cited in standing records, tested mechanically in
this act); no item moves to the archive. The register
stands at 475 items: open 439, implemented-unverified
7, closed-verified 29, closed-other 3; rows standing
whole 462, closed residue lines 13, archive rows 13,
all-time total 475.

Maintenance 2026-12-22 (the OH-01 candidate passes,
gemini-critic-oh01-r1.md and gemini-critic-oh01-r2.md,
over the OH-01 R1 candidate on checkpoint-021 and the
OH-01 R2 candidate rebased onto checkpoint-023): three
items are filed open: section 3 DV-045 (the candidates'
in-tree manifest is the base checkpoint's finalized
manifest; the cp016 manifest-version leg FAILs on both
trees), section 9 RP-234 (the OH-01 structure catalog
specs/oh01/structure_catalog_v1.json at 3,110 lines
against the 800-line cap, both candidate trees), and
section 9 RP-235 (this side's sds leg at 28 of 30 over
the OH-01 additions, living_dates and prose_length
failures, both trees). No item closes on candidate
evidence. Candidate notes stand on section 3 DV-041
(the battery leg standing in both candidates; their
blocking scanner stands in neither tree, only in R1's
Drive folder and, per the R2 closure, in Gemini's
scripts folder), section 3 DV-042 (R1 carrying its
ground whole, the wrapper comment at G-C4 v3.9.0; R2
carrying the cure at candidate grade, the wrapper at
v3.15.0), section 9 RP-233 (R1 carrying the SYN- class
whole, 62 hits in packs/motor-t and 17 in the
generator; R2 carrying the cure at candidate grade,
SYN- at 0), and section 16 FL-01 (R1 carrying the
pre-cure "synthetic" form; R2 carrying the cured form
at candidate grade). The R1 pass's grading of Gemini's
proposed gap register copy stands in the verdict: the
copy is not adopted (the RP-128-P11 rename against the
standing registrar decision, the count restatement to a
partial parse, historical footers rewritten), and the
R2 closure's register-promotion claim restating it is
not adopted on the same grounds. Pruning (the V3 form):
no item was eligible on the citation limb, and no item
moves to the archive. The register stands at 478 items:
open 442, implemented-unverified 7, closed-verified 29,
closed-other 3; rows standing whole 465, closed residue
lines 13, archive rows 13, all-time total 478.
Maintenance 2026-12-22 (the OH-01 R3 candidate pass,
the WAVE1 candidate pass, and the documents pass,
gemini-critic-oh01-r3.md, gemini-critic-wave1.md, and
gemini-critic-docs.md; the grading the checkpoint
watch owed over the arrivals its 15:34 EST run
recorded as ungraded): section 9 RP-236 filed open
(the loaded gate's EAF fixture population a 65-row
generated sequence in all three generations, the
owner's lazy-fixture leg; census on the row's face);
section 9 candidate notes appended to RP-234 (the
structure catalog at 3,110 lines in the R3 tree) and
RP-235 (the sds leg at 28 of 30 in the R3 tree, and
at 28 of 30 with 5 errors over the WAVE1 candidate's
own rewritten gate scripts); section 3 candidate
notes stand in the divergence register's own
maintenance for DV-041 (the battery leg standing on
the R3 and WAVE1 lines, the blocking scanner in
neither tree) and DV-045 (the stale-identity form at
WAVE1, the artifacts-table contradiction at R3), and
DV-046 is filed in the divergence register (Gemini's
documents declaring a Gemini-side canonical register
and contract precedence; the registrar decision of
pass 14 stands, this register unedited on any
document in the set, its canonical face standing at
475 items under the registrar form against the 480
of Gemini's own copy). No item closes on candidate
evidence, and no item closes on a document's word.
Pruning (the V3 form): no item was eligible on the
citation limb, and no item moves to the archive.
The register stands at 479 items: open 443,
implemented-unverified 7, closed-verified 29,
closed-other 3; rows standing whole 466, closed
residue lines 13, archive rows 13, all-time total
479.
Maintenance 2026-12-22 (the OH-01 W2-merge candidate
pass, gemini-critic-oh01-w2-merge.md): section 9
RP-237 filed open (the pack-name gate's real core,
server, and UI leaks, 1,229 hits under the
candidate's own installed gate, the S1 audit's
P1-1 to P1-6 classification on its face); section 9
candidate notes appended to RP-234 (the structure
catalog at 3,110 lines in the W2-merge tree),
RP-235 (the sds leg at 24 of 30 with 14 errors over
the W2-merge tree), and RP-236 (the W2-merge
generator standing apart from the censused
generations). Section 3 candidate notes stand in
the divergence register's own maintenance for
DV-041 (the battery leg cured at candidate grade),
DV-045 (the artifacts-table form cured at candidate
grade), and DV-047 is filed there (the manifest's
stale identity fields and Gemini-copy register
counts). No item closes on candidate evidence.
Pruning (the V3 form): no item was eligible on the
citation limb, and no item moves to the archive.
The register stands at 480 items: open 444,
implemented-unverified 7, closed-verified 29,
closed-other 3; rows standing whole 467, closed
residue lines 13, archive rows 13, all-time total
480.

The register reconciliation act, 2026-12-22
(REGISTER-RECONCILIATION-2026-12-22.md): every open
row of this register re-tested against the latest
staged release standing in Drive, the
OH-01-W2-WRAPUP candidate (folder
1jafD8iW6NjP1u-dLYJWjs2Sd6EOg0vWr; built tarball
SHA-256 50930e744890de80c55f6b927ea6e6c2b836f7d60
a0d7a66f9c7ecc49abd38e2, verified byte-for-byte;
its manifest's two artifact hashes verified against
the tree exactly), over the promoted checkpoint-023
basis. Of the register's 451 open row entries (445
open, 6 implemented-unverified): 3 cured at
candidate grade (DV-021, DV-032, DV-045, candidate
notes on their rows), 7 partially cured (DV-022,
DV-023, DV-025, DV-038, DV-039, DV-041, RP-232,
notes on their rows), 422 standing with their
ground re-verified present in the tree, and 19
untestable from a static tree (runtime, deployment,
and published-run grounds, named in the record's
per-row table). No row closes on candidate
evidence. The candidate manifest's eight reopening
claims (DV-031, DV-033, DV-044, RP-233, and the
RP-128-P11 to RP-132-P11 forms) were re-verified
under §5G and all eight fall; the closures they
named stand as the promoted passes left them, the
RP-128-P11 rename form is not adopted under the
pass-14 registrar decision, and the manifest omits
RP-131-P11 from its reopen list and the open rows
RP-236 and RP-237 from its carried list, each with
no accounting. Its stated counts (483 total rows,
483 unique IDs, 451 open) fall against the
mechanical parse below; its 451 counts its own
carried list, renames included and RP-236/RP-237
omitted. The §5G lazy-fixture census over the
candidate's populations returns 0
sequential-pattern hits in every population (the
note on RP-236's row carries the substance).
Settled face, by mechanical parse of this file in
the same act: the four reconciling numbers stand
verified (standing whole 467 unique IDs, closed
residue lines 13, archive rows 13, all-time total
480; the residue set and the archive set are the
identical 13 IDs, and the five RP-128 to RP-132
duplicate pairs stand recorded as-is under the
registrar decision, one open census row and one
closed-verified pass-11 filing row per ID). The
status distribution in the W2-merge paragraph
above does not survive the parse (it sums to 483
against its own 480 headline) and is replaced: over
the 472 standing whole row entries, open 445,
implemented-unverified 6, closed-verified 18,
closed-other 3; the 13 residue rows' archive states
are closed-verified 12 and closed 1 (RP-14). No
unique-ID status distribution exists under the
registrar form, each duplicate pair carrying one
open and one closed-verified row under one ID.
Mirror currency, noted and not moved: DV-021 and
DV-022 stand open in section 3's mirror while the
divergence register closes them; each register's
rows were graded under its own standing.
Pruning (the V3 form): no row closed in this act,
no closed row was eligible on the citation limb,
and no row moves to the archive. The register
stands at 480 items all-time: standing whole 467
unique IDs (472 row entries), closed residue lines
13, archive rows 13.

Maintenance 2026-12-22 (the code-quality audit,
code-quality-audit-2026-12-22.md): section 9 RP-238
filed open (no unit-test suite over the tracker's
application logic; test share 1 percent of source on
the promoted tree against 53 to 71 percent on every
application-scale tree in the kit-user comparison
set) and RP-239 filed open (the W2 merge candidate's
blocking scanner at 1,328 lines against the 800-line
cap, candidate grade). The audit's remaining tracker
observations stand as named candidates in the audit,
not filed: the creep-band concentration in the media
and spatial surface, the vendored scanner bundle's
hand-carried form (byte-identical to the starter at
this act), UnifiedApp.tsx at 680 lines, and the
candidate tree's standing server/dist/package.json.
No item closes in this act. Pruning (the V3 form):
no item was eligible on the citation limb, and no
item moves to the archive. The register stands at
482 items: open 446, implemented-unverified 7,
closed-verified 29, closed-other 3; rows standing
whole 469, closed residue lines 13, archive rows 13,
all-time total 482.

Maintenance 2026-12-22 (the register-face cure):
the status distribution in the code-quality audit
paragraph above does not survive a mechanical
parse of this file (its figures, open 446,
implemented-unverified 7, closed-verified 29,
closed-other 3, sum to 485 against its own 482
headline) and is replaced. By mechanical parse of
this file as it stands: over the 474 standing
whole row entries, open 447,
implemented-unverified 6, closed-verified 18,
closed-other 3, claimed 0, superseded 0, carried
0. The four reconciling numbers stand verified:
standing whole 469 unique IDs (474 row entries),
closed residue lines 13, archive rows 13,
all-time total 482; the residue set and the
archive set are the identical 13 IDs, and the
five RP-128 to RP-132 duplicate pairs stand
recorded as-is under the registrar decision, one
open census row and one closed-verified pass-11
filing row per ID, so no unique-ID status
distribution exists. The 13 residue rows' archive
states are closed-verified 12 and closed 1
(RP-14). This restatement supersedes the audit
paragraph's distribution figures only; its four
reconciling numbers stand as parsed. No row is
altered in this act and no item closes or moves.
Pruning (the V3 form): no row closed in this act,
no closed row was eligible on the citation limb,
and no row moves to the archive. The register
stands at 482 items all-time: standing whole 469
unique IDs (474 row entries), closed residue
lines 13, archive rows 13.
Maintenance 2026-12-22 (the CSS and HTML hack
audit, css-html-hack-audit-2026-12-22.md):
section 9 RP-240 filed open (styled native
controls standing in place of the kit primitives:
283 app-surface control natives, 229 styled
directly, 18 duplication groups, kit Select,
Input, and Checkbox at 5, 9, and 1 uses) and
RP-241 filed open (the G-C4 override stack: 217
full selector texts in more than one stylesheet
on the promoted tree, 221 on the WRAPUP
candidate, 63 counteract chains, 384 html body
prefixed escalation definitions, the polish
stack at 37 to 38 percent of the theme's CSS),
each priced with its cure stated in kit terms
and its closing leg a census over a promoted
tree. The audit's remaining classes stand
recorded in the audit at their counts with no
row filed: direct styling in markup at 12
instances, each of the accepted dynamic form;
presentational markup at zero on its named
mechanical forms; direct DOM styling at 2
instances, each the accepted form of its act.
The register stands at 484 items all-time:
standing whole 471 unique IDs (476 row entries:
open 449, implemented-unverified 6,
closed-verified 18, closed-other 3), closed
residue lines 13, archive rows 13. Pruning (the
V3 form): no row closed in this act, no closed
row was eligible on the citation limb, and no
row moves to the archive.

Maintenance 2026-12-22 (the six-candidate grading
act: the OH-01 W2-remediation, OH-01 W2-wrapup, and
UNIFIED-KIT wave 1, wave 2, wave 2-remediated, and
wave 3 candidate passes): RP-242 filed open;
candidate notes filed on RP-234, RP-235, RP-237,
RP-239, RP-240, and RP-241 as recorded on their
rows. No row closes on candidate evidence. The act
records the register provenance check: the
GAP-REGISTER-2026-12-20.md standing in Docs & Specs
at 1HuxcWTw_CausuZR8ovP0IYDVV8vr7m4s (372,051 bytes,
MD5 f132576f1aa8ff16a4c0394b114d42b3) is the
Gemini-side register copy the candidates' manifests
and panels read (483 rows, 451 open), not this
register; it was not adopted or overwritten, and
this register's Drive sync stands as the prior acts
left it. The register stands at 485 items all-time:
standing whole 472 unique IDs (477 row entries:
open 450, implemented-unverified 6, closed-verified
18, closed-other 3), closed residue lines 13,
archive rows 13. Pruning (the V3 form): no row
closed in this act, no closed row was eligible on
the citation limb, and no row moves to the archive.


Maintenance 2026-12-22 (the Wave A batch and wave 4
candidate passes: gemini-critic-unified-kit-wave-a-batch.md,
gemini-critic-unified-kit-wave4.md): RP-243 filed open;
candidate notes filed on RP-234, RP-235, RP-239,
RP-241, and RP-242 as recorded on their rows. No row
closes on candidate evidence. The act records the
register provenance check in its next form: the Wave
A batch's living register copy (Drive
1bnzMTdQcQ8FDcG5Sdu-0c5Zs80ouV7dq) renumbers the
colliding RP-128 to RP-132 rows to RP-242 to RP-246,
colliding with this register's RP-242 and anticipating
its RP-243 to RP-246; it was not adopted, and the
collision stands filed as DV-049. The register stands
at 486 items all-time: standing whole 473 unique IDs
(478 row entries: open 451, implemented-unverified 6,
closed-verified 18, closed-other 3), closed residue
lines 13, archive rows 13. Pruning (the V3 form): no
row closed in this act, no closed row was eligible on
the citation limb, and no row moves to the archive.

Maintenance 2026-12-22 (the UNIFIED-KIT wave 5 candidate
pass, gemini-critic-unified-kit-wave5.md): RP-244 filed
open (the candidate does not load a pack under this
side's standing loaded drive, 30 of 31 with the
pack-load leg failing; the data-representation family
UNEXERCISED on the tree); candidate notes filed on
RP-234, RP-235, RP-237, RP-239, RP-241, RP-242, and
RP-243 as recorded on their rows. The candidate's
in-tree manifest is its own at candidate grade (the
DV-045 note in the divergence register), its register
counts the Gemini-side copy's figures. No row closes
on candidate evidence. The register stands at 487
items all-time: standing whole 474 unique IDs (479 row
entries: open 452, implemented-unverified 6,
closed-verified 18, closed-other 3), closed residue
lines 13, archive rows 13. Pruning (the V3 form): no
row closed in this act, no closed row was eligible on
the citation limb, and no row moves to the archive.

Maintenance 2026-12-22 (the rendered-appearance act):
RP-245 filed open (no rendered-appearance leg stands
in the tracker's gate; the Steam rendered-appearance
bundle sent over as the reference instrument,
STEAM-RENDERED-APPEARANCE-BUNDLE-2026-12-22.zip in
both Drive folders, image assets excluded; the
bundle's in-page probes run unmodified against the
deployed checkpoint-023 face at the loaded state in
this act, painted-invisible, clipped, and overlaps
reading zero, its small-target class convicting 12
register row buttons at 160 by 17, recorded on the
row). The consolidation plan's CS-01 claims the row
in this act's amendment to that plan. No row closes
in this act. The register stands at 488 items
all-time: standing whole 475 unique IDs (480 row
entries: open 453, implemented-unverified 6,
closed-verified 18, closed-other 3), closed residue
lines 13, archive rows 13. Pruning (the V3 form): no
row closed in this act, no closed row was eligible on
the citation limb, and no row moves to the archive.

Maintenance 2026-12-22 (the RP-245 fifth-class
amendment): RP-245 amended on the owner's approval
(2026-12-22 22:29 EST). Its cure and closing leg now
name axe as the fifth rendered-appearance class:
axe-core run over the tracker's surface census at the
contract viewports in both themes, critical and
serious violations failing, with its red-proof test
(a planted violation the leg must catch) standing as
part of the leg. As the row stood at filing, axe
stood in it only as a class unrun against the tracker,
and CS-01 could have landed and the closing leg passed
with the axe leg never adopted or run; that is the
hole this amendment cures. The row's price is
unchanged at 1 and is rechecked at the consolidation
plan's pre-adoption challenge gate with the fifth
class in scope; the consolidation plan carries the
same amendment in its own record. No row is filed or
closed in this act. The register stands at 488 items
all-time: standing whole 475 unique IDs (480 row
entries: open 453, implemented-unverified 6,
closed-verified 18, closed-other 3), closed residue
lines 13, archive rows 13. Pruning (the V3 form): no
row closed in this act, no closed row was eligible on
the citation limb, and no row moves to the archive.

Maintenance 2026-12-22 (the checkpoint-024 promoted
pass, gemini-critic-15.md): RP-252 filed open (the
pack-load leg failing at promoted grade on this
side's re-run of the tree's own loaded gate, 30 of
31, L-01 pack_load_failed; the data-representation
family UNEXERCISED on the tree); a note stands on
RP-244 (its closed-verified reading in Gemini's
reconciled register and the S3 CP024 audit is
contradicted at promoted grade on this side's drive,
the leg failing as at wave 5; the row's state stands
as it stands in Gemini's copy, and the canonical
recurrence is carried by RP-252), and notes stand on
RP-234, RP-235, and RP-241 (the battery legs at their
new figures on the promoted tree: line cap 13
violations with the structure catalog at 3,110 and
gc4-11 at 1,117 standing among them; sds 24/30 with
26 errors). No row closes in this act. The register
stands at 489 items all-time: standing whole 476
unique IDs (481 row entries: open 454,
implemented-unverified 6, closed-verified 18,
closed-other 3), closed residue lines 13, archive
rows 13. Pruning (the V3 form): no row closed in this
act, no closed row was eligible on the citation
limb, and no row moves to the archive.

Maintenance 2026-12-22 (the checkpoint-025 promoted
pass, gemini-critic-16.md): RP-254 filed open (the
loaded gate's rapid-route-clicks leg RC-04 failing
on this side's re-run, 29 of 31); notes stand on
RP-252 (its pack-load leg L-01 failing again at
promoted grade on the checkpoint-025 tree,
pack_load_failed, the pill reading 'Embedded assets
active. No inventory pack.'; the row stands open
and the data-representation family stands
UNEXERCISED on this tree under the loaded-state
rule), and on RP-234, RP-235, and RP-241 (the
battery legs at their new figures on the promoted
tree: line cap 14 violations; sds 24 of 30 with 27
errors; anti-slop 22 findings). DV-045's closure in
the divergence register is recorded here as the
battery's cp016 manifest-version leg passing (7 of
8, the sole failure backend_db_security). No row
closes in this act. The register stands at 490
items all-time: standing whole 477 unique IDs (482
row entries: open 455, implemented-unverified 6,
closed-verified 18, closed-other 3), closed
residue lines 13, archive rows 13. Pruning (the V3
form): no row closed in this act, no closed row was
eligible on the citation limb, and no row moves to
the archive.

Maintenance 2026-12-23 (the Motor T model fidelity
census, motor-t-model-fidelity-census-2026-12-23.md):
RP-255 to RP-258 filed open in §9 from this side's
mesh and drawing census over the promoted
checkpoint-025 tree's Motor T pack (64 OBJ models
and 83 SVG views censused file by file): RP-255 the
vehicle archetype template (seven meshes, ten named
vehicles, one parametric form of three cuboids and
four wheel prisms, the MTVRs and the trailer
geometrically false against their named types),
RP-256 the tool models (48 files, one cuboid each,
twelve product classes), RP-257 the bay and yard
scene models (eight of nine at one or two cuboids),
and RP-258 the missing instrument itself (no
standing detection duty censuses rendered-model
fidelity; the census leg's cure filed with its first
convictions). No row closes in this act. The
register stands at 494 items all-time: standing
whole 481 unique IDs (486 row entries: open 459,
implemented-unverified 6, closed-verified 18,
closed-other 3), closed residue lines 13, archive
rows 13. Pruning (the V3 form): no row closed in
this act, no closed row was eligible on the citation
limb, and no row moves to the archive.

Maintenance 2026-12-22 (the checkpoint-026 promoted
pass, gemini-critic-17.md): notes stand on RP-252
(its pack-load leg L-01 failing again at promoted
grade on the checkpoint-026 tree, pack_load_failed,
the pill reading 'Embedded assets active. No
inventory pack.'; the row stands open and the
data-representation family stands UNEXERCISED on
this tree under the loaded-state rule), RP-254
(its rapid-route-clicks leg RC-04 failing again on
this side's re-run, 29 of 31, 12 clicks landed then
a 1500ms click timeout on the navigation rail; the
row stands open), and RP-234, RP-235, and RP-241
(the battery legs at their new figures on the
promoted tree: line cap 14 violations; sds 24 of 30
with 28 errors; anti-slop 22 findings). DV-045's
closure scope note discharge in the divergence
register is recorded here as the battery's cp016
manifest-version leg passing (7 of 8, the sole
failure backend_db_security) with the tree's
precompiled server dist at the release's own
version. Gemini's register copy stands reconciled
under DV-049 in the divergence register (500 rows
on its face against the canonical 490; RP-253 its
highest row; RP-252 and RP-254 absent from it); the
canonical register is not overwritten with the
copy. No row is filed or closes in this act. The
register stands at 490 items all-time: standing
whole 477 unique IDs (482 row entries: open 455,
implemented-unverified 6, closed-verified 18,
closed-other 3), closed residue lines 13, archive
rows 13. Pruning (the V3 form): no row closed in
this act, no closed row was eligible on the
citation limb, and no row moves to the archive.

Maintenance 2026-12-23 (the interleave restatement):
the checkpoint-026 promoted pass entry above was
written against the register's pre-census state and
restates its standing at 490; the Motor T model
fidelity census entry (RP-255 to RP-258 filed open)
stands above it in this register and is the later
filing. The register's standing counts are the
census entry's: 494 items all-time, standing whole
481 unique IDs (486 row entries: open 459,
implemented-unverified 6, closed-verified 18,
closed-other 3), closed residue lines 13, archive
rows 13. The pass entry's notes stand as recorded;
only its closing count is superseded by this
restatement.

Maintenance 2026-12-23 (the checkpoint-027 promoted
pass, gemini-critic-18.md): two rows close-verified.
RP-252 closes on its priced closing leg (L-01 PASS
on this side's re-run of the checkpoint-027 tree's
own loaded gate, 31 of 31 PASS, page and console
errors 0; the pack_load_failed form of checkpoints
024 to 026 does not stand on this tree), and RP-254
closes on its priced closing leg (RC-04 PASS on the
same re-run; the rail timeout of checkpoints 025
and 026 does not stand on this tree). The
data-representation family stands EXERCISED on this
tree (the loaded register read on this side's drive;
no new representation row filed from the sampled
surfaces; RP-255 to RP-258 stand open). Notes stand
on RP-234, RP-235, and RP-241 (the battery legs at
their new figures on the promoted tree: anti-slop
44 findings, line cap 16 violations, sds 24 of 30
with 29 errors; the battery stands at 1 of 7).
Gemini's register copy stands reconciled under
DV-049 in the divergence register (498 items on its
face against the canonical 494; RP-252 and RP-254
now standing as table rows in the copy, RP-253
absent as a table row from both registers); the
canonical register is not overwritten with the
copy. The register stands at 494 items all-time:
standing whole 481 unique IDs (486 row entries:
open 457, implemented-unverified 6, closed-verified
20, closed-other 3), closed residue lines 13,
archive rows 13; standing whole plus archived
equals the all-time total and the residue count
equals the archive count. Pruning (the V3 form):
RP-252 and RP-254 closed in this act and were
tested; each is cited in the text of open rows and
standing maintenance entries, so the citation limb
holds both and neither moves to the archive; no
other closed row was eligible, and no row moves to
the archive.

Maintenance 2026-12-23 (the checkpoint-028 promoted
pass, gemini-critic-19.md): no row closes in this
act. RP-252 and RP-254 stand closed-verified, held
on this tree's loaded gate (31 of 31 PASS on this
side's re-run, L-01 and RC-04 PASS; no regression).
The data-representation family stands EXERCISED on
this tree (the loaded population read on the gate's
drive over both packs; no new representation row
filed from the sampled surfaces; RP-255 to RP-258
stand open; the loaded storage line's wording
change, "Divergence warning" against
checkpoint-027's "Healthy", recorded as an
observation at finding 8 of the pass, not a row).
Notes stand on RP-234, RP-235, and RP-241 (the
battery legs at their new figures on the promoted
tree: anti-slop 44 findings, line cap 20 violations,
sds 23 of 30 with 33 errors; the battery stands at
1 of 7). Gemini's register copy stands reconciled
under DV-049 in the divergence register (498 items
on its face against the canonical 494, under its
new Drive ID 1G15zLJWf8JTiFZvChmd_6A3i5nsS3tA7; its
lint reconciliation disambiguated RP-128..RP-132 to
RP-128-C..RP-132-C on its own face, a form standing
in neither canonical register; RP-253 absent as a
table row from both registers); the canonical
register is not overwritten with the copy. The
register stands at 494 items all-time: standing
whole 481 unique IDs (486 row entries: open 457,
implemented-unverified 6, closed-verified 20,
closed-other 3), closed residue lines 13, archive
rows 13; standing whole plus archived equals the
all-time total and the residue count equals the
archive count. Pruning (the V3 form): the closed
set was tested; every closed row stands cited in
the text of open rows or standing maintenance
entries, so the citation limb holds the set and no
row moves to the archive. Fold-015 accounting: the
checkpoint-028 tree stands whole on origin main at
130a6c0 (tree 4844520a) in this act, published as
fold-015; the fold line's delta accounting stands
on DV-033's successor accounting in the divergence
register in the same act.

DV-050 (section 3 mirror, filed in the checkpoint-029
promoted pass, gemini-critic-20.md, finding 2): the
promoted tree's in-tree RELEASE-MANIFEST.json artifact
table carries checkpoint-028's exact values, matching
neither its own tarball's artifacts nor the folder
promotion manifest; state open; the row's home and
cure form stand on DV-050 in the divergence register.

Maintenance 2026-12-23 (the checkpoint-029 promoted
pass, gemini-critic-20.md): one row filed (DV-050,
its section 3 mirror above); no row closes in this
act. RP-252 and RP-254 stand closed-verified, held
on this tree's loaded gate (31 of 31 PASS on this
side's re-run, L-01 and RC-04 PASS; no regression).
The data-representation family stands EXERCISED on
this tree (the loaded population read on the gate's
drive over both packs; no new representation row
filed from the sampled surfaces; RP-255 to RP-258
stand open; the loaded storage line's clarified
standing form, "Divergence warning (reconcile)",
recorded at finding 8 of the pass, not a row). The
DV-013 provenance parity stands cured on the primary
eaf and generic-structures surfaces on this tree
(the eaf overlay at 10 of 10 basis and
dimensional_claim; the eaf and generic-structures
manifests carrying top-level basis), its residual
legacy legs and the recorded-run leg standing as
pass 20's finding 6 records. Notes stand on RP-234,
RP-235, and RP-241 (the battery legs at their new
figures on the promoted tree: anti-slop 40 findings,
line cap 20 violations, sds 23 of 30 with 33 errors;
the battery stands at 1 of 7). Gemini's register
copy stands reconciled under DV-049 in the
divergence register (498 items on its face against
the canonical 494, under its new Drive ID
1gAC8uPmCXPeF8hMYHYDZdtwhgtFQT02O; its
tick-20261223-0357-h20 entry performs the
reconciliation on the copy's face, the
RP-128-C..RP-132-C disambiguation standing in the
copy only; RP-253 absent as a table row from the
canonical register); the canonical register is not
overwritten with the copy. The register stands at
495 items all-time: standing whole 482 unique IDs
(487 row entries: open 458, implemented-unverified
6, closed-verified 20, closed-other 3), closed
residue lines 13, archive rows 13; standing whole
plus archived equals the all-time total and the
residue count equals the archive count. Pruning
(the V3 form): the closed set was tested; every
closed row stands cited in the text of open rows or
standing maintenance entries, so the citation limb
holds the set and no row moves to the archive.
Fold-016 accounting: the checkpoint-029 tree stands
whole on origin main at 8d128d6 (tree 6176587a) in
this act, published as fold-016; the fold line's
delta accounting stands on DV-033's successor
accounting in the divergence register in the same
act.

DV-051 (section 3 mirror, filed in the checkpoint-030
promoted pass, gemini-critic-21.md, finding 7): the
promoted tree's loaded gate fails L-01 on this
side's re-run (30 of 31), the storage line lengthened
past its wrap bound by the checkpoint's own
PacksPanel clarification; state open; the row's home
and cure form stand on DV-051 in the divergence
register.

RP-252 REOPENED 2026-12-23 (the checkpoint-030
promoted pass, gemini-critic-21.md, finding 7): the
row's priced closing leg (L-01 PASS on this side's
re-run of the tree's own loaded gate) fails on the
checkpoint-030 tree (30 of 31 PASS, rule
storage_line_wrapped, the line at 39.84px against
the 36px bound). The row stands open again on the
same cure and closing leg as filed; its
closed-verified interval (pass 18 to pass 21) stands
recorded in its table cell's history. RP-254 stands
closed-verified undisturbed (RC-04 PASS on the same
run).

Maintenance 2026-12-23 (the checkpoint-030 promoted
pass, gemini-critic-21.md): one row filed (DV-051,
its section 3 mirror above); one row reopened
(RP-252, above); no row closes in this act. The
data-representation family stands EXERCISED on this
tree (the loaded population read on the gate's drive
over both packs; its one conviction the L-01 storage
line's wrapped rendering, DV-051; RP-255 to RP-258
stand open). The DV-013 provenance parity stands
cured on the primary eaf, generic-structures, and
motor-t surfaces on this tree (the eaf overlay at
10 of 10 and the motor-t overlay at 11 of 11 basis
and dimensional_claim; the three pack manifests
carrying top-level basis), its residual legs (the
overlay files' own top-level keys, the eaf legacy
basis entries) and the recorded-run leg standing as
pass 21's finding 6 records. Notes stand on RP-234,
RP-235, and RP-241 (the battery legs at their
standing figures on the promoted tree: anti-slop 40
findings, line cap 20 violations, sds 23 of 30 with
33 errors; the battery stands at 1 of 7; the
scanner remediation's cures stand in its staged
candidate only). Gemini's register copy stands
repaired under DV-049 in the divergence register
(498 items on its face against the canonical 496,
under its new Drive ID
16d0LWWbPdz0Rv9W9NTR2D-cI2CGUmD-K; its CP030 entry
repairs on the copy's face the strict-lint
regression this side's pass 20 publication caused;
RP-253 absent as a table row from the canonical
register); the canonical register is not
overwritten with the copy. The register stands at
496 items all-time: standing whole 483 unique IDs
(488 row entries: open 459, implemented-unverified
6, closed-verified 19, closed-other 3), closed
residue lines 13, archive rows 13; standing whole
plus archived equals the all-time total and the
residue count equals the archive count. Pruning
(the V3 form): the closed set was tested; every
closed row stands cited in the text of open rows or
standing maintenance entries, so the citation limb
holds the set and no row moves to the archive.
Fold-017 accounting: the checkpoint-030 tree stands
whole on origin main at f52cbcf (tree 8414080e) in
this act, published as fold-017; the fold line's
delta accounting stands on DV-033's successor
accounting in the divergence register in the same
act.


DV-051 (section 3 mirror, closed in the checkpoint-031
promoted pass, gemini-critic-22.md, finding 7): the
promoted checkpoint-031 tree's loaded gate stands at
31 of 31 on this side's re-run, L-01 PASS; the row's
home and cure form stand on DV-051 in the divergence
register, which closes closed-verified in that act.

RP-252 RE-CLOSED 2026-12-23 (the checkpoint-031
promoted pass, gemini-critic-22.md, finding 7): the
row's priced closing leg (L-01 PASS on this side's
re-run of the tree's own loaded gate) stands met on
the promoted checkpoint-031 tree (31 of 31 PASS, the
storage line at 22.19px against the 36px bound). The
row stands closed-verified again; its open interval
(pass 21 to pass 22) stands recorded in its table
cell's history. The closure holds on the
checkpoint-032 tree in the twenty-third pass (L-01
PASS on the shortened line, "Storage: Diverged
(reconcile)" at 21.64px). RP-254 stands
closed-verified undisturbed (RC-04 PASS on the same
runs).

Maintenance 2026-12-23 (the checkpoint-031 promoted
pass, gemini-critic-22.md): no row filed; one row
re-closed (RP-252, above); DV-051's mirror note
stands above. The data-representation family stands
EXERCISED on this tree (the loaded population read
on the gate's drive over both packs and on this
side's hosted drive with a record opened; no
conviction recorded and no representation row
filed; RP-255 to RP-258 stand open). The DV-013
provenance parity stands in its pass 21 form on
this tree (the eaf overlay at 10 of 10 and the
motor-t overlay at 11 of 11 basis "proxy"; the
residual legs and the recorded-run leg standing as
pass 22's finding 6 records). Notes stand on
RP-234, RP-235, and RP-241 (the battery legs at
their cured figures on the promoted tree: cp016 8
of 8, anti-slop PASS at 9 findings, line cap 0
violations, sds 30 of 30 with 0 errors; the battery
stands at 5 of 7, its two remaining FAILs the
harness's own Playwright legs in their environment
form). Gemini's register copy stands repaired under
DV-049 in the divergence register (498 items on its
face against the canonical 496, under its new Drive
ID 10nsMsH08GaDFg8GYWOtNc142NHuPSh1O, graded in
pass 23's act); the canonical register is not
overwritten with the copy. The register stands at
496 items all-time: standing whole 483 unique IDs
(488 row entries: open 458, implemented-unverified
6, closed-verified 20, closed-other 3), closed
residue lines 13, archive rows 13; standing whole
plus archived equals the all-time total and the
residue count equals the archive count. Pruning
stands run in the pass 23 act of this run, recorded
there. Fold-018 accounting: the checkpoint-031 tree
stands whole on origin main at d9c1ac6 (tree
762f3f5e) in this act, published as fold-018; the
fold line's delta accounting stands on DV-033's
successor accounting in the divergence register in
the same act.

Maintenance 2026-12-23 (the checkpoint-032 promoted
pass, gemini-critic-23.md): no row filed and no row
closes in this act. The data-representation family
stands EXERCISED on this tree (the loaded
population read on the gate's drive over both
packs; no conviction recorded; RP-255 to RP-258
stand open). The battery stands at 5 of 7 with
every static figure at checkpoint-031's cured
values. Gemini's register copies stand read under
DV-049 in the divergence register (the new Docs
copy at 498 items under ID
10nsMsH08GaDFg8GYWOtNc142NHuPSh1O and the
RECONCILED-RC3 copy at 500 on its face, the
canonical register at 496; RP-253 absent as a table
row from both); the canonical register is not
overwritten with the copies. Pruning (the V3 form):
the closed set was tested; seven rows return
(DV-031, DV-042, DV-043, DV-044, RP-127, RP-233,
RP-254, consumed and uncited as named in the
archive's batch 2 entry) and move whole and
unedited to webapp-loop/gap-register-archive.md in
this act, one-line closed residues standing in
their places. The split stands recorded: DV-044
archives here while its divergence-register row is
held on the citation limb there, and DV-027
archives in the divergence register while standing
in this register only as DV-031's and others'
citations, not as an eligible table row; each
register's act stands on its own test. Every other
closed row is held: the citation limb holds DV-024
(CP-38), DV-026 (DV-037), DV-033 (SN-01), DV-034
(DV-045, open in this register), SF1 (CP-23), RP-53
(RP-09, RP-54, RP-61, MT-05), and RP-128 to RP-132
(each closed ID borne by its standing open
duplicate row); the consumption limb holds SF3,
SF4, and RP-230; RP-252, re-closed in pass 22's
act, stands unconsumed and is held whole. The
register stands at 496 items all-time: standing
whole 476 unique IDs (481 row entries: open 458,
implemented-unverified 6, closed-verified 13,
closed-other 3), closed residue lines 20, archive
rows 20; standing whole plus archived equals the
all-time total and the residue count equals the
archive count. Fold-019 accounting: the
checkpoint-032 tree stands whole on origin main at
0df8a7f (tree 73751d08) in this act, published as
fold-019; the fold line's delta accounting stands
on DV-033's successor accounting in the divergence
register in the same act.
Maintenance 2026-12-23 (the critic surface
examination, critic-surface-examination-2026-12-23.md,
commissioned on the owner's two captures from the
deployed checkpoint-032 face): RP-259 to RP-263
filed open in §9, all on G's line except RP-263,
which stands on B (this side's instrument set):
RP-259 the bookmarks strip's designed form defeated
by the kit base and the six-sheet stack, RP-260 the
strip as a horizontal scroll strip at phone widths
with its scrollbar suppressed, RP-261 the mobile nav
toggle labeled with the current route's name under a
menu glyph, RP-262 the slicer collapse control
suppressed at 641 to 1024 while the grid stands
permanently open, and RP-263 the missing
component-intent census leg itself. No row closes
and no row archives in this act; the pruning test is
not run, no closed row's standing changing. The
register stands at 501 items all-time: standing
whole 481 unique IDs (open 463,
implemented-unverified 6, closed-verified 13,
closed-other 3), closed residue lines 20, archive
rows 20; standing whole plus archived equals the
all-time total and the residue count equals the
archive count.

Maintenance 2026-12-23 (the checkpoint-033 promoted
pass, gemini-critic-24.md): one row reopened (RP-252,
finding 7, on its priced closing leg as recorded on
its row); notes stand in the divergence register on
DV-050 (its artifact legs holding cured, the folder
built-artifacts table restored), DV-045 (the version
regression and its re-land item), DV-031, DV-049,
DV-013, and DV-041 in the same act. Pruning (the V3
form): the closed set was tested; no row returns,
every remaining closed row held, the citation limb
holding DV-024 (CP-38), DV-026 (DV-037), DV-033
(SN-01), DV-034 (DV-045, open in this register), SF1
(CP-23), RP-53 (RP-09, RP-54, RP-61, MT-05), and
RP-128 to RP-132 (each closed ID borne by its
standing open duplicate row), and the consumption
limb holding SF3, SF4, and RP-230; RP-252 leaves the
closed set by its reopening in this act. The register
stands at 496 items all-time: standing whole 476
unique IDs (481 row entries: open 459,
implemented-unverified 6, closed-verified 12,
closed-other 3), closed residue lines 20, archive
rows 20; standing whole plus archived equals the
all-time total and the residue count equals the
archive count. Fold-020 accounting: the
checkpoint-033 tree stands whole on origin main at
e4d47c3 (tree ec51214e) in this act, published as
fold-020; the fold line's delta accounting stands on
DV-033's successor accounting in the divergence
register in the same act, with RP-252's cure and the
version advance named there as re-land items.

Maintenance 2026-12-23 (the checkpoint-034 promoted
pass, gemini-critic-25.md): no row opened, closed, or
filed; notes appended on RP-252 (finding 7: the row
stands open on the promoted line, its closing leg
failing for the second checkpoint running on this
side's re-run of the promoted checkpoint-034 tree's
own loaded gate, 31 of 32, the storage line reading
"Storage (metadata): Divergence warning (reconcile)"
at 38.38px against the 36px bound, PacksPanel.tsx
byte-identical to the checkpoint-033 tree; the
checkpoint-032 cure stands as a re-land item on the
row under the correction plan's claim protocol) and
on the DV-049 ground (finding 5: Gemini's reconciled
copy of this register at 505 rows and 505 unique,
its RP-128 to RP-132 duplicates re-IDd to RP-264 to
RP-268 on that copy and two re-land tracking rows
added, stands unadopted on the canonical face; the
canonical register stands at 496 all-time entries).
Pruning (the V3 form): the eligibility test ran over
the standing closed set; no row returns, every
remaining closed row held, the citation limb holding
DV-024 (CP-38), DV-026 (DV-037), DV-033 (SN-01),
DV-034 (DV-045, open in this register), SF1 (CP-23),
RP-53 (RP-09, RP-54, RP-61, MT-05), and RP-128 to
RP-132 (each closed ID borne by its standing open
duplicate row), and the consumption limb holding
SF3, SF4, and RP-230. Settled face: standing whole
476 unique IDs (481 row entries: open 459,
implemented-unverified 6, closed-verified 12,
closed-other 3), closed residue lines 20, archive
rows 20, all-time total 496; standing whole plus
archived equals the all-time total and the residue
count equals the archive count.

Fold-021 successor accounting (the checkpoint-034
promoted pass, gemini-critic-25.md): origin main
advanced from e4d47c3 to c4d7068 in this act, the
checkpoint-034 tree whole on main (tree
ddf8793d2585c5b21906da477c6d53992f50b87e, 1820 tracked
files, write-tree proof before the commit,
fast-forward push, no force, fresh-clone verification
of tip and tree after the push), the superseded main
preserved first in the full-refs bundle
usmc-tracker-pre-main-advance-cp034-2026-12-23.bundle
(SHA-256 b8e978197ac1dda6870d6e3449f856a6ab32a4c6
56f4dd4ccfa60e525ad3bb4b), and the new main published
as checkpoint fold-021
(EAF-RELEASE-20261223-1537-fold-021, Drive folder
1CKlIWb4nG7vu8ROJyfXkqo6PKL6LIdKd) with channel twin
REBASE-c4d7068 and the series index updated in
place, MD5-verified (index at 46 entries). Each
fold-line delta stands as carried in the new base
already, superseded by the checkpoint line's own
later form, or standing as a re-land item under the
correction plan's claim protocol (its register home
named on DV-033's successor accounting in the
divergence register in the same act; the two
standing re-land items, the DV-051 / RP-252
storage-line cure and the 3.25.0-cp032-rc1 version
advance, named there); none re-landed by hand and
none silently dropped.

Maintenance 2026-12-23 (the single-register act,
owner direction 2026-12-23 11:32 EST: "There are
two gap registers. Drop one of them, and report
exact which files are affected and repointed"):
Gemini's living gap-register copy is dropped as a
register. Its three standing copies in the
programme's Drive folders were trashed in this
act, verified trashed on read-back: the Docs &
Specs copy (GAP-REGISTER-2026-12-20.md,
1cVS5mvuk2IYYVfnfxLZPTUH4dNWmF9fz, 428,234 bytes,
the reconciled copy that displaced the canonical
Docs copy under a new ID), and the two Reports &
Audits copies (GAP-REGISTER-2026-12-20-RECONCILED-
RC3.md, 1pCnjdi9Mpp3JU1SA8OJaHTr-TW-1HiYA, 449,456
bytes; GAP-REGISTER-2026-12-20-RECONCILED-
2026-12-23.md, 13_fZRP3gNxp95jBaZrS-TjG3lJATNkVN,
444,989 bytes, the 505-row reconciled copy of
pass 25 finding 5). From this act on, this
register is the single gap register of the
programme. It stands at home
(webapp-loop/gap-register.md), on the records
branch (docs/GAP-REGISTER.md on branch
gap-register-2026-12-20), in Drive Docs & Specs
and Reports & Audits at its standing IDs
(1oKmcglWaDM88niX1zTQoQKVHM711s_KX and
1RpmhBuQZCJPqsAJVzTh51hGp7VmXCptn, updated in
place in this act and read back MD5-equal), and
in the Corpus folder (gap-register.md,
1bnzMTdQcQ8FDcG5Sdu-0c5Zs80ouV7dq, registered in
tools/drive_sync.py CORPUS_SET). No row is filed,
closed, or renumbered in this act; the register's
counts stand as restated in the checkpoint-034
maintenance entry above. The drop is recorded on
DV-049 in the divergence register in the same
act, where that row closes on this evidence.
Gemini-side snapshots of the dropped register
standing outside the two Drive folders (the
superseded and stub copies in the other side's
own folders) are not standing registers and are
untouched; they stand as history.

Maintenance 2026-12-23 (the one-copy act, owner
ruling 2026-12-23 11:43 EST: one copy in total,
across folders, branches, and homes): this
register now stands in exactly one copy, here, at
docs/GAP-REGISTER.md on branch
gap-register-2026-12-20. Every other surface that
carried it carries a pointer instead: the
webapp-loop home file is a pointer stub; the
Drive standing copies (Docs & Specs
1oKmcglWaDM88niX1zTQoQKVHM711s_KX, Reports &
Audits 1RpmhBuQZCJPqsAJVzTh51hGp7VmXCptn) are
pointer documents in place at their IDs; the
Corpus copy (gap-register.md,
1bnzMTdQcQ8FDcG5Sdu-0c5Zs80ouV7dq) is the pointer
stub carried by tools/drive_sync.py, whose
pointer leg verifies it stands and names this
home. Two surplus Reports & Audits copies
(1Et-gUClEEbEOQGcQurS5QRigpqVFmrqT and
1ERNVB8uOvswP72pLEU-_BiSQEb0rMqYJ, byte-identical
duplicates standing in that folder) were trashed
in the act, verified trashed on read-back. No row
is filed, closed, or renumbered in this act; the
register's counts stand as restated in the
single-register maintenance entry above.

Maintenance 2026-12-23 (the standing-face census
act, standing-face-census-2026-12-23.md, the
RP-263 programme act): RP-264 to RP-266 filed
open in §9, all on G's line: RP-264 the BI sub-tab
bar as a horizontal scroll strip at phone widths,
RP-265 pack standing invisible at tablet and
phone widths, RP-266 the Register's system
selector as a 71-entry horizontal scroll strip at
every width. Census instances of the small-target
class recorded on RP-245's row, no separate row.
Measurements recorded on RP-259 to RP-262 (the
surface examination's ground re-measured on the
checkpoint-034 build: RP-259 and RP-260 changed
in form, neither closing on its leg as written;
RP-261 and RP-262 standing as filed), and
RP-263's state recorded on its row (spec half
closed by the starter landing 66e5a75; programme
half executed in this act; the row open on the
battery-wiring limb alone). No row closes and no
row archives in this act. Count face, restated
on a mechanical parse of this copy (row-initial
IDs standing before the Standing counts section,
the closed residue rows counted as they stand in
the file): before this act the register stood at
503 row entries (standing 483: open 461,
closed-verified 13, implemented-unverified 6,
closed-other 3; closed residue rows 20), 478
unique standing IDs, archive rows 20, all-time
498. This act's three filings bring it to 506
row entries (standing 486: open 464,
closed-verified 13, implemented-unverified 6,
closed-other 3; residue rows 20), 481 unique
standing IDs, archive rows 20, all-time 501. The
register's earlier stated faces are not
reproduced by the parse and the parse governs:
the surface-examination entry's 501 all-time and
the checkpoint-033 and checkpoint-034 entries'
496 all-time both misstate against the file as it
stands, and the discrepancy is recorded here
rather than carried. The act's register work
stands in this single copy under the one-copy
act; no Drive content copy is updated, the Drive
surfaces carrying the pointer form.

Maintenance 2026-12-23 (the checkpoint-035 promoted
pass, gemini-critic-26.md): 1 row closes (RP-252,
closed-verified on finding 7: the row's closing leg
passes on this side's re-run of the promoted
checkpoint-035 tree's own loaded gate, L-01 PASS at
23.09px; the checkpoint-032 cure stands landed on
the promoted line); no row opened or filed; a note
stands on the DV-049 ground (finding 5: the
checkpoint tree's bundled copy of this register at
498 rows standing as a third count beside the
canonical 496 all-time face, unadopted; DV-049
stands closed since the single-register act of this
date and this register stands as the programme's
single gap register under the one-copy act).
Pruning (the V3 form): the eligibility test ran
over the standing closed set; no row returns, every
remaining closed row held, the citation limb
holding DV-024 (CP-38), DV-026 (DV-037), DV-033
(SN-01), DV-034 (DV-045, open in this register),
SF1 (CP-23), RP-53 (RP-09, RP-54, RP-61, MT-05),
and RP-128 to RP-132 (each closed ID borne by its
standing open duplicate row), and the consumption
limb holding SF3, SF4, RP-230, and RP-252 (closed
in this act; no later standing record yet stands
over its ground). Settled face: standing whole 476
unique IDs (481 row entries: open 458,
implemented-unverified 6, closed-verified 13,
closed-other 3), closed residue lines 20, archive
rows 20, all-time total 496; standing whole plus
archived equals the all-time total and the residue
count equals the archive count.

Fold-022 successor accounting (the checkpoint-035
promoted pass, gemini-critic-26.md): origin main
advanced from c4d7068 to 8388c69 in this act, the
checkpoint-035 tree whole on main (tree
32014d840b9f3bae24d7ff7c293dc53f76c461d5, 1823
tracked files, fast-forward pushes, no force,
fresh-clone verification of tip and tree after the
push; the landing's two-commit form recorded on
DV-033's successor accounting in the divergence
register in the same act), the superseded main
preserved first in the full-refs bundle
usmc-tracker-pre-main-advance-cp035-2026-12-23.bundle
(SHA-256 02a3bd6f39bc5fdc01c153c11f6d64ce2e375ff
2a7e076f6ea5f138d1affbdcd), and the new main
published as checkpoint fold-022
(EAF-RELEASE-20261223-1702-fold-022, Drive folder
1TWHiiHNXFMcDJkROCI2IUOTcdzR3IC4f) with channel
twin REBASE-8388c69 and the series index updated
in place, MD5-verified (index at 47 entries). Each
fold-line delta stands as carried in the new base
already, superseded by the checkpoint line's own
later form, or standing as a re-land item under
the correction plan's claim protocol (its register
home named on DV-033's successor accounting in the
divergence register in the same act; no re-land
item stands after this act, both standing items,
the DV-051 / RP-252 storage-line cure and the
version advance, standing carried in this base);
none re-landed by hand and none silently dropped.

Maintenance 2026-12-23 (the checkpoint-036 promoted
pass, gemini-critic-27.md): no row opens, closes, or
is filed; the fold-023 accounting entry stands below.
The register's standing face entering this act stands
as restated by the standing-face census act of this
date on its mechanical parse (standing whole 481
unique IDs, 486 row entries: open 464,
implemented-unverified 6, closed-verified 13,
closed-other 3; closed residue lines 20, archive rows
20, all-time total 501). Pruning (the V3 form): the
eligibility test ran over the standing closed set,
tested mechanically over the register's text; one row
returns: RP-252, closed-verified in pass 26, consumed
by this pass (gemini-critic-27.md grades its ground
over the promoted checkpoint-036 tree, L-01 PASS on
this side's re-run, the loaded gate at 32 of 32) and
cited by no open or implemented-unverified row.
RP-252 moves whole and unedited into the gap register
archive in this act, leaving its one-line closed
residue. Every remaining closed row is held, the
citation limb holding DV-024 (CP-38), DV-026
(DV-037), DV-027 (IC-05), DV-033 (SN-01), DV-034
(DV-045, open in this register), SF1 (CP-23 and the
standing cross-points), and RP-53 (RP-09, RP-54,
RP-61, MT-05), the duplicate limb holding RP-128 to
RP-132 (each closed ID borne by its standing open
duplicate row), and the consumption limb holding SF3,
SF4, and RP-230. Settled face: standing whole 480
unique IDs (485 row entries: open 464,
implemented-unverified 6, closed-verified 12,
closed-other 3), closed residue lines 21, archive
rows 21, all-time total 501; standing whole plus
archived equals the all-time total and the residue
count equals the archive count.

Fold-023 successor accounting (the checkpoint-036
promoted pass, gemini-critic-27.md): origin main
advanced from 8388c69 to 2d9d510 in this act, the
checkpoint-036 tree whole on main (tree
d7886dbfcd94a1e4d4908eb5e02cdc9844849236, 1833
tracked files, fast-forward push, no force,
fresh-clone verification of tip and tree after the
push), the superseded main preserved first in the
full-refs bundle
usmc-tracker-pre-main-advance-cp036-2026-12-23.bundle
(SHA-256 162ed15a7a84e3294300dc9fae40a292d68b099d7
b1c6e900708149d422bebdf), and the new main published
as checkpoint fold-023
(EAF-RELEASE-20261223-1752-fold-023, Drive folder
15GjQxdS1W4ftJWXkbqXBYTIm-6UnU22b) with channel twin
REBASE-2d9d510 and the series index updated in place,
MD5-verified (index at 48 entries). Each fold-line
delta stands as carried in the new base already,
superseded by the checkpoint line's own later form,
or standing as a re-land item under the correction
plan's claim protocol (its register home named on
DV-033's successor accounting in the divergence
register in the same act; no re-land item stands
after this act); none re-landed by hand and none
silently dropped.

Maintenance 2026-12-23 (the correction_loop
adoption act): the tracker seat adopts the
correction_loop skill (landed at the starter,
e761a0c; synced into the tracker repo at
skills/correction_loop/, usmc bb8feb9b) as this
register's correction flow, and declares the
recurrence trigger at the skill's default: the
second recurrence of a class converts its cure
from instance fixing to a class cure, a class
census with a root cause ending in a preventive
action with its own owner. The correction plan
(47 components, CP-01 to CP-47, with cross-cutting
class CC-1; closure on cross-side evidence under
its D6) is the programme's designed loop, and it
stands designed-not-run in the skill's term:
issued and unexecuted, no pass P-01 to P-12
fired, held by the owner's code-edit pause of
2026-12-20, which is its named holding cause and
not a defect of the plan; this register's rows
continue to age against it. Two standing
recurrence specimens read against the declared
trigger in this act. DV-050 (divergence register;
the promoted tree's release manifest carrying a
predecessor's artifact table and identity):
filed at pass 20 over checkpoint-029, standing
again at pass 21 over checkpoint-030, and
recurring in successor identity-leg forms at
passes 22 to 25, narrowed at passes 26 and 27
(the artifact tables cured, the identity legs
standing in part: status READY_FOR_AUDIT and
promoted false, base_candidate naming an
intermediate candidate, open_asks_carried against
this register's count). The second recurrence is
met, several times over. The class is
release-manifest identity at promotion, and its
cure stands converted to a class cure: the
pass-by-pass narrowing of DV-050's legs is
instance fixing past the trigger, and the class
census with its preventive action (the row's own
cure names the form: the manifest regenerated
from the candidate's own build at candidate
close, with a hash leg for the artifact table in
the candidate gate) stands owed, not begun; it
is build work under the code-edit pause. The
DV-051 / RP-252 pair (the loaded gate's L-01
storage-line leg on a promoted tree): RP-252
filed at pass 15, closed-verified at pass 18,
recurring in the storage-line form at pass 21
(DV-051 filed, RP-252 reopened), cured and
re-closed at pass 22 and held at pass 23, then
recurring a second time at pass 24, when the
checkpoint-033 line switch dropped the landed
cure (both rows reopened; the failure standing
again at pass 25), and re-landed and
closed-verified at pass 26 over checkpoint-035;
both rows stand consumed and archived at pass
27. The second recurrence is met, at pass 24.
The class is cure survival across checkpoint
promotions: a landed cure lost whole when a
successor checkpoint does not descend from the
tree that carried it. The rows' instance cure
stands landed and verified on the promoted line;
the class cure the trigger converts to, a class
census with the line-switch loss as its
root-cause form ending in a preventive action
(a promotion-time descent check that a landed
cure stands in the successor tree), stands owed,
not begun, as build work under the code-edit
pause. No row is filed, opened, closed, or
renumbered by this act; the register's settled
face stands unchanged (standing whole 480 unique
IDs, 485 row entries: open 464,
implemented-unverified 6, closed-verified 12,
closed-other 3; closed residue lines 21, archive
rows 21, all-time total 501).

Maintenance 2026-12-23 (the checkpoint-037 promoted
pass, gemini-critic-28.md): one row closes (DV-041,
finding 7 of the verdict: its closing evidence
stands met whole on the promoted checkpoint-037
tree, the server-compile and zero-byte legs standing
PASS in the checkpoint's gate report and on this
side's check.mjs re-run; the row closes
closed-verified). No row opens, closes otherwise, or
is filed; the fold-024 accounting entry stands
appended below. Pruning (the V3 form): the
eligibility test ran over the standing closed set;
DV-041 closed in this act and stands unconsumed,
the citation limb holds DV-024 (CP-38), DV-026
(DV-037), DV-027 (IC-05), DV-033 (SN-01), DV-034
(DV-045, open in this register), SF1 (CP-23 and the
standing cross-points), and RP-53 (RP-09, RP-54,
RP-61, MT-05), the duplicate limb holds RP-128 to
RP-132 (each closed ID borne by its standing open
duplicate row), and the consumption limb holds SF3,
SF4, and RP-230, so no row is eligible and no row
moves to the archive. Settled face: standing whole
480 unique IDs (485 row entries: open 463,
implemented-unverified 6, closed-verified 13,
closed-other 3), closed residue lines 21, archive
rows 21, all-time total 501; standing whole plus
archived equals the all-time total and the residue
count equals the archive count.

Fold-024 successor accounting (the checkpoint-037
promoted pass, gemini-critic-28.md): origin main
advanced from 2d9d510 to 48921bc in this act, the
checkpoint-037 tree whole on main (tree
4029552a04e8aa67096495e2f7c97a21ad1c56fc, 1843
tracked files, fast-forward push, no force,
fresh-clone verification of tip and tree after the
push), the superseded main preserved first in the
full-refs bundle
usmc-tracker-pre-main-advance-cp037-2026-12-23.bundle
(SHA-256 b864dd23125d8d331677e88c2aac294a14c70f
228e129c4de047274646ad1dfd), and the new main
published as checkpoint fold-024
(EAF-RELEASE-20261223-1923-fold-024, Drive folder
1DktWtVbREH-eA-x6oZ7rlXkU9tYf6tqt) with channel twin
REBASE-48921bc and the series index updated in
place, MD5-verified (index at 49 entries). Each
fold-line delta stands as carried in the new base
already, superseded by the checkpoint line's own
later form, or standing as a re-land item under the
correction plan's claim protocol (its register home
named on DV-033's successor accounting in the
divergence register in the same act; no re-land
item stands after this act); none re-landed by hand
and none silently dropped.

Maintenance 2026-12-23 (the master plan's Step 2
register accounting cure, 2026-12-23-gemini-handoff-
master-plan): the register's accounting recomputed
mechanically from its rows, two mirror-currency lags
cured, the RP-128 to RP-132 disambiguation executed,
and the exact-once reconciliation of the open mass
against the three source ledgers stated. No row is
filed or deleted by this act.

The recount. Row entries 506, standing whole 485,
closed residue lines 21, archive rows 21, all-time
506 unique IDs (485 plus 21). Whole-row states after
this act's moves: open 459, implemented-unverified 9,
closed-verified 14, closed-other 3. Before this act
the file carried 485 whole entries over 480 unique
IDs (open 463, implemented-unverified 6,
closed-verified 13, closed-other 3), the five-ID
deficit being the RP-128 to RP-132 collision cured
below; the all-time form 501 counted unique IDs under
that collision and understates the row population by
the same five.

Mirror currency. Three section 3 mirrors stood open
against their source rows: DV-036, DV-037, and DV-038
stand implemented-unverified in the divergence
register on the backend act's landing (origin main
405be15; the divergence register's landing act,
records commit 0f23399), and DV-045 stands
closed-verified there on the sixteenth pass. The four
mirrors move with their sources in this act, the
evidence named on each row; DV-045 leaves the claim
population on the move.

The disambiguation (registrar decision 1, taken).
Gemini's PRE-OH01-DISAMBIGUATION-LOG proposed
disambiguated IDs for the pass-11 filing set in two
forms, the suffix form (RP-128-P11) or renumbering to
RP-234 to RP-238, and left the choice open as its
decision 1 for the registrar; the fourteenth pass
made no register edit and the decision stood open.
Taken in this act in the suffix form: the five
pass-11 filing rows (closed-verified at the twelfth
pass) carry the -P11 suffix, RP-128-P11 to
RP-132-P11; the five alternatives-census rows keep
the bare IDs, under which they stand open and under
which the overhaul plan's claim lists name them (at
the overhaul's basis the bare IDs' open rows were the
census rows; the filing rows already stood closed).
Cross-pointers stand on all ten rows, and the filing
rows' internal cross-references read RP-128-P11. The
renumber form is declined: this register's schema
bars renumbering an item, and the numbers are taken
in fact (RP-234 to RP-238 stand filed for other rows).
No row is deleted and no number is reused; the
pruning duplicate limb that held these IDs is
discharged by this act.

The exact-once reconciliation. The claim population
after the moves above is 468 rows (open 459,
implemented-unverified 9). The three source ledgers
were authored against three different register states
(the overhaul at 443 open rows, claiming 433; the
consolidation at a population of 459, claiming 12;
the Motor T plan at a population of 461, claiming 16
gap rows and 1 divergence row); restated against the
counts above, every in-scope row is claimed exactly
once or stands left with its reason:

- Step 7 (the consolidation plan, CS-01 to CS-08)
  claims 11 standing rows: DV-036, DV-037, DV-038,
  DV-039, DV-040, RP-237, RP-238, RP-239, RP-240,
  RP-241, RP-245. Its twelfth claim, DV-041, closed-
  verified at the twenty-eighth pass and stands
  discharged outside the population.
- Step 8 (the Motor T full-detail plan) claims 15
  standing rows whole: MT-01 to MT-11, FL-02, FL-03,
  CP-37, and DV-014 (the plan's one divergence claim,
  read through section 3), and carries the Motor T
  legs of MA-03 and MA-07 by leg take-over; those two
  rows are claimed whole by OH-04 in the overhaul's
  restated ledger below, the split stated on both
  ledgers, so no row is claimed whole by two plans.
- Step 9 (the overhaul plan, restated) claims 415
  standing rows: its 433 basis claims, less DV-041
  and DV-042 closed since its basis (DV-042's entry
  archived in batch 2), less the 16 standing
  take-overs (the consolidation's DV-036 to DV-040;
  the Motor T plan's CP-37, DV-014, MT-01 to MT-06,
  MT-09, MT-10, MT-11), equals 415. 433 equals 415
  plus 16 plus 2.
- Left standing, 27 rows, each with its reason, for
  the master plan's Step 10 rounds: the overhaul
  ledger's expressly left standing programme-record
  and research-machinery rows (8: EAFG-010, EAFG-011,
  EAFG-012, EAFG-013, EAFG-014, EAFG-B11, EAFG-B14,
  RP-231), and 19 rows filed after every ledger's
  basis and claimed by no ledger (FL-01, FL-04,
  RP-234, RP-235, RP-236, RP-243, RP-244, RP-255 to
  RP-258, RP-259 to RP-266), of which the record
  already names RP-243 and RP-244 left standing in
  the consolidation ledger's own amended accounting,
  RP-255 to RP-258 expressly not claimed by the Motor
  T plan, RP-236 closing by grading on the
  consolidation plan's own statement, FL-01's cure
  riding a theme act on the same statement, and
  RP-263's battery-wiring limb riding the gate act.

441 claimed plus 27 left standing equals the
population of 468, exactly once each; the
reconciliation is stated as achieved. The divergence
register's in-scope mass reconciles on the same
form: 27 rows (24 open, 3 implemented-unverified),
of which the consolidation claims 5 standing
(DV-036 to DV-040; DV-041 discharged), the Motor T
plan claims DV-014, the overhaul restated claims 5
(DV-015, DV-028, DV-029, DV-030, DV-032), Step 6
claims DV-050 as its manifest-identity class row,
and 15 stand for Step 10's rounds (DV-001, DV-003 to
DV-009, DV-013, DV-017, DV-023, DV-044, DV-046,
DV-047, DV-048). Settled face after this act:
standing whole 485 unique IDs (485 row entries: open
459, implemented-unverified 9, closed-verified 14,
closed-other 3), closed residue lines 21, archive
rows 21, all-time total 506; standing whole plus
archived equals the all-time total and the residue
count equals the archive count.

Maintenance 2026-12-23 (the master plan's Step 2
directory cure, executed with the accounting cure
above): this branch's docs home stood at 272 direct
files and no subdirectories, thirteen times the
standing cap of 20. The home is grouped in this act:
the six living records (this register, the divergence
register, the two archives, the verdict index, the
plans index) stand at docs root, and the 266 dated
documents stand in per-class subdirectories, no
directory carrying more than 20 direct files:
verdicts (passes in two ranges, candidate gradings in
four families, critic forms, round verdicts, rebase
and home-defect verdicts), plans, designs, audits,
research, sources, spatial, governance, reload-drive,
the rounds in per-round homes, and the themes in two
ranges. Every document keeps its name and its one
copy; only its directory changes. Pointers moved in
the same movement: the path references inside this
branch's files (59), the home pointer stubs (251
references in 121 files at webapp-loop root, 8 more in
the four stubs standing outside it), and the
POINTER_SET paths in tools/drive_sync.py (67 of its
73 entries; the six living records' paths are
unchanged at root). Verification after the move:
every POINTER_SET path exists on this branch (73 of
73), every pointer stub names this branch and its
document's new path (73 of 73, the local leg of the
sync's verify_pointers), and no directory exceeds the
cap. Three names stand excepted from the in-branch
reference rewrite, on the record: docs/REPO-LAYOUT.md,
whose references in these files name the main tree's
governing document (which stands at that path on
main; this branch's copy moves to docs/governance/
unrewritten, no pointer naming it as this branch's
copy standing anywhere), and docs/MAKING-PLAN.md and
docs/CORRECTION-PLAN.md, whose plain references name
the making-plan and correction-plan branches' copies
expressly; those branches' copies do not move, and
this branch's copies stand at docs/plans/. The Drive
Corpus pointer documents carry the pre-move path text
until the next drive_sync run, which stands at the
master plan's named refresh stages (Step 11), not in
this act; the sync's verify leg reads the residue
then.

Maintenance 2026-12-23 (the checkpoint-038 promoted
pass, gemini-critic-29.md): 2 rows close
closed-verified (DV-013 in §3, finding 1: the named
sequential-roundtrip evidence act over the promoted
checkpoint-038 tree in a clean npm ci environment on
this side's harness, fflate 0.8.4 resolving and
importing, both populations closing; RP-236 in §9,
finding 3: the closing leg met on the promoted tree,
this side's lazy-fixture census reading no
sequential generated population in names, IDs, part
numbers, or NSNs and the loaded gate exercised over
both packs on the same tree at 32/32); 1 row filed
open (RP-269 in §9, finding 6: the canonical gate
fails after npm ci, the blocking scanner at 6/7 with
10 errors in node_modules, corroborated on this
side's cleanroom run, price 0.5). This act's
movements only: open falls by 3 and rises by 1,
closed-verified rises by 2; the counts block above
stands as the master plan's Step 2 accounting cure
left it, and this act records its movements here
rather than recounting the block. No row moves to
the archive in this act (neither closure is eligible
under the pruning test, each standing cited as the
divergence register's maintenance line records).

Maintenance 2026-12-23 (the records-branch
folder-density cure): the reorganized gate's first
records-target enforcement reading over this branch
(folder-density, cap 15, creep 10) read over_cap=6
and band=14 unregistered, errors=20, at the
pre-cure tip. This act cures the reading on this
branch in three movements. docs/audits (18) and
docs/plans (16) stand subdivided by subject family
on the Step 2 grouping principle: audits into
build/, motor-t/, specimens/, packages/, bundles/,
and proofs/; plans into programme/ and design/;
both directories stand at 0 direct files and every
new directory at 9 or fewer. The Step 2 directory
cure note above, which left this branch's
MAKING-PLAN.md and CORRECTION-PLAN.md copies
standing at docs/plans/, is superseded on that
point: those copies stand at docs/plans/programme/.
Six pointers moved in the same act (the
POINTER_SET values in tools/drive_sync.py and the
six home stubs); the Drive Corpus pointer documents
carry the pre-move path text until the next
drive_sync run at the master plan's named refresh
stages (Step 11), the standing residue form. The
inherited app tree beside the records (src/,
packs/, scripts/, tools/) stands removed on its
census: untouched since the branch point da4523b,
named by no pointer, its register citations proven
to name main's tree; it remains recoverable from
main's history and this branch's earlier commits.
Left standing, named: var/ and the root build
files. This branch's own directory contract now
stands at tools/gate/scanners/data/
directory-contract.json, its records band register
seeded at the 11 post-cure band counts. The leg's
post-cure reading: PASS, over_cap=0, band=11 all
registered as notices, errors=0. No row moves in
this act; no count in the blocks above changes.

Correction to the folder-density maintenance note
above (same date, later in the act): its pointer
count was understated. The pointer class was wider
than the sync's POINTER_SET: a full census of the
home stubs after the act found 16 further stubs
naming moved documents at their old paths. All 16
stand updated at both occurrences, so the act's
pointer surfaces are 28 in total: the 6
POINTER_SET values in tools/drive_sync.py and 22
home stubs. The sync's pointer leg verifies 73/73
as recorded; an extended check over every
webapp-loop stub naming a branch path resolves 138
of its 146 references, the 8 unresolved standing
all inside webapp-loop/drive-publication-inventory
.md, a dated publication record whose references
were true when written (five of the eight predate
this act entire). It stands unrewritten as
historical record, named here. The Drive Corpus
residue stands as the note above records.

Maintenance 2026-12-23 (the Step 7 challenge-gates
act of the adopted reconcile-and-frontend-rework
plan): the claim annexes of the three standing plans
at their challenge gates stand reconciled against
the landed facts. The consolidation plan's twelve
claims dispose as follows: DV-036, DV-037, and
DV-038 closed-verified in the divergence register in
this act (the backend act's cures, verified over the
promoted checkpoint-039 tree); DV-041 already
closed-verified (2026-12-23); DV-040 moved to
implemented-unverified in the divergence register on
the governing repair's landing evidence; DV-039
stands open, its ground absorbed by the rework
build's Steps 2 to 3, closing census at Step 3;
RP-237 closes closed-verified in this act (the
canonical scanner over the promoted checkpoint-039
tree: 0 content hits, 0 path hits); RP-239 moves to
implemented-unverified in this act (the blocking
scanner decomposed under the cap on the promoted
tree, the per-gate verdict form reproducing);
RP-240 and RP-241 stand open, their ground absorbed
by the rework build, closing censuses at its Step 3;
RP-245 stands open, its rendered-appearance leg
executed in resolved form by the gate
reorganization, its closing census carried by the
rework plan's Step 3; RP-238 stands open and
unexecuted, the consolidation plan's one standing
remainder with CS-08, folding into the rework plan's
Step 10 rounds as a named class. The Motor T
full-detail plan's claims (16 gap rows, 14 whole and
MA-03 and MA-07 by their Motor T legs, plus DV-014)
stand exactly once under that plan's challenge
verdict, issued in this act with adoption
recommended on four named amendments. The overhaul
plan's erratum, issued in this act, rescopes its
remainder: OH-01 discharged except its packaging
contract and DV-044 (claimed into OH-01 by the
erratum), OH-02 executing in the rework build, OH-09
superseded in whole on the Motor T plan's adoption,
the remainder standing at OH-03, OH-04, OH-05,
OH-06, OH-07, OH-08, and OH-10 at their restated
prices. Settled face after this act: standing whole
485 unique (open 457, implemented-unverified 10,
closed-verified 15, closed-other 3), closed residue
lines 21, all-time total 506; standing whole plus
residues equals the all-time total.

Maintenance 2026-12-23 (the Step 7 adoption act:
the owner's ruling of 2026-12-23 22:48 EST adopting
the three challenge-gate dispositions as
recommended): the dispositions recorded in the
maintenance entry above as conditional on adoption
stand effected. The consolidation plan is not
adopted as a standalone plan: CS-04, CS-05, CS-06,
and CS-07 stand executed elsewhere, CS-02 and CS-03
superseded in form and executed in substance by the
adopted rework build, and the plan's one standing
remainder — RP-238, open and unexecuted, with
CS-08's test-completion scope — stands claimed as a
named class, the test spine, by the rework plan's
Step 10 register rounds: the rounds take the class
up at their triage, and RP-238's closing leg (this
side's census over a promoted tree reading a unit
suite standing over src/core and server with its
run green in the tree's check chain) is read there,
not under any standalone consolidation adoption.
The Motor T full-detail plan stands adopted with
its challenge's four amendments folded into its
ledger in the same act (its plan record on this
branch): OH-09 is superseded in whole on that
adoption, its 11 claims standing re-claimed by the
Motor T plan as its ledger accounts, and OH-04's
Motor T legs (MA-03, MA-07) stand taken over by
that plan, the split standing on both ledgers; the
plan's execution stands armed in the workbench,
sequenced behind the frontend rework build. The
overhaul plan's remainder stands adopted as a scope
record at the erratum's restated prices (remainder
76.75: OH-03 8, OH-04 22, OH-05 5, OH-06 19.75,
OH-07 9, OH-08 7, OH-10 6; totals 113.75 all-in and
99.5 on the F-3 reading), the crossover build
expressly not adopted; its rows stay claimed under
the overhaul's annex as rescoped in the entry
above. No row's state moves in this act; the
settled face stands as the entry above left it:
standing whole 485 unique (open 457,
implemented-unverified 10, closed-verified 15,
closed-other 3), closed residue lines 21, all-time
total 506.


Maintenance 2026-12-23 (the checkpoint-040 Step 3
blind verification, the union's critic pass):
captures produced under the current rendered
contract over the promoted checkpoint-040 build
(evidence act on the checkpoint branch at ed0753c;
the dom-extras absence cured by production, the
leg then grading on substance), and a blind drive
in the two-state form over the checkpoint build
(the verification record standing in the
webapp-loop home). Closures on the drive's
evidence, verified by the coordinator's own probes
where a claim was contested: RP-264, RP-265, and
RP-266 close closed-verified (the strip and pill
classes cured by the rework's forms, measured in
operation); RP-269 closes closed-verified on the
union gate's install-invariance proof, this pass
being the critic pass its state note named. The
drive's A9 palette claim is not sustained (the
coordinator's probe reads the first result
pre-highlighted; the keyboard model stands). DV-040
stands implemented-unverified in the divergence
register: its closing census over checkpoint-040
is recorded on its row, discharged in part, its
naming limb failing on the governing documents'
checkpoint-037 titles and pre-rework homes. Twelve
rows filed by this act, RP-270 to RP-281: Identify's
inert search, the Sessions scope that never
populates, Plates without payloads and its count
mismatch, the face's pack standing without the
mounts composition, the model inspect route and
return law, the absence of any destructive act, the
phone-width page overflow, the unreachable no-pack
state, machinery and explainer prose on faces, the
structures population not standable through the
face, the opening population against the served
default, and the full record's segmentation.
Settled face after this act: standing whole 497
unique (open 466, implemented-unverified 9,
closed-verified 19, closed-other 3), closed
residue lines 21, all-time total 518; standing
whole plus residues equals the all-time total.

Maintenance 2026-12-23 (the register act taking
up the blind Motor T challenger verdict;
amendment F-3's filing under the adopted Motor T
full-detail plan): RP-282 filed open in §9, the
row for the challenger verdict's first pack-level
finding (the Motor T pack standing in no deployed
face), which the plan's challenge found standing
in no row (F-3) and whose filing the adoption
named as a condition of MTD-05's staffing. The
condition stands discharged by this filing,
recorded on MTD-05's workbench todo in the same
act. Claim: RP-282 stands claimed whole by the
Motor T full-detail plan at MTD-05, its closing
leg MTD-05's closing census over the deployed
face. The claim is an addition to the plan's
ledger as adopted, not a row inside its count:
the ledger as adopted reads MTD-05 claiming no
row, the plan's 16 gap rows standing at 14 whole
with MA-03 and MA-07 carried by leg, beside
DV-014 as its one divergence row; on this filing
the ledger restates to 17 gap rows (15 whole,
MA-03 and MA-07 by leg) and 1 divergence row,
and the master plan Step 2 exact-once
reconciliation restates with it — the Motor T
plan's whole claims in that accounting gain
RP-282, the claimed population rising by the one
new row and the left-standing count unchanged,
every in-scope row still claimed exactly once or
left with its reason. A filing note stands in
the plan's ledger in the same act, so the two
ledgers read alike. Settled face after this act:
standing whole 498 unique (open 467,
implemented-unverified 9, closed-verified 19,
closed-other 3), closed residue lines 21,
all-time total 519; standing whole plus residues
equals the all-time total.

Maintenance 2026-12-24 (the deployment-function
cure act): RP-283 filed open in §9, the row for
the deployed API function's unresolved server
imports, evidenced by two firings in both
builder forms (the checkpoint-040 closing act
and the successor act on todo
rework-step8-deployment-successor) and cured on
lane branch api-function-bundle-cure-2026-12-24
at d35270e in the deployed checkpoint-037 face's
proven form, the local invocation proof and the
clean-clone gate at the union's standing counts
recorded on the row. Claim: RP-283 stands
claimed by the cure act; its closing leg is the
successor checkpoint's deployment read-back,
and the row enters implemented-unverified on
the cure's landing. Settled face after this
act: standing whole 499 unique (open 468,
implemented-unverified 9, closed-verified 19,
closed-other 3), closed residue lines 21,
all-time total 520; standing whole plus
residues equals the all-time total.

Maintenance 2026-12-24 (the deployment-function
cure landing): RP-283 moved to
implemented-unverified on the cure's landing
on main at d35270e, a fast-forward over the
union landing df3297a, the delta's single
commit carrying its three files (the wrapper's
imports restated to the compiled server build,
vercel.json's buildCommand restored to the
two-step form, server/dist/api/index.js
regenerated), origin main verified at that tip
by ls-remote after the push. The row's closing
leg stands unchanged: the successor checkpoint
carrying this cure deploys, and its read-back
(/api/health ok with store_backend
postgres-pooled, /api/packs listing common,
motor-t inventory at 612) closes the row.
Settled face after this act: standing whole
499 unique (open 467, implemented-unverified
10, closed-verified 19, closed-other 3),
closed residue lines 21, all-time total 520;
standing whole plus residues equals the
all-time total.

Maintenance 2026-12-24 (the MTD-02 register
spine landing): MT-03 and MT-09 moved to
implemented-unverified on the landing of the
Motor T full-detail plan's step MTD-02 on
main at 1780e51, the lane delta (branch
mtd02-register-spine-2026-12-24 at c0bfdd9,
built off df3297a) rebased over the
deployment-function cure d35270e, the two
tips' ground disjoint, origin main verified
at that tip by ls-remote after the push. The
register of record stands at its full field
set (26 columns; cage on 47 of 80 rows,
hotspots on 44 of 80, placements on 64 of
80), the rebuilt snapshot's zip and content
hashes verifying against the restated lock,
the served composition reading 612 (528
motor-t and 84 mounted common), and the
snapshot rotation executed on
register-snapshots/motor-t-3521-3531 at
b24e9c6, the reg-2026.12.20 snapshot
preserved on the branch's prior commit. The
landing record stands at
webapp-loop/motor-t-mtd02-landing-2026-12-24.md
beside the lane's completion record. Both
rows' closing leg stands unchanged: MTD-08's
closure census, reading the completion and
landing records, closes them. Settled face
after this act: standing whole 499 unique
(open 465, implemented-unverified 12,
closed-verified 19, closed-other 3), closed
residue lines 21, all-time total 520;
standing whole plus residues equals the
all-time total.
Maintenance 2026-12-24 (the MTD-04 served
population landing): MT-02, MT-04, MT-10,
MT-11, FL-02, and FL-03 moved to
implemented-unverified on the landing of the
Motor T full-detail plan's step MTD-04 on
main at 631ab37, the lane delta (branch
motor-t-mtd04-2026-12-24 at 059a163, built
off df3297a) rebased over the deployment
function cure d35270e and the MTD-02
register spine 1780e51, origin main verified
at that tip by ls-remote after the push. The
one file both acts touch is the Motor T
generator: MTD-02's register version
(mt-reg-2026.12.24-mtd02) stands in the
landed generator's emission and in both pack
manifests, and a full regeneration in a
scratch tree emits it, while MTD-04's cure
stands at the generator whole. The census
re-read on the landed tree: composed
population 612 (528 motor-t and 84 mounted
common), placeholder segments 0, the 60
platform rows carrying their configuration
strings in the served configuration field
with part_number empty, NSN on 395 of 612
rows (verified lines 391 motor-t and 4
common), 120 absences carried in the absence
form, counts by kind unchanged; the register
of record's figures stand as MTD-02 landed
them (cage 47 of 80, hotspots 44 of 80,
placements 64 of 80), its files untouched by
this delta. The canonical gate over the
landed tree reads 57 of 61 runners and 73 of
77 checks, its failing set the standing four
(folder-density, rendered/dom-extras,
repo-portability-denylist,
blocking:autodiscovered_scanners), identical
to the baseline run over 1780e51. The landing
record stands at
webapp-loop/motor-t-mtd04-landing-2026-12-24.md
beside the lane's completion record. The six
rows' closing leg stands unchanged: MTD-08's
closure census, reading the completion and
landing records, closes them (MT-04's
surface read among its graded legs).
Settled face after this act: standing whole
499 unique (open 459, implemented-unverified
18, closed-verified 19, closed-other 3),
closed residue lines 21, all-time total 520;
standing whole plus residues equals the
all-time total.
Maintenance 2026-12-24 (the face-cure
landing): RP-270 through RP-281 moved to
implemented-unverified on the landing of the
checkpoint-040 Step 3 blind drive's cure act
on main at f146332, the lane delta (branch
deadends-cure-2026-12-24 at d8a15a9, three
commits built off df3297a) merged over the
deployment function cure d35270e, the MTD-02
register spine 1780e51, and the MTD-04 served
population cure 631ab37, origin main verified
at that tip by ls-remote after the push. The
merge took the lane's source deltas only as
authoritative: both builds were regenerated
from the landed tree (build.mjs offline-file
and hosted-web), so the shipped bundles carry
the face cures with MTD-04's label layer and
the current registry, and the dist-hosted
pack mirrors re-synced to the landed packs
(MTD-02's restated register lock and
manifests, MTD-04's generator family standing
in the mirror), all four pack mirrors
verified byte-identical to packs/ after the
build. The MTD-04 discipline census re-read
on the landed tree, over the source pair and
the dist-hosted mirrors alike: composed
population 612 (528 motor-t and 84 mounted
common), placeholder segments 0, the 60
platform rows carrying their configuration
strings in the served configuration field
with part_number empty, NSN on 395 of 612
rows (verified lines 391 motor-t and 4
common); the register of record's figures
stand as MTD-02 landed them (cage 47 of 80,
hotspots 44 of 80, placements 64 of 80). The
driven verification re-run against the
landed build, both faces served from the
landed tree: 27 of 27 checks pass (the header
pill reading motor-t at 612 composed on both
faces, the Identify fragment resolving with
its acts standing, a session opening on a
chosen scope, PLT-MT-F144 rendering its image
with markers standing, the armed Discard act
removing an operator-created task across a
reload, no horizontal overflow at 390 on Home
or Register, a fresh standalone profile
opening in the no-pack form, the hosted
unload standing across a reload,
generic-structures standing as a library, and
the Inspector carrying its four segments),
with a fresh dom-extras capture taken over
the landed build standing in the tree's
evidence (33 targets checked, sub-44 touch
targets 0, sub-24 targets 0, 17 desktop
warnings standing as notices). The canonical
gate over the landed tree reads preflight 68
of 68, runners 56 of 61, checks 72 of 77; its
failing set is the standing folder-density
pair (src/core/domain and src/core/ports at
17 against the cap of 15), the
autodiscovered inheritance of that pair, and
the release-manifest staleness trio
(candidate-manifest-identity,
release-manifest-freshness,
sds:release-freshness), the trio proven in
this act to fail identically on a pristine
631ab37 build in this environment (the
in-tree manifest describes the
checkpoint-037-era artifacts against any
fresh build's), a checkpoint-act artifact
that resolves at the successor checkpoint's
cut, not a delta finding; the
repo-portability-denylist leg reads findings
0 on this fresh-clone form and the
rendered/dom-extras leg passes on the fresh
capture. The landing record stands at
webapp-loop/face-cures-landing-2026-12-24.md
beside the Step 3 verification record. The
twelve rows' closing leg stands as the cure
record names it: the successor checkpoint's
two-state blind re-verification, driving both
the pack-loaded and no-pack states over the
deployed face. Settled face after this act:
standing whole 499 unique (open 447,
implemented-unverified 30, closed-verified
19, closed-other 3), closed residue lines
21, all-time total 520; standing whole plus
residues equals the all-time total.

Maintenance 2026-12-24 (the checkpoint-041
deployment act): RP-283 moved to
closed-verified on the deployment read-back
named on its row: checkpoint-041, carrying
the import cure at d35270e among its descent
claims, deployed from the published
checkpoint tree in the remote-builder form
(dpl_Fuggk1ZEnwbsR7B3SSvAipCU1cPh, Ready and
promoted to production in the same act),
/api/health answering ok on postgres-pooled
at version 3.30.0-cp041-rc1, /api/packs
listing common beside eaf,
generic-structures, motor-t, motor-t
inventory at 612 composed, and the static
root byte-identical to the checkpoint's
hosted artifact. Todo
rework-step8-deployment-successor stands
done on the same evidence, closing the
deployment successor act. Settled face after
this act: standing whole 499 unique (open
447, implemented-unverified 29,
closed-verified 20, closed-other 3), closed
residue lines 21, all-time total 520;
standing whole plus residues equals the
all-time total.

Maintenance 2026-12-24 (MTD-05's closing
census, part one, over the checkpoint-041
deployment): the cold-open legs of RP-282's
closing leg stand discharged on the
deployment's own responses, recorded on the
row and in the census record
(webapp-loop/motor-t-mtd05-closing-census-part1-2026-12-24.md):
the pack standing in the deployed face with
no import gate (default pack motor-t,
composed inventory 612, the records pack
served from the deployment's own store),
jobs 2 and 3 returning their rows cold at
the specimen values, and PLT-MT-F144's
payload standing at its same-origin path.
RP-282 stands open on part two alone, the
write-and-cold-reopen test in served form
on the first deployed face carrying
MTD-05's landing (main b65d21d); the
production write policy read on the
deployment's health response (demo_read_only
true) stands recorded on the row as part
two's named residue for a ruling. No row
changes state in this act. Settled face
after this act: standing whole 499 unique
(open 447, implemented-unverified 29,
closed-verified 20, closed-other 3), closed
residue lines 21, all-time total 520;
standing whole plus residues equals the
all-time total.

Maintenance 2026-12-24 (the MTD-05 gate
cure and MTD-06 vehicle-state landings):
CP-37 and DV-014 moved to
implemented-unverified on two landings on
main. The MTD-05 gate cure landed by
fast-forward at d1e58c5 (the lane delta on
branch mtd05-gate-cure-2026-12-24, one
commit over b65d21d): the served-state
client re-homed to src/shell, its only core
tie the type-only MmpTask import the DV-036
seam admits, and the MmpServedStanding alias
carrying the App served ref union; the two
convictions the MTD-05 landing carried
(oh01-import-boundary-gate and
typographic-separators) read PASS on the
gate over a clean clone of the landed tip
(preflight 68 of 68, runners 56 of 61,
checks 72 of 77, the failing set the
standing baseline entire), and the specimen
drive re-proves the served-state behavior
at 15 of 15. MTD-06's vehicle-state
derivation then landed at 6848cef: the lane
delta (branch mtd06-vehicle-state-2026-12-24
at 895898a, two commits over f146332)
rebased over the cure with no conflict, the
derivation's test script passing whole on
the landed tree and the census re-read (60
records; FMC 51, NMCM 5, NMCS 2, HOLD 2),
and the register-side carriage the lane
named executed in the same act:
MT-00001 and MT-00002's status and
other_qty_records columns restated on the
register's provenance spine to name their
joined served populations and state counts
(MT-00001 over 28 HMMWV vehicles, FMC 24,
NMCM 2, NMCS 1, HOLD 1; MT-00002 over 18
MTVR-family vehicles, FMC 14, NMCM 2, NMCS
1, HOLD 1), the snapshot rebuilt in the
standing form (7,699 bytes, sha256
f8757d37...), the locks restated and
verified against it (all four content
hashes), register_ver advanced to
mt-reg-2026.12.24-mtd06 in both pack
manifests and at the generator, and the
snapshot branch rotated in its standing
form (register-snapshots/motor-t-3521-3531
at 11b200c over b24e9c6, the MTD-02 snapshot
preserved on the prior commit). The landing
record stands at
webapp-loop/mtd05-mtd06-landings-2026-12-24.md
beside the lanes' records. The two rows'
closing leg stands unchanged: MTD-08's
closure census, reading the completion and
landing records, closes them. Settled face
after this act: standing whole 499 unique
(open 446, implemented-unverified 30,
closed-verified 20, closed-other 3), closed
residue lines 21, all-time total 520;
standing whole plus residues equals the
all-time total.

Maintenance 2026-12-24 (the checkpoint-041
two-state blind re-verification): RP-270 to
RP-281 moved to closed-verified on the
deployed face's evidence, each row's closure
passage naming its leg's readings; the drive
and its probes stand in
webapp-loop/checkpoint-041-two-state-blind-reverification-2026-12-24.md.
The two-state form ran whole: State A over
production (checkpoint-041,
dpl_Fuggk1ZEnwbsR7B3SSvAipCU1cPh), State B in
both its forms (the hosted unload standing
across a reload; the standalone fresh profile
opening unloaded, its import standing motor-t
at 612 composed). The lazy-fixture census
stands clean in both states. The dom-extras
capture over the deployed face reads identical
to the landed capture (33 targets, sub-44
touch 0, sub-24 0, 17 desktop warnings), and
the in-tree capture regenerated on the lane
branch reads the same figures. The ax skeleton
stands regenerated at the checkpoint's version
on lane branch
cp041-verification-evidence-2026-12-24 with
its captures, and the gate over a fresh clone
of that branch reads version-parity and
blocking:closure_and_ax_integrity PASS on the
new evidence. One observation stands unfiled,
for the register rounds: the hosted face's
Wave A state read (GET /api/state, key wave-a)
answers 404 until a state document exists, a
console-level absence read the client proceeds
on; no page error stands in either state and
no row's leg covers it. Settled face after
this act: standing whole 499 unique (open 446,
implemented-unverified 18, closed-verified 32,
closed-other 3), closed residue lines 21,
all-time total 520; standing whole plus
residues equals the all-time total. (The face
is restated from the MTD-05 and MTD-06
landings entry's 446, 30, 20, 3, this act
moving twelve rows from implemented-unverified
to closed-verified and no other row.)

Maintenance 2026-12-24 (MTD-05's closing
census part two; the token-gated writes
enablement): RP-282 moved to closed-verified
on the part-two evidence recorded on its
row: the owner's ruling enabled token-gated
writes on production, the write token set
on the project's production environment
(named by its existence and home alone),
checkpoint-043 cut from main c88e867,
published as release index seq 54, and
deployed (dpl_EjQZyUN8vKgA4Wox5kVRa2zFJdBi);
job 10 in served form passed twice over
production and the test cards were discarded
through the face's own act, the board's
resulting served state carrying the six
standing tasks. The census record stands at
webapp-loop/motor-t-mtd05-closing-census-part2-2026-12-24.md
and the checkpoint's closing act at
webapp-loop/checkpoint-043-closing-act-2026-12-24.md.
Settled face after this act: standing whole
499 unique (open 445, implemented-unverified
18, closed-verified 33, closed-other 3),
closed residue lines 21, all-time total 520;
standing whole plus residues equals the
all-time total.

Maintenance 2026-12-24 (the consolidation
remainder landing: RP-238 and CS-08's test
spine, a Step 10 round of the rework plan):
the unit test spine stands landed on dev at
6fbf2d3 — the spine commit over the union tip
e65775e, with a landing reconciliation
restating the bundle's module paths to the
folder-density homes (the domain labels, plan,
governance, and xlsx subfolders, and
ports/waveA) the grouping cure had moved the
covered modules to after the lane was cut;
on the landed tree npm run test:unit reads
115 pass, 0 fail in the parallel form and
typecheck stands clean, the full gate standing
as Union 1's over the union tree. RP-238
moves open to implemented-unverified on this
evidence, its closing leg restated on its row
as the checkpoint-044 promotion census read
with Union 1's gate account, the test share
restated on the row at 3,208 test-form lines
over 53,924 source lines (5.95 percent).
CS-08's test-completion scope stands executed
in the same act on the same terms, conditioned
on Union 1's gate account, its movement
carried on RP-238's row and claim, the
consolidation plan's claim annex standing as
filed (CS-01 and CS-08 claiming RP-238 between
them); no other row moves. Settled face after
this act: standing whole 499 unique (open 444,
implemented-unverified 19, closed-verified 33,
closed-other 3), closed residue lines 21,
all-time total 520; standing whole plus
residues equals the all-time total.

Maintenance 2026-12-24 (the OH-03 landing: the
served act layer, an overhaul remainder step):
OH-03 stands landed on dev at 4dded58, rebased
over the folder-density cure, the pack-layout
enforcement act, and the test spine, the
rebase's import restatements carried in the
landing commit; on the landed tree typecheck
stands clean, test-db-inline reads 8 of 8,
the record-governance suite reads all-pass,
test:workstate reads all-pass, and the offline
build and roundtrip close, the full gate
standing as Union 1's over the union tree.
On this evidence CB-SF6, CB-SF7, CB-SF8,
CB-SF9, CB-SF10, and CB-SF11 move open to
implemented-unverified, and with them their
cross-referenced rows CP-18, CP-10, CP-24,
CP-19, CP-21, CP-22, SF6, SF7, SF8, SF9, SF10,
SF11, IO-14, and IO-18; CP-11 and SF13 move on
the same evidence with their notes restated to
the derivation's basis (no per-location min/max
setting stands in pack data; levels derive
from standing quantities and shortfall weight;
the min/max limb stands open at IO-33).
CB-SF2, CP-17, and SF2 do not move: the clause
stands in its standing form as re-measured by
the act. One exception stands against the
act's proposal: DV-005, in the divergence
register, does not move — its face names a
published FOD trending derivation for the
IO-16 member among CB-SF6's closing evidence,
and the act built no trending derivation, so
the row does not stand as the proposal
describes; the divergence register is
untouched by this act and its face stands.
Settled face after this act: standing whole
499 unique (open 422, implemented-unverified
41, closed-verified 33, closed-other 3),
closed residue lines 21, all-time total 520;
standing whole plus residues equals the
all-time total.

Maintenance (2026-12-24, the Union 1 act:
the wave's single full gate, two-state critic,
and checkpoint-044; record
webapp-loop/union1-two-state-critic-2026-12-24.md
and the checkpoint-044 closing record):
RP-238 closes on this act's checkpoint-044
promotion census, executed over the promoted
tree (branch checkpoint-044-2026-12-24 at
5bcc156, promoted FINALIZED_IMMUTABLE as
UNIFIED-KIT-CP044-2026-12-24, release index
seq 55): the unit suite stands over src/core
and server/src in its landed form, wired as
npm run test:unit, its run over a clean clone
of the promoted tree reading 115 tests,
115 pass, 0 fail, read with Union 1's gate
account over the union tree; the test share
stands restated on the row (2,620 test-form
lines over 47,756 source lines, 5.5 percent,
its composition stated on the row). RP-238
moves implemented-unverified to
closed-verified. CS-08 carries no row of its
own in this register; its conditioned
movement rode RP-238's closing leg through
the consolidation plan's claim annex, and it
stands closed on the same census, recorded
on RP-238's row. RP-284 is filed open in
this act, on the critic's exercised legs:
performed acts stand nowhere on their
listing surfaces (a lifecycle act records
and validates on its register record, a
custody transfer performs under its
directing authority, and neither record
stands on its surface, immediately or on a
fresh mount); the OH-03 act-layer rows
standing implemented-unverified on the
OH-03 carriage (the CB-SF set and its
cross-referenced rows) do not move, their
performed-list and record-standing limbs
standing convicted by this evidence and
their closure waiting on RP-284's cure.
No other row moves in this act. Settled
face after this act: standing whole 500
unique (open 423, implemented-unverified
40, closed-verified 34, closed-other 3),
closed residue lines 21, all-time total
521; standing whole plus residues equals
the all-time total.

Maintenance 2026-12-24 (the Step 10 register round
carriage, DV-046 and RP-259 to RP-262; lane record
step10-round-dv046-rp259-262-2026-12-24.md in
webapp-loop): the round's delta stands landed on
dev at 66a952c (src/shell/App.tsx one line, the
RP-261 icon-only toggle; src/ui/views.css four
dead lines removed, the RP-259 residue),
typecheck clean and test:unit 115 pass / 0 fail
on the landed tree. RP-259 and RP-260 move open
to closed-verified on the discard precedent in
the RP-264 and RP-266 form, on the Union 1
critic's drive over the union tree
(union1-two-state-critic-2026-12-24.md), the
readings recorded on their rows. RP-261 moves
open to implemented-unverified, its cure landed
in this act, its closing leg restated on its
row as the critic's loaded-face reading at 390
and 834. RP-262 does not move: its closure was
proposed on the same precedent, but the Union 1
critic's record carries no reading of the
successor filtering form (the FilterBar's single
Toolbar row, no collapse control standing) on
which its closure would rest, so the row stands
open and the exception is recorded here. DV-046
closes on the divergence register in this same
act, on limb 2 of its closing evidence, recorded
on its row there. No other row moves in this
act. Settled face after this act: standing whole
500 unique (open 420, implemented-unverified 41,
closed-verified 36, closed-other 3), closed
residue lines 21, all-time total 521; standing
whole plus residues equals the all-time total.

Maintenance 2026-12-24 (the OH-04 carriage, the
media substrate; lane record
overhaul-oh04-media-substrate-2026-12-24.md in
webapp-loop): the act's delta stands landed on
dev at 1c6770a (the lane's two commits rebased
over the tranche and Step 10 landings that moved
dev under the act), typecheck clean, test:db 9/9
including the new oh04_media_reverse_keying
check, test:unit 115 pass / 0 fail,
test:workstate ALL PASS, and test:roundtrip
CLOSED on the landed tree. MA-01, MA-02, MA-06,
MA-17, MA-18, CP-26, RP-61, RP-62, RP-63, RP-64,
RP-65, RP-126, RP-128, RP-129, RP-130, RP-131,
RP-132, RP-133, RP-134, RP-135, RP-146, RP-147,
RP-148, RP-149, ZP-05, and ZP-06 move open to
implemented-unverified on the act's evidence,
the execution and the successor-form statements
recorded on their rows; MA-17's two residue
limbs (the item citation target, the
scene-binding surface) stand stated on its row
as standing residue. RP-136 moves open to
closed-other (superseded): no drawer stands on
the successor surface. MA-03 and MA-07 do not
move; both stand taken over by the Motor T
full-detail plan. No other row moves in this
act. Settled face after this act: standing whole
500 unique (open 393, implemented-unverified 67,
closed-verified 36, closed-other 4), closed
residue lines 21, all-time total 521; standing
whole plus residues equals the all-time total.
Maintenance 2026-12-24 (the Step 10 model-fidelity
round landing; lane record
step10-model-fidelity-round-2026-12-24.md in
webapp-loop): the round's delta stands landed on
dev at 82c399a (the lane's 3ebd384 rebased over
dev 1c6770a), typecheck clean, test:db 9/9,
test:unit 115 pass / 0 fail on the landed tree,
and the model-fidelity census over the landed
tree reads motor-t 16 models and 46 views and
common 74 models and 80 views, no shared view
skeleton in either pack. RP-255, RP-256, RP-257,
and RP-258 move open to implemented-unverified
on the act's evidence, the execution recorded on
their rows and each closing leg restated as this
side's mesh census over a promoted tree (the
union critic's account); RP-258's row carries
the instrument leg and the first run's counts.
No other row moves in this act. Settled face
after this act: standing whole 500 unique (open
389, implemented-unverified 71, closed-verified
36, closed-other 4), closed residue lines 21,
all-time total 521; standing whole plus residues
equals the all-time total.
Maintenance 2026-12-24 (the OH-06 spatial placement
landing; lane record
overhaul-oh06-spatial-placement-2026-12-24.md in
webapp-loop): the step's delta stands landed on
dev at f4b1ec5 (the lane's 8b07979 rebased over
dev 82c399a; the one rebase conflict,
packs/motor-t/pack-manifest.json, resolved to
dev's standing manifest with the act's mounts
field carried, generic-structures added beside
common), typecheck clean, test:unit 128 pass / 0
fail, test:db 9/9 (the harness's standing nine on
the landed tree, the Wave A round trip reading
placements 1 and savedViews 1), test:workstate
ALL PASS, test:roundtrip ROUND TRIP CLOSED on
the first attempt. MA-08, MA-09, and MA-10 move
open to implemented-unverified on the act's
evidence, the execution recorded on their rows.
CP-25 moves open to implemented-unverified on
its spatial leg, its plate-fidelity leg stated
on the row as OH-04's evidence. SH-01 moves open
to implemented-unverified on the destination leg
cured in this act; DG-1's cure form stands
executed in the current model's form (the model
of record carries the Models entry), recorded
against the account's pricing paragraph in
section 13. MA-04 and MA-11 do not move, their
grounds restated by the act: MA-04's named
surface is gone with the rework (its substance
stands in part through Place's selection model;
the emitter-to-map act in the old form is gone
with the surface it named), and MA-11's
destination leg stands for OH-05's targeting
surface, which does not stand, its model-level
binding leg cured inside MA-10's evidence. No
other row moves in this act. Settled face after
this act: standing whole 500 unique (open 384,
implemented-unverified 76, closed-verified 36,
closed-other 4), closed residue lines 21,
all-time total 521; standing whole plus residues
equals the all-time total.

Maintenance 2026-12-24 (the OH-08 carriage,
the checklist module and plan cures; lane
record
overhaul-oh08-checklist-module-and-plan-cures-2026-12-24.md
in webapp-loop): the act's delta stands landed
on dev at 767e8ac (the lane's commit d5e8e75
rebased over the OH-04, OH-06, and Step 10
model-fidelity landings that moved dev under
the act), typecheck clean, test:checklists
29/29, test:db 9/9, test:workstate ALL PASS,
test:unit 128 pass / 0 fail on the landed
tree. MA-12, RP-184, RP-185, RP-186, RP-187,
RP-188, RP-189, RP-190, RP-191, RP-192, RP-193,
RP-194, RP-195, RP-196, RP-197, RP-198, RP-199,
RP-200, RP-201, RP-202, RP-203, RP-204, RP-205,
RP-206, RP-207, RP-208, RP-20, and SN-12 move
open to implemented-unverified on the act's
evidence, the execution recorded on their
rows. CP-46 does not move: its ground is
restated here, as no Priority Matrix surface
stands in the tree and a width blemish cannot
be re-measured on a surface that does not
stand; SN-12's served priority record is the
successor surface, and CP-46's ground stands
for the rounds on that basis. No other row
moves in this act. Settled face after this
act: standing whole 500 unique (open 356,
implemented-unverified 104, closed-verified
36, closed-other 4), closed residue lines 21,
all-time total 521; standing whole plus
residues equals the all-time total.
Maintenance 2026-12-24 (the OH-07 carriage,
counting and field capture; lane record
overhaul-oh07-counting-capture-2026-12-24.md
in webapp-loop): the act's delta stands landed
on dev at 0edafee (the lane's commit b63a5d4
rebased over the OH-04, OH-06, OH-08,
model-fidelity, and MTD-03 landings that moved
dev under the act; the rebase's three conflicts
resolved by union of both sides' substance in
App.tsx, Plates.tsx, and test-db-inline.mjs),
typecheck clean, test:db ALL PASS including
the C9 block, test-record-governance ALL PASS,
test:unit 128 pass / 0 fail, test:workstate
ALL PASS, test:roundtrip ROUND TRIP CLOSED on
the landed tree. MA-13, MA-14, MA-15, MA-16,
CB-SF5, SF5, CP-12, CP-13, CP-14, IO-02, IO-03,
IO-05, IO-06, IO-07, IO-08, IO-09, IO-31,
IC-07, RP-69, RP-71, RP-72, RP-73, and RP-74
move open to implemented-unverified on the
act's evidence, the execution recorded on
their rows. CP-12 moves on its session legs;
its round-trip leg reads with DV-004. CP-14,
IO-03, and IO-31 move on the scan leg as code
capture; no camera leg stands, and their rows
carry that limit. RP-70 does not move: the
requisition options' fuller identity needs
data the records schema does not carry.
DV-004 does not move: the per-item session
round trip was not run in this act and stands
as the row's named next leg. No other row
moves in this act. Settled face after this
act: standing whole 500 unique (open 333,
implemented-unverified 127, closed-verified
36, closed-other 4), closed residue lines 21,
all-time total 521; standing whole plus
residues equals the all-time total.
Maintenance 2026-12-24 (the OH-05 carriage,
one targeting surface; lane record
overhaul-oh05-targeting-surface-2026-12-24.md
in webapp-loop): the act's delta stands landed
on dev at 5b83637 (the lane's commit 7fcd7e8
rebased over the Union 1 fix round, the
model-fidelity round, MTD-03 tranche 2, OH-06,
OH-08, OH-07, and the MTD-03 adjudication that
moved dev under the act; the rebase's two
conflicts resolved by union of both sides'
substance in App.tsx and WorkPackages.tsx),
typecheck clean, test:unit 141 pass / 0 fail
on the landed tree, test:workstate ALL PASS,
test:db ALL PASS (9/9), test:roundtrip
ROUND TRIP CLOSED on the landed tree. MA-05,
CP-05, IO-32, RP-42, RP-44, RP-66, RP-67,
SN-03, IC-04, SN-07, and SN-08 move open to
implemented-unverified on the act's evidence,
the execution recorded on their rows. RP-67
moves with its note restated to the act's
substitution: the no-build-wording leg cured,
the queue-as-named-destination leg standing
unbuilt, no such destination standing served.
No other row moves in this act. Settled face
after this act: standing whole 500 unique
(open 322, implemented-unverified 138,
closed-verified 36, closed-other 4), closed
residue lines 21, all-time total 521;
standing whole plus residues equals the
all-time total.
Maintenance 2026-12-24 (the RP-284 carriage,
performed acts stand on their listing
surfaces; lane record on workbench todo
step10-round-rp284): the cure's delta stands
landed on dev at 0fe8760 (the lane's commit
d13b083 on branch rp284-act-listing-cure,
cherry-picked onto the standing dev tip
94d42cb for the landing; the landed diff is
exactly the lane's two files,
src/core/waveA/waveAStateAdapter.ts and
src/main.tsx), typecheck clean,
test:workstate ALL PASS, test:db ALL PASS,
test:unit 141 pass / 0 fail on the landed
tree. RP-284 moves open to
implemented-unverified on the act's evidence,
the verified mechanism, the cure, and the
before/after drive readings recorded on its
row; its closing leg stands restated as the
union critic's re-drive of the two convicted
acts on the promoted tree. The OH-03
act-layer rows standing implemented-unverified
on the OH-03 carriage (the CB-SF set and its
cross-referenced rows) do not move in this
act: RP-284's cure evidence stands for their
performed-list and record-standing limbs, and
their closure rides the same union critic
account. No other row moves in this act.
Settled face after this act: standing whole
500 unique (open 321, implemented-unverified
139, closed-verified 36, closed-other 4),
closed residue lines 21, all-time total 521;
standing whole plus residues equals the
all-time total.

Maintenance 2026-12-24 (the OH-10 landing;
lane record
overhaul-oh10-outputs-downtime-2026-12-24.md
in webapp-loop): the step's delta stands
landed on dev at 174ac3f (the lane's c7b149b
rebased over the parallel landings, the
landing restatements at the OH-07 seam
recorded in the landing account: the
downtime port's back-fit calls restated to
the C9 act layer's forms, the CP-42 fixture
closed by a reviewer under the segregation
rule over its own fixture item, and the
shared fixture counts restated where the
union register grew), typecheck clean,
test:db 25 PASS / 0 FAIL, test-record-
governance ALL PASSED, test:workstate ALL
PASS, test:unit 141 pass / 0 fail, the
offline build succeeding, and
test:roundtrip ROUND TRIP CLOSED, all on
the union tree at the landing. CP-40,
CP-41, CP-42, CP-43, CP-44, IO-23, IO-24,
IO-25, IO-26, IO-28, RP-172 to RP-183,
RP-225, RP-226, RP-228, and EAFG-B08 move
open to implemented-unverified on the
act's evidence, the execution recorded on
their rows; CP-44's row carries the D-2
reproduced-forms limb standing for its own
act on the held originals. RP-227 and
IO-27 do not move: RP-227's prescribed form
already stands on the current tree as
re-measured (the meta items are separate
elements in a flex row, no character
separator anywhere in the sheet's CSS),
and IO-27's import error file already
stands (the rejected-rows.csv download in
the Smart Paste importer); both are stated
here as the act's maintenance entry, for
the rounds to read. RP-162, EAFG-B10,
IO-29, DV-017, and CC-1 do not move, as
the act record states their grounds. No
other row moves in this act. Settled face
after this act: standing whole 500 unique
(open 295, implemented-unverified 165,
closed-verified 36, closed-other 4),
closed residue lines 21, all-time total
521; standing whole plus residues equals
the all-time total.

Maintenance 2026-12-24 (the motor-t records
restatement carriage; characterization record
motort-zip-key-gap-2026-12-24.md and act record
motort-records-restate-48-2026-12-24.md in
webapp-loop): RP-285 is filed and moves in the
same act. The zip-key-gap characterization,
closing the MTD-03 tranche 4 landing's named
exception as not a zip defect (the §6.6 relation
holds whole; the 11 text-layer keys a named
non-defect), convicted 48 stale records-DB
registrations on the records side (class R-2):
the wave intake replaced the assets in place
and the DB's sha256, storage_key, and byte_size
were never restated. The restatement act cured
them and stands landed on dev at df77a01, the
landing act's verification on the landed tree
reading the reconciliation at exactly the 11
text-layer keys, zero stale rows, the records
zip internally consistent, test:db ALL PASS,
composed populations unchanged. The row is
filed at implemented-unverified on that
evidence, its closing leg the union critic's
reconciliation re-read over the promoted tree.
No other row moves in this act. Settled face
after this act: standing whole 501 unique
(open 295, implemented-unverified 166,
closed-verified 36, closed-other 4),
closed residue lines 21, all-time total
522; standing whole plus residues equals
the all-time total.

Maintenance 2026-12-24 (the MTD-07 carriage,
publications carried and the MT-06
parts-request packet; act record
motort-mtd07-publications-packet-2026-12-24.md
in webapp-loop): the act's delta stands
landed on dev at 23d1966, typecheck clean,
test:unit 179/179, manifest parity PASS
over 4 packs, test:db PASS on the landed
tree; eleven publications stand carried in
the pack's document corpus with
source_manuals populated from its empty
basis, and the parts-request packet stands
produced from the inspected register row.
MT-06 moves open to implemented-unverified
on the act's evidence, the execution
recorded on its row, its closing leg the
union critic's loaded-face drive of the
Register Inspector packet production. The
MTD-03 residue line for PLT-MT-APPB closes
on this carriage: its source, TM
9-2320-280-10 Appendix B, stood outside
the acquired set at MTD-03's decomposition
and now stands acquired and carried, its
COEI and BII lists carrying the plate's
items, no figure decomposition owed; the
closure is recorded on MT-01's row, which
does not move, its remaining ground
standing for MTD-08's closure census. The
two hand-receipt companions (TM
9-2320-387-10-HR and TM 9-2320-280-10-HR)
stand named as unobtained in the act
record after one genuine acquisition
attempt, their substance answered by the
carried set; no row is filed on them in
this act. No other row moves in this act.
Settled face after this act: standing
whole 501 unique (open 294,
implemented-unverified 167, closed-verified
36, closed-other 4), closed residue lines
21, all-time total 522; standing whole
plus residues equals the all-time total.

Maintenance 2026-12-24 (the MTD-08 carriage,
on the closure census; act record motor-t-
mtd08-closure-census-2026-12-24.md in
webapp-loop): the census re-measured the
built pack whole over dev at 23d1966, every
prior Motor T step standing landed, and
proposed the movements this act carries.
Rows are read at this act on the records
branch at a428408; their states stand as the
census read them at 2dc510e except MT-06,
already carried by the MTD-07 carriage,
which does not move again. MT-01, MT-05, and
MT-07 move open to implemented-unverified on
the census's evidence, the execution and
closing leg of each recorded on its row:
MT-01 on the plate carriage built whole (906
plates, the decomposition at 899 of 904
figures), its closing leg the re-run's job 1
drive; MT-05 on the plate table's NSN column
standing (source-grade reading), its closing
leg the union critic's loaded-face reading
of the plate table; MT-07 on the Motor T
Maintainer persona standing in the settled
set, its grading leg the plan's drive set.
MT-08's proposed movement is held in this
act: its condition, the tracker critic
instance standing landed on dev from
b26117b, does not stand at this act (dev
reads 23d1966 and the instance file stands
on no dev tree), so MT-08 does not move; its
movement rides the instance landing's own
carriage or the next carriage act once the
instance stands. The closing legs of the
standing implemented-unverified rows are
restated on their faces per the census:
MT-02 (the re-run's jobs 1 to 3), MT-03 (the
re-run's identity reads, jobs 2, 3, and 11),
MT-04 (the re-run's loaded-surface read of
the provenance class), and MT-09, MT-10,
MT-11, FL-02, FL-03, CP-37, and DV-014 (the
promoted-tree critic account, DV-014
standing with CP-37). MA-03 and MA-07 do not
move: their Motor T legs read satisfied on
the census, recorded on their faces, the
rows' states the owning carriage's with
their EAF legs outside this population. Two
standing items are recorded. First, MTD-08's
drive leg stands unexercised: the blind
challenger re-run (the fourteen jobs of the
standing challenger task set, driven blind
over the built face in the loaded state) was
not run by the census, a blind drive being a
browser act delegated as the challenger's
whole brief; its home is Union 2's promotion
critic over the checkpoint-045 face, and
MT-01, MT-02, MT-03, MT-04, MT-06, MT-07,
and MT-08 close only on it, with the
promotion critic; no row in this act is
carried past implemented-unverified, and the
plan's closure at promoted grade waits on
the re-run. Second, the MTD-06 carriage item
stands named for its own act, unexecuted:
the register-side restatement of the two
end-item rows' state columns (MT-00001 and
MT-00002: status and other_qty_records
restated to name the joined served
population and its state counts, on the
register's provenance spine, with the
register pack rebuilt and its lock and
manifest restated). Settled face after this
act: standing whole 501 unique (open 291,
implemented-unverified 170, closed-verified
36, closed-other 4), closed residue lines
21, all-time total 522; standing whole plus
residues equals the all-time total.
Maintenance 2026-12-24 (correction to the
MTD-08 carriage's standing-items record;
act record motor-t-mtd06-state-columns-
carriage-2026-12-24.md in webapp-loop): the
second standing item recorded in the
preceding entry, the MTD-06 carriage item,
is corrected in state. It does not stand
unexecuted. The register-side restatement
of the two end-item rows' state columns
(MT-00001 and MT-00002: status and
other_qty_records restated to name the
joined served population and its state
counts) stands executed whole at the
MTD-06 landing, commit 6848cef on dev, in
dev's ancestry at the census's own basis
tip; the census's section 5 text
mis-described the state its own section
1.1 reading measured (status 2 of 80, the
two populated rows being the two end
items). The verification account stands on
the act record: the join recomputed
independently from dev at 23d1966, the
readiness counts per joined vehicle from
packs/motor-t/vehicle_state.json matching
both rows' status strings exactly
(MT-00001: 28 vehicles, FMC 24, NMCM 2,
NMCS 1, HOLD 1, its archetypes ARCH-HMMWV-
CARGO 14, ARCH-HMMWV-ARM 8, ARCH-HMMWV-CMD
6; MT-00002: 18 vehicles, FMC 14, NMCM 2,
NMCS 1, HOLD 1, its archetypes ARCH-MTVR
16, ARCH-WRECKER 2), the unjoined sets
standing as the census states them
(ARCH-JLTV 8, ARCH-TRAILER 6); the rebuilt
register snapshot hash-true to the dev
register lock, the loose items.csv
byte-identical to the snapshot's, the
lock and pack manifest restated
(register_ver mt-reg-2026.12.24-mtd06),
and the snapshot branch register-
snapshots/motor-t-3521-3531 at 11b200c
carrying the identical rebuilt snapshot
with its two rows restated identically.
No row's state moves in this act and no
other standing item is touched. Settled
face unchanged: standing whole 501 unique
(open 291, implemented-unverified 170,
closed-verified 36, closed-other 4),
closed residue lines 21, all-time total
522; standing whole plus residues equals
the all-time total.
Maintenance 2026-12-24 (the MT-08 carriage,
carrying the movement the MTD-08 carriage
held): MT-08 moves open to implemented-
unverified. Its condition stands: the
tracker critic instance stands landed on
dev at b26117b, the landing verified
against the closure census's account (the
instance file at docs/qa/harsh-ui-critic/
instances/inventory-tracker.md, the only
file in the landed delta, its declared
surfaces, flows, personas, counted-cost
leg, defect taxonomy, cadence, and mode
defaults each standing as the census names
them), so the hold the MTD-08 carriage
recorded is discharged. The movement and
its closing leg stand on MT-08's row. No
other row moves in this act. Settled face
after this act: standing whole 501 unique
(open 290, implemented-unverified 171,
closed-verified 36, closed-other 4),
closed residue lines 21, all-time total
522; standing whole plus residues equals
the all-time total.

Maintenance 2026-12-24 (the common records
rekey carriage; act record common-records-
rekey-2026-12-24.md in webapp-loop): RP-286
is filed in this act. The rekey act's
characterization, in the zip-key-gap
reconciliation form, read the common pack's
records DB whole: all 96 asset
registrations (48 model_3d and 48 drawing,
the 48 tool families' obj and svg payloads)
stale in one class, every row's sha256,
storage_key, and byte_size naming the
pre-intake predecessor payload, zero of the
96 row keys standing in the asset zip and
96 of 96 current keys standing in it, the
join exactly 1:1 with no lawful non-carried
class in the pack: a restatement miss
against the pack-asset contract §8's
same-act duty, class R-2 in the
module-ownership census, the item the
common intake left standing in its section
10 for the records line. No standing row
carried the item, so it is filed here as
RP-286, in the form RP-285 carried for the
motor-t instance of the class. The rekey
act cured the rows whole and stands landed
on dev at f1a0e8c, each new value
re-derived from the standing loose file
and re-verified twice against the asset
zip's carried record, 96 of 96, the records
pack rebuilt in its standing §6.6 form
(new pack_id 2eadc2e91af45238, parent
6475793f64bdaeda, the founding migration's
records pack; db_sha256 the new pack_id;
db_bytes 159,744; counts unchanged: items
84, locations 11, plates 4, assets 96), and
the verification on the landed tree reading
the stale set at zero, R − Zm and Zm − R
both empty, the records zip internally
consistent, test:db ALL PASS, populations
unchanged. The row is filed at
implemented-unverified on that evidence,
its closing leg the union critic's
reconciliation re-read over the promoted
tree. Named on the row, not absorbed:
media_mappings' three dangling asset ids
stand for the records line's own reading.
No other row moves in this act. Settled
face after this act: standing whole 502
unique (open 290, implemented-unverified
172, closed-verified 36, closed-other 4),
closed residue lines 21, all-time total
523; standing whole plus residues equals
the all-time total.

Maintenance 2026-12-24 (the MTD-08
challenger carriage; drive report
challenger-rerun-2026-12-24.md in webapp-
loop): the blind challenger re-run stands
executed, the Motor T full-detail plan's one
outstanding leg, driven blind by Playwright
over the face served from dev at b26117b
(Motor T pack mounted, demo read-only; the
cloud browser channel refused the loopback
address, so the drive ran on this machine
against the same served face). Fourteen
jobs, counted in the set's form, against the
basis verdict of 0 of 14 completed (one
partial) over the checkpoint-025 face: the
closing account reads 5 completed, 3
partial, 6 stopped; the report's sections
read 6 completed (jobs 2, 3, 6, 7, 12, 13),
3 partial (jobs 5, 8, 14), 5 stopped (jobs
1, 4, 9, 10, 11), the closing account's
lists naming thirteen of the fourteen jobs,
and the discrepancy stands on the report's
face and is carried here unreconciled.
Movements on the drive's evidence: MT-08
moves implemented-unverified to closed-
verified, its closing leg being the counted
task drive standing as the critic instance's
first run, the leg's own terms, with the
run's verdict recorded on its face. MT-01,
MT-02, MT-03, MT-04, MT-06, and MT-07 do not
close: each carries the drive's evidence and
its restated closing leg on its face (job 1
stopped at the plate index wall; jobs 2 and
3 completed and job 11 stopped, for MT-02
and MT-03; MT-04's loaded-surface class read
unexercised by the drive, not failed and not
satisfied; job 11's packet mechanism
confirmed standing and its subject record
unreachable, for MT-06; the drive set's
adverse verdict over the persona's primary
loop, for MT-07). Five convicted defects are
filed in this act as RP-287 to RP-291, each
with the drive report as its evidence: the
Plates index wall (RP-287), the Media view
and source page render failure (RP-288), the
confirmed write that did not stand, with its
demo-face bound stated (RP-289), the tie rod
end records' placeholder identity (RP-290),
and the ball joint row's absence from
Register search (RP-291). MT-05, MT-09,
MT-10, MT-11, FL-02, FL-03, CP-37, and
DV-014 stand unmoved: their closing legs are
the promoted-tree critic account at Union
2's promotion, which this drive is not and
does not satisfy. Settled face after this
act: standing whole 507 unique (open 295,
implemented-unverified 171, closed-verified
37, closed-other 4), closed residue lines
21, all-time total 528; standing whole plus
residues equals the all-time total.

Maintenance 2026-12-24 (the RP-289/290/291
cure carriage; act record
rp289-290-291-cure-2026-12-24.md in
webapp-loop): the cure for the challenger
re-run's three convicted face defects
stands landed on dev at 4b919c7 and is
carried here. RP-289's mechanism is cured
at its home: the shared wave-a load/save
pair discarded the hosted adapter's refusal
result and confirmed on the save call's
resolution; the pair now throws on any
non-accepted save, the hosted adapter reads
the server's error body so a refusal
surfaces in terms, and the service act kind
and the Lifecycle form's meter field stand
built. RP-290 and RP-291 are cured through
the records line: the motor-t items table,
composed from the checkpoint-010 backfill
form and never restated after MTD-04 cured
the seed, stands restated from the standing
seed whole, the 14 Figure 144 rows inserted,
the 14 superseded rows (CL9-SPARE-31..44)
and their 10 shortfall rows removed, and
the records zip rebuilt in its section 6.6
form (new pack_id dc515630f7a2fd8c, parent
e2a685300c536d48; counts unchanged, items
528). Verification on the landed tree:
typecheck clean, test:unit 181/181,
test:db ALL PASS; the rebuilt zip reads
internally consistent, placeholder -ref
part numbers at zero, the three standing
tie rod records (CL9-SPARE-06, -18, -30) in
the nsn_not_carried absence class,
CL9-SPARE-42 standing in no row, and the
Figure 144 kit row (CL9-F144-11) reading
whole. Movements on this act's evidence:
RP-289, RP-290, and RP-291 each move open
to implemented-unverified, their faces
carrying the cure account and the restated
closing legs (job 10's re-drive on both
faces for RP-289; job 4's re-drive for
RP-290; jobs 1 and 11's re-drive, the
Register limb, for RP-291). Settled face
after this act: standing whole 507 unique
(open 292, implemented-unverified 174,
closed-verified 37, closed-other 4), closed
residue lines 21, all-time total 528;
standing whole plus residues equals the
all-time total.

Maintenance 2026-12-24 (the RP-287
plates-wall cure carriage; act record
rp287-plates-wall-cure-2026-12-24.md in
webapp-loop): the cure for the Plates index
wall stands landed on dev at f57184f and is
carried here. The mechanism is convicted on
the loaded face and in source: the index
enumerates the whole population, and the
wall was the advance surface, a bare nav
element selector in a display:none rule in
src/ui/views.css hiding the kit's
PaginationBar, whose class names no
stylesheet defines, on every DataTable; the
index also carried no search or filter.
Cure: the bare selector removed, the bar
restated to the kit class the standing
layout.css rule serves, and the index gains
the standing FilterBar form over the
population. Verification on the landed
tree: typecheck clean, test:unit 181/181,
the css-aggregate scanner's output
byte-identical to the landed base's
readings; the act's loaded-face drive reads
the bar visible at Page 1 of 37, Next
advancing, search returning the late -280
plate PLT-MT-F498 and the ball-joint figure
PLT-MT-387-F114, and a Next walk reaching
the last page under the anchored-callout
filter. Movement on this act's evidence:
RP-287 moves open to
implemented-unverified, its face carrying
the cure account and the restated closing
leg (the union critic's loaded-face
re-drive of the Plates index over the
promoted tree). Settled face after this
act: standing whole 507 unique (open 291,
implemented-unverified 175, closed-verified
37, closed-other 4), closed residue lines
21, all-time total 528; standing whole plus
residues equals the all-time total.

Maintenance 2026-12-24 (the RP-288
media-crash cure carriage): the cure for
the Media view and plate source-page crash
stands landed on dev at 0331d80 (transport
45faef1 on branch
rp288-media-crash-2026-12-24, rebased onto
the dev tip it met) and is carried here.
The port seam serves a title for every
media asset record, curing the sparse page
form whose missing title the two views
read. Verification on the landed tree:
typecheck clean, test:unit 187/187.
Movement on this act's evidence: RP-288
moves open to implemented-unverified, its
face carrying the cure account and the
restated closing leg (the union critic's
re-drive of the Media view and a plate
source page over the promoted tree).
Settled face after this act: standing
whole 507 unique (open 290,
implemented-unverified 176, closed-verified
37, closed-other 4), closed residue lines
21, all-time total 528; standing whole plus
residues equals the all-time total.

Maintenance 2026-12-24 (the Union 2 critic
carriage; lane record on workbench todo
union2-critic-carriage): the Union 2
two-state critic's closing-leg evidence over
the checkpoint-045 candidate at 7f24aaf
(Challenge mode; closing account on
workbench todo union2-critic, drive evidence
in the critic's drive home) is carried here.
The critic's verdicts stand as graded: State
A FAIL on four convictions, State B PASS in
both forms; the movements below are the
named legs' dispositions on that account, no
wider. RP-261 moves implemented-unverified
to closed-verified (the leg passes whole at
390 and 834). RP-285 and RP-286 move
implemented-unverified to closed-verified on
the reconciliation re-read (both packs
satisfied over the candidate tree). RP-255,
RP-257, and RP-258 move
implemented-unverified to closed-verified on
the model-fidelity census over the promoted
tree, and RP-256 moves to closed-verified
with the TW50 template-pair exception named
on its face (46 of 48 satisfied; the pairs
stand as the known Wave 3A finding, reported
to the wave's owner at intake). RP-284
stands implemented-unverified, restated: its
performed-list and custody limbs close on
this tree and its History limb stands
convicted, its closing leg restated as that
limb's cure plus a re-drive; the OH-03
act-layer rows riding its account (CB-SF6 to
CB-SF11, CP-10, CP-18, CP-19, CP-21, CP-22,
CP-24, SF6 to SF11, IO-14, IO-18) move on
their performed-list limbs only, recorded on
their rows, their states unchanged. RP-262
stands open, restated: the convicted band
reads cured at 660, 834, and 1440, and the
phone-width finding stands as its restated
leg. MT-01, MT-02, and MT-03 stand
implemented-unverified, restated with the
search-reachability conviction (the priced
lookup fails at the Register search step for
the system-less CL9 population; the rows'
identifiers stand verified in the served
population). MT-05 and MT-10 stand as read,
their evidence credited on their faces,
states unchanged. MT-06 stands
implemented-unverified, restated: no packet
stood produced in the drive on the same
threshold, and its face reading does not
stand on this tree (the readiness states
stand served at the API only). MT-09 stands
implemented-unverified, restated with the
F144 plate-detail conviction. FL-02's leg
stands unexercised with its ground recorded
on its row (the Unlocated Triage Inbox
stands empty on this population). Four rows
are filed from the critic's findings:
RP-292 (the Register search cannot reach the
system-less CL9 figure-population rows;
Identify's exact-part-number miss the same
class), RP-293 (the Media face TypeError on
a clean drive; its face names the RP-288
cure landed on dev and this candidate
predating it), RP-294 (the F144 plate detail:
no drawing, substituted title), and RP-295
(the FilterBar at 390). The critic's F-A4
finding files no row: the History limb
stands as RP-284's restated leg on its own
face. The F-A7 residue files no row: it
stands as DV-040's remaining limb on its
face in the divergence register, carried in
this same act. The F-A6 pairs file nothing:
they stand on RP-256's face. CP-37, DV-014,
FL-03, MT-04, MT-07, and MT-11 do not move:
the critic's account does not name them (its
two-populations-distinct reading, register
_ver mt-reg-2026.12.24-mtd06 beside
inventory 612, stands in the account and is
recorded here; CP-37's and DV-014's legs
stand as their faces state them). DV-017
and DV-040 are carried in the divergence
register in this same act. Settled face
after this act: standing whole 511 unique
(open 294, implemented-unverified 169,
closed-verified 44, closed-other 4), closed
residue lines 21, all-time total 532;
standing whole plus residues equals the
all-time total.
Maintenance 2026-12-25 (the challenger
re-drive carriage; report
challenger-redrive-2026-12-24.md in
webapp-loop): the five jobs the first
challenger run stopped at (1, 4, 9, 10,
11) stand driven again blind over the
cured face, dev's cured tip at 4c53ed1,
not a promoted candidate, both faces
driven (the demo face read-only, the
writable face for job 10's persistence
limb), and the drive's account is carried
here. This act lands after the Union 2
critic carriage on the same branch: its
new rows take the numbers after that
act's RP-292 to RP-295, and the MT-01,
MT-02, MT-03, and MT-06 faces carry both
accounts in landing order, the critic's
candidate-tree account first and this
drive's cured-face account after it. Job
1 completed inside its mark; job 10
completed on all three accounts; job 9
partial (the publication held, the
procedure not carried); jobs 4 and 11
stopped at the one class, the register
records carrying no CAGE. Movements on
this act's evidence: RP-287, RP-288,
RP-289, and RP-291 each move
implemented-unverified to closed-verified
(job 1 for RP-287; job 9's Media limb for
RP-288; job 10 on both limbs for RP-289;
jobs 1 and 11's population limb for
RP-291, job 11's stop standing on RP-296,
not on the row), each closure carrying
the drive's basis on its face. RP-290
does not move: its restated face stands
verified in its own terms on job 4's
drive (exactly three records, no
placeholder standing, the phantom gone),
and its closing leg is restated onto the
CAGE carriage act's evidence. MT-01 moves
implemented-unverified to closed-verified,
its restated closing leg satisfied whole
by the drive (job 1's lookup read at 4
acts against the book's 6, the three
identifiers held for both ball joint
lines; the leg's search limb evidenced by
job 11's Register search returning the
figure-population rows on the same face),
the drive's basis stated on its face.
MT-02, MT-03, MT-06, and MT-07 do not
move: their faces are restated with the
drive's evidence (MT-02's leg satisfied
in part, jobs 2 and 3 not driven again;
MT-03's and MT-06's legs unsatisfied at
the packet's CAGE refusal and restated
onto the CAGE carriage act, MT-06's
readiness limb standing as the critic
carriage restated it; MT-07's grading leg
satisfied in part, five of the set's jobs
driven again). New rows filed from the
drive's findings: RP-296 (the CAGE class:
register records carry no CAGE, the
packet refuses on it, jobs 4 and 11 stop
on it; its cure act the cage-carriage
line), RP-297 (the header Search act
collapses the app to an empty body,
recovering only on reload; the filing
MT-01's face carried as standing), and
RP-298 (the front ball joint replacement
procedure stands nowhere the routes
reach; an open characterization row, its
determination owed by the
job9-procedure-reach line). The drive's
remaining face finding (the cold state
load settling after the shell paints, a
record's performed list reading empty
until it does, on job 10's read-back)
stands recorded in the report and unfiled
in this act. Settled face after this act:
standing whole 514 unique (open 297,
implemented-unverified 164,
closed-verified 49, closed-other 4),
closed residue lines 21, all-time total
535; standing whole plus residues equals
the all-time total.
Maintenance 2026-12-25 (the CAGE
carriage landing; act record
cage-carriage-2026-12-25.md in
webapp-loop): the cage-carriage delta
(transport 64db972 on branch
cage-carriage-2026-12-25, off dev
2ac6875) stands landed on dev at
3e926b2, rebased over the two landings
that reached dev while it stood in
transport (the F-A5 FilterBar cure at
9ff0b39, touching Register.tsx, which
auto-merged, and the CommandPalette
cure at 7cde311, touching no file the
delta touches). Verification on the
landed tree: the packet proof through
the app's own stack produces
CL9-F144-11's packet printing CAGE:
98349 and Source figure: PLT-MT-F144,
callout 8, and CL9-SPARE-06's packet
refusing on its absent identity, its
containment reading location only; both
records zips' hash chains read back
(each manifest's pack_id equals the
sha256 of its DB bytes and its
db_sha256; lineage heads and parents
agreeing); typecheck clean; test:unit
187/187; test:db ALL PASS;
test:workstate ALL PASS;
pack-completeness PASS (4 packs, 0
errors). Movements: RP-296 moves open
to implemented-unverified on the cure,
its closing leg restated as jobs 4 and
11 driven again over the landed tree.
RP-290 does not move: the
no-CAGE-column limb its restated face
named stands cured by this landing,
and its closing leg stands as its face
states it. MT-03 and MT-06 do not move:
their faces are restated with the
carriage's evidence (MT-03's register
records now carrying CAGE from their
source basis, the packet reading the
identity from the record; MT-06's
packet-refusal ground for the Figure
144 kit removed), their closing legs
restated onto job 11 over the landed
tree, MT-06's readiness limb standing
as restated. RP-298 does not move: its
determination stands recorded on its
face (carried-but-unreachable; the
closing act the documents-surface
build, in flight), its cure form and
closing leg restated on that
determination. New row filed from the
act's named residue: RP-299 (the first
ten CL9-SPARE rows' non-identity
plate-composition bindings, three
contradicting their own seed locators;
the records line's class, open).
Settled face after this act: standing
whole 515 unique (open 297,
implemented-unverified 165,
closed-verified 49, closed-other 4),
closed residue lines 21, all-time total
536; standing whole plus residues
equals the all-time total.
Maintenance 2026-12-25 (the F-A5
FilterBar landing carriage; the cure's
transport at 9ff0b39 on branch
fa5-filterbar-390-2026-12-25,
fast-forwarded to dev over 2ac6875 and
verified by ls-remote): the FilterBar
phone-width cure stands landed on dev,
and its two rows are carried here.
RP-262 moves open to
implemented-unverified: the collapse
control now stands with the bar
wherever it stands open beyond one
row, in the same form at every width;
its closing leg stands restated as the
union critic's loaded-face re-drive of
the FilterBar at 390 over the promoted
tree. RP-295 moves open to
implemented-unverified on the same
evidence, cross-pointed to RP-262 as
its face stands. Verification on the
landed tree stands on RP-262's face
(the four-width clustered readings,
the 390 collapse and expand with the
active-filter reading, no horizontal
overflow at any width, no page errors;
typecheck clean; test:unit 187/187).
No other row moves in this act.
Settled face after this act: standing
whole 515 unique (open 295,
implemented-unverified 167,
closed-verified 49, closed-other 4),
closed residue lines 21, all-time total
536; standing whole plus residues
equals the all-time total.
Maintenance 2026-12-25 (the header
Search collapse landing carriage; the
cure's transport at 3c15070 on branch
header-search-collapse-2026-12-25,
rebased over the F-A5 landing at
9ff0b39 and landed on dev at 7cde311,
verified by ls-remote): the header
Search collapse cure stands landed on
dev, and its row is carried here.
RP-297 moves open to
implemented-unverified: the mechanism
stands convicted in
src/ui/overlays/CommandPalette.tsx (a
useEffect called after the
closed-state early return, so the
first opening threw React error #310
and unmounted the root, the palette
standing outside the shell's route
error boundary), and the Union 2
critic's unattributed React error
#310 observation over the
checkpoint-045 candidate stands
attributed to this defect on the
row's face. The cure is the stray
effect's deletion (one file, four
deletions), fully redundant with the
open effect's seed handling.
Verification on the landed tree
stands on RP-297's face (typecheck
clean; test:unit 187/187; a spot
drive in the cure's own form over
the landed tree, the local full-stack
serve with motor-t loaded, reading
the palette opening on the Search act
with its input standing and 16
entries, the 'ball joint' query
resolving entries and Enter running
the first to its plate face, no page
or console errors, the app standing
throughout). Its closing leg stands
restated as a critic or re-drive
reading over a tree carrying the
cure. No other row moves in this act.
Settled face after this act: standing
whole 515 unique (open 294,
implemented-unverified 168,
closed-verified 49, closed-other 4),
closed residue lines 21, all-time total
536; standing whole plus residues
equals the all-time total.
Maintenance 2026-12-25 (the OH-04
renderer-ingest and OCR landing
carriage; the build's transport at
3fff856 on branch
oh04-renderer-ingest-ocr-2026-12-24,
rebased over dev at 3e926b2 and landed
on dev at d8657fa, verified by
ls-remote): OH-04's two named residue
legs stand built, exercised, and
landed. The purpose-built renderer
ingest (erratum price 4.5) stands as
tools/media-ingest.mjs: a rendered
source document enters the media
mappings as a first-class carried
asset, its pages as carried page
assets bound to plates, every payload
content-addressed in the pack's asset
zip and self-verified after writing.
The OCR leg (1.5) stands inside it:
searchable text read from carried
rendered material stands as a
text-layer payload in the standing
pdf-text-layer-v1 surface, its source
recorded on the layer. Exercise on
standing material (TM 9-2320-280-24P-1,
the acquired source whose sha256
stands in source_manuals): pages 104
and 626 ingested with native layers,
page 538 (Figure 144) with the OCR
layer (127 spans, text_source ocr);
media assets 910 to 914, media
mappings 17,349 to 17,352 (the three
documents mappings MAP-MT-058 to
MAP-MT-060 binding the pages to
PLT-MT-F20, PLT-MT-F169, PLT-MT-F144);
all 10 new payload keys resolve in
the asset zip with matching content
hashes, and full-text search over the
Figure 144 layer finds Figure 144,
PART OF ITEM, Control Arms, and
Mounting Hardware, none of which the
page's caption-stub native layer
carries. Verification on the landed
tree: typecheck clean; test:unit
187/187; test:db all PASS;
pack-completeness PASS (4 packs, 0
errors); pack-layout 0 errors and 7
notices (the second-mesh-home
baseline class the transport carried
at its older base stands cured on
the landed tree). The rebase's one
conflict stood in
packs/motor-t/pack-manifest.json and
resolved as dev's form plus the
delta's files[] entry for the carried
document, proven by parsed-object
comparison. No row moves in this act:
the act record names the two legs,
not rows, and every row OH-04 claims
already stands at
implemented-unverified on the OH-04
carriage (RP-136 at closed-other);
the legs' evidence is recorded here
against that population, whose
closure awaits the critic account as
their faces state. Programme note,
no row's state changing on it: the
motor-t asset zip now stands at
99.37 MiB, about 0.6 MiB under the
host's 100 MB single-file limit,
which rejected this act's first push
at 100.04 MB; the deterministic
lossless qpdf re-wrap is what keeps
whole-document carriage possible in
this pack today. Further
whole-document carriage into motor-t
will cross the ceiling; a
programme-level carriage decision
(split carriage, a larger-file host
form, or LFS) is owed before the
next document ingest into this pack.
Settled face after this act: standing
whole 515 unique (open 294,
implemented-unverified 168,
closed-verified 49, closed-other 4),
closed residue lines 21, all-time total
536; standing whole plus residues
equals the all-time total.
Maintenance 2026-12-25 (the F-A1
search-reachability landing carriage;
the cure's transport at 6d8ded9 on
branch fa1-cure-2026-12-25, rebased
over dev at d8657fa (the OH-04
landing) and landed on dev at
9b5d6b0, verified by ls-remote):
RP-292 moves open to
implemented-unverified. The cure
single-owns the Register search
predicate (itemMatchesSearch in
src/core/domain/itemProjections.ts,
consumed by both Register filters and
re-exported through the ports facade)
and guards listSystems against the
no-system-column schema vintage; the
candidate-tree conviction's other
part was a population divergence the
RP-290/RP-291 restatement had already
cured on dev. Verification on the
landed tree: typecheck clean;
test:unit 191/191; a spot drive over
the landed tree (the local full-stack
serve, motor-t loaded, demo
read-only) reading the pill at
motor-t (612 items), the Register
head at 612 items across 71 systems,
the ball joint kit returned by NSN,
part number, label, and uid, the two
kit rows on 'ball joint', and
Identify MS51943-33 at one candidate,
no page errors. Its closing leg
stands restated as a critic or
re-drive reading over a tree carrying
the cure. MT-01, MT-02, and MT-03
carry landing notes crediting their
search limbs on this landing's
evidence; no state changes on those
rows. No other row moves in this act.
Settled face after this act: standing
whole 515 unique (open 293,
implemented-unverified 169,
closed-verified 49, closed-other 4),
closed residue lines 21, all-time total
536; standing whole plus residues
equals the all-time total.
Maintenance 2026-12-25 (the F-A3
plate-detail cure landing carriage;
the cure's transport at 060d0bd on
branch fa3-f144-plate-detail-2026-12-25,
off dev 2ac6875, rebased over dev
22e4d01 and landed on dev at 993cc40,
verified by ls-remote): RP-294 moves
open to implemented-unverified. The
plate detail's stage binding, the
payload key spelling, and the four
substituted titles stand cured in
the act record
(webapp-loop/fa3-f144-plate-detail-cure-2026-12-25.md);
the records restatement was re-based
at landing onto the CAGE carriage's
records form (pack 103ec371, parent
971843dc; the logical dump diff
exactly the four title cells plus
the lineage row; counts unchanged,
the cage column standing in the
base). Verification on the landed
tree: typecheck clean; test:unit
204/204; test:db ALL PASS;
test:manifest-parity PASS over 4
packs; test:humvee-refs PASS; the
plate census at 16,414 anchored
hotspots standing against the old
binding's 16,317, with title
divergences 0; the landing's spot
drive reads the F144 detail whole
(drawing standing, 22 markers,
"Raster (anchored)", "Front
Suspension", the substituted sentence
absent, no page errors). MT-09
carries a landing note restating the
cure's account on its face; its
closing leg reads on the same
promoted-tree critic account as
RP-294's restated leg, and the row
does not move. No other row moves in
this act. Settled face after this
act: standing whole 515 unique (open
292, implemented-unverified 170,
closed-verified 49, closed-other 4),
closed residue lines 21, all-time total
536; standing whole plus residues
equals the all-time total.
Maintenance 2026-12-25 (the
documents-surface landing carriage;
the build's 13-file delta re-authored
as a clean commit over dev 9b5d6b0,
the worktree-trim auto-commit that
swept the delta (99856dc, on branch
documents-surface-2026-12-24)
excluded as carrier and reported,
and landed on dev at 22e4d01,
verified by ls-remote): RP-298 moves
open to implemented-unverified. The
build stands landed whole in its
three parts: source_manuals parsed
at packio into the consumable
catalogue; the carried document
texts served as a searchable corpus;
the maintenance books anchored (the
Figure 144 ball joint lines bound to
TM 9-2320-280-20-2 paras 6-26/6-27
and TM 9-2320-387-24-1 paras 6-23/
6-24); and the routes stood from the
Media search and the Register item.
Verification on the landed tree:
typecheck clean; test:unit 198/198;
test:db ALL PASS; test:manifest-
parity PASS over 4 packs; the corpus
proof over the real pack (11
publications, 2,364 sections; the
'ball joint' top four are the four
tasks, each whole; CL9-F144-11
returns its four anchored procedures
with text); the landing's spot drive
over the built offline artifact
(Media's Documents section at 48
passages in 11 publications, para
6-26 opening whole; the Register's
Procedures standing at five on
CL9-F144-11, para 6-26 opening at
its paragraph; no page errors).
RP-298's closing leg is restated as
job 9 re-driven over a tree carrying
this landing. RP-288's face carries
the annotation that its procedure
limb stands built on this landing,
its re-drive riding RP-298's leg;
the row does not move. No other row
moves in this act. Settled face
after this act: standing whole 515
unique (open 291, implemented-
unverified 171, closed-verified 49,
closed-other 4), closed residue
lines 21, all-time total 536;
standing whole plus residues equals
the all-time total.

Maintenance 2026-12-25 (the F-A4
History-limb cure landing carriage;
the cure's transport branch
fa4-history-limb-2026-12-24 at
9ad8067, 4 files, landed on dev at
8998286, verified by ls-remote):
RP-284 stands implemented-
unverified, restated. Its History
limb stands cured on the landing's
evidence, recorded on its face: the
Register's History segment now
composes all five performed-act
families (a per-item custody
serving port beside the movements
port; lifecycle acts and custody
events rendered in the segment; the
empty sentence's condition spanning
all five families). Landing
verification: typecheck clean;
test:unit 204/204 on the landed
tree; the cure's drive form re-run
over the landed tree in the local
full-stack form (writes enabled,
motor-t mounted) — a custody
transfer and a Turn-In performed
through the face's own paths on
CL9-AIR-FLT, both acts standing in
the record's History in the same
profile and in a fresh profile,
the performed list and the Custody
All Events form standing as
before, the empty sentence
standing verbatim on an act-free
record, zero page errors. RP-284's
closing leg is restated as the
successor union critic's re-drive
of its account over the promoted
tree, reading the History segment
as well as the performed list and
the custody forms. No row changes
state in this act. Settled face
after this act: standing whole 515
unique (open 291, implemented-
unverified 171, closed-verified
49, closed-other 4), closed
residue lines 21, all-time total
536; standing whole plus residues
equals the all-time total.

Maintenance 2026-12-25 (the Union 2
successor critic carriage; report
webapp-loop/union2-critic-recut-report-2026-12-25.md;
lane record on workbench todo
union2-recut-carriage): the successor
two-state critic's account over the
re-closed checkpoint-045 candidate at
971ecbe (State A FAIL, State B PASS
whole) is carried. RP-286 returns
closed-verified to
implemented-unverified: its closing
leg's re-read fails on this tree
(F-B1, carried whole on its face: two
common records-DB rows stale against
the fix round's rebuilt asset zip,
stale 2 of 96, class R-2), its closure
standing on the first pass's account
over 7f24aaf, its cure (the two-row
restatement in the rekey form and a
records-zip rebuild) recorded as in
flight inside the fix-round-to-dev
act. RP-256 stands closed-verified
with its TW50 exception discharged on
the recut census (zero template reuse
in every pack); RP-255, RP-257, and
RP-258 stand closed-verified with the
recut census credited on their faces.
RP-284 and RP-262 stand restated:
their convicted limbs stand confirmed
on this tree, and their cures stand
landed on dev and ride checkpoint-046.
RP-292, RP-293, RP-294, and RP-295
carry the recut confirmation on their
faces, states unchanged. MT-05 and
MT-10 stand credited from the
promotion account; MT-01, MT-02,
MT-03, MT-06, MT-09, and FL-02 stand
restated per that account, states
unchanged. The divergence register's
carriage of the same account (DV-017
and DV-040) stands in its own
maintenance entry. Settled face after
this act: standing whole 515 unique
(open 291, implemented-unverified 172,
closed-verified 48, closed-other 4),
closed residue lines 21, all-time
total 536; standing whole plus
residues equals the all-time total.

Maintenance 2026-12-25 (the F-B1
closure carriage; lane record on
workbench todo fb1-closure-carriage):
RP-286 moves implemented-unverified
to closed-verified. The cure its face
recorded as in flight stands executed
inside the fix-round-to-dev act
(landed on dev at 2a957a1; act record
webapp-loop/union2-fixround-to-dev-2026-12-25.md):
the two common records-DB rows the
fix round's collapse cures left stale
(MT-TOOL-07-TW50-v3 and
MT-TOOL-08-TW50-v4) restated from the
cured payloads in the rekey form
(AST-MT-0F0CBDCDE9D5,
AST-MT-33C404FCE48E) and the records
pack rebuilt (pack_id 00da7ae1973c224e,
parent 0dd17ca487c6179f, counts
unchanged), and the row's closing leg
stands satisfied on that act's
reconciliation re-read over the
composed tree: stale zero of 96,
carried agreement 96 of 96, R − Zm
empty and Zm − R empty, ALL PASS. No
other row moves. Settled face after
this act: standing whole 515 unique
(open 291, implemented-unverified 171,
closed-verified 49, closed-other 4),
closed residue lines 21, all-time
total 536; standing whole plus
residues equals the all-time total.
Maintenance entry (2026-12-25,
critic-apparatus audit carriage;
lane record on workbench todo
critic-apparatus-audit): four rows
filed, RP-300 (no leg convicts a kit
class with no standing stylesheet
rule), RP-301 (the rendered shell
scanner family implementing proxy
checks under the making plan's leg
names), RP-302 (the standing-face
census never staffed at checkpoint
grading), RP-303 (the critic
instance's shell, taxonomy, and
design-location defects, cured on
transport in the same act and so
filed implemented-unverified). No
other row moves. Settled face after
this act: standing whole 519 unique
(open 294, implemented-unverified
172, closed-verified 49,
closed-other 4), closed residue
lines 21, all-time total 540;
standing whole plus residues equals
the all-time total.

Maintenance entry (2026-12-25,
header cure carriage; lane record
on workbench todo
header-native-buttons): RP-17 and
RP-04 move open to
implemented-unverified on the
header cure landing (dev 6a68b21),
which built the Settings surface
as its own destination carrying
polarity, motion, and the operator
stamp, removed both polarity
copies (the header's and the
Destinations drawer's), retired
the drawer-foot version string,
and took the operator name field
out of the Packs drawer, its
export acts keeping the value.
RP-300 is annotated, state
unchanged: its instance's
product-side cure (the
ui-toolbar-btn base rule) stands
in the same landing, and no second
row is filed for the instance,
which RP-300's face already
carries whole. No other row moves.
Settled face after this act:
standing whole 519 unique
(open 292, implemented-unverified
174, closed-verified 49,
closed-other 4), closed residue
lines 21, all-time total 540;
standing whole plus residues
equals the all-time total.

Maintenance entry (2026-12-25,
css-coverage carriage; lane record
on workbench todo
css-coverage-leg): RP-300 moves
open to implemented-unverified on
the CSS-coverage leg landing (dev
92fa268), its closing leg's two
halves standing on that landing
and on the header cure at
6a68b21, its closure restated to
a union gate account over a
promoted tree carrying the leg,
with the leg's 42 named further
instances cured or dispositioned
on their owning lines. RP-303 is
restated, state unchanged: its
restatement landed on dev in its
own commit (57a9f0d), re-authored
from the audit lane's edit script
after the transport commit was
found in no reachable store, its
closing leg's first half standing.
No other row moves. Settled face
after this act: standing whole 519
unique (open 291,
implemented-unverified 175,
closed-verified 49, closed-other
4), closed residue lines 21,
all-time total 540; standing whole
plus residues equals the all-time
total.

Maintenance entry (2026-12-25, shell-scanner-family carriage; lane record on workbench todo shell-scanner-family): RP-301 moves open to implemented-unverified on the shell scanner family landing (dev f0386ef), the three legs implemented to the making plan's specification in the rendered snapshot form with their seeded convictions standing in their self-tests, and SCANNERS.md's Shell and Apparatus table restated to the implemented truth in the same landing; its closing leg is restated to a union gate or critic account over a promoted tree carrying the family. RP-304 is filed open in this act: the nav-form leg's first honest reading convicts standing shell content (at 1440 in the nav-open state the rail and the drawer stand visible together), its cure belonging to the shell line. No other row moves. Settled face after this act: standing whole 520 unique (open 291, implemented-unverified 176, closed-verified 49, closed-other 4), closed residue lines 21, all-time total 541; standing whole plus residues equals the all-time total.

Maintenance entry (2026-12-25, rp304-drawer-duplication carriage; lane record on workbench todo rp304-drawer-duplication): RP-304 moves open to implemented-unverified on the RP-304 cure landing (dev 87b0d15): the shell derives the below-desktop mode once in App.tsx on the rail's own CSS boundary, and the menu toggle and destinations drawer render only in that mode, so at rail widths the rail stands alone; the nav-form leg reads PASS on fresh evidence captured from the cured build, with chrome-membership and header-actions PASS on the same capture; its closing leg is restated to a union gate or critic account over a promoted tree carrying the cure. No other row moves. Settled face after this act: standing whole 520 unique (open 290, implemented-unverified 177, closed-verified 49, closed-other 4), closed residue lines 21, all-time total 541; standing whole plus residues equals the all-time total.

Maintenance entry (2026-12-25, css-coverage-42-cures carriage; lane record on workbench todo css-coverage-42-cures): RP-300 is annotated, state unchanged: the 42 instances its face named stand cured on dev (85b99e1) in the css-coverage 42 cures act, 33 by authored rest rules in the owning sheets, 9 by removal of dead classes, and none by hook declaration, with the leg reading PASS and zero findings over the cured tree and a rendered spot reading showing the authored forms standing; the row's closing leg stands as restated (a union gate account over a promoted tree carrying the leg), and no union account over a tree carrying the cures has run. No other row moves. Settled face after this act: standing whole 520 unique (open 290, implemented-unverified 177, closed-verified 49, closed-other 4), closed residue lines 21, all-time total 541; standing whole plus residues equals the all-time total.

Maintenance entry (2026-12-25, sds-instance-cure carriage; lane record on workbench todo sds-instance-cure): RP-303 is annotated, state unchanged: the landed critic instance drew sds:living_dates (1) and sds:portability (1) on its approved-design locations line, and the cure stands on dev (c61ccfb) with that line restated in generic form (the flow-navigation design named by title at its records-branch single copy, the frontend rework design named beside it in the programme's plan home; no date and no specific plan path stands), both legs reading PASS over the cured tree and the full gate otherwise at its pristine readings exactly, typecheck clean, unit 204 of 204; the row's closing leg stands as stated (its second half, a critic run's contract citing the shell surface from the instance, has not run). No other row moves. Settled face after this act: standing whole 520 unique (open 290, implemented-unverified 177, closed-verified 49, closed-other 4), closed residue lines 21, all-time total 541; standing whole plus residues equals the all-time total.

Maintenance entry (2026-12-25, cp046-critic carriage; lane record on workbench todo cp046-critic-carriage): the Union 3 two-state critic's account over the checkpoint-046 candidate at b9e9bbd (Challenge mode; record webapp-loop/union3-two-state-critic-2026-12-25.md) is carried. State A reads FAIL on one conviction; State B reads PASS whole in both forms. RP-284 closes whole (performed-list, custody, and History limbs all standing); RP-292, RP-293, RP-294, RP-295, RP-262, RP-296, RP-297, and RP-298 close on their named legs; DV-017 closes whole in the divergence register (movement credited; the priced-event limb exercised and passing). RP-285 and RP-286's reconciliation re-reads read satisfied on this tree, recorded on their faces, their states unchanged; RP-255 to RP-258's model-fidelity census reads satisfied whole, recorded likewise. MT-06's readiness-states limb stands restated in the report's form, the third consecutive pass (the states standing at the API only, on none of the Readiness face's four sub-views); its face carries the restatement and the row does not move. RP-305 is filed open in this act (the critic's finding F-C1): MT-10's configuration field does not stand on the Inspector, the served population carrying it and no view code reading it, the field lost in the interval holding the Register decomposition and the fix-round-to-dev composition; MT-10's face carries the conviction and its closing leg is restated as the configuration rendering's re-drive over a tree carrying the cure. DV-040's face in the divergence register carries the account: the document limb reads clean whole (contract, manifest, and package agreeing; --verify-descent PASS over 34 claims), and the ax_skeleton residue and the owed recapture stand. The critic's lazy-fixture census reads clean over every driven face, one source-of-record instance named on its face (a figure title in the book's own nomenclature, the FAKE-004 class), and two recordings stand unexercised with their grounds, recorded here and not filed as rows: MMP's create-discard cycle (three instrument forms read the composer ambiguously; the board stands in its standing form, error-free) and FL-02's priced limb (the Unlocated Triage Inbox stands empty on this population). Settled face after this act: standing whole 521 unique (open 289, implemented-unverified 169, closed-verified 59, closed-other 4), closed residue lines 21, all-time total 542; standing whole plus residues equals the all-time total.

Maintenance entry (2026-12-25, mt06-readiness-cure carriage; lane record on workbench todo mt06-readiness-cure): MT-06 is annotated, state unchanged: its readiness limb stands cured on dev (382b9a8) in the form its face records (the vehicle-state payload carried into the build, the composition derived in the Plan domain home and surfaced on the Analytics port, the Vehicle readiness StatCard strip standing on the Readiness Overview on both build forms at the API's counts), and its closing leg is restated to the successor critic's loaded-face reading over the promoted tree carrying the cure; the packet limb stands closed on the Union 3 account. No other row moves. Settled face after this act: standing whole 521 unique (open 289, implemented-unverified 169, closed-verified 59, closed-other 4), closed residue lines 21, all-time total 542; standing whole plus residues equals the all-time total.

Maintenance entry (2026-12-25, cp046-recut2 carriage; lane record on workbench todo cp046-recut2): RP-305 moves open to implemented-unverified on the F-C1 cure landing (dev 88a98a2), its face carrying the cure account and its closing leg restated to the successor critic's Inspector reading over the promoted tree carrying the cure. The same act re-cut the checkpoint-046 candidate onto dev 382b9a8 (candidate at 20099b2, prep 9091cc5, descent extended to 44 claims, --verify-descent PASS, the regenerated manifest de-named at the close write) and ran the Union 3 re-verification gate over the re-closed built tree (gate record cp046-gate-recut2-2026-12-25/gate-record.md: preflight 70/70, runners 61/63, checks 77/79; the failing set the recapture-owed pair only — closure_and_ax_integrity at its standing 8, and version-parity at 19, the nineteenth diagnosed on the gate record as the header cure's retirement of the drawer-foot version string the leg's App.tsx surface reads; blocking:no_hardcoded_pack_names and sds:typographic-separators read PASS on the cured machinery, pack-layout PASS, css-coverage PASS, the shell family at its implemented values). No other row moves. Settled face after this act: standing whole 521 unique (open 288, implemented-unverified 170, closed-verified 59, closed-other 4), closed residue lines 21, all-time total 542; standing whole plus residues equals the all-time total.

Maintenance entry (2026-12-25, perf-attribution-census carriage; lane record on workbench todo perf-attribution-census): the perf attribution census (act record webapp-loop/perf-attribution-census-2026-12-25.md) is carried. Five rows are filed open on its measurements: RP-306 (the publications corpus carried as eagerly decoded base64, 15,525,692 of the checkpoint-046 document's 26,425,044 B), RP-307 (pack mount fetching the whole 104,191,764 B asset-pack zip and hashing every carried payload on ingest, on cache-cold sessions), RP-308 (every load decoding and parsing ~25 MB of embedded base64 data on the main thread before any face stands; warm-reload and interaction readings on its face), RP-309 (/favicon.ico returning the whole application document on production, curl-verified at 11,142,320 B identity), and RP-310 (the media face's mount/render longtask mass beyond the shared decode mass, its cure priced from the re-census after RP-306 to RP-308). The census's attribution stands on its record: the server/edge share is the smallest of the three (the document edge-cached; the API's compute tens of milliseconds locally and its production TTFBs inside the measurement proxy's floor band; no cold-start tail resolvable from that vantage), the payload/transfer share is the document's own carriage (6,721,597 B wire on the candidate against 3,389,592 B deployed, plus the favicon's second copy and the cache-cold zip), and the client parse/render share is the standing mass behind the interaction readings. No other row moves. Settled face after this act: standing whole 526 unique (open 293, implemented-unverified 170, closed-verified 59, closed-other 4), closed residue lines 21, all-time total 547; standing whole plus residues equals the all-time total.

Maintenance entry (2026-12-25, cp046-recut2-critic carriage; lane record on workbench todo cp046-recut2-critic-carriage): the checkpoint-046 re-cut two-state critic's account (candidate at 20099b2, Challenge mode, graded from the loaded state, the shell legs graded from visually inspected screenshots; record webapp-loop/union3-recut-two-state-critic-2026-12-25.md) is carried. State A reads FAIL on four shell convictions and State B FAIL on the fourth alone, charged to both states and filed once. RP-305 moves implemented-unverified to closed-verified on the Inspector reading (the Configuration field standing as its own field, screenshot-verified, both limbs). MT-06 moves implemented-unverified to closed-verified whole (the Readiness strip agreeing exactly with the API counts; the three-pass restatement discharged; the packet limb already closed on the Union 3 account). RP-303 moves implemented-unverified to closed-verified (this run's contract citing the shell surface from the restated instance satisfies its closing leg's second half). RP-304 moves implemented-unverified to closed-verified (the re-cut gate's nav-form PASS on fresh evidence and the pass's screenshot readings at both widths). RP-300 and RP-301 move implemented-unverified to closed-verified on the combined account (the re-cut gate's leg readings over this tree plus this pass's rendered shell account), as their faces' terms state. Four rows are filed open on the pass's convictions: RP-311 (F-D1, the destnav active state's white-on-white destination name on the Home card, with the rail and drawer count's contrast limb), RP-312 (F-D2, the Packs panel's Switch labels wrapping mid-word at desktop panel width), RP-313 (F-D3, the phone compact bar carrying no destination name, against the flow design's phone form), and RP-314 (F-D4, the Packs panel's write-token solicitation at its head ahead of any act in both states; the no-pack panel's full management form recorded on its face, its disabled export and unload limb recorded, not convicted). DV-040's face in the divergence register carries the account: the document limb reads clean whole on this tree, and the ax_skeleton residue and the owed recapture stand. The critic's lazy-fixture census reads clean over every driven face, one source-of-record instance named on its face (a figure title in the book's own nomenclature, the FAKE-004 class). Settled face after this act: standing whole 530 unique (open 297, implemented-unverified 164, closed-verified 65, closed-other 4), closed residue lines 21, all-time total 551; standing whole plus residues equals the all-time total.

Maintenance entry (2026-12-25, makeover-regression-census carriage; lane record on workbench todo makeover-regression-census): the makeover-regression census (act record webapp-loop/makeover-regression-census-2026-12-25.md) is carried. The census built the pre-makeover inventory from 77eba2a (the rework build's movement-1 parent, the checkpoint-037 tree the rework design names as its input base; the brief's df3297a pointer corrected on tree evidence, df3297a being a post-rework union gate-cure commit) and the current inventory from dev 382b9a8, diffed them at field level on the detail surfaces and control level on every surface, and read the deltas against paired captures of both trees built and served (88 readings plus remedial passes). Eleven prescribed classes stand verified in their successor forms (the Home BI composition entire, the slicer bookmarks and saved views, RadialQuickMenu and ScrollStrip, the Register detail paradigms, the Plates static image and counting prose, the Packs diagnostics lead, the Place exile button and machinery face, the Media machinery labels, the Sessions stacked panels, polarity in the header, the Audit heading rename with its content row-for-row). Four rows are filed open on the census's convictions: RP-315 (the Excel count grid, class (b)), RP-316 (the sub-custody wet-signature block, class (b)), RP-317 (the Place spatial forms: the ego graph rendered as a table in Walk, and the grouped-family accordion with its silhouette preview, class (c)), and RP-318 (the MRO triage pick-path form, class (c)). The class's two prior instances (RP-305, MT-06) stand closed-verified on the recut critic's carriage and are not re-filed; the header primitive's form is RP-300's class, closed-verified on the same carriage. One reverse-direction observation stands on the census record without a row: the current Home's bare-count card is RP-311's conviction (F-D1), already filed. No other row moves. Settled face after this act: standing whole 534 unique (open 301, implemented-unverified 164, closed-verified 65, closed-other 4), closed residue lines 21, all-time total 555; standing whole plus residues equals the all-time total.

Maintenance entry (2026-12-25, prose-naming-purge carriage; lane record on workbench todo prose-naming-purge): RP-319 is filed implemented-unverified on the prose, naming, version, and wave purge landing (dev 5895ebe): the served-string census's 29 convicted instances across the four classes cured at their mechanisms, and the served-vocabulary keeping leg standing in the gate family with its self-check passing both ways and its reading over the cured tree clean; its closing leg is restated to a union gate or critic account over a promoted tree carrying the cure. No other row moves. Settled face after this act: standing whole 535 unique (open 301, implemented-unverified 165, closed-verified 65, closed-other 4), closed residue lines 21, all-time total 556; standing whole plus residues equals the all-time total.

Maintenance entry (2026-12-25, perf-cure-payload-carriage carriage; lane record on workbench todo perf-cure-payload-carriage): RP-307 moves open to implemented-unverified on the per-payload asset carriage landing (dev 98c1396): the whole-zip pack mount and its hash-every-payload ingest are removed, payloads are served per file under /packs/ and fetched on use through the payloadFor seam with hash-on-use, the build deriving the served payload index from the asset pack as fetched state, and the import act's zip path standing for the offline target; the cure's readings stand on RP-307's face (zero zip requests on a cache-cold mount, one payload fetched for one plate open, the corrupted-payload A/B convicting hash-on-use, the 1,490-entry index hash-verified whole). The seam of record for the coming blob-carriage design act: every payload read and write stands behind TrackerStore.payloadFor/assetUrl over the AssetCache adapter (src/core/assets.ts), and no consumer names the served path form; the served path form is named only in build.mjs's derivation and the store's index read. No other row moves. Settled face after this act: standing whole 535 unique (open 300, implemented-unverified 166, closed-verified 65, closed-other 4), closed residue lines 21, all-time total 556; standing whole plus residues equals the all-time total.

Maintenance entry (2026-12-25, zip-home-migration carriage; lane record on workbench todo zip-home-migration): the zip home migration act (record webapp-loop/zip-home-migration-2026-12-25.md) is carried, under the owner ruling of 2026-12-25 (a zip that does not fit in git belongs in Drive or a private Hugging Face bucket, and the branches that carried zips are pruned) as refined by the owner in the same movement (the monolith-zip carriage under redesign; the build-consumed pack zips stay in git until the design act settles their live carriage form). The census read every zip on all 66 origin branches (504 branch entries): dev carries eight zips (the seven pack distribution zips and the in-pack motor-t register snapshot); the only branches existing to carry zips are the two register-snapshots branches, each standing a snapshot zip and its register lock alone. The archive class executed whole: the two register snapshot zips and the eaf-7011 register lock stand in the private Hugging Face dataset DerivedFunction1/inventory-tracker-pack-data (created for this act, its privacy verified by settings read-back before any upload), every file verified by download-back with sha256 identical to the git-carried bytes, and both register-snapshots branches stand pruned from origin with their tips recorded in the act record as restore pointers (eaf-7011 at a0c5f2a9709d4ccd29dd857f25bfbf5cac3e1bbf, motor-t-3521-3531 at 11b200ce43fd84e4cfbd3b8570af8c9978250328; origin read back at 64 heads, no register-snapshots refs standing). The carriage-ceiling programme note on the OH-04 carriage and the manual-carriage account stand answered in this form: the four asset zips at their dev 382b9a8 bytes and the nine manual-carriage optimum subset documents (110,276,944 B, re-produced byte-exact from the census's standing instruments) stand published in the Drive Releases folder EAF-RELEASE-20261225-1114-zip-home-001, indexed at release index seq 57 with the note restated to the refined form, every file verified by size and MD5 against the git-carried bytes. Held on the owner's refinement, recorded on the act's face: the build wiring leg (no fetch wiring lands; the staged dev delta was reverted whole and dev's tree stands untouched by this act, all eight zips tracked) and the subsets' in-app carriage form, both the design act's to settle; the records zips stand additionally copied in the same HF dataset, their git carriage unchanged. RP-307's carriage terms are touched only in that its zip now also stands in the Drive home as an external copy; its cure carriage stands as the perf-cure-payload-carriage entry above records it, and the row does not move here. No row moves in this act. Settled face after this act: standing whole 535 unique (open 300, implemented-unverified 166, closed-verified 65, closed-other 4), closed residue lines 21, all-time total 556; standing whole plus residues equals the all-time total.

Maintenance entry (2026-12-25, rp315-count-grid carriage; lane record on workbench todo rp315-count-grid): RP-315 moves open to implemented-unverified on the count grid restoration landing (dev 945c926): the DataTable session-grid rendering stands in the DataTable member and the I/O Grid tab stands again with the pre grid's acts whole (cell entry, Enter and arrow advance, Tab to note, + tally by key and button, Space SKIP against 0 MISSING, vertical column paste with its notice, per-cell notes, keyboard help, counted summary, Commit Batch through the panel's commit path into the Audit Log), verified by a loaded-face keyboard drive over the built artifact in both pack states and at 1440 and 390 with screenshots inspected, and by the affected gate legs at their standing values; the restoration account stands on RP-315's face. Its closing leg is restated as the successor critic's loaded-face reading over the promoted tree. No other row moves. Settled face after this act: standing whole 535 unique (open 299, implemented-unverified 167, closed-verified 65, closed-other 4), closed residue lines 21, all-time total 556; standing whole plus residues equals the all-time total.

Maintenance entry (2026-12-25, rp316-signature-block carriage; lane record on workbench todo rp316-signature-block): RP-316 moves open to implemented-unverified on the signature block restoration landing (dev 6890c99): the UNSIGNED DRAFT banner stands at the Custody turnover tab's head and the hand-receipt block at its foot with Population and Status as separate lines and the three ruled signature lines, restored from the pre-makeover form at 77eba2a in the current kit's forms and verified by loaded-face readings at 1440, 390, and print emulation over the landed tree. Its closing leg is restated on its face as the successor critic's loaded-face reading over the promoted tree. No other row moves. Settled face after this act: standing whole 535 unique (open 298, implemented-unverified 168, closed-verified 65, closed-other 4), closed residue lines 21, all-time total 556; standing whole plus residues equals the all-time total.

Maintenance entry (2026-12-25, perf-cures-1-4 carriage; lane record on workbench todo perf-cure-corpus-favicon): RP-306 and RP-309 move open to implemented-unverified on the perf cures 1 and 4 landing (dev a193610; act record webapp-loop/perf-cures-1-4-2026-12-25.md): the publications corpus leaves the hosted document for a lazily fetched carriage through the documents port, the hosted document standing at 10,959,719 B identity against the census's 26,425,044 with the documents legs reading identical before and after, and a real 4,286 B icon standing at /favicon.ico with the rewrite excluding it, read byte-identical on the cured tree where the pre-cure tree answered the whole document. Their cure accounts and restated closing legs stand on their faces. RP-307's movement stands with its own carriage; RP-308 and RP-310 do not move in this act. No other row moves. Settled face after this act: standing whole 535 unique (open 296, implemented-unverified 170, closed-verified 65, closed-other 4), closed residue lines 21, all-time total 556; standing whole plus residues equals the all-time total.

Maintenance entry (2026-12-25, detection-gap-audit-2 carriage; lane record on workbench todo detection-gap-audit-2): the detection-gap audit's second round (act record webapp-loop/detection-gap-audit-2-2026-12-25.md) is carried. Six apparatus rows are filed open, continuing the RP-300 series: RP-320 (no rendered leg pairs a standing foreground with its ground in the pack-loaded states; specimen F-D1), RP-321 (label fit graded only as clipping over a nav and header selector population, panels unopened; specimen F-D2), RP-322 (required content per form held by no leg as data; specimen F-D3), RP-323 (credential solicitation placement expressed nowhere; specimen F-D4), RP-324 (no served-route probe in the gate; specimen RP-309's class), and RP-325 (no weight or carriage-form observation of the built artifact in the gate; specimens RP-306, RP-307, RP-308's classes; its cure stands designed and in flight as the carriage design's act M6, price 2 carried there). The audit's own priced cures total 19 across RP-320 to RP-324. Named census-only in the record, no rows filed: RP-310's per-surface timing class (its standing instrument is the perf census re-run, already RP-310's closing leg) and the prose semantic residue beyond the served-vocabulary leg's vocabulary and position screens (riding the standing-face census duty). The icon-only-button specimen is read into the record's component-form class with no row and no price, its settlement standing with its own lane. No other row moves. Settled face after this act: standing whole 541 unique (open 302, implemented-unverified 170, closed-verified 65, closed-other 4), closed residue lines 21, all-time total 562; standing whole plus residues equals the all-time total.

Maintenance entry (2026-12-25, rp317-place-forms carriage; lane record on workbench todo rp317-place-forms): RP-317 moves open to implemented-unverified on the Place spatial forms restoration landing (dev b70b745): the 1-hop ego graph stands as a mode of the Place picture and the grouped-family accordion with its drawer-slot silhouette preview stands as a Board section on Place, both restored from the pre-makeover forms at 77eba2a in the current kit's forms and verified by a loaded-face drive over both populations with screenshots inspected; the restoration account stands on RP-317's face. Its closing leg is restated as the successor critic's loaded-face reading over the promoted tree. No other row moves. Settled face after this act: standing whole 541 unique (open 301, implemented-unverified 171, closed-verified 65, closed-other 4), closed residue lines 21, all-time total 562; standing whole plus residues equals the all-time total.

Maintenance entry (2026-12-25, carriage-m3 carriage; lane record on workbench todo carriage-m3): act M3 of the adopted payload carriage design is executed (design of record .plans/2026-12-25-payload-carriage-design.md; act record webapp-loop/carriage-m3-publication-2026-12-25.md), on the owner's authorization of 2026-12-25 ("Create the public Blob store and fire the publication act"). The store stands up in one clean creation attempt on the usmc-tracker project: inventory-tracker-payloads (store_PFQsqd3vDgLsWHtT), public, iad1, public base URL https://pfqsqd3vdglswhtt.public.blob.vercel-storage.com; its read-write credential stands in the project env by the platform's own act and in no record. The first publication, in the design's import form (delta by hash against the empty base, upload only absent hashes, read-back verification whole), places the adopted scope: motor-t and common only, plus the 12 cross-pack payloads motor-t binds from common's tree carried under motor-t's prefix through its index; 1,088 objects at the design's content-addressed paths (packs/<pack-id>/<2-hex>/<sha256>.<ext>), 110,777,825 B, every source hash verified before upload and every object read back from its public URL hash-agreeing whole (missing 0, extra 0, size mismatches 0), every response carrying Cache-Control: public, max-age=31536000. M1's index had not landed at the upload step; the set derives from the design's manifest-derived index in its landed RP-307 form, over pack subtrees byte-identical to dev's at the act's start and close, so no stale-base refusal stood. Eaf stands unpublished (packs/eaf/ carries 0 objects), as the scope ruling states; generic-structures stands unpublished likewise. RP-307's carriage terms are touched only in that its payloads now stand in the store at their content-addressed paths ahead of the index switch (M1/M2's landing, M7's cutover); its closing leg stands unchanged and the row does not move here. The design's row-creation term for M3's store and credential is discharged as this entry: the store is delivered infrastructure standing in the platform, not an open gap, and its identity stands on the design's face and in the act record. No row moves in this act. Settled face after this act: standing whole 541 unique (open 301, implemented-unverified 171, closed-verified 65, closed-other 4), closed residue lines 21, all-time total 562; standing whole plus residues equals the all-time total.

Maintenance entry (2026-12-25, gemini-audit-intake carriage; lane record on workbench todo gemini-audit-intake): the reconciliation thread's inspection of the Gemini dev-vs-baseline audit is carried (act record webapp-loop/gemini-audit-intake-2026-12-25.md). RP-294 reopens closed-verified to implemented-unverified on the standalone records-only forms named on its face (the Media face's pointer-only wireframe for the figure's source page, and the plate detail's anchored rendition line standing over its no-image statement in the same state), its loaded-state closure account standing in both compositions on the intake's drives over dev 5895ebe and dev 6890c99. Four rows are filed open from the inspection's new findings, each verified by the intake's own drive over dev's fresh tip with screenshots looked at: RP-326 (the Asset Viewer's blank viewport, its stage canvas at zero width, FIT no cure), RP-327 (the viewer's REAR and FIT buttons stretched the row's full width), RP-328 (the ViewCube's black-on-black faces, RP-300's class on the viewer's surface), and RP-329 (the Register's ID column wrapping identifiers mid-token at 390, the never-truncate family; the mobile surface census's coordination noted on its face). The inspection's Pareto classification contest is settled against the rework design of record (Decision 8, its section 4 Readiness, and OI-2) on the census record's face; no row. Settled face after this act: standing whole 545 unique (open 305, implemented-unverified 172, closed-verified 64, closed-other 4), closed residue lines 21, all-time total 566; standing whole plus residues equals the all-time total.

Maintenance entry (2026-12-25, RP-318 restoration carriage; lane record on workbench todo rp318-pick-path): the MRO triage pick-path restoration (act record webapp-loop/rp318-pick-path-restoration-2026-12-25.md) is carried. One row moves: RP-318 open to implemented-unverified, its cure landed at dev 636c64f with the account on its face and its closing leg restated as the successor critic's loaded-face reading over the promoted tree. A trim-machinery auto-commit that swept the lane's working tree mid-act was reported and excluded from the landing, which stands under its own commit. No other row moves. Settled face after this act: standing whole 545 unique (open 304, implemented-unverified 173, closed-verified 64, closed-other 4), closed residue lines 21, all-time total 566; standing whole plus residues equals the all-time total.

Maintenance entry (2026-12-25, carriage-m1-m2 carriage; lane record on workbench todo carriage-m1-m2): acts M1 and M2 of the adopted payload carriage design are executed (design of record .plans/2026-12-25-payload-carriage-design.md; act record webapp-loop/carriage-m1-m2-2026-12-25.md), landed on dev as two commits in the design's act order (M1 at c9f82cc, M2 at 0785709, over dev 636c64f, ls-remote verified). M1: the per-pack carriage index is derived server-side at read time from the pack's asset pack (server/src/carriage.ts; the asset manifest's carried declarations plus every archive member standing beside the carried set, the RP-307 population) and served through the API at GET /api/carriage, each entry carrying its object URL in the design's D-1 content-addressed form; scope is the deployment's CARRIAGE_PACK_IDS configuration in packEnv's form (the adoption refinement's motor-t and common), an out-of-scope pack answering 404 CARRIAGE_NOT_IN_SCOPE; the hosted adapter (src/core/store.ts) resolves through the API index on the hosted-web target only, AssetCache first, per-payload fetch, hash verified on use through the MO-03 hash owner, the import act standing whole and the offline target untouched. M2: the hash-addressed static bridge stands in build.mjs's hosted tail; the pack-tree copy into dist-hosted and the RP-307 static asset-payloads.json derivation retire, and each in-scope pack's payloads stand in the deployment at their object paths from its asset pack, hash-verified at emission, failing the build closed on a mismatch. The in-scope census, verified whole against the manifests and the bridge: motor-t 992 payloads (645 carried + 347 archive members; the 12 cross-pack payloads motor-t binds from common's tree among them at motor-t-prefixed URLs) and common 96, 1,088 objects in all, the same set the M3 publication placed in the public store; eaf and generic-structures stand outside the index as the scope ruling states, generic-structures' payload keys referenced by neither in-scope pack's records (0 overlap read in the act's census), its library mount's payloads standing by the import act on the hosted face. Readings: typecheck clean, test:unit 209/209, test:db and test:workstate ALL PASS, manifest parity PASS over 4 packs; the adapter's readings over the bridge stand on RP-307's face (no zip and no index read at mount, one plate payload fetched from its object path and rendered at Media open, the corrupted object refused on hash); the carriage-form leg reads PASS over the built tree and the document-weight-budget leg reads FAIL at its standing values, its remaining families retiring under later acts outside this act's scope. Two trim-machinery auto-commits swept the lane's working tree during the act; both were excluded under the landing addendum and the delta re-authored under its own commits, the second sweep's content (the probe's runtime state file and the server build output, a release artifact) standing in no commit. RP-307's face carries this act's account; its closing leg (the perf census re-run) stands unchanged and the row does not move. RP-325's cure (the two legs) landed under its own lane's act (dev ae42650); its carriage stands with that lane. The deployment's carriage stands armed by configuration: the promotion act sets CARRIAGE_PACK_IDS beside DEFAULT_PACK_ID in the deployment env, the M7 cutover's input. No row moves in this act. Settled face after this act: standing whole 545 unique (open 304, implemented-unverified 173, closed-verified 64, closed-other 4), closed residue lines 21, all-time total 566; standing whole plus residues equals the all-time total.

Maintenance entry (2026-12-25, icon-button-kit carriage; lane record on workbench todo icon-button-kit): the icon-only button class is settled and cured under the owner's ruling of 2026-12-25 (act record webapp-loop/icon-button-kit-2026-12-25.md). One row is filed: RP-330 at implemented-unverified, its census on its face (19 icon-only elements, 11 bordered at the base), its cure landed at dev 19f2ba0 over 0785709 (ls-remote verified; the trim auto-commit that swept the lane's working delta mid-act was excluded and the delta re-formed under the landing addendum), the flag standing as the icon-button-border scanner leg with its readings on the row, and its closing leg named as the successor critic's loaded-face reading over the promoted tree with the Plates and ModelViewer zoom forms and the Toast dismiss in scope. No other row moves. Named in passing, for their owning lines: the typographic-separators leg reads two pipe hits in src/core/store.ts lines 517 and 518 (type-union spellings in the RP-307 carriage code, identical on the pre-act tree; this act's own hit of that shape was restated so the act adds none), and two pre-existing unused imports stand in src/shell/App.tsx (buildLocateRoute, LocationTreeNode), identical on the base tree. Settled face after this act: standing whole 546 unique (open 304, implemented-unverified 174, closed-verified 64, closed-other 4), closed residue lines 21, all-time total 567; standing whole plus residues equals the all-time total.

Maintenance entry (2026-12-25, carriage-m4 row filing): the payload carriage M4 act (act record webapp-loop/carriage-m4-standalone-layout-2026-12-25.md; landed on dev at 597535c) carried its folder-form register row written in full, unfiled, on the lane's claim that no records branch stood on origin. That claim was a stale read and stands corrected on this entry: origin carries gap-register-2026-12-20, verified fresh by ls-remote at this filing (72c80c7 before this commit). The row is filed as RP-331 at implemented-unverified, its text exactly as the act record writes it; the record's provisional number RP-320 was already taken by the detection-gap audit's row, so the confirmed number at filing is RP-331. One row is filed; no other row moves. The same record's build.mjs creep-band residual (779 of 800 lines, its decomposition seam named as the folder emission and its derivation, about 245 lines, one module) carries no price figure and stands as a note in the act record only; no row is filed for it. Settled face after this act: standing whole 547 unique (open 304, implemented-unverified 175, closed-verified 64, closed-other 4), closed residue lines 21, all-time total 568; standing whole plus residues equals the all-time total.

Maintenance entry (2026-12-25, mobile-surface-census carriage; lane record on workbench todo mobile-surface-census): the mobile surface census over the candidate at 20099b2 (act record webapp-loop/mobile-surface-census-2026-12-25.md; Challenge mode, graded from visually inspected screenshots at 390 and 360 in both pack states over the 17-destination enumeration) is carried. Six rows are filed open on its new convictions: RP-332 (the Asset Viewer's header row half-clipped at the shell header boundary at phone widths), RP-333 (the help affordance rendering as a bare question-mark glyph across the Packs drawer, MMP, Work Packages, and I/O), RP-334 (the Settings Motion row carrying no control, its state text detached from its label), RP-335 (touch targets under the kit's floor: the Work Packages Sites steppers at 24 by 24 and help buttons at 28 wide), RP-336 (the no-pack Identify absence sentence naming the register), and RP-337 (a bare destination word displaced at the title row on Print Studio and the Audit packet). Four annotations are carried onto standing rows: RP-326 (the blank stage's population extended to phone widths), RP-329 (the mid-token wrap population on this tree, wider than its filing sample, and its coordination note answered), RP-240 (the rendered face of the native-control class at phone widths), and RP-321 (the Media caption field's clip at 360 as an instance of its class). Read on this tree and recorded without a move: RP-311 verified whole at phone widths (the drawer count on the active fill; the Home index's first card blank in State A and wholly blank in State B), RP-313 verified (the compact bar carries the pack title only, both widths, both states), RP-314 verified (the token solicitation at the panel head in the mounted captures and at the standalone panel's boot), RP-312 read at phone widths and not reproducing there (Switch labels whole at 390; its desktop-width scope stands as filed), and RP-328 verified at both widths in both states. The census grades the candidate; the F-D rows' cures stand on dev after the candidate was cut and no state moves on that account. Cells the completion queue had not reached at this carriage stand recorded unexercised in the census record with their grounds (the A-standalone 390 states set, the 360 mounted fixup confirmation, the media fixup retry, and the single readiness bay-card cell); a supplement restates them on that queue's completion. Settled face after this act: standing whole 553 unique (open 310, implemented-unverified 175, closed-verified 64, closed-other 4), closed residue lines 21, all-time total 574; standing whole plus residues equals the all-time total.

Maintenance entry (2026-12-25, banding-tool-proxies carriage; lane record on workbench todo banding-tool-proxies): the banding tool proxies act (act record webapp-loop/banding-tool-proxies-2026-12-25.md) is carried. Four dedicated proxies stand in the eaf pack under a new class banding-tools, each a mesh and an SVG rendition with its spec record graded provisional_proxy and dimensional_claim false, authored on the owner's direction from the register match over the Uline catalogue pages (the match that found the tensioner held only as PAR-08-2's lumped-family variant, the strap cutter ITM-01242 held as a label with the overlay's own coverage gap, and the sealer and coil cart absent entire): BND-FEEDWHEEL-TENSIONER (134 vertices, 240 faces), superseding PAR-08-2's variant form with the supersession declared on both class manifests and PAR-08-2 itself untouched; BND-DOUBLE-NOTCH-SEALER (48 vertices, 72 faces), new entire; BND-STRAP-CUTTER (102 vertices, 172 faces), bound to ITM-01242 as asset record AST-EAF-BND-STRAP-CUTTER with mapping MAP-EAF-ITM-13 in both media-mappings.json and spatial-overlay.json, its coverage gap removed from both files (53 to 52), the register label standing exactly as carried and no NSN, part number, or CAGE invented for any of the four; and BND-COIL-CART (624 vertices, 1152 faces), new entire. The act landed on dev in two commits (786e2c8 the first authoring, 77e6503 the restatement from the published product references read under the owner's supplement: the Uline H-242 and H-279 pages, the IH-350 guide, and the Crescent manufacturer page for the 2690GP), the pack manifest restated whole (files 301 to 314, assets-314-v3.3.1) and the asset zip regenerated (315 members, pack_id a31ed2c2). The reference findings stand on the act record: the cutter's actual model is established as the register's own Crescent H.K. Porter 2690GP with its proportions following the manufacturer's published specifications, and the manufacturer models behind the three Uline house numbers are recorded as not established from the pages, not guessed. Verification on the landed tree: pack-layout PASS with errors 0 and the baseline's seven notices unchanged, the model-fidelity census reading the four standing (78 models, 93 SVGs, reuse 0), every files entry resolving, and rendered readings of all four meshes and SVGs inspected. No row moves in this act. Settled face after this act: standing whole 553 unique (open 310, implemented-unverified 175, closed-verified 64, closed-other 4), closed residue lines 21, all-time total 574; standing whole plus residues equals the all-time total.

Maintenance entry (2026-12-25, catalog-cures-nomenclature carriage; lane record on workbench todo catalog-cures-nomenclature): the catalog cures tranche A act (act record webapp-loop/catalog-cures-nomenclature-2026-12-25.md; landed on dev at 9b3ed63, one commit rebased over the tranche B1 landing) is carried. The act worked the supplier-catalog census working list whole (Segment D identified, 118 register entries: common 68, motor-t 50) and completed the nomenclature of 98: 96 restated with at least one value a source of record establishes (38 NSNs, the manufacturer's CAGE on all 96, 14 part numbers pinned new, the Plews drip-pan model named on the SL3-KIT-DRIP rows), and 2 already complete with no write owed (the WIX rows CL9-SPARE-09 and CL9-SPARE-21). 20 stand left with their grounds recorded in the act record: the Fluke 87V and Mitutoyo NSNs (competing ties; a supplier claim contradicted by its own federal record), the CDI torque wrench whole (its only exact-part-number NSN tie standing under another company's CAGE), the ESCO stands whole (no source ties the Brooksville company), the Justrite and Pelican NSNs (a reference-document entry; configuration ambiguity), the GMTK rows' CAGE (the standing NSN's references not including the register's part number and spanning multiple CAGEs), the Vidmar cabinets (family-grade identification only; their records-DB placeholder part number restated to the seed's standing absence as a form cure riding the act), the Loctite NSNs, the Permatex 81158 CAGE and NSN (two co-equal CAGEs), the DOT 5 rows whole (the NSNs established only by package, no package recorded; the census's Permatex identification corrected on the act record), the MAT203 NSN (the manufacturer's listed NSN cancelled, a second attaching), and the Crosby assemblies' part number and NSN. The records-DB placeholder part-number forms restate to the seeds' standing values whole (500-196-30-ref, 1650-REF, VSC-REF). Both records packs restated in the standing form: common pack_id a74dea92 (parent 5dbbc55d), motor-t pack_id 2ad497ed (parent 2e511ac4); seed verified_nsn_lines restated (common 4 to 24, motor-t 391 to 409). The census-unmatched non-military entries (22) were re-searched against Grainger and Uline under the governing rule and stand not found at both, their outcomes recorded in the act record; the 5 unmatched eaf entries are military system parts outside the rule. Verification: the seed and records diffs exact against the pre-act state (no row or field outside the cures moved), the population re-read against the census list whole, test:db and manifest parity PASS and test:unit 209 of 209 on the landed tree; the full gate runs at the union point. No row moves in this act. Settled face after this act: standing whole 553 unique (open 310, implemented-unverified 175, closed-verified 64, closed-other 4), closed residue lines 21, all-time total 574; standing whole plus residues equals the all-time total.

Maintenance entry (2026-12-25, catalog-cures-proxy-rebuilds carriage; lane record on workbench todo catalog-cures-proxy-rebuilds): tranche B of the supplier-catalog cure programme (act record webapp-loop/catalog-cures-proxy-rebuilds-2026-12-25.md) is carried. Of the census's 152 Segment A proxy-grade entries, the four banding tools already stood rebuilt under the banding-tools act (dev 77e6503); this act rebuilt the remaining 148 family by family from their supplier catalog references under the owner's governing rule (a non-specific item's form is its Grainger or Uline catalog form; the banding act is the form precedent), landing in four tranches on dev: B1 generic-structures at 717244a (20 families), B2 common at fece6fb (57 entries: 6 barriers, 11 Q5 archetypes, 40 MT-TOOL variants), B3 eaf at 77f683e (65 rebuilt), B4 motor-t at 8e89676 (5 bay installations). Coverage stands 148 of 148: 147 rebuilt and PAR-08-2 standing under its declared supersession by BND-FEEDWHEEL-TENSIONER from the banding act. Every rebuilt record keeps its honest grade (provisional_proxy, dimensional_claim false); no catalog image was ingested and no nomenclature was invented. Declared supersessions and cures inside the act: the jersey barrier's form superseded from the standing precast-concrete FHWA form to the census-identified Uline plastic jersey barrier line (dimensions restated 1.829 x 1.067 x 0.610 m, asset_id retained for binding stability); STR-SPILL-PALLET dimensions restated to the published Uline H-4034 values (1.245 x 0.279 x 1.245 m); the traffic drum restated to the published Uline H-4463 dimensions; the CAB and LIFT spec records' height/depth axis swap against their own meshes cured by restatement; the Q5 archetypes' empty required_subassemblies filled from the rebuilt meshes; the common tool specs' repo-internal reference ids replaced by the supplier references. Placements, bindings, files[] and asset zips restated whole per pack as each tranche landed; the generic-structures and motor-t asset zips' pack_ids stand regenerated on the repository builder derivation, their standing lane and ingest derivations being unrecoverable by any tested serialization, as the act record states. The motor-t records pack stands restated through the records line (pack_id b6320ff2caf706fe45151a936b6ad0149faf41db39f2d23824b376a689cd082f, parent 2ad497edce3dce8859f1cd5b0ce17d2dc273ba20fa59bf8ddd53b9f794975db1, the nomenclature act's pack) with the ten rebuilt asset rows and a chained pack_lineage entry. Verification per tranche: the pack-layout scanner passes with the standing notices only and the model-fidelity census reads 0 on every measure over each rebuilt pack. No row moves in this act. Settled face after this act: standing whole 553 unique (open 310, implemented-unverified 175, closed-verified 64, closed-other 4), closed residue lines 21, all-time total 574; standing whole plus residues equals the all-time total.
Maintenance entry (2026-12-25, catalog-cures-first-models carriage; lane record on workbench todo catalog-cures-first-models): tranche C of the supplier-catalog cure programme (act record webapp-loop/catalog-cures-first-models-2026-12-25.md) is carried. The census working list's 70 identified no-model entries stand cured, 69 closed and 1 left with grounds. Twelve generic-structures families authored once per family from their catalog anchors at provisional_proxy with dimensional_claim false (STR-LOCKER at the Uline H-7808 form, STR-SHELF, STR-CONT-ISO, STR-CRATE, STR-KIT-CASE, STR-TOOL-CAB, STR-SHADOW-BRD, STR-DRUM-55, STR-FUEL-CAN, STR-WORK-BENCH, STR-BOOKSHELF, STR-CHAIR), standing in the QA-spec single-form state of pack-asset-layout section 12 with files grouped by sub-family (the flat homes stand at the directory cap; no param source stands for them, the STR-SHELF param form being barred by pack-layout section 4's slug-prefix claim on STR-SHELF-LIGHT's renditions, its file slug str-shelf-steel). The common pack gains a tool-cabinets class in the barrier form: TCAB-DRAWER-BANK (Uline H-8421 form), TCAB-RED-950 (the settled Snap-on KRA4107FPBO pick, without wheels), TCAB-PORTABLE-TOOLBOX. In the eaf pack, asset records and depicts mappings in the standing forms close 47 of the 52 overlay coverage gaps in both media-mappings.json and spatial-overlay.json (the Grey Shelf positions and Grey Box to the standing eaf shelf assets, the GM kit locations to the GM station cabinets, TB2 and TB3 to the drawer bank, the F70 containers to STR-CONT-ISO, the DCP cases and the Pelican 1720 to STR-KIT-CASE, the PPE crates to STR-CRATE, the machine bolt to FST-HEX-BOLT, the loose toolboxes to the portable toolbox, and the GM kits' Leatherman multi-tools to a new grey-shelf-misc family ITM-LEATHERMAN-MULTITOOL); the 5 remaining gaps are military systems outside the owner's rule (ILBE, M31, Twin Disc, ESCO) and the VIPIR kit location LOC-017, the one identified entry left with grounds. In the map composition (both standing copies), BAY-31's locker is claimed at the catalog form: instance locker-bay31 at [41.0, 0, -1] flush against the HAZ instance, binding BND-LOCKER-BAY31, counts restated (bound 131, instances 200, nodes 17 bound and 25 dispositioned), and the VIPIR-L204 fit result recorded on the node: at catalog dimensions the L204 fits in no orientation, its 0.675 m depth exceeding the locker's 0.4572 m exterior depth by 0.215 m, the superseded 60x36x72 in envelope's fit claim struck from the label and note; the tool-cabinet, table, shelf and chair fixtures' grounds restate to name the standing family models with their instances unclaimed. The act landed on dev in three commits (C1 5e6a14a, C2 b171668, C3 b76e62b), each rebased over the sibling tranches landing in the same window and ls-remote verified; every pack restatement verifies whole (files entries, class-manifest bindings, zip member hashes, pack_id under the standard derivation), and the generic restatement recomputed the 81 structure-manifest bindings tranche B1 had landed unrestated, the common restatement the seed entry tranche A left stale, and the eaf restatement four grey-shelf-misc bindings. Verification per tranche: pack-layout PASS errors 0 with the standing seven notices, pack-completeness PASS 0 errors, the model-fidelity census reading no template reuse over the rebuilt packs (generic 32 models, common 91, eaf 79). No row moves in this act. Settled face after this act: standing whole 553 unique (open 310, implemented-unverified 175, closed-verified 64, closed-other 4), closed residue lines 21, all-time total 574; standing whole plus residues equals the all-time total.
Maintenance entry (2026-12-25, mobile-surface-census supplement carriage; lane record on workbench todo mobile-surface-census): the census supplement (act record webapp-loop/mobile-surface-census-2026-12-25.md, its Supplement section) discharges the three sets the census carriage left unexercised. The A-standalone 390 states set stands captured whole (18 cells: the shell switch-act and 17 surface defaults) on a corrected mount: the standing last-leg drive's own mount was convicted in the act (its row search clicked the Common row's Switch and its mount test passed on the pill's items text, so its captures stood on the common pack), a corrected drive verified the mount on the pill's motor-t identity, and the media and plates cells, whose screenshots died silently in both drives, were re-captured by a population-wait probe; every standing capture carries the motor-t header (612 items) with zero page errors. The media fixup retry is restated on its reconciliation (its scrolled and act captures standing; its default never overwrote the act pass's file and its detail file never landed, the silent-failure pattern's third instance; the detail cell cured by an unsilenced long-timeout probe, its form graded whole, the plate image's absence in that capture recorded as an observation with a load-timing ground not excluded and no conviction). The 360 mounted fixup is restated on its 13 cells (its 3 shot-bearing cells graded; the mounted-context readings agree with the pass of record). No new row arises from the supplement and no state moves. One annotation is carried onto a standing row: RP-335 (its population extended by the Media viewer's 28-wide toolbar buttons in the standalone State A captures). Read on the standalone form and recorded without a move: RP-311 verified (the Home index's first card blank carrying only its count), RP-313 verified (the compact bar carries the pack title only), RP-314's standalone reading re-confirmed (the token head at the standalone panel), RP-312 not reproducing (the MMP card dates wrap whole; its desktop-width scope stands as filed); RP-326, RP-328, RP-329, RP-332, RP-333, RP-334, and RP-337 each verify on the standalone form under their standing classes. Settled face after this act: standing whole 553 unique (open 310, implemented-unverified 175, closed-verified 64, closed-other 4), closed residue lines 21, all-time total 574; standing whole plus residues equals the all-time total.
