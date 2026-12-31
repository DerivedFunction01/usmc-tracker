# Coverage Census: Backend and Frontend on the Rebuild Plans

Read basis: plan branch `plan-ui-rebuild-2026-12-30` at tip 6d66e03c (the
scale annex landing). Documents read at that tip: PLAN.md, SPEC.md,
MOCKUP.md, PACK-MODEL-STUDY.md, PACK-MODEL-ADOPTION.md,
PACK-LAYOUT-STUDY.md, SCENE-3D-PLAN.md, SVG-SCALING-STUDY.md, and the
winner mockup-hybrid-final.html. Kit record: docs/UI-KIT-FUNDAMENTALS.md
on origin/dev (the fuller text; the same record stands landed on
origin/main). Register face: records branch gap-register-2026-12-20 at
8e0423b5 (whole 645 standing: open 13, implemented-unverified 137,
closed-verified 282, closed-other 213; residues 21; all-time 666). The
census was read at 6d66e03c; the adoption ruling's recording (the
fold-in act) landed during this act at 492647dd, over the read tip.
The fold-in confirms the marks below rather than moving them: the
fork closes to the interim engine with the paged engine as the
triggered leg, the per-publication documents split is carried, and
the adoption totals restate to 57 to 90 h (SPEC.md, pack-model item,
as folded; PACK-MODEL-ADOPTION.md §6).

Composition amendment (owner ruling, 2026-12-31, landed after the
census): the composition model stands in SPEC.md (Composition:
windows, panes, panels; Panel contract; Saved views; Charts). The
Activity Bar is a window launcher in the taskbar sense; a window is
a user-arranged pane tree; a pane holds one panel; a panel is the
implementation of one design portion; panels are linked under the
panel contract (standing selection, open pack and mounts scope,
shared filter state, per-panel serializable display state, size
behavior with the squish barred). The model's sources as the owner
characterizes them: Eos for linked live displays onto one
population, the Windows desktop for the taskbar rail and window
and pane composition, Power BI for dashboard tiles and
cross-filtering. Charts stand as a first-class panel class (new
portion P19); the dashboard (P7) is restated as a composition
surface of chart panels. Saved views stand as a record on the
StateStore surface (B18), the view record its first specified
citizen. The Settings surface (P17) is the model's named
exception: not a panel, not placeable, not saved in a view, not a
link consumer. Portions and residue conformed below; counts
restated in the counts section as amended.

## Counts at the head

Backend ledger (Part 1): 39 items. Specified to buildable precision:
31. Specified at contract level only: 6. Named as an obligation with no
specification yet: 2. Absent from the ledger because no plan names them:
the 26 gap rows of Part 2.

Frontend (Part 3): 18 portions at the census; 19 as amended by the
composition ruling (P19, charts, added). Ruled outright on the
winner and the locked record: 8 as amended (P7 leaves this count
for ruled-in-form on its restatement as a composition surface).
Ruled in form with named unruled residue inside: 7 as amended (P7
restated and P19 added). Kit substrate, built or priced in part: 1.
Unruled: 3. The unruled residue stands complete at 19 items in
Part 4; as amended, 2 stand discharged (R2, R13), 2 restated in
whole or in part (R16, R18), and 15 stand as ledgered.

Gaps (Part 2 and the route flags of Part 3): 26 backend capabilities
the register carries as rebuild requirements that no plan specifies,
plus frontend features with no backend route standing behind them
(search result providers; sheet named lenses, gap G22 in part),
named where they stand. Snapshot state is no longer among them:
the view record homes it on the StateStore surface (SPEC.md,
Saved views).

State vocabulary, backend: **buildable** (specified to buildable
precision), **contract** (specified at contract level only),
**obligation** (named as an obligation, no specification yet).
Frontend: **owner-ruled** (a ruling of the owner's stands in the
record), **ratified** (derived by a lane, carried through the cure
passes and the pick), **unruled** (present on the mockup or in text
with no ruling behind it), **text-only** (specified in text, absent
from the mockup).

## Part 1: Backend ledger

### 1.1 The pack contract's operations (PACK-LAYOUT-STUDY.md section 2)

| # | Item | State | Standing record |
| --- | --- | --- | --- |
| B1 | configureSource / sourceConfig, with the unconfigured state | buildable | Layout §2.1; adoption leg 2 configuration sub-leg (3 to 5 h inside the leg) |
| B2 | resolvePack (descriptor, per-field sourcing, fail-closed missing pack) | buildable | Layout §2.1 |
| B3 | openPack / closePack / switchPack / unloadPack | buildable | Layout §2.1; adoption leg 2 |
| B4 | attachVolume / verifyPack (pinned volume hash set, per-face verification) | buildable | Layout §2.1 |
| B5 | slice (named queries, keyset pages, scope, composed-slice kind) | buildable | Layout §2.2 |
| B6 | derivation (served derivation rows read as values) | buildable | Layout §2.2; §3.1 derivations class |
| B7 | search (slice form; part/NSN substring scan the named exception; trigram FTS option priced 1 to 2 h, trigger named at about 2,000 items, annex §13.5) | buildable | Layout §2.2, §8.1; annex §13.5 |
| B8 | payload / payloadUrl (status-enumerated results, SHA-256 verification before hand-off) | buildable | Layout §2.3, §3.1 assets register |
| B9 | beginWork / applyRows / applyDiff (pack-row-diff-v1 fully specified: envelope, table set, tombstone deletions, collision rules) | buildable | Layout §2.4; sub-leg priced 4 to 7 h at §8.1 |
| B10 | saveWork / discardWork | buildable | Layout §2.4 |
| B11 | migrateWork (rebase, hold, or discard as explicit dispositions; the held-material age surface of annex §13.6 rides inside it) | buildable | Layout §2.4; annex §13.6 |
| B12 | publish (idempotent by row-set hash, completion check, pointer move, per-instance disciplines) | buildable | Layout §2.5, §5.1 to §5.3, §5.6; machinery priced 2 to 3 h at §8.1 |
| B13 | exportPack (records pack, asset delta, spreadsheet, staging diff; every export derived at the act) | contract | Layout §2.5 (forms named; per-form specification not carried) |
| B14 | importPack (hash refusal, lineage divergence record) | buildable | Layout §2.5 |
| B15 | share (returns the reference a second reader resolves) | buildable | Layout §2.5 |
| B16 | retire and the garbage pass (retention and staging protections) | buildable | Layout §2.5, §5.6; source hygiene leg 2 to 4 h at §8.2 |
| B17 | seed (compiled artifact per form; fail-entire verification) | buildable | Layout §2.7, §7 |
| B18 | StateStore operational surface (get, CAS put, audit, holds, reset; the wave-a snapshot seam) | contract | Layout §2.6 (the standing server surface named with its semantics; no rebuild leg re-specifies it). As amended: the view record is its first specified citizen (SPEC.md, Saved views: one record per view, CAS put under audit, read by get) |
| B19 | Upload-driven seeding and catalog node publication (asset sets and delta overlays, digest-pinned, expected-parent) | buildable | Layout §5.6, §7.4 |

### 1.2 Compiler, engines, serving, migration, gates

| # | Item | State | Standing record |
| --- | --- | --- | --- |
| B20 | The compiler (one artifact per pack: identity and provenance, population and register tables, served slices, assets, media_mappings, geometry, documents, payloads or volumes, derivations, the measured index set, the verification pass) | buildable | Adoption leg 1 (13 to 19 h, acceptance checks named); layout §3, §8.1 |
| B21 | Per-publication documents volumes | contract | Annex §13.2 (priced 2 to 4 h as a compiler and attach sub-leg; emission detail is the sub-leg's build content); adopted and carried from the start on the owner's ruling (SPEC.md, pack-model item, as folded at 492647dd) |
| B22 | The range-reading engine (paged SQLite over an HTTP range VFS) | buildable | Adoption leg 2, a named build item inside its 12 to 18 h, byte bars as its contract |
| B23 | Client open path and the configuration surface (endpoint, path pattern, token, default pack; HF default instance, Blob second, Motor T default pack) | buildable | Adoption leg 2; study §7.4 |
| B24 | Hosted serving adapter (publish-time derivation, materialization on resolution, loose-slice read paths retired) | buildable | Adoption leg 3 (4 to 6 h); layout §4.4, §8.2 (5 to 8 h under Form B) |
| B25 | Server-side source configuration (CARRIAGE_BLOB_BASE_URL, DEFAULT_PACK_ID) | buildable | Adoption leg 3 |
| B26 | Interim offline engine (sql.js under a size ceiling, explicit deferred state over the ceiling) | buildable | Adoption leg 4i (3 to 5 h); layout §8.3 |
| B27 | Paged offline engine (SQLite WASM over OPFS) | buildable | Adoption leg 4 (16 to 24 h); a triggered leg under the layout form (any volume over 25 MB, or a slice-latency conviction), layout §8.3 |
| B28 | Migration of the four packs, dual carriage for one release, the overlay delta reading form | buildable | Adoption leg 5 (6 to 10 h, two review points) |
| B29 | The sample pack (role = 'sample'; offline fallback and compiler fixture, its two jobs only) | buildable | Adoption §3; layout §3.3 (volume composition) |
| B30 | Gate and scanner restatement (pack layout, carriage form, document weight) | buildable | Adoption leg 6 (6 to 8 h, planted-fixture acceptances) |
| B31 | Access grants (read token, write token in the Settings publish surface, delete grant scoped to unreferenced objects) | contract | Layout §5.4 |

### 1.3 Data-class backends

| # | Item | State | Standing record |
| --- | --- | --- | --- |
| B32 | Population and register backend (population tables carried whole; register lock and version labels as identity rows; register CSVs as compiler inputs) | buildable | Study §3.2; layout §3.1 |
| B33 | Media backend (assets register with its status vocabulary, media_mappings rows, per-key verified payload cache) | buildable | Layout §3.1, §3.2, §2.3 |
| B34 | Documents backend (catalogue rows, extracted text as rows, FTS5 index at its trigger with motor-t's taken at adoption, PDF bytes as assets) | buildable | Layout §3.1; study §3.2 |
| B35 | Geometry and archetype backend (specs and parameters as JSON text columns; archetype records as rows; mesh bytes as assets) | buildable | Layout §3.1, §3.2; adoption leg 1 |
| B36 | Plate text inventories as rows (label and furniture spans; the overlay layer's data) | contract | Layout §3.1 (rows named; companion files the transition form, compiler-emitted during dual carriage) |
| B37 | Scene composition backend (scene.json schema and validator; the projector's scene mode; the scene carriage emitter) | contract | SCENE-3D-PLAN.md steps P1 (2 h) and P2 (4 h): artifacts and prices named, the schema itself is P1's build content |
| B38 | Carriage restatement at the next bundle build (asset zips and media mappings pick up the restyled SVG estate) | obligation | SPEC.md, SVG zoom form adoption record (build-phase obligations); discharged in kind by adoption legs 5 and 6 when the adoption builds |
| B39 | The pack-isolation scanner's shell contract (legs ISO-007 and ISO-008) | obligation | Register RP-428 (open): the rebuild owes the restated shell contract; no specification of the restated expectations stands in any plan |

## Part 2: Backend gaps

Capabilities the rebuild needs that no plan covers. The register's
supersession carriage (records branch, 2026-12-30) annotated 100
implemented-unverified rows with the same form: the surface
implementation is superseded by the frontend discard, and the
served/core substance carries to the rebuild as a named requirement.
The plan set specifies none of those requirements. They group as
follows; register IDs are the census trail. The StateStore surface
(B18) and the carried operational record sets (layout §3.1) are the
only contract home any of them has, and it is generic: it names the
store, not the acts.

| # | Gap | Register trail |
| --- | --- | --- |
| G1 | Decision acts and the requisition leg (incl. unlocated-item triage decisions, the shortfall-to-requisition flow with its document number and state loop) | CB-SF2, CP-17, SF2, IO-22, SN-11 |
| G2 | Queue resolution acts (the resolution queues' settlement acts) | CB-SF7, CP-10, SF7, IO-17 |
| G3 | Custody kinds, directing authority, records travel, expected return | CB-SF8, CP-19, SF8, IO-18 |
| G4 | Lifecycle acts and satisfaction | CB-SF6, DV-005 |
| G5 | The location movement record as a served record (location stands as a field in every plan) | CB-SF10, CP-24, SF10, IO-20 |
| G6 | Programme-to-record linkage and the audit partition | CB-SF11, CP-22, SF11 |
| G7 | Turnover record persistence (the signed snapshot as a stored served record, incl. the change-of-command packet) | IO-10, CP-20, RP-411, EAFG-B05 |
| G8 | Count-session scopes, including the single-item scope | CB-SF5, CP-12, SF5 |
| G9 | The count close family: blind entry with affirmative zero, the frozen snapshot comparator, tolerance-triggered recount as a linked session, role-separated sign-off, coded variance reasons, the tiered cycle-count programme | IO-02, IO-05, IO-06, IO-07, IO-08, IO-09, CP-13 |
| G10 | Count outputs: the exception report and closing accounting, the disposition certificate, the printable count packet | IO-26, CP-42, IO-23, CP-40 |
| G11 | Transcription intake as propose-and-confirm, and back-entry with dual timestamps | IO-01, IO-13, CP-15, SN-13 |
| G12 | Workbook intake as diff (not overwrite) and the import error file | IO-12, IO-27, CP-16 |
| G13 | Blank-sheet intake with zero-AI routing and a holding queue | EAFG-007 |
| G14 | Direct register record creation and edit acts | IO-21, CP-09 |
| G15 | The asset removal act (tombstones stand as a diff form at layout §2.4; the removal act and its surface stand nowhere) | CP-27 |
| G16 | Bulk actions on the served indexes | IO-30 |
| G17 | Per-location min/max thresholds | IO-33 (SF13 filing) |
| G18 | Sealed-container readiness inheritance with earliest due | IO-04 |
| G19 | The kit-split derivation | CB-SF9, CP-21, SF9, IO-19 |
| G20 | Media region data: the mappings carry templated rectangles, not callouts, so a region cannot name the part it depicts; the overlay and plate surfaces inherit the defect | MA-07 (open) |
| G21 | Citation targeting: citations render as free text; no plan specifies resolving a citation to its document, page, or figure, or opening the source at the cited place (documents rows carry citation fields and anchors; the resolution act stands nowhere) | MA-17 (open) |
| G22 | Saved views and named map lenses (located-ness, fullness, last-verified age, shortfall presence). As amended by the composition ruling: saved views of arrangements are homed (the view record, B18 as amended); the named lenses stand as this gap, their measures carried as chart candidates at P19 | MA-09, IO-32 (saved-views part) |
| G23 | Capture by scanning (barcode and code capture; the Identify flow's scan entry) | IO-31, CP-14, SN-10 |
| G24 | The report and print suite: the readiness report suite in-app, the downtime period arc and its packet, the pre-flight and embark pack-out manifest, printing form | IO-29, CP-44, EAFG-B10, EAFG-B08 |
| G25 | Identity and authorship beyond the publish stamp (act signatures, print fields) | CP-32 (remainder) |
| G26 | Device facts no plan prices: clock skew and timezone drift across offline devices; the storage-wipe export reminder on governed PCs | EAFG-B12, EAFG-B01 |

Open register rows read against the plans, for completeness: DV-015
(the Checkpoint-008 Vercel/Postgres backend as the served face) is
answered in kind by the adoption record (Part 1; Form B primary at
layout §11, adopted on the owner's ruling and recorded at 492647dd).
DV-029 and
DV-030 stand against the standing tree's persistence contract and
rebase evidence, not against a rebuild capability; layout §2.6 and
§3.1 carry the side store's contract place. RP-424, RP-425, and
RP-426 are verification legs against the discarded face; the behavior
deferral (PLAN.md §4) governs when their rebuild analogues run.
RP-427 (three pack SVGs failing strict XML parse) is a pack-content
defect whose cure is a pack act; no plan item carries it. SN-01 (the
destination set and its grouping) stands annotated and held for the
owner's ruling; the hybrid model answers its form in kind for the
five displays (Part 3), and its work-named destination set maps to
portion P18, which no ruling has portioned.

## Part 3: Frontend portions

The frontend inventory, partitioned into design portions. Each
portion states its seams (includes, depends on, excludes), its
ruling status from the census, and its backend routes: the contract
operation or standing route the portion stands on, and its flag
(**stands**, **must change**, **must be created**, **none stands**).
Standing routes are the hosted face's as they stand in server/src/
router.ts at the read tip: /api/health, /api/packs, /api/carriage,
/api/state (GET, PUT), /api/demo/reset, /api/audit, /api/inventory,
/api/vehicle-state, /api/triage (GET, POST), /api/work-packages,
/api/work-packages/rollup (POST), /api/mmp/tasks, /api/mmp/ics,
/api/export/xlsx, /api/ai (POST).

### Frame and shared chrome

#### P1. Shell frame and regions

Includes: the VS Code workbench frame (Title Bar, Activity Bar,
Primary Side Bar, Editor Area, Panel, Secondary Side Bar, Status
Bar), region geometry, internal-only scrolling, the space-4 shell
edge inset, desktop and tablet forms only. Depends on: P6 (kit
substrate). Excludes: everything any region holds (P2 to P18), the
Settings surface's content (P17).

Status: owner-ruled. The layout lock is the owner's own diagram
(fundamentals §12; SPEC.md, Shell layout); settings on the Activity
Bar's bottom edge owner-ruled; mobile out, owner-ruled
(fundamentals §10); the edge inset cured and recorded as a shell
rule (MOCKUP §12.2).

Backend routes: pack identity and status only, by the responsiveness
invariant (SPEC.md). Stands on: resolvePack (B2) and derivation (B6)
for the Status Bar's count and served date. Flag: **must change** at
the server face: /api/packs stands, but the loose-slice routes the
standing shell's data apparatus reads (/api/inventory,
/api/vehicle-state) retire as read paths under adoption leg 3 (B24);
the shell itself takes no population route under any form.

Composition amendment: the frame's regions read under the
composition model (SPEC.md). The Editor Area is the window
workspace; the side bars are fixed regions holding their panels'
default placements, their panels movable into windows; the Panel
strip and the Status Bar stand as fixed chrome. The winner's
arrangement is one window's pane tree with default placements, not
the frame's binding form.

#### P2. Title Bar chrome

Includes: the menu button, the pack title (its one standing place),
the layout controls (three region toggles), the snapshot control
(Camera act and the standing arrangement's name), the window
buttons. Depends on: P1, P3 (the Command Center stands in the same
bar, portioned apart because its design problem is search, not
chrome). Excludes: the Command Center (P3), the menu's content
(residue R1), snapshot flows (residue R2).

Status: form owner-ruled (the owner's diagram names menu, Command
Center, layout controls, window buttons; MOCKUP §2 prices each
element) with residue inside: the menu button stands with no menu
content specced anywhere (MOCKUP §2, road not taken), the snapshot
control stands priced as a control only, and the window buttons'
act in the web form is named nowhere (residue R12).

Backend routes: the title stands on resolvePack (B2). The layout
toggles and window buttons are client acts. The snapshot control:
**none stands**: no plan names where snapshot state lives (local
arrangement state by silence); named here as an unnamed-state gap,
minor, because no plan makes a snapshot leave the device.

Composition amendment: the snapshot control's residue discharges.
The control is the Views control: the save, load, rename, delete,
and list flows for saved views live in the Title Bar's layout
controls (SPEC.md, Saved views), the standing arrangement's name
stands there as the priced keep it already was, and view state
homes on the StateStore surface (B18 as amended). The unnamed-state
gap above is closed by that home. The menu content (R1) and the
window buttons' act (R12) stand as ledgered.

#### P3. Command Center and search

Includes: the Title Bar's SearchField (min(560px, 100%), centered),
its providers, and the results surface. Depends on: P1, P2.
Excludes: per-display search rows (they stand in P8, P9, P11 as
display furniture), saved views (gap G22).

Status: mixed. The field is owner-ruled in kind (keyboard shortcuts
dropped, the search bar carries finding and navigating: SPEC.md,
Input and navigation; fundamentals §8) and priced as an element
(MOCKUP §2; providers stand unbuilt per SPEC). The results surface
has no form priced anywhere: **unruled** (residue R3).

Backend routes: stands on search (B7) and slice (B5): providers pull
slices on demand and never build eagerly from the whole population
(SPEC.md). Flag: **must be created**: no server route stands for
search (the standing shell's palette providers are client-side over
the mounted population, the form the fundamentals record bars from
returning, §5 and §6), and under Form B the act is client range
reads, not a route; the provider set per object type is specified
nowhere, so the route's contract stands at B7 while its provider
half is a named gap (Part 4, R3's backend face).

#### P4. Activity Bar

Includes: the four display entries (LayoutDashboard, Table2, Map,
Box at Lucide 20), the active mark, the Settings entry on the bottom
edge. Depends on: P1. Excludes: the Settings surface (P17); the
displays themselves (P7 to P13).

Status: owner-ruled in form (SPEC.md, Shell layout; MOCKUP §1, §2).
Focus stands as a tab with no activity entry, priced (MOCKUP §2).

Backend routes: none. Display switching is client state over the
frame; the bar reads no data.

Composition amendment (owner ruling, 2026-12-31): this portion's
ruled form changes. The bar is a window launcher in the taskbar
sense, not a view switcher: an icon opens a window (a pane tree
standing in the Editor Area), each open window carries its rail
entry while it stands, and the four display entries read as the
standing window kinds' launchers. What of the old form stands: the
bar's geometry and icon form, the active mark (now the open
window's mark), and Settings on the bottom edge, which opens no
window (the named exception, P17 as amended). The basis is the
owner's ruling; SPEC.md (Composition) carries the model. The
composition machinery's price stands at SPEC.md (15 to 23 h,
the rail launcher form 3 to 5 of it).

#### P5. Status Bar

Includes: the pack component (StatusDot and "Pack mounted"), the
record count, the served date line, the polarity name. Depends on:
P1. Excludes: pack management (P17; the component carries status
only, SPEC.md).

Status: ratified (priced in MOCKUP §2; the text set priced keeps at
§11.1 and §12.3). The polarity stands as a status word; no polarity
switch control is priced anywhere (residue R11).

Backend routes: stands on derivation (B6) for the count and the
served date, and resolvePack (B2) for status. Flag: **stands** at
the contract; the standing routes behind the count today
(/api/inventory) retire under B24 and the derivation replaces them.

#### P6. Kit substrate

Includes: the unified kit as it stands and its priced additions:
QtyStepper and the Stack/Flow auto-gap kit with the --space-0..6
scale (built on dev, fundamentals §2 and §3), FoldRow (priced 6 h
with its three adoptions, MOCKUP §12.1 as amended by §12.7), the
Tooltip member (priced 2 h, §12.4), the quick-toolbar group form and
its seven glyphs (priced 2 h, §12.4), the designed scrollbar (5px
form, MOCKUP §11.2; fundamentals §9). Depends on: nothing; every
other portion composes from it. Excludes: any surface's use of a
member (the portions that use them), the QtyStepper's home surfaces
(P18).

Status: the kit stays and is extended, never reimplemented
(owner-ruled, SPEC.md Fundamentals). QtyStepper and Stack/Flow
stand built with unit tests (fundamentals record). FoldRow,
Tooltip, and the glyph set stand priced and unbuilt. The scrollbar
stands priced; its perceptibility proof is a build-stage obligation
that no capture in this environment can discharge (MOCKUP §11.2,
§11.6).

Backend routes: none. The kit is presentation; FoldRow's thresholds
derive from served row measures the displays already carry.

### Displays

#### P7. Dashboard display, and the Primary Side Bar summary form

Includes: the dashboard display (head, stat strip, readiness bar,
archetype table, service due table, Summary/Detail density) and its
summary form standing in the Primary Side Bar (stat cards stacked
with the legend), which is the winner's Primary content. Depends
on: P1, P6. Excludes: the places tree a variant priced (residue
R16); the full display stands as a frame tab beside its summary.

Status: ratified. The display is priced at MOCKUP §3; the summary
as Primary content is the pick's composition (MOCKUP §7 composite,
§10), its legend cured to words only (§9 round 3, §12.3).

Backend routes: stands on derivation (B6: counts, readiness,
vehicle state as rows) and slice (B5) for the two tables. Flag:
**must change**: /api/vehicle-state and /api/inventory retire as
loose-slice read paths (B24); the derivations are compiler output
verified at publish (B20).

Composition amendment: this portion is restated. The dashboard is
a composition surface whose content is chart panels (P19), not a
fixed designed summary; the winner's summary stands as its default
composition. Its standing measures pass to the candidate chart
inventory at P19 as candidates for the owner's portion picks. The
dashboard panel itself implements the panel contract (its slice is
the derivations its chart panels consume; its display state is the
composition it carries). Status as amended: ruled in form, its
content unruled per chart.

#### P8. Table display (full width)

Includes: the full-width population table (FilterBar toolbar, the
priced column set, Compact/Standard/Detailed densities with Part
and NSN joining at Detailed, the PaginationBar, horizontal scroll
past its minimum as its narrowing choice). Depends on: P1, P6, P3
for the row's search form. Excludes: the frame-form table (P9).

Status: ratified (priced at MOCKUP §3; its scroll choice priced at
§11.5 and carried as a choice under §12.7). One evidence limit
stands on the record: the display stands in neither study object,
so its scroll leg stands on §11.5's record text only, unattacked,
not passed (§12.7 challenge, round 1 and round 2).

Backend routes: stands on slice (B5, items by location and the
named queries) with the density set served as columns of the same
slice. Flag: **must change**: /api/inventory retires (B24); the
slice is an indexed query against the open pack (B22, B23).

#### P9. Frame-form table (the Population frame)

Includes: the FoldRow table standing in a frame (roles, floors on
natural measures, no wrapped cell in any state, the fold as its
narrowing choice, fixed numeric bases, the one-row toolbar with the
search field filling and the density icon dropdown). Depends on:
P6 (FoldRow, Tooltip), P16 (it stands inside a frame). Excludes:
the full-width display (P8).

Status: ratified, the most-worked surface in the set: priced at
MOCKUP §12.1, convicted by the owner on his own screenshot and cured
at the member level at §12.7, challenged clean in that pass's
round 2. Its standing face reads state 1 by construction (Item
whole on line 2).

Backend routes: stands on slice (B5). Flag: **stands** at the
contract; no route of its own.

#### P10. Grid display

Includes: the population as session cells under a head with the
shown count (the kit's session cell form). Depends on: P1, P6.
Excludes: nothing priced beyond the cell form.

Status: **text-only, absent from the winner.** SPEC.md names table
and grid formats as displays of the population. The grid stands
only where a graded variant carried it (V4's frame; MOCKUP §7) and
in frame tab assignments of the losing variants ([Table, Grid] at
V1). The composite's frames carry no Grid tab. No ruling decides
whether it stands in the rebuild (residue R4).

Backend routes: stands on slice (B5), the same queries as P8.
Flag: **stands** at the contract if the display stands; no route
of its own either way.

#### P11. Spatial sheet display

Includes: zone blocks on the yard's own weights, MapView tiles with
tone classes, the Status/Labels density (the Objects segmented
unit), the toolbar legend, selection from the sheet. Depends on:
P1, P6. Excludes: named lenses and saved views (gap G22), the
plate depictions the viewer fronts (P12).

Status: ratified. The sheet is the composite's lead frame at
Labels (MOCKUP §7, §10); its form is priced at §3, its tile meta
cured at §12.3 (the model only; the zone stands once, at the zone
head).

Backend routes: stands on slice (B5, items by location) and the
spatial assignments rows (layout §3.1). Flag: **stands** at the
contract. The lenses and saved views of G22: **none stands**.

#### P12. Selection focus viewer

Includes: the viewer in both its standing placements (the Secondary
Side Bar form and the Focus frame), the depiction framed at focus
zoom, the icon-form control set (Mode, Framing, Visibility) with
tooltips, the hotspot legend row, two-way selection. Depends on:
P1, P6 (Tooltip, quick-toolbar glyphs), P14 (its pair: the Panel
carries the data, the viewer the depiction). Excludes: the 3D
display's own dock form of the same control set (P13), the client
overlay renderer as a build act (below).

Status: owner-ruled as an element (the owner's direction, derived
from the reference systems he named: SPEC.md, Selection focus
viewer; MOCKUP, Owner-directed additions), its control set
owner-ruled in icon form with tooltips completing it (MOCKUP
§12.4), its two-forms-over-one-selection standing accepted under
attack (§9 round 3). Depiction forms priced: the floorplan plate
and the axonometric rendering. Photo depictions and items with no
depiction stand under the depiction-agnostic rule with no priced
form (residue R15).

Backend routes: stands on payload (B8) for depiction bytes, the
plate text inventories (B36) for the overlay layer, and geometry
rows (B35) for the model form. The client overlay renderer (places
label spans at constant size, renders frame furniture from the
furniture spans) is a named build-phase obligation at about 6 h
(SPEC.md, SVG zoom form; SVG-SCALING-STUDY.md alternative B), a
frontend build act consuming B36. Flag: **must change** for payload
delivery: /api/carriage retires (adoption legs 3 and 6); payloads
deliver as byte spans of the published file or as content-addressed
objects named by the asset rows (B8, B33).

#### P13. 3D display

Includes: the kit ModelViewer in its landed dock form (head,
outliner, stage with ViewCube, dock toolbar carrying the viewer
control set, CAD inspector strip), in its editor form and its
frame-form stack. Depends on: P1, P6, P12 (the shared control
set). Excludes: scene composition (many placed instances), which
is the scene plan's P3, sequenced by the rebuild's feature order.

Status: ratified at single-model scale (priced at MOCKUP §3; the
frame-form stack repriced at §3 after the round 3 conviction and
verified fronted whole at round 5). The display presupposes a
scene model the pack does not yet carry: the mockup's stage is one
archetype's mesh projected. At scene scale the form is **unruled**
beyond the scene plan's step price (residue R14).

Backend routes: stands on payload (B8) for mesh bytes and
geometry_models rows (B35). The scene source (scene.json) does not
exist: flag **must be created**, as B37 (SCENE-3D-PLAN.md P1 and
P2, priced, unbuilt; motor-t and eaf legs priced at 6.5 h and
7.5 h).

#### P14. Panel: selection strip and the datasheet

Includes: the strip form (identity inline, four parameters as
pairs, the readiness, ERO, overdue, and hold badges in its cluster)
and the datasheet content the strip compresses. Depends on: P1,
P6 (FoldRow for the pairs). Excludes: command and search (they stay
in the Command Center, SPEC.md).

Status: the strip is ratified (MOCKUP §4: the full form retired at
round 1, the mid form repriced, the strip the standing form from
round 1, its badge cluster amended to carry the deadline and hold
states). The full datasheet's remaining content, the hold block,
the open-work block, and the work packages block, stands in **no
winner surface**: the full and mid forms stand as graded evidence
only. Where that content lives in the rebuild is **unruled**
(residue R5).

Backend routes: stands on slice (B5) for the selected item's row
and the work packages slice (a named composed kind, layout §2.2),
and derivation (B6). Flag: **must change**: /api/work-packages
stands as a route today and its read path becomes compiler output
under B24; /api/work-packages/rollup (POST) is an operational act
whose rebuild home is B18, unspecified beyond it.

#### P15. Deadline queue

Includes: the queue standing under the viewer in the Secondary
Side Bar (nine rows at the drawn slice: status dot, uid, severity
badge; the selected row active; the count as a Badge at its head),
its FoldRow form with an empty fold set and scroll at the floor.
Depends on: P1, P6, P12 (it shares the bar). Excludes: any
queue-specific act beyond selection (none is priced).

Status: ratified (MOCKUP §7, shared block; §12.1 and §12.7 for its
row form; it retires with the Secondary Bar in the tablet form,
priced at §3.6 and graded at §9 round 7).

Backend routes: stands on derivation (B6: the deadline set as a
served derivation) over the vehicle-state rows. Flag: **must
change**: /api/vehicle-state retires as a loose read path (B24).

#### P16. Workspace frames and snapshots

Includes: the frame workspace (frames split across and down, each
frame's own tab bar, displays assignable to any frame, tabs dragged
between frames, split acts at each tab bar's right edge, the frame
content inset at space-2 on every edge), and snapshots (a snapshot
saves the whole arrangement; the Title Bar's layout controls are
where layouts and snapshots live). Depends on: P1, P2 (the snapshot
control stands there). Excludes: any display's content (P7 to
P13).

Status: owner-ruled as an element (the owner's direction on Eos's
workspace model: SPEC.md, Workspace frames; MOCKUP, Owner-directed
additions), the composite's arrangement ratified by the pick
(three frames: Sheet lead; Table over Focus in a stacked column).
Residue inside: snapshot save, naming, list, recall, and delete
flows stand nowhere (residue R2), and
SPEC.md's text still names whether the side bars are fixed regions
or themselves framable as an open axis, while the pick stands
fixed bars and V4's framable form stands rejected in grading
(residue R13).

Backend routes: **none stands**, and none is required by any plan:
arrangements and snapshots are client state in every document.
Named here because the commission asks: a snapshot that must
survive the device or reach a second reader has no contract home;
no plan asks for one.

Composition amendment: this portion resolves into the composition
model and the view record. Frames read as windows and pane trees
(SPEC.md, Composition); the arrangement ruling stands entire. The
snapshot item resolves into saved views: a view is the named,
saved window arrangement (pane trees, the panel in each pane,
each panel's display-state record), with save, load, rename, and
delete flows specified at SPEC.md (Saved views) and homed on the
StateStore surface (B18 as amended), which answers the route
paragraph above: view state has a contract home, and the flows
live in the Title Bar's layout controls (P2 as amended). Residue
R2 discharges on this act. Residue R13 discharges with it: the
side bars are fixed regions under the model, not framable, their
panels movable into windows (P1 as amended). The view machinery's
price stands at SPEC.md (the view record and its flows at 4 to 6 h
of the composition machinery's 15 to 23 h).

#### P19. Charts

Includes: the chart panel class entire: a chart as a panel
(placeable in any pane of any window, saved in views like any
panel), its cross-filter publication onto the shared filter state,
and the candidate chart inventory below. Depends on: P1, P6, P7
(the dashboard is the composition surface its panels compose by
default). Excludes: any individual chart's design (each is its own
portion pick in the cadence), the dashboard's default composition
beyond the inventory it sources (P7 as amended).

Status: the class is owner-ruled by the composition direction
(2026-12-31; SPEC.md, Charts, on the Power BI source: dashboard
tiles and cross-filtering). The individual charts are **unruled**
until picked: the inventory names candidates, and a candidate
becomes a designed panel only on the owner's portion pick, with
its panel contract terms (slice, link declaration, size behavior)
priced in its portion.

Candidate chart inventory, from the winner's dashboard summary
(P7's standing measures) and the register's functions:

- Population by readiness state (FMC, NMCM, NMCS, Hold counts):
  the stat strip and summary cards' measures as a bar or part-to-
  whole chart.
- Readiness rate (the standing 85% gloss): a gauge or rate chart.
- Archetype counts (7 archetypes): the archetype table's measure
  as a bar chart.
- Service due and overdue counts: the service due table's measure
  as a due-interval chart.
- EROs open (5) and the deadline queue's severity distribution
  (P15's served set as a chart).
- Awaiting parts and waivers (the standing glosses' counts): short-
  fall and waiver charts.
- Located-ness, fullness, last-verified age, and shortfall
  presence (register MA-09, gap G22): the lens measures as charts;
  their standing as sheet lenses is residue R18's remaining half.
- Readiness report measures (gap G24's suite): candidates when
  the suite's backend stands; no chart portion prices them before
  their backend.

Backend routes: stands on derivation (B6) and slice (B5), the
same derivations the dashboard consumed. A chart publishes filter
and highlight onto the shared filter state and consumes the
standing selection and scope (SPEC.md, Panel contract). Flag:
**stands** at the contract; no route of its own.

### Surfaces beyond the winner

#### P17. Settings surface

Includes: three sections (application preferences; Packs: pack
management and intake, the source configuration, and the publish
surface with its write credential; Import/Export), standing behind
the Activity Bar's bottom-edge Settings entry. Depends on: P4,
P1. Excludes: pack status (P5 carries status only).

Status: the sections are owner-ruled (the owner's ruling,
2026-12-31: Packs and the import/export surface stand in Settings;
SPEC.md, Shell layout; MOCKUP §13.2 Ruled). The surface's form is
**unruled entire**: no mockup in the set renders a Settings
surface, and no text prices its controls, its intake acts' forms,
or the export form (residue R6, R7, R8).

Composition amendment: this portion is the composition model's
named exception (owner carve-out, 2026-12-31; SPEC.md,
Composition). The Settings surface, the pack and source lifecycle
entire, stands outside the panel system: not a panel, not
placeable in a pane, not saved in a view, not a link consumer. It
is the surface the lifecycle acts live on (configure source, open,
switch, and unload packs, publish, import, export), acting on the
composition's inputs rather than composing. The portion keeps its
own design portion in the cadence, marked here as the non-panel
portion; the panel contract states the exception so no later
portion design panelizes it. The AI assist row that
stood in the inherited Settings view is removed and the portion
barred entire (owner's direction, MOCKUP §13.1; SPEC.md
Fundamentals).

Backend routes: the richest route set of any portion. Stands on:
the configuration record (B23, a named sub-leg of adoption leg 2);
pack management acts on resolvePack, openPack, importPack, retire
(B2, B3, B14, B16); publish on B12 with the write credential of
B31 standing in this surface (layout §5.4); exports on exportPack
(B13, contract level). Flags: **must change**: the standing intake
home (the packs drawer behind the pack chip) retires under the
ruling, and /api/carriage retires (B24). **Must be deleted**:
/api/ai (POST) stands as the AI seam's server face; the portion is
barred entire and the route has no rebuild standing. The headless
AI seam behind it (the port, the domain standing, the adapters)
stands named as residue for a code-phase drop (MOCKUP §13.1).

#### P18. Operational surfaces (unportioned)

Includes, as one unportioned family: count sessions and their
grids, triage and the resolution queues, custody, shift turnover,
the MMP board, work packages, register record surfaces and
Identify, transcription intake, downtime, and the report and
print surfaces. These are the surfaces the register's carried
requirements (Part 2) stand on. Depends on: P1, P6 (the
QtyStepper's home is here), B18. Excludes: everything the winner
fronts (P7 to P15 are the population displays, not these).

Status: **unruled and unportioned.** No operational surface stands
on the winner, in SPEC.md, or in any plan text. PLAN.md §4 carries
the family's only plan sentence: features are added one at a time,
in the owner's reorder, each against the spec he locks for it. The
family awaits portioning by that order; its member functions are
enumerated by their backend gaps in Part 2 (G1 to G19, G23 to
G26), which is the family's census until portions are cut.

Backend routes: the standing routes stand in the standing app and
no rebuild plan re-points or re-specifies them: /api/state (GET,
PUT) and /api/audit and /api/demo/reset (the StateStore, B18),
/api/triage (GET, POST), /api/work-packages/rollup (POST),
/api/mmp/tasks, /api/mmp/ics, /api/export/xlsx. Flag: **stands** as
standing code, **absent** as rebuild specification: the plans
neither carry these routes into the contract (beyond B18's generic
surface) nor retire them.

## Part 4: The unruled residue, complete

Every frontend item that stands on the mockup or in the plan text
with no ruling behind it, each with what a ruling would decide.
Items inside portions are cross-referenced; the list is the
deliverable's sharp edge and stands complete against the record
read.

| # | Item | What a ruling decides |
| --- | --- | --- |
| R1 | The Title Bar menu's content (the button stands priced; no menu content is specced anywhere, MOCKUP §2) | What the menu holds and does, or that the button stands as the frame's slot with no menu behind it in the rebuild |
| R2 | The snapshot control's flows (the control and the standing name "Snapshot 1" are priced, MOCKUP §2) | **Discharged** by the composition ruling (2026-12-31): snapshots resolve into saved views (SPEC.md, Saved views): save under a user-given name, load, rename, delete, and list flows specified, homed on the StateStore surface (B18), the flows living in the Title Bar's layout controls. What a view does not capture stands specified there (data, working state, filter state, the selection's target, the open pack) |
| R3 | The search results surface (the field is priced; providers are named in SPEC.md with no form) | The results form (dropdown, palette, or list), what a result row carries per object type, and the choose act; with it, the provider set per object type on the backend (P3's flag) |
| R4 | The grid display (SPEC.md names it; the winner omits it; a cell form is priced only in losing variants) | Whether grid stands as a display in the rebuild; if it stands, its form and its frame placement |
| R5 | The full datasheet's home (the hold, open-work, and work packages blocks stand in no winner surface; the full and mid Panel forms are graded evidence only) | An expanded Panel form, a datasheet display of its own, or the blocks dropped from the rebuild's face (their backend acts stand in Part 2 either way) |
| R6 | The Settings surface's form entire (its sections are owner-ruled; no mockup renders it) | Every section's controls and layout, portion by portion as the surface is designed |
| R7 | Pack intake's form inside Settings Packs (placement ruled, MOCKUP §13.2; the acts named in the contract) | The intake acts' forms: file intake, source drawing, and their states |
| R8 | The Import/Export surface's form (the section is owner-ruled; export forms are named at contract level, B13) | Which exports stand on the surface, their acts, and the import form beside them |
| R9 | Create acts (no create flow is specced for the rebuild anywhere, MOCKUP §8: no create act stands in the chrome) | How a new sheet, row, or item is created in the rebuild's face; the backend write path stands priced (B9, B12) and waits on the face |
| R10 | Density's placement on displays with no search row (SPEC.md: priced with the display; the expected form joins the frame's existing control row) | The placement on each such display as it is designed (the Secondary viewer's groups stand as their own rows by the §12.5 sweep; no per-display price stands) |
| R11 | The polarity switch ("Day" stands priced as a status word; dusk and nvg forms stand in the kit's tokens, fundamentals §9) | Whether a switch control stands, and where, or the polarity stands as served state only |
| R12 | The window buttons' act in the web form (their form is priced from the owner's diagram, MOCKUP §2) | What the three acts do on the hosted face, or that they stand as the frame's form with the host window owning them |
| R13 | Side bars as framable regions (SPEC.md names the axis open; the pick stands fixed bars; V4's framable form stands rejected in grading, §9 round 1) | **Discharged** by the composition ruling (2026-12-31): the axis is closed to the pick's standing form. Side bars are fixed regions holding default panel placements; the window and its pane tree are the composition unit, and the bars' panels are movable into windows (SPEC.md, Composition) |
| R14 | The 3D display at scene scale (single-model form priced; the scene presupposed, SCENE-3D-PLAN.md) | The multi-instance form: outliner over instances, selection among placed instances, the frame-form stack at scene content; sequenced by the feature order with step P3 |
| R15 | Viewer forms for photo depictions and for items whose pack carries no depiction (the depiction-agnostic rule stands; the winner fronts a plate and an axonometric rendering only) | The photo form's framing and controls, and the honest-absence form for a depiction-less item |
| R16 | A places tree (V2 priced one in the Primary; the pick took the dashboard summary; the sheet carries zones and no tree stands in the winner) | **Restated** under the composition model (2026-12-31): its sidebar framing is discharged (the pick's summary no longer forecloses it, and no tree stands as a bar form). If it stands, it stands as a panel like any other (placeable in any pane, linked under the panel contract), a candidate in the panel inventory. Whether it stands at all remains the owner's, at the sheet or dashboard portion design |
| R17 | Deep links and return (register SN-08: no return form restores a surface's position and state; no rebuild text names one) | The rebuild's link and return forms, or their standing absence |
| R18 | Saved views and named lenses on the sheet (register MA-09; gap G22: no backend stands either) | **Discharged in part** by the composition ruling (2026-12-31): the saved-views half resolves into the view record, whose contract home is the StateStore surface (SPEC.md, Saved views; B18 as amended), so the backend decision this item waited on stands made for arrangements. The named-lens half stands: whether located-ness, fullness, last-verified age, and shortfall lenses stand on the sheet panel (as its display-state presets), or stand as chart panels (P19's inventory carries their measures as candidates), is the owner's at the sheet portion design |
| R19 | The QtyStepper's surfaces (the member stands built, fundamentals §2; MOCKUP §8: its home is the count surfaces, a later feature) | Nothing about the member; its surfaces are P18's portioning, recorded here so the kit's standing member is not read as a ruled surface |

## Part 5: Named obligations standing in the record

Obligations the plans name without specifying, collected so they
are not read as coverage:

- The client overlay renderer (about 6 h, SVG-SCALING-STUDY.md
  alternative B): a build-phase act of the rebuild, consuming B36;
  its specification is the study's priced alternative, no more
  (P12).
- The scrollbar perceptibility proof (MOCKUP §11.2): discharged at
  build with a headed capture or an overlay proof; blocked in the
  headless environment, not passed (P6).
- The carriage restatement at the next bundle build (B38).
- The ISO-007/008 shell-contract restatement (B39, register
  RP-428).
- The AI assist headless seam's code-phase drop (MOCKUP §13.1): the
  port, the domain standing, and the adapter implementations stand
  with no UI consumer until the drop; the persistence suite's CP-33
  tests stand on the seam until then (P17).
- The paged engine's trigger (B27): a standing decision recorded in
  the layout study (§8.3), fired by a volume over 25 MB or a
  slice-latency conviction, not by drift.
- Census round 4, armed at the next checkpoint promotion (register
  face): the rebuild's surfaces enter its coverage tree when they
  stand; RP-424 to RP-426's analogues re-run under the behavior
  deferral's end condition (PLAN.md §4).
