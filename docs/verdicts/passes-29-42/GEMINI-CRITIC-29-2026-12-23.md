# Gemini Critic 29 — checkpoint-038 promoted pass (Step 3 of the master plan)

Subject: checkpoint-038 as promoted (folder `Releases /
UNIFIED-KIT-CP038-RC1-2026-12-23`, Drive folder id
110ZCSn8R87aw3T5wPe2KcducRyzcXu4b, promoted
2026-12-23T19:10:08Z on the folder manifest's own stamp,
READY_FOR_AUDIT.json carrying `promoted: true` and
`release_checkpoint: checkpoint-038`), graded in Challenge
mode under the review family's discipline: a claim stands
only where the best attack this pass could mount failed on
evidence; what this pass did not attack stands recorded
unattacked, never passed. Per the owner's rulings of
2026-12-23 the grade is taken in two states and reported as
two states, never merged: State 1, without a pack, the
unloaded face graded as itself; State 2, with a pack, the
pack loading a granted precondition and the work graded
from the loaded state. The representation family is graded
only from the loaded state; in State 1 it stands
unexercised, never passed. This pass's subject is the
promoted checkpoint; the backend act's cures landed on main
at 405be15 after this tree was built are not the subject,
and the one place they change a finding's meaning is named
at finding 6.

## Provenance of the graded tree

The promoted folder's listing was read from Drive and its
two-part tarball downloaded in this act (2026-12-23,
21:09 to 21:10Z): part01 6,807,923 bytes at SHA-256
1a7a727e..., part02 6,807,923 bytes at SHA-256 4b49822d...,
each byte-identical to the folder manifest's recorded
hashes (read from the manifest's own content; the CLI's
saved copy of that manifest is a zero-byte stub, a known
CLI behaviour, and the content was recovered by stdout
capture). The reassembled tarball stands at 13,615,846
bytes at SHA-256
8dcf21d2561de5448da2ed0b29a8d3e83e315291b1d3ddc23627978d3818f9e7,
the folder manifest's own recorded size and hash. The
extracted tree stands at 1,837 regular files, 0 symlinks,
at cp038-pass29/tree/UNIFIED-KIT-CP038-RC1-2026-12-23.
Descent is express: hash-compared against the promoted
checkpoint-037 tree (1,843 files), checkpoint-038 is a true
descent: 1,781 files byte-identical, 56 changed, 0 added,
6 removed. The 6 removals are exactly the duplicate
root-level DAY home PNGs under evidence/loaded/ named in
the candidate's S2-CP037-P2-2 closure. The changed set is
the candidate's stated delta and nothing else at file
level: the built HTML pair and its hosted mirrors,
evidence/ax_skeleton.json, all 36 reorganized loaded
captures, the three roundtrip evidence files,
evidence/unified_gate_report.json, package.json,
api/index.ts, server/src/router.ts with its compiled dist
router, src/shell/UnifiedApp.tsx, src/shell/ops/ViewCube.tsx,
src/ui/media/MediaViewer.tsx, and the three CSS files
gc4-09, gc4-10, gc4-11. No file stands in the tree that the
delta does not account for.

## The battery over the promoted tree

Four runs, each in its own form.

The canonical gate on the clean extracted tree (node
tools/gate/check.mjs --target ., run before any install):
exit 0, preflight 87/87, runners 37/37, checks 88/88 PASS,
the blocking scanner 7/7 inside it. The panel S1's
clean-tree claim stands on this side's own run.

The standing battery (scripts/gates/run_all_gates.py over
the promoted tree, its report at
cp038-pass29/runs/battery/unified-gate-report.json):
4 of 7 in the battery harness's own form, the same form as
passes 27 and 28: cb0_constraints FAIL (the harness invokes
scripts/scan_pack_constraints.py, a path that stands in no
tree on the line; the scanner itself passes 1/1 inside the
canonical gate), playwright_loaded_gate FAIL and
anti_slop_dom FAIL in the harness's own environment (no
playwright package resolvable there), and four passes
(cp016_static 8/8, anti_slop_static, file_line_cap 0
violations, sds_scanners 30/30). The three failures are
harness facts, recorded as such, not candidate defects;
the loaded gate's separate re-run below is the leg's
evidence.

The canonical gate after npm ci (the named environment of
finding 1, re-run in the cleanroom copy): exit 1, runners
36/37, checks 87/88, the single failing runner the blocking
scanner at 6/7 with 10 errors, all inside node_modules.
The panel S1's P2-2 stands corroborated on this side's own
run and is filed as RP-269 (finding 6).

The loaded gate (this side's harness, fixtures built from
the promoted tree's own pack seeds by the tree's
build_fixtures.py: eaf 65 items, motor-t 612 items):
32/32 PASS, 0 page errors, 0 console errors, report at
cp038-pass29/runs/loaded/playwright/. Its legs divide by
state and are graded under the two states below.

## State 1 — without a pack

The unloaded face graded as itself, on this side's loaded
gate run over the shipped dist/tracker-app.html
(SHA-256 809c24de..., byte-identical to the in-tree
manifest's artifact table and to the skeleton's recorded
html_sha256, both verified by direct hash in this act).

Functional and contract family: L-00 (unloaded shell) PASS
on this side's run: the shell stands with the pill reading
"No pack mounted" and document overflowX 0. The unloaded
face offers no records work and claims none; nothing on it
misstates its state. Standing.

Shell and surface apparatus family: L-00's shell form and
L-23's mobile invariants (390x844: overflowX 0, the nav
rail hidden at width 0 with display none) stand on this
side's run. RP-261's ground (the mobile nav toggle labeled
with the active route's name) was not re-measured on this
build by this pass; it stands unattacked here and the row
stands open unchanged. The remaining chrome claims on the
unloaded face stand unattacked.

UX and UI flow family: the unloaded face carries no flow
beyond the shell and the packs drawer (RC-01's dismiss legs
pass in the loaded run's sequence); graded to that extent
and no further.

Data representation family: unexercised in this state by
construction. No pack stands, no population is presented,
and nothing in this state is graded or passed on
representation.

## State 2 — with a pack

Pack loading is a granted precondition of this state, not
part of its grade. Fixtures were built from the promoted
tree's own seeds; both packs were exercised.

Functional and contract family: L-01 PASS (the primary
pack loads, pill "eaf (65 items)", the storage line at
23.09px, the same measurement as passes 27 and 28; the
line's "Diverged (reconcile)" wording is the standing
storage semantics, not attacked further here). Every
primary route leg passes (home, triage, audit, register,
place, plates, identify, sessions, custody, mmp, wp, io,
media, print-studio), every sub-tab leg passes (pivot
matrix, bay heat map, horizon, spatial, media mappings,
mmp calendar), RC-01 to RC-03 pass, RC-04 rapid route
clicks 12/12, and the secondary pack's five route legs
pass (motor-t home, register, place, wp, mmp), 0 page
errors and 0 console errors across the run. The roundtrip
contract stands at finding 1. Standing.

Shell and surface apparatus family: the sub-tab bar's
390px form stands in source (the gc4-10 and gc4-11 diffs
carry the compact padding and mask change) and the panel
S2's Spatial-at-390 observation concurs; this pass mounted
no legibility drive of its own, so the legibility claim
stands on the panel's evidence with the source change
verified, and this pass's own L-23 leg acquits the phone
form's overflow. The humanized chip stands verified in
source: MediaViewer.tsx renders "Provisional proxy" for the
provisional_proxy basis, the schema key unchanged. The
bookmarks single-row bar and borderless-button claims
stand unattacked by this pass (the panel's captures are
their evidence; no row rides on them here).

UX and UI flow family: the gate's flow legs stand as
graded above. Persona drives and blind challenger drives
are separate coverage owed under the master plan's
accounting and are not discharged by this pass; flows
beyond the gate's legs stand unattacked.

Data representation family (graded from the loaded state
only): the loaded populations are the packs' own seeds.
The lazy-fixture census (this pass's detection duty,
cp038-pass29/lazy-census.json) reads: the fixture
generator builds both populations from the pack seeds
(fixture_seed.json, inventory_seed.json) and contains no
range-generated population and no generated-name template;
the EAF population is the explicit 65-item named list
(M-31 Rotary Hydraulic Brake Assembly and its kin, IDs in
register form M31-BRK-401 and kin, part numbers and NSNs
in non-sequential real form), 0 sequential hits in names,
IDs, part numbers, or NSNs; the Motor T population's only
sequential forms are fleet unit numbering and per-vehicle
SL-3 kit replication over distinct named items (Stertil-
Koni column lift, Hein-Werner service jack, and their kin,
each label a distinct product), the structural numbering
of a fleet register, not a generated sample, and RP-236's
own text stands the Motor T seed apart on that ground.
The census result stands in this verdict whether or not a
row rides on it: no lazy population stands in the loaded
state of checkpoint-038. RP-236's closing leg is met on
this tree and the row closes (finding 3).

## Finding 1 — DV-013 closes on the named evidence act

The act the pass was charged with: one sequential-roundtrip
run over the promoted checkpoint-038 tree in a clean
npm ci environment on this side's harness, the fflate
resolution state recorded on the run's face. Executed in
cp038-pass29/cleanroom/ (a byte copy of the promoted tree;
npm ci exit 0, 132 packages, node v24.22.1, npm 10.9.4).
The fflate resolution state, recorded as charged: fflate
is declared ^0.8.2 in the tree's package.json; npm ci
installed fflate 0.8.4; the module resolves to
node_modules/fflate/esm/index.mjs and imports cleanly (49
exports). The pass-28 failure form (the harness could not
resolve fflate from the tree) does not stand in a clean
install: the dependency was uninstalled in that harness,
not unresolvable in the tree. The sequential runs, in
order: node tools/roundtrip.mjs --population eaf, exit 0,
Phase 1 13/13 and Phase 2 10/10 checks ok, ROUND TRIP
CLOSED (session CS-MY0N7RBHVL5, canonical packs, the asset
pack never re-exported); then node tools/roundtrip.mjs
--population motor-t, exit 0, Phase 1 13/13 and Phase 2
10/10, ROUND TRIP CLOSED (session CS-MY0N8Q0GRA7, 612
items). The in-tree record concurs and this time verifies:
evidence/roundtrip_summary.json carries html_sha256
809c24de..., the shipped dist hash verified by direct
hash in this act, with both packs recorded rc 0 at 24/24.
The candidate's S3-CP037-P2-1 closure claim for DV-013
stands. DV-013's closing evidence (a recorded round-trip
run, both phases, both populations, against the published
checkpoint's own artifacts) stands met on promoted
evidence, this side's own run. DV-013 closes
closed-verified in both registers. The environment
difference that priced the row's last two passes is named
on the closure's face: Gemini's runs stood on Node 18,
this run on Node v24.22.1; the pass holds on both.

## Finding 2 — DV-031's legs stand on the promoted tree; the row's closed state stands

A premise correction first, on the record: the pass's
brief carried DV-031 as standing open, its closure claim
fallen at pass 12 and in the reconciliation. The register
of record does not carry that state: the row stands
closed-verified since the thirteenth pass, and passes 20
through 28 record post-closure notes on it in that state.
The reconciliation's fallen DV-031 item was a candidate
manifest's claim that the row stood reopened, which fell
on re-verification; the row itself never reopened. This
pass grades the legs on the promoted evidence as charged,
and they stand, every one: the bundled skeleton names
UNIFIED-KIT-CP038-RC1-2026-12-23 itself, candidate_revision
and version 3.29.0-cp038-rc1, generated by the versioned
gate script capture_wave_e_evidence.mjs at
2026-12-23T18:57:07Z; its html_sha256 is 809c24de..., the
shipped dist hash verified by direct hash in this act; its
snapshot set stands at 8 (both packs at four viewports),
every snapshot carrying the checkpoint's own version
banner and header_overlaps 0, the field standing at the
skeleton's top level as well; the loaded capture set
stands at 36 PNGs, 36 unique hashes, 0 duplicates (this
pass's own hash census). No state change: the row stands
closed-verified, its post-closure legs standing on
checkpoint-038 as on checkpoint-037.

## Finding 3 — RP-236 closes on the promoted-tree census

RP-236's closing leg: this side's census over a promoted
tree's fixture generator reading no sequential generated
population in names, IDs, part numbers, or NSNs, with the
loaded gate exercised over both packs on the same tree.
Both limbs stand met on checkpoint-038: the census at
State 2 above (0 sequential hits in the EAF population;
the generator seed-fed with no range generation; the Motor
T sequences structural fleet numbering over distinct named
items, the seed standing apart under the row's own text),
and the loaded gate exercised over both packs on this tree
at 32/32. RP-236 closes closed-verified in the gap
register. The three generations the row was filed against
(the checkpoint-023 base, WAVE1, OH-01 R3) are superseded
on the line by the seed-fed generator; the closure is on
the promoted tree's form, not on any candidate's.

## Finding 4 — DV-050's identity legs stand a third checkpoint running; the row stands open on the open-asks leg alone

Verified on the promoted tree by direct read and hash: the
in-tree RELEASE-MANIFEST.json artifact table is exact
(offline dist 3,231,805 bytes at 809c24de..., hosted
3,238,530 bytes at e04874a0..., both matching the shipped
files byte for byte), and the scalar fields are the
candidate's own (status READY_FOR_AUDIT, promoted false,
base_candidate UNIFIED-KIT-CP037-RC1-2026-12-23,
candidate_revision cp038-rc1, version 3.29.0-cp038-rc1).
The hash leg stands in the candidate gate in the cure's
form (release-manifest-freshness among the canonical
gate's 37 runners, passing on the clean tree in this
act). The remaining leg is the open-asks carriage: the
manifest carries 456 IDs with a reconciliation note on
its face naming the canonical 458 after pass 26 and
declining to fabricate the 2 unbundled IDs. The note is
honest and its arithmetic is accurate as of pass 26; the
register has since moved (the backend act's rows among
them), so the carriage stands reconciled in text and
stale in count against the live register, the same
ground on which pass 28 held the row. The panel S3's
open-asks-delta P2 concurs. Closure is withheld on that
leg alone: DV-050 stands open, its identity legs recorded
standing on checkpoint-038, the third consecutive promoted
checkpoint. The class cure (manifest identity priced at
promotion time) stands owed under the master plan's
Step 6 and is not this row's remaining price.

## Finding 5 — closed-claim verification over the candidate's own closure lists

Each closure the candidate's documents assert, graded:

- DV-013 hash sync (cp038_rc1_closures): stands (finding 1).
- S2-CP037-P2-2, the 6 duplicate DAY PNGs removed,
  evidence/loaded at 36/36 unique: stands, twice verified
  (the descent comparison's 6 removals are exactly those
  files; this pass's hash census reads 36 PNGs, 36 unique).
- S2-CP037-P2-1, the Spatial tab at 390px: stands on the
  panel's observation with the source change verified
  (finding, State 2 apparatus); this pass mounted no
  legibility drive of its own.
- The provisional-proxy chip humanized: stands in source
  (MediaViewer.tsx, "Provisional proxy", schema key
  unchanged).
- Version parity at 3.29.0-cp038-rc1: stands (package.json,
  api/index.ts, server router VERSION, the shell's version
  surfaces, the skeleton; the changed-file set carries
  each).
- S3-CP037-P2-2, "Removed 4 historical CSS comments in
  gc4-09-media-mappings.css and gc4-10-mmp-kanban.css":
  FALLS as worded. The comment counts are unchanged
  between the promoted trees (gc4-09: 5 and 5; gc4-10: 14
  and 14; gc4-11: 16 and 16); what the diff carries is
  three comments edited (their DA-CP036 and CP034 prefix
  labels stripped, the text otherwise standing) and the
  real rule changes for the 390px sub-tab form. No comment
  was removed. The underlying panel item was a comment-
  hygiene note and the functional change stands; the
  closure sentence overclaims the act, and it is recorded
  fallen in its removal leg, no row filed on it.
- DA-P1-1, "check.mjs --target . exits 0 (35/35 runners
  PASS)": the exit stands (this act, 37/37) and the figure
  falls: the runner count on this tree is 37, not 35. A
  stale figure inside a closure sentence, recorded, no
  row filed.
- The remaining changes_closed entries (check.mjs target
  hardening, the rmSync audit, the capture matrix, the
  landscape and Pareto fixes, the bookmarks bar, the
  borderless buttons, the bbox format, the basis and
  dimensional_claim additions, the dead-CSS removal, the
  screenshot byte-parity): stand unattacked by this pass
  beyond the legs the battery and the loaded gate already
  exercise; none is contradicted by anything this pass
  read, and none is passed here beyond that.

## Finding 6 — one row filed: RP-269, the canonical gate fails after npm ci

Filed open in the gap register, price 0.5: re-running the
canonical gate after npm ci fails the blocking scanner
(6/7, 10 errors, all inside node_modules), where the same
gate on the clean tree passes 37/37 and 88/88. Corroborated
on this side's own cleanroom run in this act (exit 1,
runners 36/37, checks 87/88) and recorded first by the
panel S1 as its P2-2. The defect is the scanner's scope,
not the tree's content: a verifier who follows the
documented install step before the documented gate step
gets a red gate on a clean checkpoint, and the gate's
verdict becomes a function of run order. Cure form: the
blocking scanner excludes node_modules (and the gate's
other generated-state directories) from its walk, so the
canonical gate's verdict is install-invariant. Meaning
under main's cures, as charged: the gate and scanner
reorganization now running on main (todo
backend-gate-reorg) is this row's natural vehicle; the row
is filed against the promoted checkpoint's form and priced
for whichever line lands the exclusion first, and it does
not re-price the reorganization's own census products.

## The claim ledger

State 1 (without a pack): functional/contract — standing
(L-00 on this side's run). Shell/surface apparatus —
standing to L-00 and L-23; RP-261's ground unattacked on
this build, its row open unchanged. UX/UI flow — standing
to the shell's extent. Data representation — unexercised,
never passed.

State 2 (with a pack): functional/contract — standing
(loaded gate 32/32 both packs, RC-04 12/12, the roundtrip
closed on the named act). Shell/surface apparatus —
standing on the legs named (sub-tab source change and the
panel's Spatial observation, the chip in source, L-23);
the bookmarks and borderless claims unattacked. UX/UI
flow — standing to the gate's legs; persona and blind
drives unattacked, owed elsewhere in the plan's
accounting. Data representation — standing (the census at
State 2; RP-236 closes on it).

Fallen this pass: the CSS-comment removal sentence (its
removal leg), the DA-P1-1 runner figure, the panel S3's
Drive-manifest byte-parity framing as inherited (the
in-tree manifest is the verified object; the promoted
folder's manifest.json is a distinct 14,217-byte form and
no byte-parity between the two was found or is claimed
here). Unattacked, recorded as such: the changes_closed
remainder at finding 5, the panel's screenshot-grade
observations beyond the legs this pass re-ran, and every
claim of the generic-vehicles addition and the CP039
handoff, which are other passes' subjects.

Rows: DV-013 closed-verified (both registers, finding 1);
RP-236 closed-verified (gap register, finding 3); DV-031
no state change, post-closure legs standing (finding 2);
DV-050 no state change, open on the open-asks leg alone
(finding 4); RP-269 filed open at 0.5 (finding 6). No row
closes on the fixer's word anywhere in this pass: every
closure above is on this side's own run or census over
the promoted tree.

Settled face after this act, by mechanical parse of the
divergence register's branch copy as committed in this
act: standing whole 36 (open 23, closed-verified 4,
closed-other 6, implemented-unverified 3), closed
residues 15, all-time total 51, the DV-026 archive
exception standing as named on the register's face. The
gap register moves by exactly this act's changes (DV-013
and RP-236 from open to closed-verified, RP-269 added
open, no row archived: neither closure is eligible under
the pruning test, each standing cited by the records
above and by the master plan's Step 6 trigger class);
its counts block stands as the Step 2 accounting cure
left it, this act recording its movements in the
maintenance line rather than recounting the block.

No Drive refresh stands in this pass: Drive is not a
tracking surface and no refresh stage is named for it.
The verdict's home is this record and the registers'
single branch copies.
