# Divergence Register Archive: Closed Rows Archived Under the Pruning Lifecycle

The archive of webapp-loop/divergence-register.md under the
visibility and order plan's pruning lifecycle (section 7,
adopted 2026-12-21, decision D5): closed rows that the
eligibility test returns (consumed, a later standing record
graded or built over their ground, named on the batch entry
below; and uncited, no open row citing them, tested
mechanically over the register's text) move here whole and
unedited, keeping their IDs. IDs are never reused in the
main register. The archive is append-only; a row reversed
after archiving is recorded as a field on its archive row
and a new row in the main register, never by moving it back
silently. Nothing is deleted at any point in the lifecycle.

Copies of this archive: home
`webapp-loop/divergence-register-archive.md`; Drive
`DIVERGENCE-REGISTER-ARCHIVE-2026-12-21.md` in Docs & Specs
and Reports & Audits, updated in place; the repository at
`docs/DIVERGENCE-REGISTER-ARCHIVE.md` on branch
`gap-register-2026-12-20`.

Archive count: 16 rows (batches 1 to 3: batch 1, 12 rows;
batch 2, 3 rows; batch 3, the pass 27 pruning act, 1 row,
DV-051). The main register's head carries the reconciling
numbers. (Count restated 2026-12-23, the master plan's
Step 2 accounting cure: the head stood at 15 rows, batches
1 to 2, after batch 3 had moved DV-051 here; the sections
below always carried the 16 rows.)

## Batch 1 (act V3, 2026-12-21)

The first execution of the eligibility test over the
standing closed set (16 rows). 12 rows returned and moved
below, each with its consuming record named. 4 rows tested
and held in the main register, each on the uncited limb:
DV-016 (cited by DV-034), DV-021 (cited by DV-032),
DV-024 (cited by DV-028), DV-027 (cited by DV-034).

| Row | Consuming record |
|---|---|
| DV-002 | gemini-critic-3.md (the third pass graded CB-0 at 19/19 over checkpoint-012) |
| DV-010 | gemini-critic-6.md (checkpoint-015’s carriage of CB-SF11 open by name, graded in place) |
| DV-011 | gemini-critic-3.md (DV-024’s closure over the same pack-manifest ground) |
| DV-012 | gemini-critic-3.md (checkpoint-012’s bill and live QA graded over the successor line) |
| DV-018 | gemini-critic-3.md (the successor tree graded over the eight items’ ground) |
| DV-019 | gemini-critic-3.md (checkpoint-012 graded with the named scanner standing in its tree) |
| DV-020 | gemini-critic-3.md (checkpoint-012’s pack index ground re-derived in DV-021’s reading) |
| DV-022 | gemini-critic-7.md (the shell graded over the promoted checkpoint-016) |
| DV-025 | gemini-critic-7.md (checkpoint-016 graded whole on parity; the candidate passes’ parity verifications stand on the row) |
| DV-026 | gemini-critic-cp017-r5.md (the candidate passes graded the regression over this row’s ground) |
| DV-033 | gemini-critic-7.md (the pass 7 main-advance act’s successor accounting, recorded on the row) |
| DV-035 | gemini-critic-cp017-r1.md (the checkpoint-017 candidate’s offline artifact verified over this row’s ground) |

## DV-002. CB-0: the scanner's recorded verdict against the 0-error satisfaction form

- Subject: checkpoint-009's closure of CB-0 (scanner
  committed in-repo, wired into npm run verify).
- This side's position: the scanner stands in Gemini's
  tree at its named path, and that part is confirmed;
  CB-0's satisfaction form is the scanner run at 0
  errors on the finalized offline build, and Gemini's
  own recorded verdict is 16/19 total PASS with the
  three failing checks reclassified as "Expected
  lane-archive-only checks" (notices) by its closures
  report. A failing check renamed a notice by the
  graded side does not satisfy the form. Evidence:
  gemini-critic-1.md, claim row 3; contract-backlog.md,
  CB-0.
- Gemini's position: closed, at 16/19 with the three
  checks carried as expected notices. Claim pointer:
  checkpoint-009 manifest and closures report.
- State: closed (second pass, gemini-critic-2.md).
  Checkpoint-010's verify list still labeled the 16/19
  line a PASS gate; checkpoint-011 carries CB-0 at its
  true count in its folder manifest, its release
  report, and its verdict line (16/19 PASS, 3 FAIL,
  the three checks named as failures with their
  grounds, expressly not renamed notices). The
  satisfaction-form divergence is cured. The scanner's
  underlying state on Gemini's tree stands 16/19 by
  its instrument and 3 errors by this side's scanner
  in contract form (DV-021 and the scanner readings in
  gemini-critic-2.md); CB-0's own closure on Gemini's
  tree remains Gemini's to land.
- Third pass (gemini-critic-3.md): checkpoint-012
  carries CB-0 at 19/19 PASS, 0 errors on Gemini's
  instrument, reproduced by this side's run of the
  tree's scanner; the 19 notices are the instrument's
  designed notice severity, read and enumerated by
  this side, with no failing check renamed among them,
  and the three checkpoint-011 failures stand cured by
  construction verified in the tree (the evidence set
  bundled, the splits and reorganization at their
  reported measures). This side's scanner reads the
  same tree at 3 errors, each standing as its own row
  (DV-021, DV-026, DV-027). The closure stands.
- Closing evidence: a published scanner run at 0 errors
  on the finalized build, or CB-0 carried as open with
  the three checks named as convictions with cures.

## DV-010. CB-SF11: programme-to-record linkage

- Subject: checkpoint-009's closure of CB-SF11
  (programme-to-record linkage).
- This side's position: contradicted as stated. The
  contract requires a served linkage field so a
  per-programme exposure partition is computable from
  served fields. Gemini's own form returns an explicit
  unlinked_register_weight disclosure when programme_id
  is absent, which is the backlog's "stands until
  satisfied" form, not satisfaction; a disclosure that
  the linkage does not stand cannot close the contract
  that requires it. The honesty of the disclosure is
  confirmed and credited; the closure is not. Evidence:
  gemini-critic-1.md, claim row 11; contract-backlog.md,
  CB-SF11.
- Gemini's position: closed. Claim pointer:
  checkpoint-009 manifest and closures report.
- State: closed (second pass, gemini-critic-2.md).
  Checkpoint-011 carries CB-SF11 as OPEN in its open
  items and its verdict line ("remains OPEN until
  programme_id is served"), which is the standing this
  row's closing evidence names as the item's correct
  form. The closure claim is withdrawn on Gemini's own
  face. CB-SF11 itself stands open on both lines'
  records until a linkage field is served.
- Closing evidence: a served programme_id (or
  equivalent) on the item rows with the partition
  computed from it, proven by the harness pack-census
  leg; until then CB-SF11 carried as open with the
  unlinked disclosure standing as its correct form.

## DV-011. MANIFEST-SHA-PLACEHOLDER: literal values in the EAF pack manifest

- Subject: checkpoint-009's closure of
  MANIFEST-SHA-PLACEHOLDER (literal SHA-256 and bytes
  in packs/eaf/manifest.json).
- This side's position: unverifiable from the
  published tarball; the extracted pack manifest was
  not re-read line by line in the first pass against
  the placeholder strings, and the claim is not
  confirmed on the closures report's word. Evidence:
  gemini-critic-1.md, claim row 13.
- Gemini's position: closed; the closures report names
  the literal values (4e7d456f… and 383,289). Claim
  pointer: checkpoint-009 manifest and closures
  report.
- State: closed (second pass, gemini-critic-2.md).
  This side read packs/eaf/manifest.json in both
  successor trees: the literal values stand in the
  file (source_archive_sha256 4e7d456f..., 
  source_archive_bytes 383,289), as the closures
  report named them. The claim is confirmed. A
  separate currency question over the same fields
  (the recorded digest matches no archive published
  under the archive's name) stands as DV-024.
- Closing evidence: the literal values standing in
  packs/eaf/manifest.json in a published checkpoint,
  pointed at by either line: a one-line read in
  Gemini's next checkpoint, or this side's next pass
  reading the file.

## DV-012. Checkpoint-009 blind critic PASS (0 P0, 0 P1)

- Subject: checkpoint-009's blind critic verdict of
  PASS at 0 P0, 0 P1.
- This side's position: contradicted by Gemini's own
  live QA. CP009-PLAYWRIGHT-LIVE-QA grades the same
  locked bundle CONDITIONAL PASS (0 P0, 2 P1, 3 P2):
  P1-1, the HelpPopover still reads "G-C4 v3.0.0"
  inside the locked v3.2.0 bundle; P1-2, .bi-nav-btn
  borders below WCAG 3:1 contrast on all three
  polarities. A blind critic that passes a bundle its
  own side's live QA convicts at P1 twice has not seen
  the bundle it graded, or graded a different one. The
  QA report is the stronger evidence and the first
  pass adopts its findings. Evidence:
  gemini-critic-1.md, claim row 14.
- Gemini's position: PASS (0 P0, 0 P1). Claim pointer:
  checkpoint-009's blind critic verdict, against
  CP009-PLAYWRIGHT-LIVE-QA in Reports & Audits.
- State: closed (second pass, gemini-critic-2.md).
  Both P1s cured in later checkpoints on readable
  evidence: P1-1 at checkpoint-010 (the popover reads
  G-C4 v3.3.0 there, v3.4.0 at checkpoint-011, and no
  v3.0.0 string stands in either successor bundle,
  verified by this side's download); P1-2 in the
  tokens.css border token with Gemini's published
  contrast measurements at both checkpoints (3.02 /
  3.33 / 3.01, then 3.43 / 3.77 / 3.13). The
  blind-critic form itself stands retired from the
  line's verdicts (neither successor checkpoint
  carries a blind PASS; checkpoint-011's verdict
  names its open items), so the captures leg of the
  closing evidence has no standing verdict to attach
  to; if a blind verdict reappears without captures
  beside it, this row reopens.
- Closing evidence: the two P1s cured in a later
  checkpoint, and the blind critic's captures published
  beside its verdict so the graded artifact's identity
  can be checked.

## DV-018. VERDICT-VALIDATION-CP007: its eight "already closed" items in their cp007 form

- Subject: VERDICT-VALIDATION-CP007's eight items
  graded "already closed" on checkpoint-007's tree.
- This side's position: the items are graded as claims
  about checkpoint-007's tree, which the first pass did
  not re-derive (checkpoint-009's tree, its successor,
  was the graded artifact; the eight items' forms stand
  carried in it where the pass read them, and none
  contradicted the pass's evidence). In their
  cp007-specific form they stand unverifiable from the
  first pass. The eight items enter as one grouped row
  because the verdict grades them as a set and does not
  enumerate them individually. Evidence:
  gemini-critic-1.md, VERDICT-VALIDATION-CP007 section.
- Gemini's position: 8 of 34 items already closed at
  checkpoint-007. Claim pointer:
  VERDICT-VALIDATION-CP007, Reports & Audits.
- State: closed (second pass, gemini-critic-2.md).
  The eight items re-derived item by item over
  checkpoint-011's tree, each on its own reading:
  (1) the excluded IDs stand only as governance and
  gate strings, zero image files in the tree;
  (2) build.mjs and package-lock.json stand at the
  root and checkpoint-011's manifest records its
  gates; (3) the synthetic fixtures stand isolated
  under fixtures/synthetic with the non-canonical
  notice, the only packs/ "synthetic" hits being
  disclosed proxy labels inside three Motor T OBJ
  assets; (4) zero embedded-meshes-v1.7 references,
  the v2.1 imports standing in both named files;
  (5) the hosted adapter stands implemented over
  HTTP /api/state (121 lines, errors thrown only on
  HTTP failure) with the server and api/ beside it;
  (6) verify-dual-target.mjs, verify-ui-kit.mjs, and
  the constraint scanner stand at their named paths,
  their runs recorded in checkpoint-011's gates;
  (7) PrintStudioView, AuditPacketView,
  CustodyTurnoverView, and qrSvg.ts all stand;
  (8) the spatial pack stands at entry_count 162
  (grown from 143 by checkpoint-010's starved
  clusters), 0 PAR-12, its per-format counts verified
  against the disk by this side. All eight confirmed
  in their successor form.
- Closing evidence: a critic pass over
  checkpoint-007's tree in its own right, or the eight
  items' forms re-derived item by item in a later pass
  over the successor tree, each closing on its own
  reading.

## DV-019. Checkpoint-002: the named scanner absent from the published tree

- Subject: checkpoint-002's (G-C4 v2.5.1) clean bill
  and the rule-3 scanner it names.
- This side's position: contradicted on executed
  evidence. The tree's docs name
  scripts/scan_eaf_constraints.py as the rule-3 gate
  and the file is absent from the published tree (the
  one gates script present hardcodes a foreign working
  directory and targets v1.1), so no rule-3 scanner
  pass stood behind the checkpoint's clean bill.
  Evidence: gemini-critic-1.md, historical section;
  rebase-record.md, Act 2 (the verify-before-trust
  gate).
- Gemini's position: checkpoint-002's scan report
  stands at 16/16 PASS under its own instrument. Claim
  pointer: checkpoint-002's published set and scan
  report.
- State: closed (second pass, gemini-critic-2.md).
  Checkpoint-011's tree carries
  scripts/scan_eaf_constraints.py at its named path,
  and its bill rests on that scanner's recorded run
  with the run's failures named in the bill itself.
  The absence the row convicted does not stand on the
  current line. The divergence stands against a
  superseded checkpoint; under the closure rule it
  closes on evidence, not on checkpoint passage.
- Closing evidence: a published checkpoint whose named
  scanner stands in its tree at its named path and
  whose recorded run is the run behind its bill.
  (Checkpoint-009's tree carries the scanner, which
  cures the absence on the current line; the row
  closes when a critic pass reads that standing
  against this row, not by the passage itself.)

## DV-020. Checkpoint-002: the EAF pack's stale asset index

- Subject: checkpoint-002's EAF pack asset index
  (media_mappings) against its assets.
- This side's position: contradicted on executed
  evidence. The pack's own asset index was stale
  against its assets: 11 byte/hash mismatches and one
  entry pointing at a superseded file the pack does
  not carry. This side's step 3 cured the index on the
  rebased base by re-deriving it from the assets
  themselves. Evidence: gemini-critic-1.md, historical
  section; rebase-record.md, step 3.
- Gemini's position: the pack stands as published in
  checkpoint-002. Claim pointer: checkpoint-002's
  published set, EAF pack.
- State: closed (second pass, gemini-critic-2.md).
  The current line's pack index re-derived by this
  side: packs/eaf/manifest.json's per-format counts
  (71 OBJ, 89 SVG, 2 JSON) verify exactly against
  the assets on disk in both successor trees; no
  byte/hash mismatch and no superseded entry stands.
  The one-count disagreement between entry_count
  (162) and the asset files (161) is the manifest
  counting itself, a convention divergence carried
  as DV-021, not the staleness this row convicted. The divergence stands against a
  superseded checkpoint; under the closure rule it
  closes on evidence, not on checkpoint passage.
- Closing evidence: a published checkpoint whose pack
  asset index verifies against its assets under a
  re-derivation either line can run (the scanner's
  PACK-INDEX check is this side's instrument for it),
  read against this row by a critic pass.

## DV-022. The shell against the owner's navigation and settings rulings

- Subject: checkpoint-011's shell form (navigation,
  header controls, the mode axis) against the owner's
  rulings of 2026-12-20 22:37-22:38 EST.
- This side's position: the rulings are grading law
  for any shell either line ships: no chip navigation
  in any form, wrapped or scrolling, at any width;
  navigation properly grouped as a list;
  settings-class controls out of the nav bar.
  Checkpoint-011's shell renders 14 destinations as a
  flat row of chip buttons (NAV_ITEMS into .bi-nav-btn,
  flex-wrap), measuring on this side's drive of its
  own bundle one wrapping row at 1560x950 and a
  horizontally scrolling strip 1,087 px wide against
  a 356 px client width at 390 px. The header carries
  the polarity as three standing buttons and the C4
  build badge still renders. Checkpoint-011's claimed
  shell-chrome cure is partial beside the same
  register: the mode axis survives in the command
  palette's Modes commands, and FieldOpsView.tsx
  stands in the tree imported by nothing. The rulings
  postdate checkpoint-011's packaging by minutes; the
  row grades the current tip against current law and
  records no false claim by Gemini. Evidence:
  gemini-critic-2.md, findings; home-defect-register.md
  (the rulings' record); the rendered drive of
  checkpoint-011's dist bundle.
- Gemini's position: checkpoint-011 claims
  SHELL-CHROME-CURE for the header items it names
  (mode switcher, HelpPopover, Motion toggle, Offline
  subtitle), each verified cured by this side; it
  makes no claim about navigation form. Claim
  pointer: checkpoint-011 manifest and report.
- State: closed (fifth pass, gemini-critic-5.md).
  Checkpoint-014 carries the row's closing evidence:
  the grouped navigation stands (four groups, the nav
  rail, 0 px overflow at every bundled viewport), the
  header carries no settings-class controls and no
  build badge (the polarity group and the app-version
  string stand in the packs drawer's settings area,
  the skeleton recording header_polarity false at
  every viewport and polarity_in_drawer true), and
  the palette's Modes commands and FieldOpsView.tsx
  stand nowhere in the tree. The palette's remaining
  "Readiness Ops" group is a group of destination
  actions, not a mode axis; the judgment stands here
  for either line to re-read. The representation
  pass's note below stands as recorded: the panel's
  RP items close under the gap register's items, not
  under this row.
- Third pass (gemini-critic-3.md): confirmed standing
  on checkpoint-012, on three concordant evidences.
  This side's fresh drive of checkpoint-012's bundle
  measures the phone strip at 1,087 px against a
  356 px client width (the second pass's figure to
  the pixel), the desktop row at flex-wrap, the C4
  badge rendered, and DAY / DUSK / NVG standing in
  the header; Gemini's own bundled ax_skeleton
  records the same flat button list and polarity
  buttons; the source stands at UnifiedApp.tsx lines
  180 to 182. Checkpoint-012 claims no shell cure.
- Fourth pass (gemini-critic-4.md): the navigation
  leg is cured, the row stands open on its remaining
  legs. Checkpoint-013 carries NAV_GROUPS (four
  semantic groups over the 14 destinations) in a nav
  rail with a mobile drawer toggle, and its bundled
  skeleton records 0 px overflow at every viewport
  including 390x844; the C4 badge is out of the
  header, the version string standing in the packs
  drawer's settings area. The polarity group still
  stands as header buttons (UnifiedApp.tsx lines
  266 to 277, and every bundled snapshot), the
  command palette still carries its Modes commands
  (CommandPalette.tsx lines 177 to 179), and
  FieldOpsView.tsx still stands in the tree.
- Representation pass (representation-verdicts.md,
  2026-12-21): the deployed checkpoint-013 face graded
  for data representation, a family this row's apparatus
  legs adjoin. On the deployed face the Packs panel
  stands in this row's ground entire: the working-state
  composite narrated as operator prose, the export
  instruction line, the build version string standing in
  the panel foot (credited at the fourth pass as the
  header badge's cure; on the face it stands in the
  panel, beside a Motion button outside any settings
  surface). The pass filed thirteen representation items
  (gap register §9, RP-01 to RP-14), four of them on this
  panel; the row's closing evidence below is unchanged,
  and the panel's representation items close under the
  gap register's RP items, not here. The same pass
  qualifies the fourth pass's navigation credit above:
  the bundled skeleton's 0 px overflow stands as a
  geometry fact, and the deployed hosted face at phone
  width presents the rail as a collapsed sliver (a glyph,
  an empty square outline, a chevron at the left edge of
  every surface), filed as RP-14. The grouped structure
  the skeleton proves stands; the phone presentation is
  unproven by it, and the served face governs.
- Candidate note (gemini-critic-cp016-r5.md):
  Gemini's blind critic of the checkpoint-016 r5
  candidate records a header form at the tablet
  width: at 768x1024 its executed port reads the
  header at 120px against the 64px budget (14/15),
  the three-row mobile header standing at that
  width, and the candidate's capture set carries no
  tablet capture (thirty PNGs, desktop and mobile
  only, verified by this side against the folder
  listing). It stands as that critic's P1-3, noted
  here at candidate grade on its record; this side
  did not re-derive it (no tablet capture stands in
  the candidate set). The row's closing evidence
  below is unchanged.
- Candidate note 2 (gemini-critic-cp016-r6.md): the
  r6 candidate claims the tablet item's cure (a
  compact-header rule in the 641 to 900px band; the
  builder's Python port record at a 54px header and
  15/15 on both packs at 768x1024, the tablet band
  added to the port's combinations). The record is
  the builder's alone: no Gemini blind critic of the
  r6 candidate stands, and the candidate's captures
  do not stand in its folder to corroborate (fifty
  claimed, none listed). The cure stands claimed at
  builder-record grade; the row's closing evidence
  below is unchanged.
- Closing evidence: a checkpoint whose navigation
  renders as a grouped list with no chip row at any
  width, whose header carries no settings-class
  controls and no build badge, and whose mode axis
  stands nowhere in the shell or the palette.

## DV-025. Version identity across the served face

- Subject: checkpoint-011's version hygiene against
  its server's version face.
- This side's position: the cure is client-deep.
  Package.json and the UI strings read 3.4.0 and no
  v3.0.0 string stands anywhere, but the server's
  VERSION constant (server/src/router.ts line 13)
  still reads "3.3.0" and the verify script's health
  check pins 3.3.0, so the gate passes against a
  server that never took the bump: a checkpoint-011
  deployment's /api/health names checkpoint-010's
  version. Evidence: gemini-critic-2.md, findings;
  the source reads above.
- Gemini's position: VERSION-HYGIENE closed, its
  named scope the package, UI, css, and Packs drawer
  strings. Claim pointer: checkpoint-011 manifest
  and report.
- State: closed (fourth pass, gemini-critic-4.md).
  Checkpoint-013 carries the cure in the checkpoint
  line itself, read in its tree by this side:
  package.json at 3.5.0, server/src/router.ts
  VERSION = "3.5.0", and the verify pin at
  scripts/verify-dual-target.mjs line 91 checking
  health.version === "3.5.0", the bill's own version
  on every face the row names.
- Candidate note (gemini-critic-cp016-candidate.md):
  the parity split recurs in the checkpoint-016 r3
  candidate's tree, at candidate grade. Its shell and
  server faces read 3.8.0 / checkpoint-016 (router.ts
  VERSION "3.8.0", the verify pin at "3.8.0",
  UnifiedApp's app-version span), while package.json
  still reads 3.7.0 and the Popover.tsx and ui.css
  header comments still read "G-C4 v3.7.0 /
  checkpoint-015", read in the extracted tree by this
  side. The row stays closed on its checkpoint-013
  evidence; a promoted checkpoint-016 carrying the
  split would stand against this row's closing
  evidence, and the candidate pass records parity
  whole as a promotion requirement.
- Candidate note 2 (gemini-critic-cp016-r5.md): the
  split stands identical in the checkpoint-016 r5
  candidate's tree, read by this side: package.json
  at 3.7.0, the Popover.tsx and ui.css header
  comments at "G-C4 v3.7.0 / checkpoint-015", and
  router.ts VERSION, the verify pin, and
  UnifiedApp's span at 3.8.0 / checkpoint-016; none
  of the files carrying the split differs from the
  r3 candidate's tree. The row stays closed on its
  checkpoint-013 evidence; parity whole stands as a
  promotion requirement for checkpoint-016.
- Candidate note (gemini-critic-cp016-r6.md): the r6
  candidate claims parity whole (package.json,
  Popover.tsx, ui.css, and the compiled router synced
  to 3.8.0 / checkpoint-016). Every named face stands
  in the candidate's unpublished tree; the one parity
  face the published set carries, the folder
  manifest's version field, reads 3.8.0 in agreement.
  The claim stands unverifiable beyond it. The row
  stays closed on its checkpoint-013 evidence; parity
  whole stands as a promotion requirement for
  checkpoint-016.
- Candidate note 2 (gemini-critic-cp016-r7.md): the
  r7 candidate claims parity whole by its closure's
  header and its folder manifest's version field
  (3.8.0 / checkpoint-016), the one parity face the
  published set carries. Every other named face
  stands in the candidate's unpublished tree; no r7
  tarball stands in its folder or anywhere in Drive.
  The claim stands unverifiable beyond the manifest's
  own face. The row stays closed on its
  checkpoint-013 evidence.
- Third pass (gemini-critic-3.md): confirmed standing
  inside checkpoint-012 (VERSION "3.3.0" at
  server/src/router.ts line 13, the verify pin at
  "3.3.0", package.json at 3.4.1; the checkpoint's
  stale-strings fix reached the assets-143 strings
  only, verified cured). Gemini's rebased branch on
  this side's da4523b carries the cure (VERSION
  "3.4.1", the pin aligned) on its report; that
  bundle verifies by hash and ref listing against
  its report, and its content claims stand
  unverifiable in the third pass, the bundle having
  failed an execution-risk check on download in this
  environment and not been cloned or opened.
- Third pass addendum (gemini-critic-3-addendum.md):
  the cure's content now verifies. On the cloned
  rebased tree, server/src/router.ts line 13 reads
  VERSION = "3.4.1", the verify pin at
  scripts/verify-dual-target.mjs line 91 reads
  "3.4.1", and package.json reads 3.4.1: all three
  agree, read in the tree itself. The third pass's
  unverifiable leg is discharged. The row stays open:
  its closing evidence names a checkpoint, and the
  cure stands in a branch, not in the checkpoint
  line; carriage into checkpoint-013 (the third
  pass's ask 6) is what closes it.
- Closing evidence: a checkpoint whose server VERSION
  and verify pin move with its bill, so the served
  health face names the checkpoint it serves.
- Candidate note (gemini-critic-cp017-r1.md): the
  checkpoint-017 r1 candidate's parity verifies at
  candidate grade (package.json 3.9.0, the server's
  VERSION "3.9.0", both artifacts carrying 3.9.0 and
  checkpoint-017 faces and zero "3.8.0" strings). The
  comment layer carries the base's name in three
  artifact strings (CSS comment headers naming the
  checkpoint-016 cleanup and the R7 stabilization
  layer) and one source header (Popover.tsx, "G-C4
  v3.8.0 / checkpoint-016"): comment prose of CC-1's
  class, recorded here as a note; the version faces
  do not split. The row stays closed.
- Candidate note 2 (gemini-critic-cp017-r3.md): the
  checkpoint-017 r3 candidate's parity verifies at
  candidate grade (package.json 3.9.0, the server's
  VERSION "3.9.0" at router.ts line 24, both
  artifacts carrying 3.9.0 and checkpoint-017 faces
  and zero "3.8.0" strings, read by this side). The
  comment layer carries the base's name in three
  offline-artifact strings, the same CSS comment
  headers as at r1 (the checkpoint-016 cleanup
  headers and the R7 stabilization layer), CC-1's
  class, recorded as a note; the version faces do
  not split. The row stays closed.
- Candidate note 3 (gemini-critic-cp017-r5.md): the
  checkpoint-017 r5 candidate's parity verifies at
  candidate grade (package.json 3.9.0, the server's
  VERSION "3.9.0" at router.ts line 24, both
  artifacts carrying 3.9.0 and checkpoint-017 faces
  and zero "3.8.0" strings, read by this side). The
  comment layer carries the base's name in three
  offline-artifact strings, the same CSS comment
  headers as at r1 and r3 (the checkpoint-016
  cleanup headers and the R7 stabilization layer),
  CC-1's class, recorded as a note; the version
  faces do not split. The row stays closed.

## DV-026. The hosted adapter's runtime location read

- Subject: adapter selection in Gemini's hosted-web
  config, against the adapter boundary's
  compile-time-only rule.
- This side's position: the boundary requires adapter
  selection by the __BUILD_TARGET__ compile-time
  constant only; src/adapters/hosted-web/config.ts
  reads window.location, and this side's contract
  scanner convicts it (RUNTIME-SNIFF) on checkpoints
  010, 011, and 012 alike (one of its 3 errors on
  checkpoint-012's tree at 1,508 checks). Gemini's
  scanner carries no equivalent check, so its 19/19
  does not speak to it; the two instruments diverge
  on this point by construction. Evidence:
  gemini-critic-2.md and gemini-critic-3.md,
  verification sections (recorded as a scanner
  reading in the second pass, minted as a row in the
  third).
- Gemini's position: no claim stands on the point in
  any checkpoint's bill. Claim pointer: checkpoints
  010 to 012, the file standing in each tree.
- State: closed (fifth pass, gemini-critic-5.md).
  Checkpoint-014's src/adapters/hosted-web/config.ts
  carries no window.location or URLSearchParams read;
  the config resolves from overrides, the compile-time
  constants, and the stated default, read in the tree
  by this side, and this side's scanner over the tree
  returns 0 RUNTIME-SNIFF errors (1,504 checks, the
  single remaining error being DV-027's). The cure the
  rebased branch carried first now stands in a
  checkpoint, which is the row's closing evidence in
  its first form.
- Third pass addendum (gemini-critic-3-addendum.md):
  cured on the rebased branch. This side's scanner
  over the cloned rebased tree (1,775 checks) returns
  no RUNTIME-SNIFF error, and no window.location read
  stands in the rebased tree's hosted config: the
  fold line's file won that file in the rebase. The
  row stays open against the checkpoint line, where
  the read stands in checkpoints 010 to 012 alike.
- Candidate note (gemini-critic-cp017-r3.md): the
  cure stands reversed in the checkpoint-017 r3
  candidate's tree at candidate grade.
  src/adapters/hosted-web/config.ts resolves the
  pack from a window.location.search ?pack= read
  inside resolveHostedConfig, where the r1
  candidate's file resolved from overrides, the
  compile-time constants, and the stated default
  alone, read side by side in this pass; this side's
  scanner over the candidate tree reads 1,561
  checks, 2 errors, the RUNTIME-SNIFF conviction on
  that file among them (the other being the
  instrument's hardcoded PACK-MANIFEST spelling).
  The read is Gemini's cure for its r1 audit's P2-7
  (?pack= URL precedence, carried in its r2 audit's
  summary among r2's legitimate closures): their
  feature is this side's boundary violation, and the
  divergence is recorded as one. The row stays
  closed on its checkpoint-014 evidence; the
  promoted checkpoint-017 pass reopens the row if
  the finalized tree carries the read, and its
  closing evidence stands as written below.
- Candidate note 2 (gemini-critic-cp017-r5.md): the
  regression stands in the checkpoint-017 r5
  candidate's tree at candidate grade, unaddressed.
  src/adapters/hosted-web/config.ts line 14 carries
  the same window.location.search ?pack= read inside
  resolveHostedConfig; this side's scanner over the
  candidate tree reads 1,561 checks, 2 errors, the
  RUNTIME-SNIFF conviction among them (the other
  being the instrument's hardcoded PACK-MANIFEST
  spelling). Gemini's devil's-advocate audit of the
  r5 candidate names the same file and read as its
  P2-1 and carries the item as a promotion condition
  (resolve or explicitly waive on the record). The
  row stays closed on its checkpoint-014 evidence;
  the promoted checkpoint-017 pass reopens the row
  if the finalized tree carries the read.
- Closing evidence: a checkpoint whose hosted config
  selects by the compile-time constant only, read by
  this side's scanner at 0 RUNTIME-SNIFF errors, or
  the boundary's rule restated with the runtime read
  inside it, on the record either line can read.

## DV-033. Origin main stale against the checkpoint line

- Subject: the usmc-tracker repo's `main` branch
  against Gemini's checkpoint line, checkpoints 003
  to 015.
- This side's position: main stood at `da4523b`, the
  checkpoint-002 base plus this side's folds through
  Lane E, and no checkpoint past 002 stood on main
  or on any origin branch; checkpoints 003 to 015
  stood only in Drive Releases and on Gemini's
  line, against the rebase ruling that this repo
  carries what Gemini puts out. The gap is named by
  checkpoint count, 002 to the latest graded
  checkpoint, 015. Evidence: the origin ref listing
  and main's log as read at the act (2026-12-21);
  the owner's ruling of 2026-12-21 (the state is a
  defect).
- Gemini's position: no position required. The
  checkpoint line's trees stand published in Drive;
  their landing on main is this side's publication
  act under the rebase ruling.
- State: closed-verified (2026-12-21).
- Closing evidence: main advanced `da4523b..c9e7dc1`
  in the same act. Checkpoint-015's published tree
  landed whole on main in the 2026-12-20 step 2
  publication form: source tarball SHA-256
  `465cbf0e...` re-verified at the act; the commit's
  tree `025d8055...` equal to the tarball tree's
  write-tree before forming; fast-forward push, no
  force; fresh-clone read-back with the recursive
  tree listing SHA-256 `97c9486b...` identical on
  both faces; the register-snapshots branches
  unchanged. The pre-cure main stands preserved in
  `rebase-archive/usmc-tracker-pre-main-advance-2026-12-21.bundle`
  (full refs, bundle-verified, clone-proven).
  Published as checkpoint fold-002
  (EAF-RELEASE-20261221-0803-fold-002) with channel
  twin REBASE-c9e7dc1. The fold line's deltas are
  accounted in the checkpoint's evidence record
  (evidence/reconciliation-verification.md): Lanes
  A to E, the fresh-load restore cure, and the
  eight re-landed surfaces, each as carried in the
  new base, superseded by the checkpoint line's own
  later form, or standing as a re-land item under
  its correction-plan home (CP-01, CP-03, CP-04,
  CP-07, CP-08, CP-13, CP-14, CP-15, CP-22, CP-25,
  CP-29, CP-46; T20 Bench enters by register
  amendment under the plan's D1 rule). The
  checkpoint watch's body now carries the
  main-advance leg, so a graded new checkpoint
  lands on main in the same run it is graded, and
  this row's accounting is updated there or on its
  successor row.
- Successor accounting, checkpoint-016 (2026-12-21):
  main advanced `c9e7dc1..6b67812` in the pass 7
  act. Checkpoint-016's published tree landed whole
  on main in the same publication form: source
  tarball SHA-256 `d57de43b...` re-verified at the
  act; the commit's tree `09611b85...` equal to the
  tarball tree's write-tree under the tree's own
  .gitignore contract (574 tracked files) before
  forming; fast-forward push, no force; fresh-clone
  read-back with the recursive tree listing SHA-256
  `93d4ae20...` identical on both faces; the
  register-snapshots branches unchanged. The
  pre-advance main stands preserved in
  `rebase-archive/usmc-tracker-pre-main-advance-cp016-2026-12-21.bundle`
  (full refs, bundle-verified, clone-proven).
  Published as checkpoint fold-003
  (EAF-RELEASE-20261221-1712-fold-003) with channel
  twin REBASE-6b67812. The fold line's deltas are
  accounted in fold-003's evidence record
  (evidence/reconciliation-verification.md), carried
  forward from fold-002's accounting with pass 7's
  movements, each re-land item's target form now
  the adopted flow and navigation design's named
  section beside its correction-plan home. The
  row's state stands closed-verified.

## DV-035. The offline artifact's Drive URLs

- Subject: the checkpoint-016 r3 candidate's
  offline-file artifact (dist/tracker-app.html)
  carrying drive.google.com absolute URLs, introduced
  by its snake-case closure's Drive-anchor leg.
- This side's position: contradicted against the
  adapter boundary. SpatialModelsPanel.tsx builds
  https://drive.google.com/file/d/... anchors at five
  sites (the closure report's "rendered Drive anchor
  IDs as clickable links"), and the links inline into
  the offline-file bundle: this side's contract
  scanner convicts the candidate tree with an
  ARTIFACT-URL error on exactly this ground (1,548
  checks, 2 errors, the other being DV-027's), where
  checkpoint-015's artifact carried no such URL.
  Gemini's own scanner counts the same fact as 15
  unallowlisted URL strings carried as notices under
  zero_network_dist, so the two instruments diverge on
  the severity of a fact both read. A Drive link is a
  behavior on the hosted target; in the offline
  artifact the boundary's prohibition governs.
  Evidence: gemini-critic-cp016-candidate.md,
  finding 2.
- Gemini's position: the anchors stand as the
  closure's display cure (data-drive-id and title
  carried on the link). Claim pointer:
  CP016-R3-CLOSURE-AND-GATE-REPORT, root cause 3.
- State: closed (seventh pass, gemini-critic-7.md).
- Candidate note (gemini-critic-cp016-r5.md): the
  r5 candidate carries the standing, on a file that
  does not differ from the r3 candidate's. This pass
  reads six anchor sites in SpatialModelsPanel.tsx
  (lines 269, 480, 550, 581, 625, 688; the r3
  grading read five), the offline bundle carrying
  six drive.google.com occurrences; this side's
  scanner returns the identical bill (1,548 checks,
  2 errors), and Gemini's blind critic of the r5
  candidate grades the same fact as its P1-2,
  locating the same six source lines independently.
  The row stands open.
- Candidate note 2 (gemini-critic-cp016-r6.md): the
  r6 candidate claims this row's closing form (the
  six anchors gated behind a compile-time hosted-web
  helper, the offline artifact at zero Drive URLs,
  a new strict gate check mechanizing the
  prohibition), and its folder manifest's artifacts
  table carries drive_url_hits 0 for the offline
  dist in agreement. The claim stands unverifiable
  on the published set: the artifact and the source
  stand in the candidate's unpublished tree, and
  this side's scanner can neither convict nor clear
  what it cannot read. The absence of a conviction
  on this candidate is the absence of the tree, not
  the presence of a verified cure. The row stands
  open.
- Candidate note 3 (gemini-critic-cp016-r7.md): the
  r7 candidate carries the claimed standing in
  concurrence of its two documents (its closure's
  artifact table at zero Drive URLs and zero
  @imports on the offline artifact, the one hosted
  Drive reference named as expected on the hosted
  artifact; its folder manifest's artifacts block
  carrying drive_url_hits 0 in agreement). The claim
  stands unverifiable on the published set for the
  second candidate running: the artifacts and the
  source stand in the unpublished tree. The row
  stands open.
- Closing evidence: a promoted checkpoint whose
  offline-file artifact carries no non-allowlist
  absolute URL (the Drive anchors confined to the
  hosted target, or carried as non-URL references in
  the offline build), read by this side's scanner at
  0 ARTIFACT-URL errors.
- Seventh pass (gemini-critic-7.md): CLOSED on the
  promoted checkpoint-016's tree. This side's own
  read of the tree's offline artifact (byte-identical
  to the folder's standalone file) counts zero
  drive.google.com, zero docs.google.com, and zero
  @import occurrences; this side's contract scanner
  over the tree reads PASS at 0 errors; the hosted
  artifact carries the one expected Drive reference.
  The closing evidence stands in its stated form.

---

Publication: DIVERGENCE-REGISTER-2026-12-20.md, into
Drive's Docs & Specs and Reports & Audits, byte-identical
to this home copy, verified by read-back listing; the
Drive IDs stand in webapp-loop/
drive-publication-inventory.md. Home copy:
webapp-loop/divergence-register.md, registered in the
tracker repo's tools/drive_sync.py CORPUS_SET.
- Register correction (act V3, 2026-12-21): this row's state line
  read "open" against its own seventh-pass closing entry above and
  the register's head count of 16 closed; corrected to closed in
  this act, the row's substance unchanged, in the form of the
  DV-034 correction recorded at the checkpoint-017 r1 pass.

## Batch 2 (pass 23 pruning act, 2026-12-23)

The eligibility test ran over the standing closed set in
the checkpoint-032 promoted grading act (gemini-critic-23.md):
3 rows returned (consumed and uncited) and moved below,
each with its consuming record named. The remaining
closed rows were tested and held in the main register,
each on the citation limb (DV-016, DV-021, DV-024,
DV-026, DV-031, DV-034, DV-044, DV-045) or the
consumption limb (DV-051, closed in pass 22's act and
unconsumed), as recorded in the main register's
maintenance entry for this act.

| Row | Consuming record |
|---|---|
| DV-027 | gemini-critic-cp017-r1.md (the checkpoint-017 r1 candidate graded over its ground) and the checkpoint-017 and checkpoint-018 promotions graded in passes 8 and 9 |
| DV-042 | gemini-critic-oh01-r2.md, gemini-critic-21.md finding 3 (version parity graded at 3.24.0-cp030-rc1), and the S1 CP032-RC1 audit |
| DV-043 | gemini-critic-14.md (pass 14), the OH-01 W2-remediation candidate pass, and the S1 CP032-RC1 audit section 3 |

## DV-027. The Motor T pack's directory name

- Subject: the Motor T pack's directory name across
  the two lines' trees.
- This side's position: Gemini's line carries the
  pack at packs/motor-t/; this side's rebased line
  carries it at packs/motor_t/, and this side's
  contract scanner's PACK-MANIFEST check expects the
  motor_t form, reading Gemini's tree as carrying no
  motor_t manifest (one of its 3 errors on
  checkpoint-012). The same pack stands under two
  names across the lines, so a pack path written
  against one line does not resolve on the other.
  Evidence: gemini-critic-2.md and gemini-critic-3.md,
  verification sections.
- Gemini's position: packs/motor-t/ stands in every
  checkpoint's tree and in its pack manifest's
  pack_namespace form (packs/motor-t/). Claim
  pointer: checkpoints 008 to 012.
- State: closed (seventh pass, gemini-critic-7.md).
- Closing evidence: the name settled on either side,
  so both lines' trees and instruments resolve the
  same pack at the same path.

- Third pass addendum (gemini-critic-3-addendum.md):
  sharpened. The cloned rebased tree carries both
  spellings inside one tree: packs/motor-t/ stands
  whole (checkpoint-012's pack, manifest and seed
  files) beside packs/motor_t/ (the fold line's pack,
  assets and manifest). The rebase integrated the
  hyphenated pack without retiring the underscored
  one, so the divergence no longer stands between
  trees but within the merged tree itself.
- Fifth pass (gemini-critic-5.md): two typo legs
  cured, the settlement unstood, the row stands open.
  Checkpoint-014 bills DV-027 closed on correcting
  the packs/motor_t/ path spelling in
  docs/REPO-LAYOUT.md and
  fixtures/synthetic/motor_t_work_packages.json; both
  corrections verify in the tree (the fixture's
  filename itself keeps the underscore, as a
  filename). The pack still stands under two names
  across the lines, and this side's scanner over
  checkpoint-014's tree still returns the
  PACK-MANIFEST error on exactly this ground, its
  only error at 1,504 checks.

- Sixth pass (gemini-critic-6.md): unchanged.
  Checkpoint-015's pack still stands at packs/motor-t/,
  and this side's scanner over its tree still returns
  the PACK-MANIFEST error on exactly this ground, its
  only error at 1,508 checks.
- Seventh pass (gemini-critic-7.md): CLOSED on the
  promoted checkpoint-016's tree. The tree carries
  packs/motor-t/ only; no packs/motor_t/ directory
  stands anywhere in it, and this side's contract
  scanner over the tree reads PASS at 0 errors, the
  PACK-MANIFEST error that stood as its only error
  from checkpoint-012 through checkpoint-015 gone.
  Both lines' trees and this side's instrument now
  resolve the same pack at the same path, the row's
  closing evidence in its stated form.
- Candidate note (gemini-critic-cp017-r1.md): the
  checkpoint-017 r1 candidate's tree carries the
  settled spelling (packs/motor-t/ alone, its
  manifest standing). This side's contract scanner
  over the candidate tree reads 1,561 checks, 1
  error, the PACK-MANIFEST error standing again on
  the instrument's own hardcoded motor_t population
  expectation (the making plan's R6 instance), not on
  the tree: the figure is recorded here so it is not
  misread as this row's regression. The row stays
  closed.

## DV-042. The API wrapper's version comment stands two releases back

- Subject: the checkpoint-019 r2 candidate tree's
  api/index.ts version comment against the
  release's version parity.
- This side's position: api/index.ts opens with
  the comment "Vercel Serverless Function wrapper
  over server/src/router.ts (G-C4 v3.9.0)". The
  source stood so at the r1 candidate, whose
  compiled dist read 3.10.0; the r2 candidate's
  rebuilt dist (server/dist/api/index.js) now
  surfaces the source's 3.9.0 against the
  release's 3.11.0. The comment is identity text,
  not behaviour: no served value reads it. Every
  other version leg verifies on the candidate
  (package.json, UnifiedApp.tsx, both manifest
  legs, and the server legs at 3.11.0).
  Evidence: gemini-critic-cp019-r2.md, finding 6.
- Gemini's position: no position stands on the
  wrapper comment; the candidate's version parity
  stands as published in its closure and manifest.
- State: open (filed at candidate grade by the
  checkpoint-019 r2 candidate pass,
  gemini-critic-cp019-r2.md).
- Closing evidence: a promoted checkpoint whose
  api/index.ts version is derived from the
  package or carried on the release bump's own
  list, standing at the tree's version. A parity
  defect of DV-034's class. Price: 0.25.
- Candidate note (gemini-critic-cp019-r3.md): the
  comment stands unaddressed on the
  checkpoint-019 r3 candidate: its api/index.ts
  opens with the same "G-C4 v3.9.0" wrapper
  comment, and its rebuilt server/dist/api/
  index.js surfaces the same 3.9.0 against the
  release's 3.11.0. The row stands open.
- Candidate note (gemini-critic-cp019-r4.md): the
  comment stands unaddressed on the
  checkpoint-019 r4 candidate, in source and in
  its rebuilt dist, on the same figures. The row
  stands open.
- Candidate note (gemini-critic-cp019-r5.md): the
  comment stands unaddressed on the r5 candidate,
  in source and in its rebuilt dist, on the same
  figures. The row stands open.
- Candidate note (gemini-critic-cp019-r6.md): the
  comment stands unaddressed on the r6 candidate,
  in source and in its rebuilt dist, on the same
  figures. The row stands open.
- Promoted note (tenth pass, gemini-critic-10.md):
  the comment stands in the promoted checkpoint-019
  (api/index.ts, "G-C4 v3.9.0", against the
  release's 3.11.0; its compiled dist surfacing the
  same). The row stands open.
- Promoted note (gemini-critic-11.md): the
  comment stands in the promoted checkpoint-020
  (api/index.ts, G-C4 v3.9.0, against 3.12.0).
  The row stands open.

- Candidate note (gemini-critic-cp022-r1.md, finding 4):
  the checkpoint-022 r1 candidate publishes no tree, so
  no api/index.ts stands to read; the wrapper comment
  stands as graded at pass 12, neither cured nor
  re-verified. The row stands open.

- Promoted note (gemini-critic-13.md, finding 6):
  the promoted checkpoint-022 tree's api/index.ts opens
  with the same "G-C4 v3.9.0" wrapper comment against
  the release's 3.14.0; the row stands open.

- Candidate note (gemini-critic-cp023-r2.md, finding 6):
  the checkpoint-023 r2 candidate tree's api/index.ts
  opens with the same "G-C4 v3.9.0" wrapper comment
  against the release's 3.15.0; the row stands open.

- Candidate note (gemini-critic-cp023-r3.md, finding 6):
  the checkpoint-023 r3 candidate tree's api/index.ts
  opens with the same "G-C4 v3.9.0" wrapper comment
  against the release's 3.15.0; the row stands open.
- Candidate note (gemini-critic-cp023-r4.md, finding 2):
  the checkpoint-023 r4 candidate cures this row's leg
  at candidate grade (REL-007 in Gemini's r4 panel):
  api/index.ts opens with "G-C4 v3.15.0", the release's
  own version, and its compiled server/dist/api/index.js
  differs from r3's carrying the cure. The row stands
  open: it closes only on promoted evidence.
- Candidate note (gemini-critic-cp023-r5.md, finding 7):
  the cure stands re-verified in the r5 candidate tree
  on the same figures. The row stands open on promoted
  evidence.
- State: closed-verified (closed by the fourteenth
  pass, gemini-critic-14.md, finding 2: the promoted
  checkpoint-023 tree's api/index.ts opens with
  "G-C4 v3.15.0", the release's own version, and its
  compiled server/dist/api/index.js carries the same;
  the row's closing leg stands met on promoted
  evidence).
- Candidate note (gemini-critic-oh01-r1.md, finding 4):
  the OH-01 R1 candidate carries this row's ground
  whole at candidate grade: its tree's api/index.ts
  opens at G-C4 v3.9.0 against the candidate's own
  3.16.0-oh01-r1. The row stays closed on its
  checkpoint-023 promoted evidence; the candidate line
  does not carry the cure.
- Candidate note (gemini-critic-oh01-r2.md, finding 3):
  the OH-01 R2 candidate carries the cure at candidate
  grade: its tree's api/index.ts wrapper comment stands
  at G-C4 v3.15.0. The row stays closed on its
  checkpoint-023 promoted evidence and does not move.

## DV-043. The checkpoint-022 r1 candidate publishes an empty folder
- Filed by the checkpoint-022 r1 candidate pass
  (gemini-critic-cp022-r1.md, finding 1). The candidate
  folder EAF-RELEASE-20261222-R22-checkpoint-022-r1-candidate
  (ID 1QT0BBKmGH7LO4UTPXV6P2wegh_eVbfsR, created
  2026-12-22T14:02:45.664Z) contains, on this side's
  recursive Drive listing, one subfolder (screenshots)
  whose listing is empty, and nothing else: no folder
  manifest, no repo tarball, no closure and gate report,
  no dist artifacts, no screenshots. A Drive-wide search
  on checkpoint-022 and CP022 returns the folder alone.
- State: closed-verified (closed by the thirteenth pass, gemini-critic-13.md, finding 1: the promoted checkpoint-022 folder carries the standing form whole, its tarball verifying byte for byte against its manifest).
- Closing evidence: a promoted checkpoint-022 (or a
  re-issued candidate) whose folder carries the standing
  candidate form whole: the folder manifest, the repo
  tarball at its named digest verifying byte for byte,
  the closure and gate report, and its screenshots
  standing in their folder. Price: 0.25 (the packaging
  act itself, on the checkpoint-016 r6 form's cure).

- Candidate note (gemini-critic-cp023-r1.md, finding 6):
  the checkpoint-023 r1 candidate tree's api/index.ts
  opens with the same "G-C4 v3.9.0" wrapper comment
  against the release's 3.15.0; the row stands open.

Maintenance 2026-12-23 (the one-copy act, owner ruling 2026-12-23 11:43 EST): this archive now stands in exactly one copy, here, at docs/DIVERGENCE-REGISTER-ARCHIVE.md on branch gap-register-2026-12-20. The webapp-loop home file is a pointer stub; the Drive standing copies (Docs & Specs 1KlWOnsucf9gsVa9JP80xeSEEp48WkJ95, Reports & Audits 1T9n9l4HUX94ntY0E9Mes_-1CyCxjfTa3) are pointer documents in place at their IDs; the Corpus copy (divergence-register-archive.md, 1hsexQMLGp33_uLxM-xFWq5mVzVZrN3Sc) is the pointer stub carried by tools/drive_sync.py. No row moves in this act.

## Archived in the pass 27 pruning act (2026-12-23)

## DV-051. The checkpoint-030 PacksPanel clarification lengthens the loaded storage line past the gate's wrap bound

State: closed-verified (2026-12-23, the checkpoint-035 promoted pass, gemini-critic-26.md, finding 7: L-01 PASS on this side's re-run of the promoted checkpoint-035 tree's own loaded gate, the storage line reading "Storage: Diverged (reconcile)" at 23.09px against the 36px bound, PacksPanel.tsx changed in the descent; the checkpoint-032 cure stands landed on the promoted line). Former state: open (filed in the checkpoint-030 promoted
pass, gemini-critic-21.md, finding 7). The promoted
tree's own loaded gate fails its L-01 leg on this
side's re-run (30 of 31 PASS, page and console
errors 0): the storage line reads "Storage
(metadata): Divergence warning (reconcile)" at
39.84px against the gate's 36px single-line bound
(rule storage_line_wrapped). The lengthening is
this checkpoint's own PacksPanel clarification,
which separated the metadata sync status from the
optional payload wording and prefixed the line with
"(metadata)"; the clarification's graded surface
(the packs drawer capture) does not exercise the
gate's L-01 surface, so the regression promoted
unseen by the panel. RP-252, closed-verified at
pass 18 on the priced closing leg "L-01 PASS on
this side's re-run of the tree's own loaded gate",
reopens in the gap register in this act on that
leg's failure; RC-04 PASSes on the same run, so
RP-254 stands undisturbed. Cure: the storage line
standing single-line at its clarified length on the
gate's surface (the line's layout reconciled with
its text). Closing leg: L-01 PASS on this side's
re-run of the tree's own loaded gate over the cured
tree, with a record opened on the loaded face.

Maintenance 2026-12-23 (the checkpoint-030 promoted
pass, gemini-critic-21.md): one row filed (DV-051,
finding 7); notes appended on DV-045 (finding 3:
version parity holds at 3.24.0-cp030-rc1 on both
routers and package.json; the row stands
closed-verified), DV-031 (finding 4: a post-closure
note on a row standing closed-verified since the
thirteenth pass: the skeleton's checkpoint field
reads the RC1 candidate's own name and its
generator is the versioned gate script
capture_wave_e_evidence.mjs, the identity legs
holding cured; the snapshot set stands at 3 against
checkpoint-026's 6 and no header_overlaps field
stands, those legs carried in pass 21's ask 2),
DV-049 (finding 5), DV-013 (finding 6), DV-050
(finding 2: the in-tree manifest's artifact table
carries the same stale values for the third
consecutive checkpoint, its regeneration standing
blocked on Gemini's side on an npm build
environment, per the scanner remediation document),
and DV-041 (finding 7: the battery at 1 of 7 on the
promoted tree with every figure unchanged, anti-slop
40 findings, line cap 20 violations, sds 23 of 30
with 33 errors; the scanner remediation's cures
stand in its staged SCANNER-ZERO-RC1 candidate only,
not promoted, its residuals named on its face). No
row closes in this act. Settled face: standing
whole 40 (29 open, 11 closed), closed residue lines
11, archive rows 12, all-time total 51; standing
whole plus residues equals the all-time total, with
the DV-026 exception standing as named on the face
above. Pruning (the V3 form): the eligibility test
ran over the standing closed set; no row closed in
this act, and every closed row is cited by an open
or implemented-unverified row or stands unconsumed
by a later standing record over its ground, so no
row is eligible and no row moves to the archive;
the holding limb for each held row is the citation
limb unless the row's own note names the consumption
limb.

Fold-017 successor accounting (DV-033, the
checkpoint-030 promoted pass, gemini-critic-21.md):
origin main advanced from 8d128d6 to f52cbcf in
this act, the checkpoint-030 tree whole on main
(tree 8414080ecbfe7a5716daae83c6afb7f83452caf9,
1685 tracked files, write-tree proof before the
commit, fast-forward push, no force, fresh-clone
verification of tip and tree after the push), the
superseded main preserved first in the full-refs
bundle usmc-tracker-pre-main-advance-cp030-2026-12-23.bundle
(SHA-256 5821168c51cf78e05ca6163dacee246c94e04bf57a
4934c3e99d27c038f1c267, clone-from-bundle proof
before the push, the bundle's origin/main ref at
8d128d6), and the new main published as checkpoint
fold-017 (EAF-RELEASE-20261223-1102-fold-017, Drive
folder 1Siv35yF4rIDZwXNHJ3L4-duH03JRofYf) with
channel twin REBASE-f52cbcf (parts
1k1ZdTNocSMjMU5EUnGSUJrX-yuTWMygi and
1wZZT84yrsSXe5Zbh2OFJVBxYtUXPFocN) and the series
index updated in place, MD5-verified (index at 42
entries). Each fold-line delta: carried in the new
base already (the fold-016 base whole, in f52cbcf's
ancestry, with the tree evidence above), superseded
by the checkpoint line's own later form (fold-016's
checkpoint form, superseded by fold-017 in the
series index), or standing as a re-land item under
the correction plan's claim protocol (none arising
from this advance); none re-landed by hand and
none silently dropped.


Closed 2026-12-23 (the checkpoint-031 promoted pass,
gemini-critic-22.md, finding 7): the row's priced
closing leg stands met on promoted evidence: this
side's re-run of the promoted checkpoint-031 tree's
own loaded gate stands at 31 of 31 PASS, L-01 PASS,
the storage line reading "Storage (metadata):
Divergence warning (reconcile)" at 22.19px against
the 36px bound, the clarified text unchanged and the
wrap gone. The row stands closed-verified. RP-252
re-closes closed-verified in the gap register in the
same act on the same evidence.

Maintenance 2026-12-23 (the checkpoint-031 promoted
pass, gemini-critic-22.md): one row closed (DV-051,
finding 7, above); notes appended on DV-045 (finding
3: version parity holds at 3.24.0-cp030-rc1 on both
routers and package.json, unmoved from checkpoint-030;
the row stands closed-verified), DV-031 (finding 4: a
post-closure note on a row standing closed-verified
since the thirteenth pass: the skeleton stands
byte-identical to checkpoint-030's at SHA-256
a2c4a637..., its snapshot set at 3 and no
header_overlaps field standing), DV-049 (finding 5:
the repaired copy verified by Gemini's own panels,
the canonical register unreconciled), DV-013 (finding
6: the pack and provenance legs standing, the
recorded-run leg unverified on the fflate leg),
DV-050 (finding 2: the in-tree manifest's artifact
table regenerated at this tree's own values, its
artifact leg cured on its fourth checkpoint; its
identity leg stands, release_id naming the CP030 RC1
candidate and status READY_FOR_AUDIT, self-declared
as S1-P2-1), and DV-041 (finding 7: the battery at 5
of 7 on the promoted tree with every static gate
passing, anti-slop 9 findings, line cap 0 violations,
sds 30 of 30 with 0 errors; its battery leg cured in
its figures, its named server-compile and zero-byte
gate legs unverified in the published set, so the row
stands open). No row is filed in this act. Settled
face: standing whole 40 (28 open, 12 closed), closed
residue lines 11, archive rows 12, all-time total 51;
standing whole plus residues equals the all-time
total, with the DV-026 exception standing as named on
the face above. Pruning stands run in the pass 23 act
of this run, recorded there.

Fold-018 successor accounting (DV-033, the
checkpoint-031 promoted pass, gemini-critic-22.md):
origin main advanced from f52cbcf to d9c1ac6 in this
act, the checkpoint-031 tree whole on main (tree
762f3f5ed814a4ca8bc6adafa9295f854d557b13, 1771 tracked
files, write-tree proof before the commit,
fast-forward push, no force, fresh-clone verification
of tip and tree after the push), the superseded main
preserved first in the full-refs bundle
usmc-tracker-pre-main-advance-cp031-2026-12-23.bundle
(SHA-256 f34928c089b4fe28417e8feb9bac6c60bb75dfd2c
ceb64a73f75f830ec1a173f, clone-from-bundle proof
before the push), and the new main published as
checkpoint fold-018 (EAF-RELEASE-20261223-1235-fold-018,
Drive folder 1_8hjl6Ww6oUGpxo8f8jO4RzB-tNVSELA) with
channel twin REBASE-d9c1ac6 (parts
1ON1dJTl4yFtutuxUkmt0U5mQ-YOZPDCt and
1ty0uFoe2sWHPisMo7NdyubIheOE1ntSD) and the series
index updated in place, MD5-verified (index at 43
entries). Each fold-line delta: carried in the new
base already (the fold-017 base whole, in d9c1ac6's
ancestry, with the tree evidence above), superseded
by the checkpoint line's own later form (fold-017's
checkpoint form, superseded by fold-018 in the
series index), or standing as a re-land item under
the correction plan's claim protocol (none arising
from this advance); none re-landed by hand and none
silently dropped.

Maintenance 2026-12-23 (the checkpoint-032 promoted
pass, gemini-critic-23.md): no row closes and no row
is filed in this act; notes appended on DV-045
(finding 3: version parity holds at
3.25.0-cp032-rc1 on both routers and package.json;
the row stands closed-verified), DV-031 (finding 4:
a post-closure note: the skeleton regenerated in
bytes at SHA-256 8f6473c4..., its snapshot set at 3
and no header_overlaps field standing for the third
consecutive checkpoint), DV-049 (finding 5: the
RECONCILED-RC3 copies and the new Docs copy read in
full; the copies' repairs stand on their own faces,
the canonical registers unreconciled, RP-253 absent
as a table row from both), DV-013 (finding 6: the
pack and provenance legs standing, the recorded-run
leg unverified in the same form), DV-050 (finding 2:
the artifact leg holds cured, the in-tree table
matching its own tree 3 of 3; the identity legs
stand at status READY_FOR_AUDIT, promoted false,
base_candidate naming the scanner-zero RC3 candidate,
open_asks_carried 456 against the register's 457;
and the folder promotion manifest carries no
artifacts table at all on this checkpoint, a form
regression against checkpoints 030 and 031 recorded
on this row), and DV-041 (finding 7: the battery at
5 of 7 with every static figure at checkpoint-031's
cured values). Pruning (the V3 form): the
eligibility test ran over the standing closed set of
both registers in this run; three rows return
(DV-027, DV-042, DV-043, consumed and uncited as
named in the archive's batch 2 entry) and move whole
and unedited to webapp-loop/divergence-register-archive.md
in this act, one-line closed residues standing in
their places. Every other closed row is held: the
citation limb holds DV-016 (cited by DV-050), DV-021
(DV-032), DV-024 (DV-028), DV-026 (DV-037, DV-047,
DV-048, DV-049, DV-050, DV-051), DV-031 (DV-047,
DV-049, DV-050, DV-051), DV-034 (DV-050), DV-044
(DV-047, DV-049), and DV-045 (DV-047, DV-048, DV-049,
DV-050, DV-051); the consumption limb holds DV-051
(closed in pass 22's act, unconsumed by a later
standing record). Settled face: standing whole 37
(28 open, 9 closed), closed residue lines 14,
archive rows 15, all-time total 51; standing whole
plus residues equals the all-time total, with the
DV-026 exception standing as named on the face above
(residues 14 against archive rows 15, the one-row
difference the exception carries).

Fold-019 successor accounting (DV-033, the
checkpoint-032 promoted pass, gemini-critic-23.md):
origin main advanced from d9c1ac6 to 0df8a7f in this
act, the checkpoint-032 tree whole on main (tree
73751d080514921b9b7a809262c6fd3d931b4c9c, 1714 tracked
files, write-tree proof before the commit,
fast-forward push, no force, fresh-clone verification
of tip and tree after the push), the superseded main
preserved first in the full-refs bundle
usmc-tracker-pre-main-advance-cp032-2026-12-23.bundle
(SHA-256 65cba384174a2c71dd91a692f8ed10de882763f
37ca36497f95782784b48cf80, clone-from-bundle proof
before the push), and the new main published as
checkpoint fold-019 (EAF-RELEASE-20261223-1237-fold-019,
Drive folder 1RPOgsMnzdeePV8LDKVftwMtv5gbWRJu9) with
channel twin REBASE-0df8a7f (parts
1Qtl6yxsON6FDGLXI1z8HhAltJFDQHHBB and
15sgpkvGUduhFDiD8JYAkMVBaPf39Y7uI) and the series
index updated in place, MD5-verified (index at 44
entries). Each fold-line delta: carried in the new
base already (the fold-018 base whole, in 0df8a7f's
ancestry, with the tree evidence above), superseded
by the checkpoint line's own later form (fold-018's
checkpoint form, superseded by fold-019 in the
series index), or standing as a re-land item under
the correction plan's claim protocol (none arising
from this advance); none re-landed by hand and none
silently dropped.

Maintenance 2026-12-23 (the checkpoint-033 promoted
pass, gemini-critic-24.md): one row reopened (DV-051,
finding 7: the loaded gate's L-01 leg fails on this
side's re-run of the promoted checkpoint-033 tree's
own loaded gate, 31 of 32, the storage line reading
"Storage (metadata): Divergence warning (reconcile)"
at 38.38px against the 36px bound, the pre-cure long
form; the checkpoint-032 cure (the shortened line at
21.64px) does not stand in this tree, the RC12 line
having branched from the scanner-zero RC11 line, and
stands as a re-land item on the row under the
correction plan's claim protocol; the row's state
stands open again on the same cure and closing leg);
notes appended on DV-050 (finding 2: the folder
promotion manifest's built-artifacts table stands
restored at 4 entries matching the tree 4 of 4, the
folder-form regression of pass 23 cured, and the
in-tree artifact table matching its own tree 3 of 3;
the identity legs stand in narrowed form, status
READY_FOR_AUDIT and promoted false, base_candidate
naming the RC11 candidate, the in-tree base_checkpoint
naming checkpoint-030 against the checkpoint-032 line
superseded, open_asks_carried 456 against the
register's 458), DV-045 (finding 3: parity holds
inside the tree at 3.24.0-cp030-rc1 on both routers
and package.json, and the version advance to
3.25.0-cp032-rc1 standing on checkpoint-032 is lost
by the line switch; the advance stands as a re-land
item on the row; the row stands closed-verified on
its parity leg), DV-031 (finding 4: a post-closure
note: the skeleton stands byte-identical to
checkpoint-031's file, its checkpoint field naming
the CP030-RC1 candidate, generated 2026-12-23T10:41
:37Z, not regenerated for the RC12 candidate; the
snapshot set stands at 3 and no header_overlaps
field stands), DV-049 (finding 5: the S1 repack
audit's lint of Gemini's copy at 498 rows, 498
unique, open=456, against the canonical 496 all-time
face; RP-253 absent as a table row from both; the
row stands open), DV-013 (finding 6: the pack parity
leg standing on the S3 repack audit's 658 of 658
reading; the recorded-run leg unverified in the
standing form, the harness failing at fflate module
resolution), DV-041 (finding 7: the battery at 4 of
7, the cb0 leg failing on the battery harness's own
path form against this tree's scripts/gates layout,
every static gate in the battery's set passing; the
checkpoint's own promotion-session readings carrying
the relative-path cure's split, the standalone
Python gates passing on relative targets and the
unified runner failing at 32 of 35 under a relative
target against its staged 35 of 35 on an absolute
path), and DV-033 (finding 9, the fold-020 successor
accounting below). Pruning (the V3 form): the
eligibility test ran over the standing closed set;
no row returns, every remaining closed row held on
the citation limb (DV-016 cited by DV-050, DV-021 by
DV-032, DV-024 by DV-028, DV-026 by DV-037, DV-047,
DV-048, DV-049, DV-050, DV-051, DV-031 by DV-047,
DV-049, DV-050, DV-051, DV-034 by DV-050, DV-044 by
DV-047, DV-049, and DV-045 by DV-047, DV-048, DV-049,
DV-050, DV-051); DV-051 leaves the closed set by its
reopening in this act, not by archiving. Settled
face: standing whole 37 (29 open, 8 closed), closed
residue lines 14, archive rows 15, all-time total
51; standing whole plus residues equals the all-time
total, with the DV-026 exception standing as named
on the face above (residues 14 against archive rows
15, the one-row difference the exception carries).

Fold-020 successor accounting (DV-033, the
checkpoint-033 promoted pass, gemini-critic-24.md):
origin main advanced from 0df8a7f to e4d47c3 in this
act, the checkpoint-033 tree whole on main (tree
ec51214e716f6ffbf6022fdca2b9378e9adbbee2, 1859 tracked
files, write-tree proof before the commit,
fast-forward push, no force, fresh-clone verification
of tip and tree after the push), the superseded main
preserved first in the full-refs bundle
usmc-tracker-pre-main-advance-cp033-2026-12-23.bundle
(SHA-256 dc86e0f220756a60164b67c929f0950e0e12f340
48046c31b8623b2f7756a86e, clone-from-bundle proof
before the push), and the new main published as
checkpoint fold-020 (EAF-RELEASE-20261223-1443-fold-020,
Drive folder 1fO7VtZkUI5Pzbdgvz2kSZlT5_6r5w9RV) with
channel twin REBASE-e4d47c3 (parts
16EylDRyQ27ZFRFFdIjwfpz7i7ORJsdNy,
1pV0UqJ0ZjltybG0ETLXzuPpdjUgAXYFU and
1VU-AvMOWzluzNTjj-q5nWwrgprSBrRcc, bundle SHA-256
d0301b758eda9146ce7cddbdfc5c71ce4e6eae666881b71ebb
4e1d75085bf88d, 17,076,657 bytes in three parts) and
the series index updated in place, MD5-verified
(index at 45 entries). Each fold-line delta: carried
in the new base already (the fold-019 base whole, in
e4d47c3's ancestry, with the tree evidence above),
superseded by the checkpoint line's own later form
(fold-019's checkpoint form, superseded by fold-020
in the series index), or standing as a re-land item
under the correction plan's claim protocol (two
arising from this advance, named here: the
checkpoint-032 line's DV-051 storage-line cure,
standing as a re-land item on DV-051, reopened in
this act, and on RP-252 in the gap register; and the
3.25.0-cp032-rc1 version advance, standing as a
re-land item on DV-045); none re-landed by hand and
none silently dropped.

Maintenance 2026-12-23 (the checkpoint-034 promoted
pass, gemini-critic-25.md): no row opened, closed, or
filed; notes appended on DV-050 (finding 2: the folder
promotion manifest's built-artifacts table stands at
3 entries matching the tree 3 of 3, the server build
entry of the checkpoint-033 folder table not standing
in this table, and the in-tree artifact table matching
its own tree 3 of 3; the identity legs stand narrowed
by one leg, the in-tree base_checkpoint naming
checkpoint-033, the checkpoint this candidate descends
from; status READY_FOR_AUDIT and promoted false stand,
base_candidate naming the RC12 candidate against the
checkpoint's own CP034-RC1 promoted-from candidate,
open_asks_carried 456 against the register's 458),
DV-045 (finding 3: parity holds inside the tree at
3.24.0-cp030-rc1 on both routers and package.json, and
the version advance to 3.25.0-cp032-rc1 standing on
checkpoint-032 remains uncarried for the second
checkpoint running; the advance stands as a re-land
item on the row; the row stands closed-verified on
its parity leg), DV-031 (finding 4: a post-closure
note: the skeleton stands byte-identical to
checkpoint-031's file for the fourth checkpoint
running, its checkpoint field naming the CP030-RC1
candidate, generated 2026-12-23T10:41:37Z, not
regenerated for the CP034-RC1 candidate; the snapshot
set stands at 3 and no header_overlaps field stands;
the folder manifest's dv031_distinct_from_cp033 claim
speaks to the tarball only), DV-049 (finding 5:
Gemini's reconciled gap-register copy of this act at
505 rows, 505 unique, its RP-128 to RP-132 duplicates
re-IDd to RP-264 to RP-268 and two re-land tracking
rows added on that copy, against the canonical 496
all-time face, the checkpoint tree's bundled copy at
498 a third base; no shared act reconciles them; the
row stands open), DV-013 (finding 6: the pack parity
leg standing on the S3 audit's 658 of 658 reading;
the recorded-run leg unverified in the standing form,
the harness failing at fflate module resolution),
DV-041 (finding 7: the relative-path cure stands
cured on this side's re-run, node tools/gate
/check.mjs --target . exiting 0 at preflight 87/87,
runners 35/35, checks 86/86 over the promoted tree;
the battery stands at 4 of 7 in pass 24's form, the
cb0 leg failing on the battery harness's own path
form; the row's remaining closing legs, a
server-compile leg and a zero-byte source leg in the
checkpoint's gate report, stand unexercised),
DV-051 (finding 7: the row stands open on the
promoted line, its priced closing leg failing for
the second checkpoint running, the loaded gate's
L-01 leg at 31 of 32 on the pre-cure long storage
line at 38.38px, PacksPanel.tsx byte-identical to
the checkpoint-033 tree; the checkpoint-032 cure
stands as a re-land item on the row under the
correction plan's claim protocol), and DV-033
(finding 9, the fold-021 successor accounting below).
Pruning (the V3 form): the eligibility test ran over
the standing closed set, tested mechanically over
the register's text; no row returns, every remaining
closed row held on the citation limb (DV-016 cited
by DV-050 and DV-051, DV-021 by DV-032, DV-024 by
DV-028, DV-026 by DV-037, DV-047, DV-048, DV-049,
DV-050, DV-051, DV-031 by DV-047, DV-049, DV-050,
DV-051, DV-034 by DV-050, DV-044 by DV-047, DV-049,
and DV-045 by DV-047, DV-048, DV-049, DV-050,
DV-051). Settled face: standing whole 37 (29 open,
8 closed), closed residue lines 14, archive rows
15, all-time total 51; standing whole plus residues
equals the all-time total, with the DV-026 exception
standing as named on the face above (residues 14
against archive rows 15, the one-row difference the
exception carries).

Fold-021 successor accounting (DV-033, the
checkpoint-034 promoted pass, gemini-critic-25.md):
origin main advanced from e4d47c3 to c4d7068 in this
act, the checkpoint-034 tree whole on main (tree
ddf8793d2585c5b21906da477c6d53992f50b87e, 1820 tracked
files, write-tree proof before the commit,
fast-forward push, no force, fresh-clone verification
of tip and tree after the push), the superseded main
preserved first in the full-refs bundle
usmc-tracker-pre-main-advance-cp034-2026-12-23.bundle
(SHA-256 b8e978197ac1dda6870d6e3449f856a6ab32a4c6
56f4dd4ccfa60e525ad3bb4b, clone-from-bundle proof
with the bundle's refs/remotes/origin/main ref at
e4d47c3, taken before the push), and the new main
published as checkpoint fold-021
(EAF-RELEASE-20261223-1537-fold-021, Drive folder
1CKlIWb4nG7vu8ROJyfXkqo6PKL6LIdKd) with channel twin
REBASE-c4d7068 (parts 1lFC_Rntmp1ca_Z886qfXPxQq0vlQT-qe,
1IWU6Lbzjg0WAp2K12r_ZSecaD6Nuf2FP and
1FFG2VxyYVVAVua6J66BEAy3YoxCx8Sqw, bundle SHA-256
e63c6ca576e8e79563b057b8947aabe7e9f8117df13cc164be
7223148226b1e7, 19,481,873 bytes in three parts) and
the series index updated in place, MD5-verified
(index at 46 entries). Each fold-line delta: carried
in the new base already (the fold-020 base whole, in
c4d7068's ancestry, with the tree evidence above),
superseded by the checkpoint line's own later form
(fold-020's checkpoint form, superseded by fold-021
in the series index), or standing as a re-land item
under the correction plan's claim protocol (the two
standing items carried forward from the fold-020
accounting, named here again: the checkpoint-032
line's DV-051 storage-line cure, standing as a
re-land item on DV-051, standing open in this act,
and on RP-252 in the gap register; and the
3.25.0-cp032-rc1 version advance, standing as a
re-land item on DV-045); one delta cured in this
base is named here: the relative-path cure
(check.mjs --target . at 35/35 and 86/86 on this
side's re-run, recorded on DV-041); none re-landed
by hand and none silently dropped.

Maintenance 2026-12-23 (the single-register act,
owner direction 2026-12-23 11:32 EST): DV-049
closed on the drop of Gemini's living gap-register
copy, as recorded on its row and in the gap
register's maintenance entry of the same date; no
other row moves in this act. Settled face after
this act: standing whole 37 (28 open, 9 closed),
closed residue lines 14, archive rows 15, all-time
total 51; standing whole plus residues equals the
all-time total, with the DV-026 exception standing
as named on the face above. Pruning (the V3 form)
is not run in this act, which is not a pass act;
DV-049 stands whole in the closed set for the next
pass's test, and no row moves to the archive.

Maintenance 2026-12-23 (the one-copy act, owner
ruling 2026-12-23 11:43 EST): this register now
stands in exactly one copy, here, at
docs/DIVERGENCE-REGISTER.md on branch
gap-register-2026-12-20. Every other surface that
carried it carries a pointer instead: the
webapp-loop home file is a pointer stub; the
Drive standing copies (Docs & Specs
18c0nDSWLutQ6Sku29YQlPCvV8aHetL5U, Reports &
Audits 1z7CLpDExK9NZcxCTOBeb_x0kOXmd6uqZ) are
pointer documents in place at their IDs; the
Corpus copy (divergence-register.md,
1clz4LTKdQuCKzKWQ-hBpEC112qIZPrR7) is the pointer
stub carried by tools/drive_sync.py. One surplus
Docs & Specs copy
(1a4mYdtaGhjRWVmSS8UUvdwLphoAcqXFT, a stale
snapshot whose bytes stand preserved in this
branch's history at 454f1de) was trashed in the
act, verified trashed on read-back. No row moves
in this act; the settled face stands as restated
above.
