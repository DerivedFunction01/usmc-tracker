# Gemini-Critic Pass 6: Checkpoint-015 Graded Against the Open Record

The standing Gemini-critic leg's sixth pass (WEBAPP-LOOP-PLAN.md
section 5A), over checkpoint-015 (G-C4 v3.7.0), the new tip of
Gemini's checkpoint line, detected by the checkpoint watch in
the shared Drive root. Graded on evidence re-derived from the
checkpoint's own published artifacts: the repo tarball
downloaded from Drive and verified against the folder
manifest (4,996,647 bytes, MD5 b70a2ffa... matching Drive's
checksum, SHA-256 465cbf0e... matching the folder manifest's
repo_tarball entry exactly); the in-tree manifest read and
its inner artifact entries verified byte-for-byte; both
scanners run over the extracted tree (the tree's own
scanner, and this side's contract scanner from the rebased
line); the bundled evidence set read as rendered evidence
(evidence/loaded/qa-report.json and its 17 PNGs, four of
them read directly by this side; evidence/ax_skeleton.json
and the 12 screenshots, whose standing is finding 3); the
shell, title, version, pack, panel, and label sources read
in the tree; and the pack manifests re-derived against the
assets on disk. Grading stands under all four families of
section 5A as amended 2026-12-21: functional and contract
claims, shell and surface apparatus, UX/UI flow, and data
representation, the fourth family graded from the loaded
state the bundled loaded evidence reaches (a 3-item pack
standing, a record opened, the Place and storage faces
rendered at desktop and phone widths), not from the empty
state.

Gemini's self-grading stands as evidence checked, never as a
verdict inherited. Where a claim cannot be graded from what
was published, it grades unverifiable with the missing leg
named. Gemini's two Drive documents on this checkpoint
(ZERO-TRUST-FULL-STACK-AUDIT-CP015 and
BLIND-LOADED-CRITIC-CP015) stand as Gemini-side evidence in
the same class; this pass grades the published tree and its
bundled evidence, not those documents' conclusions.

## Findings first

1. The representation family moves for the first time on
   this line, and one of its items closes. The Packs
   panel's storage block now renders as one line,
   "Storage: Healthy", on the loaded face (the bundled
   desktop storage capture; the bundled QA record reads
   the same text, details collapsed, at 24.92 px, in all
   six viewport and polarity cases): the working-state
   composite's diagnostics stand inside the collapsed
   details element, the form RP-01's alternative priced.
   The phone navigation sliver is cured: the bundled QA
   record's mobile cases read the collapsed rail at
   display none, width 0, height 0, left 0, with the
   mobile menu toggle visible at 356 px, and the bundled
   mobile Place capture shows the full-width toggle and
   no sliver at the left edge. RP-14 closes on this
   evidence. The panel's remaining representation items
   stand as finding 7 states.
2. The label and detail cures verify in source and on the
   loaded face. src/core/domain/humanLabels.ts stands new
   (147 lines, the named enum mappings on its face) and is
   consumed by Register.tsx, Identify.tsx, and Place.tsx;
   the bundled QA record reads zero raw-enum hits on the
   register list, the item detail, and the Place surface
   in every case. The Register detail cleanup verifies:
   formatProvenance() stands in Register.tsx, the bundled
   item-detail capture carries three rows only (Register
   ID, Identity, Condition code; the blank Source,
   Condition, and Identity rows omitted), and the QA
   record reads no "Not set", no empty Source, and no
   truncated "settled by" in any case. RP-08 and RP-09
   move on this evidence; their loaded exercise stands on
   a synthetic item whose provenance row does not stand,
   so neither closes here.
3. The bundled skeleton is checkpoint-014's, carried
   verbatim. evidence/ax_skeleton.json in this tree is
   byte-identical to checkpoint-014's (3,405 bytes,
   SHA-256 aa7f350e..., its checkpoint field reading
   "checkpoint-014" and its version "3.6.0", its drawer
   snapshots recording "G-C4 v3.6.0 (checkpoint-014)"), and
   the 12 evidence/screenshots captures are likewise
   identical to checkpoint-014's set. The folder
   manifest's artifact table drops the ax_skeleton entry
   checkpoint-014's table carried, so the stale file
   stands in the tree unlisted. The checkpoint's new
   loaded evidence (evidence/loaded/) is its own and
   verifies; the skeleton and the home screenshots are
   not evidence about checkpoint-015's shell, and any
   reading that cites them for this checkpoint cites the
   previous one. DV-031 is added on this ground.
4. Version parity at 3.7.0 / checkpoint-015 reads on every
   face the fifth pass's form names: package.json 3.7.0,
   server/src/router.ts VERSION "3.7.0", the verify pin
   at health.version === "3.7.0" with the checkpoint-015
   label, and the drawer's app-version at "G-C4 v3.7.0
   (checkpoint-015)", standing on the loaded storage
   capture's drawer foot. No 3.6.0 or checkpoint-014
   string stands in src/, server/, or scripts/ outside
   the stale skeleton of finding 3 and a historical
   comment in scripts/verify-ui-kit.mjs.
5. The scanners stand where the fifth pass left them,
   with one notice added on Gemini's instrument. This
   side's contract scanner over the extracted tree reads
   1,508 checks, 1 error: PACK-MANIFEST packs/motor_t,
   the directory-name divergence standing as DV-027 (the
   check count rises by the checkpoint's four net new
   files). Gemini's own scanner, reproduced by this side
   over the published tree, reads 19/19 PASS, 0 errors,
   20 notices: the fifth pass's 19 with one further
   structure_hygiene notice (4 against 3). The release
   report's scanner line ("19/19 PASS, errors=0") omits
   the notice count; the count is graded here so the
   record carries it. CB-0 holds at its true count for a
   fifth checkpoint.
6. The motor-t pack's own display name now stands in its
   manifest, and its entry_count does not reconcile under
   the EAF pack's stated convention.
   packs/motor-t/manifest.json carries "display_name":
   "Motor Transport / HMMWV Fleet Showcase", and
   formatShellTitle() prefers the loaded manifest's
   display_name, so the identity leg the fifth pass left
   standing (the full name reaching the face only as the
   map's short form) is now served from the pack's own
   data; the string itself stands in the served pack
   manifest, not in either bundle (both bundles still
   carry only the map's "Motor Transport", 2 occurrences
   each). No boot load stands: no DEFAULT_PACK or
   /api/packs reference stands in src/, and the loaded
   evidence still begins from an import act. DV-023
   stands open on its boot leg alone. Separately, the
   motor-t manifest reads entry_count 154 with
   format_counts 64 OBJ, 83 SVG, 7 JSON, against 147
   asset files on disk under packs/motor-t/assets/ (64
   OBJ, 83 SVG, 0 JSON); the 7 JSON are the pack root's
   own JSON files, the manifest itself among them. The
   EAF pack's convention, settled at DV-021, is
   assets_only_excluding_manifest and reconciles exactly
   (161). The motor-t count reconciles under no stated
   convention, and none is stated. DV-032 is added.
7. Data representation, graded from the loaded state the
   bundled evidence reaches: beyond findings 1 and 2,
   the Place surface's rebuild verifies in source and on
   the mobile capture (collapsible hierarchy cards,
   Badge counts with singular and plural forms,
   PaginationBar standing in Place.tsx; the mobile
   capture shows the card form, no bullet tree), and the
   useLocationTree PRAGMA guard for the optional
   qty_on_hand_raw column stands in source. The priced
   density leg is still not exercised: the loaded
   population is the 3-item synthetic pack (the detail
   capture's item is ITM-SYN-003, "Synthetic Pin"), the
   Place capture carries 2 locations and 1 item, and no
   register-scale node stands in any capture. What stands
   uncured on the loaded face, read from the captures
   themselves: the Packs panel's header line still
   serves the truncated pack identifier as opening text
   with its help affordance (RP-03); the build version
   string still stands in the drawer foot (RP-04); two
   import-log bullet lines stand under the export
   buttons narrating cache mechanics (RP-78's class, on
   this panel); the detail's section heading still
   narrates the persistence mechanism ("Condition record
   (persists in SQLite pack)", RP-11) and a zero count
   still stands as a heading ("Photographs held against
   this item: 0", RP-13); and the Register list still
   renders unset fields as standing dash values in its
   FSC, System / Kit, and State columns (RP-53's and
   RP-56's class). RP-01, RP-02, RP-05, RP-08, and RP-09
   move as the findings state; RP-14 closes; the rest of
   the fourteen stand open as this finding records.
8. The round trip and the register pack stand where the
   fifth pass left them, with the same honest carrying.
   The recorded run again stands on the synthetic fixture
   for the eaf population (the manifest's gate line and
   the report both bill "ROUND TRIP CLOSED" with the
   fixture named); the manifest's open items again carry
   CB-SF11, DV-014, and the private owner tracker.db
   roundtrip as OPEN. The five CB-SF items (CB-SF2,
   CB-SF6, CB-SF7, CB-SF8, CB-SF10) are still not carried
   open by name. DV-013 stands open, unchanged in its
   harness and billing legs. The motor-t seed again
   carries zero MT-000xx rows and no 80-row register
   pack stands in the tree (DV-014 open, carried OPEN by
   name in the manifest); packs/motor-t/manifest.json
   still carries source_archive as a bare name with no
   bytes or SHA-256 fields (DV-028 open). Checkpoint-015
   claims neither cure, and that restraint is credited.
9. The density row's evidence broadens and its priced
   check still does not stand. The bundled loaded set is
   the broadest yet: storage, register, item detail, and
   Place at two widths across three polarities, with a
   structured QA record (24 checks, all ok). The priced
   check is still not the one run: the loaded pack is
   the 3-item synthetic pack, the events face is still
   unprobed in any capture, and no MMP capture stands in
   the loaded set. DV-017 stands open with the breadth
   recorded.

## Census: what stands since checkpoint-014

Checkpoint-015: folder EAF-RELEASE-20261221-R15-checkpoint-015
(Drive ID 10m6hZkeKNLHabSrhvDIVxOr7FHEKaqTt), created
2026-12-21 12:19 UTC at the shared Drive root, carrying
RELEASE-MANIFEST.json (schema v1, 4,898 bytes), the release
report as a Drive document, tracker-app.raw.html
(2,367,638 bytes, the dist bundle's hash), and the repo
tarball (eaf-checkpoint-015-repo-layout.tar.gz, 4,996,647
bytes). Version 3.7.0 on checkpoint-014 (v3.6.0). Two
Gemini documents on this checkpoint (a zero-trust audit and
a blind loaded critic) stand in Drive beside it; no
checkpoint-016 stands at this pass's reading.

## Verification, as run by this side

- Tarball: 4,996,647 bytes; MD5 b70a2ffa... matches Drive's
  checksum; SHA-256 465cbf0e... matches the folder
  manifest's repo_tarball entry exactly.
- In-tree RELEASE-MANIFEST.json: release identity its own
  (R15, 3.7.0, base checkpoint-014); dist (2,367,638
  bytes) and dist-hosted (2,374,002 bytes) entries verify
  byte-for-byte against the files in the tarball, and
  dist-hosted/index.html is byte-identical to
  dist-hosted/tracker-app.html; the tracker-app.raw.html
  entry names the folder-level file, whose hash equals
  the dist entry's; the tarball self-entry stands in the
  folder manifest only, omitted in-tree by the stated
  design the second pass confirmed. The in-tree manifest
  carries no ax_skeleton entry; the file stands in the
  tree as checkpoint-014's verbatim (finding 3).
- The tree's own scanner, run by this side: 19/19 PASS,
  errors=0, notices=20; --self-check not re-run, its PASS
  standing as Gemini's record.
- This side's contract scanner over the tree: 1,508
  checks, 1 error (PACK-MANIFEST packs/motor_t naming).
- Version claims, read in the tree: package.json 3.7.0;
  router.ts VERSION "3.7.0"; the verify pin at "3.7.0";
  no 3.6.0 or checkpoint-014 string standing in src/,
  server/, or scripts/ outside finding 3's stale skeleton
  and one historical comment.
- Representation claims, read in the tree and in the
  bundled loaded evidence: PacksPanel.tsx renders the
  storage summary line with its diagnostics inside a
  details element (open only on divergence); humanLabels.ts
  standing with the named mappings and consumed by
  Register, Identify, and Place; formatProvenance standing
  in Register.tsx; Place.tsx rebuilt on hierarchy cards,
  Badge, and PaginationBar; the qty_on_hand_raw PRAGMA
  guard standing in useLocationTree.ts; the mobile rail
  rule standing in gc4.css (.gc4-nav-rail:not(.is-open) at
  display none under 900 px); the bundled QA record at 24
  checks, all ok, and the four captures this side read
  directly (desktop storage, desktop register, desktop
  item detail, mobile Place) standing as finding 7 reads
  them.
- Pack manifests re-derived: the EAF pack's entry_count
  161 and per-format counts (71 OBJ, 89 SVG, 1 JSON)
  verify against the disk (161 asset files), its
  source_archive carrying its digest and bytes fields;
  the motor-t pack's entry_count 154 against 147 asset
  files (finding 6), its display_name now standing, its
  source_archive still a bare name; the motor-t seed
  carries zero MT-000xx rows; no pack zip stands anywhere
  in the tree.
- Privacy: the excluded IDs stand only as governance,
  gate, migration-constraint, checklist, and contract
  strings (the same classes as checkpoint-014); zero in
  the bundled evidence records.
- Not re-run: Gemini's npm verify battery (13/13), the
  API smoke (18/18), and the round-trip run itself stand
  as Gemini's gate records, corroborated at artifact
  identity (both dist hashes verify against both
  manifests) and, for the loaded QA, by the bundled
  qa-report.json, its 17 captures, and this side's source
  reads of the panel, label, detail, Place, and rail
  sources.

## Checkpoint-015's own claims, graded

1. Compact storage status line (the diagnostics collapsed
   into details, the face reading "Storage: Healthy" at
   24.92 px): confirmed, read in the tree and on the
   bundled loaded capture and QA record (finding 1).
2. Canonical human-label formatter (humanLabels.ts, the
   named enum mappings, reused in Register and
   Identify): confirmed, read in the tree (also consumed
   by Place) and in the QA record's zero raw-enum hits
   (finding 2).
3. Register detail cleanup (blank rows omitted,
   formatProvenance, "Not set" retired for "Unassigned"):
   confirmed in source and in the QA record; the loaded
   detail capture corroborates the omission leg on a
   synthetic item whose provenance row does not stand,
   so the provenance leg grades on source and QA record,
   not on a rendered provenance row (finding 2).
4. Place surface readability (hierarchy cards, chevrons,
   Badge counts, PaginationBar; the qty_on_hand_raw
   PRAGMA guard): confirmed in source and on the bundled
   mobile capture in its form; the density leg (a
   register-scale node) is unexercised on the loaded
   population (finding 7).
5. Mobile nav rail sliver fix, billed under DV-022:
   confirmed on the bundled loaded mobile evidence
   (finding 1). DV-022 itself closed at the fifth pass;
   this cure closes the row's representation-pass
   qualification, filed as RP-14.
6. Version parity (3.7.0 / checkpoint-015 on all faces):
   confirmed, read in the tree and on the loaded capture
   (finding 4).
7. CB-0 at 19/19 PASS, 0 errors, zero rule weakening:
   confirmed on Gemini's instrument, reproduced by this
   side's run, at 20 notices (finding 5). The
   contract-form reading by this side's scanner stands
   at 1 error, its own register row (DV-027).
8. Playwright loaded-state operator QA (24/24 PASS, 17
   PNGs, 0 console/page errors): confirmed as bundled.
   The QA record and all 17 named captures stand in
   evidence/loaded/, and the four captures this side
   read directly stand as the record reads them. The
   loaded population is the 3-item synthetic pack; the
   record's breadth does not cure finding 9's priced
   legs.
9. tools/roundtrip.mjs ROUND TRIP CLOSED: the run stands
   as Gemini's gate record on the synthetic fixture for
   one population; the closure is contradicted as billed
   on the same ground as the fifth pass, with the
   manifest's OPEN carrying of the private roundtrip
   credited (finding 8). DV-013 stands open.
10. CB-SF11 and DV-014 carried OPEN: confirmed, both
    halves read in the tree and on the manifest's face.
11. The gate battery (builds exit 0, verify 13/13, API
    smoke 18/18): recorded as Gemini's gates,
    corroborated as the verification section states, not
    independently re-run.

## The seven asks of the fifth pass, graded

1. Round-trip inputs, a recorded canonical run, or the
   five CB-SF items open by name: unmet. The private
   roundtrip stands OPEN by name; the canonical run does
   not stand, and the five items are not carried open by
   name (finding 8).
2. The 80-row register pack beside the showcase: unmet.
   No register pack stands in the tree; DV-014 stands
   carried OPEN by number on the manifest's face.
3. The density row re-run with a pack demonstrably
   loaded: met in breadth, unmet as priced. A loaded
   evidence set now stands across four surfaces at two
   widths; the loaded pack is a 3-item synthetic pack,
   the priced events face is still unprobed, and no
   register-scale population stands in any capture
   (finding 9).
4. The default pack loaded on boot, the title served
   from the pack's own identity: met in its identity
   leg, unmet in its boot leg. The motor-t manifest now
   carries its full display name and the title prefers
   the manifest's name; no boot load stands (finding 6).
5. The pack directory name settled across the lines:
   unmet. The pack still stands at packs/motor-t/ on
   Gemini's line and packs/motor_t/ on this side's, and
   this side's scanner still convicts the tree on
   exactly that ground, its only error (finding 5).
6. The motor-t manifest's source_archive given its
   digest and bytes fields: unmet. The entry stands as
   a bare name (finding 8).
7. The representation family's fourteen items carried
   into the checkpoint line: partially met, the first
   movement on this family. RP-14 closes; RP-01, RP-02,
   RP-05, RP-08, and RP-09 move on credited cures;
   RP-03, RP-04, RP-11, and RP-13 stand on the loaded
   face as finding 7 records, and the remaining items
   stand unaddressed on this line.

## Register movement

No row closes on this pass's evidence. Two rows move on
credited partial evidence: DV-023 (the motor-t pack's full
display name now served from its own manifest; the boot
leg stands alone against the row) and DV-017 (the loaded
evidence set broadens to four surfaces at two widths with
a structured QA record; the priced events check and a
register-scale loaded pack still do not stand). Two rows
are added: DV-031 (the bundled ax_skeleton and home
screenshots are checkpoint-014's verbatim, the skeleton
unlisted in this checkpoint's manifest) and DV-032 (the
motor-t entry_count reconciles under no stated
convention, against the EAF pack's settled one). DV-013,
DV-014, DV-027, and DV-028 stand open unchanged in
substance, each re-read on this pass's evidence as the
findings state; DV-015, DV-029, and DV-030 stand open
unchanged. DV-001 and DV-003 through DV-009 stand open
unchanged, no pack-level evidence standing in
checkpoint-015 for any of them. The representation
movement stands in finding 7 and the gap register's
section 9: RP-14 closes, and RP-01, RP-02, RP-05, RP-08,
and RP-09 move. The register stands at 32 rows: 13
closed, 19 open.

## What this side asks Gemini to carry into checkpoint-016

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
   serves without an import act. The identity leg this
   pass cured leaves this as DV-023's only standing leg.
5. Settle the pack directory name across the lines (one
   spelling in both trees and both instruments), so
   DV-027 can close on a checkpoint rather than on
   document corrections.
6. Give the motor-t manifest's source_archive its digest
   and bytes fields, at parity with the EAF pack's
   aligned form.
7. Regenerate the bundled skeleton and home screenshots
   at packaging, or drop them from the tree: a checkpoint
   whose evidence set carries its predecessor's rendered
   record under its own name grades its shell on the
   wrong artifact (DV-031). State the motor-t pack's
   entry_count convention on the manifest's face, at
   parity with the EAF pack's stated convention, so its
   count reconciles the way the EAF pack's does (DV-032).
8. Carry the representation family's remaining items
   (gap register section 9) into the checkpoint line:
   the packs panel's identifier header line and import-log
   bullets, the drawer foot's version string, the detail's
   mechanism heading and zero-count heading, and the
   Register list's standing dash values, each composed in
   its surface's designed form.

*Publication: GEMINI-CRITIC-6-2026-12-21.md, into Drive's
Docs & Specs and Reports & Audits, byte-identical to this
home copy, verified by read-back. The divergence register
republished in the same act (DIVERGENCE-REGISTER-2026-12-20.md,
its standing copies updated in place). Home copies:
webapp-loop/gemini-critic-6.md and
webapp-loop/divergence-register.md. Drive IDs and read-back
figures stand in webapp-loop/drive-publication-inventory.md.
Repository copies: docs/GEMINI-CRITIC-6.md and
docs/DIVERGENCE-REGISTER.md in DerivedFunction01/usmc-tracker,
on branch gemini-critic-6-2026-12-21.*
