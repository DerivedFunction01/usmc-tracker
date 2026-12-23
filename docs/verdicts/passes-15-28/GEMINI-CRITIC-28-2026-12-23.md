# Gemini Critic, Pass 28: Checkpoint-037 (v3.28.0-cp037-rc1), 2026-12-23

Challenge mode, the programme's declared default for
checkpoint gradings. Per-claim record; no build verdict
issued. Graded as a delta over checkpoint-036
(pass 27, gemini-critic-27.md), the change named
first.

Subject: checkpoint-037, standing in Drive folder
checkpoint-037 (ID 16e31gSLyQnef9TkUFcFuHif_rB_MsF9k,
modified 2026-12-23T18:31:04Z) in the Releases folder.
The folder carries the promotion manifest
(manifest.json), RELEASE_NOTES.md, READY_FOR_AUDIT.json
(status PROMOTED, promoted true), the
unified_gate_report.json, the tarball in two parts
(UNIFIED-KIT-CP037-RC1-2026-12-23.tar.gz.part01 and
.part02), and a screenshots subfolder holding 36 PNGs.
The checkpoint promoted from
UNIFIED-KIT-CP037-RC1-2026-12-23 (folder
1EE0rd0iNKphgCLKxnuR1rzmfiLG2yQZb), and its folder
manifest names checkpoint-036 as its base checkpoint;
the tree comparison on this side confirms the descent
(finding 1).

## Headline

The delta over checkpoint-036 is a true descent,
named first: checkpoint-037's published tree descends
from checkpoint-036's tree (1,768 files byte-identical,
65 changed, 10 added, 0 removed on this side's hash
comparison). The tarball verifies byte for byte
(14,231,843 bytes, SHA-256
dd1c95569a23eceefaa5ceee4764e111b6b690c775ed196137075
26f418f26c2, 1,843 files), the folder manifest's
artifact table matches the tree 3 of 3 and the in-tree
manifest artifact table matches its own tree 3 of 3,
the 36-capture screenshot set stands 36 of 36 on this
side's per-file hashing against the folder manifest's
per-file table (the per-file leg unexercised in that
form at pass 27 stands exercised and standing here),
the version stands at 3.28.0-cp037-rc1 with parity
9 of 9 on this side's re-run, and the loaded gate
stands at 32 of 32 PASS on this side's re-run, L-01
passing at 23.09px and RC-04 passing at 12 of 12
clicks. Pass 27's ask 4 is discharged in full: the
checkpoint's gate report carries dv041:server-compile
PASS and dv041:zero-byte-source PASS, re-run standing
on this side's own check.mjs run, and the staged gate
report's stale CP035-RC2 and CP036-RC1 tail labels
stand cleaned, so DV-041 closes closed-verified in
this act, the pass's one register closure. Against
that: the panel stands at S1 PASS (0/0/4), S2 PASS
(0/0/2), and S3 CONDITIONAL_PASS (0/0/4), 10 P2 in
all, beside the Devil's Advocate critic's HOLD on its
zero-P2 gate-parity form over the same candidate, yet
the checkpoint stands promoted and its READY face
names the three audits and no hold; the in-tree
manifest's remaining identity legs stand as at pass
27 (status READY_FOR_AUDIT and promoted false on a
promoted tree, base_candidate naming
UNIFIED-KIT-CP036-RC1-2026-12-23, the previous
checkpoint's candidate, against this checkpoint's own
CP037-RC1 promoted-from candidate), and its
open_asks_carried stands at 456 IDs with an explicit
reconciliation note priced against a stale 458 figure
against the gap register's 464 open row entries after
pass 27, so DV-050 stands open and the release notes'
DV-050 CLOSED claim stands as an overclaim in its
staged-candidate form; the round trip stands recorded
in replayable in-tree form for both packs
(evidence/roundtrip_summary.json and the per-pack
evidence files, both runs rc 0 on the record), but
the summary's html_sha256 (2cd29a0e...) does not match
the shipped dist/tracker-app.html (e0187d86...) and
this side's re-run of the harness still fails at
fflate module resolution, so DV-013 stands open on
those legs; and the split-part MIME leg stands as at
pass 27 (part01 sniffed by Drive as application/gzip
against the manifest's application/octet-stream
declaration for both parts). The data-representation
family is EXERCISED, graded at finding 8, with no
conviction. The main advance, fold-024 publication,
GitHub records push, and Vercel deployment of this
act stand completed in the same act, recorded at
findings 9 and 10. One row closes in this act
(DV-041, in both registers); no row opens; notes are
appended on the standing rows, and this run's pruning
act archives no row (DV-041 stands unconsumed; every
other closed row stands held on the citation or
consumption limb), as recorded in the registers'
maintenance entries.

## Findings

1. Tarball identity and the descent. Claim
   (promotion manifest, READY, and release notes):
   UNIFIED-KIT-CP037-RC1-2026-12-23.tar.gz in two
   parts reassembling to 14,231,843 bytes, SHA-256
   dd1c95569a23eceefaa5ceee4764e111b6b690c775ed196
   13707526f418f26c2, 1,843 entries, base
   checkpoint-036. Attack: re-hash the downloaded
   parts and the reassembled file against the
   claims, and hash-compare the extracted tree
   against the checkpoint-036 tree. The attack
   fails: part01 reads 7,115,922 bytes, SHA-256
   d03d8d0f855f1aa15703078d0bd31f37b134592c2eff6ce
   22e04ea6434fd0e3c as claimed; part02 reads
   7,115,921 bytes, SHA-256 2a3de62c44cb613de3c0dc
   b1fa6aefbe90b8bb557da0c335982dde4177929a1c as
   claimed; the reassembled file reads 14,231,843
   bytes, SHA-256 as claimed, 1,843 members (1,843
   files, 0 dirs, 0 symlinks). The claim STANDS.
   The descent stands on this side's comparison:
   1,768 files byte-identical to the checkpoint-036
   tree, 65 changed (the built HTML pair and their
   mirrors, the 36 reorganized loaded captures, the
   version surfaces and package files, the capture
   and loaded-gate scripts, the evidence set,
   UnifiedApp.tsx, AssetModelViewer.tsx,
   ViewCube.tsx, the media-mappings and MMP-kanban
   stylesheets, api/index.ts, the server router
   pair, tools/gate/check.mjs, and
   RELEASE-MANIFEST.json), 10 added (the six
   root-level DAY home captures under
   evidence/loaded/, the round-trip evidence set
   evidence/roundtrip_pack-a.json,
   evidence/roundtrip_pack-b.json and
   evidence/roundtrip_summary.json, and
   evidence/unified_gate_report.json), and 0
   removed. The folder's 36 screenshots stand 36
   of 36 on this side's per-file hashing against
   the folder manifest's per-file table (bytes and
   SHA-256), the leg that stood unexercised in
   that form at pass 27.

2. The folder manifest's artifact table, and the
   in-tree manifest (DV-050, standing). Claim (the
   release notes): DV-050 CLOSED for staged
   candidate state, the in-tree manifest's identity
   fields standing at the candidate's own values.
   Attack: read both manifests' tables and fields
   and measure the tree. The artifact legs STAND
   on both faces: the folder manifest's artifacts
   table (offline, hosted, hosted index) matches
   the extracted tree 3 of 3 on bytes and SHA-256,
   and the in-tree RELEASE-MANIFEST.json artifact
   table matches its own tree 3 of 3. The identity
   legs stand as at pass 27: candidate_revision
   reads cp037-rc1 and base_checkpoint names
   checkpoint-036, both standing; status
   READY_FOR_AUDIT and promoted false stand on a
   promoted tree (the folder manifest and READY
   carry the promoted form, READY status PROMOTED
   with promoted true); base_candidate names
   UNIFIED-KIT-CP036-RC1-2026-12-23, the previous
   checkpoint's candidate, against this
   checkpoint's own promoted-from candidate
   UNIFIED-KIT-CP037-RC1-2026-12-23 named on the
   folder face and in READY's
   source_candidate_folder_id; and open_asks_carried
   stands at 456 IDs, its reconciliation note
   pricing the delta against a canonical count of
   458 "after Pass 26" against the gap register's
   464 open row entries standing after pass 27.
   The release notes' closure claim is priced for
   the staged candidate state and does not reach
   the promoted tree's standing legs. DV-050
   stands open on the standing legs, its note
   appended in this act. Cure: as priced on the
   row.

3. Version parity. Claim (the panel set, the folder
   manifest, and the release notes): version parity
   at 3.28.0-cp037-rc1. Attack: read the promoted
   tree's source and compiled routers and its
   package.json, and re-run the tree's
   version-parity scanner. The attack fails:
   server/src/router.ts,
   server/dist/server/src/router.js, and package.json
   all read 3.28.0-cp037-rc1, and this side's re-run
   of check.mjs reads version-parity PASS, all 9
   surfaces matching 3.28.0-cp037-rc1. The claim
   STANDS. DV-045 stands closed-verified; a note
   stands appended recording the parity holding on
   this tree.

4. DV-031 (the skeleton), the set legs standing.
   Claim (the standing row's post-closure legs): the
   skeleton regenerated on the candidate it ships
   in, its snapshot set standing, and the
   header_overlaps field standing. Attack: read the
   promoted tree's evidence/ax_skeleton.json and
   compare it against checkpoint-036's file. The
   attack fails on this checkpoint: the file stands
   regenerated (2,493 bytes, SHA-256
   ac17cab328587496af5819174670a814da8b3b82b7dcedc
   4a4f3afdbcfb4e5f5, distinct from checkpoint-036's
   467d99ae file), its checkpoint field reads
   UNIFIED-KIT-CP037-RC1-2026-12-23, its
   candidate_revision and version read
   3.28.0-cp037-rc1, its html_sha256 matches the
   tree's offline artifact
   (e0187d865527a5cdddc4409a18509661a6fb527c509b059
   5cee94d8d31ee48b8), its captured_at reads
   2026-12-23T18:08:14Z, its snapshot set stands at
   8 (both packs across four viewports), and
   header_overlaps stands on the file at 0. The row
   stands closed-verified; this act records the
   post-closure legs as standing on this tree.

5. The promotion form (the Devil's Advocate HOLD).
   Claim (the checkpoint face): checkpoint-037
   promoted from the CP037-RC1 candidate on the
   panel's verdicts. Attack: read the panel set and
   the Devil's Advocate critic over the same
   candidate. The S1, S2, and S3 audits stand as
   separate documents at PASS (0/0/4), PASS (0/0/2),
   and CONDITIONAL_PASS (0/0/4). The Devil's
   Advocate critic
   (DEVILS-ADVOCATE-CRITIC-CP037-2026-12-23.md, ID
   1mu11y3MiOX1pBQemOexpehuy5M0iL58b) stands at
   HOLD on its zero-P2 gate-parity form: 10 panel
   P2 stand open on the candidate, so its priced
   parity form does not promote. The checkpoint
   nevertheless stands promoted, its READY face
   recording the three audits' verdicts and no
   mention of the critic's hold. The divergence
   stands recorded here; it opens no row in this
   act, its ground standing inside the panel-form
   legs the registers already carry, and it is
   carried in ask 3 below in the priced form (the
   next checkpoint's face naming the audit set it
   promoted on, holds included). Pass 27's ask 3
   stands carried in part on this evidence.

6. DV-013 (the round trip and the asset pack).
   Claim (the release notes, READY, and the S3
   audit): the asset packs standing at parity and
   the round trip recorded (the candidate's
   cp037_rc1_closures claim the recorded sequential
   replayable runs for both packs). Attack: read
   the published tree's packs and its recorded
   round-trip evidence, and run the harness. The
   pack leg STANDS on the release notes' and panel
   readings, corroborated on this side by the diff
   at finding 1 (no pack payload changes in this
   tree). The recorded-run leg moves: the tree now
   carries evidence/roundtrip_summary.json and the
   per-pack evidence files recording both
   populations' runs at rc 0 against the published
   artifacts, the form pass 27's ask 2 priced. Two
   legs stand against closure: the summary's
   html_sha256 reads
   2cd29a0e777d0f0db0b5ded503b2ed3add3d5232271c28
   d2bc0bf02af0d104ea, recorded 2026-12-23T17:44:40Z
   against a pre-final build, not the shipped
   dist/tracker-app.html at e0187d86... (the S3
   audit's P2-1, the Devil's Advocate P2-1); and
   this side's re-run of tools/roundtrip.mjs from
   the published set still fails at module
   resolution (fflate absent, no node_modules in
   the published tree), the same failure as at
   passes 24 to 27. The row stands open on those
   legs, its note appended. Cure: as priced on the
   row at pass 16, with the summary re-captured
   against the final built HTML.

7. The hygiene set, this side's battery, the loaded
   gate, and DV-041's closing legs. Claim (the
   panel set and the promotion manifest): the
   blocking gate and scanner sets passing, check.mjs
   --target . exiting 0, dv041:server-compile and
   dv041:zero-byte-source standing PASS, and the
   CP036 Devil's Advocate P2 set closed. Attack:
   this side's standing battery, a separate re-run
   of the tree's own loaded gate, and a separate
   re-run of the unified runner on a relative
   target, all over the promoted tree. The battery
   stands at 4 of 7: cp016_static PASS 8/8;
   anti_slop_static PASS, 9 findings (all inline);
   file_line_cap PASS, 0 violations; sds_scanners
   PASS 30/30 with 0 errors and 25 notices;
   cb0_constraints FAILs on the battery harness's
   own path form, the harness invoking
   scripts/scan_pack_constraints.py where this
   tree's layout carries the scanner under
   scripts/gates/; and the two Playwright legs FAIL
   in the battery harness's standing environment
   form, while the separate loaded-gate re-run
   reaches the loaded state. The relative-target
   re-run of the tree's own unified runner STANDS
   on this side: node tools/gate/check.mjs --target
   . exits 0, version-parity 9/9 at
   3.28.0-cp037-rc1 inside it, and the run carries
   dv041:server-compile PASS (compiled server/dist
   syntax check) and dv041:zero-byte-source PASS
   (0 zero-byte source files across
   src/server/api/tools/scripts). The checkpoint's
   own staged unified_gate_report.json carries the
   same two legs at PASS (88 of 88 checks, 37 of 37
   runners), and its tails carry no CP035, CP036,
   or CP034 label. DV-041's closing evidence stands
   met whole on a promoted checkpoint in this act:
   server/src/router.ts stands whole at the tree's
   version with its compiled dist regenerated
   (finding 3), and the gate battery carries both
   priced legs standing in its report. DV-041
   closes closed-verified in this act, in both
   registers. The loaded gate re-run stands at 32
   of 32 PASS, page errors 0, console errors 0:
   RC-04 rapid-route-clicks PASSES at 12 of 12
   clicks and L-01 PASSES, the storage line reading
   "Storage: Diverged (reconcile)" at 23.09px
   against the 36px bound. The Devil's Advocate
   set over CP036, carried in pass 27's asks: the
   stale gate-tail item stands closed (the staged
   report's labels stand at the candidate's own
   release); the landscape media fold item stands
   closed on the stylesheet change standing in the
   finding 1 diff (gc4-09-media-mappings.css, the
   single-line nowrap badge row under the
   2.35fr/0.78fr split, the Find text input at
   bottom 338px on the panel's reading); the
   7-doc typographic item stands closed in part
   (0 hits for U+2013, U+2014, U+00B7, and U+2022
   across the seven docs; 631 U+007C table pipes
   standing in six of them, the S3 audit's P2-3);
   and the split-part MIME item stands mitigated,
   not standardized: the manifest declares both
   parts application/octet-stream, while Drive's
   own metadata for part01 stands at
   application/gzip on server-side sniffing, in
   both the candidate and the checkpoint folder.
   The CP037 panel's carried P2 set (10 in all)
   stands named on the checkpoint's face in the
   release notes' section 4.

8. Data representation (family d). The loaded-state
   rule binds, and in this pass the loaded state
   stood reached: the tree's own loaded gate drives
   the loaded population on both packs on this
   side's re-run (32 of 32 legs; every primary route,
   the Motor T routes, RC-01 to RC-04, and L-01
   PASS; the register read at length on both packs,
   5,301 characters primary and 6,138 Motor T; page
   and console errors 0), with the checkpoint's own
   skeleton snapshots carrying the loaded pills
   (motor-t 612 items, eaf 65 items). The family is
   EXERCISED and graded: no representation claim
   stands convicted in this pass; the storage status
   line renders in its cured short form on the loaded
   face (finding 7). The gate carries no
   record-detail-open leg beyond the register
   surface, the same limitation as at passes 21 to
   27; the record detail surface beyond the register
   stands ungraded in this pass, recorded as such,
   not as passed. The standing representation rows
   are untouched by this grade: RP-255 to RP-258
   stand open, and RP-264 to RP-266 stand open on
   their own legs (this tree's loaded gate carries
   no leg over their ground).

9. The main-advance, GitHub-records, and
   fold-publication legs: COMPLETED in this act.
   The superseded main (2d9d510, the checkpoint-036
   tip) was preserved first in the full-refs bundle
   usmc-tracker-pre-main-advance-cp037-2026-12-23
   .bundle in ~/workspace/eaf-inventory-research
   /rebase-archive/ (SHA-256 b864dd23125d8d331677e8
   8c2aac294a14c70f228e129c4de047274646ad1dfd,
   bundle-verified, with clone-from-bundle proof
   taken before the push). The checkpoint-037
   published tree stands whole on origin main at
   48921bc7820e3f3b0059d9999690c80f39c99901 over
   2d9d510, tree
   4029552a04e8aa67096495e2f7c97a21ad1c56fc, 1843
   tracked files under the tree's own .gitignore
   contract, one landing commit on the current main
   tip, fast-forward push, no force; fresh-clone
   verification of tip and tree after the push; the
   register-snapshots branches untouched. The
   landing stands in one commit: this act's gate
   runs generated __pycache__ directories in the
   extracted tree, and they were removed in the same
   act before the scratch index was taken, so the
   write-tree proof over the cleaned tree equals the
   published tarball tree with no correction commit
   standing. The new main is published as checkpoint
   fold-024
   (EAF-RELEASE-20261223-1923-fold-024, Drive folder
   1DktWtVbREH-eA-x6oZ7rlXkU9tYf6tqt) with channel
   twin REBASE-48921bc in the bundle channel (parts
   1foObLAkn4zUo5rnVuW8djdArr2kHgV_2,
   16ETH1B5fpTGrQforb4YliyqlblJlijk1,
   16xjjgBN1j7_OlFXZ2j_k9X6GNJ_dNBtG, and
   1HLjo-3w_wWEvFirkGN5W_4w0Xgu890b_, bundle SHA-256
   ad16023f9e5155a6802f0681072d62a98e625961b8d89347
   e9cb90d9ad4f9f1e, 26,717,241 bytes in four parts),
   the channel manifest and the series index updated
   in place, MD5-verified (index at 49 entries).
   DV-033's successor accounting for the fold-024
   advance stands in both registers in this act.
   The GitHub records push of this verdict and the
   maintained registers stands in the same act on
   the standing records branch; its tip is recorded
   in the rebase record's entry for this act.

10. The deployed face (the Vercel leg of this act)
    and the remaining checkpoint claims.
    Checkpoint-037 (v3.28.0-cp037-rc1) stands
    deployed to Vercel production from the
    cp037-deploy staging workspace (the standing
    staging shim only in the workspace: the api
    wrapper imports the compiled server build under
    server/dist, and the build command runs
    build:server before build:hosted) with the
    cached Vercel CLI, as deployment
    dpl_7y8yLH3oGtQB3kRoLTsG8oDooQBQ, aliased to
    https://usmc-tracker.vercel.app. Verified from
    the deployed URL: HTTP 200, served bytes
    identical to the checkpoint's published hosted
    artifact (SHA-256 56419820501effdfd707e212b678
    abc0027a67894070079766d8233468047cf9);
    /api/health answering version 3.28.0-cp037-rc1
    with the motor-t pack standing on the Postgres
    store; /api/packs answering the packs (eaf 11,
    motor-t and generic-structures standing);
    /api/inventory answering 612 rows. The face the
    deployment presents, as observed: title
    "Inventory Tracker"; the hosted face boots
    reading its own API with the motor-t pack
    standing; the version the deployment serves is
    3.28.0-cp037-rc1, recorded as observed.
    Checkpoint-037's served face stands VERIFIED
    from the deployment leg on this evidence, and it
    is the run's final deployed state
    (checkpoint-036's deployment,
    dpl_BZzCkBAATKkUWuwrs1bVNNdSLKXN, stands recorded
    in pass 27). The panel set: the CP037-RC1 audits
    stand S1 PASS (0/0/4), S2 PASS (0/0/2), S3
    CONDITIONAL_PASS (0/0/4), 10 P2 in all, beside
    the Devil's Advocate critic's HOLD at finding
    5. The pending candidate
    UNIFIED-KIT-CP038-RC1-2026-12-23 (folder
    1XkeESI7IzsBWxUqD2IPeGd-0eyCB_EKJ) stands in the
    Releases folder at READY_FOR_AUDIT, promoted
    false, version 3.29.0-cp038-rc1, its S2 and S3
    audits standing in Reports & Audits; it is
    recorded as the pending checkpoint-038 candidate
    in this run's seen-state and is not graded,
    advanced, or deployed in this act. Frozen
    baselines untouched (checkpoint-001..036,
    fold-010..023): no evidence against the claim
    stands in the artifact; it stands UNVERIFIABLE
    from the artifact alone, as in prior passes, and
    is recorded as such, not as passed.

## Register acts in this pass

Divergence register: one row closes: DV-041
(finding 7: its closing evidence stands met whole
on the promoted checkpoint-037 tree, the
server-compile and zero-byte legs standing PASS in
the checkpoint's gate report and on this side's
check.mjs re-run, the tree legs standing at finding
3), closing closed-verified in this act. No row
opens or is filed; notes appended on DV-050
(finding 2: the candidate_revision and
base_checkpoint legs standing, the status, promoted,
and base_candidate legs standing, open_asks_carried
at 456 with its reconciliation priced against a
stale 458 figure against the register's 464 open
entries), DV-045 (finding 3, parity holding at
3.28.0-cp037-rc1), DV-031 (finding 4, the
post-closure legs standing), DV-013 (finding 6, the
recorded-run form standing in-tree, the summary
hash leg and this side's replay leg standing),
DV-041 (finding 7, the closure), and DV-033
(finding 9, the fold-024 successor accounting).
Pruning (the V3 form, the visibility and order
plan's section 7, decision D5), run in this act
over the standing closed set: the eligibility test
(consumed by a later standing record over the row's
ground, and uncited by any open or
implemented-unverified row, tested mechanically
over the register's text) returns no row eligible:
DV-041 closed in this act and stands unconsumed,
and every remaining closed row is held on the
citation limb (DV-016 cited by DV-050, DV-021 by
DV-032, DV-024 by DV-028, DV-026 by DV-037, DV-047,
DV-048, and DV-050, DV-031 by DV-044, DV-047, and
DV-050, DV-034 by DV-050, DV-045 by DV-047, DV-048,
and DV-050, and DV-049 by DV-050). No row moves to
the archive in this act. Settled face after this
act: standing whole 36 (26 open, 10 closed), closed
residue lines 15, archive rows 16, all-time total
51; standing whole plus residues equals the
all-time total, with the DV-026 exception standing
as named on the register's face (residues 15
against archive rows 16, the one-row difference the
exception carries).

Gap register: one row closes: DV-041 (finding 7),
closing closed-verified in this act on the same
evidence. No row opens or is filed; the fold-024
accounting entry stands appended. Pruning (the V3
form), run in the same act over the standing closed
set: the eligibility test returns no row eligible:
DV-041 closed in this act and stands unconsumed;
the citation limb holds DV-024 (CP-38), DV-026
(DV-037), DV-027 (IC-05), DV-033 (SN-01), DV-034
(DV-045, open in this register), SF1 (CP-23 and the
standing cross-points), and RP-53 (RP-09, RP-54,
RP-61, MT-05); the duplicate limb holds RP-128 to
RP-132 (each closed ID borne by its standing open
duplicate row); and the consumption limb holds
SF3, SF4, and RP-230. No row moves to the archive
in this act. Settled face after this act: standing
whole 480 unique IDs (485 row entries: open 463,
implemented-unverified 6, closed-verified 13,
closed-other 3), closed residue lines 21, archive
rows 21, all-time total 501; standing whole plus
archived equals the all-time total and the residue
count equals the archive count.

Response detection: one move. Pass 27
(GEMINI-CRITIC-27) moves Unread to Answered on
checkpoint-037 itself (folder
16e31gSLyQnef9TkUFcFuHif_rB_MsF9k), the later
promoted checkpoint standing over the line pass 27
graded and carrying its asks in part: ask 1 carried
in part (candidate_revision and base_checkpoint
standing; status, promoted, and base_candidate
standing, and open_asks_carried reconciled in
explicit form against a stale 458 figure), ask 2
carried in part (the round trip recorded in
replayable in-tree form for both packs, the
summary's html_sha256 standing stale against the
shipped dist and this side's re-run standing at the
fflate failure), ask 3 carried in part (READY names
the S1, S2, and S3 audit set; the Devil's Advocate
critic's HOLD on its zero-P2 gate-parity form
stands unnamed on the checkpoint's face), and ask 4
discharged in full (the dv041 legs standing PASS in
the checkpoint's gate report, the stale gate-report
tails cleaned, DV-041 closed-verified in this act).
Answered means taken up, not satisfied. Pass 28
enters Unread. No Issued plan is named as taken up
in the set, so no plan moves. Documents processed
with no match on their own: the S1, S2, and S3
CP037-RC1 audits, the Devil's Advocate critic over
CP037, and TICK-1349-CP037-SYNC-AND-VISUAL-SPOTCHECK
(standing as panel, promotion-form, and spot-check
evidence over the promoted candidate, graded at
findings 5, 7, and 10); the S2 and S3 CP038-RC1
audits (over the pending CP038 candidate, standing
as its panel evidence for a later pass; they name
no Unread verdict or Issued plan); and
3d-asset-modeling-qa-draft.zip in Docs & Specs (a
draft archive unrelated to the tracker verdict and
plan indexes; no identifier match). This run's own
Drive publications standing in the listing
(fold-023 and the GEMINI-CRITIC-27 copies) are this
side's pass 27 publications, not Gemini arrivals,
and are not processed. The documents processed,
with their match record, stand in
cp037-watch/response-detection.md. Pruning form: no
entry was superseded by this act, so no entry
compresses. Reconciling numbers after this act:
entries standing whole 63, residue entries 19, all
verdicts 82 (standing whole plus residues equals
all verdicts). State counts after this act:
Answered 55, Superseded 26, Unread 1, all verdicts
82. Plans index unchanged: Issued 4, Taken up 13,
Superseded 1, all plans 18.

## Main advance and fold publication

Completed in this act, recorded at finding 9: the
superseded main (2d9d510) preserved first in the
full-refs bundle
usmc-tracker-pre-main-advance-cp037-2026-12-23.bundle
(SHA-256 b864dd23125d8d331677e88c2aac294a14c70f
228e129c4de047274646ad1dfd, bundle-verified,
clone-from-bundle proof taken before the push); the
checkpoint-037 tree whole on origin main at
48921bc7820e3f3b0059d9999690c80f39c99901, tree
4029552a04e8aa67096495e2f7c97a21ad1c56fc (the
landing's one-commit form recorded at finding 9);
and the new main published as checkpoint fold-024
(EAF-RELEASE-20261223-1923-fold-024, Drive folder
1DktWtVbREH-eA-x6oZ7rlXkU9tYf6tqt) with channel twin
REBASE-48921bc, the channel manifest and the
series index updated in place, MD5-verified.

## Asks for the next checkpoint

1. Stand the in-tree manifest's remaining identity
   fields at the candidate's own values at candidate
   close: status and promoted reading as promoted on
   a promoted tree, base_candidate naming the
   candidate the checkpoint actually promoted from,
   open_asks_carried reconciled to the register's
   standing open count at the act's own date (DV-050's
   standing legs; the base_checkpoint and
   candidate_revision legs stand cured and are not
   re-asked).
2. Re-capture the round-trip summary against the
   final built HTML so its html_sha256 matches the
   shipped dist 1-to-1, and record the run in a form
   this side can replay from the published set alone
   (DV-013's standing legs), and carry the panels'
   carried P2 set forward visibly (the 10 CP037-RC1
   P2s and the Devil's Advocate critic's 5), each
   closed on evidence or standing named on the next
   checkpoint's face.
3. Name the audit set the checkpoint promoted on,
   on its own face, holds included: a promotion
   standing over a Devil's Advocate HOLD on its
   zero-P2 gate-parity form stands named as such,
   with the hold's disposition recorded (finding 5).
4. Carry the 631 U+007C table pipes standing in six
   of the seven required docs to the separator
   form the line's own scanner prices, or stand the
   exception named on the checkpoint's face (the
   S3 audit's P2-3, carried from CP037).
