# Gemini Critic, Pass 17: Checkpoint-026 (G-C4 v3.20.0), 2026-12-22

Challenge mode, the programme's declared default for
checkpoint gradings. Per-claim record; no build verdict
issued. Graded as a delta over the checkpoint-025
promoted line (pass 16, gemini-critic-16.md), the
change named first.

Subject: checkpoint-026, standing in Drive folder
checkpoint-026 (ID 12NJWgElMtfLVTX1Zh2Gc4ZSEsE26htwR,
modified 2026-12-23T04:36:45Z) in the Releases folder.
The folder carries four items and a screenshots
subfolder: the promotion manifest (manifest.json, ID
1WtUZ3qAt3Xzd_s6ED7R6GCMt66jxHvTV), the release notes
carrying the verdict material (RELEASE_NOTES.md, ID
12-LTc9QXn4Ctnk11DD6n231Nnh4torhF; the folder carries
no separate CHECKPOINT-026-VERDICT.md, a form
difference from checkpoint-025 recorded here, not
graded as a defect), READY_FOR_AUDIT.json, the built
tarball (UNIFIED-KIT-CP026-RC1-BUILT.tar.gz, ID
1fJFUjzXodl4a6Pb7LpC6Jc-uAPWcYyC8), and the
screenshots subfolder holding the 12-capture matrix
and its capture manifest. The checkpoint promoted
from a single candidate, UNIFIED-KIT-CP026-RC1
(folder 1kLn86gesJWZze4_8GmqGnkHtxNllkZhA), whose
tarball is byte-identical to the promoted copy (same
Drive MD5). Also graded in this act: the candidate's
three specialist audits (S1, S2, S3) and the S2
addendum, the Devil's Advocate critic over
checkpoint-025 post promotion, and Gemini's gap
register copy under the response-detection leg
(recorded in cp026-watch/docs/response-detection.md).

## Headline

The delta over checkpoint-025 is the CP026 line: a
single RC1 promoted at v3.20.0, its panel standing
S1 PASS, S2 PASS after its P1 closed in addendum, S3
PASS, with six P2 notes carried. The tarball verifies
byte for byte and its in-tree manifest's artifact
table verifies on all three entries. Two register
acts stand on this side's evidence: DV-045's closure
scope note is discharged (the tree's precompiled
server dist now stands at the release's own version,
3.20.0-cp026-rc1, the carried P2
S1-CP025-RC2-P2-02 cured in the artifact), and
DV-031's standing post-closure recurrence stands
answered on the promoted line (the skeleton
regenerated on the CP026-RC1 run at top level and
all six snapshot headers at the candidate's own
version, both legs verified in the tree by this
side; the row itself stands closed-verified since
the thirteenth pass, its closure standing under its
own reconciliation note). Against
that, DV-049 stands open (Gemini's register copy at
500 rows against the canonical 490, its appearance
row at RP-253, a number the canonical register has
not issued; this side's RP-252 and RP-254 stand
absent from Gemini's copy). DV-013's asset-pack leg
stands verified on the carried pack, identical to
checkpoint-025's; its recorded-run leg stands
UNVERIFIED from this side, the harness's
dependencies still absent from the published tree.
This side's battery over the promoted tree stands at
1 of 7 gates, and the loaded gate re-run stands at
29 of 31 with L-01 failing as at checkpoints 024 and
025 and RC-04 failing as at checkpoint-025, against
the panel's hygiene set claiming every gate at full
pass on its own drives. The data-representation
family is UNEXERCISED in this pass, never passed:
the gate's own loaded-state leg (L-01) failed, so
the loaded state as the gate defines it was not
reached. The Vercel deployment leg of this act was
attempted once and aborted at upload, no deployment
issued; the production face stands at the
checkpoint-025 deployment, recorded at finding 9.
No row closes in this act and no row is filed.

## Findings

1. Tarball identity. Claim (promotion manifest and
   release notes): UNIFIED-KIT-CP026-RC1-BUILT.tar.gz
   at 5,315,883 bytes, 1,336 entries, SHA-256
   a377ddf8ff931bdda4edcd47097ef013886e11b44731500e
   5f5937e14abe5c55. Attack: re-hash the downloaded
   artifact and compare against the Drive listing's
   MD5 and the manifest's SHA-256. The attack fails:
   the downloaded file reads 5,315,883 bytes, MD5
   2093669b (the Drive listing's checksum), SHA-256
   as claimed, 1,336 entries, 0 symlinks. The claim
   STANDS.

2. In-tree manifest artifacts. Claim: the tree's
   RELEASE-MANIFEST.json artifact table (dist
   2,861,155 bytes at 01e49b15..., dist-hosted
   2,867,882 bytes at aece28fe..., its index.html
   twin identical). Attack: hash the extracted tree's
   three artifacts. The attack fails: all three
   verify on bytes and SHA-256. The claim STANDS.
   The form note of passes 15 and 16 stands beside
   it: the in-tree manifest is the source candidate's
   own (release_id UNIFIED-KIT-CP026-RC1-2026-12-22,
   version 3.20.0-cp026-rc1, status
   candidate-ready-for-audit, promoted false); the
   promotion identity (G-C4 v3.20.0, PROMOTED) stands
   only in the folder-level promotion manifest.

3. DV-045's carried P2, discharged. Claim (release
   notes and the S1 audit): the precompiled server
   dist rebuilt at the release's own version. Attack:
   read the promoted tree's compiled router and run
   the version legs. The attack fails:
   server/dist/server/src/router.js reads VERSION =
   "3.20.0-cp026-rc1", in sync with
   server/src/router.ts line 24; this side's cp016
   manifest-version leg PASSes on the tree (finding
   6); the S1 audit's stale-string sweep reads 0 hits
   for the cp025 strings in server/dist and the
   skeleton, a panel reading this side did not
   re-derive and does not need: the compiled router's
   version is verified in the tree here. The carried
   P2 S1-CP025-RC2-P2-02 stands cured in the
   artifact, recorded on DV-045's row as the
   discharge of pass 16's closure scope note. DV-045
   stands closed-verified, its scope note discharged.

4. DV-031 (the skeleton). Claim (release notes and
   the S3 audit): the skeleton regenerated on the
   candidate's own run, its snapshot headers at the
   candidate's version. Attack: read the promoted
   tree's evidence/ax_skeleton.json. The attack
   fails on both legs the passes 15 and 16 notes
   priced: the file stands at 3,632 bytes, SHA-256
   0d22cb96..., top level checkpoint
   CP026-RC1-2026-12-22, version 3.20.0-cp026-rc1,
   generated 2026-12-23T04:21:32Z by the candidate's
   own capture run; and all six snapshot entries
   carry header_app_version "v3.20.0 (cp026-rc1)"
   and version_banner "v3.20.0-cp026-rc1", the
   snapshot-header leg the checkpoint-025 notes left
   standing cured in the artifact. The row itself
   stands closed-verified since the thirteenth pass
   and its closure stands under its own
   reconciliation note; this act records the
   promoted line's skeleton as a post-closure
   confirmation on the row, no recurrence standing
   on the promoted tree. One panel note stands
   beside it: both desktop snapshots record
   header_overlaps 1 (the S3 audit's P2-01, a
   telemetry reading of the desktop header), a
   surface note carried on the checkpoint's own
   face, not graded here.

5. DV-049 (register numbering). Claim (release
   notes, the S1 and S3 audits): the gap register
   consolidated to a single canonical register at
   500 rows, its lint passing 500 of 500, the forked
   CP025-RC2 copy collapsed back, the appearance row
   renumbered RP-252 to RP-253 so this side's RP-252
   stays uncollided. Attack: read the canonical gap
   register and the copy itself. The copy (Docs &
   Specs ID 1XpJKuETR2cnaUg7CF2QZLSz8kBW1pP6d,
   378,857 bytes, SHA-256 4ccea82f...) stands as
   claimed on its own face: 500 items (open 456,
   implemented-unverified 10, closed-verified 18,
   closed-other 3, residue 13), RP-253 its highest
   row, RP-252 and RP-254 absent from it, the two
   renumberings documented in its own changelog. The
   canonical register stands at 490 items all-time
   after this act, its highest issued numbers RP-252
   and RP-254, neither standing in Gemini's copy:
   the consolidation cures the fork, and the
   numbering divergence stands exactly where pass 16
   left it, one taken number deep. The claim FALLS
   as a closure of the canonical row; DV-049 stands
   open, its note appended in this act. Cure: the
   two registers' numbering reconciled in one act
   both sides read, price 0.25, as priced at passes
   15 and 16.

6. DV-013 (the round trip and the asset pack). Claim
   (the S3 audit): DV-013 PASS, the asset pack
   standing and tools/roundtrip.mjs passing on both
   populations. Attack: read the published tree's
   asset pack and run the harness. The pack leg
   STANDS on this side's verification, on the carried
   pack: packs/eaf/asset-pack-eaf.zip stands in the
   published tree byte-identical to checkpoint-025's
   verified pack (162 entries, 89 svg, 71 obj, 0
   placeholder PNGs, 2,268,427 bytes, SHA-256
   2bbe3156...), its packs/ and dist-hosted copies
   identical. The recorded-run leg stands UNVERIFIED
   from this side: the harness cannot run in this
   side's environment (its fflate and sql.js
   dependencies stand absent and no node_modules
   stand in the published tree; the run fails at
   module resolution, the log kept in
   cp026-watch/thisside-loaded/roundtrip.log), so the
   both-populations run is not re-derived here. The
   row stands open on that leg, its note appended;
   the closure word is not adopted. Cure: as priced
   on the row at pass 16.

7. The hygiene set at full pass, and the loaded gate
   at 31/31. Claim (the S2 audit's own drives and the
   release notes' hygiene set): playwright_loaded_gate
   31/31, the appearance probe and dom geometry gates
   passing on both packs, the register lint and
   intake diff PASS, the pack-name and typographic
   scanners PASS. Attack: this side's standing
   battery (scripts/gates/run_all_gates.py) and a
   separate re-run of the tree's own loaded gate over
   the promoted tree, with fixtures built from the
   tree's own packs (eaf 65 items, motor-t 612). The
   battery stands at 1 of 7: cb0_constraints PASS
   19/19; cp016_static FAIL 7/8 (backend_db_security,
   1 finding; the manifest version leg PASS, finding
   3); anti_slop_static FAIL, 22 findings;
   file_line_cap FAIL, 14 violations; sds_scanners
   FAIL 24/30 with 28 errors (length, living_dates,
   legacy_shims, prose_length, time_ownership,
   path_discipline; one error above checkpoint-025's
   27, the delta in prose_length); the two playwright
   gates failing in the battery's own harness form,
   as at passes 15 and 16. The loaded gate re-run
   stands at 29 of 31 PASS, page_errors 0,
   console_errors 0, the failing legs L-01
   load-primary-and-storage-line (pack_load_failed,
   the pill reading "Embedded assets active. No
   inventory pack." after the primary pack's import,
   as at checkpoints 024 and 025) and RC-04
   rapid-route-clicks (12 clicks landed, then a
   1500ms click timeout on the navigation rail), as
   at checkpoint-025. Where the two batteries share a
   leg this side concurs: the tree's own
   no-hardcoded-pack-names scanner re-run by this
   side reads 396 paths scanned, 0 content hits, 0
   path hits. The hygiene claim FALLS on this side's
   battery in DV-041's battery leg's standing form,
   and the loaded-gate claim FALLS on this side's
   drive. RP-252 stands open on L-01 and RP-254 on
   RC-04. Cure: as priced on DV-041, RP-252, and
   RP-254.

8. Data representation (family d). The loaded-state
   rule binds: the pass drives the face with the
   fixtures standing, and the gate's own loaded leg
   (L-01) failed, so the loaded state as the gate
   defines it was not reached. The family is
   recorded UNEXERCISED, never passed. No
   representation grade is issued on this tree.
   RP-252 carries the pack-load leg in the gap
   register's section 9 schema, and RP-254 carries
   the rail leg under family (c). The S2 panel's
   regenerated loaded-state capture matrix (its
   P1-1 closed in addendum on the 12 loaded PNGs) is
   the panel's own evidence, graded as a panel claim
   at finding 10; it does not substitute for this
   side's drive under the loaded-state rule.

9. The deployed face (the Vercel leg of this act).
   The deployment was attempted once from a
   deployment workspace carrying the standing staging
   shim only, and aborted at upload with no
   deployment issued (the run's deploy log kept in
   cp026-watch). No cure was applied to the
   checkpoint's tree. The production face at
   https://usmc-tracker.vercel.app therefore stands
   at the checkpoint-025 deployment recorded in pass
   16 (version 3.19.0-cp025-rc2), and checkpoint-026's
   served face stands UNVERIFIED from the deployment
   leg in this pass, recorded as such, not as passed.
   The leg re-runs on the next watch act or on the
   owner's direction.


10. The remaining checkpoint claims. The panel set:
    S1 PASS with no P1 or P2 (its blocking gate 7/7
    and version-parity 9/9 figures are the panel's
    own runs; the parity leg this side concurs in at
    finding 3, the blocking-gate figure stands
    UNATTACKED here, the Devil's Advocate's EAFG
    false-positive ground against its predecessor
    form standing answered on the checkpoint's own
    face by the scoped PACK-LEAK-001 exemption the S3
    audit verifies). S2's P1-1 (the candidate capture
    matrix standing in the empty state, its pack
    pairs byte-identical) closed in the S2 addendum
    on the 12 regenerated loaded PNGs, whose parity
    the addendum verifies against its capture
    manifest: the claim STANDS as a panel claim on
    the panel's evidence; this side's own loaded
    drive stands at finding 7. The carried P2 notes
    (S2's "Spatia" sub-tab clip and motor-t title
    ellipsis; S3's four notes at finding 4 and the
    evidence file) are panel readings this pass did
    not re-derive; they stand UNATTACKED in this
    pass, carried on the checkpoint's face, and are
    not graded as passed. The Devil's Advocate critic
    over checkpoint-025 post promotion (verdict HOLD,
    three P1 blockers over DV-045, DV-031, and the
    forked register) is answered by this checkpoint
    on the first two grounds on this side's evidence
    (findings 3 and 4) and on the third by the fork's
    collapse (finding 5), its numbering ground
    standing. Frozen baselines untouched
    (checkpoint-001..025, fold-010..012): no evidence
    against the claim stands in the artifact; it
    stands UNVERIFIABLE from the artifact alone, as
    in prior passes, and is recorded as such, not as
    passed.

## Register acts in this pass

Divergence register: DV-045's closure scope note
discharged (finding 3); notes appended on DV-031
(finding 4, a post-closure confirmation on a row
standing closed-verified since the thirteenth pass),
DV-049 (finding 5), DV-013 (finding 6), DV-041
(finding 7), and DV-033's successor accounting (the
fold-013 advance below). No row closes in this act.
Settled face after this act: standing whole 38 (27
open, 11 closed), closed residue lines 11, archive
rows 12, all-time total 49. Pruning (the V3 form):
the eligibility test ran over the standing closed
set; no row closed in this act, and every closed row
is cited by an open or implemented-unverified row or
stands unconsumed by a later standing record over
its ground, so no row is eligible and no row moves
to the archive; the holding limb for each held row
is the citation limb unless the row's own note names
the consumption limb.

Gap register: no row filed and no row closes; notes
appended on RP-252 (finding 7), RP-254 (finding 7),
and RP-234, RP-235, and RP-241 (the battery legs at
their new figures). Settled face after this act:
standing whole 477 unique IDs (482 row entries: open
455, implemented-unverified 6, closed-verified 18,
closed-other 3), closed residue lines 13, archive
rows 13, all-time total 490. Pruning (the V3 form):
no row closed in this act and no closed row was
eligible on the citation limb; no row moves to the
archive.

Response detection: two moves. Pass 15
(GEMINI-CRITIC-15) moves Unread to Answered on the
Devil's Advocate critic over checkpoint-025 post
promotion (Drive ID 1CXJ46v7QSKoiK0UQwrnIWiUKV5OXUq8G),
which names the verdict, records reading it in full,
and checks its DV-045, DV-049, DV-031, and RP-252
findings against checkpoint-025. Pass 16
(GEMINI-CRITIC-16) moves Unread to Answered on
checkpoint-026 itself: its release notes and
manifest carry the closure of pass 16's asks 1 and 4
(the precompiled dist rebuilt at the release's own
version; the skeleton's snapshot headers refreshed),
the answering document standing as RELEASE_NOTES.md
(Drive ID 12-LTc9QXn4Ctnk11DD6n231Nnh4torhF) with the
promotion manifest. No Issued plan is named in the
set (the Devil's Advocate cites the plans index's
count of 3 Issued plans and names none), so no plan
moves. Pass 17 enters Unread. Verdict index after
this act: Answered 44, Superseded 26, Unread 1, all
verdicts 71. Plans index unchanged: Issued 3, Taken
up 13, Superseded 1, all plans 17. The documents
processed, with their match record, stand in
cp026-watch/docs/response-detection.md.

## Main advance and fold publication

Origin main advanced to this checkpoint in the same
act: the superseded main (82ad150) preserved first
in the full-refs bundle
usmc-tracker-pre-main-advance-cp026-2026-12-22.bundle
(SHA-256 3afac5efcb74fb5e232a26ba201bc6234d22fd26
dcbda37301cee2432ddfc41a, bundle-verified with
clone-from-bundle proof before the push, the proof
clone's main ref at 82ad150); the checkpoint's tree
whole on main at d928684 over 82ad150, tree
a0a21743cd678a53299cd89505fcc0c80cc6e62d, 1211
tracked files under the tree's own .gitignore
contract, write-tree comparison proof before the
commit (an independent scratch index over the
extracted tree hashing to the same tree);
fast-forward push, no force; fresh-clone
verification of tip and tree after the push; the
register-snapshots branches untouched. The new main
is published as checkpoint fold-013
(EAF-RELEASE-20261223-0019-fold-013, Drive folder
1Q02alSxfBdsh-uwZATSaoJKJifFnGZ6J) with channel twin
REBASE-d928684 in the bundle channel (part Drive ID
1cLne-dh8sYy0gK1JKNUeWnDyvYhWL6b3) and the series
index updated in place, MD5-verified. DV-033's
successor accounting carries the fold-013 entry in
the divergence register in this act: each fold-line
delta carried in the new base already (the fold-012
base whole, in d928684's ancestry), superseded by
the checkpoint line's own later form (fold-012's
checkpoint form, superseded by fold-013 in the
series index), or standing as a re-land item under
the correction plan's claim protocol (none arising
from this advance); none re-landed by hand.

## Asks for the next checkpoint

1. Cure the pack-load leg: L-01 PASS on this side's
   re-run of the tree's own loaded gate (RP-252),
   and the rail's rapid-traversal leg RC-04 with it
   (RP-254). Both legs have now failed at three and
   two consecutive promoted checkpoints respectively.
2. Reconcile the two gap registers' numbering in one
   act both sides read; RP-253 stands taken on one
   side's copy only and RP-252 and RP-254 stand
   absent from it (DV-049).
3. Record the round-trip run in a form this side can
   replay from the published set alone (DV-013's
   standing leg).
4. Publish the gate instruments whose figures the
   hygiene set cites, or adopt this side's battery
   as the shared form (DV-041's battery leg).
5. Carry the panel's own carried P2 set forward
   visibly (the "Spatia" sub-tab clip, the motor-t
   title ellipsis, the desktop header overlap
   telemetry), each closed on evidence or standing
   named on the next checkpoint's face.
