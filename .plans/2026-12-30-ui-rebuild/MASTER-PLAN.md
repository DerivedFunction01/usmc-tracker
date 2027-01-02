# Master Plan: The Rebuild as Numbered Units

Executor: unclaimed. This plan is the build sequence for the
rebuilt frontend and the adopted pack model. The spec stands in
`SPEC.md` (index), `spec/frontend.md`, and `spec/backend.md`;
fundamentals stand in `docs/UI-KIT-FUNDAMENTALS.md` in place.
Archived sources stand in `archive/` and are cited, never edited.

## Standing instructions

- Features are added one at a time, in the owner's reorder, each
  against the spec he locks for it. A gated-green, self-contained
  delta lands as soon as it is green.
- The canonical mockup stands at
  `.plans/2026-12-30-ui-rebuild/mockup-hybrid-final.html`:
  builders reproduce it as the default view; the frontend track
  carries its form.
- The gate is the definition of done: `npm run check` green and
  each unit's named test scripts green, with zero waivers, zero
  allowlist padding, and zero weakened rules.
- Landings gate on compilation. Tests and end-to-end runs run
  detached in parallel, report after, and become follow-up fixes.
- Gates scope change-aware to the delta's affected modules.
  Queued deltas merge into one union and gate once.
- Estimates follow the Estimates passage of the spec's
  supervision rules (spec-driven-starter,
  `docs/supervision-rules.md`), which governs every price stated
  here; this plan cites it and does not restate it.
- Generated files are regenerated, never hand-edited. Frozen
  checkpoints are not modified; candidates are not self-promoted.
- Pack-agnostic code: no pack name stands in code outside
  `packs/<pack_id>/`.
- The register is never folded into this plan. Backlog units
  carry register pointers only.
- Parallelization ruling: Block 1's legs are serial in build
  order (each leg's acceptance is the next leg's input). Block 2
  fans out over Block 1's landed contracts and the frontend
  track: U8, U9, and U10 are independent units over disjoint
  surfaces once the tile contract stands. Block 3's kit units are
  independent of each other and of Block 2. Block 4 rides the
  landed SVG rework. Block 5's pack legs run as parallel lanes
  over its shared leg. Block 6 is a backlog, staffed per row as
  portions are picked. Serial exceptions: U1a rides legs 1 and 2;
  the migration leg's closing drop waits on Block 1's leg 6.
  Block 7's backend legs (U24, U25) ride Block 1's StateStore
  form and the client open path; U26 and U29 ride Block 2's
  tile contract; U27 rides U24 and U28 rides U27; U24, U26,
  and U27 are independent of each other once their rides stand.

## Block 1: Pack model adoption (57 to 90 h)

Source: `archive/PACK-MODEL-ADOPTION.md`, near-verbatim as units.
The invariants stand in the backend track. The builder is the
owner's external coding agent, in the venue system, when it
stands; this seat reviews each leg's delta at the leg's gate.

Arithmetic: legs 55 to 86 h (13 to 19, 20 to 32, 7 to 12, 3 to 5,
6 to 10, 6 to 8), plus the per-publication sub-leg U1a at 2 to
4 h, for the stated total of 57 to 90 h. The catalog integration
sub-item stands inside legs 1 and 2 at 1 to 2 h (the package's
conformance vector run against the pin, and the refusal cases
against tracker-shaped fixtures); it stands inside the legs'
prices, and the total does not move.

- U1, leg 1, Compiler: 13 to 19 h. The bundle builder gains the
  production compiler: one compile emits the volume set under
  `pack-sqlite-v1` (core rows file, per-publication documents
  volumes, decomposition volume), binds the asset set by hash as
  content-addressed objects with the assets rows as their only
  index, derives the hosted serving set, emits the seed artifact,
  and runs the verification pass (row counts and asset hashes
  against the standing manifests; every volume's size reported
  against the 25 MB ceiling). The compiler consumes the
  dag-catalog package (Python, pinned at git tag v0.2.0; the
  backend track, The catalog package) and emits each version as
  a checkpoint entry over the volume set and the asset objects.
  The FTS options stand inside this
  price (documents FTS taken at adoption for motor-t; items
  trigram at its 2,000-item trigger). Acceptance stands in the
  adoption spec, leg 1: all four packs compile green; volume
  sizes land in the measured envelope (motor-t set 28,344,320
  bytes; eaf core 258,048); the seed zip measures 4,839,751
  bytes; zero payload bytes inside any volume; zero mounted-pack
  rows in any set; the derivation output verifies.
- U1a, sub-leg, Per-publication documents volumes: 2 to 4 h,
  riding legs 1 and 2. Emission, the identity binding, and the
  documents face's attach enumeration generalized to a named set
  of publication volumes. Carried from the start under the
  owner's ruling; without it the paged engine becomes a certain
  leg at the register's arrival.
- U2, leg 2, Client open path: 20 to 32 h. Composes as the base
  open path at 12 to 18 h, the row-diff sub-leg at 4 to 7 h, the
  publish machinery at 2 to 3 h, and the migration act at 2 to
  4 h; the configuration surface (3 to 5 h) stands inside the
  base. Builds: open by identity from the configured source with
  the version's full volume hash set pinned in the handle; the
  range-reading engine as a named build item inside the base
  price; bounded slice reads; `pack-row-diff-v1` at the layout
  study's completed specification; publish through the
  dag-catalog package where a Node runtime stands (npm
  dag-catalog@0.2.0; the backend track, The catalog package):
  compile, upload, completion check, and the head move as the
  pointer move, under each instance's discipline, idempotent
  by row-set hash; `migrateWork` with its
  explicit disposition and the held-material age surface; the
  configuration surface in Settings beside Packs (endpoint, path
  pattern, optional read token in the local configuration store,
  default pack; defaults Hugging Face and Motor T; the write
  credential separate, in the publish surface). Acceptance stands
  in the adoption spec, leg 2: cold open plus first slice under
  1 MB moved at motor scale; range semantics on both instances;
  the largest payload hash-verified whole by key; pack switch
  leaving no residue; neither token anywhere in the built output
  or any pack file.
- U3, leg 3, Hosted serving and source hygiene: 7 to 12 h
  (hosted serving 5 to 8; source hygiene 2 to 4 h). The derived
  serving set materializes on resolution, keyed by the resolved
  hash, the prior set never served under a new version's name;
  the carriage index derivation and the loose slice read path
  retire; the garbage pass collects unreferenced objects under
  the retention and staging protections at monthly cadence or
  riding a publish's close. Acceptance stands in the adoption
  spec, leg 3.
- U4, leg 4, Interim engine: 3 to 5 h. sql.js whole-file under
  the 25 MB per-volume ceiling, enforced by file size before any
  byte loads; an over-ceiling volume reads as the explicit
  over-ceiling state. Acceptance stands in the adoption spec,
  leg 4.
- U5, leg 5, Migration: 6 to 10 h. The four packs compiled and
  placed at the configured source; standing session rows
  extracted to the working store; dual carriage for one release;
  the closing drop of the zips, the zip hydrator, and the
  carriage index after leg 6, gated under leg 6's restated
  scanners. Two review points stand: at the dual-carriage
  release and at the drop; the leg closes at the drop. The
  overlay delta form stands here: a rows-only overlay plus new
  asset objects, published as a delta entry (exactly one parent)
  over the standing version through the catalog package, resolved
  as a pinned lineage set, fail-closed on a broken parent link.
  The sample pack's authoring (2 to 3 h) rides inside U1 and U5;
  the sample pack's standing stands in
  the backend track.
- U6, leg 6, Gate and scanner restatement: 6 to 8 h. The pack
  layout scanner restated to the volume-set form; the
  carriage-form scanner; the document-weight scanner restated
  for the bundle. Acceptance: planted old-form fixtures fail;
  the four migrated packs pass; `npm run check` green end to end
  with no waivers.
- U7, triggered, Paged engine: 16 to 24 h, outside the total.
  SQLite WASM over OPFS. Triggers: any standing volume crossing
  the 25 MB per-volume ceiling, or a surface's slice latency
  convicting the whole-file form. Sensor: U1's ceiling report.

Review record: the adoption spec stands reviewed (round 1 with
10 convictions, all cured; round 2 stands with no convictions)
and consistency-checked after the fold-in (one wording
conviction, cured in that landing). Its record stands in
`archive/PACK-MODEL-ADOPTION.md` section 6.

## Block 2: Bounded composition (15 to 23 h, plus named units)

Source: the frontend track (Bounded composition, Tile contract,
Saved views, Charts). The machinery price composes as the rail
launcher at 3 to 5 h, the pane tree at 8 to 12 h, and the view
record with its flows at 4 to 6 h.

- U8, Rail launcher and windows: 3 to 5 h. The Activity Bar as
  window launcher; one rail entry per open window in kit form;
  the new-window face (empty pane carrying the registry-rendered
  tile picker), the zero-window state, and the first-run state,
  at the frontend track's stated forms.
- U9, Pane tree: 8 to 12 h. Split nodes (axis, ratio, children)
  and leaf panes; pane stacks with the fronted tile and in-pane
  tabs; any tile in any pane; the split act as pane-floor
  arbiter; declared tile minimums enforced at the act boundary;
  window scroll at its ruled form.
- U10, View record and flows: 4 to 6 h. The view record on the
  StateStore surface (one record per view, CAS put under audit,
  read by get); the Views control flows (save, save-over by CAS,
  load, rename, delete, list); load semantics and the capture
  exclusions at the frontend track's stated forms.
- U11, Link law: unpriced, carried inside U9 and U10. The three
  typed payloads, their scopes, one-hop non-transitive chart
  propagation, the stale-selection rule, and display state keyed
  by instance id stand as contract terms of those units, with no
  separate price.
- U12, Chart kit family: unpriced as a block. No chart member
  stands in the kit. Individual charts are designed one at a
  time on the owner's portion picks and priced per chart at
  their design.
- U13, Two-axis grade matrices: unpriced. The tile roster's grade
  evidence (standard and small, desktop and tablet) stands in
  `COMPETITIONS.md` section 19; per-tile grade matrices beyond
  that record are design work at each tile's build, priced with
  the tile.

## Block 3: Kit additions

Source: the frontend track (Fundamentals, Responsive row) and
`docs/UI-KIT-FUNDAMENTALS.md`.

- U14, FoldRow member and three adoptions: 6 h. The fold member
  generalized to N columns at the Responsive row contract, and
  its adoption by the three standing tabular surfaces named
  there.
- U15, Tooltip adoption: 2 h. The kit's standing Tooltip member
  adopted under the viewer and icon-control naming law; the
  price is the adoption, not the member's creation.
- U16, Quick-toolbar group form and seven glyphs: 2 h. The group
  form curing the segmented container's overflow defect, with
  its seven glyphs.

The scrollbar stands landed at 5 px in overlay form
(fundamentals section 9); its perceptibility proof is a
build-stage obligation carried at the first headed build, not a
unit price.

## Block 4: SVG zoom form

Source: the frontend track (SVG zoom form) and
`archive/SVG-SCALING-STUDY.md`. The rework stands landed (dev
3f3e3251): 301 SVGs restyled with geometry byte-preserved, 749
texts out: 711 into 284 inventories (323 label spans, 388
furniture spans), 38 prose lines cut, zero text elements
standing.

- U17, Adoption completion: about 6 h at the study's price for
  alternative A as it applies to remaining surfaces. Carries the
  priced ladder and rules 1 to 8 as the standing form.
- U18, Client overlay renderer: about 6 h (study alternative B).
  Renders plate furniture and text inventories outside the zoom
  surface, at the frame.

## Block 5: Scene composition (25 h, uncommissioned)

Source: `archive/SCENE-3D-PLAN.md` and the backend track (Scene
contract). No build is commissioned. The legs:

- U19, P1, Scene schema and validator: 2 h.
- U20, P2, Scene projection and carriage: 4 h.
- Shared leg subtotal: 6 h (U19 and U20).
- U21, Motor-t leg: 6.5 h (frames and zones 2.5; placements 3;
  verification 1).
- U22, EAF leg: 7.5 h (frames and zones 3; placements 3.5;
  verification 1).
- U23, P3, Viewer composition: 5 h, sequenced by the rebuild's
  feature order, not by this block.

Total: 25 h (6 shared, 6.5 motor-t, 7.5 eaf, 5 composition).
Plan wall-clock on the declared fan-out (three lanes) is about
10 h of lane time on the critical path, plus U23's 5 h when the
rebuild's order reaches the 3D view. Verification form per pack:
a drawn sample (one place per pack) verified three ways, the
whole scene inheriting the sample's verdict form.

The viewer portion (P3) carries a mockup round before U23 is
specified to build precision. The round's requirements stand in
the frontend track (Focus viewer, owner input addendum):
hover-preview isolation, the component locator, system layers,
and the composed window candidate, with the seed set and the
open questions named there. U23 inherits the round's outcomes;
its 5 h price covers composition of the standing viewer forms
and does not price the round itself.

A second owner input extends the same addendum (frontend
track, Drill-down and the selection as hub): hierarchical
drill-down as the viewer's core navigation with the locator
as the inventory list in tree form to part level, system
membership as a selection axis beside the hierarchy axis,
the depiction fallback chain (a node's own depiction where
one exists, otherwise its connected media set in the Panel),
and the relation model (registers' standing structure
versus a derived relation index) standing as an open
question for the portion's study. The study prices the
relation model's two forms; U23's price does not carry it.
Placement in the round is a candidate axis throughout:
no arrangement in either input stands fixed by its text.
The viewer behaviors the inputs name (auto-rotate,
zoom-to-selection, hover gray-out, its rendering form)
stand as Class D preference items with named defaults,
and the round grades toggle against fixed default for
each under the priced-keep discipline for settings.

Unpriced, with what prices it (scene plan): common's exact
spec-to-mesh pairing (a manifest pairing audit, under an hour of
instrument time); meshes for meshless items (a coverage decision
for the owner; the plan carries them as markers; a count of
meshless items per pack prices the decision); surveyed placement
for EAF (a source-authoring act of 2.5 h once dimensions are
determined; determining them is reference work outside the
plan's evidence).

## Block 6: Backlog (coverage gaps and residue)

Source: `archive/COVERAGE.md` Parts 2 and 4. The census's 26 gap
rows stand as backlog units with register pointers; none is
priced as a block. Each is staffed as its portion is picked, and
each carries to the rebuild as a requirement. The register
annotations stand in the census; the rows below carry the census
item names and their homes. Their only contract home today is
the StateStore surface, generically, except where a row names
one.

- G1: decision acts and the requisition leg.
- G2: queue resolution acts.
- G3: custody kinds; records travel.
- G4: lifecycle acts.
- G5: the location movement record.
- G6: programme-to-record linkage.
- G7: turnover persistence.
- G8: count-session scopes.
- G9: the count-close family (blind entry, comparator, recount,
  sign-off, coded reasons, cadence programme).
- G10: count outputs (exception report, closing accounting,
  printable packet).
- G11: transcription propose-and-confirm, and back-entry.
- G12: workbook intake as diff, and the import error file.
  The sheet instance stands specified and priced as Block 7's
  U28; the general row stands.
- G13: blank-sheet intake.
- G14: register create and edit acts.
- G15: the asset removal act.
- G16: bulk actions.
- G17: min and max thresholds.
- G18: sealed-container readiness inheritance.
- G19: the kit-split derivation.
- G20: media region data (register MA-07, open).
- G21: citation targeting (register MA-17, open).
- G22: saved views and map lenses. Disposition as cured in
  verification: G22 closes against the saved-views half only
  (Block 2, U10, and the frontend track's Saved views); the map
  lenses half stands in Charts (lens-a) and remains a backlog
  row until its portion is picked.
- G23: capture by scanning.
- G24: the report and print suite.
- G25: identity print fields.
- G26: clock skew, and the storage-wipe export reminder.
- G27: checklists (new; the checklist kind extension, the run
  record, and the completion derivation).

Residue standing beside the backlog (census Part 4, as amended
by the competitions record): R1, R3, R4, R5, R10, R11, R15, R16,
and R18 (lenses half) stand closed by the ratified competitions;
R2 and R13 stand discharged by the composition ruling; R12
stands closed as a toggle (backend track, Toggle layout, Class
C). Standing open: R6, R7, and R8 (run as the Settings page
competition's ground; the page stands decided, the rows close
with its build); R9 (create acts; own portion round); R14 (3D at
scene scale; Block 5's composition step); R17 (deep links;
excluded from the competition slate as a contract decision);
R19 (nothing to decide). Operational surfaces (portion P18)
stand unportioned; their scope decision stands under Open
decisions.

Backend obligations standing as units of work: B38 (carriage
restatement at the next bundle build) and B39 (RP-428, the
ISO-007 and ISO-008 scanner shell-contract restatement), with
the AI-assist headless seam drop (the seam and the `/api/ai`
route deleted together, at the code phase), each at the backend
track's statement.

## Block 7: Sheet model (45 to 69 h)

Source: the backend track (The sheet model) and the frontend
track (Sheet displays, The filter facet set). Derivation
record: `archive/SHEET-MODEL-STUDY.md`; the display form was
decided by competition (`COMPETITIONS.md` section 22, the tile
family cured at 88; the page at 48 and the hybrid at 58 stand
graded in the competition record only). Arithmetic: legs 31 to
47 h (8 to 12, 6 to 9, 5 to 8, 5 to 7, 7 to 11), plus the
display leg at 11 to 17 h and the import review surface at
3 to 5 h, for the stated total of 45 to 69 h.
The legs are separable: the model and the facet set land
without the export legs; the export legs land against the
model alone.
Commissioned under the owner's ruling of 2027-01-02
(`COMPETITIONS.md` section 36): U29 builds the sheet display
tiles in the tile form, and U25 carries the sheet lifecycle
acts as tile acts; the P18 sheet instance closes as tile
acts. U27 stands uncommissioned: the named-sheet export
amendment is an open item with its directions stated in
section 36.1 (ruled in, U27 commissions at its price and the
frontend track's export sentence stands as written; ruled
out, U27 is struck and that sentence is amended to the whole
standing pack alone).

- U24, Sheet record and overlap derivations: 8 to 12 h. The
  sheet record with its kind set; the membership store in its
  three forms (derived, explicit, mixed) with tombstoned
  member rows; slice resolution; the overlap derivation
  served on the item, the sheet, and the facet. The sheet
  record stands on the StateStore surface as its second
  specified citizen (CAS put under audit); pack-carried
  packages enter as templates cloned before edit.
- U25, Allocation ledger and lifecycle: 6 to 9 h. The four
  claim strengths and the acts that move them (soft claim,
  hard allocation, the partial-hardening act, fulfilment
  through the Ship act only, through the standing quantity
  act); the per-kind lifecycles under CAS, failing whole with
  the lines named.
- U26, Filter facet set: 5 to 8 h. The facet record (the
  shared facets including the membership family, per-display
  facets separated into display state), the overlay's growth
  into facet sections with the overlay bound to its host
  tile, and the slice support behind every facet. The
  location dimension unifies on the exact-and-subtree form
  inside this price.
- U27, Named-sheet export: 5 to 7 h. One derived workbook per
  named sheet under `tracker-sheet-export-v1` (Summary,
  Items, Memberships, Requirements and Assignments for
  packages, Lists, _META), the identity and quantity columns
  at the backend track's statement, formulas and validations
  generated over the actual extent, and the standing
  writer's fixed bounds cured where the code is shared.
- U28, Re-import staging and import identity: 7 to 11 h. The
  sheet staging review as the only door to a write: a
  same-base re-import lands through it, presenting its exact
  identity; an edited or foreign workbook lands as a
  `tracker-staging-diff-v1` review applying nothing, its
  apply a CAS put of the sheet record against the identified
  target, carrying the target's version and the comparison's
  base hash as expected values and failing whole on a moved
  target. The content-identity comparison stands inside this
  price: the fingerprint over normalized line hashes, the
  exact, probable, and no-match outcomes as measurements
  over every standing sheet of the kind and scope, the
  no-match claim earned by the comparison and carried in the
  review record. Sheet-record version retention with the
  revert act stands inside this price. Unmatched rows named
  and never carried silently. The sheet instance of backlog
  G12 stands here.
- U29, Sheet display tiles: 11 to 17 h (list tile 4 to 6,
  display tile 6 to 9, export act wiring 1 to 2). The Sheets
  tile and the Sheet display tile at the frontend track's
  forms, with declared minimums (340 by 250, the fold as the
  list's small response), the facet overlay on the display's
  title line, density in the display's own control row, and
  the Panel datasheet's Memberships block.
- U31, Import review surface: 3 to 5 h. The review in the
  Settings surface's Import/Export section at the frontend
  track's form: the measured identity at the head, candidates
  as rows carrying their measures and line counts, one
  unpreselected act per outcome, Update armed in the Settings
  form, Create standing on the measured no-match or on
  recorded per-candidate dismissals.

Named obligation, unpriced as a unit: the kit micro-fix for
the filter button's data-tip scroll excess (the tooltip
pseudo standing in the button's scroll box; minutes to an
hour, priced in the competition record, `COMPETITIONS.md`
section 22.5), owed by the next kit act under Block 3.

The P18 sheet instance stands recorded here: the hybrid form
(C) priced its premise as sheet lifecycle acts standing in a
workflow class; under the ratified tile family the lifecycle
acts stand as tile acts, and the sheet surface takes no part
in the P18 question. The general P18 question stands open
under Open decisions.

## Open decisions

Owner decisions standing open, each recorded until ruled; a
ruling amends the spec text it governs and closes the item in
the same act.

- The view-capture judgment: a saved view captures neither the
  open pack nor the selection target (flagged to the owner;
  stands open to his correction). The frontend
  track's Saved views carries the form as it stands.
- P18 scope: operational surfaces as displays only, or workflows
  as a second surface class with their own placement law.
  Unmade. The sheet instance stands closed in Block 7: sheet
  lifecycle acts stand as tile acts under the ratified tile
  family, and the sheet surface takes no part in this question.
- Individual charts (portion P19), one at a time by portion
  pick.
- R9 create acts, by their own portion round.
- R17 deep links, as a contract decision.
- Meshes for meshless items (scene plan, Unpriced): whether
  register small parts ever get their own meshes. The scene plan
  carries them as markers until ruled.
- Checkpoints 046 and 047: keep or delete (held on origin).
- SN-01: disposition ruling, held open.
- The per-pane collapse act: priced as its own act before it
  stands (frontend track, Bounded composition).

## Conversion record

The conversion (owner ruling, 2026-12-31, by option tap) adopted
the two-document form: this spec doc (index and tracks) and this
master plan, with the cohesiveness, drift, and duplicates audit
folded in as the conversion's verification leg. Price as studied
(`archive/CONVERSION.md`): 21 to 33 h standalone; 15 to 24 h
riding the audit. The archive home, on the coordinator's call
(flagged to the owner as reversible): a record folder on the plan
branch beside the converted documents; the records branch stays
the register's home alone.

The landed conversion (b4b5d2d7) carried the SPEC.md index
rewrite and the archive moves (nine originals moved entire, git
recording 100 percent renames, with pointer stubs at the retired
paths), and the mockup HTML artifacts stand in place. The
bounded-form cures landed in the index and stand in the tracks:
the Panel strip fixed in the default view; the head amended
(winner as default view and reproduced form); terminology
resolved (Panel as the strip; the composition class renamed
tile, Power BI-sourced); the link law separated with ownership,
payload disjointness, one-hop non-transitive chart filter, and
stale-target rules; the scope clause naming the non-tile
classes; display state keyed by user-visible instance id; the
split act as the pane-floor arbiter; size law recorded as
unenforced in the composed interior.

Verification as first run: verdict FAIL, 17 convictions, all
cured in the landing. Heads: L1, adoption acceptances restored;
L2, sample pack content; L3, SVG rules 1 to 8 restored; L4, view
rename, delete, and list flows; L5, census round 4; T1, the U1a
arithmetic; D1 and D2, de-duplication (including the MOCKUP
priced-sections duplicate sweep, completed in the extraction);
R1, the saved-view capture set made consistent (a view captures
neither filter state, the selection target, nor the open pack;
the pack id stands as provenance only); R2, export scope as the
whole standing pack, with no selection-scoped export; R3, G22
closed against the saved-views half only; R4, the SVG standing
figures sourced to the rework record (c56caa0c; dev 3f3e3251);
O1, the meshless-items decision added to Open decisions; X1 to
X4, pointer fixes. Clean on first pass: totals arithmetic, the
backend enumeration, the Panel's fixed status, the link law, the
scope clause, and backlog completeness.

Conflicts named in the conversion, resolved on the standing
record's side: (1) the conversion map's statement that the layout
study's operative conclusions already restated, against the
contract's full specification: the backend track names
`archive/PACK-LAYOUT-STUDY.md` section 2 as the operative
specification text; (2) CONVERSION.md archived with a stub,
though the map's archive list postdates it: the study stands
archived entire, as it stands in `archive/` today.

### Supplement: the cure of the missing-files defect

The conversion's landing was defective: the three central files
this conversion record describes (`spec/frontend.md`,
`spec/backend.md`, and this master plan) were never landed at
b4b5d2d7, at c3c8bc8e, or at the tile-forms tip. The tile-forms
lane found the defect by tree listing and recorded it in
`COMPETITIONS.md` section 18. The verification leg's pass over a
set whose central files did not stand is recorded as a defect of
that leg, not as a verdict on the set.

Cure: the three files stand authored to this record's own
specification, from the standing sources (the archive entire,
the SPEC index as landed, and `COMPETITIONS.md` sections 14 to
21 as the record now stands), and landed over the tile-forms tip
on this branch. The cure's verification leg ran the checks the
conversion's leg owed: every pointer in the SPEC index resolves
to a file that stands; every normative statement the index claims
for a track file is present in it; this plan's totals and unit
prices agree with their sources; and a clean-context reader
audited the three files against the archive and the competitions
record. The audit's verdict stands here: PASS, no convictions,
on all four checks (index claims present in both tracks; totals
and unit prices agreeing with their sources; the competitions
record carried as it now stands; no contradiction with the
archive).
