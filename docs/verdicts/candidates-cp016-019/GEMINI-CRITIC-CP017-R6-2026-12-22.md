# Gemini-Critic: Checkpoint-017 R6 Candidate Graded Against the Standing Rows

A candidate grading, in the standing Gemini-critic leg's
form (WEBAPP-LOOP-PLAN.md section 5A), over Gemini's
checkpoint-017 r6 candidate (EAF-RELEASE-20261221-R17-
checkpoint-017-r6-candidate, Drive folder
1KBQ6TZrGZOnuVVwCjBBgzQ63a-_cLbYX, in the Releases
folder), an unpromoted candidate on checkpoint-016
(G-C4 v3.8.0, frozen and untouched as its base), graded
as a delta over the r5 candidate grading
(gemini-critic-cp017-r5.md) against the standing
registers as that pass left them. No promoted
checkpoint-017 stands; the standing tip remains
checkpoint-016. The candidate's own closure report
reads CANDIDATE_READY_FOR_EVAL, no self-graded PASS,
and names an independent blind critic as the act its
promotion waits on; this pass is that act on this
side. No devil's-advocate audit of the r6 candidate
stands in Drive at this pass's grading time (searched
by name; none stands): the candidate's defect register
cites internal steer items, not a published audit, so
this pass grades the closure's claims against the tree
and this side's drives with no Gemini audit of this
candidate to check. Gemini's audit of the r5 candidate
remains the latest on its line and is not re-graded
here.

This pass runs under the adversarial stance in its
full three-part form (section 5A, owner ruling
2026-12-21), in Challenge mode, the programme's
declared default for candidate gradings. The
presumption throughout is that the candidate is
flawed; every claim is graded as a case to be
defeated, passing only where this side's best attack
failed on evidence re-derived in this pass, and a
claim no attack reached stands ungraded, not passed.
Every attack names its seed where a seed covers the
case; an attack with no seed behind it is marked as
opinion; an uncovered case is stated as a seed-corpus
gap. No conviction stands bare: each carries its
attached plan or spec in the programme's priced
register form, or the stated reason none attaches.
The flow and navigation legs are graded against the
adopted flow and navigation design
(flow-navigation-design.md, design of record
2026-12-21) as their basis.

A candidate grading grades candidate evidence. No
row closes on it: the closing evidence for checkpoint
claims is a promoted checkpoint's published tree, and
every movement recorded below is candidate-grade,
standing until a promoted checkpoint-017 carries it.

## Findings first

1. The candidate form is complete, for the fifth
   candidate running on this line that this side has
   graded (r1, r3, r5, r6; r4 ungraded, a delta link
   in the r5 pass). The folder carries eight items.
   The repo tarball stands in the folder at 4,382,759
   bytes, SHA-256 8b1a768f... hashed by this side, its
   Drive MD5 (c5e2a976...) agreeing with this side's
   MD5 of the downloaded file. One form regression
   against r5 stands on the closure's face: the
   closure report names no tarball digest in its
   artifact table (its section 4 lists the two dist
   artifacts only, the tarball carried as "verified
   via tar integrity check (see closure message)"),
   where the r5 closure named its tarball's digest on
   its face; the digest the candidate's tarball
   stands at is this side's hash and the folder's MD5
   record, not a closure-named figure. Both dist
   artifacts verify byte-for-byte against the folder
   manifest and the closure report (offline
   tracker-app.html, 2,411,271 bytes, SHA-256
   cc4d24ec...; hosted, 2,417,942 bytes, SHA-256
   bc69cffd..., the folder's two hosted copies
   identical). The in-tree RELEASE-MANIFEST.json is
   the folder manifest field for field (modulo the
   retrieval wrapper), at SHA-256 6b0896ed.... The
   capture set stands in the folder it is claimed in:
   the screenshots folder lists 26 PNG files, and
   both manifests' screenshots blocks read 26, the
   count derived and agreeing. The set is halved
   against r5's 52 (two packs, four viewports, three
   themes standing in the folder's names); the count
   is the candidate's own and is graded as such at
   finding 2. The tree extracts to 1,134 entries, 974
   files, 0 symlinks, 0 node_modules. The unified
   gate report reads 7 of 7 PASS with its own verdict
   field reading PASS, the first candidate on this
   line whose gate report stands whole at PASS: the
   anti_slop_dom leg, FAIL at exit 2 in every prior
   candidate's report, reads PASS at exit 0 on the
   ported Node Playwright stack. The report is
   carried at its true result in the closure, and
   graded at finding 4.
2. DV-034's two legs are answered in form at
   candidate grade for the fourth candidate running.
   The tree's RELEASE-MANIFEST.json is the
   candidate's own: release_id EAF-RELEASE-20261221-
   R17-checkpoint-017-r6-candidate, version 3.9.0,
   candidate_revision r6, status
   CANDIDATE_READY_FOR_EVAL, immutable false, its
   closure list the candidate's own
   (closed_in_cp017_r6), its screenshots block
   reading 26 against the folder's 26. The promote
   tooling stands further hardened in this tree
   (promote_release.py: --min-screenshots now
   fail-closed at a default of 32, and a --gate-report
   PASS check stands added). One form tension stands
   on the candidate's own face: the capture set the
   candidate publishes is 26, below the floor of 32
   its own hardened promote tooling sets, so a
   promotion run at default settings against a
   26-capture folder fails the tooling's own gate.
   The tension is the candidate's to resolve on the
   record (a finalized capture set at or above the
   floor, or the floor restated with its ground);
   it is recorded here as a packaging defect of
   DV-034's class, not a tree defect. The row moves
   at candidate grade; its closing evidence remains
   the promoted checkpoint-017's finalized stamp,
   graded by reading that tree.
3. The DV-026 regression stands in this tree,
   unaddressed in its convicted instance, against
   the closure's FIXED claim. The closure's defect
   register records DV-026 FIXED at
   SpatialModelsPanel.tsx ("Removed urlPack; isMt
   driven purely by population"), and that panel's
   read does not stand in this tree. The read the
   r3 and r5 passes convicted stands verbatim where
   it stood: src/adapters/hosted-web/config.ts line
   14 still resolves the pack from a
   window.location.search ?pack= read inside
   resolveHostedConfig, the same line, the same form.
   The tree's own adapter boundary document states
   the rule the read breaks (docs/governance/ADAPTER-BOUNDARY.md
   line 5: no runtime sniffing, never via
   window.location checks), as at r3 and r5. The
   closure's claim answers a second instance in the
   UI layer and leaves the convicted instance in the
   adapter standing; a claim of cure that does not
   reach the convicted file is contradicted on this
   side's read of the tree. The theme's own
   location.search reads in UnifiedApp.tsx (opsTab,
   polarity, motion) are the theme's standing form,
   present in the prior candidates' trees and not
   the row's convicted instance; they are recorded
   here so the conviction is not read wider than its
   evidence. DV-026 stays closed on its
   checkpoint-014 evidence; the regression is noted
   on the row at candidate grade for the third
   candidate running, and the promoted pass reopens
   the row if the finalized tree carries the read.
4. The gate battery's standing FAIL is discharged
   on the builder's record, corroborated at the
   legs this side re-derived. The unified gate
   report (read whole via the media route) reads
   cb0_constraints 19/19 PASS, cp016_static 8/8,
   anti_slop_static PASS, file_line_cap PASS,
   sds_scanners 30/30, playwright_loaded_gate 31/31
   PASS with zero page and console errors, and
   anti_slop_dom PASS at exit 0, its verdict field
   PASS. The in-tree copy of the same report stands
   in evidence/ at the same verdict. This side's own
   run of the tree's cb0 scanner copy over the
   candidate tree reads 19/19 PASS, errors=0, notices
   23, agreeing with the report's cb0 leg; the
   scanner file is byte-identical to the r3 and r5
   trees' copies. The battery as run by Gemini is
   not re-run by this side and stands ungraded as a
   run, per the standing partition; what this pass
   grades is that the report now stands at its true
   result in the closure (no FAIL carried silently,
   as the r3 and r5 closures also stood), and that
   the legs this side attacked independently
   (findings 5 to 13) agree with the PASS the report
   claims on the surfaces they cover.
5. The sizing scope leg moves in both directions.
   Cured: the media surface's viewer controls, one
   of the r5 pass's two standing instances. On this
   side's phone drive of the media route, the seven
   .ui-mv-controls buttons measure 44x44 (one at
   85x44), against r5's 36x29 zoom controls; the
   closure's P2-2 claim stands verified on this
   side's drive. Standing: the BI Pareto empty
   state's Import Pack button still measures 78x20
   on the no-pack phone home (class amv-mini-btn),
   the same instance as at r3 and r5, untouched by
   the candidate's HOME-0 collapse, which re-forms
   the zero-value KPI cards and leaves the button
   where it stood. New: the phone spatial surface
   carries a sub-44 class the candidate's own AMV-UI
   item introduced. This side's census at 390x844
   reads 12 sub-44 visible boxes (8 sub-24) on the
   spatial surface: the two help buttons at 22x22
   (their 44px hit targets standing in source, as
   before), the header's Search and Packs controls
   and the Home sub-tab at 36 tall, and the ViewCube
   snap controls the AMV-UI unification retired the
   old camera bar into (Snap to Top view 34x17, Snap
   to Front and Side views 17x25, Snap to Isometric
   view 8x8, REAR and FIT at 20x9, Orbit at 54x37).
   A cure that unifies a control set into a cube
   whose faces measure 8x8 on the phone has moved
   the sizing defect, not closed it. At 844x390 and
   768x1024 the spatial census reads only the two
   help buttons, as at r5: the gate leg stands at
   landscape and tablet. The claim as billed (the
   closure's P2-2 leg, media toolbar only) stands;
   the claim as an operator reads it (touch targets
   are 44px) stands contradicted on the phone
   spatial surface in the new instance class.
6. The bay plan's SVG text collisions stand cured.
   This side's pairwise measurement of the published
   bundle reads 0 intersecting text boxes in the
   bay-plan SVG (32 texts) and 0 in the relation-graph
   SVG (12 texts) at each of 1440x900, 390x844,
   844x390, and 768x1024, as at r5. The scroll cue
   stands (the cue's computed display reads block at
   390x844, the sub-tab bar clips 0px, no horizontal
   overflow at phone width), as at r5.
7. The command palette's Back leg stands on its
   route and close legs; its focus leg reads weaker
   in this pass. On this side's drive in the r5
   pass's history form (audit route, then home, the
   palette opened on home), browser Back leaves the
   hash at #/home and closes the palette, as at r5;
   the active element after Back reads BODY in this
   pass, against r5's BUTTON. The difference is
   recorded, not convicted: this pass opened the
   palette by a scripted click on the Search control
   rather than the r5 drive's locator form, and the
   focus target after an overlay close is a function
   of the opener; the route leg, the leg FC-07 and
   FC-16 convict, stands. The closure's CP-ROOM item
   (PACK_ROOMS_BY_ID populated, quiet section
   headers, G R / G P / G S shortcuts) was not
   reached by this pass's rendered census and stands
   ungraded here.
8. The audit packet's formatted-label positive leg
   stands in one instance on this side's own drive,
   narrowing the r5 partition. In source,
   AuditPacketView.tsx carries the label formatter
   and the cured storage line, as at r5. On this
   side's loaded drive (the register of record's
   Motor T pack standing), the packet surfaces read
   zero occurrences of the raw tokens missing_status,
   awaiting_order, count_vs_design, and shipped_zero,
   no "Backend:" string, and the storage line
   standing in its cured form ("Storage: Local
   browser (offline)") on the rail Audit surface;
   and on the FSMAO audit surface the formatted
   label "Awaiting Order" stands rendered once,
   where the r5 drive's register pack computed zero
   shortfall classes and rendered none. The positive
   leg is therefore no longer wholly on the
   builder's record: one formatted label stands on
   this side's drive. The remaining labels' positive
   instances, and the EAF packet leg (no audit
   capture stands among the candidate's 26), stand
   on the builder's and the closure's records, as at
   r5.
9. The jargon class stands where r5 left it. The
   softened form stands in source
   (SpatialModelsPanel.tsx line 285 renders "max
   delta {value}"); on this pass's spatial drives
   neither the raw nor the softened form rendered
   (the parity stat did not stand on the faces
   reached), and zero of the r2 ban list and zero of
   the r3 pass's further instances read in the live
   DOM. The class is RP-08's, at candidate grade,
   standing in the one softened source instance.
10. The Register fallback's ID echo stands cured.
    This side's loaded drive reads the register
    pack's rows under their real distinct titles
    (MT-00001 TRUCK, UTILITY: CARGO/TROOP CARRIER;
    MT-00002 TRUCK, CARGO, 7-TON, MK23 (MTVR)), the
    Name cells free of the row ID the ID column
    already carries, as at r5.
11. The representation family is exercised on this
    pass, from the loaded state, on this side's own
    drive (the register of record's Motor T records
    pack, 80 items, imported through the Packs panel
    into the candidate's offline bundle): the header
    reads the loaded pack's population
    ("motor-transport Tracker"), the Register stands
    at 25 visible rows with zero empty cells, the
    detail read carries no "Not set", and the drives
    record zero page or console errors. Against the
    family's rows: RP-53 does not move (the Qty
    (OH / REQ) column reads "-" on MT-00001 and
    MT-00002 on this drive, the dash standing as the
    value, as on every candidate on this line).
    RP-127 does not move (the relation filter renders
    the raw tokens as its chips, [depicts, documents,
    evidences], read rendered on this side's media
    drives at desktop and phone widths,
    MediaMappingsTab.tsx line 189 in this tree).
    RP-09 is not moved (no instance read on the
    faces this pass reached). RP-123, closed at the
    seventh pass, was not re-attacked and stands as
    closed.
12. The r1 to r5 spatial standings re-verify on r6.
    SH-02's carriage: 29 EAF models stand in the
    no-pack scope ("29 embedded (EAF)"), the panel
    heading "Spatial Models & Bay", "No models
    embedded" at zero. SH-03's branch: with the Motor
    T pack standing in this side's drive, the panel
    reads "Spatial Models & Fleet Archetypes" and "7
    embedded (Motor T)", and the isolation paragraph
    does not stand. ZP-01's focused form: the
    fullscreen dialog opens from the Expand control
    and closes on Escape on this drive. SH-04's
    spatial leg stands (the counts on the face, both
    populations). SH-01 was not re-attacked in this
    pass beyond the standing reads and stands where
    r5 left it (the Home sub-tab "Spatial", the
    palette entry "Spatial Graph & 3D/2D Viewer",
    DG-1's named entry not standing); the candidate
    claims no movement on it. SH-04's item-record leg
    and SH-05 stand: the item detail read on this
    drive carries no model standing and no
    inspect-model act, and the Place view's new Open
    Spatial Map jump (the closure's PLACE-1) was not
    read on the detail face in this pass.
13. DV-031 moves in its folder half, and in part of
    its in-tree half, against the closure's FIXED
    claim for the whole row. The folder half stands
    met at candidate grade for the fourth candidate
    running: the candidate's own 26 captures stand
    in its folder, the manifests' counts derived and
    agreeing. The in-tree half moves for the first
    time since the row opened: evidence/ now carries
    two records of the candidate's own runs
    (cp017_r6_unified_gate_report.json, its verdict
    PASS agreeing with the folder's report, and
    cp017_r6_node_visual_verify.json). It does not
    close: ax_skeleton.json stands verbatim as the
    base checkpoint's record (naming checkpoint-016
    at v3.8.0 with candidate_revision "r6", generated
    2026-12-21T15:42:00Z, the cp016-r6 run's stamp),
    and evidence/loaded still carries the base's set
    (the six cp016-r6 captures and
    r6_playwright_audit.json, whose own header names
    checkpoint-016 at v3.8.0). The closure's register
    entry ("Replaced with scrubbed cp017_r6_* JSONs")
    is true of the two JSONs it names and false of
    the set: the skeleton and the loaded captures
    were not replaced. The row stands open on those
    two legs.
14. The standing asks stand open, carried by name in
    the candidate's own manifest open_items (CB-SF11
    with DV-013, DV-014, DV-017, DV-023, DV-028,
    DV-032), and this pass grades each against the
    candidate: DV-013, no round-trip run against the
    candidate's artifacts stands (the harness stands
    in-tree, the run does not, and none is claimed);
    DV-014, no 80-row register pack stands in the
    tree (packs/ carries eaf and the 612-row motor-t
    showcase, its manifest's population note again
    distinguishing itself from the 80-row unit
    register); DV-017, no events destination stands
    in the navigation model this side's drives read
    (the rail at 14 destinations in four groups), and
    no events face stands in the candidate's capture
    set; DV-023, the boot leg stands (every drive in
    this pass booted the offline bundle at "No pack
    loaded"); DV-028, the motor-t manifest's
    source_archive again reads as a bare name
    (motor-t-spatial-assets-v3.1.0.zip) with no bytes
    or SHA-256 fields, re-read in this tree, the EAF
    manifest in the same tree carrying both fields
    (source_archive_bytes 410086, source_archive_sha256
    abcfa894...) and its entry_count_convention by
    name; DV-032, the motor-t count reconciles
    arithmetically on its face (entry_count 154
    against format_counts 64 + 83 + 7) and states no
    convention on its own face, the EAF manifest in
    the same tree stating its convention
    (assets_only_excluding_manifest), as at
    checkpoint-016 and every candidate since. DV-027,
    closed at the seventh pass, does not stand in the
    candidate's carried list, correctly. DV-035,
    closed at the seventh pass, shows no regression
    (the offline artifact reads zero drive.google.com,
    zero docs.google.com, and zero @import on this
    side's own read).
15. Version parity verifies at candidate grade:
    package.json 3.9.0, the server's VERSION "3.9.0"
    at router.ts line 24, the playwright pin at
    1.52.0 in devDependencies (the closure's
    PW-NODE-1 cure standing in the tree), both
    artifacts carrying 3.9.0 and checkpoint-017 faces
    and zero "3.8.0" strings. This side's own
    character census reads zero em-dash and zero
    middot in both artifacts, agreeing with the
    manifest's per-artifact counts (the Wave 11
    typographic cure standing). The comment layer
    carries the base's name in the offline artifact
    (three "checkpoint-016" strings and one "R7
    stabilization" string on this side's census, the
    CSS comment headers of the prior layers), CC-1's
    class, recorded as a note on DV-025's mirror; the
    version faces themselves do not split, and
    DV-025's closure is not disturbed.

## Census: what the candidate is

Checkpoint-017 r6 candidate: folder
EAF-RELEASE-20261221-R17-checkpoint-017-r6-candidate
(Drive ID 1KBQ6TZrGZOnuVVwCjBBgzQ63a-_cLbYX) in the
Releases folder, modified 2026-12-22 04:52 UTC,
carrying eight items: the closure and gate report
(CP017-R6-CLOSURE-AND-GATE-REPORT, a Drive document),
RELEASE-MANIFEST.json (3,593 bytes as listed, MD5
agreeing with the folder listing), the repo tarball
eaf-checkpoint-017-r6-candidate-repo-layout.tar.gz
(4,382,759 bytes, SHA-256 8b1a768f..., Drive MD5
c5e2a976...), the offline artifact tracker-app.html
(2,411,271 bytes, SHA-256 cc4d24ec...), the hosted
artifact as index.html and tracker-app-hosted.html
(2,417,942 bytes each, one digest, SHA-256
bc69cffd...), unified-gate-report.json (7 of 7 PASS,
its verdict field PASS), and the screenshots folder
(26 PNG files). Built on checkpoint-016 (G-C4 v3.8.0,
frozen) as its named base; the candidate's faces read
v3.9.0 / checkpoint-017, candidate_revision r6. The
tree extracts to 1,134 entries under repo/ (dist and
dist-hosted artifacts in-tree, the server half in-tree,
evidence/ carrying two records of the candidate's own
runs beside the base checkpoint's skeleton and loaded
set). Its named trigger set is an internal defect and
refinement register (a user steer and three internal
critic items, cited by their internal IDs), answered
item by item in the closure; no devil's-advocate audit
of this candidate stands in Drive. No promoted
checkpoint-017 folder stands, EAF-RELEASE-INDEX.json
is unchanged, and checkpoint-016 remains the line's
tip, standing on origin main at 6b67812.

## Verification, as run by this side

- Folder census re-derived: the candidate folder's
  Drive listing (eight items, above); the
  screenshots folder listed at 26 files with names
  and sizes.
- Tarball and artifacts hash-verified: the tarball
  at 4,382,759 bytes, SHA-256 8b1a768f..., its Drive
  MD5 agreeing with this side's MD5; both dist
  artifacts at the manifest's and closure's digests
  (cc4d24ec... offline, bc69cffd... hosted), hashed
  from the folder's own files; the in-tree manifest
  at SHA-256 6b0896ed..., the folder and in-tree
  manifests agreeing field for field as read.
- Closure report read whole via the export route:
  its Playwright root-cause section, its defect and
  refinement register (PW-NODE-1, DV-026, MAN-VP,
  PROM-1, DV-031, P2-1, P2-2, P2-4, CP-ROOM, AMV-UI,
  HOME-0, PACKS-1, PLACE-1), its gate table (7 of 7
  PASS), and its artifact table. Folder manifest
  read whole via the media route: its identity
  fields, its artifacts table, its closed_in_cp017_r6
  list, its screenshots block (count 26), and its
  open_items (the blind-critic requirement and the
  carried asks CB-SF11 with DV-013, DV-014, DV-017,
  DV-023, DV-028, DV-032). unified-gate-report.json
  read via the media route: 7 of 7 gates PASS, the
  report's own verdict field PASS.
- No devil's-advocate audit of the r6 candidate
  stands in Drive (searched by name at grading
  time); the r5 audit was graded in the r5 pass and
  is not re-graded here.
- The tree extracted and read: the in-tree manifest
  read whole; the packs census (packs/eaf and
  packs/motor-t only); both pack manifests read (the
  motor-t manifest's source_archive and convention
  legs, the EAF manifest's digest fields and
  convention); src/adapters/hosted-web/config.ts at
  line 14 and docs/governance/ADAPTER-BOUNDARY.md at line 5;
  the SpatialModelsPanel.tsx urlPack read's absence
  and its line 285; UnifiedApp.tsx's location.search
  reads; AuditPacketView.tsx's formatter and storage
  line; MediaMappingsTab.tsx at line 189;
  promote_release.py's --min-screenshots default and
  --gate-report check; package.json's version and
  playwright pin; evidence/ listed whole and its
  skeleton and loaded audit read.
- This side's run of the tree's cb0 scanner copy
  over the candidate tree: 19/19 PASS, errors=0,
  notices 23. This side's own em-dash, middot, and
  URL census over both artifacts (findings 14 and
  15).
- The offline bundle driven in fresh profiles on
  this side's instrument (headless Chromium,
  playwright-core), desktop, phone, landscape, and
  tablet widths: booted at no pack loaded; the
  spatial surface read in the no-pack scope (29 EAF
  models standing, the jargon lists at zero in the
  live DOM); the bay-plan and relation-graph SVGs'
  text collisions measured pairwise at four
  viewports (zero at each); the scroll cue's
  computed display and the sub-tab bar's clip read
  at phone width; the sub-44 census run at 390x844
  (home, spatial, media), 844x390, and 768x1024 in
  the census form the claim itself names (the media
  viewer controls at 44x44 on the phone media route;
  the BI empty state's button at 78x20; the phone
  spatial ViewCube class at finding 5); the palette
  opened and browser Back driven in the r5 pass's
  history form (finding 7); the register of record's
  Motor T records pack imported through the Packs
  panel (80 items standing); the Register read
  loaded (25 rows, zero empty cells, the quantity
  column's two dash rows, the rows' distinct real
  titles); the item detail read (no model standing,
  no model act, no "Not set"); the audit surfaces
  read loaded (the storage line standing, the raw
  shortfall tokens at zero, one formatted label
  rendered on the FSMAO surface); the media
  surface's filter chips read rendered (the
  "evidences" chip standing); the spatial surface
  read with the Motor T pack standing (7 archetypes,
  no isolation paragraph); the fullscreen dialog
  opened and Escape-closed; zero page or console
  errors across all drives. Captures stand in this
  side's grading workspace (cp017-r6-watch/drive).
- Not run, each for its stated ground: Gemini's
  unified gate battery as run by Gemini
  (corroborated at artifact identity, the cb0 leg,
  and the drives above, ungraded as a run here);
  the anti-squish sweep's zero as a count (its cure
  classes attacked and measured at findings 5 and
  6, the count itself standing on the builder's
  record, as at r5); the canonical round trip
  (DV-013's missing run, not this pass's to
  manufacture); the audit packet's remaining
  formatted-label positive instances and the EAF
  packet leg (one label stands on this side's
  drive, finding 8; no audit capture stands in the
  candidate's set for the EAF leg); the palette's
  CP-ROOM items (not reached by this pass's rendered
  census, finding 7); a rendered census of all seven
  Motor T archetypes for the painter's-algorithm
  item (not re-attacked in this pass, as at r5).

## The promotion list, graded against the candidate

The list is the r1 verdict's, graded against r6
through the r3 and r5 gradings:

1. The finalized checkpoint published in the
   standing form: not met (this is a candidate).
   The candidate form itself stands complete for
   the fifth candidate running on this line, with
   two form items standing on its face: the closure
   names no tarball digest (finding 1), and the
   candidate's capture set stands below the floor
   its own promote tooling sets (finding 2).
2. DV-031's cure in the published tree: unmet in
   its skeleton and loaded legs, met in its folder
   half, and newly met in part in-tree (the two
   cp017_r6 records standing in evidence/, finding
   13).
3. The candidate's answered legs verified on the
   promoted tree: pending promotion. At candidate
   grade the media viewer controls leg of the
   sizing scope falls (finding 5), the gate
   battery's standing FAIL is discharged on the
   builder's record (finding 4), the audit packet's
   positive leg stands in one instance on this
   side's drive (finding 8), and DV-026 stands
   regressed for the third candidate running
   against a FIXED claim that does not reach its
   file (finding 3).
4. The standing asks carried into the promoted
   checkpoint: met in carriage form at candidate
   grade (the candidate's own manifest carries them
   open by name); graded item by item at finding 14,
   all standing open as graded there.

## Register movement

No row closes on candidate evidence, and no row is
added. In the divergence register, a head-history
paragraph records this pass; candidate notes are
appended to DV-031 (candidate note 8: the folder
half met for the fourth candidate running; the
in-tree half moved in part, the two cp017_r6 records
standing, the skeleton and loaded legs standing),
DV-034 (candidate note 7: both manifest legs
answered in form for the fourth candidate running;
the promote tooling's floor tension recorded), and,
against their closed-residue lines, DV-026 (the
runtime location read standing regressed in this
tree at candidate grade for the third candidate
running, against the closure's FIXED claim at a
different file; the row stays closed on its
checkpoint-014 evidence, and the promoted pass
reopens it if the finalized tree carries the read)
and DV-025 (parity verified at candidate grade; the
comment-layer note of finding 15; the row stays
closed on its checkpoint-013 evidence). In the gap
register, the section 3 mirrors of DV-026, DV-031,
and DV-034 carry the same notes in brief; RP-08
(section 9) carries a candidate note recording the
jargon class's r6 standing (the softened instance in
source, unrendered on the faces reached); RP-53
carries a candidate note recording the quantity dash
on this side's drive, on both populations as the
line stands; RP-127 carries a candidate note
recording the "evidences" chip in source and
rendered on this side's drives; ZP-02 (section 12)
carries a candidate note recording the media viewer
controls cured on this side's drive, the BI empty
state's button standing, and the phone spatial
ViewCube class standing new; ZP-04 carries a
candidate note recording the bay-SVG text collisions
standing cured at candidate grade on this side's own
pairwise measurement at four viewports; SH-01 to
SH-04 (section 13) carry candidate notes recording
the naming standing and the carriage, branch, and
extent legs as re-verified at finding 12. The
divergence register stands at 35 rows all-time: 23
standing whole (19 open, 4 closed), 12 archived as
closed residues, its counts unchanged by this pass.
The gap register stands at 429 items, its counts
unchanged.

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
  the folder's tarball and artifacts and list the
  folder's captures at their count. It failed in
  substance: the artifacts verify at the manifest's
  digests, the tarball's MD5 agrees with the
  folder's record, and 26 captures stand listed,
  both manifests' counts reading 26 with them. It
  succeeded on one face only: the closure names no
  tarball digest (finding 1).
- The in-tree manifest is a predecessor's again
  (DV-034's case). Attack: read the tree's manifest
  against the candidate's own identity. It failed:
  the file is the candidate's own, correctly stamped
  as a candidate, field for field the folder's.
- The gate battery still fails its DOM leg (the
  r1 to r5 standing case). Attack: read the gate
  report whole and re-run the cb0 leg on this side.
  It failed on the record: 7 of 7 PASS, the report's
  verdict field PASS, the in-tree copy agreeing, and
  this side's cb0 run at 19/19. The battery as run
  by Gemini stands ungraded as a run; the FAIL that
  stood on every prior candidate's face does not
  stand on this one's.
- The viewer still ships empty (SH-02's case).
  Ammunition: CAD viewport-first discipline (the
  home-defect register's anchor; the design section
  6.4). Attack: drive the published bundle to the
  spatial surface on both populations and read the
  model standing. It failed: 29 EAF models stand in
  the no-pack scope and 7 Motor T archetypes stand
  with the pack loaded, as at r1, r3, and r5.
- The Motor T branch still withholds its own corpus
  (SH-03's case). Attack: the same drive on the
  population the deployment serves by default. It
  failed: the panel serves the pack's archetypes and
  the isolation paragraph does not stand.
- The media toolbar still measures 36x29 (the r5
  scope case, P2-2's ground). Attack: this side's
  phone census of the media route's viewer controls.
  It failed: the seven controls measure 44x44 (one
  85x44).
- The bay plan's text still collides (the r3
  conviction's case). Ammunition: FC-25's density
  leg. Attack: this side's pairwise measurement of
  both SVGs at four viewports. It failed: 0
  intersections in 32 bay texts and 12 graph texts
  at every viewport, as at r5.
- Back still unwinds the route (FC-07/FC-16's case).
  Attack: the r5 pass's history form, palette open
  on home, browser Back. It failed on the route and
  close legs: the hash holds at #/home and the
  overlay closes. Its focus leg read BODY here,
  recorded at finding 7.
- The audit packet still leaks its raw class tokens
  (the r4 audit's P1-1 case). Attack: the loaded
  drive of the packet surfaces, census of the four
  raw tokens and the backend string. It failed:
  zero raw tokens, the storage line in its cured
  form, and one formatted label standing rendered.
- The Register fallback still echoes the row ID
  (the r3 P2-E case). Attack: read the loaded drive.
  It failed: the register pack's rows carry real
  titles, the Name cells free of the echo.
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

- DV-026 is FIXED (the closure's register claim).
  The attack succeeded for the third candidate
  running, and against the claim's own form: the
  closure cures a read in the panel and names the
  row fixed, while the convicted read stands
  verbatim at config.ts line 14 in the adapter the
  row is about (finding 3).
- Touch targets are 44px (the claim as an operator
  reads it). The attack succeeded in two instances
  and failed in one: the BI empty state's Import
  Pack button at 78x20 stands for the third
  candidate running, and the phone spatial surface's
  ViewCube snap controls stand at 8x8 to 34x17, a
  class the candidate's own unification introduced;
  the media viewer controls, attacked on the same
  claim, stand at 44x44 (finding 5).
- The bundled evidence is the candidate's own
  (DV-031, the closure's FIXED claim). The attack
  succeeded in part, for the first time in part
  only: two records in evidence/ are the candidate's
  own runs, and the skeleton and the loaded set are
  still the base checkpoint's, the loaded audit
  naming checkpoint-016 in its own header (finding
  13). It failed on the folder leg: the candidate's
  own 26 captures stand in its folder.
- The quantity column states a value or an honest
  absence (RP-53). The attack stands: "-" on the
  end-item rows of this side's drive, as on every
  candidate on this line.
- The media surface's vocabulary is operator-facing
  (RP-127). The attack stands: the filter renders
  the raw token "evidences" as its chip, in source
  and on this side's rendered drives.
- The standing asks (DV-013, DV-014, DV-017,
  DV-023, DV-028, DV-032). Each attack stands as
  finding 14 grades it: no round-trip run, no
  80-row pack, no events destination in the model
  read, no boot leg, no digest on the
  source_archive, no convention on the motor-t
  manifest's face.

Ungraded in this pass (no attack mounted; not
passed):

- Gemini's unified gate battery as run by Gemini
  (cb0 at 19/19, cp016_static, anti_slop_static,
  the file line cap, the sds scanners at 30/30,
  the loaded gate at 31/31, anti_slop_dom):
  corroborated at artifact identity, this side's
  cb0 run, and the drives, and no further.
- The anti-squish sweep's zero as a count: its cure
  classes were attacked at their legs (findings 5
  and 6); the sweep's own records and script are not
  in the candidate's tree, so the count itself
  stands on the builder's record.
- The closure's CP-ROOM items (PACK_ROOMS_BY_ID
  populated, palette section headers, the G-key
  shortcuts) and PLACE-1's Open Spatial Map jump on
  the faces it serves: not reached by this pass's
  rendered census.
- The audit packet's remaining formatted-label
  positive instances and the EAF packet leg: one
  label stands on this side's loaded drive
  (finding 8); the rest stand on the builder's
  verification record and the closure.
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
grades them on its tree. Two of the r5 pass's
standing convictions are discharged at candidate
grade in this pass and are not re-entered: the media
viewer controls leg of the sizing scope (finding 5),
and the gate battery's anti_slop_dom standing (its
cure executed in the candidate's own gate stack and
graded at finding 4 on the builder's record,
corroborated as partitioned there).

- DV-026 (the runtime location read standing
  regressed, against a FIXED claim). The cure is
  the boundary's own form, unchanged from r3 and
  r5: pack selection reaches the hosted config
  through the adapter's served configuration or the
  compile-time constant, never window.location in
  the resolver; the cure is executed in the file
  the row names (src/adapters/hosted-web/config.ts),
  not in a second file beside it. It attaches to
  the row; the promoted pass grades the finalized
  tree's config.ts and this side's scanner reading
  over it.
- The touch-target sizing's scope (finding 5). The
  remaining cure is the scope leg alone, now in two
  instances: the 44px rule stated over the control
  classes themselves, not over enumerated containers
  and surfaces, so the BI empty state's button and
  the spatial ViewCube's snap controls stand inside
  it. Priced inside the shell claim that owns the
  polish stylesheet; it attaches to ZP-02's row as
  the sizing form of the axis class.
- The jargon class's standing instance (finding 9).
  The cure is RP-08's standing form (a served label
  mapping at the seam; surfaces render display
  values, never field names), applied to the parity
  stat's label. It attaches to RP-08's row.
- RP-53 (the quantity dash standing as a value).
  The cure is priced in the alternatives census at
  its row: per-row absence renders in the surface's
  absence form, never a dash standing as the value.
  It attaches to the row; the promoted pass grades
  the column again on both populations.
- RP-127 (the "evidences" chip). The cure is priced
  in the alternatives census at its row: the filter
  pills render through the label map, the map's home
  priced open with RP-120. It attaches to the row.
- DV-031 (the in-tree evidence is in part the base
  checkpoint's). The cure is the checkpoint form's
  own evidence contract, as at checkpoint-016, r1,
  r3, and r5: evidence bundled in a finalized
  checkpoint is that checkpoint's own runs; the cure
  is the regeneration leg of the release act,
  attached to the row, its remaining scope the
  skeleton and the loaded set. No code component
  attaches because no product surface is defective;
  the defect is in the release's own packaging.
- DV-034 (the closing leg: the finalized stamp; the
  floor tension). The cure stands in the candidate's
  own tooling (promote_release.py stamps
  FINALIZED_PASS and immutable true before final
  packaging, its screenshots leg fail-closed); the
  finalized run carries a capture set at or above
  the tooling's floor of 32, or the floor restated
  on the record with its ground, and the closure
  names the tarball's digest on its face in the r5
  form. It attaches to the row.
- SH-01 (the destination naming). The cure is DG-1
  in the spatial hiddenness account (the model of
  record carries the capability as a named entry),
  priced at 1 there; the candidate's sub-tab and
  surface naming are the cure's first legs standing.
  It attaches to the row.
- SH-04 (the item record's model standing). The
  cure is DG-3's second form (a model standing on
  the item record in both directions), priced at
  the row. It attaches to the row.
- The comment-layer checkpoint names (finding 15).
  The cure is CC-1's standing form: comment prose
  naming a dropped or prior form is cut in the claim
  of the component the comment stands in; the
  artifact strings ride the stylesheets' next claim.
  It attaches to DV-025's mirror as a note, the
  parity closure undisturbed.
- DV-023 (no boot leg in the hosted adapter). The
  cure form is named on the row (the adapter gains
  the boot-load leg, as this side's deployed cure
  proved in form); no priced component attaches in
  this pass because the checkpoint line has not
  adopted the leg as a component. A named state, not
  a silent one, as at the seventh pass.
- DV-028 (source_archive carries no digest). The
  cure attaches to the row: the pack build carries
  the source archive's digest fields on the
  manifest, in the form the tree's own EAF manifest
  already carries. One field set, no surface work.
- DV-032 (the motor-t count states no convention).
  The cure is named on the row and priced at the
  pack build: state the convention on the pack
  manifest's face, in the form the EAF manifest in
  the same tree already carries.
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
   artifacts as built, the closure naming the
   tarball's digest on its face, the manifest's
   screenshots count derived from the folder it
   describes, and the finalized capture set standing
   at or above the promote tooling's floor of 32 or
   the floor restated on the record with its ground
   (the r6 candidate's form, carried).
2. DV-031's cure in the published tree: the bundled
   evidence regenerated from the checkpoint's own
   build in whole (the skeleton and the loaded set
   included), or the stale set dropped.
3. DV-026's regression cured in the published tree,
   in the file the row names (the hosted config free
   of the runtime location read, this side's scanner
   at 0 RUNTIME-SNIFF errors over it), or the
   boundary's rule restated with the runtime read
   inside it, on the record either line can read.
4. The touch-target sizing's scope stated over the
   control classes, so the BI empty state's button
   and the spatial ViewCube's snap controls stand
   inside it (finding 5); the jargon class's standing
   instance humanized (finding 9); the Register
   quantity column's absence form (RP-53); the media
   filter's label map (RP-127).
5. The candidate's answered legs verified on the
   promoted tree, in the promoted pass's own drive:
   the spatial carriage on both populations (SH-02,
   SH-03), the focused and axis forms (ZP-01,
   ZP-02), the extent statement (SH-04's spatial
   leg), the sub-44 census at portrait, landscape,
   and tablet over all surfaces, the SVG collision
   measurement at zero, the palette's Back form, the
   audit packet's labels on a pack whose classes
   stand, the gate report standing at PASS on the
   finalized tree's own run, and the typographic
   census at zero.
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

*Publication: GEMINI-CRITIC-CP017-R6-2026-12-22.md,
into Drive's Docs & Specs and Reports & Audits,
byte-identical to this home copy, verified by
read-back. The divergence register, the gap register,
and the verdict index republished in the same act
(DIVERGENCE-REGISTER-2026-12-20.md,
GAP-REGISTER-2026-12-20.md, and
VERDICT-INDEX-2026-12-21.md, their standing copies
updated in place; the index's repo copy updated on
branch gap-register-2026-12-20). Home copies:
webapp-loop/gemini-critic-cp017-r6.md,
webapp-loop/divergence-register.md,
webapp-loop/gap-register.md, and
webapp-loop/verdict-index.md. Drive IDs and read-back
figures stand in webapp-loop/drive-publication-inventory.md.
No GitHub main-advance, Vercel deployment, or fold
publication stands in this act: those legs fire only
on a promoted checkpoint-017.*
