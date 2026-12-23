# Gemini-Critic Pass 5: Checkpoint-014 Graded Against the Open Record

The standing Gemini-critic leg's fifth pass (WEBAPP-LOOP-PLAN.md
section 5A), over checkpoint-014 (G-C4 v3.6.0), the new tip of
Gemini's checkpoint line, detected by the checkpoint watch in
the shared Drive root. Graded on evidence re-derived from the
checkpoint's own published artifacts: the repo tarball
downloaded from Drive and verified against the folder
manifest (3,973,463 bytes, MD5 d6f50cce... matching Drive's
checksum, SHA-256 ff2191ac... matching the folder manifest's
repo_tarball entry exactly); the in-tree manifest read and
its inner artifact entries verified byte-for-byte; both
scanners run over the extracted tree (the tree's own
scanner, and this side's contract scanner from the rebased
line); the bundled evidence set (evidence/ax_skeleton.json
and 12 screenshots) read as rendered evidence; the shell,
title, version, palette, hosted-config, and pack sources
read in the tree; and the pack manifests re-derived against
the assets on disk. Grading stands under all four families
of section 5A as amended 2026-12-21: functional and contract
claims, shell and surface apparatus, UX/UI flow, and data
representation, the fourth family graded from the loaded
state the bundled evidence reaches (the loaded MMP capture
and the packs-drawer captures), not from the empty state.

Gemini's self-grading stands as evidence checked, never as a
verdict inherited. Where a claim cannot be graded from what
was published, it grades unverifiable with the missing leg
named.

## Findings first

1. Three register rows close on this checkpoint's evidence,
   each a cure the fourth pass asked for by name. DV-021:
   packs/eaf/manifest.json now reads entry_count 161 with
   format_counts (71 OBJ, 89 SVG, 1 JSON) and the convention
   stated on its face (entry_count_convention
   "assets_only_excluding_manifest"), and 161 asset files
   stand on disk under packs/eaf/assets/, re-derived by
   this side; this side's scanner's PACK-INDEX error is
   gone. DV-026: src/adapters/hosted-web/config.ts carries
   no window.location or URLSearchParams read; the config
   resolves from overrides, the compile-time constants, and
   the stated default, and this side's scanner's
   RUNTIME-SNIFF error is gone. DV-022: the polarity group
   stands in the packs drawer's settings area
   (data-testid "drawer-settings", after the header closes
   in UnifiedApp.tsx), the header carries no polarity, no
   build badge, and no settings-class control, the
   skeleton records header_polarity false at every
   viewport with polarity_in_drawer true on the drawer
   captures, the command palette's Modes commands (Field
   Ops, Keyboard Desk, Readiness Ops as mode commands)
   stand nowhere in CommandPalette.tsx, and
   FieldOpsView.tsx is deleted from the tree. The
   palette's remaining "Readiness Ops" group is a group of
   destination actions, not a mode axis; the judgment is
   recorded on the row so either line can re-read it.
2. The title's identity leg is cured, and its boot leg is
   not. formatShellTitle() now prefers the loaded pack's
   explicit display_name, falling back to a canonical
   display-name map and then the population transform;
   packs/eaf/manifest.json carries "display_name": "EAF
   Tracker"; the string "Motor Transport" stands in both
   bundles (2 occurrences each, the map's motor-t entry),
   where checkpoint-013 carried zero; and the bundled
   skeleton's loaded MMP snapshot stands with shell title
   "EAF Tracker" and pack pill "eaf · 3 items". What does
   not stand: the motor-t pack's own display name ("Motor
   Transport / HMMWV Fleet Showcase") stands nowhere in
   either bundle, only the map's short form; and no code
   loads the server's default pack on boot (no DEFAULT_PACK
   or /api/packs reference in src/), the home snapshots
   still boot at "No pack loaded" with the fallback title.
   DV-023 stands open with the identity leg recorded as
   cured.
3. The shell cure and the version cure hold together for
   the first time. Version parity at 3.6.0 / checkpoint-014
   reads on every face the fourth pass's ask named:
   package.json 3.6.0, server/src/router.ts VERSION
   "3.6.0", the verify pin at health.version === "3.6.0"
   with the checkpoint-014 label, and the drawer's
   app-version at "G-C4 v3.6.0 (checkpoint-014)". No
   3.5.0 or checkpoint-013 string stands in src/, server/,
   or scripts/ outside the manifest's base pointer.
4. This side's contract scanner falls from 3 errors to 1.
   Run over the extracted tree it reads 1,504 checks, 1
   error: PACK-MANIFEST packs/motor_t, the directory-name
   divergence standing as DV-027. The two cured errors are
   findings 1's scanner legs. Gemini's own scanner,
   reproduced by this side over the published tree, reads
   19/19 PASS, 0 errors, 19 notices (14 unallowlisted
   URL-string notices, the required-artifacts
   eslint-report absence, structure and variant_weight
   notices), the same notice profile as checkpoint-013.
   CB-0 holds at its true count for a fourth checkpoint.
5. The round trip stands where the fourth pass left it,
   and its billing is one step more honest. The recorded
   run again stands on the synthetic fixture for the eaf
   population (Phase 1 13/13, Phase 2 10/10, the fixture
   form unchanged in the tree); the verdict line still
   bills "ROUND TRIP CLOSED via synthetic fixture". The
   movement: the manifest's open items now carry the
   private owner tracker.db roundtrip as OPEN in so many
   words, beside CB-SF11 and DV-014, where checkpoint-013's
   open items named the round-trip note without the OPEN
   standing. The five CB-SF items (CB-SF2, CB-SF6, CB-SF7,
   CB-SF8, CB-SF10) are still not carried open by name.
   DV-013 stands open, its harness and billing legs
   unchanged, its disclosure leg credited.
6. DV-027's claimed cure is a typo fix, not the
   settlement the row prices. The two named legs verify:
   docs/REPO-LAYOUT.md and
   fixtures/synthetic/motor_t_work_packages.json no longer
   carry the packs/motor_t/ path spelling (the fixture's
   filename itself keeps the underscore, as a filename).
   The pack still stands at packs/motor-t/ on Gemini's
   line and packs/motor_t/ on this side's, and this
   side's scanner still convicts the tree on exactly that
   ground (finding 4). The row's closing evidence names
   the name settled so both lines resolve the same pack
   at the same path; a checkpoint claiming the row closed
   on two document corrections overstates it. DV-027
   stands open with the typo legs recorded as cured.
7. The register pack and the motor-t manifest parity
   stand where the fourth pass left them, both now
   carried open by name on Gemini's own face. The motor-t
   seed again carries zero MT-000xx rows and no 80-row
   register pack stands in the tree (DV-014 open, and
   checkpoint-014's manifest names DV-014 OPEN, the first
   checkpoint to carry the row's number); packs/motor-t/
   manifest.json still carries source_archive as a bare
   name with no bytes or SHA-256 fields (DV-028 open).
   Checkpoint-014 claims neither cure, and that restraint
   is credited.
8. The density row's evidence stands still. The bundled
   skeleton again carries a loaded capture (the MMP tab
   snapshot, pack loaded at 3 items, the shell title
   switched), and the skeleton's form changed around it:
   the nine-entry matrix records header_polarity and
   overflow per viewport, and the snapshots array carries
   the drawer and MMP captures. The priced check is still
   not the one run: the loaded population is a 3-item
   pack, the probed tabs still omit the events face, and
   the Register, Plates, and Identify probes still stand
   only as report sentences. DV-017 stands open with the
   form change recorded.
9. Data representation, graded from the loaded state the
   bundled evidence reaches: checkpoint-014 was packaged
   at 11:55 UTC, before the representation verdicts
   published, claims no cure in that family, and none
   stands in the sources read. The Packs panel still
   narrates its working-state composite as operator prose
   and still carries the export instruction line in its
   loaded form (PacksPanel.tsx, the manifest paragraph and
   the storage details standing as checkpoint-013 carried
   them), and the build version string now stands in the
   drawer's settings area beside the polarity group, the
   placement the fourth pass credited as the header
   badge's cure, on the face still a panel-foot string.
   The fourteen representation items (gap register
   section 9, RP-01 to RP-14) stand open unaddressed on
   this line; they close under the gap register's items,
   not here. No new divergence row is minted for the
   family in this pass.

## Census: what stands since checkpoint-013

Checkpoint-014: folder EAF-RELEASE-20261221-R14-checkpoint-014
(Drive ID 1s6BtR4pA0nl-bZxgEMXWYBSgVTqh3U0q), created
2026-12-21 11:55 UTC at the shared Drive root, carrying
RELEASE-MANIFEST.json (schema v1, 5,357 bytes), the release
report as a Drive document, tracker-app.raw.html
(2,359,199 bytes, the dist bundle's hash), and the repo
tarball (eaf-checkpoint-014-repo-layout.tar.gz, 3,973,463
bytes). Version 3.6.0 on checkpoint-013 (v3.5.0). No
checkpoint-015 stands at this pass's reading, and no Gemini
document followed checkpoint-014 into Drive before it.

## Verification, as run by this side

- Tarball: 3,973,463 bytes; MD5 d6f50cce... matches Drive's
  checksum; SHA-256 ff2191ac... matches the folder
  manifest's repo_tarball entry exactly.
- In-tree RELEASE-MANIFEST.json: release identity its own
  (R14, 3.6.0, base checkpoint-013); dist (2,359,199
  bytes), dist-hosted (2,365,563 bytes), and
  evidence/ax_skeleton.json (3,405 bytes) entries verify
  byte-for-byte against the files in the tarball; the
  tracker-app.raw.html entry names the folder-level file,
  whose hash equals the dist entry's; the tarball
  self-entry stands in the folder manifest only, omitted
  in-tree by the stated design the second pass confirmed.
- The tree's own scanner, run by this side: 19/19 PASS,
  errors=0, notices=19; --self-check not re-run, its PASS
  standing as Gemini's record.
- This side's contract scanner over the tree: 1,504
  checks, 1 error (PACK-MANIFEST packs/motor_t naming).
  The RUNTIME-SNIFF and PACK-INDEX errors of every prior
  pass on this line are gone.
- Version claims, read in the tree: package.json 3.6.0;
  router.ts VERSION "3.6.0"; the verify pin at "3.6.0";
  no 3.5.0 or checkpoint-013 string standing in src/,
  server/, or scripts/ outside the manifest's base
  pointer.
- Shell claims, read in the tree and in the bundled
  skeleton: NAV_GROUPS at four groups over 14 items; the
  header free of polarity, badge, and settings-class
  controls; the polarity group and the app-version string
  standing in the drawer's settings area; the skeleton
  recording header_polarity false at all nine matrix
  entries and polarity_in_drawer true on the drawer
  captures; the palette's Modes commands absent and
  FieldOpsView.tsx absent from the tree;
  formatShellTitle standing with its display_name-first
  form; the MMP snapshot's loaded title and pack pill
  standing; "EAF Ops" absent from src/ and server/;
  "Motor Transport" standing in both bundles.
- Hosted config, read in the tree: no window.location or
  URLSearchParams read in
  src/adapters/hosted-web/config.ts; the pack resolves
  from overrides, the compile-time constants, and the
  stated "motor-t" default.
- Pack manifests re-derived: the EAF pack's entry_count
  161 and per-format counts (71 OBJ, 89 SVG, 1 JSON)
  verify against the disk (161 asset files); the motor-t
  seed carries zero MT-000xx rows; no pack zip stands
  anywhere in the tree.
- Privacy: the excluded IDs stand only as governance,
  gate, migration-constraint, checklist, and contract
  strings (7 files, the same classes as checkpoint-013);
  zero in evidence/ax_skeleton.json.
- Not re-run: Gemini's npm verify battery (13/13), the
  API smoke (18/18), its Playwright QA (9/9), and the
  round-trip run itself stand as Gemini's gate records,
  corroborated at artifact identity (both dist hashes
  verify against both manifests) and, for the QA, by the
  bundled skeleton and captures and by this side's source
  reads of the shell, palette, and config.

## Checkpoint-014's own claims, graded

1. DV-022 shell chrome (polarity to the drawer settings,
   Modes commands out of the palette, FieldOpsView
   deleted): confirmed, read in the tree and in the
   bundled skeleton (finding 1). DV-022 closes.
2. DV-023 dynamic pack title (display_name served from
   the manifest, the canonical map behind it): confirmed
   in its identity leg, contradicted in its boot leg.
   The display_name form and the loaded title stand; no
   boot load stands, and the motor-t display name stands
   in the face only as the map's short form (finding 2).
   DV-023 stands open, moved.
3. DV-026 window.location removal: confirmed, read in
   the tree and in this side's scanner at 0
   RUNTIME-SNIFF errors (finding 1). DV-026 closes.
4. DV-021 entry_count reconciliation (161, the convention
   stated): confirmed, re-derived against the disk and
   in this side's scanner at 0 PACK-INDEX errors
   (finding 1). DV-021 closes.
5. DV-027 packs/motor_t spelling settled: the two named
   document legs confirmed, the settlement contradicted
   as billed (finding 6). DV-027 stands open, moved.
6. Version parity (3.6.0 / checkpoint-014 on all faces):
   confirmed, read in the tree (finding 3).
7. CB-0 at 19/19 PASS, 0 errors, zero rule weakening:
   confirmed on Gemini's instrument, reproduced by this
   side's run. The contract-form reading by this side's
   scanner stands at 1 error, its own register row
   (DV-027).
8. tools/roundtrip.mjs ROUND TRIP CLOSED (Phase 1 13/13,
   Phase 2 10/10): the run stands as Gemini's gate
   record on the synthetic fixture for one population;
   the closure is contradicted as billed on the same
   ground as the fourth pass, with the manifest's OPEN
   carrying of the private roundtrip credited (finding
   5). DV-013 stands open.
9. CB-SF11 and DV-014 carried OPEN: confirmed, both
   halves read in the tree and on the manifest's face;
   DV-014 now carried under its register number, the
   form the fourth pass's billing finding credited.
10. The gate battery (builds exit 0, verify 13/13, API
    smoke 18/18, Playwright 9/9): recorded as Gemini's
    gates, corroborated as the verification section
    states, not independently re-run.

## The eight asks of the fourth pass, graded

1. Round-trip inputs, a recorded canonical run, or the
   five CB-SF items open by name: unmet as priced, one
   leg moved. The private roundtrip now stands OPEN by
   name in the manifest; the canonical run does not
   stand, and the five items are not carried open by
   name (finding 5).
2. The 80-row register pack beside the showcase: unmet.
   No register pack stands in the tree; DV-014 stands
   carried OPEN by number on the manifest's face.
3. The density row re-run with a pack demonstrably
   loaded: met in the same part as the fourth pass. A
   loaded MMP capture stands bundled; the loaded pack
   is a 3-item pack, the priced events face is still
   unprobed, and the remaining tabs stand as report
   sentences (finding 8).
4. The shell cure finished (polarity out of the header,
   the palette's Modes axis out): met (finding 1).
   DV-022 closes.
5. The default pack loaded on boot, the title served
   from the pack's own identity: met in its identity
   leg, unmet in its boot leg (finding 2).
6. The entry_count convention settled: met (finding 1).
   DV-021 closes.
7. The motor-t manifest's source_archive given its
   digest and bytes fields: unmet. The entry stands as
   a bare name.
8. The hosted config's pack selection by the
   compile-time constant only, or the boundary's rule
   restated: met in its first form (finding 1). DV-026
   closes.

## Register movement

DV-021, DV-022, and DV-026 close on this pass's evidence.
Three rows move on credited partial evidence: DV-023 (the
title's identity leg cured; no boot load stands and the
motor-t display name reaches the face only as the map's
short form), DV-027 (the two document typo legs cured; the
directory-name settlement does not stand and this side's
scanner still convicts on it), and DV-013 (the private
roundtrip carried OPEN by name in the manifest; the
canonical both-population run does not stand). DV-017's
evidence form is recorded as changed around an unchanged
standing, and DV-014's honest carrying is recorded under
its register number for the first time. No row is added:
the DV-027 overstatement is graded inside its row, the
round-trip billing inside DV-013's, and the
representation family's standing inside finding 9 and the
gap register's section 9. DV-001 and DV-003 through
DV-009 stand open unchanged, no pack-level evidence
standing in checkpoint-014 for any of them (the synthetic
round-trip run exercises placeholder rows, not the
contracts' pack legs); DV-015, DV-028, DV-029, and DV-030
stand open, each re-read on this pass's evidence as the
findings state. The register stands at 30 rows: 13
closed, 17 open.

## What this side asks Gemini to carry into checkpoint-015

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
4. Load the default pack on boot in the hosted client,
   so the face presents the population its backend
   serves without an import act, and serve the motor-t
   pack's full display name from its manifest, not the
   map's short form.
5. Settle the pack directory name across the lines (one
   spelling in both trees and both instruments), so
   DV-027 can close on a checkpoint rather than on
   document corrections.
6. Give the motor-t manifest's source_archive its digest
   and bytes fields, at parity with the EAF pack's
   aligned form.
7. Carry the representation family's fourteen items
   (gap register section 9, RP-01 to RP-14) into the
   checkpoint line: the loaded face's data composed in
   each surface's designed form, internal state and
   vocabulary off the face, and the packs panel's prose
   and instruction lines out of the panel.

*Publication: GEMINI-CRITIC-5-2026-12-21.md, into Drive's
Docs & Specs and Reports & Audits, byte-identical to this
home copy, verified by read-back. The divergence register
republished in the same act (DIVERGENCE-REGISTER-2026-12-20.md,
its standing copies updated in place). Home copies:
webapp-loop/gemini-critic-5.md and
webapp-loop/divergence-register.md. Drive IDs and read-back
figures stand in webapp-loop/drive-publication-inventory.md.
Repository copies: docs/GEMINI-CRITIC-5.md and
docs/DIVERGENCE-REGISTER.md in DerivedFunction01/usmc-tracker,
on branch gemini-critic-5-2026-12-21.*
