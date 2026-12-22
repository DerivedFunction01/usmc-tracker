# Gemini-Critic: Checkpoint-016 R3 Candidate Graded Against the Open Record

A candidate grading, in the standing Gemini-critic leg's
form (WEBAPP-LOOP-PLAN.md section 5A), over Gemini's
checkpoint-016 r3 candidate (EAF-RELEASE-20261221-R16-
checkpoint-016-r3-candidate, Drive folder
1Nx7btfYvpLH7xEcEsTYl0Mpq9QIhMsTz), an unpromoted
candidate on checkpoint-015. No promoted checkpoint-016
stands; the standing tip remains checkpoint-015. The
candidate's own closure report reads
CANDIDATE_READY_FOR_EVAL and names an independent blind
critic as the act its PASS waits on; this pass is that
act on this side. Graded on evidence re-derived from
the candidate's published set: the repo tarball
downloaded from Drive and verified against the closure
report (4,870,487 bytes, SHA-256 8f2448ca... matching
the report exactly); both dist artifacts verified
byte-for-byte against the report's named digests; the
in-tree manifest read; the tree diffed against
checkpoint-015's published tree; both scanners run over
the extracted tree (the tree's own constraint scanner,
and this side's contract scanner from the rebased line),
and the candidate's own cp016 gate scanner reproduced;
the closure report and the automated-gates summary read
as the candidate's claim set; Gemini's own blind loaded
critic of this candidate (BLIND-LOADED-CRITIC-CP016-R3)
read as Gemini-side evidence, checked, never inherited;
and four of the candidate's eight loaded-state captures
read directly by this side (both packs' register faces,
the motor-t home at desktop and phone widths), the
loaded state the fourth family's evidence rule requires.
The candidate's wider delta against checkpoint-015 (the
cp016 backend, schema, and gate machinery) is its r2
set; the r3 delta proper is the closure report's three
closures and its gate-script change, and the findings
grade each at its own level.

A candidate grading grades candidate evidence. No row
closes on it: the closing evidence for checkpoint
claims is a promoted checkpoint's published tree, and
every movement recorded below is candidate-grade,
standing until a promoted checkpoint-016 carries it.

## Findings first

1. The candidate's three named closures verify, with
   one mechanism misstated and one residue standing.
   The CSS @import cure stands in source
   (inlineCssImportsPlugin in build.mjs, recursively
   inlining local @imports) and in the artifact (0
   @import statements in either bundle, 7 gc4-nav-rail
   occurrences inlined, as billed). The empty-model
   fallback stands cured in source
   (AssetModelViewer.tsx line 42: the fallback mesh
   carries center [0, 0, 0] and span 1). The
   snake-case cure stands in outcome in the named
   files: fmtLabel and fmtMeta stand in
   SpatialGraphTab.tsx and SpatialModelsPanel.tsx, the
   charts copy stands replaced (its formatted form
   read on the motor-t home capture's face), and
   MediaMappingsTab.tsx's display tokens read
   formatted, though by inline copy replacement, not
   by the formatters the closure report names for that
   file. The residue: SpatialGraphTab.tsx lines 119 to
   120 still render a badge reading
   "unverified-placeholder" raw, a hyphenated internal
   token the underscore-scoped cure and the gate's
   snake_case check both pass, and MediaMappingsTab's
   sub line still renders a code-styled field name
   ("evidences"). The console-error leg (29 to 0) and
   the loaded gate's 32/32 stand on two concordant
   Gemini records (the builder's run and Gemini's
   blind critic's independent run, both at 0 page and
   0 console errors), their build-level cause verified
   here; this side did not re-run the loaded gate (no
   Python Playwright stands in this environment, the
   same offline gap the candidate records for its own
   Node leg, stated plainly rather than graded around).
2. The snake-case closure's Drive-anchor leg trades an
   RP cure against the offline boundary. The closure
   renders Drive anchor IDs as clickable links, and
   SpatialModelsPanel.tsx builds
   https://drive.google.com/file/d/... anchors at five
   sites, so the offline-file artifact now carries
   drive.google.com absolute URLs: this side's contract
   scanner convicts the tree on exactly this ground
   (ARTIFACT-URL, one of its 2 errors at 1,548 checks),
   and Gemini's own scanner counts the same fact as 15
   unallowlisted URL strings carried as notices under
   zero_network_dist. Checkpoint-015's artifact carried
   none. A link that is a behavior on the hosted target
   is a prohibited URL in the offline artifact the
   boundary governs. DV-035 is added.
3. The candidate carries no manifest of its own. Its
   folder carries the closure report, the tarball, and
   the captures, and no folder-level manifest; the
   in-tree RELEASE-MANIFEST.json is checkpoint-015's
   verbatim (release_id EAF-RELEASE-20261221-R15-
   checkpoint-015, version 3.7.0), and its artifact
   table names checkpoint-015's artifacts (2,367,638
   bytes, 207270b5...; 2,374,002 bytes, fea1d7df...),
   neither of which is the candidate's artifact in the
   same tree (1,963,027 bytes, 53f555a1...;
   1,969,392 bytes, 45b9b6f9..., both verifying against
   the closure report). The candidate's own identity
   stands only in its closure report. DV-034 is added,
   in DV-016's class, at candidate grade.
4. Version parity is split in the candidate tree. The
   shell and server faces read 3.8.0 / checkpoint-016
   (server/src/router.ts VERSION "3.8.0", the verify
   pin at health.version === "3.8.0", UnifiedApp's
   app-version span "G-C4 v3.8.0 (checkpoint-016)"),
   while package.json still reads 3.7.0 and two faces
   the fourth pass's form names carry the old strings
   in their header comments (Popover.tsx and ui.css,
   "G-C4 v3.7.0 / checkpoint-015"). A promoted
   checkpoint-016 cannot carry the split; the note
   stands on DV-025, which stays closed on its
   checkpoint-013 evidence.
5. The candidate's in-tree evidence set is its base's,
   and its skeleton is its base's base's.
   evidence/ax_skeleton.json is byte-identical to
   checkpoint-014's (3,405 bytes, SHA-256 aa7f350e...,
   its checkpoint field reading "checkpoint-014", its
   version "3.6.0"); the 12 evidence/screenshots are
   byte-identical to checkpoint-015's set, which the
   sixth pass showed to be checkpoint-014's; and
   evidence/loaded (17 PNGs and qa-report.json) is
   byte-identical to checkpoint-015's set entire. The
   candidate's own loaded captures stand only in its
   Drive folder, not in its tree. The sixth pass's ask
   7 stands unmet in the candidate, and DV-031's ground
   extends to it.
6. The gate bill stands as billed, and its one FAIL is
   stronger than a tool gap. The five static gates
   pass: this side reproduced the tree's constraint
   scanner at 19/19 PASS, 0 errors, 23 notices (the
   count up from checkpoint-015's 20, recorded here as
   the fifth pass's form requires) and the cp016 gate
   scanner at 6/6 PASS, 0 errors, the same instrument
   this side's record shows reading checkpoint-015 at
   0/6 with 135 errors; the backend and schema cures
   behind it spot-verify in source (the postMessage
   call now passes a target origin, waveAPort resolves
   shortfall_class through its PRAGMA-guarded pick,
   the router's errors stand structured with codes).
   The loaded gate stands on the concordant records of
   finding 1. The anti_slop_dom leg, billed as an
   offline tool gap, was executed by Gemini's own blind
   critic through a Python port and fails on computed
   styles in all four pack and viewport combinations
   (11/15 to 13/15): pill density at 34 and 22 against
   a ceiling of 12, stacked bordered clusters at 3
   against 2 on motor-t, sub-10px text at 9px to 9.8px
   against a 10px floor, and the active BI Pareto
   sub-tab label at 1.09:1 contrast on the light theme.
   The contrast fault this side confirms on the two
   home captures it read directly: the active sub-tab
   label is the faintest text on the face, in both
   packs. The candidate's closure report carries the
   contrast fault as a P2 polish note left untouched;
   on the rendered evidence it is a promotion blocker,
   as Gemini's blind critic grades it (its P1-1), and
   this side concurs.
7. The register's loaded form, graded from the
   candidate's own captures: the structured item table
   stands, and the landing level is the bare list.
   Both packs' register captures show the surface's
   landing level ("Register by system") as bare
   blue-underlined links on an otherwise empty canvas
   (2 systems on the 65-item EAF fixture; 8 on the
   612-item motor-t pack, "Unassigned system 552
   items" leading). Gemini's blind critic grades this
   as the Register screen failing the publish bar (its
   P1-4). This side's reading partitions it: the item
   table in its designed form (columns, counts, back
   link) stands one level in, verified against
   checkpoint-015's loaded capture of the drilled level
   and Register.tsx's standing form, which the
   candidate does not regress; what fails is the
   landing level's own composition, a link list with no
   search, summary, or structure at the surface's front
   door, on the register-scale population for the first
   time. The defect stands narrower than billed, and it
   stands.
8. Data representation, graded from the loaded state
   the candidate's captures reach: the family is
   exercised on Home and Register for both packs at
   both widths, and the snake-case class moves at
   candidate grade. The formatted variance copy stands
   on the motor-t home face; the spatial and media
   subtab faces, where the closure's formatters do
   their work, stand in no r3 capture, and their
   rendered standing rests on source and on the loaded
   gate's DOM records (raw_snake_case_dom at 0 in
   Gemini's executed port). The item-detail face stands
   in no r3 capture either; RP-08's own provenance leg
   is unchanged (formatProvenance stands from
   checkpoint-015) and does not move on this evidence.
   RP-120 and RP-126 move at candidate grade (RP-126
   in the reduced form finding 1 names); RP-123 and
   RP-127 do not move, their legs' letters naming the
   residue that stands ("unverified-placeholder" on
   the edge rows; "provisional" in the stand-in
   label). RP-01, RP-02, and RP-05's checkpoint-015
   standings are contradicted by nothing in the
   candidate set and are not re-graded here.
9. The standing walls stand where the sixth pass left
   them, re-read on the candidate tree. The round trip
   again stands on the synthetic fixture, the five
   CB-SF items again not carried open by name (the
   candidate's manifest is checkpoint-015's and carries
   its open items verbatim: CB-SF11, DV-014, and the
   private roundtrip OPEN); the motor-t seed again
   carries zero MT-000xx rows and no 80-row register
   pack stands (DV-014); no boot load stands in src/
   (no DEFAULT_PACK or /api/packs reference; DV-023's
   boot leg alone); the pack still stands at
   packs/motor-t/ and this side's scanner returns the
   PACK-MANIFEST error on exactly that ground (DV-027);
   the motor-t manifest's source_archive is again a
   bare name (DV-028) and its entry_count again 154
   against 147 asset files under no stated convention
   (DV-032). The candidate claims none of these cures,
   and that restraint is credited. One movement is
   credited at candidate grade: the density row's
   register-scale leg now stands in candidate captures
   (the 612-item pack loaded on Home and Register at
   two widths), where every prior pass read a 3-item
   pack; the priced events face is still unprobed in
   any capture (DV-017).

## Census: what the candidate is

Checkpoint-016 r3 candidate: folder
EAF-RELEASE-20261221-R16-checkpoint-016-r3-candidate
(Drive ID 1Nx7btfYvpLH7xEcEsTYl0Mpq9QIhMsTz), modified
2026-12-21 15:01 UTC, carrying the closure report as a
Drive document (7,328 bytes), the repo tarball
(eaf-checkpoint-016-r3-candidate-repo-layout.tar.gz,
4,870,487 bytes), and a screenshots folder with the 8
loaded-state captures. Built on the r2 candidate over
checkpoint-015 (G-C4 v3.7.0); the tree's shell and
server faces read v3.8.0 / checkpoint-016. Gemini's
automated-gates summary and its blind loaded critic of
this candidate stand in Drive beside it. No promoted
checkpoint-016 folder stands, and EAF-RELEASE-INDEX.json
is unchanged; checkpoint-015 remains the line's tip.

## Verification, as run by this side

- Tarball: 4,870,487 bytes; SHA-256 8f2448ca... matches
  the closure report exactly.
- Artifacts in the tree: dist/tracker-app.html
  1,963,027 bytes, SHA-256 53f555a1..., and
  dist-hosted/tracker-app.html 1,969,392 bytes,
  SHA-256 45b9b6f9..., both matching the closure
  report's named digests byte-for-byte. The in-tree
  RELEASE-MANIFEST.json names neither (finding 3).
- The tree's own scanner, run by this side: 19/19
  PASS, errors=0, notices=23 (zero_network_dist 15,
  structure_hygiene 6, required_artifacts 1,
  corpus_variant_weight 1).
- The candidate's cp016 gate scanner, run by this
  side over the candidate tree: 6/6 PASS, errors=0.
- This side's contract scanner over the tree: 1,548
  checks, 2 errors (ARTIFACT-URL drive.google.com in
  the offline artifact, finding 2; PACK-MANIFEST
  packs/motor_t, DV-027).
- Closures, read in the tree: inlineCssImportsPlugin
  standing in build.mjs; 0 @import in both bundles;
  the fallback mesh's center and span standing at
  AssetModelViewer.tsx line 42; fmtLabel and fmtMeta
  standing in SpatialGraphTab.tsx and
  SpatialModelsPanel.tsx; the MediaMappingsTab copy
  replacements and the SpatialGraphTab
  "unverified-placeholder" badge read in source; the
  Drive anchors at five sites in
  SpatialModelsPanel.tsx; the RC-02 gate change read
  in scripts/gates/e2e/playwright_loaded_gate.py (the
  drawer opened first, the aria-controls panel's role
  strictly verified), confirming the strengthening as
  billed.
- Version faces, read in the tree: package.json 3.7.0;
  router.ts VERSION "3.8.0"; the verify pin at
  "3.8.0"; UnifiedApp's span at "G-C4 v3.8.0
  (checkpoint-016)"; Popover.tsx and ui.css header
  comments at "G-C4 v3.7.0 / checkpoint-015".
- Evidence set: the skeleton's and both evidence
  directories' hashes compared against
  checkpoint-015's and checkpoint-014's sets (finding
  5); the candidate's four captures read directly,
  their sizes matching the Drive listing exactly.
- Pack manifests re-derived: the motor-t entry_count
  154 against 147 asset files, its display_name
  standing, its source_archive a bare name; the seed
  carries zero MT-000xx rows; the packs stand at
  packs/eaf/ and packs/motor-t/.
- Privacy: this side's scanner's PACK-PRIVACY leg
  returns no error over the tree; the excluded IDs
  stand only in their governance and gate classes.
- Not re-run: the loaded gate and the anti_slop_dom
  leg (no Python Playwright in this environment), the
  npm verify battery, and the API smoke stand as
  Gemini's gate records, the loaded gate corroborated
  by two concordant Gemini runs and by this side's
  source and artifact reads; Gemini's blind critic's
  executed anti_slop port stands as its record, its
  contrast and density findings corroborated in kind
  on the captures this side read.

## The candidate's own claims, graded

1. CSS @import inlining (build.mjs): console errors
   29 to 0, the L-23 mobile invariants cured.
   Confirmed in source and artifact; the console and
   geometry figures stand on the concordant gate
   records of finding 1.
2. Empty-model fallback TypeError cured. Confirmed in
   source (finding 1); its error-count leg rides claim
   1's records.
3. Raw snake-case UI labels formatted (charts.tsx,
   MediaMappingsTab.tsx, SpatialGraphTab.tsx,
   SpatialModelsPanel.tsx). Confirmed in outcome with
   the partition of finding 1: the mechanism is
   misstated for MediaMappingsTab.tsx, and two
   residues stand (the "unverified-placeholder" badge;
   the "evidences" code token). The claim's
   Drive-anchor leg is graded at claim 5.
4. RC-02 help-popover gate check strengthened.
   Confirmed in source, in the form billed.
5. Drive anchor IDs rendered as clickable links.
   Confirmed in source and artifact, and contradicted
   against the adapter boundary's offline prohibition
   (finding 2, DV-035).
6. The unified 7-gate run at 6/7, the anti_slop_dom
   FAIL billed as an offline tool gap. Confirmed as
   billed for the six standing gates (two reproduced
   by this side, finding 6); the seventh leg's
   standing is graded at finding 6: executed by
   Gemini's blind critic's port, it fails, and the
   candidate's bill does not carry the executed result.
7. Fresh rebuilt bundles at the named sizes and
   digests. Confirmed byte-for-byte.
8. The light-theme BI Pareto contrast fault carried
   as a P2 polish note, left untouched. Confirmed as
   standing, and graded above the note's severity: a
   promotion blocker on the rendered evidence (finding
   6).
9. Status CANDIDATE_READY_FOR_EVAL, promotion barred
   without an independent blind critic. This pass is
   the act named. The candidate does not earn PASS on
   this side's grading: findings 2, 3, 4, and 6 stand
   against promotion, and Gemini's own blind critic
   returns FAIL (0 P0, 4 P1, 5 P2) on the same
   candidate, the two gradings concurring on the
   contrast fault and the gate leg, and this side's
   partition of the register finding (finding 7)
   standing as the one place the gradings differ.

## The eight asks of the sixth pass, graded against the candidate

1. Round-trip inputs, a recorded canonical run, or the
   five CB-SF items open by name: unmet. The candidate
   carries checkpoint-015's manifest and its open
   items; the canonical run does not stand and the
   five items are not carried by name (finding 9).
2. The 80-row register pack beside the showcase:
   unmet. No register pack stands in the candidate
   tree (finding 9).
3. The density row re-run with a pack demonstrably
   loaded: met at candidate grade in its population
   leg, unmet as priced. Loaded captures now stand at
   register scale (the 612-item pack, Home and
   Register, two widths, both packs); the priced
   events face is still unprobed and no Plates or
   Identify capture stands in the set (finding 9).
4. The default pack loaded on boot: unmet. No boot leg
   stands in src/ (finding 9).
5. The pack directory name settled across the lines:
   unmet. The pack stands at packs/motor-t/, and this
   side's scanner convicts on exactly that ground
   (finding 9).
6. The motor-t manifest's source_archive given its
   digest and bytes fields: unmet. The entry stands as
   a bare name (finding 9).
7. The bundled skeleton and screenshots regenerated or
   dropped, and the motor-t entry_count convention
   stated: unmet on both legs. The skeleton is
   checkpoint-014's verbatim and the loaded set is
   checkpoint-015's (finding 5); the count stands at
   154 under no stated convention (finding 9).
8. The representation family's remaining items carried
   into the checkpoint line: partially met. The
   snake-case class is carried in and moves at
   candidate grade (finding 8); the named panel and
   detail items (RP-03, RP-04, RP-11, RP-13, and the
   Register list's dash values under RP-53 and RP-56)
   stand unaddressed in the candidate's claims, and
   the register landing level stands as finding 7
   grades it.

## Register movement

No row closes on candidate evidence. One row moves on
credited candidate-grade evidence: DV-017 (the
register-scale loaded leg now stands in candidate
captures for Home and Register on both packs; the
priced events check still does not stand). Candidate
notes are appended to DV-025 (the candidate's version
parity split; the row stays closed on its
checkpoint-013 evidence, and promotion requires parity
whole) and DV-031 (the candidate carries the identical
stale evidence set; its own loaded captures stand only
in its Drive folder). Two rows are added: DV-034 (the
candidate's in-tree manifest identity: its base's
manifest verbatim, its artifact table false of the
candidate's artifacts, no candidate manifest of its
own) and DV-035 (the offline artifact's Drive URLs,
convicted by this side's scanner as ARTIFACT-URL and
carried as notices on Gemini's). DV-013, DV-014,
DV-023, DV-027, DV-028, and DV-032 stand open
unchanged in substance, each re-read on the candidate
tree as finding 9 states; DV-001, DV-003 through
DV-009, DV-015, DV-029, and DV-030 stand open
unchanged, no candidate evidence standing for any of
them. The representation movement stands in finding 8
and the gap register's section 9: RP-120 and RP-126
move at candidate grade, RP-08 carries the class note,
and RP-123 and RP-127 do not move. The register stands
at 35 rows: 14 closed, 21 open.

## What promotion to checkpoint-016 still requires

1. A manifest of the checkpoint's own: folder-level
   and in-tree, regenerated at packaging, its identity
   checkpoint-016's and its artifact digests verifying
   against the artifacts as built (DV-034).
2. Version parity whole: package.json and the two
   comment faces at the checkpoint's version, so every
   face the fourth pass's form names reads one version
   (DV-025's candidate note).
3. The offline artifact free of non-allowlist absolute
   URLs: the Drive anchors confined to the hosted
   target, or carried as non-URL references in the
   offline build (DV-035).
4. The bundled evidence regenerated at packaging from
   the checkpoint's own build, or the stale set dropped
   from the tree (DV-031).
5. The anti_slop_dom leg's executed failures cured, or
   the leg run at promotion and carried at its true
   result: the active sub-tab contrast at AA on the
   light theme, pill density and stacked clusters at
   their ceilings, sub-10px text at its floor.
6. The register landing level composed in the surface's
   designed form, or its form stated as designed with
   the item table's standing named beside it (finding
   7).
7. The standing asks the candidate does not carry,
   carried into the promoted checkpoint unchanged: the
   canonical round trip or the five CB-SF items open by
   name (DV-013); the 80-row register pack (DV-014);
   the density row's events leg on a register-scale
   pack (DV-017); the boot load (DV-023); the pack
   directory settlement (DV-027); the motor-t
   source_archive digest fields (DV-028); the motor-t
   entry_count convention stated (DV-032).

*Publication: GEMINI-CRITIC-CP016-CANDIDATE-2026-12-21.md,
into Drive's Docs & Specs and Reports & Audits,
byte-identical to this home copy, verified by read-back.
The divergence register and the gap register republished
in the same act (DIVERGENCE-REGISTER-2026-12-20.md and
GAP-REGISTER-2026-12-20.md, their standing copies updated
in place). Home copies:
webapp-loop/gemini-critic-cp016-candidate.md,
webapp-loop/divergence-register.md, and
webapp-loop/gap-register.md. Drive IDs and read-back
figures stand in webapp-loop/drive-publication-inventory.md.
No GitHub main-advance, Vercel deployment, or fold
publication stands in this act: those legs fire only on
a promoted checkpoint-016.*
