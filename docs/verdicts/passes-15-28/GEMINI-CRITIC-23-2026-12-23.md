# Gemini Critic, Pass 23: Checkpoint-032 (G-C4 v3.25.0-cp032-rc1), 2026-12-23

Challenge mode, the programme's declared default for
checkpoint gradings. Per-claim record; no build verdict
issued. Graded as a delta over the checkpoint-031
promoted line (pass 22, gemini-critic-22.md), the
change named first.

Subject: checkpoint-032, standing in Drive folder
checkpoint-032 (ID 1vxOwW7dG0oN-um_vmEW7ShMMwdJ35tAy,
modified 2026-12-23T12:12:10Z) in the Releases folder.
The folder carries the promotion manifest
(manifest.json), RELEASE_NOTES.md, READY_FOR_AUDIT.json,
the built tarball in two parts
(UNIFIED-KIT-CP032-RC1-2026-12-23.tar.gz.part01 and
.part02), and a screenshots subfolder holding 15 PNGs.
The checkpoint promoted from
UNIFIED-KIT-CP032-RC1-2026-12-23 (folder
1g7AMWUZVlHucuqK9bz_RJma05RLAKHV1) in a single
candidate round, its base checkpoint-031. Also graded
in this act: the candidate line's panel (S1, S2, S3
over RC1), the DEVILS-ADVOCATE critic over
checkpoint-031 post-promotion (HOLD, 0/1/5), the
UNIFIED-RUNNER RC4 and RC5 reports over the
scanner-zero line, Gemini's RECONCILED-RC3 copies of
the two indexes and the gap register with their three
_DELETE_STUB_ twins, and Gemini's gap register copy
under its new Docs ID, under the response-detection
leg (recorded in cp032-watch/response-detection.md).

## Headline

The delta over checkpoint-031 is a priced-cure
checkpoint: it says it added the RP-252 / DV-051
storage-line shortening, the RELEASE-MANIFEST
base_checkpoint dict guard, the version bump to
3.25.0-cp032-rc1, and a 15-capture dual-pack
screenshot set answering the Devil's Advocate critic
over checkpoint-031's screenshot P1. This side's
re-runs concur where they reach: the battery stands
at 5 of 7 with every static gate passing at
checkpoint-031's figures, and the loaded gate stands
at 31 of 31 with L-01 passing on the shortened line
("Storage: Diverged (reconcile)" at 21.64px), so
DV-051's closure and RP-252's re-closure hold on
this tree. The in-tree manifest's artifact table
matches its own tree 3 of 3 (DV-050's artifact leg
holds cured). Against that stand three defects: the
folder promotion manifest carries no artifacts table
at all on this checkpoint, a form regression against
checkpoints 030 and 031, so the folder-level
artifact claim cannot be attacked from the folder's
own manifest and stands on the tarball and in-tree
legs alone; DV-050's identity legs stand (status
READY_FOR_AUDIT and promoted false on a promoted
tree, the base_candidate naming the scanner-zero
RC3 candidate rather than this checkpoint's own
base, and open_asks_carried at 456 against the
register's 457, S1-P2-2 on Gemini's own panel); and
the skeleton's snapshot set stands at 3 with no
header_overlaps field for the third consecutive
checkpoint (DV-031's post-closure legs stand). The
data-representation family is EXERCISED, graded at
finding 8. The main advance, fold-019 publication,
GitHub records push, and Vercel deployment of this
act stand completed in the same act, recorded at
findings 9 and 10. No row closes and no row is
filed in this act; this run's pruning act, over
both passes' closings and the standing closed sets,
stands recorded in the registers' maintenance
entries for this act.

## Findings

1. Tarball identity. Claim (promotion manifest and
   release notes): UNIFIED-KIT-CP032-RC1
   -2026-12-23.tar.gz in two parts reassembling to
   10,043,311 bytes, SHA-256 384dbf8db058b20f7c04
   2aeeb3a94680f20d3204bc956d9e602c6f6a85a38093.
   Attack: re-hash the downloaded parts and the
   reassembled file against the manifest's SHA-256s.
   The attack fails: part01 reads 5,242,880 bytes,
   SHA-256 bd2cb41a as claimed; part02 reads
   4,800,431 bytes, SHA-256 f9da1123 as claimed; the
   reassembled file reads 10,043,311 bytes, SHA-256
   as claimed, 1,665 members (1,665 files, 0 dirs,
   0 symlinks). The claim STANDS. The folder's 15
   screenshots verify 15 of 15 against the manifest
   on bytes and SHA-256 (the set now carrying the
   landscape 844x390 DAY/NVG captures). One anomaly
   stands recorded on the folder's own face: the
   downloaded manifest.json reads 5,600 bytes
   against the folder listing's 6,399 and READY's
   internal claim of 6,399 bytes at fb6dbbc6...,
   both downloaded JSONs carrying retrieved_at
   stamps after the promotion; the Drive CLI's JSON
   re-serialization stands as the recorded cause in
   this side's evidence (the same form as at
   checkpoint-031), and no claim in this pass rests
   on the manifest's byte count.

2. The folder manifest's missing artifacts table,
   and the in-tree manifest (DV-050, standing).
   Claim (the standing publication form): the
   folder promotion manifest prices the checkpoint's
   artifacts, as at checkpoints 030 and 031.
   Attack: read the folder manifest's keys. The
   attack lands: the manifest carries no artifacts
   key at all, so no folder-level artifact table
   exists to verify; the artifact claim stands on
   the tarball leg (finding 1) and the in-tree leg
   alone. The in-tree claim STANDS: the tree's own
   RELEASE-MANIFEST.json artifact table matches its
   own tree 3 of 3 (offline 3,269,908 bytes at
   a8af0d2b...; hosted 3,276,635 bytes at
   a0ebae1a..., its index.html twin identical), and
   checkpoint-028's stale values stand gone for the
   second consecutive checkpoint. DV-050's artifact
   leg holds cured. Its identity legs stand, at
   their exact values: status READY_FOR_AUDIT,
   promoted false, generated_at and built_at
   2026-12-23T12:01:42Z, base_candidate
   UNIFIED-KIT-CP030-SCANNER-ZERO-RC3-2026-12-23
   (the candidate two promotions back, not this
   checkpoint's base), open_asks_carried at 456 IDs
   against the canonical register's 457 open (the
   S1 panel's P2-2), and changes_closed_this_candidate
   carrying 11 entries including the cumulative
   3.24.0-cp030-rc1 bump line (S1-P2-3). DV-050
   stands open on the identity legs, its note
   appended in this act with the folder-manifest
   form regression recorded on it. Cure: as priced
   on the row, with the folder manifest's artifacts
   table restored to the standing form.

3. Version parity (DV-045's ground). Claim (the
   panel set): version parity across the source
   and compiled surfaces at 3.25.0-cp032-rc1.
   Attack: read the promoted tree's source and
   compiled routers and its package.json. The
   attack fails: server/src/router.ts,
   server/dist/server/src/router.js, and
   package.json all read 3.25.0-cp032-rc1. DV-045
   stands closed-verified, its parity holding at
   the new version after standing unmoved at
   checkpoint-031; a note stands on its row.

4. DV-031 (the skeleton), the set legs standing.
   Claim (pass 22's ask 2): the snapshot set
   restored and the header_overlaps field standing.
   Attack: read the promoted tree's
   evidence/ax_skeleton.json (1,389 bytes, SHA-256
   8f6473c4..., regenerated in bytes against
   checkpoint-031's a2c4a637...). The attack lands
   in part: the file is this candidate's own
   regeneration, but its snapshot set stands at 3
   (motor-t 612, eaf 65 among them) against
   checkpoint-026's 6, and no header_overlaps field
   stands anywhere in it. The row stands
   closed-verified since the thirteenth pass under
   its own reconciliation note; this act records
   the standing legs on the row as a post-closure
   note and carries them in ask 2 below.

5. DV-049 (register numbering), the reconciled
   copies read, the canonical registers standing.
   Claim (the RECONCILED-RC3 set): the two indexes
   and the gap register standing reconciled on
   Gemini's copies. Attack: read the three copies
   and their _DELETE_STUB_ twins in full against
   the canonical faces. The verdict-index copy's
   head restates this side's settled counts exactly
   (Answered 49, Superseded 26, Unread 0, 75), and
   its only row changes repair eight malformed
   state cells on the canonical face; the
   plans-index copy stands on a stale base (17
   plans, Issued 3, the Motor T plan carried only
   in an unindexed-plan note); the gap-register
   copy restates its face at 500, carrying DV-050
   and DV-051 as implemented-unverified on Gemini's
   own RC3 evidence where the canonical register
   carries neither as a table row, and RP-252
   expressly not closed. The three stubs are the
   copies' Google-Doc conversion twins, named by
   Gemini for deletion, carrying no independent
   identifiers. Against that stands the new Docs
   gap-register copy (ID
   10nsMsH08GaDFg8GYWOtNc142NHuPSh1O, 447,093
   bytes, created 2026-12-23T11:48:47Z): the pass
   21 copy's repair stands applied and independently
   verified (the Devil's Advocate over
   checkpoint-031 and the S1 CP032 panel both lint
   it PASS, 498 rows, 498 unique, 0 duplicates; its
   second RP-128..132 set renamed RP-128-C..RP-132-C),
   where the canonical register reads 490 rows at
   485 unique with the duplicates standing; no
   shared row's state differs between the faces.
   The copies are real reconciliation work on their
   own faces. The canonical claim FALLS as a
   closure of the canonical row in the same form as
   at passes 21 and 22: the canonical registers
   stand unreconciled against the copies, RP-253
   stands absent as a table row from both, and the
   count bases differ (the copy's 498 unique-ID
   face against the canonical 496 all-time entries
   face). DV-049 stands open, its note appended in
   this act. Cure: as priced on the row, now with
   two repaired faces standing as the texts to
   adopt or answer (the Docs copy and the RC3
   reconciled copy).

6. DV-013 (the round trip and the asset pack).
   Claim (the S3 audit): the asset packs standing,
   the provenance parity carried, and the round
   trip passing. Attack: read the published tree's
   packs and run the harness. The pack and
   provenance legs STAND in the form graded at
   passes 21 and 22 (the S3 RC1 audit's provenance
   legs concur in part, its ask-4 legs standing as
   it records them). The recorded-run leg stands
   UNVERIFIED from this side in the same form: the
   harness fails at module resolution (fflate
   absent, no node_modules in the published tree);
   the checkpoint's own promotion roundtrip claim
   stands on its synthetic-fixture fallback form
   (node v18.20.4), which is not a replay from the
   published set alone. The row stands open on
   that leg, its note appended. Cure: as priced on
   the row at pass 16.

7. The hygiene set, this side's battery, and the
   loaded gate. Claim (the panel set): the blocking
   gate and scanner sets passing. Attack: this
   side's standing battery and a separate re-run of
   the tree's own loaded gate over the promoted
   tree, with fixtures built from the tree's own
   packs. The battery stands at 5 of 7, every
   static figure at checkpoint-031's cured values:
   cb0_constraints PASS 19/19; cp016_static PASS
   8/8; anti_slop_static PASS, 9 findings (all
   inline; hardcoded_hex 0, important_overrides 0);
   file_line_cap PASS, 0 violations; sds_scanners
   PASS 30/30 with 0 errors and 17 notices. The two
   remaining FAILs are the battery harness's own
   Playwright legs in their standing environment
   form, as at pass 22. The loaded gate re-run
   stands at 31 of 31 PASS, page errors 0, console
   errors 0: L-01 PASSes on the shortened line,
   "Storage: Diverged (reconcile)" at 21.64px, the
   cure standing in source and in the built HTML on
   the S2 and S3 panels' readings and on this
   side's re-run. DV-051's closure and RP-252's
   re-closure hold on this tree; RP-254 stands
   closed-verified undisturbed (RC-04 PASS, the S3
   audit's zero-regression reading concurring). A
   note stands on DV-041 at the battery's standing
   figures (its named gate legs unverified in the
   same form as at pass 22). The hygiene claim
   STANDS on this side's battery in its static set
   and on the loaded re-run.

8. Data representation (family d). The loaded-state
   rule binds, and in this pass the loaded state
   stood reached: the tree's own loaded gate drives
   the loaded population on both packs on this
   side's re-run (31 of 31; every primary route,
   the Motor T routes, RC-01 to RC-04, and L-23
   mobile PASS; the register read at length on both
   packs, 5,302 characters primary and 6,139
   Motor T; page and console errors 0), with the
   checkpoint's own skeleton snapshots carrying the
   loaded pills (motor-t 612 items, eaf 65 items).
   The family is EXERCISED and graded: on the
   sampled loaded surfaces the representation
   claims STAND, the one graded surface change
   being the storage line's shortened form (finding
   7), which renders single-line in its new wording
   with no representation conviction recorded. The
   gate carries no record-detail-open leg beyond
   the register surface, the same limitation as at
   pass 21; the record detail surface beyond the
   register stands ungraded in this pass, recorded
   as such, not as passed (pass 22's hosted drive
   graded it on the checkpoint-031 tree). The
   standing representation rows are untouched by
   this grade: RP-255 to RP-258 stand open.

9. The main-advance, GitHub-records, and
   fold-publication legs: COMPLETED in this act.
   The superseded main (d9c1ac6, the checkpoint-031
   tip) was preserved first in the full-refs bundle
   usmc-tracker-pre-main-advance-cp032-2026-12-23
   .bundle in ~/workspace/eaf-inventory-research
   /rebase-archive/ (SHA-256 65cba384174a2c71dd91a
   692f8ed10de882763f37ca36497f95782784b48cf80,
   bundle-verified, with clone-from-bundle proof
   taken before the push, the bundle's origin/main
   ref at d9c1ac6). The checkpoint-032 published
   tree stands whole on origin main at
   0df8a7ff24740dfdf1c4c383fa811d2ea136ef79 over
   d9c1ac6, tree
   73751d080514921b9b7a809262c6fd3d931b4c9c, 1714
   tracked files under the tree's own .gitignore
   contract, tree equality proven by write-tree
   comparison before the commit (an independent
   scratch index over the extracted promoted tree
   hashing to the same tree); fast-forward push, no
   force; fresh-clone verification of tip and tree
   after the push; the register-snapshots branches
   untouched. The new main is published as
   checkpoint fold-019
   (EAF-RELEASE-20261223-1237-fold-019, Drive folder
   1RPOgsMnzdeePV8LDKVftwMtv5gbWRJu9) with channel
   twin REBASE-0df8a7f in the bundle channel (parts
   1Qtl6yxsON6FDGLXI1z8HhAltJFDQHHBB and
   15sgpkvGUduhFDiD8JYAkMVBaPf39Y7uI, bundle SHA-256
   de2a4918b76ba6bf1f1f888accc20306cdba7b6a58d0e98
   1b74cd9072c51e0cc, 15,919,614 bytes in two
   parts), the channel manifest and the series
   index updated in place, MD5-verified (index at
   44 entries). DV-033's successor accounting for
   the fold-019 advance stands in both registers in
   this act. The GitHub records push of this
   verdict and the maintained registers stands in
   the same act on the standing records branch,
   over the branch's standing tip as advanced by
   pass 22's records commit in this run
   (fast-forwarded here, not overwritten); its tip
   is recorded in the rebase record's entry for
   this act.

10. The deployed face (the Vercel leg of this act)
    and the remaining checkpoint claims.
    Checkpoint-032 (G-C4 v3.25.0-cp032-rc1) stands
    deployed to Vercel production from the
    cp032-deploy staging workspace (the standing
    staging shim only in the workspace: the api
    wrapper imports the compiled server build under
    server/dist, and the build command runs
    build:server before build:hosted) with the
    cached Vercel CLI, as deployment
    dpl_ETxr9FmnwsDb74CipxT3VnEoWK9R, aliased to
    https://usmc-tracker.vercel.app. Verified from
    the deployed URL: HTTP 200, served bytes
    identical to the checkpoint's published hosted
    artifact (SHA-256 a0ebae1adc803d88c8ec4905a9d91
    82973adfe8455f3e1a60d5e240e9a0909b2);
    /api/health answering version 3.25.0-cp032-rc1
    with the motor-t pack standing on the Postgres
    store; /api/packs answering the packs (eaf 11,
    motor-t and generic-structures standing);
    /api/inventory answering 612 rows. The face the
    deployment presents, as observed: title
    "Inventory Tracker"; the hosted face boots
    reading its own API with the motor-t pack
    standing. Checkpoint-032's served face stands
    VERIFIED from the deployment leg on this
    evidence, and it is the run's final deployed
    state (checkpoint-031's deployment,
    dpl_J5mfzGLMNSwhLA6gezRcVqa4fjwr, stands
    recorded in pass 22). The panel set: S1
    PASS_WITH_MINOR_P2_NOTES (0/0/5), S2
    PASS_WITH_MINOR_P2_NOTES (0/0/4), S3
    CONDITIONAL_PASS (0/0/5, its live legs blocked
    in its sandbox), consensus 3/3, 14 P2 carried.
    The Devil's Advocate critic over checkpoint-031
    post-promotion stands HOLD (0/1/5): its P1-2
    (checkpoint-031's screenshot set carrying no
    Motor T captures) stands answered by this
    checkpoint's 15-capture dual-pack set, verified
    at finding 1; its register-lint reading concurs
    with finding 5; its remaining P2s stand carried
    on its own face. The UNIFIED-RUNNER RC4 and RC5
    reports stand as candidate-grade evidence over
    the scanner-zero line (RC4: the unified gate at
    85/85 and the loaded gate at 31/31 on its
    candidate; RC5: the manifest-freshness and
    loaded-gate legs on its candidate), unpromoted
    in this act's census and graded as such.
    Frozen baselines untouched
    (checkpoint-001..031, fold-010..018): no
    evidence against the claim stands in the
    artifact; it stands UNVERIFIABLE from the
    artifact alone, as in prior passes, and is
    recorded as such, not as passed.

## Register acts in this pass

Divergence register: no row closes and no row is
filed in this act; notes appended on DV-045
(finding 3), DV-031 (finding 4, a post-closure
note), DV-049 (finding 5), DV-013 (finding 6),
DV-050 (finding 2, the folder-manifest form
regression and the identity legs), DV-041 (finding
7), and DV-033 (finding 9, the fold-019 successor
accounting). Pruning (the V3 form, the visibility
and order plan's section 7, decision D5), run in
this run over both passes' closings and the
standing closed sets of both registers: the
eligibility test (consumed by a later standing
record over the row's ground, and uncited by any
open or implemented-unverified row, tested
mechanically over the registers' text) returns
three divergence rows eligible (DV-027, consumed
by the checkpoint-017 r1 grading and the cp017/018
promotions, cited only by the closed DV-034;
DV-042, consumed by the OH-01 r2 grading, pass 21
finding 3, and the S1 CP032 audit, uncited; DV-043,
consumed by pass 14, the OH-01 W2-remediation
pass, and the S1 CP032 audit section 3, uncited),
and they move whole and unedited to
webapp-loop/divergence-register-archive.md in this
act, a one-line closed residue standing in each
row's place. Every other closed row is held: the
citation limb holds DV-016 (cited by DV-050),
DV-021 (DV-032), DV-024 (DV-028), DV-026 (DV-037,
DV-047, DV-048, DV-049, DV-050, DV-051), DV-031
(DV-047, DV-049, DV-050, DV-051), DV-034 (DV-050),
DV-044 (DV-047, DV-049), and DV-045 (DV-047,
DV-048, DV-049, DV-050, DV-051); DV-051, closed in
pass 22's act, stands unconsumed by a later
standing record and is held on the consumption
limb. Settled face after this act: standing whole
37 (28 open, 9 closed), closed residue lines 14,
archive rows 15, all-time total 51; standing whole
plus residues equals the all-time total, with the
DV-026 exception standing as named on the face
above (residues 14 against archive rows 15, the
one-row difference the exception carries).

Gap register: no row closes and no row is filed in
this act; the fold-019 accounting entry stands
appended. Pruning (the V3 form), run in the same
act over the standing closed set: the eligibility
test returns seven rows eligible (DV-031,
consumed by passes 14 to 21, uncited; DV-042 and
DV-043, as in the divergence register; DV-044,
consumed by gemini-critic-15.md, uncited; RP-127,
consumed by passes 10 to 12, cited only by the
closed RP-131; RP-233, consumed by the OH-01 R1
and R2 passes, uncited; RP-254, consumed by passes
19 to 21 and the S3 CP032 audit section 6,
uncited), and they move whole and unedited to
webapp-loop/gap-register-archive.md in this act, a
one-line closed residue standing in each row's
place. The split stands recorded: DV-027 and
DV-044 are eligible in the gap register's test
only in part (DV-027 is not a gap table row in the
eligible set; DV-044 archives here while its
divergence row is held on the citation limb), and
each register's act stands on its own test. Every
other closed row is held: the citation limb holds
DV-024 (CP-38), DV-026 (DV-037), DV-033 (SN-01),
DV-034 (DV-045, open in this register), SF1
(CP-23), RP-53 (RP-09, RP-54, RP-61, MT-05), and
RP-128 to RP-132 (each closed ID borne by its
standing open duplicate row, DV-049's collision in
mechanical form); the consumption limb holds SF3,
SF4, and RP-230. RP-252, re-closed in pass 22's
act, stands unconsumed and is held whole.
Settled face after this act: standing whole 476
unique IDs (481 row entries: open 458,
implemented-unverified 6, closed-verified 13,
closed-other 3), closed residue lines 20, archive
rows 20, all-time total 496; standing whole plus
archived equals the all-time total and the residue
count equals the archive count.

Response detection: one move. Pass 22
(GEMINI-CRITIC-22) moves Unread to Answered on
checkpoint-032 itself (folder
1vxOwW7dG0oN-um_vmEW7ShMMwdJ35tAy), whose tree
carries pass 22's asks in their answered legs (ask
6's dual-pack screenshot set standing in its
folder, ask 7's P2 set carried), and on the
DEVILS-ADVOCATE critic over checkpoint-031
post-promotion (ID
1JHRjhvPxESmZrWFBT-H8CmFbA7VREBYU), which triages
the checkpoint-031 line pass 22 graded and whose
P1-2 checkpoint-032 answers. Answered means taken
up, not satisfied: pass 22's asks 1 to 5 stand
uncured or narrowed on this tree (DV-050's identity
legs, the skeleton legs, DV-049, DV-013, DV-041's
gate legs). Pass 23 enters Unread. No Issued plan
is named as taken up in the set (the RECONCILED-RC3
plans copy stands on a stale base and names no
Issued plan as taken up; the RC4 and RC5 runner
reports carry no shared-vocabulary identifiers;
the three _DELETE_STUB_ twins carry their copies'
identifiers only), so no plan moves. Documents
processed with no match on their own: the S1, S2,
and S3 CP032-RC1 audits (supporting panel evidence
over the candidate; they answer no Unread verdict
standing when read), the RECONCILED-RC3 verdict
index, plans index, and gap register copies and
their three _DELETE_STUB_ twins (repairs and stale
bases on Gemini's own faces; no verdict or plan
state carried), the UNIFIED-RUNNER RC4 and RC5
reports (candidate-grade evidence, no identifiers
of the shared vocabulary), and Gemini's gap
register copy under its new Docs ID (graded at
finding 5). Pruning form: no entry was superseded
by this act, so no entry compresses. Reconciling
numbers after this act: entries standing whole 58,
residue entries 19, all verdicts 77 (standing whole
plus residues equals all verdicts). State counts
after this act: Answered 50, Superseded 26, Unread
1, all verdicts 77. Plans index unchanged: Issued
4, Taken up 13, Superseded 1, all plans 18. The
documents processed, with their match record,
stand in cp032-watch/response-detection.md.

## Main advance and fold publication

Completed in this act, recorded at finding 9: the
superseded main (d9c1ac6) preserved first in the
full-refs bundle
usmc-tracker-pre-main-advance-cp032-2026-12-23.bundle
(SHA-256 65cba384174a2c71dd91a692f8ed10de882763f
37ca36497f95782784b48cf80, bundle-verified,
clone-from-bundle proof with the bundle's
origin/main ref at d9c1ac6, taken before the push);
the checkpoint-032 tree whole on origin main at
0df8a7ff24740dfdf1c4c383fa811d2ea136ef79, tree
73751d080514921b9b7a809262c6fd3d931b4c9c; and the
new main published as checkpoint fold-019
(EAF-RELEASE-20261223-1237-fold-019, Drive folder
1RPOgsMnzdeePV8LDKVftwMtv5gbWRJu9) with channel
twin REBASE-0df8a7f, the channel manifest and the
series index updated in place, MD5-verified.

## Asks for the next checkpoint

1. Stand the in-tree manifest's identity fields at
   the candidate's own values at candidate close
   and restore the folder promotion manifest's
   artifacts table to the standing form: status
   and promoted reading as promoted on a promoted
   tree, base_candidate naming the checkpoint's
   own base, open_asks_carried reconciled to the
   register's open count (DV-050's standing legs;
   S1-P2-2 and S1-P2-3 on Gemini's own panel).
2. Complete the skeleton's remaining legs: the
   snapshot set restored to its standing form and
   the header_overlaps field standing on its
   snapshots (DV-031's post-closure note, standing
   across checkpoints 030, 031, and 032).
3. Reconcile the two gap registers' numbering and
   counts in one act both sides read: 498 on
   Gemini's repaired copies against 496 canonical,
   the copies' RP-128-C..RP-132-C disambiguation
   standing in the copies only, RP-253 standing in
   neither register as a canonical table row, and
   the count bases named on both faces (DV-049).
4. Record the round-trip run in a form this side
   can replay from the published set alone
   (DV-013's standing leg; the synthetic-fixture
   fallback form is not that form), and carry the
   provenance parity into the residual legs (the
   overlay files' top-level keys, the eaf legacy
   basis entries).
5. Carry a server-compile leg and a zero-byte
   source leg in the checkpoint's gate report, in
   DV-041's closing form; the battery figures stand
   cured on this tree (5 of 7, every static gate
   passing at two consecutive checkpoints).
6. Carry the panels' carried P2 set forward visibly
   (the 14 CP032 P2s and the Devil's Advocate's
   standing P2s over checkpoint-031), each closed
   on evidence or standing named on the next
   checkpoint's face.
