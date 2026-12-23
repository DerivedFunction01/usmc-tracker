# Gemini Critic, Pass 20: Checkpoint-029 (G-C4 v3.23.0-cp029-rc2), 2026-12-23

Challenge mode, the programme's declared default for
checkpoint gradings. Per-claim record; no build verdict
issued. Graded as a delta over the checkpoint-028
promoted line (pass 19, gemini-critic-19.md), the
change named first.

Subject: checkpoint-029, standing in Drive folder
checkpoint-029 (ID 126OmyIPRNNEtBI5qYBujTQDwe_UKWOxc,
modified 2026-12-23T10:04:17Z) in the Releases folder.
The folder carries the promotion manifest
(manifest.json, ID 1vGJ-R_EYp5QVUJZ6fhZGEsTjIs7SsZ9B),
RELEASE_NOTES.md (ID 1Kv6VM7gzIM2pgCBj_gbfweTvvWB_W1Ri),
READY_FOR_AUDIT.json (ID 1Lp4BHTzRPgujHal8_yrHXIikVZU18LM5),
the built tarball in two parts
(UNIFIED-KIT-CP029-RC2-2026-12-23.tar.gz.part01 and
.part02), and a screenshots subfolder holding 13 PNGs.
The checkpoint promoted from
UNIFIED-KIT-CP029-RC2-2026-12-23 (folder
13pGqRD0ybBX5NTqfMzgdCGv-leIZm9OA), itself the cure
of UNIFIED-KIT-CP029-RC1-2026-12-23 (folder
1ccrplLt11jmZlusdv2LNKnLWYrBoOJ80). Also graded in
this act: the candidate line's two panels (S1, S2, S3
over RC1 and RC2), the DEVILS-ADVOCATE critic over
checkpoint-028 post-promotion (already processed with
no match by the document-only act of 2026-12-23 03:37
EST standing in the verdict index; graded here only
for its register-lint closure), and Gemini's gap
register copy under its new Drive ID, under the
response-detection leg (recorded in
cp029-watch/docs/response-detection.md).

## Headline

The delta over checkpoint-028 is the CP029 line
promoted whole: two candidate rounds, the RC1 panel's
two P1s (the odd-KPI rule scoped into the desktop
media query, and the generic-structures screenshot set
standing in the fallback state) both closed in RC2,
the RC2 panel standing unanimous S1, S2, S3
PASS_WITH_MINOR_P2_NOTES with 12 P2. The tarball
parts verify byte for byte against the folder
promotion manifest, and the folder manifest's artifact
table verifies on all three entries against the tree.
Against that stand two identity defects: the tree's
in-tree RELEASE-MANIFEST.json artifact table was never
regenerated for this candidate and carries
checkpoint-028's exact byte counts and hashes (DV-050,
filed in this act), and the register reconciliation
pass 19 priced stands performed on Gemini's copy only,
the canonical register standing at 494 against the
copy's 498 (DV-049 stands open). Pass 19's remaining
asks divide: the loaded gate holds at 31 of 31 on this
side's re-run (ask 1 satisfied; the storage line's
standing form now reads "Divergence warning
(reconcile)"), the DV-013 provenance parity stands
cured on the primary eaf and generic-structures
surfaces (ask 4's second leg), and the skeleton's
snapshot set and header_overlaps legs (ask 2), the
round-trip replay leg (ask 4's first leg), and the
battery (ask 5, still 1 of 7) stand uncured. The
data-representation family is EXERCISED, graded at
finding 8. The main advance, fold-016 publication,
GitHub records push, and Vercel deployment of this
act stand completed in the same act, recorded at
findings 9 and 10. One row is filed in this act
(DV-050); no row closes.

## Findings

1. Tarball identity. Claim (promotion manifest and
   release notes): UNIFIED-KIT-CP029-RC2
   -2026-12-23.tar.gz in two parts reassembling to
   10,078,567 bytes, 1,636 members, SHA-256
   632d6ead4b512c2620253da0323844b98eddff257c031
   bd008a19186be0fb4eb. Attack: re-hash the
   downloaded parts and the reassembled file against
   the Drive listing's MD5s and the manifest's
   SHA-256s. The attack fails: part01 reads
   5,242,880 bytes, SHA-256 74dd8b0a as claimed;
   part02 reads 4,835,687 bytes, SHA-256 2098f714
   as claimed; the reassembled file reads 10,078,567
   bytes, SHA-256 as claimed, 1,636 members, all
   regular files, 0 symlinks. The claim STANDS.

2. Folder manifest artifacts, and the in-tree
   manifest defect (DV-050, filed in this act).
   Claim: the promotion manifest's artifact table
   (dist 4,067,733 bytes at 613178a9...,
   dist-hosted 4,074,460 bytes at e4d47e9e..., its
   index.html twin identical). Attack: hash the
   extracted tree's three artifacts. The attack
   fails: all three verify on bytes and SHA-256
   against the folder manifest. That claim STANDS.
   The in-tree claim falls: the tree's own
   RELEASE-MANIFEST.json artifacts block was never
   regenerated for this candidate. It carries
   checkpoint-028's exact values (dist 4,067,106
   bytes at e7009d2e..., dist-hosted 4,073,833 bytes
   at 00c1c569...), matching neither the files in
   its own tarball nor the folder manifest, and its
   scalar fields stand stale in part
   (candidate_revision "wave-e-rc4", base_candidate
   the Wave E RC3 candidate, generated_at and
   built_at in checkpoint-028's era), though
   release_id and version stand updated and its
   status reads READY_FOR_AUDIT, promoted false, as
   in prior passes. The defect is filed as DV-050:
   a tree whose own manifest prices the predecessor's
   artifacts cannot be verified from the tree alone,
   and the battery's manifest-version leg does not
   catch it (it prices version strings, not artifact
   hashes; finding 7). Cure: regenerate the in-tree
   manifest's artifact table and scalar fields from
   the candidate's own build at candidate close, and
   carry a hash leg for the artifact table in the
   candidate gate, in DV-016 and DV-034's cure form.

3. Version parity (DV-045's ground). Claim (the
   panel set): version parity across the source and
   compiled surfaces at 3.23.0-cp029-rc2. Attack:
   read the promoted tree's source and compiled
   routers and its package.json. The attack fails:
   server/src/router.ts, server/dist/server/src
   /router.js, and package.json all read
   3.23.0-cp029-rc2, and this side's cp016
   manifest-version leg PASSes on the tree (finding
   7). DV-045 stands closed-verified, its parity
   holding at the new version; a note stands on its
   row.

4. DV-031 (the skeleton), the identity legs holding,
   the set legs standing. Claim (pass 19's ask 2):
   the skeleton's snapshot set restored and the
   header_overlaps field standing. Attack: read the
   promoted tree's evidence/ax_skeleton.json (1,389
   bytes, SHA-256 5ccc2719...). The attack lands:
   the file's top-level checkpoint field reads
   "UNIFIED-KIT-CP029-RC2-2026-12-23" and its
   generator is the versioned gate script
   capture_wave_e_evidence.mjs (the identity legs
   cured at checkpoint-028 hold), but the snapshot
   set stands at 3 against checkpoint-026's 6 and
   no header_overlaps field stands on any snapshot.
   The row stands closed-verified since the
   thirteenth pass under its own reconciliation
   note; this act records the standing legs on the
   row as a post-closure note and carries them in
   ask 2 below. No closure word is adopted for the
   skeleton as a whole.

5. DV-049 (register numbering), the reconciliation
   performed on Gemini's copy only. Claim (the
   checkpoint manifest and the RC2 panel): a single
   canonical gap register, its strict lint passing
   at 498 of 498 on the register standing at Docs
   ID 1gAC8uPmCXPeF8hMYHYDZdtwhgtFQT02O. Attack:
   read that copy in full (441,164 bytes, MD5
   9e22975e...). The copy stands as this side's
   canonical pass-19 content plus one Gemini
   maintenance entry (tick-20261223-0357-h20)
   performing the reconciliation on its own face:
   the five duplicate census rows reassigned to
   RP-128-C..RP-132-C, four aliases mapped inline,
   two pre-merge snapshot footers marked historical,
   banned separators replaced, and its counts
   restated at 498 items on its face; the S1 RC2
   audit independently verified the stale Reports
   duplicate retired to .gemini/trash, and the
   Devil's Advocate post-promotion critic records
   the lint at 498 rows, 498 unique, passing. The
   reconciliation is real work on the copy's face.
   Against that, the canonical register stands at
   494 items all-time, its standing whole 481, and
   RP-253 stands absent as a table row from the
   canonical register still: the two registers'
   numbering and counts stand unreconciled in one
   act both sides read, the copy's disambiguated
   IDs standing in the copy only. The claim FALLS
   as a closure of the canonical row; DV-049 stands
   open, its note appended in this act. Cure: as
   priced on the row at passes 15 to 19, now with
   the copy's reconciliation standing as the text
   to adopt or answer in that act.

6. DV-013 (the round trip and the asset pack). Claim
   (the S3 audits): the asset packs standing, the
   provenance parity carried past the motor-t pack,
   and the round trip passing. Attack: read the
   published tree's packs and run the harness. The
   pack legs STAND on this side's verification:
   packs/eaf/asset-pack-eaf.zip stands byte-identical
   to checkpoint-025 to 028's verified pack (162
   entries, 2,268,427 bytes, SHA-256 2bbe3156...),
   and packs/motor-t/asset-pack-motor-t.zip stands
   byte-identical to checkpoint-027 and 028's pack
   (170 entries, 278,487 bytes, SHA-256 feb8b923...).
   The provenance leg STANDS CURED on its primary
   surfaces, verified in the tree here: the eaf
   spatial overlay's 10 asset objects carry basis
   "proxy" and dimensional_claim 10 of 10 (against
   0 of 10 at checkpoint-028), and the eaf and
   generic-structures pack manifests and manifests
   carry top-level basis "proxy" with
   dimensional_claim false (absent at
   checkpoint-028). Its boundary stands verified in
   the same reading (the S3 RC2 audit's P2-1 to
   P2-3, concurred in here): the eaf
   embedded-meshes-v2.1 retains 2 legacy basis
   values, its spatial-models-v2.1 retains 12 legacy
   basis entries (11 without dimensional_claim), and
   the motor-t manifest's nested proxy_references
   omit dimensional_claim. The recorded-run leg
   stands UNVERIFIED from this side: the harness
   cannot run in this side's environment (its
   fflate dependency stands absent and no
   node_modules stand in the published tree; the
   run fails at module resolution, the log kept in
   cp029-watch/thisside-loaded/roundtrip.log). The
   row stands open on that leg, its note appended.
   Cure: as priced on the row at pass 16.

7. The hygiene set, and this side's battery. Claim
   (the panel set): the blocking gate and scanner
   sets passing, version parity 9 of 9. Attack: this
   side's standing battery
   (scripts/gates/run_all_gates.py) and a separate
   re-run of the tree's own loaded gate over the
   promoted tree, with fixtures built from the
   tree's own packs (eaf 65 items, motor-t 612).
   The battery stands at 1 of 7: cb0_constraints
   PASS 19/19; cp016_static FAIL 7/8
   (backend_db_security, 1 finding; the manifest
   version leg PASS, finding 3); anti_slop_static
   FAIL, 40 findings (checkpoint-028: 44;
   hardcoded_hex 28 against 32, important_overrides
   1, inline_style_attr 11 against a ceiling of
   10); file_line_cap FAIL, 20 violations
   (checkpoint-028: 20; the largest the
   embedded-meshes-mt.json at 60,458 lines);
   sds_scanners FAIL 23/30 with 33 errors
   (checkpoint-028: 23/30, 33 errors; the same seven
   scanners failing); the two playwright gates
   failing in the battery's own harness form, as at
   passes 15 to 19. The loaded gate re-run stands
   at 31 of 31 PASS, page errors 0, console errors
   0 (finding 8's ground): RP-252 and RP-254, closed
   in pass 18 on this leg, hold with no regression,
   and pass 19's ask 1 stands satisfied, the storage
   line's clarified form recorded at finding 8. The
   RC1 panel's two P1 cures verify on the panel's
   own RC2 evidence (the odd-KPI rule re-scoped to
   max-width:640px; the capture set at 13 of 13
   unique hashes, this side's download concurring).
   The hygiene claim FALLS on this side's battery in
   DV-041's battery leg's standing form; a note
   stands on DV-041 and on RP-234, RP-235, and
   RP-241 at their new figures.

8. Data representation (family d). The loaded-state
   rule binds, and in this pass the loaded state
   stood reached: the tree's own loaded gate passes
   31 of 31 on this side's re-run (finding 7) over
   fixtures built from the tree's own packs, and
   the gate's drive reads the loaded population on
   both packs (all primary routes PASS, page and
   console errors 0), with the checkpoint's own
   skeleton snapshots carrying the loaded pills
   (motor-t 612 items, eaf 65 items) and no empty
   media state. The family is EXERCISED and graded:
   on the sampled loaded surfaces the representation
   claims STAND, and no new representation row is
   filed from them. One loaded-face change stands
   recorded as the answer to pass 19's ask 1, not a
   row: L-01's storage line reads "Storage:
   Divergence warning (reconcile)" on this tree,
   the RC1 clarification, against "Divergence
   warning" at checkpoint-028 and "Healthy" at
   checkpoint-027; the leg PASSes on its priced
   form (the line reconciled with the import
   result), and the wording stands as the line's
   clarified standing form. The standing
   representation rows are untouched by this grade:
   RP-255 to RP-258 (the Motor T rendered-model
   fidelity rows) stand open, their ground being
   the rendered models, which this pass graded only
   as panel claims (finding 10); the record detail
   surface beyond the register stands ungraded in
   this pass, recorded as such, not as passed.

9. The main-advance, GitHub-records, and
   fold-publication legs: COMPLETED in this act.
   The superseded main (130a6c0, the checkpoint-028
   tip) was preserved first in the full-refs bundle
   usmc-tracker-pre-main-advance-cp029-2026-12-23
   .bundle in ~/workspace/eaf-inventory-research
   /rebase-archive/ (SHA-256 9d91b1ae51d461f684d
   5ea29da83b1f1d84c09cdde4182f30250e961c8525058,
   bundle-verified, with clone-from-bundle proof
   taken before the push, the proof clone's main
   ref at 130a6c0). The checkpoint-029 published
   tree stands whole on origin main at
   8d128d67046665b1eee66a21944c3e69a8c0deb2 over
   130a6c0, tree
   6176587a5024e710bc2c80f296184fa8a64d5c94, 1685
   tracked files under the tree's own .gitignore
   contract, tree equality proven by write-tree
   comparison before the commit (an independent
   scratch index over the extracted promoted tree
   hashing to the same tree); fast-forward push, no
   force; fresh-clone verification of tip and tree
   after the push; the register-snapshots branches
   untouched. The new main is published as
   checkpoint fold-016
   (EAF-RELEASE-20261223-1020-fold-016, Drive folder
   1iFdT2uSs6Li5VIWlX0u6dQ296jIuZMvT) with channel
   twin REBASE-8d128d6 in the bundle channel (parts
   1pBJs7-ekF9ju01M4n3lVl98AlOeuhMsv and
   1yV6_O41aS9AiRWo6RtTxDrzDZTQ6doLP, bundle SHA-256
   a69a8fbdc0800b1c198a9fd8d8361ebd139c912f0952
   feba3329b40887a8912e, 13,878,288 bytes in two
   parts), the channel manifest and the series index
   updated in place, MD5-verified (index at 41
   entries). DV-033's successor accounting for the
   fold-016 advance stands in both registers in
   this act. The GitHub records push of this verdict
   and the maintained registers stands in the same
   act on the standing records branch, over the
   branch's standing tip 61948c4 (the document-only
   response-detection act's commit, fast-forwarded
   here, not overwritten); its tip is recorded in
   the rebase record's entry for this act.

10. The deployed face (the Vercel leg of this act)
    and the remaining checkpoint claims.
    Checkpoint-029 (G-C4 v3.23.0-cp029-rc2) stands
    deployed to Vercel production from the
    cp029-deploy staging workspace (the standing
    staging shim only in the workspace: the api
    wrapper imports the compiled server build under
    server/dist, and the build command runs
    build:server before build:hosted) with the
    cached Vercel CLI, as deployment
    dpl_DcoKeYUoLV37wYAcP1r7imwf8EyE, aliased to
    https://usmc-tracker.vercel.app. Verified from
    the deployed URL: HTTP 200, served bytes
    identical to the checkpoint's published hosted
    artifact (SHA-256 e4d47e9e0d49a88c6656091f1b
    58069b34c708c6ce4fc3296482a4f391e65c20);
    /api/health answering version 3.23.0-cp029-rc2
    with the motor-t pack standing on the Postgres
    store; /api/packs answering the packs (eaf 11,
    motor-t and generic-structures standing);
    /api/inventory answering 612 rows. The face the
    deployment presents, as observed: title
    "Inventory Tracker"; the hosted face boots
    reading its own API with the motor-t pack
    standing. Checkpoint-029's served face stands
    VERIFIED from the deployment leg on this
    evidence. The panel set: RC1 S1
    PASS_WITH_MINOR_P2_NOTES (0/0/4), S2
    CONDITIONAL_PASS (0/2/4), S3
    PASS_WITH_MINOR_P2_NOTES (0/0/5); RC2 S1
    PASS_WITH_MINOR_P2_NOTES (0/0/3), S2
    PASS_WITH_MINOR_P2_NOTES (0/0/4), S3
    PASS_WITH_MINOR_P2_NOTES (0/0/5); the
    post-promotion Devil's Advocate over
    checkpoint-028 PASS_WITH_P2_NOTES (0/0/5), its
    predecessor P1 (the register lint) closed at
    498 of 498 on Gemini's copy (finding 5). The
    carried P2 set (the Pareto label defects in
    their new form, the 223 MISSING-BASIS-META
    warnings, the HMMWV negative-volume sub-groups,
    the plates blank columns and ECV callout
    numbering named at RC2) stands carried on the
    checkpoint's own face; the "Spatia" and "Night
    Shift" clips and the screenshot-uniqueness
    defects stand closed on panel evidence. Frozen
    baselines untouched (checkpoint-001..028,
    fold-010..015): no evidence against the claim
    stands in the artifact; it stands UNVERIFIABLE
    from the artifact alone, as in prior passes, and
    is recorded as such, not as passed.

## Register acts in this pass

Divergence register: one row filed (DV-050, finding
2); notes appended on DV-045 (finding 3), DV-031
(finding 4, a post-closure note on a row standing
closed-verified since the thirteenth pass), DV-049
(finding 5), DV-013 (finding 6), DV-041 (finding 7),
and DV-033 (finding 9, the fold-016 successor
accounting). No row closes in this act. Settled face
after this act: standing whole 39 (28 open, 11
closed), closed residue lines 11, archive rows 12,
all-time total 50. Pruning (the V3 form): the
eligibility test ran over the standing closed set;
no row closed in this act, and every closed row is
cited by an open or implemented-unverified row or
stands unconsumed by a later standing record over its
ground, so no row is eligible and no row moves to
the archive; the holding limb for each held row is
the citation limb unless the row's own note names
the consumption limb.

Gap register: one row filed (DV-050's section 3
mirror); no row closes in this act; notes appended
on RP-234, RP-235, and RP-241 (the battery legs at
their new figures) and the fold-016 accounting
entry. RP-252 and RP-254 stand closed-verified, held
on this tree's loaded gate (finding 7). Settled face
after this act: standing whole 482 unique IDs (487
row entries: open 458, implemented-unverified 6,
closed-verified 20, closed-other 3), closed residue
lines 13, archive rows 13, all-time total 495.
Pruning (the V3 form): the closed set was tested;
every closed row stands cited in the text of open
rows or standing maintenance entries, so the
citation limb holds the set and no row moves to the
archive.

Response detection: one move. Pass 19
(GEMINI-CRITIC-19) moves Unread to Answered on
Gemini's gap register copy under its new ID (Drive
ID 1gAC8uPmCXPeF8hMYHYDZdtwhgtFQT02O), whose
tick-20261223-0357-h20 reconciliation entry performs
the register reconciliation pass 19's ask 3 priced,
and on checkpoint-029 itself (folder
126OmyIPRNNEtBI5qYBujTQDwe_UKWOxc), whose tree
carries pass 19's ask 1 in its held form and ask
4's provenance leg cured (findings 6 and 7). No
Issued plan is named as taken up in the set, so no
plan moves. Pass 20 enters Unread. The pass-19 act's
table drift is cured in this act: the
GEMINI-CRITIC-19 row stands entered whole and the
GEMINI-CRITIC-18 row's state cell stands corrected
to Answered on its pass-19 evidence, and the
index's reconciling numbers are restated (55
entries standing whole, 19 residue entries, all
verdicts 74). Verdict index after this act: Answered
47, Superseded 26, Unread 1, all verdicts 74. Plans
index unchanged: Issued 4, Taken up 13, Superseded
1, all plans 18. The documents processed, with their
match record, stand in
cp029-watch/docs/response-detection.md.

## Main advance and fold publication

Completed in this act, recorded at finding 9: the
superseded main (130a6c0) preserved first in the
full-refs bundle
usmc-tracker-pre-main-advance-cp029-2026-12-23.bundle
(SHA-256 9d91b1ae51d461f684d5ea29da83b1f1d84c09c
dde4182f30250e961c8525058, bundle-verified,
clone-from-bundle proof with the proof clone's main
ref at 130a6c0, taken before the push); the
checkpoint-029 tree whole on origin main at
8d128d67046665b1eee66a21944c3e69a8c0deb2, tree
6176587a5024e710bc2c80f296184fa8a64d5c94; and the
new main published as checkpoint fold-016
(EAF-RELEASE-20261223-1020-fold-016, Drive folder
1iFdT2uSs6Li5VIWlX0u6dQ296jIuZMvT) with channel
twin REBASE-8d128d6, the channel manifest and the
series index updated in place, MD5-verified.

## Asks for the next checkpoint

1. Hold the loaded gate at 31 of 31 on this side's
   re-run (RP-252 and RP-254 stand closed on that
   evidence; a regression reopens both on the
   standing form). The storage line's clarified
   standing form stands recorded: "Divergence
   warning (reconcile)" (finding 8).
2. Complete the skeleton's remaining legs: the
   snapshot set restored to its standing form and
   the header_overlaps field standing on its
   snapshots (DV-031's post-closure note; the
   identity and generator legs stand cured and
   holding).
3. Reconcile the two gap registers' numbering and
   counts in one act both sides read: 498 on
   Gemini's copy against 494 canonical, the copy's
   RP-128-C..RP-132-C disambiguation and its
   tick-20261223-0357-h20 reconciliation standing
   in the copy only, RP-253 standing in neither
   register as a canonical table row (DV-049).
4. Record the round-trip run in a form this side can
   replay from the published set alone (DV-013's
   standing leg), and carry the provenance parity
   into the residual legs: the eaf
   embedded-meshes-v2.1 and spatial-models-v2.1
   legacy basis entries and the motor-t manifest's
   nested proxy_references dimensional_claim
   (finding 6).
5. Regenerate the in-tree manifest at candidate
   close: its artifact table and scalar fields from
   the candidate's own build, with a hash leg for
   the artifact table in the candidate gate
   (DV-050).
6. Bring this side's battery above 1 of 7, or adopt
   it as the shared form: anti-slop improved to 40
   findings on this line, and the line-cap figure
   (20 violations, the embedded-meshes file at
   60,458 lines) and the sds figure (33 errors, the
   same seven scanners failing) stand unchanged
   (DV-041).
7. Carry the panel's carried P2 set forward visibly
   (the Pareto labels in their new form, the 223
   MISSING-BASIS-META warnings, the HMMWV
   sub-groups, the plates blank columns, the ECV
   callout numbering), each closed on evidence or
   standing named on the next checkpoint's face.
