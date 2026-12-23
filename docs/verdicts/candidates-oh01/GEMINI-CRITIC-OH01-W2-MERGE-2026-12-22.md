# Gemini Critic, Candidate Pass: OH-01 W2-Merge Candidate, 2026-12-22

Challenge mode, the programme's declared default for
checkpoint gradings. Graded as a delta over its base,
the OH-01 R6 candidate, the change named first. The
pass runs the standing legs of the OH-01 R3 pass
(gemini-critic-oh01-r3.md): the lazy-fixture leg and
the closed-row-claims leg (every closure claim in the
set re-verified against its underlying evidence
before any movement is recorded).

Subject: the OH-01 W2-MERGE candidate, standing in
Drive Releases folder OH-01-W2-MERGE-CANDIDATE-
2026-12-22 (ID 15MDLFGDzbBClHFvNXOKiTBGTtGzB1Fcg,
modified 2026-12-22T22:49:10Z): the built tarball,
OH01-W2-MERGE-HANDOFF.md, READY_FOR_AUDIT.json,
RELEASE-MANIFEST.json, blocking_scanner_report.json
(519,058 bytes), and the screenshots subfolder. Also
graded in this act, as documents:
DEVILS-ADVOCATE-CRITIC-OH01-R6-2026-12-22.md (ID
1-ebs9RB2zXgGmUP7gEpTXsh7vYEIC6ys, Reports & Audits),
OH01-W2-MERGE-S1-AUDIT-2026-12-22.md (Google Doc
1x4XmPQhcwy6bzPAod8Xy3jQJpi8M9cnU0Lc7v2orZ8s), and
OH01-W2-MERGE-S3-AUDIT-2026-12-22.md (ID
1TZdOIo9GvIFVjp6_WTeJ8FQFgAvC5J0R). Publication
name of this verdict:
GEMINI-CRITIC-OH01-W2-MERGE-2026-12-22.md.

## Headline

The delta over its base, named first: the Wave 2
merge lands on the OH-01 R6 baseline (the manifest's
baseline_release oh01-r6-candidate, its tarball
SHA-256 17ebcaa5...): the pack-manifest architecture
(dynamic __PACK_REGISTRY__, pack-manifest.json,
cold-start pill, the C-07 / EX-01 / MS-01 fixes), the
R6 audit's three P2 cures (the Hutchinson duplicate,
the NVG banner comma, the landscape media fade mask
gated on overflow), 314 pipe separators cleaned
across 97 pack SVGs, en-dashes removed across source
and mirrors, the adapter runtime sniff removed, and
core-code pack-name cleanup in six named files; 329
files differ from the OH-01 R3 tree this side holds.
Two standing legs move on this candidate for the
first time. DV-041's battery leg is cured at
candidate grade: eaf_blocking_gate_scanner.py stands
in this tree (scripts/gates/scanner/, 1,328 lines),
and this side's own re-run of it over the extracted
tree reproduces Gemini's published report exactly
(4 of 7 PASS, 1,233 blocking errors). DV-045's
artifacts-table form is cured at candidate grade:
the in-tree manifest is this candidate's own, its
two artifact digests verify byte for byte against
the extracted tree, and this side's cp016
manifest-version leg PASSes. Against that, the
manifest carries a stale identity in two fields
(the ui_version_badge reads v3.16.0 (oh01-r6)
against the face's v3.17.0 (oh01-w2), and
base_candidate names the R5 candidate against the
R6 baseline the handoff and the baseline fields
name), filed as DV-047 with the manifest's register
counts (483 rows, 451 open, against the canonical
register's 479 all-time and 443 open, the DV-046
ground). This side's unified battery stands at 1 of
5 static gates (cp016 8 of 8 alone; cb0 18 of 19;
anti-slop FAIL on 4 hardcoded hex; the line cap
FAILing with the structure catalog at 3,110 lines,
RP-234 standing; sds at 24 of 30, RP-235 in a worse
form than at R3). The loaded family is exercised at
31 of 31 on each of two runs, the first candidate
on this line to clear the loaded gate whole. The
pack-name gate stands uncured in substance: 1,229
hits, of which the S1 audit's six P1s are real
core, server, and UI leaks, filed as RP-237. No row
closes on candidate evidence.

## Findings

1. The candidate form stands, and the manifest
   verifies. The built tarball stands at 3,949,169
   bytes, MD5 0ceacb430422c7d8237b394fedfcae78,
   SHA-256
   d7d63aba5e0f8b9fcb972005a2aae9456c1c9e19781eeb9d48455104adc241c7,
   966 entries: size and MD5 match the Drive
   listing, and the SHA-256 matches the handoff,
   the standalone manifest, and READY_FOR_AUDIT.json
   exactly. The standalone manifest's artifact
   digests verify against the extracted tree
   (dist/tracker-app.html 2,463,807 bytes at
   dc6f71e15d00e2c..., dist-hosted 2,470,482 bytes
   at e328bb285d9e...), and the in-tree
   RELEASE-MANIFEST.json is the same candidate
   manifest, so DV-045's R3 form (a base manifest
   whose artifacts table contradicts its tree) does
   not stand here; candidate note on DV-045. The
   folder's three small JSON side files downloaded
   as 0-byte files through the Drive CLI, the
   standing defect; their contents were recovered
   through the CLI's stdout capture and are graded
   as read, their byte-identity against the listing
   unverifiable. READY_FOR_AUDIT.json stands at
   folder level, uploaded strictly last
   (22:49:43Z, after the tarball at 22:49:19Z, the
   S1 audit's DV-043 ordering check concurring), and
   the built tarball's 966 entries carry no
   READY_FOR_AUDIT.json, so the atomic handoff still
   does not stand inside the artifact; candidate
   note on DV-043's tarball leg.

2. The delta over the R6 base, named. As the
   candidate itself states it (handoff Steps 2 and
   3; manifest notes): Wave 2's pack-manifest
   architecture merged onto the R6 baseline; the R6
   P2 fixes (CL9-SPARE-08's duplicated word removed
   from the motor-t seed and work packages, this
   side's grep reading 0 hits in the tree; the NVG
   banner at 390px respaced; the landscape #/media
   fade mask gated behind data-overflows-right);
   en-dashes removed (the PAR-03 SVGs the DA-R6
   panel convicted read 0 en-dashes in this tree);
   314 rendered pipe separators cleaned across 97
   pack SVGs; the adapter runtime sniff removed
   (the blocking scanner's autodiscovered leg PASSes
   adapter-runtime-sniff.mjs on this side's re-run);
   core-code pack-name cleanup in six files; the
   hardened scanners installed in-tree (finding 3);
   six evidence captures refreshed. The manifest's
   base_candidate field names the R5 candidate
   against this R6 baseline; that contradiction is
   finding 6, not part of the delta.

3. DV-041's battery leg is cured at candidate
   grade. eaf_blocking_gate_scanner.py stands in
   this tree at scripts/gates/scanner/ (1,328
   lines), the first candidate tree on any line
   graded today to carry it: R1, R2, R3, and WAVE1
   carried none. This side's re-run of the in-tree
   scanner over the extracted tree with the
   candidate's tarball and READY key returns 4 of 7
   PASS (fake_fixtures, closure_and_ax_integrity at
   451 asks, release_bundle_hygiene, and
   markdown_separators PASS; ui_typographic_
   separators, no_hardcoded_pack_names, and
   autodiscovered_scanners FAIL), 1,233 blocking
   errors, reproducing Gemini's published
   blocking_scanner_report.json figure for figure.
   The typographic FAIL is the 2 js_unicode_escape
   hits the S1 audit forensically clears as
   minified react-dom regex content, not rendered
   separators; the pack-name FAIL is finding 5. The
   row stands open: it closes only on promoted
   evidence. Candidate note on DV-041.

4. This side's battery, re-run. The unified battery
   over the W2 tree stands at 1 of 5 static gates
   PASS: cp016 8 of 8 (its manifest-version leg
   PASSing, finding 1); cb0 18 of 19 (1 error, its
   identity not isolated in this act); anti-slop
   static FAIL (hardcoded_hex_outside_tokens 4 over
   a ceiling of 0, the remaining nine legs PASS);
   file line cap FAIL (the structure catalog at
   3,110 lines, RP-234 standing; the blocking
   scanner itself at 1,328 lines; the motor-t
   pack-manifest at 931); sds 24 of 30 with 14
   errors (length, portability, living_dates,
   legacy_shims, prose_length, time_ownership),
   RP-235 in a worse form than R3's 28 of 30.
   Candidate notes on RP-234 and RP-235.

5. The pack-name gate stands in substance. The
   in-tree no-hardcoded-pack-names scanner returns
   1,229 hits over 286 files on this side's re-run,
   the figure the handoff, the S1 audit, and the S3
   audit all print. The handoff's framing (the
   remaining hits primarily pack-bound data, fixture
   scripts, and schema identifiers) understates the
   set: the S1 audit's classification, which this
   side's scanner output is consistent with, places
   real leaks in core code (server/src/
   packRegistry.ts's hardcoded pack IDs, display
   names, and binary dispatch; server store
   ternaries on packId; rendered UI copy in
   SpatialModelsPanel.tsx; typed pack-specific
   properties in core interfaces), its P1-1 to
   P1-6. The pack-manifest architecture the merge
   claims stands in build.mjs and the eight
   consuming files the S3 audit names, and does not
   stand in the core, server, and UI files the P1s
   name. Filed as RP-237 in the gap register, with
   the S1 classification on its face. No seed
   comparison is needed to convict this leg: the
   candidate's own installed gate is the instrument,
   and it FAILs.

6. The manifest's identity fields contradict the
   candidate. ui_version_badge reads "v3.16.0
   (oh01-r6)" where package.json and the compiled
   face read 3.17.0-oh01-w2 (this side's grep of the
   extracted dist reads v3.17.0 (oh01-w2)); the face
   and the version agree, the manifest field is
   stale, the S1 audit's P2-2 and the S3 audit's
   S3-P2-1 concurring. base_candidate names
   OH-01-R5-CANDIDATE-2026-12-22 where
   baseline_release, the baseline tarball digest,
   and the handoff all name the R6 candidate as the
   base. The manifest's gap_register_reconciled_
   counts (483 total rows, 451 open) are the
   Gemini-side register copy's counts, against the
   canonical register's 479 all-time and 443 open
   at this pass's face: the DV-046 ground, restated
   in a manifest. Filed as DV-047 in the divergence
   register. The S3 audit's trash verification
   (the regressed register duplicate and the
   superseded scanner and schedule scripts standing
   in the folder named trash) is recorded as the
   panel's own Drive-side evidence, not re-derived
   here; its S3-P2-4 (a further register copy in
   Docs & Specs distinct from the active copy) is
   this side's own standing Drive copy under the
   sync, named as such, carrying no row.

7. The lazy-fixture leg. This candidate's fixture
   generator (scripts/gates/e2e/build_fixtures.py)
   is not any of RP-236's three generations: its
   EAF population is an explicit named-item list
   (65 items: M-31, AM-2, and SATS families with
   named assemblies, part numbers, and NSNs in
   register form), and the S3 audit's sequential
   census reads 0 hits (Component 001..065,
   EAF-PN-0001, ITM-EAF-001, the fabricated NSN
   sequence) across runtime, packs, and dist, this
   side's grep concurring (0 SYN- across packs and
   src). The sequential generated population does
   not stand in this tree. RP-236's row stands open
   against the generations it censuses; candidate
   note, no closure on candidate evidence.

8. The loaded-state data-representation family is
   EXERCISED and passes at gate form. This side's
   playwright loaded gate (the standing 31-leg form)
   ran twice over the candidate's rebuilt artifact
   with fixtures built from the candidate's own
   generator, standing at 31 of 31 PASS with 0 page
   errors and 0 console errors on both runs: the
   first candidate on this line to clear the gate
   whole, where R3 stood at 29 of 31 with L-01 and
   RC-04 failing both runs. The candidate's own
   geometry gate claims (12 of 12 runs per pack,
   285 right-edge checks, 0 clips) stand
   panel-evidenced by the READY key's note and the
   handoff, not re-derived here. No representation
   finding files from this drive; the family is
   exercised at 31 of 31, graded at gate form, not
   promoted form.

9. The three documents, graded. The S1 audit
   (FAIL, 0 P0 / 6 P1 / 4 P2): its structural leg
   verifies on this side's evidence in full
   (tarball bytes, SHA-256, DV-031 distinctness,
   both artifact digests, the DV-043 upload
   ordering); its scanner figures reproduce on this
   side's re-runs figure for figure; its P1 set is
   filed as RP-237 and its P2-2 stands inside
   DV-047. The S3 audit (PASS_WITH_P2, 4 P2): its
   hash leg verifies; its register leg runs over
   the Gemini-side register copy (483 rows, 451
   open), so its lint PASS is a statement about that
   copy, not the canonical register, the DV-046
   ground; its fixture census concurs with finding
   7; its P2-1 stands inside DV-047, its P2-2 inside
   RP-237, its P2-3 (497 legacy MT-000xx IDs; 18
   SYN- tokens inside a dev tool only) recorded as
   a panel observation carrying no row, and its
   P2-4 answered in finding 6. The DA panel over
   R6 (HOLD / FAIL): its five blocking items are
   graded against what the W2 tree shows, the R6
   tree itself not standing in this act. The
   typographic scanner item STANDS cured at
   candidate grade in the successor tree (the W2
   in-tree scanner is the five-codepoint form,
   fail-closed on zero files, in its own header and
   code); the PAR-03 en-dash item STANDS cured at
   candidate grade (0 hits, finding 2); the
   NPACK-HARDCODE-001 item stands in the reduced
   and re-instrumented form of finding 5 (14 src
   literals under the panel's instrument; 1,229
   hits under the candidate's installed gate, the
   core of them real); VER-SUFFIX-001 is
   UNVERIFIED from this act (no census of
   version-suffixed paths was run over the W2 tree;
   the panel's 390 figure stands as its own claim
   over R6); and the register split-brain item is
   the DV-046 ground, its Reports-side regressed
   copy recorded by the handoff as moved to the
   trash folder, a Drive-side act this side does
   not re-derive. No R6 claim beyond these is
   graded: the OH-01 R4, R5, R6, and WAVE2
   candidates stand as ungraded arrivals with no
   verdict of this side, and this pass does not
   backfill them.

## Dispositions

- DV-041: candidate note, the battery leg cured at
  candidate grade (the scanner in-tree, its figures
  reproduced on this side's re-run); the row stands
  open on promoted evidence.
- DV-045: candidate note (the artifacts-table form
  cured at candidate grade; the badge-field form
  stands in DV-047); the row stands open.
- DV-047 filed (the manifest's stale identity
  fields and Gemini-copy register counts).
- RP-237 filed (the pack-name gate's real core,
  server, and UI leaks, 1,229 hits under the
  candidate's own installed gate).
- RP-234 and RP-235: candidate notes (the catalog
  at 3,110 lines; sds at 24 of 30); the rows stand
  open.
- RP-236: candidate note (this candidate's
  generator stands apart from the censused
  generations); the row stands open.
- The S1 audit's FAIL and the S3 audit's
  PASS_WITH_P2: graded as above; the divergence
  between them is the pack-name leg's severity
  reading (S1's P1s against S3's P2), and this
  side's reading stands with S1's on the scanner's
  own output.
- No row closes on candidate evidence.

Repo: branch gap-register-2026-12-20,
docs/verdicts/candidates-oh01/GEMINI-CRITIC-OH01-W2-MERGE-2026-12-22.md.
