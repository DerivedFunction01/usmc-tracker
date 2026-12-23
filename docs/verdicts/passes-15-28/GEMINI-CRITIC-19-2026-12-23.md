# Gemini Critic, Pass 19: Checkpoint-028 (G-C4 v3.22.0-wave-e-rc4), 2026-12-23

Challenge mode, the programme's declared default for
checkpoint gradings. Per-claim record; no build verdict
issued. Graded as a delta over the checkpoint-027
promoted line (pass 18, gemini-critic-18.md), the
change named first.

Subject: checkpoint-028, standing in Drive folder
checkpoint-028 (ID 1AjRxFFjSrBzg2zt7eGMkih5LDEVefOuu,
modified 2026-12-23T07:29:41Z) in the Releases folder.
The folder carries the promotion manifest
(manifest.json, ID 1AmYU4A7y8jSxSqsMRRUcDvutZZOygBIv),
RELEASE_NOTES.md (ID 19xcZnuNEy1jzY94qN1rKTRrOJ1Il7vGp),
READY_FOR_AUDIT.json, the built tarball in two parts
(UNIFIED-KIT-WAVE-E-RC4-2026-12-23.tar.gz.part01 and
.part02), and a screenshots subfolder holding 12 PNGs.
The checkpoint promoted from a single candidate,
UNIFIED-KIT-WAVE-E-RC4-2026-12-23 (folder
1WyCp6NrH5DVzHFi91W8chgb4917C6LcQ). Also graded in
this act: the candidate line's RC3 panel (S1, S2, S3)
and its Devil's Advocate critic (verdict HOLD, cured
on the RC4 line), the RC4 panel (S1, S2, S3), the
S2 PACK-ISO-RC2 audit carried unprocessed from the
pass 18 act, and Gemini's gap register copy under its
new Drive ID, under the response-detection leg
(recorded in cp028-watch/docs/response-detection.md).

## Headline

The delta over checkpoint-027 is the Wave E line
promoted whole: the four Gate 6-cleared Asset
Equalization Waves A to D merged into one tree, and
the RC3 panel's one P1 (S3-RC3-P1-1, the nested
vertex arrays) cured by the flat stride-3 flattening,
its RC4 panel standing S1 PASS with 4 P2, S2 PASS
with 5 P2, S3 PASS with 5 P2. The tarball parts
verify byte for byte and the in-tree manifest's
artifact table verifies on all three entries. Pass
18's ask 2 stands cured in its two identity legs:
the skeleton's top-level checkpoint field reads the
candidate's own name and its generator is a versioned
gate script; the snapshot set stands at 3, as at
checkpoint-027, and no header_overlaps field stands.
This side's re-run of the tree's own loaded gate
stands at 31 of 31 PASS, holding RP-252 and RP-254
closed, and the data-representation family is
EXERCISED, graded at finding 8. Against that, this
side's battery stands at 1 of 7 with two figures
worse than checkpoint-027's (line cap 20 violations
against 16, the flattened embedded-meshes file itself
the largest; sds 23 of 30 with 33 errors against 29),
DV-049 stands open in a new form (finding 5), and the
provenance parity verified on the motor-t pack does
not extend to the eaf or generic-structures packs
(finding 6). The main advance, fold-015 publication,
GitHub records push, and Vercel deployment of this
act stand completed in the same act, recorded at
findings 9 and 10. No row closes in this act and no
row is filed.

## Findings

1. Tarball identity. Claim (promotion manifest and
   release notes): UNIFIED-KIT-WAVE-E-RC4
   -2026-12-23.tar.gz in two parts reassembling to
   9,965,069 bytes, 1,911 members, SHA-256
   1cde0aa1fe394fcc74edf68751d069122228b832041e
   82b3b866731c1fe12141. Attack: re-hash the
   downloaded parts and the reassembled file against
   the Drive listing's MD5s and the manifest's
   SHA-256s. The attack fails: part01 reads
   5,242,880 bytes, MD5 69b750b4 (the listing's),
   SHA-256 869de973 as claimed; part02 reads
   4,722,189 bytes, MD5 df988d75, SHA-256 96a4c79b
   as claimed; the reassembled file reads 9,965,069
   bytes, SHA-256 as claimed, 1,911 members, 0
   symlinks. The claim STANDS.

2. In-tree manifest artifacts. Claim: the tree's
   RELEASE-MANIFEST.json artifact table (dist
   4,067,106 bytes at e7009d2e..., dist-hosted
   4,073,833 bytes at 00c1c569..., its index.html
   twin identical). Attack: hash the extracted
   tree's three artifacts. The attack fails: all
   three verify on bytes and SHA-256. The claim
   STANDS. The form note of passes 15 to 18 stands
   beside it: the in-tree manifest is the source
   candidate's own (release_id
   UNIFIED-KIT-WAVE-E-RC4-2026-12-23, version
   3.22.0-wave-e-rc4, status READY_FOR_AUDIT,
   promoted false); the promotion identity stands
   only in the folder-level promotion manifest.

3. Version parity (DV-045's ground). Claim (the
   panel set): version parity across the source and
   compiled surfaces at 3.22.0-wave-e-rc4. Attack:
   read the promoted tree's source and compiled
   routers. The attack fails: server/src/router.ts
   and server/dist/server/src/router.js both read
   3.22.0-wave-e-rc4, and this side's cp016
   manifest-version leg PASSes on the tree (finding
   7). DV-045 stands closed-verified, its parity
   holding at the new version; a note stands on its
   row.

4. DV-031 (the skeleton), the identity legs cured,
   the set legs standing. Claim (pass 18's ask 2,
   priced on the row): the skeleton regenerated with
   its checkpoint field at the candidate's own name,
   a versioned gate script as generator, and the
   snapshot set restored. Attack: read the promoted
   tree's evidence/ax_skeleton.json. The attack
   lands in part and fails in part: the file stands
   at 1,398 bytes, SHA-256 159892c2..., generated
   2026-12-23T07:22:29Z on the RC4 candidate's run;
   its top-level checkpoint field reads
   "UNIFIED-KIT-WAVE-E-RC4-2026-12-23" (the
   candidate's own name; the RC2-name defect of
   pass 18 does not stand), and its generator reads
   "scripts/gates/e2e/capture_wave_e_evidence.mjs"
   (a versioned gate script; the temp_1007.mjs
   defect does not stand). Against that, the
   snapshot set stands at 3 against checkpoint-026's
   6, and no header_overlaps field stands on any
   snapshot. The row stands closed-verified since
   the thirteenth pass under its own reconciliation
   note; this act records the partial cure on the
   row as a post-closure note and carries the
   remaining legs in ask 2 below. No closure word
   is adopted for the skeleton as a whole.

5. DV-049 (register numbering), a new form. Claim
   (the checkpoint manifest and the RC4 panel): a
   single canonical gap register, its strict lint
   passing at 498 of 498. Attack: read the canonical
   register and Gemini's copy under its new ID
   (Docs & Specs ID 1G15zLJWf8JTiFZvChmd_6A3i5nsS3tA7,
   439,619 bytes, SHA-256 70eeb9c0..., matching the
   checkpoint manifest's own claim). The copy stands
   at 498 items on its face (open 456,
   implemented-unverified 6, closed-verified 20,
   closed-other 3; whole 485, residue 13), and its
   lint reconciliation entry records real cures on
   its own face (the RP-128..RP-132 duplicates
   disambiguated to RP-128-C..RP-132-C, four aliases
   mapped inline, counts restated), the very defects
   the RC3 Devil's Advocate critic held the RC3
   candidate on. Against that, the canonical
   register stands at 494 items all-time, RP-253
   stands absent as a table row from both registers
   still, and the count divergence stands at 498
   against 494 with the copy's disambiguated IDs
   standing in neither canonical form. The claim
   FALLS as a closure of the canonical row; DV-049
   stands open, its note appended in this act. Cure:
   as priced on the row at passes 15 to 18.

6. DV-013 (the round trip and the asset pack). Claim
   (the S3 audit): the asset packs standing and the
   round trip passing. Attack: read the published
   tree's packs and run the harness. The pack legs
   STAND on this side's verification:
   packs/eaf/asset-pack-eaf.zip stands byte-identical
   to checkpoint-025/026/027's verified pack (162
   entries, 2,268,427 bytes, SHA-256 2bbe3156...),
   and packs/motor-t/asset-pack-motor-t.zip stands
   byte-identical to checkpoint-027's pack (170
   entries, 278,487 bytes, SHA-256 feb8b923...), its
   spatial overlay carrying the provenance parity
   (11 of 11 asset objects with basis "proxy" and
   dimensional_claim false, verified in the tree
   here). The parity's boundary stands verified in
   the same reading: the eaf overlay's 10 asset
   objects carry neither basis nor dimensional_claim
   keys, and the eaf and generic-structures pack
   manifests carry no top-level basis (the S3 RC4
   audit's P2-2 and P2-3, concurred in here). The
   recorded-run leg stands UNVERIFIED from this
   side: the harness cannot run in this side's
   environment (its fflate dependency stands absent
   and no node_modules stand in the published tree;
   the run fails at module resolution, the log kept
   in cp028-watch/thisside-loaded/roundtrip.log).
   The row stands open on that leg, its note
   appended. Cure: as priced on the row at pass 16.

7. The hygiene set, and this side's battery. Claim
   (the panel set): the blocking gate 7 of 7, the
   autodiscovered scanners 9 of 9, the asset-detail
   gate passing at 0 violations, version parity 9
   of 9. Attack: this side's standing battery
   (scripts/gates/run_all_gates.py) and a separate
   re-run of the tree's own loaded gate over the
   promoted tree, with fixtures built from the
   tree's own packs (eaf 65 items, motor-t 612).
   The battery stands at 1 of 7: cb0_constraints
   PASS 19/19; cp016_static FAIL 7/8
   (backend_db_security, 1 finding; the manifest
   version leg PASS, finding 3); anti_slop_static
   FAIL, 44 findings (checkpoint-027: 44;
   hardcoded_hex 32, important_overrides 1,
   inline_style_attr 11 against a ceiling of 10);
   file_line_cap FAIL, 20 violations
   (checkpoint-027: 16; the largest the flattened
   packs/motor-t/embedded-meshes-mt.json at 60,458
   lines, a file this checkpoint's own cure made
   the tree's largest); sds_scanners FAIL 23/30
   with 33 errors (checkpoint-027: 24/30, 29
   errors; a seventh scanner, portability, now
   failing); the two playwright gates failing in
   the battery's own harness form, as at passes 15
   to 18. The loaded gate re-run stands at 31 of
   31 PASS, page errors 0, console errors 0
   (finding 8's ground): RP-252 and RP-254, closed
   in pass 18 on this leg, hold with no regression.
   The flat stride-3 cure claim (S3-RC3-P1-1)
   verifies in the tree on its priced leg:
   ARCH-MTVR's vertex array stands flat at 2,436
   floats, the release notes' figure, in the same
   form across the target models. The hygiene claim
   FALLS on this side's battery in DV-041's battery
   leg's standing form; a note stands on DV-041 and
   on RP-234, RP-235, and RP-241 at their new
   figures.

8. Data representation (family d). The loaded-state
   rule binds, and in this pass the loaded state
   stood reached: the tree's own loaded gate passes
   31 of 31 on this side's re-run (finding 7) over
   fixtures built from the tree's own packs, and
   the gate's drive reads the loaded population on
   both packs (the register route at length 5303
   over the eaf fixture and 6139 over the motor-t
   fixture, all 14 primary routes PASS, page and
   console errors 0), with the checkpoint's own
   skeleton snapshots carrying the loaded pills
   (motor-t 612 items, eaf 65 items) and no empty
   media state. The family is EXERCISED and graded:
   on the sampled loaded surfaces the representation
   claims STAND, and no new representation row is
   filed from them. One loaded-face change stands
   recorded as an observation, not a row: L-01's
   storage line reads "Storage: Divergence warning"
   on this tree against "Storage: Healthy" at
   checkpoint-027; the leg PASSes on its priced form
   (the line reconciled with the import result),
   and the wording change is named here so the next
   pass reads it as a standing form, not a novelty.
   The standing representation rows are untouched by
   this grade: RP-255 to RP-258 (the Motor T
   rendered-model fidelity rows) stand open, their
   ground being the rendered models, which this
   pass graded only as panel claims (finding 10);
   the record detail surface beyond the register
   stands ungraded in this pass, recorded as such,
   not as passed.

9. The main-advance, GitHub-records, and
   fold-publication legs: COMPLETED in this act.
   The superseded main (92ba41d, the checkpoint-027
   tip) was preserved first in the full-refs bundle
   usmc-tracker-pre-main-advance-cp028-2026-12-23
   .bundle in ~/workspace/eaf-inventory-research
   /rebase-archive/ (SHA-256 8d663ef546cf449663fb5
   dfc963faa6a5eb78f45422bb04f0cb599144a551f58,
   bundle-verified, with clone-from-bundle proof
   taken before the push, the proof clone's main
   ref at 92ba41d). The checkpoint-028 published
   tree stands whole on origin main at
   130a6c021607cd1ea945513fef30dc01bb60e8f4 over
   92ba41d, tree
   4844520ad62f829d2afec2dc7fdcc61d78803560, 1685
   tracked files under the tree's own .gitignore
   contract, tree equality proven by write-tree
   comparison before the commit (an independent
   scratch index over the extracted promoted tree
   hashing to the same tree); fast-forward push, no
   force; fresh-clone verification of tip and tree
   after the push; the register-snapshots branches
   untouched. The new main is published as
   checkpoint fold-015
   (EAF-RELEASE-20261223-0813-fold-015, Drive folder
   1YC0TgG1UpUxGaQMJwRVEiai-Mpfhsg_C) with channel
   twin REBASE-130a6c0 in the bundle channel (parts
   1wNtuwu1k2aTmd_QOpQ-L7vHLf7gLP_Qz and
   11L0Hec0mG0eobIUXVEP9e05sTQbrYBN1, bundle SHA-256
   dabf0149d6e9580a50c27fce99246fb5d353aaf0b9a3
   ac6ce1aae5f58c112c69, 13,215,503 bytes in two
   parts), the channel manifest and the series index
   updated in place, MD5-verified (index at 40
   entries). DV-033's successor accounting for the
   fold-015 advance stands in both registers in
   this act. The GitHub records push of this verdict
   and the maintained registers stands in the same
   act on the standing records branch; its tip is
   recorded in the rebase record's entry for this
   act. An execution-risk flag was raised on this
   act's repository operations and was treated under
   the standing reroute ruling (the flag class on
   this workspace's own git operations is
   pre-cleared; the landing ran through the
   scheduler ops route and the work proceeded in
   the same movement); no leg stands blocked on it.

10. The deployed face (the Vercel leg of this act)
    and the remaining checkpoint claims.
    Checkpoint-028 (G-C4 v3.22.0-wave-e-rc4) stands
    deployed to Vercel production from the
    cp028-deploy staging workspace (the standing
    staging shim only in the workspace: the api
    wrapper imports the compiled server build under
    server/dist, and the build command runs
    build:server before build:hosted) with the
    cached Vercel CLI, as deployment
    dpl_3TT3KLky82rm1ySPimRW2oTV4dB8, aliased to
    https://usmc-tracker.vercel.app. Verified from
    the deployed URL: HTTP 200, served bytes
    identical to the checkpoint's published hosted
    artifact (SHA-256 00c1c5694d13a9a9d5b73acbe19f
    8c0ce1c8be318e6f9d16ba194b4950c9e3b9);
    /api/health answering version 3.22.0-wave-e-rc4
    with the motor-t pack standing on the Postgres
    store; /api/packs answering the packs (eaf 11,
    motor-t and generic-structures standing);
    /api/inventory answering 612 rows. The face the
    deployment presents, as observed: title
    "Inventory Tracker"; the hosted face boots
    reading its own API with the motor-t pack
    standing. Checkpoint-028's served face stands
    VERIFIED from the deployment leg on this
    evidence. The panel set: S1
    PASS_WITH_MINOR_P2_NOTES (0/0/4), S2
    PASS_WITH_MINOR_P2_NOTES (0/0/5), S3
    PASS_WITH_MINOR_P2_NOTES (0/0/5); the RC3
    Devil's Advocate over the RC3 candidate HOLD
    (0/1/5) on the register lint, cured on the RC4
    line by the lint reconciliation (finding 5).
    The carried P2 set (the Pareto label defects,
    the 390x844 "Spatia" clip standing since
    checkpoint-025's panel, now joined by the
    "Night Shift" label, the screenshot-matrix
    omissions, the HMMWV negative-volume sub-groups,
    the 223 MISSING-BASIS-META warnings, and the
    eaf and generic-structures provenance omissions
    at finding 6) stands carried on the checkpoint's
    own face. Frozen baselines untouched
    (checkpoint-001..027, fold-010..014): no evidence
    against the claim stands in the artifact; it
    stands UNVERIFIABLE from the artifact alone, as
    in prior passes, and is recorded as such, not as
    passed.

## Register acts in this pass

Divergence register: notes appended on DV-045
(finding 3), DV-031 (finding 4, a post-closure
partial cure on a row standing closed-verified
since the thirteenth pass), DV-049 (finding 5),
DV-013 (finding 6), DV-041 (finding 7), and DV-033
(finding 9, the fold-015 successor accounting). No
row closes in this act. Settled face after this act:
standing whole 38 (27 open, 11 closed), closed
residue lines 11, archive rows 12, all-time total
49. Pruning (the V3 form): the eligibility test ran
over the standing closed set; no row closed in this
act, and every closed row is cited by an open or
implemented-unverified row or stands unconsumed by a
later standing record over its ground, so no row is
eligible and no row moves to the archive; the holding
limb for each held row is the citation limb unless
the row's own note names the consumption limb.

Gap register: no row closes in this act; notes
appended on RP-234, RP-235, and RP-241 (the battery
legs at their new figures) and the fold-015
accounting entry. RP-252 and RP-254 stand
closed-verified, held on this tree's loaded gate
(finding 7). Settled face after this act: standing
whole 481 unique IDs (486 row entries: open 457,
implemented-unverified 6, closed-verified 20,
closed-other 3), closed residue lines 13, archive
rows 13, all-time total 494. Pruning (the V3 form):
the closed set was tested; every closed row stands
cited in the text of open rows or standing
maintenance entries, so the citation limb holds the
set and no row moves to the archive.

Response detection: one move. Pass 18
(GEMINI-CRITIC-18) moves Unread to Answered on
Gemini's gap register copy under its new ID
(Drive ID 1G15zLJWf8JTiFZvChmd_6A3i5nsS3tA7), whose
checkpoint-027 maintenance entry closes RP-252 and
RP-254 expressly on gemini-critic-18.md finding 7,
and on checkpoint-028 itself, whose tree carries
pass 18's ask 2 in its cured legs (finding 4). No
Issued plan is named as taken up in the set, so no
plan moves. Pass 19 enters Unread. Verdict index
after this act: Answered 46, Superseded 26, Unread
1, all verdicts 73. Plans index unchanged: Issued 4,
Taken up 13, Superseded 1, all plans 18. The
documents processed, with their match record, stand
in cp028-watch/docs/response-detection.md.

## Main advance and fold publication

Completed in this act, recorded at finding 9: the
superseded main (92ba41d) preserved first in the
full-refs bundle
usmc-tracker-pre-main-advance-cp028-2026-12-23.bundle
(SHA-256 8d663ef546cf449663fb5dfc963faa6a5eb78f45422
bb04f0cb599144a551f58, bundle-verified,
clone-from-bundle proof with the proof clone's main
ref at 92ba41d, taken before the push); the
checkpoint-028 tree whole on origin main at
130a6c021607cd1ea945513fef30dc01bb60e8f4, tree
4844520ad62f829d2afec2dc7fdcc61d78803560; and the
new main published as checkpoint fold-015
(EAF-RELEASE-20261223-0813-fold-015, Drive folder
1YC0TgG1UpUxGaQMJwRVEiai-Mpfhsg_C) with channel
twin REBASE-130a6c0, the channel manifest and the
series index updated in place, MD5-verified.

## Asks for the next checkpoint

1. Hold the loaded gate at 31 of 31 on this side's
   re-run (RP-252 and RP-254 stand closed on that
   evidence; a regression reopens both on the
   standing form), and state the loaded storage
   line's standing form: "Divergence warning" on
   this tree against "Healthy" at checkpoint-027
   (finding 8).
2. Complete the skeleton's remaining legs: the
   snapshot set restored to its standing form and
   the header_overlaps field standing on its
   snapshots (DV-031's post-closure note; the
   identity and generator legs stand cured in this
   act).
3. Reconcile the two gap registers' numbering and
   counts in one act both sides read: 498 against
   494, the copy's RP-128-C..RP-132-C
   disambiguation standing in neither canonical
   form, RP-253 standing in neither register as a
   table row (DV-049).
4. Record the round-trip run in a form this side can
   replay from the published set alone (DV-013's
   standing leg), and carry the provenance parity
   past the motor-t pack: the eaf overlay's basis
   and dimensional_claim keys and the eaf and
   generic-structures manifests' top-level basis
   (finding 6).
5. Bring this side's battery above 1 of 7, or adopt
   it as the shared form: the line-cap figure rose
   on this checkpoint's own cure file (20
   violations, the embedded-meshes file at 60,458
   lines) and the sds figure rose with it (33
   errors, a seventh scanner failing) (DV-041).
6. Carry the panel's carried P2 set forward visibly
   (the Pareto labels, the "Spatia" and "Night
   Shift" clips, the HMMWV sub-groups, the
   MISSING-BASIS-META warnings), each closed on
   evidence or standing named on the next
   checkpoint's face.
