# Gemini-Critic: Checkpoint-017 R8 Candidate Graded Against the Standing Rows

A candidate grading, in the standing Gemini-critic leg's
form (WEBAPP-LOOP-PLAN.md section 5A), over Gemini's
checkpoint-017 r8 candidate (EAF-RELEASE-20261221-R17-
checkpoint-017-r8-candidate, Drive folder
1D7H9i-WMaISvUgasWzlEOpbZtLxlfrkO, in the Releases
folder), an unpromoted candidate on checkpoint-016
(G-C4 v3.8.0, frozen and untouched as its base), graded
as a delta over the r6 candidate grading
(gemini-critic-cp017-r6.md). The r7 candidate was never
graded by this side and enters this pass only as a
delta link: the r8 closure names it as its prior base,
and the r8 tree's evidence set carries two of its
records (finding 10). No promoted checkpoint-017
stands; the standing tip remains checkpoint-016. The
candidate's own closure report reads
CANDIDATE_READY_FOR_EVAL, no self-graded PASS, and
names an independent blind critic as the act its
promotion waits on; this pass is that act on this
side. A devil's-advocate audit of the r8 candidate by
Gemini stands in Drive (DEVILS-ADVOCATE-CRITIC-CP017-
R8-2026-12-22.md, FAIL / HOLD, 1 P0, 4 P1, 2 P2); it is
graded as evidence at finding 15, its claims checked
against this side's own reads, not inherited.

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

1. The candidate form is complete, and the two form
   items the r6 pass left standing on the r6
   candidate's face are both cured. The folder
   carries nine items. The repo tarball stands in
   the folder at 4,182,746 bytes, SHA-256 f5f5f228...
   hashed by this side, its Drive MD5 (c6c744d4...)
   agreeing with this side's MD5 of the downloaded
   file, and the closure names that digest on its
   face in its artifact table (section 4), in the r5
   form the r6 closure dropped. Both dist artifacts
   verify byte-for-byte against the folder manifest
   and the closure report (offline tracker-app.html,
   2,419,742 bytes, SHA-256 9ae97b0a...; hosted,
   2,426,413 bytes, SHA-256 15eaaed2..., the folder's
   two hosted copies identical, and the tree's in-tree
   dist copies byte-identical to the folder's). The
   folder manifest itself stands at the digest the
   closure names (SHA-256 fb38ff45...), and the
   in-tree RELEASE-MANIFEST.json is the folder
   manifest field for field (modulo the retrieval
   wrapper), at the same digest. The capture set
   stands in the folder it is claimed in: the
   screenshots folder lists 56 PNG files (28 eaf, 28
   motor-t), both manifests' screenshots blocks read
   56, and the closure's count reads 56, the count
   derived and agreeing, and the set stands above the
   floor of 32 the candidate's own promote tooling
   sets, discharging the r6 form tension. The tree
   extracts to 1,136 entries, 977 files, 0 symlinks,
   0 node_modules, agreeing with the closure's entry
   count. The unified gate report reads 7 of 7 PASS
   with its own verdict field reading PASS, the
   second candidate running whose gate report stands
   whole at PASS; the report is carried at its true
   result in the closure, and graded at finding 4.
   One form note stands on the manifest's face: its
   closure list is still keyed closed_in_cp017_r6,
   the r6 candidate's list carried verbatim (the
   r8 candidate's own register stands in its closure
   report, not in the manifest's list), recorded as a
   note on DV-034's row.
2. DV-034's two legs are answered in form at
   candidate grade for the fifth candidate running
   (r1, r3, r5, r6, r8). The tree's
   RELEASE-MANIFEST.json is the candidate's own:
   release_id EAF-RELEASE-20261221-R17-checkpoint-
   017-r8-candidate, version 3.9.0, candidate_revision
   r8-candidate, status CANDIDATE_READY_FOR_EVAL,
   immutable false, its screenshots block reading 56
   against the folder's 56. The promote tooling
   stands as hardened at r6 (promote_release.py:
   --min-screenshots fail-closed at a default of 32,
   the --gate-report PASS check standing), and this
   candidate's set clears the floor its tooling sets.
   The row moves at candidate grade; its closing
   evidence remains the promoted checkpoint-017's
   finalized stamp, graded by reading that tree.
3. The DV-026 regression stands in this tree,
   unaddressed, for the fourth candidate running
   (r3, r5, r6, r8). src/adapters/hosted-web/
   config.ts lines 14 to 17 still resolve the pack
   from a window.location.search ?pack= read inside
   resolveHostedConfig, the same read in the same
   form. The tree's own adapter boundary document
   states the rule the read breaks
   (docs/governance/ADAPTER-BOUNDARY.md line 5: no runtime
   sniffing, never via window.location checks), as
   at r3, r5, and r6. The r8 closure does not claim
   the row at all: its register answers its r7-audit
   items, and the manifest's carried closure list
   repeats the r6 entry's panel cure, which does not
   reach this file. The theme's own location.search
   reads in UnifiedApp.tsx (opsTab, polarity, motion)
   are the theme's standing form, present in the
   prior candidates' trees and not the row's
   convicted instance; they are recorded here so the
   conviction is not read wider than its evidence.
   DV-026 stays closed on its checkpoint-014
   evidence; the regression is noted on the row at
   candidate grade for the fourth candidate running,
   and the promoted pass reopens the row if the
   finalized tree carries the read.
4. The gate battery's PASS stands on the builder's
   record for the second candidate running,
   corroborated at the legs this side re-derived.
   The unified gate report (read whole via the media
   route) reads cb0_constraints 19/19 PASS,
   cp016_static 8/8, anti_slop_static PASS,
   file_line_cap PASS, sds_scanners 30/30,
   playwright_loaded_gate 31/31 PASS with zero page
   and console errors, and anti_slop_dom PASS at exit
   0 on both viewports, its verdict field PASS. The
   in-tree copy of the same report stands in
   evidence/ at the same digest (c248f474..., the
   folder report's own). This side's own run of the
   tree's cb0 scanner copy over the candidate tree
   reads 19/19 PASS, errors=0, notices 24, agreeing
   with the report's cb0 leg (one notice more than
   r6's 23; no error stands on it). This side's re-run
   of the tree's typographic scanner over the tree
   reads no hits, agreeing with the closure's
   typography gate. The battery as run by Gemini is
   not re-run by this side and stands ungraded as a
   run, per the standing partition; what this pass
   grades is that the report now stands at its true
   result in the closure, and that the legs this side
   attacked independently (findings 5 to 14) agree
   with the PASS the report claims on the surfaces
   they cover, the landscape head leg at finding 6
   being a surface the battery's DOM leg does not
   measure, as Gemini's own audit also records (its
   P2-2, the gate harness gap).
5. The sizing scope leg moves in both directions
   again. Standing cured: the media surface's viewer
   controls, at 44x44 on this side's phone drive
   (seven controls, one 85x44), as at r6. Standing:
   the BI Pareto empty state's Import Pack button
   still measures 78x20 on the no-pack phone home
   (class amv-mini-btn), the same instance as at r3,
   r5, and r6; and the phone spatial surface's
   ViewCube snap class stands exactly as at r6 (12
   sub-44 visible boxes, 8 sub-24: Snap to Top view
   34x17, Snap to Front and Side views 17x25, Snap
   to Isometric view 8x8, REAR and FIT at 20x9, Orbit
   54x37, beside the two 22x22 help buttons whose
   44px hit targets stand in source). New, in two
   instances the candidate's own compaction
   introduced: the phone home's header controls now
   measure 36 tall (Search 61x36, Packs 76x36, the
   Home sub-tab 356x36), and at 844x390 the spatial
   surface's census reads 5 sub-44 (the header
   controls at 32 tall among them), against r6's
   landscape reading of the two help buttons only;
   the locked 34px header and 28px subnav of the
   R6-LAND-05 cure (finding 6) price their canvas
   gain in sub-44 header controls on both axes. And
   the phone media surface reads 31 sub-44 visible
   controls on this side's census (the media tabs at
   43 tall, the relation chips at 27 tall, a 13x13
   input among them), a surface the r6 pass censused
   only at its viewer controls. At 768x1024 the
   spatial census reads only the two help buttons, as
   at r5 and r6. The claim as an operator reads it
   (touch targets are 44px) stands contradicted in
   four instance classes; Gemini's r8 audit concurs
   on the class (its P1-02 and P1-03, its media count
   30 against this side's 31, its Import Pack 76x21
   against this side's 78x20, the same instances at
   measurement variance).
6. The landscape spatial head clips its own controls,
   a new conviction on the cure's own surface. The
   R6-LAND-05 canvas leg verifies exactly on this
   side's drive at 844x390: the spatial canvas reads
   top 165, bottom 391, height 226, visible height
   225, the closure's own figures, on both
   populations' form as the closure claims. Its cost
   stands measured on the same drive: the viewer
   head (.amv-head) stands locked at clientHeight 38
   with scrollHeight 44 and overflow-y hidden, and
   its 3D, 2D, and Expand controls measure 44 tall
   inside the 38px box, clipped by 6px at the box's
   edge. Gemini's r8 audit names the same instance as
   its P0 at a stronger grade ("slices straight
   through the middle", the Expand clipped completely
   off); this side's measurement confirms the
   instance at the 6px clip, not the half: the
   controls stand rendered, their lower 6px cut by
   the head's own fixed height. A cure that buys
   canvas height by fixing the head below its
   controls' height has moved the defect into the
   head, not closed it. The conviction attaches to
   ZP-02's row as the landscape form of the sizing
   class, with its cure in the convictions section.
7. The fullscreen landscape stage stands capped
   inside a full-height dialog (ZP-01's focused
   form, the r8 audit's P1-01). On this side's drive
   at 844x390 the fullscreen dialog stands at the
   full 390 height and its stage measures 180px, 46
   percent of the viewport height, under the 44vh
   cap the R7-FS-CLIP-01 cure applied to the stage
   without an orientation scope; the audit's
   dead-band claim stands in substance on this
   side's measure (the dialog takes the height, the
   stage is capped near half of it). The audit's
   companion claim, that the ViewCube disappears in
   fullscreen landscape, does not stand on this
   drive: 8 cube buttons stand inside the dialog.
   The portrait and desktop focused form re-verifies
   (the dialog opens from the Expand control and
   closes on Escape on this side's desktop drive, as
   at r1, r3, r5, and r6). The cure (the cap scoped
   to portrait, the stage flexing in landscape)
   attaches in the convictions section, in the form
   the audit's own required fix also names.
8. RP-127's chip leg falls at candidate grade. The
   filter map in MediaMappingsTab.tsx (lines 189 to
   196) now renders the chips through a label map
   ("evidences" to "Evidence for", "depicts" to
   "Depicts", "documents" to "Documents", "all" to
   "All relations"), and the overlay region labels
   carry the same mapping (line 125). On this side's
   rendered drives of the published bundle, at
   desktop and phone widths, the relation chips read
   [All relations, Depicts, Documents, Evidence
   for]; the raw token "evidences" stands nowhere as
   a chip. Two residues stand in the same file,
   outside the row's chip leg: the header sub-line
   still composes the raw relation names in prose
   (lines 154 to 155, "(depicts {n}, documents {n},
   supporting evidence {n})"), and the mapping
   list's strong label maps only "evidences",
   rendering the other relations raw (line 248). The
   row does not move on candidate evidence; the chip
   leg's closing evidence is the promoted tree, and
   the residues are recorded on the row as the leg's
   remaining scope.
9. RP-53 does not move, and the closure's cure for
   it does not reach the form the surface produces.
   On this side's loaded drive (the register of
   record's Motor T pack standing), the Register
   stands at 25 visible rows with zero empty cells,
   and the Qty (OH / REQ) column reads "-" on
   MT-00001 and MT-00002, the dash standing as the
   value, as on every candidate on this line. The
   closure's R7-P2-5 item guards the mobile Qty span
   on qtyDisplay(item) !== "-" (Register.tsx line
   492); on this side's phone drive of the same pack
   every mobile Qty span (23 read) renders in the
   compound form "Qty: - / {n}", qtyDisplay returning
   "- / 6", "- / 16", "- / 8" for the rows, a string
   the guard's equality test never matches, so the
   dash renders on the phone in the compound form on
   every row that carries one. The cure guards a
   form the surface does not produce; the defect
   stands on both faces.
10. DV-031 moves again in its loaded leg, and its
    skeleton leg stands untouched. The folder half
    stands met at candidate grade for the fifth
    candidate running: the candidate's own 56
    captures stand in its folder, the manifests'
    counts derived and agreeing. In-tree, evidence/
    carries the candidate's own two records
    (cp017_r8_unified_gate_report.json at the folder
    report's digest, and cp017_r8_node_visual_
    verify.json at the closure's named digest
    6da31a98...), the r6 pair the closure names
    deleted as claimed. Two standings remain: the
    r7 candidate's two records stand beside the r8
    pair (cp017_r7_unified_gate_report.json and
    cp017_r7_node_visual_verify.json), a prior
    candidate's runs in the set, the closure's
    deletion claim naming only the r6 pair; and
    evidence/loaded no longer carries the base
    checkpoint's set (the six cp016-r6 captures and
    the cp016 playwright audit are gone), standing
    instead with six home captures of the candidate
    line's own runs, stamped to the r7 run, home
    faces only. ax_skeleton.json stands verbatim as
    at every candidate on this line: naming
    checkpoint-016 at v3.8.0 with candidate_revision
    "r6", generated 2026-12-21T15:42:00Z, the
    cp016-r6 run's stamp. The closure's R7-P2-EV-
    STALE claim is true of the pair it names and
    does not reach the skeleton or the r7 pair. The
    row stands open on the skeleton leg, its loaded
    leg now carrying candidate-line captures in place
    of the base's.
11. The representation family is exercised on this
    pass, from the loaded state, on this side's own
    drive (the register of record's Motor T records
    pack, 80 items, imported through the Packs panel
    into the candidate's offline bundle): the header
    reads the loaded pack's population
    ("motor-transport Tracker", 80 items), the
    Register stands at 25 visible rows with zero
    empty cells and the rows under their real
    distinct titles (MT-00001 TRUCK, UTILITY:
    CARGO/TROOP CARRIER; MT-00002 TRUCK, CARGO,
    7-TON, MK23 (MTVR)), the detail read carries no
    "Not set", and the drives record zero page or
    console errors. Against the family's rows: RP-53
    and RP-127 as graded at findings 9 and 8. RP-08
    is not moved: the softened form stands in source
    (SpatialModelsPanel.tsx line 285 renders "max
    delta {value}"), and on this pass's no-pack
    spatial drive the softened form rendered (the
    parity stat standing on the face reached), where
    at r6 it stood unrendered; zero of the r2 ban
    list and zero of the r3 pass's further instances
    read in the live DOM in either scope. RP-09 is
    not moved (no instance read on the faces this
    pass reached). RP-123, closed at the seventh
    pass, was not re-attacked and stands as closed.
    The closure's Awaiting Order count cure verifies
    in source (useAnalytics.ts line 226 reads
    sf.class ?? sf.shortfall_class ?? "unknown", the
    column the EAF records store actually carrying),
    and the audit packet's formatted labels re-verify
    in their standing form: on this side's loaded
    drive the packet surfaces read zero occurrences
    of the raw tokens missing_status, awaiting_order,
    count_vs_design, and shipped_zero, no "Backend:"
    string, the storage line standing in its cured
    form on the rail Audit surface, and one formatted
    label "Awaiting Order" standing rendered on the
    FSMAO audit surface, as at r6. The cure's live
    counts (eaf 5, motor-t 39) stand on the builder's
    node visual verify record for the built-in packs;
    this side's drive imports the register of
    record's pack, a different population whose home
    reads its own zero, and grades nothing on the
    counts themselves.
12. The r1 to r6 spatial standings re-verify on r8.
    SH-02's carriage: 29 EAF models stand in the
    no-pack scope ("29 embedded (EAF)"), the panel
    heading "Spatial Models & Bay", "No models
    embedded" at zero. SH-03's branch: with the Motor
    T pack standing in this side's drive, the panel
    reads "Spatial Models & Fleet Archetypes" and "7
    embedded (Motor T)", and the isolation paragraph
    does not stand. ZP-01's focused form: the
    fullscreen dialog opens from the Expand control
    and closes on Escape on this drive, its landscape
    stage graded at finding 7. ZP-04's density leg:
    this side's pairwise measurement reads 0
    intersecting text boxes in the bay-plan SVG (32
    texts) and 0 in the relation-graph SVG (12 texts)
    at each of 1440x900, 390x844, 844x390, and
    768x1024, as at r5 and r6; the scroll cue stands
    (computed display block at 390x844, the sub-tab
    bar clips 0px, no horizontal overflow at phone
    width). SH-04's spatial leg stands (the counts on
    the face, both populations). SH-01 stands where
    r5 and r6 left it: the Home sub-tab reads
    "Spatial" and the palette entry reads "Spatial
    Graph & 3D/2D Viewer" on this side's drives, and
    DG-1's named entry does not stand; the candidate
    claims no movement on it. SH-04's item-record leg
    and SH-05 stand: the item detail read on this
    drive carries no model standing and no
    inspect-model act, and the Place view's Open
    Spatial Map jump (the closure's PLACE-1, carried
    from r6) was not read on the detail face in this
    pass. The command palette's Back leg stands in
    this pass's scripted-click form (the palette open
    on home, browser Back closing it, the hash
    holding, focus returning to a BUTTON), as at r5
    and r6. The closure's CP-ROOM items stand in part
    on this side's reads: PACK_ROOMS_BY_ID and
    EAF_ROOMS stand deleted in source, the palette
    renders its sections ("> Commands", "# Parts/PNs",
    "@ Rooms", "? Help") and the unified G R chord on
    the Register entry, read in the palette dump; the
    pack-derived rooms leg (the @ room rows deriving
    from the active pack's locations) was not driven
    loaded in this pass and stands on the closure's
    record, ungraded here.
13. The standing asks stand open, carried by name in
    the candidate's own manifest open_items and its
    closure's candid notes (CB-SF11 with DV-013,
    DV-014, DV-017, DV-023, DV-028, DV-032), and this
    pass grades each against the candidate: DV-013,
    no round-trip run against the candidate's
    artifacts stands (the harness stands in-tree, the
    run does not, and none is claimed); DV-014, no
    80-row register pack stands in the tree (packs/
    carries eaf and motor-t only); DV-017, no events
    destination stands in the navigation model this
    side's drives read (the rail at 14 destinations
    in four groups), and no events face stands in the
    candidate's capture set; DV-023, the boot leg
    stands (every drive in this pass booted the
    offline bundle at "No pack loaded"); DV-028, the
    motor-t manifest's source_archive again reads as
    a bare name (motor-t-spatial-assets-v3.1.0.zip)
    with no bytes or SHA-256 fields, re-read in this
    tree, the EAF manifest in the same tree carrying
    both fields (source_archive_bytes 410086,
    source_archive_sha256 abcfa894...) as at r6;
    DV-032, the motor-t count reconciles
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
14. Version parity verifies at candidate grade:
    package.json 3.9.0, the server's VERSION "3.9.0"
    at router.ts line 24, the playwright pin at
    1.52.0 in devDependencies, both artifacts carrying
    3.9.0 and checkpoint-017 faces and zero "3.8.0"
    strings. This side's own character census reads
    zero em-dash and zero middot in both artifacts,
    agreeing with the manifest's per-artifact counts
    (the Wave 11 typographic cure standing). The
    comment layer carries the base's name in both
    artifacts (three "checkpoint-016" strings and one
    "R7 stabilization" string on this side's census,
    the CSS comment headers of the prior layers,
    unchanged from r6), CC-1's class, recorded as a
    note on DV-025's mirror; the version faces
    themselves do not split, and DV-025's closure is
    not disturbed.
15. Gemini's devil's-advocate audit of this candidate
    (FAIL / HOLD, 1 P0, 4 P1, 2 P2) is graded as
    evidence, claim by claim against this side's
    reads. Confirmed in class and instance: its P0
    (the landscape .amv-head instance, confirmed at
    this side's measured 6px clip at finding 6, not
    the audit's "in half"); its P1-01's stage cap
    (the stage at 46 percent of viewport height on
    this side's measure, finding 7); its P1-02 and
    P1-03 sizing instances (the ViewCube class, the
    Import Pack button, the media surface's sub-44
    count, the phone header's 36px controls,
    concurring in class at measurement variance,
    finding 5); its structural legs (tarball and
    artifact parity, cb0 at errors=0 notices=24, the
    typographic and DV-035 legs, the palette Back
    leg), each agreeing with this side's own reads.
    Not confirmed on this side's drives: the
    ViewCube's disappearance in fullscreen landscape
    (8 cube buttons stand inside the dialog, finding
    7). Not reached by this pass's census, standing
    on the audit's record and the candidate's own
    captures: its P1-04 (the phone home KPI stack
    burying the Shortfall Pareto below the fold) and
    P2-01 (the motor-t Drill-Through Queue below the
    desktop fold, which the closure itself notes
    candidly at y=1024). Not reached by the audit's
    streams, on which its silence is not evidence:
    DV-026 (no stream read the hosted config), RP-53
    (no stream read the Register's quantity column
    against the row), DV-031's skeleton leg, and the
    seven standing asks. The audit's verdict (FAIL /
    HOLD, unready while its register rows stand open)
    is its own; this pass's standings are the
    findings above.

## Census: what the candidate is

Checkpoint-017 r8 candidate: folder
EAF-RELEASE-20261221-R17-checkpoint-017-r8-candidate
(Drive ID 1D7H9i-WMaISvUgasWzlEOpbZtLxlfrkO) in the
Releases folder, modified 2026-12-22 05:27 UTC,
carrying nine items: the closure and gate report
(CP017-R8-CLOSURE-AND-GATE-REPORT, a Drive document),
RELEASE-MANIFEST.json (3,607 bytes, SHA-256
fb38ff45...), the repo tarball
eaf-checkpoint-017-r8-candidate-repo-layout.tar.gz
(4,182,746 bytes, SHA-256 f5f5f228...), the offline
artifact tracker-app.html (2,419,742 bytes, SHA-256
9ae97b0a...), the hosted artifact as hosted-index.html
and hosted-tracker-app.html (2,426,413 bytes each, one
digest, SHA-256 15eaaed2...), unified-gate-report.json
(7 of 7 PASS, its verdict field PASS),
node_visual_verify_r8.json (the builder's loaded-state
verify record, SHA-256 6da31a98...), and the
screenshots folder (56 PNG files). Built on
checkpoint-016 (G-C4 v3.8.0, frozen) as its named
base, over the r7 candidate as its prior base; the
candidate's faces read v3.9.0 / checkpoint-017,
candidate_revision r8-candidate. The tree extracts to
1,136 entries under repo/ (dist and dist-hosted
artifacts in-tree and byte-identical to the folder's,
the server half in-tree, evidence/ carrying the r8 and
r7 candidates' run records beside the base
checkpoint's skeleton and a candidate-line loaded
set). Its named trigger set is the r7 candidate's
devil's-advocate audit register (R7-FS-CLIP-01,
R7-SS-01, R7-P2-1 to R7-P2-9, R7-P2-EV-STALE,
R7-BM-SEL-01) with the carried r6 items (R6-LAND-05,
R6-P1-3, R6-P2-2, R6-MEDIA-01), answered item by item
in the closure, and Gemini's devil's-advocate audit of
this candidate stands in Drive at this pass's grading
time (finding 15). No promoted checkpoint-017 folder
stands, EAF-RELEASE-INDEX.json carries no
checkpoint-017 standing entry, and checkpoint-016
remains the line's tip, standing on origin main at
6b67812.

## Verification, as run by this side

- Folder census re-derived: the candidate folder's
  Drive listing (nine items, above); the screenshots
  folder listed at 56 files with names and sizes.
- Tarball and artifacts hash-verified: the tarball
  at 4,182,746 bytes, SHA-256 f5f5f228..., its Drive
  MD5 agreeing with this side's MD5 and with the
  closure's named digest; both dist artifacts at the
  manifest's and closure's digests (9ae97b0a...
  offline, 15eaaed2... hosted), hashed from the
  folder's own files, the in-tree dist copies at the
  same digests; the folder manifest at SHA-256
  fb38ff45..., the closure's named digest, the
  in-tree manifest the same file field for field.
- Closure report read whole via the export route:
  its closed register (R6-LAND-05, R7-FS-CLIP-01,
  R7-SS-01 / R6-P1-3, R6-P2-2, R7-P2-1 to R7-P2-9,
  R7-P2-EV-STALE, the Awaiting Order count item), its
  candid notes (the motor-t Drill-Through Queue fold,
  the carried asks, the promotion gate), its gate
  table (7 of 7 PASS), and its artifact table naming
  the tarball's digest. Folder manifest read whole
  via the media route: its identity fields, its
  artifacts table, its carried closed_in_cp017_r6
  list, its screenshots block (count 56), and its
  open_items (the blind-critic requirement and the
  carried asks CB-SF11 with DV-013, DV-014, DV-017,
  DV-023, DV-028, DV-032). unified-gate-report.json
  read via the media route: 7 of 7 gates PASS, the
  report's own verdict field PASS.
  node_visual_verify_r8.json read via the media
  route: the builder's verify record (screenshot
  count 56, the awaiting-order counts, the landscape
  fold figures, the palette row text), graded as the
  builder's record where this pass's drives did not
  reach the same faces.
- Gemini's devil's-advocate audit of the r8 candidate
  read whole via the export route and graded at
  finding 15.
- The tree extracted and read: the in-tree manifest
  read whole; the packs census (packs/eaf and
  packs/motor-t only); both pack manifests read (the
  motor-t manifest's source_archive and convention
  legs, the EAF manifest's digest fields and
  convention); src/adapters/hosted-web/config.ts at
  lines 14 to 17 and docs/governance/ADAPTER-BOUNDARY.md at
  line 5; the SpatialModelsPanel.tsx line 285;
  UnifiedApp.tsx's location.search reads;
  MediaMappingsTab.tsx at lines 125, 154 to 155, 189
  to 196, and 248; Register.tsx's qtyDisplay and its
  line 492 guard; useAnalytics.ts at line 226;
  CommandPalette.tsx's deleted static room arrays and
  its G R chord; AuditPacketView.tsx's formatter;
  promote_release.py's --min-screenshots default;
  package.json's version and playwright pin;
  evidence/ listed whole, its skeleton read, and its
  r7 and r8 records' digests compared against the
  folder's.
- This side's run of the tree's cb0 scanner copy over
  the candidate tree: 19/19 PASS, errors=0, notices
  24. This side's re-run of the tree's typographic
  scanner over the tree: no hits. This side's own
  em-dash, middot, and URL census over both artifacts
  (findings 13 and 14).
- The offline bundle driven in fresh profiles on
  this side's instrument (headless Chromium,
  playwright-core), desktop, phone, landscape, and
  tablet widths: booted at no pack loaded; the
  spatial surface read in the no-pack scope (29 EAF
  models standing, the jargon lists at zero in the
  live DOM, the softened "max delta" rendered); the
  bay-plan and relation-graph SVGs' text collisions
  measured pairwise at four viewports (zero at each);
  the scroll cue's computed display and the sub-tab
  bar's clip read at phone width; the sub-44 census
  run at 390x844 (home, spatial, media), 844x390, and
  768x1024 (the BI empty state's button at 78x20;
  the phone spatial ViewCube class at finding 5; the
  phone home and landscape header controls; the phone
  media surface at 31 sub-44); the landscape spatial
  canvas measured at the closure's own figures and
  the .amv-head's clip measured (finding 6); the
  fullscreen dialog opened at desktop and landscape
  and Escape-closed, its landscape stage measured
  (finding 7); the palette opened and browser Back
  driven (finding 12); the register of record's
  Motor T records pack imported through the Packs
  panel (80 items standing); the Register read loaded
  (25 rows, zero empty cells, the quantity column's
  two dash rows, the rows' distinct real titles); the
  phone Register read loaded (the 23 compound Qty
  spans, finding 9); the item detail read (no model
  standing, no model act, no "Not set", no Open
  Spatial Map jump); the audit surfaces read loaded
  (the storage line standing, the raw shortfall
  tokens at zero, one formatted label rendered on the
  FSMAO surface); the media surface's filter chips
  read rendered at desktop and phone (the mapped
  labels standing, finding 8); the media viewer
  controls measured on the phone media route (44x44);
  the spatial surface read with the Motor T pack
  standing (7 archetypes, no isolation paragraph);
  zero page or console errors across all drives.
  Captures stand in this side's grading workspace
  (cp017-r8-watch/drive).
- Not run, each for its stated ground: Gemini's
  unified gate battery as run by Gemini
  (corroborated at artifact identity, the cb0 and
  typographic legs, and the drives above, ungraded
  as a run here); the anti-squish sweep's zero as a
  count (its cure classes attacked and measured at
  findings 5 to 7, the count itself standing on the
  builder's record, as at r5 and r6); the canonical
  round trip (DV-013's missing run, not this pass's
  to manufacture); the audit packet's remaining
  formatted-label positive instances and the EAF
  packet leg (one label stands on this side's drive,
  finding 11; the counts cure graded in source); the
  palette's pack-derived rooms leg (the sections and
  chord stand rendered, finding 12; the loaded rooms
  derivation stands on the closure's record); the r8
  audit's P1-04 phone-home Pareto leg (not reached by
  this pass's census, finding 15); a rendered census
  of all seven Motor T archetypes for the
  painter's-algorithm item (not re-attacked in this
  pass, as at r5 and r6).

## The promotion list, graded against the candidate

The list is the r1 verdict's, graded against r8
through the r3, r5, and r6 gradings:

1. The finalized checkpoint published in the
   standing form: not met (this is a candidate).
   The candidate form itself stands complete, and
   the two form items the r6 candidate left standing
   are cured in this one: the closure names the
   tarball's digest on its face (finding 1), and the
   capture set stands at 56, above the promote
   tooling's floor of 32. One form note stands: the
   manifest's closure list is keyed to r6's list,
   carried verbatim.
2. DV-031's cure in the published tree: unmet in
   its skeleton leg, met in its folder half, and
   moved in its loaded leg (the base's set replaced
   by candidate-line captures, stamped to the r7
   run; the r7 candidate's two records standing in
   evidence/ beside the r8 pair, finding 10).
3. DV-026's regression cured in the published tree,
   in the file the row names, or the boundary rule
   restated: unmet, for the fourth candidate running;
   the r8 closure does not claim the row (finding 3).
4. The sizing scope stated over the control classes;
   the jargon class's standing instance humanized;
   RP-53's absence form; RP-127's label map: the
   sizing scope unmet and widened (the BI button and
   the ViewCube class standing, the header controls
   and the media surface's instances new, the
   landscape head's clip standing on the cure's own
   surface, findings 5 and 6); the jargon instance
   standing softened (finding 11); RP-53 unmet (its
   claimed mobile cure guarding a form the surface
   does not produce, finding 9); RP-127's chip leg
   answered at candidate grade (finding 8), its two
   prose residues standing in the same file.
5. The candidate's answered legs verified on the
   promoted tree: pending promotion. At candidate
   grade RP-127's chip leg falls (finding 8), the
   R6-LAND-05 canvas leg falls at its own figures
   (finding 6), the media viewer controls leg stands
   (finding 5), and the spatial carriage, the focused
   form, the extent statement, the SVG collision
   measurement at zero, the palette's Back form, and
   the audit packet's labels (one instance) re-verify
   (findings 11 and 12); DV-026 stands regressed for
   the fourth candidate running (finding 3).
6. The standing asks carried into the promoted
   checkpoint: met in carriage form at candidate
   grade (the candidate's own manifest and closure
   carry them open by name); graded item by item at
   finding 13, all standing open as graded there.

## Register movement

No row closes on candidate evidence, and no row is
added. In the divergence register, a head-history
paragraph records this pass; candidate notes are
appended to DV-031 (candidate note 9: the folder
half met for the fifth candidate running; the loaded
leg moved, the base's set replaced by candidate-line
captures stamped to the r7 run; the r7 candidate's
records standing in the set; the skeleton leg
standing verbatim), DV-034 (candidate note 8: both
manifest legs answered in form for the fifth
candidate running; the r6 form items cured, the
closure naming the tarball digest and the capture set
at 56 above the tooling's floor; the closure list's
r6 keying recorded), and, against their closed-residue
lines, DV-026 (the runtime location read standing
regressed in this tree at candidate grade for the
fourth candidate running, the closure not claiming
the row) and DV-025 (parity verified at candidate
grade; the comment-layer note standing unchanged; the
row stays closed on its checkpoint-013 evidence). In
the gap register, the section 3 mirrors of DV-026,
DV-031, and DV-034 carry the same notes in brief;
RP-08 (section 9) carries a candidate note recording
the jargon class's r8 standing (the softened instance
in source, now read rendered on this side's drive);
RP-53 carries a candidate note recording the quantity
dash on this side's drives on both faces, and the
closure's mobile guard missing the compound form the
surface produces; RP-127 carries a candidate note
recording the chip leg cured at candidate grade on
this side's rendered drives, with the two prose
residues standing in the same file; ZP-02 (section
12) carries a candidate note recording the sizing
scope's r8 standing (the media viewer controls
standing cured; the BI button and the ViewCube class
standing; the phone home and landscape header
controls and the phone media surface standing new;
the landscape head's 6px clip on the R6-LAND-05
cure's own surface; the fullscreen landscape stage
capped at 46 percent of viewport height); ZP-04
carries a candidate note recording the bay-SVG text
collisions standing cured at candidate grade on this
side's own pairwise measurement at four viewports;
SH-01 to SH-04 (section 13) carry candidate notes
recording the naming standing and the carriage,
branch, and extent legs as re-verified at finding 12.
The divergence register stands at 35 rows all-time:
23 standing whole (19 open, 4 closed), 12 archived as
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
  folder's captures at their count. It failed: the
  artifacts verify at the manifest's digests, the
  tarball's digest stands named in the closure and
  agrees with this side's hash, and 56 captures stand
  listed, both manifests' counts reading 56 with
  them, above the promote floor the r6 candidate's
  set fell below.
- The in-tree manifest is a predecessor's again
  (DV-034's case). Attack: read the tree's manifest
  against the candidate's own identity. It failed:
  the file is the candidate's own, correctly stamped
  as a candidate, field for field the folder's. Its
  closure list is keyed to r6's, recorded at finding
  1.
- The gate battery still fails a leg (the r1 to r5
  standing case). Attack: read the gate report whole
  and re-run the cb0 and typographic legs on this
  side. It failed on the record: 7 of 7 PASS, the
  report's verdict field PASS, the in-tree copy at
  the same digest, this side's cb0 run at 19/19 and
  the typographic re-run clean. The battery as run
  by Gemini stands ungraded as a run.
- The viewer still ships empty (SH-02's case).
  Ammunition: CAD viewport-first discipline (the
  home-defect register's anchor; the design section
  6.4). Attack: drive the published bundle to the
  spatial surface on both populations and read the
  model standing. It failed: 29 EAF models stand in
  the no-pack scope and 7 Motor T archetypes stand
  with the pack loaded, as at r1, r3, r5, and r6.
- The Motor T branch still withholds its own corpus
  (SH-03's case). Attack: the same drive on the
  population the deployment serves by default. It
  failed: the panel serves the pack's archetypes and
  the isolation paragraph does not stand.
- The media toolbar still measures under 44 (the r5
  scope case, P2-2's ground). Attack: this side's
  phone census of the media route's viewer controls.
  It failed: the seven controls measure 44x44 (one
  85x44), as at r6.
- The relation chips still render the raw token
  (RP-127's case, standing since checkpoint-016).
  Attack: read the filter map in source and the
  chips rendered on this side's drives at two
  widths. It failed: the map renders "Evidence for",
  and the chips read [All relations, Depicts,
  Documents, Evidence for] rendered. The two prose
  residues in the same file stand at finding 8.
- The bay plan's text still collides (the r3
  conviction's case). Ammunition: FC-25's density
  leg. Attack: this side's pairwise measurement of
  both SVGs at four viewports. It failed: 0
  intersections in 32 bay texts and 12 graph texts
  at every viewport, as at r5 and r6.
- Back still unwinds the route (FC-07/FC-16's case).
  Attack: the palette open on home, browser Back. It
  failed on the route and close legs: the hash holds
  and the overlay closes, focus returning to a
  BUTTON.
- The audit packet still leaks its raw class tokens
  (the r4 audit's P1-1 case). Attack: the loaded
  drive of the packet surfaces, census of the four
  raw tokens and the backend string. It failed: zero
  raw tokens, the storage line in its cured form,
  and one formatted label standing rendered.
- The Register fallback still echoes the row ID
  (the r3 P2-E case). Attack: read the loaded drive.
  It failed: the register pack's rows carry real
  titles, the Name cells free of the echo.
- The landscape canvas still starves under the
  stacked chrome (R6-LAND-05's case). Attack:
  measure the canvas at 844x390 against the
  closure's figures. It failed on the canvas leg:
  top 165, bottom 391, height 226, visible 225, the
  closure's own numbers. It succeeded on the head
  the cure locked to buy them (finding 6).
- The version faces split again (the parity case).
  Attack: read the package, the server, and both
  artifacts for a stale face. It failed: 3.9.0 on
  all, zero "3.8.0" in either artifact.
- The typographic separators still stand (the Wave
  11 case). Ammunition: the programme's own
  no-dot-separator rule. Attack: this side's own
  character census over both artifacts and the
  tree's scanner re-run. It failed: zero in both.
- The offline artifact still carries Drive URLs
  (DV-035's case). Attack: read the artifact whole.
  It failed: zero drive.google.com, zero
  docs.google.com, zero @import.

Attacks that succeeded (the claims fall, in whole or
in part):

- Touch targets are 44px (the claim as an operator
  reads it). The attack succeeded in four instance
  classes and failed in one: the BI empty state's
  Import Pack button at 78x20 stands for the fourth
  candidate running; the phone spatial ViewCube snap
  controls stand at 8x8 to 34x17, as at r6; the phone
  home's header controls stand at 36 tall and the
  landscape spatial header controls at 32 tall, both
  introduced by the candidate's own compaction; and
  the phone media surface reads 31 sub-44 controls,
  its relation chips at 27 tall among them. The media
  viewer controls, attacked on the same claim, stand
  at 44x44 (finding 5).
- The landscape head is clean (R6-LAND-05's claim as
  a whole). The attack succeeded on the head leg:
  the locked 38px head clips its own 44px controls
  by 6px under overflow hidden, measured on this
  side's drive; Gemini's audit's P0 names the same
  instance at a stronger grade this side's
  measurement does not carry (finding 6).
- The fullscreen form serves landscape (R7-FS-CLIP-
  01's claim as a whole). The attack succeeded in
  part: the stage stands capped at 46 percent of
  the landscape viewport's height inside a
  full-height dialog; it failed on the audit's
  companion claim (the ViewCube stands in the
  dialog, finding 7).
- The quantity column's mobile form is cured
  (R7-P2-5's claim). The attack succeeded: the guard
  tests a string the surface never produces, and
  every mobile Qty span on this side's drive renders
  the dash in the compound form (finding 9). The
  desktop column's dash stands beside it (RP-53).
- The bundled evidence is the candidate's own
  (DV-031, the closure's R7-P2-EV-STALE claim). The
  attack succeeded in part: the skeleton stands
  verbatim as the base checkpoint's record for the
  fifth candidate running, and the r7 candidate's
  two records stand in the set; it failed on the
  folder leg (the candidate's own 56 captures stand
  in its folder) and on the loaded leg's direction
  (the base's set is replaced, finding 10).
- The quantity column states a value or an honest
  absence (RP-53). The attack stands: "-" on the
  end-item rows of this side's drive, and "- / {n}"
  on every mobile card, as on every candidate on
  this line.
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
  the loaded gate at 31/31, anti_slop_dom):
  corroborated at artifact identity, this side's
  cb0 and typographic runs, and the drives, and no
  further.
- The anti-squish sweep's zero as a count: its cure
  classes were attacked at their legs (findings 5
  to 7); the sweep's own records and script are not
  in the candidate's tree, so the count itself
  stands on the builder's record.
- The Awaiting Order count cure's live figures (eaf
  5, motor-t 39): the cure stands verified in
  source (finding 11); the figures stand on the
  builder's node visual verify record for the
  built-in packs, this side's drive standing on a
  different population.
- The palette's pack-derived rooms leg and PLACE-1's
  Open Spatial Map jump on the faces it serves: the
  sections, chord, and source deletions stand read
  (finding 12); the loaded derivations were not
  driven in this pass.
- The r8 audit's P1-04 (the phone home KPI stack and
  the Pareto's fold position) and the audit's
  remaining stream-3 alternatives: not reached by
  this pass's census; they stand on the audit's
  record and the candidate's own captures.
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
grades them on its tree. Three of the r6 pass's
standing convictions are discharged at candidate
grade in this pass and are not re-entered: the r6
closure's unnamed tarball digest (the r8 closure
names it, finding 1), the capture set below the
promote floor (the r8 set stands at 56, finding 1),
and RP-127's chip leg (finding 8).

- DV-026 (the runtime location read standing
  regressed, the closure not claiming the row). The
  cure is the boundary's own form, unchanged from
  r3, r5, and r6: pack selection reaches the hosted
  config through the adapter's served configuration
  or the compile-time constant, never
  window.location in the resolver; the cure is
  executed in the file the row names
  (src/adapters/hosted-web/config.ts), not in a
  second file beside it. It attaches to the row; the
  promoted pass grades the finalized tree's config.ts
  and this side's scanner reading over it.
- The touch-target sizing's scope (finding 5). The
  remaining cure is the scope leg alone, now in four
  instances: the 44px rule stated over the control
  classes themselves, not over enumerated containers
  and surfaces, so the BI empty state's button, the
  spatial ViewCube's snap controls, the header
  controls on both axes, and the media surface's
  chips and tabs stand inside it. Priced inside the
  shell claim that owns the polish stylesheet; it
  attaches to ZP-02's row as the sizing form of the
  axis class.
- The landscape head's clip (finding 6). The cure is
  the head's height keyed to its controls (the fixed
  38px lock released, or the controls brought inside
  the 38px form), executed in the same stylesheet
  claim that owns R6-LAND-05, so the canvas leg's
  verified figures are re-measured with the cure.
  It attaches to ZP-02's row beside the sizing scope.
- The fullscreen stage's landscape cap (finding 7).
  The cure is the 44vh cap scoped to portrait (the
  form Gemini's audit's DA-R8-P1-01 also names), the
  stage flexing to the dialog in landscape. It
  attaches to ZP-01's focused form as its landscape
  leg.
- RP-53 (the quantity dash standing as a value, on
  both faces). The cure is priced in the alternatives
  census at its row: per-row absence renders in the
  surface's absence form, never a dash standing as
  the value; a guard on the rendered string is not
  the cure, the value's form being the defect. It
  attaches to the row; the promoted pass grades the
  column and the cards again on both populations.
- RP-127's residues (finding 8). The cure is the
  row's standing form extended over the same file's
  remaining raw compositions: the header sub-line's
  counts and the mapping list's strong label render
  through the same label map the chips now use. It
  attaches to the row; the chip leg itself stands
  answered at candidate grade.
- The jargon class's standing instance (finding 11).
  The cure is RP-08's standing form (a served label
  mapping at the seam; surfaces render display
  values, never field names), applied to the parity
  stat's label. It attaches to RP-08's row.
- DV-031 (the bundled skeleton is the base
  checkpoint's; a prior candidate's records stand in
  the set). The cure is the checkpoint form's own
  evidence contract, as at checkpoint-016, r1, r3,
  r5, and r6: evidence bundled in a finalized
  checkpoint is that checkpoint's own runs; the cure
  is the regeneration leg of the release act,
  attached to the row, its remaining scope the
  skeleton and the set's membership. No code
  component attaches because no product surface is
  defective; the defect is in the release's own
  packaging.
- DV-034 (the closing leg: the finalized stamp; the
  closure list's keying). The cure stands in the
  candidate's own tooling (promote_release.py stamps
  FINALIZED_PASS and immutable true before final
  packaging, its screenshots leg fail-closed); the
  finalized run carries the candidate's own closure
  list in its manifest, in the form r3 and r5
  carried. It attaches to the row.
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
- The comment-layer checkpoint names (finding 14).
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
   candidate's promote_release.py stamp executed,
   the manifest carrying the checkpoint's own
   closure list), their artifact digests verifying
   against the artifacts as built, the closure
   naming the tarball's digest on its face in the
   form this candidate restores, the manifest's
   screenshots count derived from the folder it
   describes, and the finalized capture set standing
   at or above the promote tooling's floor of 32, in
   the form this candidate establishes.
2. DV-031's cure in the published tree: the bundled
   evidence regenerated from the checkpoint's own
   build in whole (the skeleton included, and the
   set carrying no prior candidate's records), or
   the stale set dropped.
3. DV-026's regression cured in the published tree,
   in the file the row names (the hosted config free
   of the runtime location read, this side's scanner
   at 0 RUNTIME-SNIFF errors over it), or the
   boundary's rule restated with the runtime read
   inside it, on the record either line can read.
4. The touch-target sizing's scope stated over the
   control classes, so the BI empty state's button,
   the spatial ViewCube's snap controls, the header
   controls on both axes, and the media surface's
   chips and tabs stand inside it (finding 5); the
   landscape head's height keyed to its controls
   (finding 6); the fullscreen stage's cap scoped to
   portrait (finding 7); the jargon class's standing
   instance humanized (finding 11); the Register
   quantity column's and cards' absence form
   (RP-53); the media file's remaining raw relation
   compositions rendered through its label map
   (RP-127's residues, finding 8).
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
   stands open beside them, graded again on the
   promoted tree; RP-127's chip leg stands answered
   at candidate grade, its residues carried.

*Publication: GEMINI-CRITIC-CP017-R8-2026-12-22.md,
into Drive's Docs & Specs and Reports & Audits,
byte-identical to this home copy, verified by
read-back. The divergence register, the gap register,
and the verdict index republished in the same act
(DIVERGENCE-REGISTER-2026-12-20.md,
GAP-REGISTER-2026-12-20.md, and
VERDICT-INDEX-2026-12-21.md, their standing copies
updated in place; the index's repo copy updated on
branch gap-register-2026-12-20). Home copies:
webapp-loop/gemini-critic-cp017-r8.md,
webapp-loop/divergence-register.md,
webapp-loop/gap-register.md, and
webapp-loop/verdict-index.md. Drive IDs and read-back
figures stand in webapp-loop/drive-publication-inventory.md.
No GitHub main-advance, Vercel deployment, or fold
publication stands in this act: those legs fire only
on a promoted checkpoint-017.*
