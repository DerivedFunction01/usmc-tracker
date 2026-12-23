# Gemini Critic, Candidate Pass: Unified-Kit Wave 4 Candidate, 2026-12-22

Challenge mode, the programme's declared default for
checkpoint gradings. Graded as a delta over its base,
the UNIFIED-KIT-WAVE3-R1 candidate, the change named
first.

Subject: the UNIFIED-KIT-WAVE4 candidate, standing in
Drive Releases folder UNIFIED-KIT-WAVE4-CANDIDATE-
2026-12-22 (ID 1TK_uhYX3L1y4OXu01vWwOZ5OSnfDofV7,
modified 2026-12-23T00:48:21Z): the built tarball,
READY_FOR_AUDIT.json, WAVE4-CONSOLIDATION-REPORT.md,
no-raw-native-ui-after.json, the two dom-geometry
files, wave4_dom_checks.json, and the screenshots
subfolder (20 PNGs). Also graded in this act, as
documents: WAVE4-S1-STRUCTURAL-AUDIT.md (ID
1HYtu72AmmGfGmUYiidYnhf2CfNnUj08M, Reports & Audits),
and the WAVE3-R1 panel set standing ungraded from
the previous run (S1-VERDICT-UNIFIED-KIT-WAVE3-R1
1JNU5TYu6g3cxes3MJeJCMOdx1sJjmO-8,
DEVILS-ADVOCATE-CRITIC-WAVE3-R1
1gojQrp1wsOaEm-hbXz1bDWPKgZlHO1Us,
S3-WAVE3-R1-ARCHITECTURE-AUDIT
1kyAnWlUH8Ev7GstiG6_YY60TS9V4gB1m,
UNIFIED-KIT-WAVE3-R1-S2-BLIND-AUDIT
1ALOUepRasD6x6Km2wxv4dQ9eNpB-ohRk, all Reports &
Audits, 2026-12-23T00:33-00:38Z).
Publication name of this verdict:
GEMINI-CRITIC-UNIFIED-KIT-WAVE4-2026-12-22.md.

## Headline

The delta over its base, named first: wave 4 closes
the WAVE3-R1 S3 panel's heat-tile P1 and two P2s,
answers the Devil's Advocate UI-BAN-PIPE and the
844x390 media toolbar clip, and migrates 11 tables,
4 key-value tables, and 3 headers onto three new kit
primitives, layout warnings falling 24 to 6. Its own
S1 panel PASSes it (0 P1, 3 P2). This side's battery
stands at 0 of 5, the anti-slop leg back at 17
findings, the line-cap violations up to 9, and the
sds errors at 21, the chain's highest. And the
loaded drive crashes on this tree as on the Wave A
tree: the Packs drawer's scrim intercepts pointer
events and the drawer does not dismiss, so the data
representation family stands UNEXERCISED, never
passed (RP-243). No row closes on candidate
evidence.

## Findings

1. The READY record verifies; the in-tree manifest
   does not. The tarball stands at 4,005,476 bytes,
   MD5 11b871c6dbbc31e53186b9074b552e9d against the
   Drive listing, SHA-256
   ed7cebf746004c1a71120d22fffd499a7a650f78d2f9ad93d7818ffc4516c020,
   matching READY. READY's artifact digests verify
   byte for byte against the extracted tree (offline
   2,499,904 bytes at 008943ba28de6db7...,
   hosted 2,506,583 bytes at 566ae13436886869...).
   The in-tree RELEASE-MANIFEST.json is the WRAPUP
   candidate's verbatim for the sixth candidate
   running, its digests failing against this tree.
   Note filed on DV-045.

2. The loaded drive crashes; the representation
   family is unexercised (functional and data
   representation families). This side's Playwright
   loaded gate, byte-identical to the wave 3 pass's
   script, times out at the Packs button: the
   bi-drawer-scrim (aria-hidden) intercepts pointer
   events, the drawer standing open, and the gate
   dies at its RC-02 reopen attempt with no report
   written, exactly as on the Wave A tree. The
   candidate's own evidence (20 loaded screenshots,
   its dom-geometry and wave4_dom_checks PASSes) is
   the builder's, not this side's drive: the family
   records UNEXERCISED, never passed. Filed as
   RP-243, shared with the Wave A pass.

3. The R1 panel division is the base's grade, and
   wave 4 answers its P1s at candidate grade. Over
   WAVE3-R1: S1 PASS_WITH_MINOR_P2_NOTES (3 P2);
   S2 PASS_WITH_MINOR_P2_NOTES (2 P2), closing the
   wave 3 media stacking item (S2-P1-01) live, a
   note on RP-242, whose closing leg remains a
   promoted tree; S3 CONDITIONAL PASS (1 P1, the
   heat-tile cascade, S3-W3R1-P1-1); the Devil's
   Advocate FAIL / HOLD (the 407-hit pack-name
   scanner form, the rendered pipe separators
   UI-BAN-PIPE, the 844x390 media toolbar clip, and
   8 EAF-only screenshots). Wave 4's report closes
   the S3 P1 and P2s, UI-BAN-PIPE, and the toolbar
   clip at candidate grade, and carries 20
   cross-pack screenshots against the DA's parity
   finding. None of it closes a row here: the
   closings are the builder's and its panels', read
   against this side's battery and drive below.

4. This side's unified battery stands at 0 of 5:
   cb0 18 of 19 (structure_hygiene); cp016 7 of 8
   (backend_db_security, 1 finding); anti-slop FAIL
   at 17 findings, back at wave 3's count after the
   Wave A tree's PASS at 9; the line cap at 9
   violations (the catalog at 3,110, RP-234; the
   blocking scanner at 1,328, RP-239; gc4-11 at
   1,129 among them, RP-241's consolidated mass);
   sds at 24 of 30 with 21 errors, the chain's
   highest (RP-235: the count has risen at every
   wave since WRAPUP's 14, the Wave A tree's 17
   standing as the only fall). The candidate's own
   gate table reads PASS on every leg it runs; the
   two batteries' divergence is itself the standing
   DV-041 ground. Notes filed.

5. The table consolidation stands at candidate
   grade (shell and surface apparatus family). The
   three primitives (DataTable, KeyValueTable,
   SectionHeader) and the migration counts (11, 4,
   3; 6 specialized tables kept) are stated in the
   report and consistent with the tree; the layout
   warning fall (24 to 6) is the builder's scanner's
   figure, reproduced in its no-raw-native-ui file.
   RP-240's and RP-241's closing legs remain
   promoted-tree censuses. Notes filed on RP-241.

## Register acts in this pass

RP-243 filed open (shared with the Wave A pass).
Notes filed on DV-045, RP-234, RP-235, RP-239,
RP-241, RP-242. No row closes on candidate
evidence.

## Asks

A successor whose Packs drawer dismisses under the
standing drive, so the representation family can be
exercised at all; the anti-slop and sds counts
answered item by item; and a candidate whose
in-tree manifest is its own.
