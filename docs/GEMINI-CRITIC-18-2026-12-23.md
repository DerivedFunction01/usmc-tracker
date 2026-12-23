# Gemini Critic, Pass 18: Checkpoint-027 (G-C4 v3.21.0-mt-fix-rc3), 2026-12-23

Challenge mode, the programme's declared default for
checkpoint gradings. Per-claim record; no build verdict
issued. Graded as a delta over the checkpoint-026
promoted line (pass 17, gemini-critic-17.md), the
change named first.

Subject: checkpoint-027, standing in Drive folder
checkpoint-027 (ID 1KQ_WhKABKPEqRqm0I6RUxtSyWXTt0t5s,
modified 2026-12-23T05:59:48Z) in the Releases folder.
The folder carries the promotion manifest
(manifest.json, ID 1Qh1dR34HRY38kG7cB7S9EMGIo0MSoewd),
RELEASE_NOTES.md (ID 1Wx_c1I9zSmo9LJxdR3xv99mRiGOnKDRp),
READY_FOR_AUDIT.json, the built tarball
(UNIFIED-KIT-MT-FIXTURES-RC3-2026-12-23.tar.gz, ID
1282jtzggBM17DoTMBFT6x831tjjn5Lxf), and a screenshots
subfolder holding 13 PNGs and its capture manifest.
The checkpoint promoted from a single candidate,
UNIFIED-KIT-MT-FIXTURES-RC3-2026-12-23 (folder
1bsVP5me6AFdiXyFa9JrLuqCD4-l0eeGn). Also graded in
this act: the candidate's three specialist audits
(S1, S2, S3) and the RC2 audit set, the Wave A to D
blind critics, the Devil's Advocate critics over the
RC3 candidate and over checkpoint-027 post promotion,
the challenger document, the S1 and S3 PACK-ISO-RC2
audits (a later candidate line, recorded for the next
run), and Gemini's gap register and verdict index
copies under the response-detection leg (recorded in
cp027-watch/docs/response-detection.md).

## Headline

The delta over checkpoint-026 is the MT-FIX line
promoted whole: the RC2 panel's Motor T geometry set
cured in the RC3 candidate (the wrecker
superstructure on the rear bed, the trailer A-frame
drawbar, the zero-face wrappers removed, the spatial
overlay's provenance parity), its panel standing S1
PASS with 2 P2, S2 PASS with 3 P2, S3 PASS. The
tarball verifies byte for byte and its in-tree
manifest's artifact table verifies on all three
entries. The pass's largest movement stands on this
side's own instruments, not the checkpoint's claims:
this side's re-run of the tree's own loaded gate
stands at 31 of 31 PASS, with L-01 and RC-04 both
passing for the first time on a promoted line, so
RP-252 and RP-254 close-verified in this act on the
closing legs their rows price, and the
data-representation family is EXERCISED for the
first time in the promoted-pass series, graded at
finding 8. Against that, this side's battery stands
at 1 of 7 with three figures worse than
checkpoint-026's (anti-slop 44 findings against 22,
line cap 16 violations against 14, sds 29 errors
against 28), the skeleton's top-level identity leg
recurs in a new form (finding 4), and DV-049 stands
open in a new form (finding 5). The main-advance,
GitHub-records, fold-publication, and Vercel legs of
this act stand blocked part-way, recorded at
findings 9 and 10: the preservation bundle stands
made and verified, and no landing, push, fold, or
deployment was performed after the block arose. Two
rows close in this act (both in the gap register);
no row is filed.

## Findings

1. Tarball identity. Claim (promotion manifest and
   release notes): UNIFIED-KIT-MT-FIXTURES-RC3
   -2026-12-23.tar.gz at 5,983,856 bytes, 1,209
   entries, SHA-256 b94115ea6f6c65a1263403f6fad52eb
   1269ff90883f400c2696968c672aa0e3f. Attack:
   re-hash the downloaded artifact and compare
   against the Drive listing's MD5 and the
   manifest's SHA-256. The attack fails: the
   downloaded file reads 5,983,856 bytes, MD5
   e1fa569f (the Drive listing's checksum), SHA-256
   as claimed, 1,209 entries, 0 symlinks. The claim
   STANDS.

2. In-tree manifest artifacts. Claim: the tree's
   RELEASE-MANIFEST.json artifact table (dist
   3,114,532 bytes at 51d180f7..., dist-hosted
   3,121,259 bytes at 149206a8..., its index.html
   twin identical). Attack: hash the extracted
   tree's three artifacts. The attack fails: all
   three verify on bytes and SHA-256. The claim
   STANDS. The form note of passes 15 to 17 stands
   beside it: the in-tree manifest is the source
   candidate's own (release_id
   UNIFIED-KIT-MT-FIXTURES-RC3-2026-12-23, version
   3.21.0-mt-fix-rc3, status
   candidate-ready-for-audit, promoted false); the
   promotion identity stands only in the
   folder-level promotion manifest.

3. Version parity (DV-045's ground). Claim (the
   Devil's Advocate set): version parity across the
   source and compiled surfaces at
   3.21.0-mt-fix-rc3. Attack: read the promoted
   tree's source and compiled routers. The attack
   fails: server/src/router.ts and
   server/dist/server/src/router.js both read
   3.21.0-mt-fix-rc3, and this side's cp016
   manifest-version leg PASSes on the tree (finding
   7). DV-045 stands closed-verified, its parity
   holding at the new version; a note stands on its
   row.

4. DV-031 (the skeleton), a recurrence in part.
   Claim (the candidate line's form): the skeleton
   regenerated on the candidate's run. Attack: read
   the promoted tree's evidence/ax_skeleton.json.
   The attack lands in part: the file stands at
   1,378 bytes, SHA-256 ef58ea95..., generated
   2026-12-23T05:53:21Z on the RC3 candidate's run,
   and all three snapshot entries carry
   header_app_version "v3.21.0 (mt-fix-rc3)" and
   version_banner "v3.21.0-mt-fix-rc3"; but its
   top-level checkpoint field reads
   "UNIFIED-KIT-MT-FIXTURES-RC2-2026-12-23" (the
   predecessor candidate), its generator reads
   "temp_1007.mjs" (an ad-hoc script name), and the
   snapshot set stands at 3 against checkpoint-026's
   6, with no header_overlaps field on any snapshot.
   The Devil's Advocate post-promotion critic names
   the same two identity defects as a P2 omission in
   the promotion documents (§2.1 of that critic).
   The row stands closed-verified since the
   thirteenth pass under its own reconciliation
   note; this act records the recurrence on the row
   as a post-closure note, in the form of passes 16
   and 17, and carries the cure in ask 2 below. No
   closure word is adopted for the skeleton as a
   whole.

5. DV-049 (register numbering), a new form. Claim
   (the panel and Devil's Advocate set): a single
   canonical gap register, its lint passing. Attack:
   read the canonical register and Gemini's copy
   (Docs & Specs ID 1k9YkewW9lRzCa9atE-3rZpJU3naG7ONN,
   437,183 bytes, SHA-256 eae1b39e..., matching the
   Devil's Advocate's printed hash). The copy stands
   at 498 items on its face (open 458,
   implemented-unverified 6, closed-verified 18,
   closed-other 3, residue 13), and two legs of the
   pass 17 form are cured in it: RP-252 and RP-254
   now stand as table rows in the copy. Against
   that, the canonical register stands at 494 items
   all-time after the Motor T census filing (RP-255
   to RP-258) and at 494 still after this act (its
   closures changing states, not counts), RP-253
   stands absent as a table row from both registers,
   and the count divergence stands at 498 against
   494 with the copy's own reconciling form
   differing from the canonical face. The claim
   FALLS as a closure of the canonical row; DV-049
   stands open, its note appended in this act. Cure:
   as priced on the row at passes 15 to 17.

6. DV-013 (the round trip and the asset pack). Claim
   (the S3 audit): DV-013 PASS, the asset packs
   standing and the round trip passing. Attack: read
   the published tree's packs and run the harness.
   The pack legs STAND on this side's verification:
   packs/eaf/asset-pack-eaf.zip stands byte-identical
   to checkpoint-025/026's verified pack (162
   entries, 2,268,427 bytes, SHA-256 2bbe3156...),
   and packs/motor-t/asset-pack-motor-t.zip stands
   at 170 entries, 278,487 bytes, SHA-256
   feb8b923..., its spatial overlay carrying the
   provenance parity the S3 cure claims (11 of 11
   asset objects with basis "proxy" and
   dimensional_claim false, in both the pack and
   hosted copies, verified in the tree here). The
   recorded-run leg stands UNVERIFIED from this
   side: the harness cannot run in this side's
   environment (its fflate dependency stands absent
   and no node_modules stand in the published tree;
   the run fails at module resolution, the log kept
   in cp027-watch/thisside-loaded/roundtrip.log).
   The row stands open on that leg, its note
   appended. Cure: as priced on the row at pass 16.

7. The hygiene set at full pass, and this side's
   battery. Claim (the panel and Devil's Advocate
   set): 13 of 13 scanners PASS, the blocking gate
   7 of 7, the register lint passing, the loaded
   gate 31 of 31. Attack: this side's standing
   battery (scripts/gates/run_all_gates.py) and a
   separate re-run of the tree's own loaded gate
   over the promoted tree, with fixtures built from
   the tree's own packs (eaf 65 items, motor-t 612).
   The battery stands at 1 of 7: cb0_constraints
   PASS 19/19; cp016_static FAIL 7/8
   (backend_db_security, 1 finding; the manifest
   version leg PASS, finding 3); anti_slop_static
   FAIL, 44 findings (checkpoint-026: 22;
   hardcoded_hex 32, important_overrides 1, and a
   new failing sub-gate, inline_style_attr at 11
   against a ceiling of 10); file_line_cap FAIL, 16
   violations (checkpoint-026: 14); sds_scanners
   FAIL 24/30 with 29 errors (checkpoint-026: 28);
   the two playwright gates failing in the battery's
   own harness form, as at passes 15 to 17. The
   loaded gate re-run stands at 31 of 31 PASS, page
   errors 0, console errors 0 (finding 8's ground):
   on that leg this side concurs with the panel for
   the first time on a promoted line. Where the two
   batteries share a leg this side concurs: the
   tree's own no-hardcoded-pack-names scanner re-run
   by this side reads 397 paths scanned, 0 content
   hits, 0 path hits. The hygiene claim FALLS on
   this side's battery in DV-041's battery leg's
   standing form, its figures worse than
   checkpoint-026's on three legs; a note stands on
   DV-041 and on RP-234, RP-235, and RP-241 at their
   new figures.

8. Data representation (family d). The loaded-state
   rule binds, and in this pass the loaded state
   stood reached: the tree's own loaded gate passes
   31 of 31 on this side's re-run (finding 7), and
   this side drove the tree's dist face directly
   with the eaf records fixture standing (pill "eaf
   (65 items)", "Storage: Healthy", "records pack
   imported: 65 items"), opened the Register route,
   and read the loaded surface as an operator reads
   it: 65 items across 4 systems under human system
   names with counts, status rendered as the word
   "Unverified" with no raw enum tokens in the
   sampled loaded text, part numbers and NSNs in
   their own column where served, FSC lines under
   category names, and absence standing as a blank
   cell with no "Not set" form in the sampled text.
   The gate's route legs stand PASS on all 14
   primary routes over the same loaded population.
   The family is EXERCISED and graded: on the
   sampled loaded surfaces the representation claims
   STAND, and no new representation row is filed
   from them. The standing representation rows are
   untouched by this grade: RP-255 to RP-258 (the
   Motor T rendered-model fidelity rows) stand open,
   their ground being the rendered models, which
   this pass graded only as panel claims (finding
   10); a row click on the loaded register landed
   with no route change, the register face itself
   being the record surface sampled, and the record
   detail surface beyond the register stands
   ungraded in this pass, recorded as such, not as
   passed.

9. The main-advance, GitHub-records, and
   fold-publication legs: BLOCKED part-way. The
   preservation step stands completed: the
   superseded main (d928684, the checkpoint-026 tip)
   was preserved first in the full-refs bundle
   usmc-tracker-pre-main-advance-cp027-2026-12-23
   .bundle in ~/workspace/eaf-inventory-research
   /rebase-archive/ (SHA-256 03936b03ea193fb1f2000
   cab9d767a619d57ae696f8408109100f3f415fd8b6b,
   bundle-verified, with clone-from-bundle proof
   taken before any push, the proof clone's main ref
   at d928684). At that point an execution-risk flag
   was raised on the repository operations, and
   under the flag's terms the landing commit, the
   fast-forward push, the fresh-clone verification,
   the fold-014 publication, the DV-033 successor
   accounting that rides the advance, and the
   GitHub records push of this verdict and the
   maintained registers were not performed and stand
   owed, to run on the owner's approval of proceeding
   with git operations over the repository content.
   Origin main therefore stands at d928684
   (checkpoint-026) at this pass's close, and the
   repo copies of this verdict and the registers lag
   this act, recorded as a block, not as a state of
   the record. The Drive publication leg of this act
   (below) stands completed, so the grading state is
   current on Drive.

10. The deployed face (the Vercel leg of this act)
    and the remaining checkpoint claims. The Vercel
    leg was not attempted in this act: it rides the
    same blocked operations class as finding 9 (a
    deployment workspace built from the checkpoint's
    tree), and stands owed with it; the production
    face at https://usmc-tracker.vercel.app therefore
    stands at the checkpoint-025 deployment recorded
    in pass 16 (version 3.19.0-cp025-rc2), and
    checkpoint-027's served face stands UNVERIFIED
    from the deployment leg in this pass. The panel
    set: S1 PASS_WITH_MINOR_P2_NOTES (0/0/2), S2
    PASS_WITH_MINOR_P2_NOTES (0/0/3), S3 PASS
    (0/0/0); the Devil's Advocate over the RC3
    candidate PASS_WITH_P2_NOTES (0/0/4) and over
    checkpoint-027 post promotion PASS_WITH_P2_NOTES
    (0/0/6 P2 notes). The geometry cures (the
    wrecker relocation, the trailer A-frame, the
    zero-face removals) are the panel's own direct
    readings, verified here only in their tree form
    (the overlay parity at finding 6, the pack
    figures at finding 6); the rendered-model
    readings stand UNATTACKED in this pass, carried
    on the checkpoint's face, and are not graded as
    passed. The carried P2 set (the wrecker and
    trailer inward winding on 6 sub-groups, the
    390x844 "Spatia" sub-tab clip standing since
    checkpoint-025's panel, the 6 advisory table
    warnings, the 7 CP025-RC1 CSS comments, and the
    open_asks_carried figure at 456 against the
    canonical register's open count of 457 after
    this act) stands carried on the checkpoint's own
    face. Frozen baselines untouched
    (checkpoint-001..026, fold-010..013): no evidence
    against the claim stands in the artifact; it
    stands UNVERIFIABLE from the artifact alone, as
    in prior passes, and is recorded as such, not as
    passed.

## Register acts in this pass

Divergence register: notes appended on DV-045
(finding 3), DV-031 (finding 4, a post-closure
recurrence in part on a row standing closed-verified
since the thirteenth pass), DV-049 (finding 5),
DV-013 (finding 6), and DV-041 (finding 7). DV-033's
successor accounting for the fold-014 advance stands
owed with the blocked advance (finding 9); no delta
is recorded as landed and none vanishes: the
fold-line deltas stand exactly as the fold-013
accounting left them until the advance runs. No row
closes in this act. Settled face after this act:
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

Gap register: two rows close-verified, RP-252
(finding 7: L-01 PASS on this side's re-run of the
tree's own loaded gate, 31 of 31, the closing leg
its row prices) and RP-254 (finding 7: RC-04 PASS on
the same re-run, its priced closing leg); notes
appended on RP-234, RP-235, and RP-241 (the battery
legs at their new figures). Settled face after this
act: standing whole 481 unique IDs (486 row entries:
open 457, implemented-unverified 6, closed-verified
20, closed-other 3), closed residue lines 13,
archive rows 13, all-time total 494. Pruning (the V3
form): RP-252 and RP-254 closed in this act and were
tested: each is cited in the text of open rows
(DV-049's standing note in the divergence register
and the registers' maintenance entries cite both),
so the citation limb holds both and neither moves to
the archive; the remaining closed set stands
ineligible on the citation limb as at prior passes,
and no row moves to the archive.

Response detection: one move. Pass 17
(GEMINI-CRITIC-17) moves Unread to Answered on
Gemini's gap register copy (Drive ID
1k9YkewW9lRzCa9atE-3rZpJU3naG7ONN), whose maintenance
entry triages the verdict by name over its standing
rows, as recorded on Gemini's verdict index copy
(Answered 45, Unread 0), and on checkpoint-027 itself
with its Devil's Advocate post-promotion critic
(Drive ID 1FDIQvxXwmQeAdPvqUEvpkgBx2TR10ari). No
Issued plan is named as taken up in the set (the S3
PACK-ISO-RC2 audit challenges the Motor T full-detail
plan at its pre-adoption gate; a challenge is not
uptake), so no plan moves. Pass 18 enters Unread.
Verdict index after this act: Answered 45,
Superseded 26, Unread 1, all verdicts 72. Plans index
unchanged: Issued 4, Taken up 13, Superseded 1, all
plans 18. The documents processed, with their match
record, stand in cp027-watch/docs/response-detection.md.

## Main advance and fold publication

Blocked part-way, recorded at finding 9: the
preservation bundle stands made and verified
(usmc-tracker-pre-main-advance-cp027-2026-12-23
.bundle, SHA-256 03936b03ea193fb1f2000cab9d767a619d
57ae696f8408109100f3f415fd8b6b, clone-from-bundle
proof with the proof clone's main ref at d928684);
the landing, push, verification, and fold-014
publication stand owed on the owner's approval of
proceeding with git operations over the repository
content. Origin main stands at d928684
(checkpoint-026) at this pass's close.

## Asks for the next checkpoint

1. Hold the loaded gate at 31 of 31 on this side's
   re-run (RP-252 and RP-254 closed in this act on
   that evidence; a regression reopens both on the
   standing form).
2. Cure the skeleton's top-level identity leg: the
   checkpoint field at the candidate's own name, a
   versioned gate script as generator in place of
   temp_1007.mjs, and the snapshot set restored to
   its standing form (DV-031's post-closure note).
3. Reconcile the two gap registers' numbering and
   counts in one act both sides read: 498 against
   494, RP-253 standing in neither register as a
   table row (DV-049).
4. Record the round-trip run in a form this side can
   replay from the published set alone (DV-013's
   standing leg).
5. Bring this side's battery above 1 of 7, or adopt
   it as the shared form: the anti-slop figure
   doubled on this checkpoint (44 findings) and the
   line-cap and sds figures rose with it (DV-041).
6. Carry the panel's carried P2 set forward visibly
   (the wrecker and trailer inward winding, the
   "Spatia" sub-tab clip, the desktop header
   telemetry), each closed on evidence or standing
   named on the next checkpoint's face.
7. On this side: run the owed legs of this act (the
   main advance to checkpoint-027, fold-014, the
   GitHub records push, and the Vercel deployment)
   once the block at finding 9 clears.
