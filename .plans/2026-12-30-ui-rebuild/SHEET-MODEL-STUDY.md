# Sheet Model Study

The sheet model: named inventory sheets, shipments, and work
packages as overlapping slices over the one population, their
display and filtering, and Excel export. Acts 1 and 2 stand in
this document; Act 3 (the display competition) stands in
`COMPETITIONS.md` section 22, with its candidates in this
folder (`sheet-a.html`, `sheet-b.html`, `sheet-c.html`).

## Findings

1. **No named sheet exists today, and no shipment exists at
   all.** The production code at origin/main (`e49e7434`)
   carries no sheet entity, table, or type, and no shipment
   entity of any kind. The only stored item groupings are kits
   (`kits` + `kit_members`), the location tree, the pack
   itself, and the ephemeral count-session scope. A sheet
   model is a new entity, not an extension of a standing one.
2. **Work packages exist as a requirements model, not as
   membership.** A package is a set of requirement lines
   (`ref_uid`, `qty_req`, `min_status`, `criticality`, scale
   rules) resolved against a catalog at run time; a run
   snapshot carries the assigned item ids. Its seeds in code
   are empty; the standing packages live in pack seed files
   (motor-t 9 packages / 22 requirements, eaf 5 / 10). Any
   sheet model that reduces a work package to a member list
   loses the requirement semantics that are its substance.
3. **The production face at origin/main is a blank shell over
   a headless layer.** The VS Code-form shell stands empty
   ("No pack mounted"); there is no `src/views/` tree. Every
   function named in this study's current-state record lives
   in `src/core` (domain, queries, ports) behind
   `window.TrackerApp` (`src/api.ts`), or in the discarded UI
   that still stands as the deployed checkpoint-048 face. The
   route inventory in section 1.6 is the headless routing
   model's; the control-level record in sections 1.2 and 1.3
   is the discarded UI's, cited as carry-over evidence.
4. **Filtering today is not location only, and it is not one
   system.** It stands in three unconnected forms: the
   Register's programmatic drill-through (search, system,
   verification status directly; shortfall class, FSC group,
   location, condition, unlocated as drill-through options);
   the analytics slicer model (`BiSlicers`, seven dimensions
   with preset bookmarks), which no port applies; and
   scope-as-filter (Place's location subtree, count sessions
   scoped by location, kit, or item). No mounted surface at
   origin/main consumes any of them. The rebuild spec's
   filter model (button + overlay, window-scoped shared
   filter state) names the overlay's contents as search,
   density, and the shown count only; the facet set itself is
   unspecified. Section 2.6 prices the full set.
5. **Excel is write-only today.** The zero-dependency XLSX
   writer emits two workbook forms (the five-tab inventory
   workbook and the field-count workbook) and the work-package
   pull sheet; no XLSX reader exists anywhere in the tree.
   Excel reaches the system as paste (canonical TSV/CSV
   through Smart Paste) or as pack seeding at build time.
   There is no export of a named slice: the records export is
   scoped to a location subtree or the whole register, the
   IO workspace's XLSX acts export a count batch, and the
   rebuild spec states the opposite scope outright (export
   scope is the whole standing pack; no selection-scoped
   export stands). A named-sheet export is therefore a spec
   item for the owner's pick, recorded in section 5, not a
   silent design over standing text.
6. **The original inputs made identity, quantity, and
   grouping each ambiguous in a different way** (section
   1.5): shipments as one workbook per shipment with no
   destination, date, or on-hand column and duplicate part
   numbers standing as separate lines; a kit workbook whose
   13 groups are unnamed tabs; quantities carrying units in
   the quantity cell; part number and serial conflated in
   one column; the same population standing in at least five
   files at different grains with prose joins between them.
   The export form in section 2.7 is designed against that
   record point by point.
7. **The standing XLSX writer silently clips at scale.** Its
   formulas, validations, and conditional rules are pre-wired
   to row 2000, its Lists ranges to row 20, its zone and
   category lists truncated at 18 and 8, and its auto-generated
   staging diff at 20 rows. The EAF register stands at 1,727
   items, inside the row bound and close to it; a larger pack
   loses variance, duplicate, and calibration coverage with
   no error. The named-sheet export form removes every one
   of these bounds as part of its price.
8. **The spec already decides the ground this study builds
   on** (section 1.8): exports are always derived from the
   database; Import/Export stands in Settings; the two diff
   forms stand distinct (the staging diff reviews and applies
   nothing; the row diff is population rebase currency);
   source configuration and the pack model stand buildable
   and priced. What does not stand: `exportPack`'s per-form
   specification (contract level only, B13), any sheet,
   shipment, or package surface, the create acts (R9), and
   workbook intake as diff (G12). This study specifies the
   sheet model into that gap without moving the decided
   ground.

## 1. Current state

### 1.1 Concepts in the data model (origin/main)

The browser records schema (`src/core/db.ts`, `RECORDS_SCHEMA`)
carries: `locations` (a tree), `plates`, `items` (`id`,
`location_id`, `plate_id`, `callout_no`, `qty_on_hand_num`,
`canonical_name`, `name_as_written`, `part_number`, `nsn`,
`cage`, `configuration`, `system_or_kit`, `condition_code`,
`condition_note`), `kits` + `kit_members`, `requisitions`
(`id`, `state`), `plate_callouts`, `repair_rows`,
`shortfalls`, count tables (`count_sessions`, `count_lines`,
`count_adjustments`, `count_line_acts`), `receipts`, `assets`,
`media_mappings`, `served_derivations`, `pack_lineage`.
Required quantity, status, and verification status are
pack-vintage optional columns read defensively
(`tableColumns` guards in `src/core/queries/schema.ts`).

- **Named inventory sheet: does not exist.** No entity, table,
  type, or act. The namesakes are generated artifacts: the
  XLSX writer's fixed tab names, the work-package pull
  sheet's generated workbook, and the downtime packet's
  derived "register sheet" print content
  (`deriveDowntimePacket`, `src/core/queries/exports.ts`).
- **Shipment: does not exist.** No entity, table, type, or
  function; no carrier, destination, or ship-date field. The
  adjacent mechanisms are a `qty_shipped` column on the
  register CSV form, a shortfall column that conflates
  on-hand and shipped, the status label "Shipped Zero", and
  the pack-out manifest (`buildPackOutManifest`,
  `src/core/domain/resilience/packOutManifest.ts`), a
  required-vs-packed completeness check with line states
  packed, short, missing. That check is the sole
  shipment-adjacent substance in the tree.
- **Work package: exists, as above.** Schema, DAG validation,
  variant resolution, run evaluation, contention detection,
  freeze, spawn-to-MMP, pull-sheet and field-count XLSX
  builders, and a calendar export stand in
  `src/core/domain/plan/workPackageSchema.ts` and
  `workPackageRollup.ts`, behind the facade
  `src/core/ports/facades/workPackages.ts`. Four authoring
  paths stood in the discarded UI: Save Selection, Compose
  Builder, Clone Variant, and Smart Paste Intake (the strict
  TSV/CSV requirements parser
  `parseWpRequirementsDelimited`, fail-fast on schema
  mismatch).

### 1.2 Concepts in the deployed UI (checkpoint-048 face)

The discarded UI, still the deployed face, organized the
population under six destinations (Register, Place, Work,
Plan, Readiness, Data; `src/shell/destinations.ts` in that
tree). The sheet-relevant surfaces:

- **Register**: the population table. Direct controls: text
  search (matching id, canonical name, name as written, part
  number, NSN, system or kit, location id;
  `itemMatchesSearch`), a System select with counts, a
  verification-status select with counts, Reset, and Scan.
  Columns: ID, Name, Part/NSN, System/Location, Status,
  Qty (on hand / required). Standings tabs: Items, Plates,
  Media.
- **Place**: the location tree as a selection scope (board,
  walk, picture modes); selecting a location scopes the
  contents to its subtree, with per-location item count,
  on-hand total, and low-stock reading.
- **Work Packages** (Plan): the panel over the schema above;
  its display filter is a "Show all" checkbox (default shows
  failing and calibration-expiring rows only). Per run:
  Pull Sheet.xlsx, Field Count Sheet.xlsx, .ics, Freeze,
  Spawn to MMP.
- **Data (IO workspace)**: standings Import, Grid, Print,
  Export, Log, unifying Smart Paste and Diff, the printable
  count sheet, Excel-grid entry, exports, the baseline
  snapshot freeze with blind-vs-book count modes, and the
  append-only audit log with undo. Its XLSX acts export the
  standing count batch under an export profile
  (`EXPORT_PROFILES` in `src/core/domain/ioTypes.ts`:
  tool_crib_tab, canonical_hand_receipt,
  p485_discrepancy_delta), plus a records-only CSV scoped to
  a location subtree or the whole register.

### 1.3 Filtering today, by dimension

| Dimension | Register (programmatic) | Analytics model | Scope forms |
|---|---|---|---|
| Text search | yes (7 fields) | yes | |
| System / kit | primary selector | slicer | kit session scope |
| Location | exact id + unlocated sentinel | root bay (`locationBay`) | Place subtree; session scope |
| FSC group | yes (derived from NSN) | yes | |
| Shortfall class | yes | yes | |
| Condition status | yes + UNSET sentinel | yes | |
| Verification status | select in the discarded UI | baseline counts only | |
| Readiness / status | via shortfall fallback | baseline (awaiting order, damaged, missing status) | |
| Quantity | no | paired-qty baseline only | count expected qty |
| Calibration / dates | no | no | WP run window only |
| Membership | no | no | kit members; session lines |
| Pack | the mounted pack is the scope | no | |

Two divergences stand in the record: the analytics model's
location dimension is the root bay where the Register's is
the exact location, and its system dimension is a slicer
where the Register's is the primary selector. The rebuild's
filter model must unify these, not inherit both.

### 1.4 Export today

| Form | Entry point | Scope |
|---|---|---|
| XLSX inventory workbook (Summary, Inventory, Staging_Diff, Lists, _META) | `buildXlsxBytes` / `triggerXlsxDownload`, `src/core/domain/xlsx/xlsxWriter.ts` | caller-supplied rows (count batch via the IO workspace) |
| XLSX field count workbook (Field_Count, Lists, _META) | `buildFieldCountXlsxBytes` | count batch |
| WP pull sheet XLSX | `buildWpPullSheetXlsxOptions` into `buildXlsxBytes` | one run |
| Records CSV rows (itemId, nomenclature, partNumber, nsn, locationId, qtyOnHand, qtyRequired) | `listRecordsForExport(db, locationId)`, port `useRecordsExport` | location subtree or whole register |
| Records pack ZIP (`tracker.db` + `pack-manifest.json`) | `store.exportRecordsPack` | whole pack |
| Asset delta ZIP | `store.exportAssetDelta` | whole pack |
| Wave-A delta JSON | `exportWaveADeltasJson` | pack |
| MMP CSV/TSV, ICS; WP ICS | `serializeMmpDelimited`, `buildMmpIcs`, `buildWorkPackageIcs` | task / run sets |

The XLSX writer is zero-dependency OOXML over fflate
(schema `tracker-xlsx-v1.0`). Its Inventory tab carries
`XlsxInventoryRow` (assetId, parentSys, nsnPn, nomenclature,
category, zone, authQty, onHandQty, status, calDue) with
data validations and conditional rules pre-wired to row
2000; its Staging_Diff tab carries the review-row form
(diffId, assetId, field, before, after, confidence, reason,
action, operator). No named-sheet export, and no
selection-scoped export, stands in any form.

### 1.5 The original input sheets

No workbook stands in the repo; the workbook is a generated
export form only. The original inputs stand in three places:

**The register CSVs (the seeding form that survives in the
repo).** Motor-T's register: `items.csv` (80 rows, 26
columns: id, name as written, canonical name,
nomenclature_state, management_class, system_or_kit,
part_number, nsn, cage, brand_id, location, qty_required,
qty_on_hand, qty_shipped, reorder_point, other_qty_records,
source_ref, basis_class, verification_status, settled_by,
notes, plate_id, callout_no, hotspot, status, record_kind),
`locations.csv` (10 rows; parent expressed as a parent name
string, not an id), `brands.csv` (2), `shortfalls.csv`
(header only; its quantity column conflates on-hand and
shipped). Shipment is expressed only as the `qty_shipped`
column. EAF's original register stands as three Drive
baseline CSVs named with sizes and SHA-256 in
`packs/eaf/register.lock.json`, not in the repo and carrying
no Drive file ids; the EAF register's working form stands in
the research home at 1,727 items, 49 locations, 71 brands,
50 shortfalls, 4 kits with 451 members, in the same 23-column
items form plus status and record_kind.

**The source workbooks (research home,
`source-samples/`).** Six shipment workbooks
(ship-1016 through ship-1032), one file per shipment, the
shipment's identity carried by the filename; a single tab
(sometimes named for the shipment, sometimes Sheet1) with
four columns (Line, Part No, Name, Qty Shipped) and 81 to
102 lines each, 573 lines in all. No destination, date,
status, source location, on-hand quantity, or item id
stands in any of them; the same part number stands as
separate lines where it ships in two configurations
(ship-1018 lines 1 and 2). The F70 kit workbook: 13 tabs
named Sheet1 through Sheet13, each a container's contents
under two columns (Nomenclature, Qty), the grouping real
and the group names nowhere. The F-95 inventory: one tab,
a merged title row naming the system, the header on row 2
(Part #, Nomenclature, Qty, O/H), the O/H column blank.
MISC: three columns (PN/SN, NOMEN, QTY) conflating part
number and serial in one column, with quantities carrying
their units in the quantity cell (150FT, 255 FT). The
HAZMAT order tracker: two models in one workbook, an order
sheet (status as Y flags across Awaiting Order, Ordered,
On Its Way, Delivered; Qty Requested, Received, Diff) and
an inventory sheet (part number and NSN as separate
columns here, Current QTY, Reorder Point, a computed
REORDER?, Pending Status, Location, with rows standing
shifted where a value is missing).

**The Word inventory sheets (research home,
`source-samples/`).** The kit and container inventories as
documents: the General Maintenance Toolkit (16 tables, one
per drawer group, rows of slot letter, part number, name,
and a note carrying "Missing"), the Toolbox Inventory
(38 tables), the DCP sheet (kit slots A, B, C with counts
and a color note), shelf and supply counts (quantity,
name, and a note column carrying etchings, conditions, and
"??" quantities). Grouping is the table; identity is the
slot letter or the etched number; quantity and condition
share the note prose.

**What the originals made hard, named for section 2.7:**
identity by filename, tab order, slot letter, or prose;
duplicate lines for one part with no line identity beyond
position; quantity cells carrying units and blanks that do
not distinguish zero from uncounted; grouping expressed by
file, tab, and table boundaries with the group's name
absent or in a title row; status as flags, prose, and
color; one population standing in at least five files at
different grains (register 80 canonical rows, seed 528
instance rows, work-package catalog 235 rows, vehicle state
60, backfill keyed by uid) joined by prose narration
instead of keys; and free-text fields (other_qty_records,
notes over 500 characters) carrying quantities and ruling
history that belong in columns.

### 1.6 Population scale

| Pack | Items | Notes |
|---|---|---|
| eaf | 65 in the pack seed; 1,727 in the EAF register working form | 4 systems; kits only as work-package and gate tokens in the seed; the register form carries 4 kits, 451 members |
| motor-t | 528 seed rows (378 SL3/BII, 54 vehicle, 54 part, 36 consumable, 6 trailer) | 63 parent systems, 10 location zones, 9 work packages / 22 requirements, a separate 235-row work-package catalog |
| common | 84 tool rows | one kit (GMTK) claiming 722 instance rows in grouped-family data not present as seed rows |
| generic-structures | 0 | assets only |

A sheet export must therefore carry 1,727 rows as a routine
case, and the design prices no row bound below the
population's own size.

### 1.7 Route and component inventory (headless model)

Twelve view keys stand in `src/core/routing.ts`: register
(items by system; detail, condition, containment, history;
create acts), place (location tree, rollups, no-location
tray, spatial placements), sessions (count sessions by
location, kit, or item scope), triage (shortfall queue
decisions), custody (checkout and return loaners, turnover),
io (count grid, paste and workbook intake staging, export
profiles, print), mmp (maintenance task board), wp (work
packages), checklists (SE checklist executions), readiness
(analytics, vehicle readiness, programme exposure, audit
packet), settings (a shell panel act, not a destination),
locate (a deep-link resolver only). The six destinations
fold them: Register; Place; Work (sessions, custody,
triage); Plan (mmp, wp, checklists); Readiness; Data (io).
Retired hashes fold onto register (home, plates, media,
inspect, visual, identify), readiness (audit, as the Packet
standing), and io (print-studio).

### 1.8 What the rebuild spec stands today

| Item | State |
|---|---|
| Exports derived from the database; loose sheets are seeding only | Designed (backend track) |
| Export scope: the whole standing pack; no selection-scoped export | Designed (frontend track, the link law); a named-sheet export amends this (section 5) |
| Import/Export home: Settings, sections beside Packs (settings-c) | Designed; the export inventory and acts on the section are not named |
| `exportPack` (B13) | Contract level only: four forms named (records pack, asset delta, spreadsheet, staging diff), per-form specification not carried, no price in the master plan |
| `importPack` (B14) | Buildable (hash verified, refusal on mismatch, divergence recorded) |
| Staging diff vs row diff | Designed and distinct: `tracker-staging-diff-v1` reviews and applies nothing; `pack-row-diff-v1` is the population rebase currency; the row-diff leg is priced inside the client open path |
| Source configuration; pack model Form B | Designed, buildable, priced 57 to 90 h |
| Sheet tile; Table tile | Designed as separate displays of the one population (the spatial sheet; the full-width table); neither is a named-sheet surface |
| Filter button + overlay; window-scoped filter; one-hop chart propagation; per-display density | Designed; the overlay carries search, density, and the shown count; the facet set is not named |
| Saved views on the StateStore (B18) | Designed and priced (4 to 6 h); the generic StateStore stays contract level; the view-capture judgment stands open with the owner |
| Shipments | No portion, display, act, or tile named anywhere in the spec; a shipment stands only as a row-diff scaling case in the archived layout study |
| Work packages | Datasheet cards designed (Hold, Open work, Work packages in the expanded Panel strip); operational package acts unspecified beyond B18 |
| Create acts (R9); workbook intake as diff (G12); blank-sheet intake (G13) | Open or backlog, unpriced as a block |
| Operational surfaces (P18) scope | Open decision: displays only, or workflows as a second surface class |

## 2. The design

### 2.1 The sheet record: one kind, three extensions

A sheet is a named, saved slice over the one population,
standing as one record with a kind, never as three models
and never as a tag family.

**The record** (one row per sheet): `sheet_id` (stable,
never reused), `name` (the sheet's one name, standing in
one place), `kind` (inventory, shipment, work_package),
`pack_scope` (the pack it was authored against, with mounts
named; provenance, as a saved view carries its pack),
`state` (the kind's lifecycle state, section 2.4),
`definition` (the slice definition, below), `display_state`
(the serializable per-sheet display record: density, sort,
grouping, lens), `version` (a CAS counter under audit),
`base_hash` (the pack row-set hash the sheet last resolved
cleanly against).

**The slice definition** carries one of three membership
forms, and a sheet may move between them only by an explicit
act that restates it:

- **Derived**: a saved predicate over the population (the
  filter record of section 2.6, stored whole). Membership
  is whatever the predicate resolves to at open and at
  export. This is the inventory sheet's natural form: a
  count sheet for a location subtree, a system, a shortfall
  class.
- **Explicit**: a member list. Each member row carries
  `item_id` (pack-scoped), `qty_claimed` (the quantity this
  sheet claims of the item; null where the kind claims no
  quantity), `role` (the kind's line role, below), and
  `line_state`. This is the shipment's natural form.
- **Mixed**: a derived base with explicit adds and removes
  carried as member rows over it. The remove of a
  predicate-matched item and the add of an unmatched item
  are both member rows; the predicate never silently
  re-admits a removed item.

**The kind extensions** ride the same record:

- **Inventory** carries no extension beyond the definition.
  Its lines are the resolved members at their standing
  quantities. It is the count, hand-receipt, and review
  slice.
- **Shipment** carries `destination` (a place id or a free
  place name where no place stands), `ship_date` (nullable
  until set), and member rows in the allocation role: each
  row's `qty_claimed` is an allocation against the item
  (section 2.2). A shipment is an explicit sheet; a derived
  shipment is not a form (a predicate cannot promise to
  ship whatever it happens to match tomorrow).
- **Work package** carries requirement lines, not members:
  `req_uid`, `kind` (the standing requirement kinds),
  `ref_uid`, `qty_req`, `min_status`, `criticality`, and
  the scale rule, in the standing schema's own fields
  (`workPackageSchema.ts`), plus the run record (state,
  verdict, contention flags, the items snapshot with
  assigned ids) in the standing run form. The package's
  slice is its run snapshot: the requirements are the
  definition, the snapshot is the membership an export or a
  display reads. Authoring paths carry over entire (Save
  Selection writes requirement lines from a selection;
  Compose Builder; Clone Variant over the DAG; Smart Paste
  Intake through the strict parser).

**Alternatives, priced and disposed:**

- **Three separate models** (a sheet table, a shipment
  table, a package table): 24 to 36 h of backend against
  14 to 21 h for the shared record, and every cross-kind
  surface (the list, the overlap derivation, the export)
  built three times. Rejected: the overlap question the
  owner asked is a cross-kind question, and three models
  answer it with three joins forever.
- **Membership as a tag family** (items carry sheet names
  as tags): 6 to 10 h. Rejected on substance: a tag carries
  no quantity, no line state, no requirement, and no
  lifecycle; it cannot express an allocation, a short line,
  or a frozen run, which are the three things the kinds
  exist to say.
- **The shared record with kind extensions** (adopted):
  one list, one overlap derivation, one export engine; the
  kinds differ exactly where their semantics differ.

**Home.** Sheet records are operational state, not pack
data: they stand in the StateStore surface (B18) as its
second specified citizen beside the view record, one CAS
put under audit per act, with member and requirement rows
in the working store keyed by the pack's content hash and
carried across a version change by `migrateWork` semantics
(section 4). Pack-carried package definitions (the seed
files' packages) enter as templates: read-only until
cloned into an operational sheet, the clone being the
editable record. Hosted, the same records stand in
Postgres, which already holds no pack population. A sheet
is never published into a pack and never exported as pack
data; its export is the derived workbook of section 2.7.

**Backend price for the model**: the sheet record,
membership store, slice resolution, and the overlap
derivation (section 2.3), 8 to 12 h; the allocation ledger
and lifecycle acts (sections 2.2, 2.4), 6 to 9 h.

### 2.2 Quantity semantics: reference, claim, allocation, fulfilment

Membership never moves a quantity by itself. Four strengths
of claim stand, and each kind uses the weakest that says
what it means:

| Claim | Meaning | Available effect |
|---|---|---|
| Reference | the item stands in the slice | none |
| Soft claim | a planned sheet names a quantity it expects to draw | none; contention is computed and shown |
| Hard allocation | a frozen or assembling sheet holds a quantity | reduces available |
| Fulfilment | the quantity left the population (shipped, issued, consumed) | reduces on hand, by a population act, never by the sheet |

Derived quantities, computed at read, never stored:
`committed(item)` is the sum of hard allocations over
active sheets; `available(item) = qty_on_hand - committed`;
`contended(item)` stands where soft claims plus hard
allocations exceed on hand.

- **Inventory sheets reference.** A count sheet over an
  item changes nothing about the item; its export reads
  standing quantities.
- **Shipments claim, then allocate, then fulfil.** In
  Planned state its lines are soft claims. Entering
  Assembling hardens them to allocations. The Ship act is
  the fulfilment: it validates every line against on hand,
  decrements on hand by the shipped quantity through the
  standing quantity act (the count/adjustment lineage, not
  a sheet-private write), and closes each line fulfilled
  with its shipped quantity standing on the line. A line
  shipped short ships at its validated quantity and carries
  the shortfall as a named line state; it never silently
  ships the claimed figure.
- **Work packages demand, then reserve, then release.**
  A planning run is demand only: it evaluates requirements
  against the catalog and reports contention, drawing
  nothing. Freezing a run reserves its assigned serialized
  units and quantities (a hard allocation in the same
  ledger, sourced to the run). Completing a run releases
  every reservation; a quantity leaves on hand only where
  a line's disposition is recorded as issued or consumed,
  through the same population act as a shipment's
  fulfilment. Spawning MMP tasks moves no quantity.
- **Serialized items** (qty_on_hand of 1, instance-class)
  allocate by item id: a hard allocation names the unit,
  and the same unit cannot stand hard-allocated to two
  active sheets. Bulk items allocate by quantity against
  the item's on-hand figure.

### 2.3 Overlaps

Overlap is a derivation over the member, requirement, and
allocation rows, served ready (the backend does the work;
no display re-derives it):

- **On the item**: its memberships stand as one row per
  sheet (sheet name, kind, claim strength, claimed
  quantity, line state), served with the item's slice and
  standing in the item's datasheet (the Panel strip's
  expanded form gains a Memberships block beside Hold,
  Open work, and Work packages) and as a count-and-kinds
  cell in tabular displays.
- **On the sheet**: its overlap summary stands in its
  header (lines whose items stand in another active sheet,
  by kind, with the contended lines named), and each line
  carries its other memberships as badges naming the sheet
  and kind, never as a joined string.
- **Across sheets**: the list surface carries, per sheet,
  its overlap count; a membership filter (section 2.6)
  answers the cross questions directly (in this shipment
  and still unallocated elsewhere; in no work package;
  in two or more active sheets).

An item in an inventory sheet, a shipment, and a work
package at once is the ordinary case under this model, not
an exception: the inventory sheet references it, the
shipment allocates against it, the package's run may
reserve it, and the three claims compose under the one
available figure. An item in two shipments composes the
same way: soft claims may oversubscribe and stand flagged
as contention; hard allocations may not exceed on hand,
and the hardening act that would exceed it fails with the
item and the standing allocations named.

### 2.4 Lifecycle

| Kind | States | Terminal act and its effect |
|---|---|---|
| Inventory | Open, Closed | Close is a state only; the sheet remains readable and exportable; reopening is an act |
| Shipment | Planned, Assembling, Shipped, Cancelled | Ship fulfils (2.2); Cancel releases every allocation and soft claim; a shipped sheet is immutable, its lines standing as the record of what left |
| Work package | the standing run states: Planned, Spawned, Frozen, Closed | Freeze reserves; Close releases reservations and records line dispositions; the definition outlives its runs, and a new run is a new snapshot over the same definition |

State transitions are acts on the sheet record under CAS;
a transition that fails validation (the ship act over a
short line, a freeze over a contended serialized unit)
fails whole, naming the lines, and changes nothing.

### 2.5 Display: three forms, priced; the pick is Act 3's

The composition model admits three placements for the
sheet surface. Each is priced here on the same content
(the list, one open shipment with its overlaps, the full
filter surface, the export act); Act 3 renders all three
and the owner picks.

- **(a) The tile family.** Two tiles join the roster: a
  Sheets tile (the list: every sheet, kinds standing
  together, kind and state as badges, lines and overlap
  counts as data; declared minimum 340 by 250, its small
  response the fold) and a Sheet display tile (one open
  sheet: header with state and overlap summary, its lines
  in the Table tile's tabular form or the Sheet tile's
  spatial form where the sheet is location-grouped, the
  filter button on its title line, the export act in its
  acts cluster). Both tiles carry the standing tile
  contract entire: slice pull by sheet id, selection out
  and in (selecting a line selects the item globally),
  display state keyed by instance, saved in views like
  any tile. Create and lifecycle acts stand in the Sheets
  tile's acts and the display tile's header. Price: list
  tile 4 to 6 h, display tile 6 to 9 h, export act wiring
  1 to 2 h; 11 to 17 h.
- **(b) The page.** A Sheets page on the Settings
  precedent: outside the tile system, not placeable, not
  saved in a view, carrying its own list and detail, its
  own filter pane, and the lifecycle acts. Price: 13 to
  19 h, and the standing losses priced with it: the sheet
  cannot stand beside the population it slices (the
  side-by-side reading the overlap question needs), saved
  views cannot carry it, and its table and filter forms
  are second implementations of the Table tile's and the
  overlay's, maintained twice.
- **(c) The hybrid.** The page holds the sheet list and
  the lifecycle acts (create, clone, close, cancel, ship,
  complete, delete); the display tile carries the live
  sheet in windows. Price: 12 to 18 h. Its cost beyond
  (a) is the page itself; its gain over (a) is a single
  home for lifecycle acts that are workflows, which is
  the open P18 question (displays only, or workflows as a
  second surface class) wearing a sheet form.

**Recommendation: (a), argued from the standing locks.**
The composition ruling made every content surface a tile
and named one exception, the Settings lifecycle surface,
for pack and source lifecycle acts. A sheet's lifecycle
acts are acts on operational records of the same class as
a count session's or a run's, which the old UI carried in
its working surfaces, not in Settings; the carve-out's
own text names its contents (configure source, open,
switch, unload, publish, import, export of packs), and
sheet acts are none of them. Under (a) a shipment stands
beside the Table and the Sheet displays of the same
population, a chart selection cross-filters it under the
one-hop law, and a saved view carries the arrangement,
which is the owner's stated model (linked panels, each
implementing a portion). The recommendation stands as
this study's; the form is the owner's to pick from the
Act 3 slate, and (c) is the priced fallback if he rules
sheet lifecycle acts into the workflow class under P18.

**Movement.** The population and a sheet are one act
apart in both directions: from any tabular display, the
standing selection's act "Open in sheet" names the sheets
the selection's items stand in and opens the picked one;
from a sheet line, selecting the item frames it in the
population's displays under the standing selection law.
A sheet display's scope chip names its sheet; clearing it
is the act back to the whole population, and the window's
other tiles keep their own scopes (the sheet scope is the
display tile's slice, not a window filter, unless the user
publishes it as one through the filter act).

### 2.6 Filtering: the full facet set

The facet set the panels carry, priced against the three
standing forms of section 1.3 unified into one record.
The filter record is a set of facet values; an empty
record is the whole population.

| Facet | Values | Scope |
|---|---|---|
| Text | the standing search fields (id, names, part number, NSN, system or kit, location id) plus CAGE and manufacturer | shared |
| Location | subtree pick, exact location, unlocated | shared |
| System / kit | system values; kit membership (in kit, in no kit, named kit) | shared |
| Category / kind | item kind and category values the pack serves | shared |
| FSC group | derived from NSN, as today | shared |
| Condition | condition code values + UNSET | shared |
| Status / readiness | the served state labels (FMC, NMCM, NMCS, HOLD, and the pack's own vocabulary) | shared |
| Verification | verification status values | shared |
| Shortfall | shortfall class; shortfall present; none | shared |
| Quantity | on hand zero, on hand positive, below required, below reorder point, short quantity present | shared |
| Dates | calibration due (overdue, due within a window), need date, last verified age | shared |
| Membership | in / not in a named sheet; in any / none of a kind; in two or more active sheets; claim strength (allocated, soft-claimed, unclaimed) | shared; the sheet model's own facet family |
| Depiction | depiction standing, depiction absent | per-display (Sheet, viewer) |
| Density, lens, sort, grouping | the display's own | per-display, never in the filter record |

**Scopes.** Shared facets stand in the window-scoped
filter record under the standing link law (filter is
window-scoped, selection global, highlight global, chart
propagation one hop). Per-display facets stand in the
tile's display state. The sheet's own saved predicate is
a filter record stored on the sheet (section 2.1); it is
not the window filter, and neither overwrites the other:
opening a derived sheet shows its predicate as the
display's standing scope, and the window filter refines
within it, the intersection served as the slice with both
records named in the header.

**The surface.** The standing overlay (search, density,
shown count) grows the facet groups as collapsible
sections in the same overlay card, at the same title-line
button; no facet earns its own row, and the button's
count badge counts standing facets. The membership facet
stands in the overlay like any other, its sheet pick
rendered from the sheet list, never a second list. Price:
overlay growth and the slice support behind it (every
facet an indexed or derived slice, none a whole-population
pull), 5 to 8 h, inside which the location dimension
unifies on the Register's exact-and-subtree form and the
analytics model's root-bay form retires.

**Saved filters.** A filter record is saveable in exactly
two homes: as a derived sheet's definition (the durable,
named form), or not at all. No third preset store stands;
the analytics bookmarks of the old model (All Readiness,
FSMAO Audit, and the rest) re-enter, if they return, as
derived inventory sheets, where they are named, listed,
and exportable like any sheet.

### 2.7 Excel export of one named sheet

One act, one workbook, derived at the act from the
database and the sheet record: `exportSheet(sheet_id,
form)` stands as the spreadsheet form of `exportPack`
(B13) specified at buildable precision by this section.
The whole-pack export stands as it is; the named-sheet
export is its sibling, not its replacement, and its
standing requires the spec amendment recorded in
section 5.

**Workbook shape** (the standing writer's form, extended;
schema `tracker-sheet-export-v1`):

| Tab | Contents |
|---|---|
| Summary | the sheet's identity block: name, kind, state, pack id and row-set hash, base hash, export timestamp, line count, quantity totals (required, on hand, claimed, committed elsewhere, available), overlap totals by kind, contention count. Formulas live over the Items tab's actual extent, never a fixed bound |
| Items | one row per line, in the column order below, grouped by pack then location path then system, group boundaries as rows in the table's own form |
| Memberships | one row per item-and-sheet membership standing on any exported item: item id, sheet id, sheet name, kind, claim strength, claimed quantity, line state. Overlap is data here, not prose on the Items tab |
| Requirements | work-package exports only: one row per requirement line (req_uid, kind, ref_uid, qty_req, min_status, criticality, resolved status, assigned item ids one per row in Assignments) |
| Assignments | work-package exports only: one row per assigned item per requirement |
| Lists | the validation lists the workbook's own values draw from, generated from the exported data entire (statuses, kinds, locations, systems), no truncation |
| _META | veryHidden, protected: schema id, sheet id, sheet version, pack id, row-set hash, export id, the column schema, and the round-trip key statement (below) |

**Items column set, in order:** SHEET_ID, SHEET_NAME,
SHEET_KIND, PACK_ID, ITEM_ID, NAME, PART_NUMBER, NSN,
CAGE, SYSTEM_OR_KIT, LOCATION_PATH, PLATE, CALLOUT,
CONDITION, STATUS, VERIFICATION, QTY_REQUIRED,
QTY_ON_HAND, QTY_IN_SHEET, QTY_COMMITTED_OTHER,
QTY_AVAILABLE, LINE_STATE, OTHER_SHEETS_COUNT. Quantity
semantics ride the headers: QTY_IN_SHEET is the line's
claimed quantity under the kind's claim strength (for an
inventory sheet, the standing on-hand figure restated as
the line's quantity; for a shipment, the allocation; for
a package assignment, the reserved or drawn quantity);
QTY_COMMITTED_OTHER is the item's hard allocations to
other active sheets; QTY_AVAILABLE is the derived figure
of section 2.2. An item exported in a shipment workbook
still shows its inventory home: LOCATION_PATH is the
item's standing place, SYSTEM_OR_KIT its standing system,
and its inventory-sheet memberships stand in Memberships.
Identifiers are written as text under the standing
formula guard; no identifier is ever a number, a date,
or a formula.

**Scale.** Every formula, validation, and conditional
rule is generated over the export's actual row extent.
The row-2000, row-20, 18-zone, and 8-category bounds of
the standing writer do not carry into this form, and
curing them in the standing forms is part of this leg's
price where the code is shared.

**The round trip.** The workbook is a seeding artifact
under the standing rule (loose sheets are compiler
inputs only), with the _META block as its key: an import
reads schema id, sheet id, and pack row-set hash before
any row. Three landings stand:

- **Same sheet, same base**: the workbook re-imported
  against the pack version it was exported from lands as
  the same slice: the sheet record is restated from the
  Items, Memberships, and (for packages) Requirements
  tabs, item identity by pack-scoped ITEM_ID, and the
  import verifies to the export's own counts and totals
  or fails whole.
- **Another database, or an edited workbook**: the
  import produces a `tracker-staging-diff-v1` over the
  sheet (per-key before and after over definition,
  members, and requirement lines) and applies nothing.
  The review stands in the Import surface; the apply act,
  on the operator's confirmation, is a CAS put of the
  restated sheet record under audit, never a
  `pack-row-diff-v1` (that form is population rebase
  currency, and a sheet is not population). Item identity
  resolves by ITEM_ID within the named pack; a row whose
  id does not resolve, or resolves only by part number or
  NSN, stands in the diff as an unmatched row with its
  candidate matches named, and no apply carries it
  silently.
- **Seeding an empty database**: a workbook whose _META
  names a pack the target does not hold is a seeding
  input to the compiler path like any loose sheet; the
  sheet it carries stands as a template (section 2.1)
  until the pack stands.

**Easier than the originals, point by point** (against
section 1.5's record): identity stands in columns
(SHEET_ID, ITEM_ID, pack-scoped) instead of filenames,
tab order, slot letters, and prose; one part's two
configurations are two lines with distinct ITEM_IDs and
a DUP check that is a query result, not a formula over a
fixed range; quantities are numbers in named columns,
units carried by the header, and blank is impossible on
an exported line (an uncounted line exports its
LINE_STATE, not an empty cell); grouping is a column
(LOCATION_PATH, SYSTEM_OR_KIT) and a sheet record, not a
file or tab boundary, and the group's name is the sheet's
name standing in every row; status is a served value from
a Lists-backed vocabulary, not flags, color, or prose;
the overlap the originals could not express at all stands
as the Memberships tab and the OTHER_SHEETS_COUNT
column; and the workbook carries its own provenance
(pack hash, sheet version, export id) in _META, where
the originals carried none.

**Price**: the export form in the writer (the Items,
Memberships, and kind tabs over the standing Summary,
Lists, and _META forms, bounds removed), 5 to 7 h; the
re-import staging (the sheet staging diff and its review
surface beside the standing import acts), 4 to 6 h.

### 2.8 Prices, collected

| Leg | Price (h) |
|---|---|
| Sheet record, membership store, slice and overlap derivations | 8 to 12 |
| Allocation ledger and lifecycle acts | 6 to 9 |
| Filter facet set (overlay growth, slice support) | 5 to 8 |
| Named-sheet XLSX export form | 5 to 7 |
| Re-import staging for sheets | 4 to 6 |
| Display (a) the tile family | 11 to 17 |
| Display (b) the page (alternative) | 13 to 19 |
| Display (c) the hybrid (alternative) | 12 to 18 |

The recommended path, (a) with every backend leg, prices
at 39 to 59 h. The legs are separable: the model and the
facet set land without the export legs; the export legs
land against the model alone.

## 3. The carry-over set

Functions are conserved; routes are not. The old app's
route structure (twelve view keys, six destinations,
hash landings) is dropped entire as a structure. Its
substance disposes as follows.

**Carried unchanged in substance:**

- The work-package schema, DAG validation and variant
  resolution, run evaluation, contention detection,
  freeze, spawn-to-MMP, and the pull-sheet and field-count
  builders (the sheet model's package extension is this
  model, not a successor).
- The XLSX writer entire (zero-dependency OOXML, the
  Summary, Inventory, Staging_Diff, Lists, and _META
  forms, the formula guard), extended by section 2.7.
- The records export row shape and its location-subtree
  scoping (`listRecordsForExport`), as the whole-pack
  export's standing form.
- The count-session scope model (location subtree, kit,
  single item) and its line and act tables, as the
  inventory sheet's count companion.
- Smart Paste intake: the canonical TSV contract, the
  matcher, the ambiguity and blank-vs-zero flags, the
  rejected-rows file.
- The kit model (`kits`, `kit_members`) as a population
  structure in its own right; a kit is not a sheet and
  does not become one.
- The pack-out manifest's completeness check, as the
  shipment's Assembling-state line check (packed, short,
  missing over claimed lines).

**Restated in the panel system:**

- The Register becomes the Table and Population tiles;
  its drill-through options become the shared filter
  record's facets (section 2.6), and its standings tabs
  (Items, Plates, Media) become tiles, not tabs of a
  route.
- Place becomes the Sheet tile and the places tree tile;
  its subtree scope becomes the location facet and the
  sheet lens forms.
- The Work Packages panel becomes the Sheets list tile
  and the sheet display tile over the carried schema;
  its Show-all display filter becomes the display's own
  filter state; its datasheet presence stays in the
  Panel strip's cards.
- The IO workspace's standings split by their substance:
  Import and Export acts of pack scope stand in Settings
  (Import/Export section, as ruled); named-sheet export
  stands on the sheet surface (section 2.7); count grid,
  print, and log stand as their own tiles or operational
  surfaces under the P18 ruling, not as standings of a
  Data destination.
- Readiness and its analytics facets become the chart
  tiles and the dashboard composition; the slicer model's
  dimensions enter the filter record, its bookmarks
  re-enter as derived sheets or not at all.
- Work (sessions, custody, triage) and checklists stand
  as operational surfaces under the same P18 ruling; the
  sheet model neither absorbs nor blocks them.

**Dropped as route-structure artifacts:**

- The destination model and its standings strip; hash
  routing and the retired-hash fold table; the locate
  resolver as a route (deep links stand open as R17, a
  contract decision, not a route).
- The IO workspace as a destination unifying unrelated
  standings behind one panel.
- Per-route chrome: each route's own head, tabs, and
  toolbar rows, replaced by the tile contract's forms.
- The analytics slicer model as a separate filter system
  (its dimensions carry; the model does not).
- The Register's system selector as a primary partition
  standing outside the filter record (it becomes the
  system facet).

## 4. Edge cases, disposed

| Case | Disposition |
|---|---|
| Empty sheet (no members, predicate matches nothing) | A standing state, not an error: the display carries the empty form (count zero, no invented content); the export is a valid workbook whose Items tab carries its headers and no rows, its Summary totals at zero |
| A sheet whose items were all removed | The sheet stands in the removed-lines state: member rows carry the removal tombstone, current counts read zero, the sheet is not deleted and does not vanish from the list; its export carries the standing population (no rows) with the removed count on Summary. Reinstatement of an item does not resurrect its line; re-adding is an act |
| One item in two shipments, insufficient quantity | Soft claims in Planned stand together, flagged contention with both sheets named. The first sheet to harden allocates; the second's hardening act fails on the contended lines, naming the standing allocation, and hardens its uncontended lines only if the operator confirms the partial act, otherwise fails whole at the operator's choice standing in the act's form. The Ship act revalidates regardless of allocation order |
| Export of a shipment mid-assembly | The export is a snapshot at a named sheet version and pack hash, taken in one read; lines added after the snapshot do not enter it, and the Summary states the state (Assembling) and the snapshot's version. An export never blocks or is blocked by an edit; a concurrent act either lands before the snapshot (and stands in it) or after (and does not), by the CAS version the snapshot names |
| Concurrent edit of membership against an export in flight | Same rule: the export reads one CAS version of the sheet record and one pack hash; there is no torn read, because both stores serve a named version or the export fails closed and names the version change |
| A sheet referencing a pack not mounted | The sheet stands in the list in its unmounted form (name, kind, state, and the pack it names; no lines, no counts beyond its stored line count at last resolution). Opening it offers the mount act through the standing pack surface; it never falls back to another pack's rows, under the fail-closed identity invariant. A sheet whose pack is mounted but whose version moved past its base hash resolves by item identity under `migrateWork` semantics: lines whose items stand carry over, lines whose items do not stand are held and named, and the sheet's base hash restates on the operator's disposition |
| Very large sheets | A sheet over the whole EAF register (1,727 lines) is a routine case: slice pulls are paged and indexed, the list surface never hydrates a sheet's lines to count them (counts are served derivations), and the export generates its formulas and validations over the actual extent with no row bound. The XLSX form itself carries no practical bound at this scale; the writer's byte size at 1,727 rows stands measured at build, not assumed |
| A derived sheet whose predicate matches an item twice (through a join) | Membership is a set over item ids; a line stands once, its quantities read from the item, never summed across the match paths |
| Two sheets with the same name | Names are display, ids are identity; the list disambiguates by kind and state standing in the row, and a save act that would duplicate a name within a kind names the standing sheet and offers save-over by CAS, as the Views control does |
| A shipment spanning packs and zones | Member rows are pack-scoped; the sheet's pack_scope names the authored pack and its mounts, and a line may name an item of a mounted pack, its PACK_ID standing on the line and in the export. Quantities never aggregate across packs: availability is computed per pack, and the Summary totals stand per pack, not summed over unlike populations. Zones are locations within a pack and carry no special case |
| A work package drawing across sheets | A requirement's source scope may name the whole population, a location subtree, or one or more sheets (a membership facet on the requirement's resolution); standing in a source sheet is an eligibility condition, not a transfer, and the run's snapshot records the assignment. A package never edits its source sheets |
| A shipment ships partially (some lines unavailable at the ship act) | The act ships the validated lines at their validated quantities, carries the rest as short lines in their named state, and the sheet closes as Shipped with its shortfall standing on the record; a second shipment for the balance is a new sheet, cloned from the short lines by the clone act |
| A package completes with reservations undrawn | Close releases them (section 2.4); no quantity moves, and the release stands in the run's record |
| An item's quantity edited while it stands allocated | The population act revalidates against standing allocations: a reduction below the committed figure is refused with the allocations named, or stands as an explicit override act under audit, at the standing quantity act's own law; the sheet model adds no second path |
| Export of a closed or shipped sheet | Stands: exports are derivations over the record as it stands, and a terminal sheet's export is its record form (the shipped sheet's workbook is the shipping document) |
| A sheet exported, edited outside, and re-imported against a moved pack version | The staging diff is computed against the sheet as it stands, with the pack-version move named in the review; rows for items that no longer stand are unmatched rows (section 2.7), never silent deletions |

## 5. Open items, the owner's to pick

1. **The sheet display form** (the next mockup portion
   under the one-at-a-time cadence): the Act 3 slate
   stands in `COMPETITIONS.md` section 22 with three
   candidates rendered at desktop and tablet, graded,
   and measured. The pick is the owner's; this study's
   recommendation is (a), the tile family, on the
   grounds in section 2.5.
2. **The named-sheet export against the standing export
   scope**: the frontend track states export scope as
   the whole standing pack with no selection-scoped
   export standing. Section 2.7 designs the named-sheet
   export as a sheet-scoped sibling of the whole-pack
   export, not a selection export; adopting it amends
   that sentence to name the sheet as the second scope.
   The amendment is the owner's to rule with the pick
   in item 1, since the export act stands on the sheet
   surface either way.
3. **The P18 scope question, as it touches sheets**:
   displays only, or workflows as a second surface
   class. The sheet lifecycle acts are designed as tile
   acts under (a); ruling them into the workflow class
   moves the display form to (c), priced in section
   2.5. The question stands open in the master plan in
   its general form; the sheet instance of it closes
   with the item 1 pick.
4. **The generic StateStore's specification**: the sheet
   record stands as its second specified citizen
   (section 2.1). Specifying B18 beyond its citizens is
   not this study's act; the sheet legs price against
   the CAS-put-under-audit, read-by-get form as it
   stands for the view record.

## Appendix: evidence index

Production code at origin/main `e49e7434`, read through
the ops route: `src/core/db.ts` (RECORDS_SCHEMA),
`src/core/routing.ts` (view keys, retired landings),
`src/core/queries/exports.ts` (`listRecordsForExport`,
`deriveDowntimePacket`), `src/core/queries/items.ts`
(containment, condition), `src/core/queries/schema.ts`
(guarded columns), `src/core/domain/plan/workPackageSchema.ts`
and `workPackageRollup.ts` (schema, DAG, runs, contention,
pull sheet, ICS), `src/core/domain/xlsx/xlsxWriter.ts` and
`xlsxTemplates.ts` (workbook forms, row-2000 bounds),
`src/core/domain/ioTypes.ts` (export profiles, canonical
TSV contract), `src/core/domain/themeTypes.ts`
(`BiSlicers`, preset bookmarks), `src/core/ports/find/useRegister.ts`
(`RegisterOptions`, drill-through),
`src/core/ports/find/useAnalytics.ts` (facet supply),
`src/core/ports/find/useRecordsExport.ts`,
`src/core/domain/resilience/packOutManifest.ts`,
`src/core/sessions.ts` (count-session scopes),
`src/core/packio.ts` and `src/core/store.ts` (pack read
and export). The discarded UI's control record:
`src/views/find/Register.tsx`, `src/views/find/Place.tsx`,
`src/views/handoff/io/IoWorkspacePanel.tsx`,
`src/views/plan/WorkPackagesPanel.tsx`,
`src/shell/destinations.ts`, and `src/shell/App.tsx` in
the pre-discard tree standing as checkpoint-048. Pack
seed sources: `packs/motor-t/register/*.csv`,
`packs/motor-t/inventory_seed.json`,
`packs/motor-t/work_packages.json`,
`packs/motor-t/scripts/seed_compose.mjs` and
`seed_backfill.json`, `packs/eaf/fixture_seed.json`,
`packs/eaf/work_packages.json`,
`packs/eaf/register.lock.json`,
`packs/common/inventory_seed.json`, `scripts/seed.mjs`.
Original inputs in the research home
(`~/workspace/eaf-inventory-research/`):
`source-samples/` (the six ship workbooks, F70.xlsx,
F-95_inventory.xlsx, MISC.xlsx,
HAZMAT_ORDER_TRACKER.xlsx, and the Word inventory
sheets) and `register/` (the EAF register working form).
Spec standing: this folder's SPEC.md, spec/frontend.md,
spec/backend.md, MASTER-PLAN.md, COMPETITIONS.md, and
archive/COVERAGE.md and archive/PACK-LAYOUT-STUDY.md at
`d7e2be8c`.