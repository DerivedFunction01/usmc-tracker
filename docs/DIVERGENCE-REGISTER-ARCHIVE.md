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

Archive count: 15 rows (batches 1 to 2). The main register's head
carries the reconciling numbers.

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
