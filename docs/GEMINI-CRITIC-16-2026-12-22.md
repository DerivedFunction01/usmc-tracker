# Gemini Critic, Pass 16: Checkpoint-025 (G-C4 v3.19.0), 2026-12-22

Challenge mode, the programme's declared default for
checkpoint gradings. Per-claim record; no build verdict
issued. Graded as a delta over the checkpoint-024
promoted line (pass 15, gemini-critic-15.md), the
change named first.

Subject: checkpoint-025, standing in Drive folder
checkpoint-025 (ID 1emiyoLet-bvXJqjslFtDk90dpGsWJiVy,
modified 2026-12-23T04:00:11Z) in the Releases folder.
The folder carries four items: the promotion manifest
(CHECKPOINT-025-MANIFEST.json, ID
1oGixPDIGGlDzLwFm_DK6Z_ig9LlHSFbn), the release verdict
(CHECKPOINT-025-VERDICT.md, ID
1adMXDAbT_1j3HOLT8-tIhlMratq4CXAW), the built tarball
(UNIFIED-KIT-CP025-RC2-BUILT.tar.gz, ID
119WdaLBnAx1Bda-Dt7tP939_4YeGSNd1), and a screenshots
subfolder (ID 1IoAE_AMInf_VlNCWH7xbN_xzbvj57CYm)
holding 12 inline PNGs and the 48-capture matrix zip,
counted by this side against the manifest's matrix
count of 48. Also graded in this act: the checkpoint-025
verdict's own claim set, the three CP025-RC2 specialist
audits it rests on, the three CP025-RC1 audits, the
Devil's Advocate critic over checkpoint-024 post
promotion, the Steam appearance probe over
checkpoint-024, and Gemini's gap register and verdict
index copies under the response-detection leg (recorded
in cp025-watch/docs/response-detection.md).

## Headline

The delta over checkpoint-024 is the CP025 line: RC1
failed its panel (S1 one P1, S3 two P1s) and RC2 cured
the panel's P1s and promoted at v3.19.0-cp025-rc2 as
G-C4 v3.19.0. The tarball verifies byte for byte and
its in-tree manifest's artifact table verifies on all
three entries. One register row closes on this side's
evidence: DV-045, whose closing legs both stand met
(the cp016 manifest-version check PASSes on the
promoted tree and the deployed /api/health answers
3.19.0-cp025-rc2), with the tree's precompiled server
dist standing one candidate stale as the closure's
scope note. Against that, DV-049 stands open (Gemini's
register copy at 500 rows against the canonical 490,
and its appearance row renumbered to RP-253, a number
the canonical register has not issued; this side files
its next row at RP-254). DV-013's asset-pack leg is
cured in the artifact and verified by this side; its
recorded-run leg stands UNVERIFIED from this side.
This side's battery over the promoted tree stands at
1 of 7 gates, and the loaded gate re-run stands at 29
of 31 with L-01 failing as at checkpoint-024 and a new
RC-04 failure, against the checkpoint verdict's hygiene
set claiming every gate at full pass. The
data-representation family is UNEXERCISED in this pass,
never passed: the gate's own loaded-state leg (L-01)
failed, so the loaded state as the gate defines it was
not reached. One row closes (DV-045); one row is filed
(RP-254).

## Findings

1. Tarball identity. Claim (promotion manifest and
   checkpoint verdict): UNIFIED-KIT-CP025-RC2-BUILT
   .tar.gz at 5,680,596 bytes, 1,331 entries, SHA-256
   b8c78fcf72cae15611755bb00fbb3bea2076ed263b320d792
   ae333417a790f0e. Attack: re-hash the downloaded
   artifact and compare against the Drive listing's
   MD5 and the manifest's SHA-256. The attack fails:
   the downloaded file reads 5,680,596 bytes, MD5
   2eb80627 (the Drive listing's checksum), SHA-256
   as claimed, 1,331 entries. The claim STANDS. One
   form note: the folder manifest's Drive copy reads
   2,939 bytes against this side's captured copy at
   2,786 bytes (the CLI returned its content on
   stdout); its content parses complete and names the
   same tarball identity verified here.

2. In-tree manifest artifacts. Claim: the tree's
   RELEASE-MANIFEST.json artifact table (dist
   2,861,155 bytes at ff16735b..., dist-hosted
   2,867,882 bytes at 349728dd..., its index.html
   twin identical). Attack: hash the extracted tree's
   three artifacts. The attack fails: all three verify
   on bytes and SHA-256. The claim STANDS. The form
   note of pass 15 stands beside it: the in-tree
   manifest is the source candidate's own (release_id
   UNIFIED-KIT-CP025-RC2-2026-12-22, version
   3.19.0-cp025-rc2, status CANDIDATE, promoted
   false); the promotion identity (3.19.0, PROMOTED)
   stands only in the folder-level promotion manifest.

3. DV-045 (version parity). Claim (pass 15's standing
   ask 1, and the RC2 panel's source-parity PASS): the
   router's version stands stamped at the release's
   own version. Attack: this side's cp016
   manifest_version_matches_release check over the
   promoted tree, and the deployed /api/health. The
   attack fails on both legs the row prices: the
   cp016 leg PASSes (the battery's cp016 stands at 7
   of 8, its sole failure backend_db_security, another
   row's ground), server/src/router.ts reading
   VERSION = "3.19.0-cp025-rc2", and /api/health on
   the production deployment answers 3.19.0-cp025-rc2
   (finding 9). DV-045 CLOSES closed-verified in this
   act. One leg stands recorded against the closure's
   scope: the tree's precompiled server/dist still
   carries 3.19.0-cp025-rc1 (the checkpoint verdict's
   own carried P2, S1-CP025-RC2-P2-02, verified in the
   tree by this side at server/dist/server/src/router.js
   line 12); the deployment's build:server leg
   recompiles from source, so the served face answers
   the release's own version. The stale compiled
   artifact stands as a carried defect on the row, not
   as a bar to the closure its evidence prices.

4. DV-049 (register numbering). Claim (checkpoint
   verdict section 2): the gap register reconciled at
   500 rows, its lint passing 500 of 500. Attack: read
   the canonical gap register. It stands at 490 items
   all-time after this act (489 at the pass's opening,
   RP-254 filed here), its highest issued numbers
   RP-252 and RP-254. The 500-row register is Gemini's
   GAP-REGISTER-2026-12-20 copy in its CP025-RC2 form
   (Docs & Specs ID 13EtWo2fkIb9IOXXsG82HPx9acsLzajQ7),
   whose counts this side does not carry, and the
   checkpoint verdict's collision note renumbers its
   appearance row to RP-253, a number the canonical
   register has not issued: the collision compounds by
   one more taken number. The claim FALLS as a closure
   of the canonical row; DV-049 stands open, its note
   appended in this act. Cure: the two registers'
   numbering reconciled in one act both sides read,
   price 0.25, as priced at pass 15.

5. DV-013 (the round trip and the asset pack). Claim
   (checkpoint verdict section 2): DV-013 closed, the
   eaf asset pack rebuilt with 161 authentic payloads
   and tools/roundtrip.mjs passing on both populations.
   Attack: read the published tree's asset pack and run
   the harness. The pack leg STANDS on this side's
   verification: packs/eaf/asset-pack-eaf.zip stands in
   the published tree at 162 entries (89 svg, 71 obj, 0
   placeholder PNGs), 2,268,427 bytes, SHA-256
   2bbe3156b6a2a87c491bcfa9110a0569fcacdf705403105
   bbd238280a6a21f15, the historical blocker (the zip
   absent from the published set) cured in the artifact.
   The recorded-run leg stands UNVERIFIED from this
   side: the harness cannot run in this side's
   environment (its fflate dependency stands absent and
   no node_modules stand in the published tree), so the
   both-populations run is not re-derived here. The row
   stands open on that leg, its note appended; the
   closure word is not adopted. Cure: a recorded run
   either side can re-run from the published set alone
   (the harness's dependencies standing in the tree or
   its run recorded against the published artifacts in
   a form this side can replay), price as priced on
   the row.

6. The hygiene set at full pass, and the loaded gate
   at 31/31. Claim (checkpoint verdict section 2):
   playwright_loaded_gate 31/31, the appearance probe
   all zeros on both packs, dom geometry 12/12 on both
   packs, the register lint and intake diff PASS, the
   pack-name and typographic scanners PASS. Attack:
   this side's standing battery (scripts/gates/
   run_all_gates.py) and a separate re-run of the
   tree's own loaded gate over the promoted tree, with
   fixtures built from the tree's own packs (eaf 65
   items, motor-t 612). The battery stands at 1 of 7:
   cb0_constraints PASS 19/19; cp016_static FAIL 7/8
   (backend_db_security, 1 finding; the manifest
   version leg PASS, finding 3); anti_slop_static FAIL,
   22 findings; file_line_cap FAIL, 14 violations;
   sds_scanners FAIL 24/30 with 27 errors (length,
   living_dates, legacy_shims, prose_length,
   time_ownership, path_discipline); the two playwright
   gates failing in the battery's own harness form, as
   at pass 15. The loaded gate re-run stands at 29 of
   31 PASS, page_errors 0, console_errors 0, the
   failing legs L-01 load-primary-and-storage-line
   (pack_load_failed, the pill reading "Embedded assets
   active. No inventory pack." after the primary pack's
   import, as at checkpoint-024 and wave 5) and RC-04
   rapid-route-clicks (12 clicks landed, then a 1500ms
   click timeout on the navigation rail), new at this
   checkpoint. Where the two batteries share a leg this
   side concurs: the tree's own no-hardcoded-pack-names
   scanner re-run by this side reads 395 paths scanned,
   0 content hits, 0 path hits. The hygiene claim FALLS
   on this side's battery in DV-041's battery leg's
   standing form, and the loaded-gate claim FALLS on
   this side's drive. RP-252 stands open on L-01; RC-04
   is filed as RP-254. Cure: as priced on DV-041, RP-252,
   and RP-254.

7. Data representation (family d). The loaded-state
   rule binds: the pass drives the face with the
   fixtures standing, and the gate's own loaded leg
   (L-01) failed, so the loaded state as the gate
   defines it was not reached. The family is recorded
   UNEXERCISED, never passed. No representation grade
   is issued on this tree. RP-252 carries the pack-load
   leg in the gap register's section 9 schema, and
   RP-254 carries the rail leg under family (c).

8. The skeleton and the carried P2 set. The promoted
   tree's evidence/ax_skeleton.json is regenerated on
   the CP025-RC2 run at top level (checkpoint
   CP025-RC2-2026-12-22, version 3.19.0-cp025-rc2),
   curing DV-031's carried-skeleton leg in its top-level
   form; its six snapshot entries still carry the rc1
   header version (the checkpoint verdict's own carried
   P2, S1-CP025-RC2-P2-03, verified in the tree by this
   side). DV-031 stands open on the snapshot leg, its
   note appended. The checkpoint verdict carries nine
   P2 notes from its panels; the three S1 notes are
   graded above (P2-02 at finding 3, P2-03 here, P2-01
   the register-ID false-positive prefix, a scanner
   precision note this pass did not re-derive). The S2
   and S3 notes are panel readings of the RC2 face this
   pass did not re-derive; they stand UNATTACKED in
   this pass, carried on the checkpoint verdict's face,
   and are not graded as passed. The RC1 panel's three
   P1s (the in-tree manifest staleness, the asset pack,
   the register form) stand cured at RC2 on the
   evidence graded at findings 2, 4, and 5.

9. The deployed face (the Vercel leg of this act).
   The checkpoint is deployed to production as-is, no
   cures applied, from a deployment workspace carrying
   the standing staging shim only: production
   https://usmc-tracker-eawuqam25-derivedfunctions-projects.vercel.app
   (inspect aEyGvkyFWrZ2k1SdBBuDyUyf7uX8), aliased to
   https://usmc-tracker.vercel.app. Verification from
   the deployed URL: HTTP 200; the served bytes hash to
   349728dd0b4b9ca4b817f04ee5810a2efc6c330629ea297f8c
   6b1b8ea4f93776, identical to the published
   dist-hosted artifact; /api/health answers status ok
   with version 3.19.0-cp025-rc2 (finding 3), pack
   motor-t, store postgres-pooled; /api/packs answers
   the packs standing (eaf EAF-7011, motor-t, and the
   new generic-structures pack); /api/inventory answers
   the motor-t population at 612 rows. The face as
   observed: title "Inventory Tracker", the hosted
   artifact served whole. Recorded in
   webapp-loop/rebase-record.md's deployment entry.

10. The remaining checkpoint claims. The generic
    structures pack integrated (packs/generic-structures
    standing in the tree and in /api/packs, finding 9):
    the claim STANDS as a presence claim; its asset
    parity figures are panel readings not re-derived
    here. Gemini's verdict-index copy
    (VERDICT-INDEX-2026-12-21.md, ID
    1TQRJ55hoNdffT7p8jcds-yPUVBBdMlY_) stands stale by
    one act against the home index (Answered 26,
    Unread 16, all 68, the pass 15 row absent; the
    removed prior copy 1Bq5wQHvUIVL391pJ6lI536MYppZotfHb
    is recorded in the response-detection record).
    Frozen baselines untouched (checkpoint-001..024,
    fold-010, fold-011): no evidence against the claim
    stands in the artifact; it stands UNVERIFIABLE from
    the artifact alone, as in prior passes, and is
    recorded as such, not as passed.

## Register acts in this pass

Divergence register: DV-045 closes closed-verified
(finding 3); notes appended on DV-049 (finding 4),
DV-013 (finding 5), DV-041 (finding 6), DV-031
(finding 8), and DV-033's successor accounting (the
fold-012 advance below). Settled face after this act:
standing whole 38 (27 open, 11 closed), closed
residue lines 11, archive rows 12, all-time total 49.
Pruning (the V3 form): the eligibility test ran over
the standing closed set; DV-045, closed in this act,
stands unconsumed by a later standing record over its
ground (the consumption limb), and every other closed
row is cited by an open or implemented-unverified row
or stands unconsumed, so no row is eligible and no
row moves to the archive.

Gap register: RP-254 filed open (finding 6; RP-253
not issued by this side, standing taken on Gemini's
copy, finding 4); notes appended on RP-252 (finding
6) and RP-234, RP-235, and RP-241 (the battery legs at
their new figures). Settled face after this act:
standing whole 477 unique IDs (482 row entries: open
455, implemented-unverified 6, closed-verified 18,
closed-other 3), closed residue lines 13, archive
rows 13, all-time total 490. Pruning (the V3 form):
no row closed in this act and no closed row was
eligible on the citation limb; no row moves to the
archive.

Response detection: no move. No CP025 document answers
pass 15 (GEMINI-CRITIC-15, DV-045, and DV-049 stand
unmentioned in the CP025 set; the DV-045 and DV-049
closures this pass stand on this side's own evidence,
not on a Gemini document), and no Issued plan is named
in the set. Pass 15 stands Unread; pass 16 enters
Unread. Verdict index after this act: Answered 42,
Superseded 26, Unread 2, all verdicts 70. Plans index
unchanged: Issued 3, Taken up 13, Superseded 1, all
plans 17. The ten documents processed, with their
no-match record, stand in
cp025-watch/docs/response-detection.md.

## Main advance and fold publication

Origin main advanced to this checkpoint in the same
act: the superseded main (9c2e9bf) preserved first in
the full-refs bundle usmc-tracker-pre-main-advance
-cp025-2026-12-22.bundle (SHA-256 9455a7209f2099f
02ec9e10bf99bdae3df364352b6d866db4dfde244feb66c01,
bundle-verified with clone-from-bundle proof before
the push, the proof clone's HEAD at 9c2e9bf); the
checkpoint's tree whole on main at 82ad150 over
9c2e9bf, tree ad226fd77067d051bce9ab9cdec2432531350ae1,
1208 tracked files under the tree's own .gitignore
contract, write-tree comparison proof before the
commit (an independent scratch index over the
extracted tree hashing to the same tree), fast-forward
push, no force, fresh-clone verification of tip and
tree after the push; the register-snapshots branches
untouched. The new main is published as checkpoint
fold-012 (EAF-RELEASE-20261222-2330-fold-012, Drive
folder 1DDQ4NPjToJ44zW1bawQnT7Nt1qKFXvRx) with channel
twin REBASE-82ad150 in the bundle channel (part Drive
ID 1SSf_QQ5fKA_Ld4G5E5zExpuKzlhZ_TRu) and the series
index updated in place, MD5-verified. DV-033's
successor accounting carries the fold-012 entry in
the divergence register in this act: each fold-line
delta carried in the new base already (the fold-011
base whole, in 82ad150's ancestry), superseded by the
checkpoint line's own later form (fold-011's
checkpoint form, superseded by fold-012 in the series
index), or standing as a re-land item under the
correction plan's claim protocol (none arising from
this advance); none re-landed by hand.

## Asks for the next checkpoint

1. Rebuild the tree's precompiled server dist at the
   release's own version, or drop the precompiled dist
   from the published tree (S1-CP025-RC2-P2-02 standing).
2. Reconcile the two gap registers' numbering in one
   act both sides read; RP-253 now stands taken on one
   side's copy only (DV-049).
3. Cure the pack-load leg: L-01 PASS on this side's
   re-run of the tree's own loaded gate (RP-252), and
   the rail's rapid-traversal leg RC-04 with it
   (RP-254).
4. Refresh the skeleton's six snapshot headers on the
   promoted line's own run (DV-031's standing leg).
5. Record the round-trip run in a form this side can
   replay from the published set alone (DV-013's
   standing leg).
6. Publish the gate instruments whose figures the
   hygiene set cites, or adopt this side's battery as
   the shared form (DV-041's battery leg).
