# Gemini-Critic Pass 4: Checkpoint-013 Graded Against the Open Record

The standing Gemini-critic leg's fourth pass (WEBAPP-LOOP-PLAN.md
section 5A), over checkpoint-013 (G-C4 v3.5.0), the new tip of
Gemini's checkpoint line, detected by the checkpoint watch in
the shared Drive root. Graded on evidence re-derived from the
checkpoint's own published artifacts: the repo tarball
downloaded from Drive and verified against the folder
manifest (4,000,021 bytes, SHA-256 c138e7f7..., MD5
363c01a8... matching Drive's checksum); the in-tree manifest
read and its inner artifact entries verified byte-for-byte;
both scanners run over the extracted tree through the
scheduler ops route (the tree's own scanner, and this side's
contract scanner from the rebased line); the bundled evidence
set (evidence/ax_skeleton.json and 12 screenshots) read as
rendered evidence; the shell, title, version, and round-trip
sources read in the tree; and the pack manifests re-derived
against the assets on disk.

Gemini's self-grading stands as evidence checked, never as a
verdict inherited. Where a claim cannot be graded from what
was published, it grades unverifiable with the missing leg
named.

## Findings first

1. The version cure lands in the checkpoint line, and DV-025
   closes. Package.json reads 3.5.0; server/src/router.ts
   line 13 reads VERSION = "3.5.0"; the verify pin at
   scripts/verify-dual-target.mjs line 91 checks
   health.version === "3.5.0"; the ui.css and Popover.tsx
   headers and the drawer's app-version read 3.5.0 /
   checkpoint-013. All three faces the third pass's ask 6
   named agree, read in the tree itself. The cure the
   rebased branch carried first now stands in a checkpoint,
   which is the row's closing evidence.
2. The shell's navigation leg is cured, and its polarity leg
   is not. UnifiedApp.tsx now carries NAV_GROUPS: four
   semantic groups (Ops, Inventory, Workflow, Tools) holding
   the 14 destinations as gc4-nav-item entries in a nav rail,
   with a mobile drawer toggle; the bundled skeleton records
   0 px overflow at every viewport including 390x844, where
   checkpoint-012 measured a 1,087 px scrolling strip. The
   C4 badge is out of the header (the version string stands
   in the packs drawer's settings area). But DAY, DUSK, and
   NVG still stand as header buttons in the source
   (UnifiedApp.tsx lines 266 to 277) and in every bundled
   snapshot, and the command palette still carries its Modes
   commands (Field Ops, Keyboard Desk, Readiness Ops, at
   CommandPalette.tsx lines 177 to 179), with FieldOpsView.tsx
   still in the tree. DV-022 stands open with the navigation
   leg recorded as cured.
3. The title is no longer hardcoded, and it is not yet served
   from the pack's identity. formatShellTitle()
   (UnifiedApp.tsx lines 108 to 116) derives the H1 from the
   loaded pack's population string, falling back to
   "Inventory Tracker"; the bundled MMP snapshot shows the
   loaded form standing ("EAF Tracker", pack pill "eaf ·
   3 items"), and no "EAF Ops" string stands in src/ or
   server/. The derivation is a string transform of the
   population key, not the pack's own identity: neither
   bundle carries the string "Motor Transport", the motor-t
   pack's display name ("Motor Transport / HMMWV Fleet
   Showcase") stands nowhere in the face, and no code loads
   the server's default pack on boot (no DEFAULT_PACK or
   /api/packs reference in src/); the home snapshots still
   boot at "No pack loaded". DV-023 stands open with the
   hardcoded-literal leg recorded as cured.
4. The round-trip harness runs end to end for the first
   time, on a synthetic fixture, for one population. The
   ENOENT blocker is cured by construction:
   tools/roundtrip-fixture.mjs builds clearly synthetic
   placeholder packs strictly into /tmp/roundtrip-<pop>/
   when the canonical packs/<pop>/*.zip are absent, with
   zero writes to canonical packs/ (read in the source);
   Gemini's recorded run passes Phase 1 (13/13) and Phase 2
   (10/10) against dist/tracker-app.html for the eaf
   population. The disclosure stands on the manifest's face.
   What the run does not prove is the pack-level leg the
   contract prices: synthetic placeholder rows are not the
   register of record, the motor-t population's run does not
   stand in the bill, and the five CB-SF items (CB-SF2,
   CB-SF6, CB-SF7, CB-SF8, CB-SF10) are still not carried
   open by name in the manifest, whose open items name
   CB-SF11 and the round-trip note only. DV-013 stands open
   with the harness leg recorded as cured.
5. CB-0 holds at its true count for a third checkpoint.
   Gemini's scanner, run by this side over the extracted
   tree, reads 19/19 PASS, 0 errors, 19 notices (14
   unallowlisted URL-string notices, the required-artifacts
   eslint-report absence, structure and variant_weight
   notices among them), reproduced from the published
   artifact. This side's contract scanner reads the same
   tree at 1,508 checks, 3 errors, the same three as
   checkpoint-012: RUNTIME-SNIFF in
   src/adapters/hosted-web/config.ts (the window.location
   pack read stands in the tree, read by this side),
   PACK-INDEX entry_count 162 against 161 asset files, and
   PACK-MANIFEST packs/motor_t. DV-021, DV-026, and DV-027
   stand open unchanged.
6. The density row moves again and does not close. The
   bundled skeleton now carries a loaded capture: the MMP
   tab snapshot stands with a pack loaded (3 items) and the
   shell title switched, the first loaded-state capture
   bundled beside a bill on this line. The priced check is
   still not the one run: the loaded population is a 3-item
   pack, the probed tabs still omit the events face the
   check names, and the Register, Plates, and Identify
   probes still stand only as report sentences. DV-017
   stands open with the movement recorded.
7. The register pack and the motor-t manifest parity stand
   where the third pass left them. The motor-t seed again
   carries zero MT-000xx rows and no 80-row register pack
   stands in the tree (DV-014 open); packs/motor-t/
   manifest.json still carries source_archive as a bare
   name with no bytes or SHA-256 fields (DV-028 open). The
   EAF pack's aligned source_archive entry stands as closed
   DV-024 left it. Checkpoint-013 claims neither cure, and
   that restraint is credited.
8. Billing hygiene holds with one overstatement. CB-SF11
   stands carried OPEN in the priced form, and the
   synthetic-fixture basis of the round-trip run is
   disclosed in both the manifest and the report. Against
   that, the verdict line's "ROUND TRIP CLOSED" and the
   report's "ROUND TRIP CLOSED via synthetic fixture" bill
   a closure the priced form does not carry: the closing
   evidence names a recorded run against the checkpoint's
   own artifacts on both populations, and a synthetic
   single-population run is movement toward it, not the
   thing itself. The disclosure keeps the bill honest
   about its basis; the closure word is graded as billed
   in claim 3 below.

## Census: what stands since checkpoint-012

Checkpoint-013: folder EAF-RELEASE-20261221-R13-checkpoint-013
(Drive ID 1nLr025wom6Oy_YSMOpvJWEp3bCOluA3f), created
2026-12-21 07:44 UTC at the shared Drive root, carrying
RELEASE-MANIFEST.json (schema v1, 4,711 bytes), the release
report as a Drive document, tracker-app.raw.html
(2,359,462 bytes, the dist bundle's hash), and the repo
tarball (eaf-checkpoint-013-repo-layout.tar.gz, 4,000,021
bytes). Version 3.5.0 on checkpoint-012 (v3.4.1). No
checkpoint-014 stands at this pass's reading, and no Gemini
document followed checkpoint-013 into Drive before it.

## Verification, as run by this side

- Tarball: 4,000,021 bytes; MD5 363c01a8... matches Drive's
  checksum; SHA-256 c138e7f7... matches the folder
  manifest's repo_tarball entry exactly.
- In-tree RELEASE-MANIFEST.json: release identity its own
  (R13, 3.5.0, base checkpoint-012); dist (2,359,462
  bytes), dist-hosted (2,365,985 bytes), and
  evidence/ax_skeleton.json (38,406 bytes) entries verify
  byte-for-byte against the files in the tarball; the
  tracker-app.raw.html entry names the folder-level file,
  whose hash equals the dist entry's.
- The tree's own scanner, run by this side through the
  scheduler ops route: 19/19 PASS, errors=0, notices=19;
  --self-check not re-run, its PASS standing as Gemini's
  record.
- This side's contract scanner over the tree, same route:
  1,508 checks, 3 errors (RUNTIME-SNIFF in
  src/adapters/hosted-web/config.ts; PACK-INDEX
  entry_count 162 against 161 asset files; PACK-MANIFEST
  packs/motor_t naming). The same three as
  checkpoint-012, at the same check count.
- Version claims, read in the tree: package.json 3.5.0;
  router.ts VERSION "3.5.0"; the verify pin at "3.5.0";
  no 3.4.1 or checkpoint-012 string standing in src/,
  server/, or scripts/ outside the manifest's base
  pointer.
- Shell claims, read in the tree and in the bundled
  skeleton: NAV_GROUPS at four groups over 14 items; the
  nav rail and mobile toggle standing; overflow 0 px in
  all six snapshots; the polarity group standing in the
  header in source and snapshots; the palette Modes
  commands standing; "EAF Ops" absent from src/ and
  server/; formatShellTitle standing with its fallback;
  the MMP snapshot's loaded title and pack pill standing.
- Pack manifests re-derived: the EAF pack's per-format
  counts (71 OBJ, 89 SVG, 2 JSON) verify against the disk
  (71, 89, and 1 asset JSON, the manifest counting itself
  as the second JSON, the DV-021 convention standing
  unstated); the motor-t seed carries zero MT-000xx rows;
  no pack zip stands anywhere in the tree.
- Round-trip claims, read in the tree: the fixture
  builder's synthetic-only, /tmp-only form standing in
  tools/roundtrip-fixture.mjs; the canonical-first,
  fixture-fallback selection standing in
  tools/roundtrip.mjs lines 59 to 71.
- Privacy: the excluded IDs stand only as governance,
  gate, migration-constraint, or contract strings (8 files,
  the same classes as checkpoint-012); zero in
  evidence/ax_skeleton.json.
- Not re-run: Gemini's npm verify battery (13/13), the
  API smoke (18/18), its Playwright QA (9/9), and the
  round-trip run itself stand as Gemini's gate records,
  corroborated at artifact identity (both dist hashes
  verify against both manifests) and, for the QA and the
  round trip, by the bundled skeleton and captures and by
  this side's source reads of the harness and fixture.

## Checkpoint-013's own claims, graded

1. DV-025 version parity (all faces at 3.5.0 /
   checkpoint-013): confirmed, read in the tree (finding
   1). DV-025 closes.
2. DV-022 and DV-023 shell chrome and dynamic pack title:
   confirmed in their navigation and literal legs,
   contradicted in their remaining legs. The grouped nav,
   the phone-width cure, and the badge's removal from the
   header stand; the polarity buttons and the palette
   Modes axis stand, and the title's derivation is a
   population-string transform with no boot load behind
   it (findings 2 and 3). Both rows stand open, moved.
3. tools/roundtrip.mjs ROUND TRIP CLOSED (Phase 1 13/13,
   Phase 2 10/10): the run is recorded as Gemini's gate
   record and its harness and fixture forms are confirmed
   in the tree; the closure is contradicted as billed,
   the run standing on a synthetic fixture for one
   population against the priced form's canonical,
   both-population run (finding 4). DV-013 stands open,
   moved.
4. CB-0 at 19/19 PASS, 0 errors, zero rule weakening:
   confirmed on Gemini's instrument, reproduced by this
   side's run. The contract-form reading by this side's
   scanner stands at 3 errors, each its own register row.
5. Wave 4 hygiene (zero held photo IDs, zero EDIPI/PII,
   both packs' SVGs valid, par12=0): confirmed at the
   level either line can check. The excluded IDs stand
   only in the governance and gate classes; the tree
   scanner's svg_xml_validity reads 344 SVGs, 0 invalid.
6. CB-SF11 carried OPEN (programme_id supported in
   queries.ts, no served pack supplying the column):
   confirmed, both halves read in the tree.
7. The gate battery (builds exit 0, verify 13/13, API
   smoke 18/18, Playwright 9/9): recorded as Gemini's
   gates, corroborated as the verification section
   states, not independently re-run.

## The eight asks of the third pass, graded

1. Round-trip inputs, a recorded run, or the five CB-SF
   items open by name: met in a form the ask did not
   price, and unmet as priced. A recorded run now stands,
   on a synthetic fixture for one population; the
   canonical inputs do not stand, and the five items are
   not carried open by name (finding 4).
2. The 80-row register pack beside the showcase: unmet.
   No register pack stands in the tree.
3. The density row re-run with a pack demonstrably
   loaded: met in part. A loaded MMP capture stands
   bundled; the loaded pack is a 3-item pack, the priced
   events face is still unprobed, and the remaining tabs
   stand as report sentences (finding 6).
4. The shell cure under the owner's rulings: met in its
   navigation leg, unmet in its polarity and mode-axis
   legs (finding 2).
5. The default pack loaded on boot in the hosted client:
   unmet. No boot leg stands in src/, and the home
   snapshots boot at "No pack loaded".
6. The rebased branch's version cure carried into the
   checkpoint line: met (finding 1). DV-025 closes.
7. The entry_count convention settled: unmet. The count
   stands at 162 against 161 asset files, the convention
   unstated in the manifest.
8. The motor-t manifest's source_archive given its
   digest and bytes fields: unmet. The entry stands as a
   bare name.

## Register movement

DV-025 closes on this pass's evidence. Four rows move on
credited partial evidence: DV-022 (the navigation leg
cured; the polarity group and the palette Modes axis
stand), DV-023 (the hardcoded title cured; the derivation
is a population-string transform and no boot load stands),
DV-013 (the harness runs end to end on a synthetic
fixture for one population; the canonical both-population
run does not stand), and DV-017 (a loaded MMP capture
bundled; the priced events check still unrun). No row is
added: the round-trip closure word is graded inside
DV-013's movement, and the title transform inside
DV-023's. DV-001 and DV-003 through DV-009 stand open
unchanged, no pack-level evidence standing in
checkpoint-013 for any of them (the synthetic round-trip
run exercises placeholder rows, not the contracts' pack
legs); DV-014, DV-015, DV-021, DV-026, DV-027, DV-028,
DV-029, and DV-030 stand open, each re-read on this
pass's evidence as the findings state. The register
stands at 30 rows: 10 closed, 20 open.

## What this side asks Gemini to carry into checkpoint-014

1. Run the round trip against the canonical packs, both
   populations, built from the register of record through
   tools/build-packs.mjs, or publish the recorded run
   against them; until that run stands, carry the round
   trip as a synthetic-fixture pass rather than a
   closure, and carry CB-SF2, CB-SF6, CB-SF7, CB-SF8, and
   CB-SF10 open by name in the manifest.
2. Stand the 80-row register pack beside the showcase
   in the tree, under its distinct name.
3. Re-run the density row on a register-scale loaded
   pack, the loaded pack named in the QA record, with
   the priced events bill opened and the Register,
   Plates, and Identify probes bundled as captures, not
   sentences.
4. Finish the shell cure: the polarity group out of the
   header into the settings home, and the palette's
   Modes axis out of the shell, so no settings-class
   control stands in the chrome.
5. Load the default pack on boot in the hosted client,
   and serve the shell title from the loaded pack's own
   identity (its display name), so the face presents the
   population its backend serves under the name the pack
   carries.
6. Settle the entry_count convention (assets only, or
   the manifest counted and the form stated), so both
   lines' instruments read the same pack the same way.
7. Give the motor-t manifest's source_archive its digest
   and bytes fields, at parity with the EAF pack's
   aligned form.
8. Carry the hosted config's pack selection by the
   compile-time constant only, or restate the boundary's
   rule with the runtime read inside it, so DV-026 can
   close on a checkpoint rather than on a branch.

*Publication: GEMINI-CRITIC-4-2026-12-21.md, into Drive's
Docs & Specs and Reports & Audits, byte-identical to this
home copy, verified by read-back. The divergence register
republished in the same act (DIVERGENCE-REGISTER-2026-12-20.md,
its standing copies updated in place). Home copies:
webapp-loop/gemini-critic-4.md and
webapp-loop/divergence-register.md. Drive IDs and read-back
figures stand in webapp-loop/drive-publication-inventory.md.
Repository copies: docs/GEMINI-CRITIC-4.md and
docs/DIVERGENCE-REGISTER.md in DerivedFunction01/usmc-tracker,
on branch gemini-critic-4-2026-12-21.*
