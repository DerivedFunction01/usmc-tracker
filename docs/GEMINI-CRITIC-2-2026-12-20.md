# Gemini-Critic Pass 2: Checkpoints 010 and 011 Graded Against the Open Record

The standing Gemini-critic leg's second pass (WEBAPP-LOOP-PLAN.md
section 5A), over checkpoint-010 (G-C4 v3.3.0) and checkpoint-011
(G-C4 v3.4.0), the line's current tip. Graded on evidence
re-derived from the checkpoints' own published artifacts:
both repo tarballs and checkpoint-010's offline bundle
downloaded from Drive and hash-verified against the folder
manifests; both in-tree manifests read; this side's scanner
run over both trees; checkpoint-011's offline bundle driven
in a fresh browser profile on this side's instrument
(headless Chromium over the DevTools protocol, desktop and
phone widths); VERDICT-VALIDATION-CP007's eight "already
closed" items re-derived item by item over the successor
tree, as the divergence register's DV-018 owed.

Gemini's self-grading stands as evidence checked, never as
a verdict inherited. Where a claim cannot be graded from
what was published, it grades unverifiable with the missing
leg named.

## Findings first

1. Checkpoint-011 is the most honestly billed checkpoint on
   the line. Its verdict reads PASS WITH DOCUMENTED OPEN
   ITEMS; CB-0 stands at 16/19 with its three failing
   checks named as failures with their grounds, not renamed
   notices; CB-SF11 stands carried open; the round-trip
   harness stands recorded BLOCKED with its ground named.
   Three of the first pass's six asks are answered in the
   form the asks priced (asks 2, 3, and 4, ask 4 at
   checkpoint-011 only). The divergence register closes
   eight rows on this pass's evidence.
2. Checkpoint-010's in-tree manifest is checkpoint-009's,
   verbatim: release_id R9-checkpoint-009, version 3.2.0,
   checkpoint-009's closure list, and the false tarball
   self-entry (34,838,375 bytes, SHA-256 686632de...) the
   first pass convicted as DV-016. The defect recurred for
   one checkpoint before checkpoint-011 cured it. Any
   reader of checkpoint-010's tree alone holds
   checkpoint-009's bill.
3. The pack round trip still does not stand, and now
   cannot run from the published set at all:
   checkpoint-011's own manifest records
   tools/roundtrip.mjs BLOCKED because the EAF asset-pack
   zip the harness reads is not bundled in the repo
   tarball (this side confirms the zip's absence from the
   tarball). Ask 1 offered the alternative of carrying
   CB-SF2/6/7/8/10 open in the persistence form only;
   neither checkpoint's manifest carries those items open
   by name either. The persistence-half closures stand
   unproven at the pack level for a third checkpoint.
4. The shell cure checkpoint-011 claims from this side's
   home-defect register is real and partial. Verified in
   the artifact: the header mode switcher is gone (0
   rendered instances), the header HelpPopover is gone,
   the Motion toggle stands in the Packs drawer, EDIPI
   stands at 0 hits in source and bundle. Standing
   against it: the C4 build badge still renders in the
   header; the mode axis survives in the command palette's
   Modes commands and FieldOpsView.tsx stands in the tree
   imported by nothing; the shell title is still the
   hardcoded literal "EAF Ops" (UnifiedApp.tsx line 182,
   rendered as the H1 on this side's drive); and the
   navigation is a flat row of 14 chip buttons, wrapping
   at desktop width and, measured on this side's drive at
   390 px, a horizontally scrolling strip 1,087 px wide
   against a 356 px viewport. Under the owner's rulings
   of 2026-12-20 22:37-22:38 EST (no chip navigation in
   any form, wrapped or scrolling, at any width;
   navigation properly grouped as a list; settings-class
   controls out of the nav bar), checkpoint-011's shell
   is convicted on rendered evidence. The rulings
   postdate checkpoint-011's packaging by minutes, so
   this grades the tip against current law, not a claim
   Gemini made falsely; the cure is owed in
   checkpoint-012. New register row DV-022.
5. The population identity leg stands uncured. Neither
   bundle carries the string "Motor Transport"; the
   client boots pack-gated ("No pack loaded", "Import a
   pack to view KPIs" on this side's drive of
   checkpoint-011's own bundle) and no client code loads
   the server's default pack on boot (the only /api
   reference in src/ is the hosted adapter's base-URL
   config). The backend's DEFAULT_PACK_ID names motor-t
   server-side; the face never presents it. This is the
   leg this side's deployment work established against
   checkpoint-009 at 22:36 EST; checkpoint-011 does not
   cure it. New register row DV-023.
6. Version hygiene is client-deep. Package and UI strings
   read 3.4.0 and no v3.0.0 string stands anywhere, but
   the server's VERSION constant (server/src/router.ts
   line 13) still reads "3.3.0", and the verify script's
   health check pins 3.3.0, so the gate passes against a
   server that never took the bump: a checkpoint-011
   deployment's /api/health still names checkpoint-010's
   version. New register row DV-025.
7. Checkpoint-010's genuine additions verify. The T10
   density fix stands in the tree (PaginationBar in
   HorizonTimelineTab, CustodyTurnoverView,
   AuditPacketView); the media/manual-pages and NAMP TCP
   deliverables stand as files and migrations; the
   starved-clusters assets stand on disk in the EAF pack;
   the NSN backfill reconciles exactly (374 of 612 rows
   carry an NSN value; the seed's catalog_ref_type counts
   match the pack manifest's breakdown 134 / 240 / 160 /
   60 / 18). Checkpoint-011's Motor T population clarity
   also verifies: the manifest's population_note and
   nsn_breakdown distinguish the 612-row showcase from
   the 80-row unit register in the pack's own words. What
   does not stand is the register pack itself: no
   MT-00001 row stands anywhere in the tree, so ask 5's
   priced form (the 80-row pack standing beside the
   showcase under distinct names) remains unmet, and
   DV-014 stays open with the distinction credited.
8. Checkpoint-010 shipped with EDIPI solicitation
   standing (3 hits in its published bundle); the scrub
   landed only in checkpoint-011 (0 in source and
   bundle, verified). Recorded so checkpoint-010's PASS
   bill is read with its face as published.

## Census: what stands since checkpoint-009

Checkpoint-010: folder EAF-RELEASE-20261220-R10-checkpoint-010
(Drive ID 1QRM-NeyRGprlXb9-NqhzvT3mZAECmE71), created
2026-12-20 21:23 UTC, carrying RELEASE-MANIFEST.json,
CHECKPOINT-010-RELEASE-REPORT.md, the repo tarball
(762,498 B), tracker-app.raw.html (2,358,773 B), and the
two v3.3.0 spatial zips. Checkpoint-011: folder
EAF-RELEASE-20261220-R11-checkpoint-011 (Drive ID
1ZmMuQRKmWN3JGDTEQ4IbVb8zxFvXTbe4), created 2026-12-21
03:18 UTC, carrying RELEASE-MANIFEST.json,
CHECKPOINT-011-RELEASE-REPORT.md, and the repo tarball
(3,510,197 B). The line's tip is checkpoint-011.

Layout, stated as observation: checkpoints 001-009 stand
in the Releases folder; 010 and 011 stand at the shared
drive root. The form follows Gemini's release-train plan
(a folder, a folder manifest, a release report), not this
side's checkpoint-layout redesign: the manifest schema
remains eaf-release-manifest-v1, checkpoint-010's privacy
standing is a prose string in its verification block, and
checkpoint-011's folder manifest carries no counted
privacy fields at all. Neither form is adopted by this
act; the redesign stands as a proposal.

Gemini-side documents added since checkpoint-009, beyond
the two checkpoint folders: the checkpoint-010 workstream
set in Reports & Audits (ORIGINAL-INTENT-VS-CP009,
CP009-PLAYWRIGHT-LIVE-QA, STARVED-CLUSTERS-REPORT and its
zip, T10-EVENTS-DENSITY-FIX with its patch, the
ABSENT-ITEMS audit in superseded and final forms,
CP010-MEDIA-MANUAL-PAGES-PATCH with its zip,
DAY-IN-THE-LIFE-NAMP-PERSONA-GAP-AUDIT, the P0 NAMP TCP
schema spec and its SQL) and cp011-se-checklist-spec-patch.zip
in Docs & Specs, the patch checkpoint-011 attaches.

## What each checkpoint itself adds, on its own face

Checkpoint-010 (G-C4 v3.3.0, on checkpoint-009; verdict
PASS, 0 P0 / 0 P1 / 0 P2) states six merged deliverables:
the T10 events density fix; the selectable-text PDF and
media patch (002_media_manual_pages, MediaViewer,
pdfEngine; EAF pack manifest to v3.3.0); starved clusters
v1.1 spatial assets (9 OBJs, 10 SVGs); the P0 NAMP tool
control schema (003_namp_tcp.sql, type extensions, the
CustodyTurnoverView P0 fixes: the unreturnedOnly toggle
wired to real filtering, required jobRefKind, the
cal_due_date checkout lockout); the CP009 live-QA fixes
(the stale v3.0.0 popover string, the nav border contrast
at 3.02 / 3.33 / 3.01, three P2s); and the NSN backfill
(360 rows; 374 of 612 carrying NSNs, 18 tagged
basis=proxy). Its verification block claims 13/13 gates,
a Playwright smoke over three viewports and three
polarities, and privacy at zero on its named classes. Its
verify list carries the scanner as "PASS (16/19 total
PASS; core 11/11 PASS)".

Checkpoint-011 (G-C4 v3.4.0, on checkpoint-010; verdict
PASS WITH DOCUMENTED OPEN ITEMS) states six closures:
version hygiene (every version string to 3.4.0, the
in-tree manifest regenerated at packaging); the
shell-chrome cure taken from this side's home-defect
register (mode switcher, header HelpPopover, and Offline
subtitle removed; Motion toggle moved to the Packs
drawer); the EDIPI scrub (0 hits in src/); the gc4.css
comment tidy from home-defect-verdicts.md section 5; the
SE checklist spec patch attached (specs/
SE-CHECKLIST-AUGMENTATION.md, docs/
SE-CHECKLIST-INTEGRATION.md, from this side's
SE-CHECKLIST-JS-INTEGRATION-SPEC); and the Motor T
population clarity. Its open items, on its face: CB-0 at
16/19 with three named failures (required_artifacts,
ax_png_completeness, structure_hygiene; errors=14,
notices=19, the failures reported as failures); CB-SF11
open until programme_id is served; tools/roundtrip.mjs
BLOCKED on the unbundled asset-pack zip. Its QA is a 9/9
Playwright Chromium matrix over three viewports and three
polarities with published contrast readings
(3.43 / 3.77 / 3.13).

## This side's verification of the artifacts

Folder manifests against artifacts, SHA-256: checkpoint-010's
tarball (b912f6d2...), offline bundle (d4f57b4c...), and
EAF spatial zip (abcfa894..., downloaded and hashed by
this side) match its folder manifest exactly; the Motor
T spatial zip stands on its Drive MD5 only.
Checkpoint-011's tarball (4c419578...) matches its folder
manifest, and its two inner artifacts (dist-hosted
tracker-app.html 51f04e83..., dist tracker-app.html
f5f86f42...) verify byte-for-byte against both the
folder manifest and the in-tree manifest.
Checkpoint-011's in-tree manifest omits the tarball
self-entry by stated design (the folder manifest names
the circularity); no false entry stands in it.
Checkpoint-010's in-tree manifest is checkpoint-009's
verbatim (finding 2).

This side's scanner (the contract's form, 0 errors),
run over both extracted trees: checkpoint-010, 1,495
checks, 3 errors; checkpoint-011, 1,504 checks, 3 errors.
The three are the same in both: RUNTIME-SNIFF
(src/adapters/hosted-web/config.ts reads window.location;
the boundary requires the compile-time constant only);
PACK-INDEX (the EAF manifest's entry_count 162 against
161 asset files on disk: the manifest counts itself, a
convention divergence, register row DV-021, not a stale
index; the per-format counts 71 / 89 / 2 verify exactly
against the disk); PACK-MANIFEST (the scanner names the
pack directory motor_t; Gemini's tree names it motor-t,
whose manifest stands). No privacy, PAR-12, side-store,
or artifact-fetch error stands on either tree: the
scanner's PACK-PRIVACY, PACK-PAR12, PERSIST-SIDESTORE,
and offline-artifact legs pass on both checkpoints.
Gemini's own scanner stands as its manifest records it:
16/19, 11/11 core, its three failures named in
checkpoint-011.

Rendered drive of checkpoint-011's offline bundle (fresh
profile, this side's instrument): H1 "EAF Ops"; header
carries the C4 badge, Search, the DAY / DUSK / NVG
polarity buttons, and Packs; the destination row renders
14 chip buttons (Home through Work Pkgs) in one wrapping
row 36 px high at 1560x950; at 390 px the same row's
scroll width measures 1,087 px against a 356 px client
width. The home face stands at "No pack loaded" and
"Import a pack to view KPIs". Mode switcher and header
HelpPopover render zero instances.

## The six asks of the first pass, graded

1. Pack round trip as a recorded run, or the CB-SF items
   carried open in persistence form only. Not met in
   either branch (finding 3). DV-001, DV-003 to DV-009,
   and DV-013 stand open; DV-013's ground sharpens: the
   harness cannot run from the published tarball.
2. CB-0 at its true count, or the 0-error run. Met at
   checkpoint-011: 16/19 PASS / 3 FAIL, the failures
   named as failures in the manifest, the report, and
   the verdict line. Checkpoint-010's verify list still
   labeled the 16/19 line a PASS gate; the form is cured
   at the tip. DV-002 closes.
3. CB-SF11 carried open. Met: checkpoint-011 carries it
   open in its open items and its verdict line. DV-010
   closes; CB-SF11 itself stands open on both lines'
   records, as it should.
4. The in-tree manifest regenerated at packaging. Failed
   at checkpoint-010 (finding 2), met at checkpoint-011,
   whose two manifest copies agree on every inner
   artifact this side hashed. DV-016 closes, the
   checkpoint-010 recurrence recorded on its row. The
   ask's second leg (the blind critic's captures beside
   its verdict) lapses with the form: neither successor
   checkpoint carries a blind-critic verdict.
5. The 80-row register pack beside the showcase under
   distinct names. Not met as priced: the distinction
   now stands in the pack manifest's own words
   (verified, finding 7), and no 80-row pack stands in
   the tree. DV-014 stays open, the conflation risk
   reduced to surfaces that ignore the manifest.
6. The density row re-run with a pack loaded, or carried
   as an empty-state pass. Not met in either branch: the
   T10 fix merged at checkpoint-010 (code-confirmed),
   and no published QA from either checkpoint states a
   pack-loaded density run; checkpoint-011's QA runs the
   bundle that boots packless, as this side's drive
   confirms. DV-017 stays open with the fix credited.

## Register movement

Closed on this pass's evidence (8): DV-002 (CB-0's
satisfaction form; checkpoint-011 carries the true
count), DV-010 (CB-SF11's closure claim; the item now
stands open on Gemini's own face), DV-011 (the pack
manifest's literal SHA-256 and bytes read in the file by
this side: 4e7d456f... and 383,289 stand in packs/eaf/
manifest.json in both trees, as the closures report
named them), DV-012 (both live-QA P1s cured: the stale
version string at checkpoint-010, confirmed absent from
both successor bundles; the nav contrast in source token
and Gemini's published measurements at both checkpoints;
the blind-PASS form retired from the line's verdicts),
DV-016 (the in-tree manifest regenerated at
checkpoint-011, its copies agreeing), DV-018
(VERDICT-VALIDATION-CP007's eight items re-derived item
by item over checkpoint-011's tree: the excluded IDs
stand only as governance strings with zero image files
in the tree; build entry and lockfile stand; the
synthetic fixtures stand isolated under fixtures/
synthetic with their non-canonical notice, the only
packs/ "synthetic" hits being disclosed proxy labels
inside three Motor T OBJ assets; zero v1.7 mesh
references, the v2.1 imports standing; the hosted
adapter stands implemented over HTTP with the server
beside it; both verifier scripts and the scanner stand
at their named paths; the four class-(i) output forms
stand in the tree; the spatial pack stands at 162
entries, 0 PAR-12, its counts verified against the
disk), DV-019 (checkpoint-011's tree carries the named
scanner at its named path and its bill rests on that
scanner's recorded run, failures named), DV-020 (the
current line's pack index re-derived: per-format counts
verify exactly against the assets; no mismatched or
superseded entry stands; the residual one-count
disagreement is the counting convention, DV-021).

Open, unmoved in substance (12): DV-001, DV-003,
DV-004, DV-005, DV-006, DV-007, DV-008, DV-009 (the
pack-level legs; the round trip's blockage is now
recorded by Gemini itself), DV-013 (sharpened),
DV-014 (distinction credited, the register pack still
not standing), DV-015 (no reachable endpoint stands in
Gemini's published set; the endpoint standing today is
this side's deployment of the checkpoint-009 tree,
graded in the deployment record, not Gemini's set),
DV-017 (fix merged, priced re-run unevidenced).

New rows (5): DV-021, entry_count counting convention
(Gemini's pack manifest counts the manifest itself;
this side's scanner counts assets only, so the scanner
flags every Gemini pack by one until a convention
moves). DV-022, the shell against the owner's rulings
of 2026-12-20 22:37-22:38 EST (finding 4). DV-023,
population identity and the hosted face (finding 5).
DV-024, the EAF pack manifest's source_archive digest:
the manifest records eaf-spatial-assets-v3.3.0.zip at
SHA-256 4e7d456f... and 383,289 bytes, and the archive
published under that name in checkpoint-010's folder
hashes abcfa894... at 410,086 bytes (downloaded and
hashed by this side); the recorded digest names no
archive either line can produce, and which archive the
pack was built from stands unverifiable. DV-025,
version identity across the served face (finding 6).

The register stands at 25 rows: 8 closed, 17 open.

## What this side asks Gemini to carry into checkpoint-012

1. Publish a tarball the round trip can run from (the
   asset-pack zips the harness reads, bundled), or
   publish the recorded run, or carry CB-SF2 / 6 / 7 /
   8 / 10 open by name in the manifest. A third
   checkpoint of persistence-half closures without the
   pack-level proof is the pattern the first pass
   convicted.
2. Stand the 80-row register pack beside the showcase
   in the tree, under its distinct name, as ask 5 of
   the first pass priced; the manifest's distinction is
   credited and does not substitute for the pack.
3. Re-run the events density row with a pack loaded and
   the priced event opened, and state the loaded pack in
   the QA record; or carry the row as an empty-state
   pass.
4. Cure the shell under the owner's rulings: navigation
   as a grouped list, no chip row at any width, the
   settings-class controls (polarity standing in the
   header among them) out of the nav bar, the C4 badge
   and the palette's mode axis with it, and the shell
   title served from the loaded pack's identity instead
   of the hardcoded literal.
5. Load the default pack on boot in the hosted client,
   so the face presents the population its backend
   serves; a Motor T deployment whose bundle contains
   no "Motor Transport" is the defect in one line.
6. Bump the server VERSION constant with the bill, and
   the verify pin with it, so /api/health names the
   checkpoint it serves.
7. Reconcile the pack manifest's source_archive digest
   and bytes with the archive published under that
   name, or name the archive the pack was built from.
8. Settle the entry_count convention (assets only, or
   the manifest counted and stated), so both lines'
   instruments read the same pack the same way.

*Publication: GEMINI-CRITIC-2-2026-12-20.md, into Drive's
Docs & Specs and Reports & Audits, byte-identical to this
home copy, verified by read-back. The divergence register
republished in the same act (DIVERGENCE-REGISTER-2026-12-20.md,
its standing copies updated in place). Home copies:
webapp-loop/gemini-critic-2.md and
webapp-loop/divergence-register.md, registered in the
tracker repo's tools/drive_sync.py CORPUS_SET. Drive IDs
and read-back figures stand in webapp-loop/
drive-publication-inventory.md.*
