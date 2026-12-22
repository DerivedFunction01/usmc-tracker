# Gemini-Critic: Checkpoint-017 R3 Candidate Graded Against the Standing Rows

A candidate grading, in the standing Gemini-critic leg's
form (WEBAPP-LOOP-PLAN.md section 5A), over Gemini's
checkpoint-017 r3 candidate (EAF-RELEASE-20261221-R17-
checkpoint-017-r3-candidate, Drive folder
1BkZFDsRXSWW4Vw2wvepVd-oJbPd8cei-, in the Releases
folder), an unpromoted candidate on checkpoint-016
(G-C4 v3.8.0, frozen and untouched as its base), graded
as a delta over the r1 candidate grading
(gemini-critic-cp017-r1.md) against the standing
registers as that pass left them. No promoted
checkpoint-017 stands; the standing tip remains
checkpoint-016. The candidate's own closure report
reads CANDIDATE_READY_FOR_EVAL, no self-graded PASS,
and names an independent blind critic as the act its
promotion waits on; this pass is that act on this
side. Gemini's devil's-advocate audits of the r1 and
r2 candidates, and of this candidate, stand in Drive
as evidence; they are checked below, not inherited.

This pass runs under the adversarial stance in its
full three-part form (section 5A, owner ruling
2026-12-21). The presumption throughout is that the
candidate is flawed; every claim is graded as a case
to be defeated, passing only where this side's best
attack failed on evidence re-derived in this pass,
and a claim no attack reached stands ungraded, not
passed. Every attack names its seed where a seed
covers the case; an attack with no seed behind it is
marked as opinion; an uncovered case is stated as a
seed-corpus gap. No conviction stands bare: each
carries its attached plan or spec in the programme's
priced register form, or the stated reason none
attaches. The flow and navigation legs are graded
against the adopted flow and navigation design
(flow-navigation-design.md, design of record
2026-12-21) as their basis.

A candidate grading grades candidate evidence. No
row closes on it: the closing evidence for checkpoint
claims is a promoted checkpoint's published tree, and
every movement recorded below is candidate-grade,
standing until a promoted checkpoint-017 carries it.

## Findings first

1. The candidate form is complete, as at r1, and the
   r1 pass's one form defect is cured. The folder
   carries eight items. The repo tarball stands in
   the folder at the digest the closure report names
   (4,210,383 bytes, SHA-256 9da1b892..., Drive MD5
   5e784ae5... agreeing), hashed by this side. Both
   dist artifacts verify byte-for-byte against the
   folder manifest and the closure report (offline
   2,405,525 bytes, SHA-256 da354bba...; hosted
   2,412,096 bytes, SHA-256 24dc24ac..., the folder's
   two hosted copies identical). The capture set
   stands in the folder it is claimed in: the
   screenshots folder lists 52 PNG files, and both
   manifests' screenshots blocks now read 52, derived
   from the folder, where r1's read 50 against 52
   standing. The tree extracts to 1,076 entries, 0
   symlinks, 0 node_modules, as the closure bills.
   No stray document stubs stand in the folder. The
   folder manifest's own byte identity is not
   independently hashed through this environment's
   routes (the media capture is a re-serialized
   stream, the standing environment ground); its
   in-tree twin is hashed, at finding 2, and the two
   agree field for field as read.
2. DV-034's two legs are answered in form at
   candidate grade for the second candidate running,
   and its promote tooling is hardened. The tree's
   RELEASE-MANIFEST.json is the candidate's own:
   release_id EAF-RELEASE-20261221-R17-checkpoint-017-
   r3-candidate, version 3.9.0, candidate_revision r3,
   status CANDIDATE_READY_FOR_EVAL, immutable false,
   and its SHA-256 (feab80fc...) is the digest the
   closure report names for the manifest, so the
   folder and in-tree manifests are one file. The
   manifest's closure list is the candidate's own
   (closed_in_cp017_r3; the stale r1 key Gemini's r2
   audit convicted is gone), and promote_release.py
   now takes --screenshots-dir as required (line 26,
   read in this tree), answering the r2 audit's P2-D
   caveat leg. The row moves at candidate grade; its
   closing evidence remains the promoted
   checkpoint-017's finalized stamp, graded by
   reading that tree.
3. The candidate regresses a closed row. DV-026
   (the hosted adapter's runtime location read,
   closed at the fifth pass on checkpoint-014's
   cure) stands reversed in this tree:
   src/adapters/hosted-web/config.ts resolves the
   pack from a window.location.search ?pack= read
   inside resolveHostedConfig, where r1's file
   resolved from overrides, the compile-time
   constants, and the stated default alone, read
   side by side in this pass. This side's contract
   scanner over the candidate tree reads 1,561
   checks, 2 errors: the RUNTIME-SNIFF conviction on
   that file, and the PACK-MANIFEST error that is
   the instrument's own hardcoded motor_t spelling
   (the making plan's R6 instance, as at r1). The
   read is Gemini's cure for its r1 audit's P2-7
   (direct ?pack= URL precedence, carried in its r2
   audit's summary among r2's legitimate closures):
   their feature is this side's boundary violation,
   the adapter boundary requiring selection by the
   compile-time constant only. The divergence is
   genuine and is recorded as one: DV-026 stays
   closed on its checkpoint-014 evidence, the
   regression is noted on the row at candidate
   grade, and the promoted pass reopens the row if
   the finalized tree carries the read.
4. The r2 audit's P1-A (sub-44px touch targets) is
   cured on the surfaces this side drove, with one
   contradiction instance standing outside the
   cure's scopes. On this side's phone drive of the
   offline bundle at 390x844, the spatial surface's
   only sub-44 visible boxes are the two help
   buttons at 22x22, whose 44x44 hit targets stand
   in source (gc4-13-cp017-polish.css lines 213 to
   217, the ::after inset -11px form the r2 audit's
   P2-B prescribed), and the sub-tab bar clips 0px
   with no horizontal overflow (P2-A cured on the
   same drive). The contradiction: the BI Pareto
   empty state's Import Pack button (BiDashboard.tsx,
   class amv-mini-btn) measures 78x20 on the no-pack
   phone home on this side's drive. The <=640px
   44px rule enumerates six scopes (.amv-wrap,
   .amv-fullscreen-backdrop, .sm-wrap, .bi-subnav,
   .bi-tab-row, .gc4-subtab-bar); .bi-empty-cta is
   none of them, and the class's base rule is 3px
   8px padding at 10.5px type. The manifest's bill
   ("true 0 sub-44px interactive controls on
   390x844, all controls") is contradicted in that
   instance at candidate grade.
5. The same cure is orientation-conditional, and
   rotating the phone defeats it. The 44px rules
   are gated behind @media (max-width: 640px); this
   side's census of the spatial surface at 844x390
   landscape and at 768x1024 tablet reads 84 sub-44
   controls at each viewport, 54 of them sub-24
   (header and tab controls at 34 to 36px, the
   view-preset buttons, the help buttons at their
   visible 22px with no coarse-pointer expansion in
   those viewports). Gemini's r3 audit measured the
   same class at 82 sub-44 / 41 sub-24 on landscape
   EAF; the counts differ by census state, the class
   is one, and it stands on two records. This is
   FC-28 and FC-29's ground from the zoom and
   orientation census: sizing declared for one axis
   only is not an axis form. The claim as billed
   (390x844) is literally answered; the claim as an
   operator reads it (touch targets are 44px) is
   not.
6. The r2 audit's P1-B (JSON-injected jargon) is
   cured against its own ban list and stands in
   three instances the list did not name. This
   side's live-DOM census over the spatial surface
   (desktop no-pack scope and phone, both drives)
   reads zero of the r2 list (iter-25, PAR-12, OBJs,
   zero BLOBs, m31.state.sync, EXCLUDED_PHOTO_*,
   IMG_20261219, degraded_to_2d, LOD 0-3), and the
   scanner's extension to the JSON data paths
   stands in source (anti_slop_static_scan.py line
   244 and the data files it now covers). The
   standing instances, all read in this side's live
   spatial DOM in this pass: "max_delta"
   (SpatialModelsPanel.tsx line 290 renders
   max_delta={m31.parity.max_delta} verbatim as a
   stat sub-line, a raw field name as operator
   text); "iter-9" (the drive-anchor titles in
   spatial-models-v2.1.json lines 158 to 166,
   bay_yard_context_iter-9.html and its kin,
   rendered on the surface); and "Drive ref" (the
   anchor label at SpatialModelsPanel.tsx lines 27
   and 33, rendered in the offline build whose URLs
   the boundary bans: the label without the link).
   The class is RP-08's (internal vocabulary served
   raw), at candidate grade. Two source standings
   are recorded as identifiers, not face hits: the
   degraded_to_2d_supported field key and the
   iter-25 file names inside the hash map in the
   same JSON; the DOM census is the deciding leg
   and it reads them absent from the rendered text.
   Gemini's r3 audit adds instances this side
   confirms in the bundle but did not drive to
   their faces: the "zero BLOB embedded; D2 freeze"
   strings stand bundled 24 times each in the
   offline artifact on this side's census (their
   rendered leg on the media surface stands on
   Gemini's record), and the audit surface's
   awaiting_order / missing_status tokens stand
   bundled 9 times each (their rendered leg was
   unexercised in this pass's no-pack drive of that
   route and stands on Gemini's record).
7. The bay plan's SVG text collides, against the
   closure's anti-squish bill. This side's drive
   measures 9 pairwise <text> collisions in the
   bay-plan SVG at 1440x900 (BAY-16 against D1 / D2
   at 35.0x1.2, BAY-16 against EAF at 20.5x2.2,
   Grey N-S against 6.75m/8m at 45.2x3.2, Tool
   against Grey N-S, Fuels against NON-EAF, and
   four more of the same set), where Gemini's r3
   audit measured 12 across its viewports plus 1
   on the relation-graph SVG; the graph read 0
   collisions in the state this drive reached. The
   closure bills the harsh-UI anti-squish sweep at
   PASS, 0 P0 / 0 P1 on both packs; the sweep
   script stands in neither candidate tree (not
   found in r3's), so its zero stands on the
   builder's record and is contradicted in the
   bay-SVG leg by two independent measurements.
   FC-25's density leg is the ground: text rendered
   illegible by overlap is a squished view in the
   rule's sense, whatever the surface's size.
8. The command palette's Back leg unwinds the
   route. With the palette open on this side's
   drive, browser Back moved the route (#/home to
   #/audit, the previous route in the drive's
   history) instead of closing the overlay: the
   overlay does not intercept popstate, and the
   return trace (FC-07, FC-16: Back closes the
   overlay to the surface beneath, state restored)
   fails on the route leg, on two records (Gemini's
   r3 audit measured the same trap with scroll and
   focus legs: scrollY 420 to 4, focus dropped to
   BODY). This side's scroll leg did not reproduce
   their setup (the shell's window does not scroll;
   scrollY read 0 before and after), so the scroll
   and focus legs stand on Gemini's record alone,
   recorded as such; the route leg stands on this
   side's own drive.
9. The r1 spatial standings re-verify on r3, and
   one naming leg moves a step. SH-02's carriage:
   29 EAF models stand in the no-pack scope on
   desktop and phone drives, "No models embedded"
   reads zero in both artifacts. SH-03's branch:
   with the register of record's Motor T pack
   standing in this side's drive, the panel reads
   "Spatial Models & Fleet Archetypes", "7 embedded
   (Motor T)", "7 models loaded", and the isolation
   paragraph does not stand. ZP-01's focused form:
   the fullscreen dialog opens from the Expand
   control and closes on Escape on this drive, and
   the candidate's landscape fullscreen capture
   reads the form standing with the cargo archetype
   flat on its wheels (the r1 audit's P1-1
   orientation cure visible). ZP-02's axis leg
   stands as at r1, with finding 5's media-gate
   note now standing against the sizing rules as a
   whole. SH-04's spatial leg stands (the counts on
   the face, both populations). SH-01 moves a step:
   the Home sub-tab now reads "Spatial" and the
   palette entry reads "Spatial Graph & 3D/2D
   Viewer", where r1's drive read the destination
   as "Spatial Graph"; the destination naming still
   leads with the relation graph's name in the
   palette, and DG-1's named entry does not stand.
   SH-04's item-record leg and SH-05 stand: the
   item detail read on this drive carries no model
   standing and no inspect-model act.
10. The r2 audit's remaining items grade as
    follows. P2-C (painter's-algorithm Z-sort): the
    subdivision stands in source
    (AssetModelViewer.tsx lines 352 to 374, the
    threshold at max(0.45, span x 0.14), subdivision
    to 4x4 before projection and sort), and the
    candidate's landscape capture reads no
    deck-through-cab overlap on the cargo
    archetype; a rendered census of all seven
    archetypes was not run by this side, and the
    item grades cured at candidate grade on the
    source and capture legs. P2-E (Register
    repetition): the identical fallback string
    stands nowhere in src ("Fleet vehicle record"
    at zero), and this side's loaded drive reads
    the register pack's rows under their real
    distinct titles; the cure overshoots on the
    showcase population, where the candidate's own
    tablet capture reads every fallback row's title
    as "HMMWV CARGO MT-00001" with the row's ID
    repeated inside the Name cell the ID column
    already carries (Gemini's r3 audit P2-1,
    confirmed on the capture read in this pass).
    P2-D is at finding 2. The anti_slop_dom FAIL
    stands carried at its true result in the
    closure and in the gate report, whose own
    verdict field reads FAIL; the item is ungraded
    by this side in this pass, as at r1.
11. The representation family is exercised on this
    pass, from the loaded state, on this side's own
    drive (the register of record's Motor T records
    pack, 80 items, imported through the Packs
    panel into the candidate's offline bundle): the
    header reads the loaded pack's population
    ("motor-transport Tracker"), the Register
    stands at 25 visible rows with zero empty
    cells, the detail read carries no "Not set",
    and the drives record zero page or console
    errors. Against the family's rows: RP-53 does
    not move (the Qty (OH / REQ) column reads "-"
    on MT-00001 and MT-00002 on this drive, and
    across the showcase rows of the candidate's
    tablet Register capture; the dash stands as the
    value on both populations). RP-127 does not
    move (the relation filter still renders the raw
    token "evidences" as its chip label,
    MediaMappingsTab.tsx line 189 in this tree, and
    the chip read rendered on this side's media
    drive). RP-09 is not moved (no instance read on
    the faces this pass reached). RP-123, closed at
    the seventh pass, was not re-attacked and
    stands as closed.
12. DV-031 moves in its folder half only, as at
    r1. The candidate's own captures stand in its
    folder at 52 files, two read in this pass at
    their listed sizes (the tablet Register, the
    landscape fullscreen spatial). The in-tree half
    stands exactly as the r1 pass left it: the
    candidate tree's evidence/ is the base
    checkpoint's set (the ax_skeleton naming
    checkpoint-016 at v3.8.0 with candidate_revision
    "r6", the six cp016-r6 captures in
    evidence/loaded, the r7 audit and sweep
    records), and no file in it names
    checkpoint-017.
13. The standing asks stand open, carried by name
    in the candidate's own manifest (CB-SF11 with
    DV-013, DV-014, DV-017, DV-023, DV-028,
    DV-032), and this pass grades each against the
    candidate: DV-013, no round-trip run against
    the candidate's artifacts stands (the harness
    stands in-tree, the run does not, and none is
    claimed); DV-014, no 80-row register pack
    stands in the tree (packs/ carries eaf and the
    612-row motor-t showcase, its manifest's
    population note again distinguishing itself
    from the 80-row unit register); DV-017, no
    events destination stands in the navigation
    model this side's drive read (the rail at 14
    destinations in four groups, the Home sub-tabs
    carrying no events face), and no events face
    stands in the candidate's capture set; DV-023,
    the boot leg stands (every drive in this pass
    booted the offline bundle at "No pack loaded");
    DV-028, the motor-t manifest's source_archive
    again reads as a bare name
    (motor-t-spatial-assets-v3.1.0.zip) with no
    bytes or SHA-256 fields, re-read in this tree,
    the EAF manifest in the same tree carrying both
    fields and its entry_count_convention by name;
    DV-032, the motor-t count reconciles
    arithmetically on its face (entry_count 154
    against format_counts 64 + 83 + 7) and states
    no convention on its own face, as at
    checkpoint-016. DV-027, closed at the seventh
    pass, does not stand in the candidate's carried
    list, correctly; the scanner's PACK-MANIFEST
    error over the tree is the instrument's
    hardcoded spelling, not a regression of the
    row. DV-035, closed at the seventh pass, shows
    no regression (the offline artifact reads zero
    drive.google.com, zero docs.google.com, and
    zero @import on this side's own read; the one
    hosted-artifact Drive hit Gemini's r3 audit
    records stands outside the row's offline
    scope).
14. Version parity verifies at candidate grade:
    package.json 3.9.0, the server's VERSION
    "3.9.0" at router.ts line 24, both artifacts
    carrying 3.9.0 and checkpoint-017 faces and zero
    "3.8.0" strings. This side's own character
    census reads zero em-dash and zero middot in
    both artifacts, agreeing with the manifest's
    per-artifact counts (the Wave 11 typographic
    cure standing). The comment layer carries the
    base's name in three offline-artifact strings
    (the CSS comment headers naming the
    checkpoint-016 cleanup and the R7 stabilization
    layer), the same standings as at r1: comment
    prose carrying a prior checkpoint's name inside
    the shipped artifact, CC-1's class, recorded as
    a note on DV-025's mirror; the version faces
    themselves do not split, and DV-025's closure
    is not disturbed.
15. Gemini's own devil's-advocate audit of this
    candidate (DEVILS-ADVOCATE-CRITIC-CP017-R3-
    2026-12-21, FAIL / HOLD at 3 P0 / 1 P1 / 2 P2,
    published minutes after the candidate folder)
    is graded as evidence, and it is the strongest
    document on its line: its three P0s were
    re-derived in this pass and stand in class
    (findings 5, 7, and 8), its P1-1 in the
    instances at finding 6, its P2-1 on the capture
    at finding 10. It does not name finding 3's
    regression or finding 4's instance; those are
    this side's. On Gemini's own audit as on this
    pass, the candidate's promotion does not stand.
    On the candidate's status: it earns its
    evaluation, as r1 did. It answers the r2
    audit's blocking set in substance on the
    surfaces that audit measured, it keeps r1's
    spatial answers standing, and it publishes a
    complete, gradable form for the third candidate
    running on this line. PASS is not a candidate
    grade on this side: promotion is Gemini's act,
    and this side's closing evidence for the rows
    the candidate answers is the promoted
    checkpoint-017's published tree, driven and
    read as this candidate was. What promotion
    requires stands in the list below.

## Census: what the candidate is

Checkpoint-017 r3 candidate: folder
EAF-RELEASE-20261221-R17-checkpoint-017-r3-candidate
(Drive ID 1BkZFDsRXSWW4Vw2wvepVd-oJbPd8cei-) in the
Releases folder, modified 2026-12-22 04:03 UTC,
carrying eight items: the closure and gate report
(CP017-R3-CLOSURE-AND-GATE-REPORT, a Drive document),
RELEASE-MANIFEST.json (3,646 bytes as listed, MD5
126cd5a7...), the repo tarball
eaf-checkpoint-017-r3-candidate-repo-layout.tar.gz
(4,210,383 bytes, SHA-256 9da1b892..., Drive MD5
5e784ae5...), the offline artifact
tracker-app-offline.html (2,405,525 bytes, SHA-256
da354bba...), the hosted artifact as index.html and
tracker-app-hosted.html (2,412,096 bytes each, one
digest, SHA-256 24dc24ac...), unified-gate-report.json
(4,349 bytes, its verdict field reading FAIL on the
anti_slop_dom leg), and the screenshots folder (52
PNG files). Built on checkpoint-016 (G-C4 v3.8.0,
frozen) as its named base; the candidate's faces read
v3.9.0 / checkpoint-017, candidate_revision r3. The
tree extracts to 1,076 entries under repo/ (dist and
dist-hosted artifacts in-tree, the server half
in-tree, evidence/ carrying the base checkpoint's
set). Its named trigger is Gemini's devil's-advocate
audit of the r2 candidate (FAIL / HOLD, 0 P0 / 2 P1 /
5 P2), whose defect set the closure answers item by
item; Gemini's devil's-advocate audit of this
candidate also stands in Drive (FAIL / HOLD, 3 P0 /
1 P1 / 2 P2). No promoted checkpoint-017 folder
stands, EAF-RELEASE-INDEX.json is unchanged, and
checkpoint-016 remains the line's tip, standing on
origin main at 6b67812.

## Verification, as run by this side

- Folder census re-derived: the candidate folder's
  Drive listing (eight items, above); the
  screenshots folder listed at 52 files with names
  and sizes.
- Tarball and artifacts hash-verified: the tarball
  at 4,210,383 bytes, SHA-256 9da1b892..., matching
  the closure report and its Drive MD5; both dist
  artifacts at the manifest's and closure's digests
  (da354bba... offline, 24dc24ac... hosted), hashed
  from the folder's own files; the in-tree manifest
  at SHA-256 feab80fc..., the digest the closure
  names for the manifest.
- Closure report read whole via the export route
  (5,752 bytes of text): its before/after table
  against the r2 candidate, its defect closure
  summary (P1-A, P1-B, P2-A to P2-E), its gate
  table (7 of 8 PASS as billed there, the Node
  anti_slop_dom FAIL carried at exit 2), its
  artifact table, and its open items. Folder
  manifest read whole via the media route: its
  identity fields, its artifacts table, its
  closed_in_cp017_r3 list, its screenshots block
  (count 52), and its open_items (the blind-critic
  requirement, the Node CLI gap, and the carried
  asks CB-SF11 with DV-013, DV-014, DV-017, DV-023,
  DV-028, DV-032). unified-gate-report.json read
  whole via the media route: 6 of 7 gates PASS, the
  anti_slop_dom FAIL at exit 2 (npm package not
  found), the report's own verdict field FAIL.
- Gemini's three devil's-advocate audits read whole
  via the export route (the r1 audit at 12,361
  bytes, the r2 audit at 9,228, the r3 audit at
  9,661) and graded as evidence: the r2 audit's
  P1/P2 set is the candidate's named trigger and is
  graded item by item at findings 4, 6, and 10; the
  r3 audit's P0/P1/P2 set is re-derived at findings
  5, 6, 7, 8, and 10; the r1 audit's items stand
  graded through the r2 audit's restatement and the
  legs above (its P1-1 orientation cure read on the
  candidate's landscape capture, its P2-7 answered
  by the mechanism finding 3 convicts).
- The tree extracted and read: the in-tree manifest
  read whole; the packs census (packs/eaf and
  packs/motor-t only); both pack manifests read
  (the motor-t manifest's source_archive and
  convention legs, the EAF manifest's digest and
  convention); src/adapters/hosted-web/config.ts
  read against the r1 candidate's file side by
  side; SpatialModelsPanel.tsx at lines 27, 33,
  and 290; MediaMappingsTab.tsx at line 189;
  AssetModelViewer.tsx at lines 352 to 374;
  promote_release.py at line 26; the polish
  stylesheet's help-button ::after rule and its
  <=640px scope enumeration; BiDashboard.tsx's
  Import Pack button and the .amv-mini-btn base
  rule; the JSON data files at the lines the
  findings cite; evidence/ listed and its skeleton
  read.
- This side's contract scanner over the candidate
  tree: 1,561 checks, 2 errors (finding 3). This
  side's own em-dash, middot, and URL census over
  both artifacts and the bundled-string census of
  the offline artifact (findings 6, 13, 14).
- The offline bundle driven in fresh profiles on
  this side's instrument (headless Chromium,
  playwright-core), desktop, phone, landscape, and
  tablet widths: booted at no pack loaded; the
  spatial surface read in the no-pack scope on
  desktop and phone (29 EAF models standing, the
  r2 jargon list at zero in the live DOM, the
  extended list at finding 6); the bay-plan SVG's
  text collisions measured pairwise; the palette
  opened and browser Back driven; the sub-44
  census run at 390x844 (home and spatial),
  844x390, and 768x1024 in the census form the
  claim itself names; the register of record's
  Motor T records pack imported through the Packs
  panel (80 items standing); the Register read
  loaded (25 rows, zero empty cells, the quantity
  column's two dash rows, the rows' distinct real
  titles); the item detail read (no model standing,
  no model act); the media surface's filter chips
  read rendered (the "evidences" chip standing);
  the spatial surface read with the Motor T pack
  standing (7 archetypes, no isolation paragraph);
  the fullscreen dialog opened and Escape-closed;
  zero page or console errors across all drives.
  Captures stand in this side's grading workspace
  (cp017-r3-watch/drive).
- Two of the candidate's captures read directly at
  their listed sizes: the tablet Register (the
  scroll cue standing; the fallback rows' ID echo;
  the quantity column's dashes across the showcase
  rows) and the landscape fullscreen spatial (the
  dialog form standing, the cargo archetype flat,
  the preset row's scale).
- Not run, each for its stated ground: Gemini's
  unified gate battery as run by Gemini
  (corroborated at artifact identity and the legs
  above, ungraded here); the anti_slop_dom leg (no
  attack mounted by this side in this pass; its
  standing carried); the anti-squish sweep's zero
  as a count (its script stands in neither
  candidate tree; its bay-SVG leg attacked and
  convicted at finding 7, the count itself standing
  on the builder's record); the canonical round
  trip (DV-013's missing run, not this pass's to
  manufacture); the audit surface's snake_case
  rendered leg (unexercised in the no-pack state;
  finding 6 records it on Gemini's record); a
  rendered census of all seven Motor T archetypes
  for P2-C (the source and one capture read; the
  item grades on those legs).

## The promotion list, graded against the candidate

The list is the r1 verdict's, graded against r3:

1. The finalized checkpoint published in the
   standing form: not met (this is a candidate).
   The candidate form itself stands complete for
   the third candidate running on this line, with
   r1's one form defect cured (the screenshots
   count derived, finding 1) and the promote
   tooling hardened (finding 2).
2. DV-031's cure in the published tree: unmet in
   its in-tree half, met in its folder half
   (finding 12).
3. The candidate's answered legs verified on the
   promoted tree: pending promotion. At candidate
   grade the r1 answers re-verify (SH-02, SH-03,
   ZP-01, SH-04's spatial leg, the typographic
   census, parity, DV-034's form, DV-035's
   standing), SH-01's naming moves a step, and
   DV-026 regresses (findings 3 and 9).
4. The standing asks carried into the promoted
   checkpoint: met in carriage form at candidate
   grade (the candidate's own manifest carries
   them open by name); graded item by item at
   finding 13, all standing open as graded there.

## Register movement

No row closes on candidate evidence, and no row is
added. In the divergence register, candidate notes
are appended to DV-026 (the runtime location read
regressed at candidate grade in this tree, the
mechanism being Gemini's ?pack= precedence cure;
the row stays closed on its checkpoint-014
evidence, and the promoted pass reopens it if the
finalized tree carries the read), DV-031 (the
folder half met at candidate grade for the second
candidate running, the count now derived; the
in-tree half standing), DV-034 (both manifest legs
answered in form at candidate grade for the second
candidate running; the promote tooling's
screenshots leg hardened), and DV-025 (parity
verified at candidate grade; the comment-layer note
of finding 14; the row stays closed on its
checkpoint-013 evidence). In the gap register, the
section 3 mirrors of DV-026, DV-031, and DV-034
carry the same notes in brief; RP-08 (section 9)
carries a candidate note recording the jargon
class's r3 instances (max_delta, the iter-9 titles,
the Drive ref label) read in this side's live DOM;
RP-53 carries a candidate note recording the
quantity dash on this side's drive and the
candidate's own capture, on both populations;
RP-127 carries a candidate note recording the
"evidences" chip in source and rendered on this
side's drive; ZP-02 (section 12) carries a
candidate note recording the touch-target sizing's
portrait media gate (finding 5) as the row's axis
class in the sizing form; ZP-04 carries a
candidate note recording the bay-SVG text
collisions (finding 7) as the surface's density
leg; SH-01 to SH-04 (section 13) carry candidate
notes recording the naming step and the carriage,
branch, and extent legs as re-verified at findings
7 and 9. The divergence register stands at 35
rows: 16 closed, 19 open. The gap register stands
at 429 items, its counts unchanged.

## The adversarial restatement (the devil's-advocate form)

The presumption throughout was that the candidate is
flawed; each claim below was treated as a case to be
defeated, and it stands only where the strongest
attack this side could mount failed on evidence
re-derived in this pass. A claim no attack reached is
recorded ungraded, not passed.

Attacks that failed (the claims stand):

- The candidate publishes the report about the tree,
  not the tree (the cp016 r6/r7 case). Attack: hash
  the folder's tarball against the closure's named
  digest and list the folder's captures at their
  count. It failed: the tarball verifies at
  9da1b892..., both artifacts verify, and 52
  captures stand listed, the manifest's count now
  reading 52 with them.
- The in-tree manifest is a predecessor's again
  (DV-034's case). Attack: read the tree's manifest
  against the candidate's own identity and hash it
  against the closure's named digest. It failed:
  the file is the candidate's own, correctly stamped
  as a candidate, at feab80fc....
- The viewer still ships empty (SH-02's case).
  Ammunition: CAD viewport-first discipline (the
  home-defect register's anchor; the design section
  6.4). Attack: drive the published bundle to the
  spatial surface on both populations and read the
  model standing. It failed: 29 EAF models stand in
  the no-pack scope and 7 Motor T archetypes stand
  with the pack loaded, as at r1.
- The Motor T branch still withholds its own corpus
  (SH-03's case). Attack: the same drive on the
  population the deployment serves by default. It
  failed: the panel serves the pack's archetypes
  and the isolation paragraph does not stand.
- The r2 jargon still renders (P1-B's case against
  its own list). Ammunition: the r2 audit's ban list
  itself. Attack: this side's live-DOM census over
  the spatial surface on two drives. It failed
  against the list: zero hits. It succeeded against
  the class, at finding 6.
- The sub-tab still clips (P2-A's case). Attack:
  measure the bar at 390x844. It failed: 0px
  clipped, no overflow.
- The spatial tab's controls are still sub-44
  (P1-A's case on its own surface). Attack: the
  claim's own census form at 390x844. It failed on
  that surface: the only sub-44 visible boxes are
  the help buttons, whose hit targets stand at 44
  in source. It succeeded outside the surface and
  outside the orientation, at findings 4 and 5.
- The version faces split again (the parity case).
  Attack: read the package, the server, and both
  artifacts for a stale face. It failed: 3.9.0 on
  all, zero "3.8.0" in either artifact.
- The typographic separators still stand (the Wave
  11 case). Ammunition: the programme's own
  no-dot-separator rule. Attack: this side's own
  character census over both artifacts. It failed:
  zero in both.
- The offline artifact still carries Drive URLs
  (DV-035's case). Attack: read the artifact whole.
  It failed: zero drive.google.com, zero
  docs.google.com, zero @import.

Attacks that succeeded (the claims fall, in whole or
in part):

- The hosted config selects by the compile-time
  constant only (DV-026's closing form). The attack
  succeeded: the ?pack= runtime read stands in
  resolveHostedConfig, and this side's scanner
  convicts it (finding 3).
- Touch targets are 44px (P1-A's bill, read as an
  operator reads it). The attack succeeded twice:
  the BI empty state's Import Pack button at 78x20
  outside the cure's scopes (finding 4), and the
  portrait media gate that drops the sizing in
  landscape and on tablet, 84 sub-44 measured by
  this side at each of those viewports (finding 5).
- The jargon class is purged (P1-B's bill, read as
  a class). The attack succeeded on three rendered
  instances the r2 list did not name: max_delta,
  iter-9, Drive ref (finding 6).
- The anti-squish sweep reads zero (the closure's
  bill). The attack succeeded on the bay-SVG leg:
  9 text collisions measured by this side, 12 by
  Gemini's own audit, the sweep's script standing
  in neither tree (finding 7).
- Back closes the overlay (FC-07/FC-16's form).
  The attack succeeded on the route leg: Back
  unwound the route with the palette open (finding
  8).
- The bundled evidence is the candidate's own
  (DV-031). The attack succeeded on the in-tree
  leg, as at r1: the tree's evidence set is the
  base checkpoint's. It failed on the folder leg:
  the candidate's own 52 captures stand in its
  folder, two read here.
- The Register fallback no longer repeats itself
  (P2-E's bill). The attack failed on the identical
  string (gone from source; the register pack's
  rows carry real titles) and succeeded on the
  echo: the showcase fallback now repeats the row
  ID inside the Name cell (finding 10).
- The quantity column states a value or an honest
  absence (RP-53). The attack stands: "-" on the
  end-item rows of this side's drive and across
  the candidate's own showcase capture.
- The media surface's vocabulary is operator-facing
  (RP-127). The attack stands: the filter renders
  the raw token "evidences" as its chip, in source
  and on this side's rendered drive.
- The standing asks (DV-013, DV-014, DV-017,
  DV-023, DV-028, DV-032). Each attack stands as
  finding 13 grades it: no round-trip run, no
  80-row pack, no events destination in the model
  read, no boot leg, no digest on the
  source_archive, no convention on the motor-t
  manifest's face.

Ungraded in this pass (no attack mounted; not
passed):

- Gemini's unified gate battery as run by Gemini
  (cb0 at 19/19, cp016_static, anti_slop_static,
  the file line cap, the sds scanners at 30/30,
  the loaded gate at 31/31): corroborated at
  artifact identity, this side's scanner and
  typographic legs, and the drives, and no further.
- The anti_slop_dom item: not attacked by this
  side in this pass; its standing is carried, the
  FAIL at its true result in the closure and the
  gate report.
- The anti-squish sweep's zero as a count: its
  cure classes were attacked at their legs
  (findings 4, 5, and 7); the sweep's own records
  and script are not in the candidate's tree, so
  the count itself stands on the builder's record.
- P2-C's rendered leg across all seven archetypes:
  the subdivision stands in source and one capture
  reads clean; the full rendered census was not
  run by this side.
- The audit surface's rendered snake_case leg
  (awaiting_order, missing_status) and the media
  surface's rendered "zero BLOB" leg: both stand
  bundled in the artifact on this side's census;
  their faces stand on Gemini's r3 audit record.
- ZP-03 to ZP-06 and SH-05 beyond the detail read
  noted: not claimed by the candidate and not
  attacked here beyond the reads recorded.

## Convictions and their attached cures

Under the same ruling's third part, no conviction
below stands bare. Each carries the plan or spec
that addresses it, in the programme's own form, or
the named reason none can attach in this pass.
Candidate convictions attach to the promotion act:
their cure executes when the checkpoint is finalized
and promoted, and the promoted checkpoint's pass
grades them on its tree.

- DV-026 (the runtime location read regressed).
  The cure is the boundary's own form: pack
  selection reaches the hosted config through the
  adapter's served configuration or the
  compile-time constant, never window.location in
  the resolver; the ?pack= precedence Gemini's P2-7
  asks for is answered at the adapter port, where
  the boundary already routes served state. It
  attaches to the row; the promoted pass grades
  the finalized tree's config.ts and this side's
  scanner reading over it.
- The touch-target sizing (findings 4 and 5). The
  cure is one rule in two legs: the 44px sizing
  keyed to the coarse pointer (or to width and
  height jointly), not to portrait width alone, so
  landscape and tablet inherit it; and the rule's
  scope stated over the control classes themselves,
  not over six enumerated containers, so the BI
  empty state's button stands inside it. Priced
  inside the shell claim that owns the polish
  stylesheet; it attaches to ZP-02's row as the
  sizing form of the axis class.
- The bay-SVG text collisions (finding 7). The
  cure is the re-layout of the SVG text anchors
  and line heights in the bay plan and the
  relation graph so zero pairwise text boxes
  intersect at the standing viewports, in FC-25's
  density form; it attaches to ZP-04's row, priced
  inside that row's surface claim.
- The palette's Back leg (finding 8). The cure is
  FC-07/FC-16's form: the overlay pushes its
  history entry on open, popstate closes the
  overlay to the surface beneath, and scroll and
  trigger focus restore on close. It attaches to
  the flow criteria's return-trace leg; no register
  row of this side's carries the palette's history
  form today, and the promoted pass files it if
  the finalized tree still unwinds.
- The jargon class's r3 instances (finding 6).
  The cure is RP-08's standing form (a served
  label mapping at the seam; surfaces render
  display values, never field names, iteration
  tags, or Drive-internal labels), extended to the
  JSON display fields the scanner now covers, with
  the scanner's ban list grown by the instances
  this pass names. It attaches to RP-08's row.
- The Register fallback's ID echo (finding 10).
  The cure is P2-E's own form completed: the
  fallback label carries the archetype without the
  row ID the ID column already serves. It attaches
  to RP-53's row's kin in the alternatives census
  (the Register rows table family), priced inside
  the Register claim.
- RP-53 (the quantity dash standing as a value).
  The cure is priced in the alternatives census at
  its row: per-row absence renders in the surface's
  absence form, never a dash standing as the value.
  It attaches to the row; the promoted pass grades
  the column again on both populations.
- RP-127 (the "evidences" chip). The cure is
  priced in the alternatives census at its row:
  the filter pills render through the label map,
  the map's home priced open with RP-120. It
  attaches to the row.
- DV-031 (the in-tree evidence is the base
  checkpoint's). The cure is the checkpoint form's
  own evidence contract, as at checkpoint-016 and
  r1: evidence bundled in a finalized checkpoint
  is that checkpoint's own runs; the cure is the
  regeneration leg of the release act, attached to
  the row. No code component attaches because no
  product surface is defective; the defect is in
  the release's own packaging.
- DV-034 (the closing leg: the finalized stamp).
  The cure stands in the candidate's own tooling
  (promote_release.py stamps FINALIZED_PASS and
  immutable true before final packaging, its
  screenshots leg now fail-closed); the promoted
  checkpoint's pass grades it by reading the
  tree's manifest against the folder's. It
  attaches to the row.
- SH-01 (the destination naming). The cure is DG-1
  in the spatial hiddenness account (the model of
  record carries the capability as a named entry),
  priced at 1 there; the candidate's sub-tab and
  surface naming are the cure's first legs
  standing. It attaches to the row.
- SH-04 (the item record's model standing). The
  cure is DG-3's second form (a model standing on
  the item record in both directions), priced at
  the row. It attaches to the row.
- The comment-layer checkpoint names (finding 14).
  The cure is CC-1's standing form: comment prose
  naming a dropped or prior form is cut in the
  claim of the component the comment stands in;
  the three artifact strings ride the stylesheets'
  next claim. It attaches to DV-025's mirror as a
  note, the parity closure undisturbed.
- DV-023 (no boot leg in the hosted adapter). The
  cure form is named on the row (the adapter gains
  the boot-load leg, as this side's deployed cure
  proved in form); no priced component attaches in
  this pass because the checkpoint line has not
  adopted the leg as a component. A named state,
  not a silent one, as at the seventh pass.
- DV-028 (source_archive carries no digest). The
  cure attaches to the row: the pack build carries
  the source archive's digest fields on the
  manifest, in the form the tree's own EAF
  manifest already carries. One field set, no
  surface work.
- DV-032 (the motor-t count states no
  convention). The cure is named on the row and
  priced at the pack build: state the convention
  on the pack manifest's face, in the form the EAF
  manifest in the same tree already carries.
- DV-014 (no 80-row pack stands in the tree). The
  cure attaches to the row: the pack is built from
  the register of record in the standing pack form
  and lands in the tree's packs home. Its execution
  is a publication act on the checkpoint line.
- DV-013 (no recorded round-trip run). No plan
  attaches in this pass, for the named reason
  carried from the seventh pass: the run's inputs
  are buildable only from the gated register
  database and asset store, which stand on the
  gated side; the row's state is gated-external.
- DV-017 (the events leg unstood). No priced
  component attaches in this pass, for the named
  reason carried from the seventh pass: the events
  form's naming place is the adopted design's
  derived register, and the row's cure is priced
  when it is named there. The seed-corpus gap
  recorded at the seventh pass stands beside it.

## What promotion to checkpoint-017 still requires

1. The finalized checkpoint published in the
   standing form: the folder manifest and the
   in-tree manifest the checkpoint's own in their
   finalized state (DV-034's closing leg, the
   candidate's promote_release.py stamp executed),
   their artifact digests verifying against the
   artifacts as built, and the manifest's
   screenshots count derived from the folder it
   describes (the r3 candidate's form, carried).
2. DV-031's cure in the published tree: the bundled
   evidence regenerated from the checkpoint's own
   build, or the stale set dropped.
3. DV-026's regression cured in the published tree
   (the hosted config free of the runtime location
   read, this side's scanner at 0 RUNTIME-SNIFF
   errors over it), or the boundary's rule restated
   with the runtime read inside it, on the record
   either line can read.
4. The touch-target sizing freed from its portrait
   media gate and its scope stated over the
   control classes (findings 4 and 5); the bay-SVG
   text collisions re-laid to zero pairwise
   intersections (finding 7); the palette's Back
   leg in FC-07/FC-16's form (finding 8); the
   jargon class's standing instances humanized or
   suppressed in the offline build (finding 6); the
   Register fallback's ID echo removed (finding
   10).
5. The candidate's answered legs verified on the
   promoted tree, in the promoted pass's own drive:
   the spatial carriage on both populations (SH-02,
   SH-03), the focused and axis forms (ZP-01,
   ZP-02), the extent statement (SH-04's spatial
   leg), the sub-44 census at portrait, landscape,
   and tablet, and the typographic census at zero.
6. The standing asks, carried into the promoted
   checkpoint as the candidate's manifest now
   carries them open: the canonical round trip or
   the five CB-SF items (DV-013); the 80-row
   register pack (DV-014); the density row's events
   leg (DV-017); the boot load (DV-023); the
   source_archive digest fields (DV-028); the
   entry_count convention stated (DV-032). RP-53
   and RP-127 stand open beside them, graded again
   on the promoted tree.

*Publication: GEMINI-CRITIC-CP017-R3-2026-12-21.md,
into Drive's Docs & Specs and Reports & Audits,
byte-identical to this home copy, verified by
read-back. The divergence register and the gap
register republished in the same act
(DIVERGENCE-REGISTER-2026-12-20.md and
GAP-REGISTER-2026-12-20.md, their standing copies
updated in place). Home copies:
webapp-loop/gemini-critic-cp017-r3.md,
webapp-loop/divergence-register.md, and
webapp-loop/gap-register.md. Drive IDs and read-back
figures stand in webapp-loop/drive-publication-inventory.md.
No GitHub main-advance, Vercel deployment, or fold
publication stands in this act: those legs fire only
on a promoted checkpoint-017.*
