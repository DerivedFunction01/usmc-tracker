# Gemini Critic, Candidate Pass: EAF-WAVE1 Candidate, 2026-12-22

Challenge mode, the programme's declared default
for checkpoint gradings. The candidate is the
consolidated remediation plan's Wave 1 executed
against the promoted checkpoint-023 tree: no prior
candidate state stands over this line, so no delta
form applies; the change is named first in finding
2. The pass runs the owner's two added legs (the
lazy-fixture census and the closed-row-claims
re-verification) in the form the OH-01 R3 pass
(gemini-critic-oh01-r3.md) establishes.

Subject: the EAF-WAVE1 candidate, standing in
Drive folder EAF-WAVE1-CANDIDATE-2026-12-22 (ID
1idCVvxn8CdqUcgwzGg3q203KJvHO3MjJ, modified
2026-12-22T21:07:07Z), listed in full in this act:
3 items (READY_FOR_AUDIT.json, the repo tarball,
WAVE1-REMEDIATION-REPORT.md). The remediation
report also stands in Reports & Audits (ID
184YlJrfQaNOM37uUwBTOaAI-jRnYilYs); the two
standings are byte-identical. Publication name of
this verdict: GEMINI-CRITIC-WAVE1-2026-12-22.md.

## Headline

The candidate changes nothing an operator can see.
Its delta over checkpoint-023 is eight files, all
in the gate harness (one added policy scanner,
seven changed scripts, two of them comment-only
src files), and its dist is the base's byte for
byte. Its report is the most candid candidate
document of the day: it claims no register closure,
names no row beyond DV-031, and prints three FAILs
against itself. What it claims, this side verifies
in the main: the DV-031 non-equality is real, the
typographic consolidation and its self-check stand,
the policy scanner's counts reproduce exactly, and
the loaded gate's 15-of-22 FAIL total stands,
though its per-leg detail falls in part (the
motor-t load leg failed on this side's run where
the report carries motor-t as loaded). Two claims
do not stand: the blocking scanner's 5-of-5 and
4-of-5 figures rest on an instrument that stands
in neither this tree nor its base, so DV-041's
battery leg stands on this line too; and the
candidate's own battery, re-run whole, stands at 4
of 9 with an sds regression (28 of 30, riding its
own rewritten scripts) that its report does not
mention. The lazy-fixture census reads this
candidate's generator as the middle generation of
the RP-236 population (EAF Component 001..065).
No row closes on candidate evidence.

## Findings

1. The candidate form stands in part. The tarball
   stands at 4,312,440 bytes, MD5
   c375573ed9e52d92ce322d1eaa04b231, SHA-256
   50533508e5ed03e1b5e44f5a81bc7e4ea6dccfeae5ce46ddbe9596eaefaa06a5,
   946 entries: size, MD5, and SHA-256 match the
   remediation report and the READY key exactly,
   and the base tarball this side downloaded
   independently verifies at checkpoint-023's
   digest (5f1af685138f...), so the claimed
   DV-031 non-equality is real. The in-tree
   manifest's artifacts table verifies byte for
   byte on all five entries, because the artifacts
   are the base's unchanged (finding 2).
   READY_FOR_AUDIT.json stands in the folder (the
   R2 DA panel's P0 answered in the folder leg)
   and not inside the tarball; its own bytes stand
   unverifiable from this side (0-byte downloads
   by both CLI methods, the standing defect; the
   stdout capture reads 1,630 bytes against the
   listing's 1,633 and a different MD5), its
   content read and its tarball digest verified
   against the artifact itself.

2. The change, named. Against the promoted
   checkpoint-023 tree the candidate adds one file
   (scripts/gates/policy_static_scanner.py),
   removes none, and changes seven:
   scripts/typographic-separators.mjs (rewritten
   as the canonical five-codepoint scanner failing
   closed on zero files), tools/gate/scanners/
   typographic-separators.mjs (reduced to a
   forwarding shim), scripts/gates/e2e/
   build_fixtures.py (rewritten to dynamic pack
   discovery with an empty-dummy pack),
   scripts/gates/e2e/playwright_loaded_gate.mjs
   (rewritten as a parameterized N-pack suite),
   scripts/gates/run_all_gates.py (registers the
   policy and typographic gates, drops the v1
   suffix from the report schema string), and two
   comment-only src files (qrSvg.ts line 2,
   Popover.tsx line 7, en-dash to hyphen in
   comments). Every served file, both dist
   artifacts, both packs, and the evidence set are
   the base's byte for byte. The in-tree
   RELEASE-MANIFEST.json is checkpoint-023's
   finalized manifest carried unchanged
   (FINALIZED_IMMUTABLE, release_id
   checkpoint-023): DV-045's narrow form is not
   repeated (package.json stands at 3.15.0, the
   manifest's own version), and its stale-identity
   form is present, a finalized base manifest
   standing inside an unpromoted candidate whose
   own name it does not carry. Candidate note on
   DV-045.

3. The report's claims, re-verified claim by
   claim (the closed-row-claims leg). The report
   claims no register row closed or cured, and
   that posture verifies: its named identifiers
   are DV-031 alone among register rows, with a
   Wave 2 handoff queue (the C-07 tooltip leak,
   two SVG en-dashes, the NPACK and VER-SUFFIX
   items, touch targets and REL-001) that this
   side confirms still open in the tree
   (UnifiedApp.tsx line 409 still reads
   "G-C4 v3.15.0 (checkpoint-023 r5-candidate)";
   both PAR-03 SVGs stand unchanged at line 39).
   DV-031 non-equality: STANDS (finding 1).
   REL-001 (the in-tarball loaded captures
   unchanged, self-reported FAIL): STANDS as a
   failure, 6 of 6 evidence PNGs byte-identical to
   the base on this side's hashes. The typographic
   consolidation, shim, self-check, and dist scan:
   STAND (this side's runs return the self-check
   PASS in its three forms and dist PASS, 1 file,
   0 errors). The two comment en-dash patches:
   STAND (the diff is exactly those two comment
   lines). The policy scanner's printed counts
   (215 files, 2 version-suffix files, 0
   identifiers, 16 hardcoded-pack hits in 12
   files, 18 violations): STAND, reproduced
   exactly on this side's run. The fixture
   discovery and empty-dummy build: STAND as code
   and in this side's fixture build (three packs:
   eaf 65 items, motor-t 612, empty-dummy 0).
   The blocking scanner's figures (repo mode 5 of
   5 PASS, tarball mode 4 of 5 FAIL on REL-001):
   UNVERIFIABLE from the published set, finding 4.
   The loaded gate's printed FAIL (15 of 22):
   STANDS in total and FALLS in part in detail,
   finding 5.

4. DV-041's battery leg stands on this line. The
   blocking-gate scanner instrument stands nowhere
   in the WAVE1 tree and nowhere in its base tree
   (this side's find reads 0 files; the name reads
   0 hits across both trees). Its claimed results
   therefore cannot be reproduced from anything
   the candidate publishes, in the same form as at
   OH-01 R1, R2, and R3. The candidate's own
   unified battery does stand in its tree and is
   graded in finding 5; the row's closing leg (a
   gate leg published in the tree it gates) stands
   unmet on every candidate line graded today.
   Candidate note on DV-041; the row stands open.

5. This side's battery and loaded gate, re-run.
   The tree's own run_all_gates.py over the
   candidate tree returns 4 of 9 PASS: cb0 19/19,
   cp016 8/8, anti-slop static PASS, file line cap
   PASS; against them, sds FAILs at 28 of 30 with
   5 errors (portability 1, prose_length 4) where
   the base line stands at 30 of 30, a regression
   riding the candidate's own rewritten gate
   scripts and recorded nowhere in its report
   (candidate note on RP-235, the sds row, in its
   WAVE1 form); policy_static_scanner FAILs at
   the 18 violations the candidate itself reports;
   typographic_separators FAILs at 2 on the full
   repo (the PAR-03 SVG en-dashes the candidate
   itself carries in its Wave 2 queue); and the
   in-runner Playwright legs failed on this act's
   Chromium-revision environment only, which is
   recorded as this act's environment, not the
   candidate's. The loaded family is EXERCISED
   standalone through the candidate's own rewritten
   gate: 15 of 22 legs PASS, 0 page errors, 0
   console errors. Its failing legs: the C-07
   provenance string on four legs (the line-409
   tooltip, the base's standing text), sub-44
   touch targets on three (eaf 21, motor-t 26,
   empty-dummy 5), and the motor-t load leg itself
   (the pack pill never left "No inventory pack."
   against an expected 612 items), where the
   candidate's report carries motor-t as loaded
   and reads the eaf touch count at 23 against
   this side's 21. The empty-dummy pack loads
   clean and honest. Two form facts stand on the
   record: the rewritten gate carries 22 legs
   against the base gate's 31, so the candidate's
   harness grades fewer legs than the harness it
   replaces; and its FAIL is the headline its own
   report prints, which is why the total stands.

6. The lazy-fixture leg. The packs carry no lazy
   population in either tree (packs/eaf holds no
   inventory seed; the motor-t seed is
   register-grade content, byte-identical here).
   The candidate's rewritten fixture generator is
   the census's middle generation: build_generic_
   sample emits 65 rows at EAF Component 001..065,
   ITM-EAF-001..065, PN-EAF-0001..0065, every name,
   ID, and part number in the sequential generated
   form, the single kit KIT-EAF-A, against the
   base generator's Synthetic Component /
   ITM-SYN / SYN-PN form and the OH-01 R3
   generator's EAF Gear Component form. The
   relabel cures the §5D label; the substance is
   the RP-236 population, filed in the OH-01 R3
   pass with the three-generation census on its
   face. No separate row files here.

## Dispositions

- The report's verified claims (DV-031
  non-equality, the typographic consolidation,
  the comment patches, the policy counts, the
  fixture build): stand at candidate grade; the
  harness work is real and its self-reported
  FAILs are accurate.
- The blocking scanner's 5-of-5 and 4-of-5
  figures: unverifiable from the published set;
  DV-041's battery leg stands, candidate note
  filed.
- DV-045: candidate note (the stale-identity
  form); the row stands open.
- RP-235: candidate note (the sds regression in
  its WAVE1 form); the row stands open.
- The loaded gate's per-leg detail: falls in
  part (the motor-t load leg, the eaf touch
  count); its FAIL total stands.
- No row closes on candidate evidence.

Repo: branch gap-register-2026-12-20,
docs/verdicts/candidates-waves/GEMINI-CRITIC-WAVE1-2026-12-22.md.
