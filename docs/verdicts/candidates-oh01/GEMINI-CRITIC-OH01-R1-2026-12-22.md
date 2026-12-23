# Gemini Critic, Candidate Pass: OH-01 R1 Candidate, 2026-12-22

Challenge mode, the programme's declared default for
checkpoint gradings. Graded as the first candidate of
the OH-01 line (the overhaul plan's step OH-01, the
directory contract carried from IP-8), against its
named base, checkpoint-021.

Subject: the OH-01 R1 candidate, standing in Drive
folder OH-01-R1-CANDIDATE-2026-12-22 (ID
1CBZECXsr9gxDxDoLekrz8pIVckptFeCH, modified
2026-12-22T20:26:26Z), listed in full in this act:
7 items (candidate manifest, repo tarball, gap
register lint report, two scanner reports, the
blocking gate scanner, and Gemini's proposed gap
register copy). Publication name of this verdict:
GEMINI-CRITIC-OH01-R1-2026-12-22.md.

## Headline

The candidate is the checkpoint-021 promoted tree
plus a clean, exactly bounded OH-01 delta of ten
entries, and the delta's core claim verifies in
source: one model home stands at src/models (eight
files), the four legacy type files stand as
three-line re-export shims to it, the OH-01 specs
and the import-boundary gate stand in the tree, and
this side's re-run of that gate returns PASS (63
files scanned, 0 violations), as the candidate
claims. Against that, the candidate stands on a
base two checkpoints behind the standing tip: its
tree carries checkpoint-021's standing defects
whole (the SYN- identifier class at 62 hits in
packs/motor-t and 17 in the pack generator, the
RP-233 ground; the API wrapper comment at G-C4
v3.9.0, the DV-042 ground; the FL-01 string in its
pre-cure "synthetic" form), its in-tree manifest is
checkpoint-021's finalized manifest against a
package version of 3.16.0-oh01-r1, and this side's
scanner battery over its tree stands at 2 of 5
static gates PASS, not 5 of 5: the manifest-version
leg, the line-cap leg (the new structure catalog at
3,110 lines), and the sds leg (28 of 30) all fail on
the OH-01 delta itself. Its three JSON reports
reached this side as 0-byte Drive downloads, so its
lint and scanner claims stand unverifiable from
this side's own read. The loaded-state
data-representation family is EXERCISED (finding
7). No row closes on candidate evidence.

## Findings

1. The candidate form stands in part, and manifest
   verification passes in its tarball leg only. The
   tarball stands at 4,314,706 bytes, MD5
   a5d61a89e08e7ffa5af1828523fc1eb2, SHA-256
   7bcbfca28971d6e401e475a62929945538512a350b18fb0883e3e5be1203be25,
   1,103 entries, matching the Drive listing byte
   for byte. The folder's standalone candidate
   manifest (RELEASE-MANIFEST-OH01-R1.json, 1,948
   bytes on Drive) downloaded as a 0-byte file
   through the Drive CLI, as did all three JSON
   reports (finding 6); its contents stand
   unverifiable from this side's own read. The
   tree's in-tree RELEASE-MANIFEST.json is not the
   candidate's: it is checkpoint-021's finalized
   manifest (release_id
   EAF-RELEASE-20261222-R21-checkpoint-021, version
   3.13.0, FINALIZED_IMMUTABLE), standing against
   package.json version 3.16.0-oh01-r1. Its
   artifacts table verifies byte for byte against
   the extracted tree on all five entries, which
   proves the served artifacts are checkpoint-021's
   unchanged, not that a candidate manifest stands.
   The form defect is filed as DV-045 (finding 5).

2. The delta over checkpoint-021, named. Ten tree
   entries differ from the promoted checkpoint-021
   tree, in these classes and no others: src/models
   new (eight files: adapterTypes, ioTypes,
   locateRoute, mediaHotspotV1, structureFamilyV1,
   themeTypes, waveATypes, and the barrel index);
   the four legacy type files (src/adapters/types.ts,
   src/core/waveA/types.ts,
   src/themes/g-c4-unified/types.ts,
   src/themes/g-c4-unified/io/ioTypes.ts) replaced
   by re-export shims to src/models; specs/oh01 new
   (the media-hotspot and structure-family schemas,
   the media manifest, and the structure catalog:
   35 families, 40 sizing variants, 15 finish
   variants, verified against the catalog's own
   summary); tools/gate/scanners/
   oh01-import-boundary-gate.mjs new;
   docs/OH-01-LAYER-BOUNDARIES.md new (its face
   naming checkpoint-021 at 56d36d2 as the baseline
   reference, correctly); docs/
   BOUNDED-DISCOVERY-PERSONAS.md standing (absent
   from the checkpoint-021 deploy copy, carried in
   the promoted tree's line); and package.json
   (version 3.16.0-oh01-r1, the scan:boundaries and
   test:boundaries scripts added). No served
   component, pack, or dist file differs: the delta
   is type-level and contract-level, and the built
   artifacts are the base's byte for byte, which is
   consistent with a types-only change and is
   recorded as such, not as a defect.

3. The S1 to S5 foundation claims, graded. The
   single model home stands in source (finding 2),
   and the only importers of src/models outside the
   barrel are the four shims themselves: no served
   code imports the new home directly yet, so the
   contract stands as a foundation, not as a
   migration. The #/locate deep-link claim stands
   at the same grade: src/models/locateRoute.ts
   defines the bound routing interface as a leaf
   type contract, and no theme or app file imports
   it; the served face's routing is the base's,
   unchanged. MediaHotspotV1 and StructureFamilyV1
   stand as type and schema artifacts in src/models
   and specs/oh01, with no served surface consuming
   them in this tree. The import-boundary gate
   claim verifies whole on this side's re-run: PASS,
   63 files scanned, 0 violations, the candidate's
   own figures. These claims stand at candidate
   grade; the overhaul plan's OH-01 step is taken
   up by this candidate, not landed.

4. The base's standing defects stand carried, at
   candidate grade. Attack (seed: the registers'
   own closing legs): RP-233's cure does not stand
   in this tree: this side's grep reads 62 SYN-
   hits in packs/motor-t and 17 in
   scripts/generate-motor-t-pack.py, the class as
   it stood at checkpoint-021; the word "synthetic"
   stands in packs and src, among it the FL-01
   instance at src/themes/g-c4-unified/charts.tsx
   line 447 ("no synthetic OH/REQ ratio is
   plotted", the pre-cure form the FL rows record).
   DV-042's ground stands in this tree: api/
   index.ts opens at G-C4 v3.9.0 against the
   candidate's own 3.16.0-oh01-r1. Both rows closed
   on checkpoint-023 promoted evidence in pass 14;
   neither reopens on a parallel candidate line,
   and both carry candidate notes recording that
   this line does not carry their cures. DV-041's
   battery leg stands for this line as for the
   checkpoint line: the candidate's blocking gate
   scanner (a 936-line, seven-gate instrument,
   read in this act) stands in the candidate's
   folder, not in its tree, and no dom geometry
   instrument stands in the tree either.

5. New rows filed on this candidate. DV-045: the
   candidate tree's in-tree manifest is its base
   checkpoint's finalized manifest, its package
   version standing against it, and this side's
   cp016 static leg (manifest_version_matches_
   release) FAILs on the tree in consequence; the
   DV-034 class in its candidate form. RP-234: the
   line-cap leg FAILs on the delta's own catalog,
   specs/oh01/structure_catalog_v1.json at 3,110
   lines against the 800 cap. RP-235: the sds
   scanner leg stands at 28 of 30 over this tree
   (living_dates FAIL, 1 error; prose_length FAIL,
   1 error) where the base line stands at 30 of 30;
   the failures ride the OH-01 additions. All three
   rows stand open; their cure forms and prices
   stand on their register faces.

6. Gemini's proposed gap register copy and its
   lint claims, graded. The copy (364,831 bytes,
   MD5 af857d0fa363d4fdd4f07c960b624868, verified
   against the Drive listing) is NOT adopted, on
   three grounds this side verified by direct
   comparison against the home canonical register
   (136 unified-diff lines, no row added or
   dropped: this side's table-format parse reads
   454 rows in both copies, states open 430,
   closed-verified 18, implemented-unverified 6 in
   both). First, it renames the pass-11
   closed-verified set RP-128 to RP-132 to
   RP-128-P11 to RP-132-P11, retaining the
   alternatives-census set as RP-128 to RP-132:
   that is the disambiguation log's first option,
   taken against the registrar decision standing
   from pass 14 (no renumber), which no candidate
   act can overrule; the collision therefore
   stands uncured in the canonical register, its
   cure awaiting the registrar form, not a
   candidate copy. Second, its count reconciliation
   restates the standing counts to a partial parse:
   its final face reads 480 items (open 440,
   implemented-unverified 6, closed-verified 18,
   closed-other 3, whole 467), where closed-verified
   18 counts only the table-format rows and drops
   the eleven closed-verified standing in the
   register's other sections (the canonical
   pass-14 face: 475 items, closed-verified 29,
   implemented-unverified 7, open 439); adopting it
   would falsify the register's state counts while
   curing its arithmetic. Third, it cures the two
   historical footer regressions by rewriting
   historical maintenance footers in place
   (the pass-13 footer 456 to 465, a later footer
   474 to 478, the r4 and r5 footers 475 to 479),
   against the register's append-only maintenance
   form. What verifies in the copy: the four alias
   annotations it inserts (DA-CP018 mapped to
   DV-034, DA-CP20R2-01 to RP-132-P11,
   DA-SPEC-20261222-01 to RP-231, DA-CP21F-01 to
   DV-033) stand as annotations, three of four
   mapping to rows this side's records support,
   the RP-132-P11 mapping riding the rejected
   rename; and the FL-01 to FL-04 rows stand
   untouched in the copy (13 FL mentions, identical
   to home), so no footer drop stands in the
   register copy. The lint report itself
   (gap_register_lint_report.json) reached this
   side as a 0-byte download, so the lint's own
   figures stand unverifiable beyond what the
   copy's face and this side's comparison establish.
   The REG-COUNTS and unmapped-alias items of the
   DA register audit therefore stand open, their
   candidate-grade attempt recorded here.

7. This side's scanner and loaded gate, re-run.
   The unified battery over the candidate tree
   stands at 2 of 5 static gates PASS (cb0 19/19,
   anti-slop static PASS; cp016 7/8 with the
   manifest-version leg failing, finding 5; line
   cap FAIL, finding 5; sds 28/30, finding 5), not
   the 5 of 5 the checkpoint line carries. The
   loaded-state data-representation family is
   EXERCISED: this side's playwright loaded gate
   (the tree's own cp021-era instrument, run with
   fixtures built from the candidate's packs, eaf
   65 items, motor-t 612) stands at 29 of 31 PASS
   with 0 page errors and 0 console errors; the
   two failing legs are L-01 (the EAF pack-load
   pill reading "Embedded assets active | No
   inventory pack" at the load leg) and RC-04 (a
   rapid-route click timeout at 12 clicks). The
   served face under drive is checkpoint-021's
   byte-identical dist, so no representation
   finding files from this drive against the
   delta; the L-01 and RC-04 legs are recorded as
   they stand, graded again on the R2 candidate's
   newer instrument in its own pass, where each
   leg fails once and passes once across two runs
   and reads as a timing flake of the drive, not
   a property of either candidate's delta.

## Dispositions

- OH-01 S1 to S5 foundation (model home, shims,
  specs, boundary gate): stands at candidate
  grade; the boundary-gate figure verified on
  this side's re-run.
- The #/locate routing and MediaHotspotV1 /
  StructureFamilyV1 claims: stand at candidate
  grade as contracts; no served consumption
  stands in this tree.
- RP-233, DV-042, FL-01: candidate notes (the
  cures do not stand on this line; the rows'
  states rest on checkpoint-023 promoted
  evidence and do not move).
- DV-041: battery leg stands for this line (the
  seven-gate instrument in the folder, not the
  tree).
- DV-045, RP-234, RP-235: filed open in this act.
- The proposed gap register copy: not adopted
  (the RP-128-P11 rename against the standing
  registrar decision; the count restatement to a
  partial parse; historical footers rewritten).
  The RP-128 to RP-132 collision, REG-COUNTS, and
  the unmapped-alias items stand open.
- No row closes on candidate evidence.

Repo: branch gap-register-2026-12-20,
docs/verdicts/candidates-oh01/GEMINI-CRITIC-OH01-R1-2026-12-22.md.
