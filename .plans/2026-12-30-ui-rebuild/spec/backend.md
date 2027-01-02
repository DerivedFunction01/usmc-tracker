# Backend Track

This track carries the backend spec entire. The index (`SPEC.md`)
maps it; the build sequence stands in `MASTER-PLAN.md`. The
operative contract text is `archive/PACK-LAYOUT-STUDY.md` section
2; this track states the adopted form normatively and points at
the study for the contract's full specification. The adoption
spec (`archive/PACK-MODEL-ADOPTION.md`) is the master plan's
first unit block in executable form.

## The pack model (Form B)

Form B, the interim engine, the per-publication documents
split carried. Price 57 to 90 h; the legs stand in the
master plan, Block 1.

One pack is one logical SQLite record in named physical volumes
at a client-configured source, under schema `pack-sqlite-v1`:

- The core rows file: the population and register tables, the
  served slices as compiled tables, the assets register and
  `media_mappings`, geometry specs and parameters as JSON text
  columns on their owning rows, scene contracts, the archetype
  catalogue, spatial assignments, derivations, and the identity
  and provenance tables (`pack_file` with its role column, the
  assets-version binding, and the row-set hash; `pack_lineage`;
  `pack_mounts` as references only; `provenance_sources`;
  `source_manuals`).
- One documents volume per publication (the split carried from
  the start).
- The decomposition volume.

Each volume is content-hash named and bound in the identity rows.
The published record is immutable and opened read-only; a new
version is a new volume set. Payload bytes never stand inside a
pack file: sprites and raster depictions, media originals, mesh
bytes, document PDFs, plate SVG bytes, and material files stand
as content-addressed asset objects beside the files, and the
assets rows are their only index.

Sources: the configured source is provider-neutral in form (a
bucket or CDN endpoint, a pack path pattern, an optional bearer
token). Standing instances: Hugging Face (the default) and the
Vercel Blob store. The default pack is Motor T.

Open path: the client reads the pack file by HTTP ranges from the
configured source. Measured at motor scale: a cold open plus a
slice moves on the order of 0.2 MB (schema touch 57,344 bytes; an
item page 147,456; plate callouts 192,512; the one named scan
exception, an unindexed part or NSN substring search, 663,552).
No function opens a whole pack file; that form fails at motor
scale against the platform limits (250 MB bundle cap, 500 MB
per-instance scratch discarded with the instance, 4.5 MB
non-streamed response cap). A narrowed range-reading function
stands only where a source must stay token-gated from the client.
Publish-time derivation is the hosted bridge. Range semantics
stand measured on both instances (exact 206 responses on miss and
hit); on Hugging Face the client re-resolves a signed URL through
the hub endpoint on expiry, and the read token goes to the hub
endpoint only, never to the CDN.

Publish: compile a new immutable version, upload the volumes and
the new asset objects, run the named completion check over every
volume and asset object the version names, then move the pointer.
Second readers see whole versions only. Skew is bound by the
identity row's assets version plus per-fetch hash verification.
Per instance: on Hugging Face, the version-defining commit on the
sentinel's expected parent is the single atomic act; on the Blob
store, publishers serialize through a publish lease (conditional
create, 15 minute expiry, refreshed during uploads), and a
deployment without the lease discipline stands restricted to one
named publisher. Publish is idempotent over its working state,
keyed by the row-set hash. Exports are always derived from the
database, never stored; no individual sheet stands at the source.
The loose sheets are initial seeding only, as compiler inputs.

Seeding: the seed artifact is the compiled database; the zip is
its transport (motor-t's set measures 4,839,751 bytes).
Upload-driven seeding for asset sets and delta overlays runs
through the catalog package, under The catalog package below.
Backups are seeding and recovery only, never the mechanism
tracking quantity changes. A database backup never tracks
frequent on-hand changes.

Working and operational state never stand in the published
record. Operator work stands in the local working store, keyed by
the canonical record's content hash, under the contract's working
acts (`beginWork`, `applyRows`, `saveWork`, `discardWork`) and
`migrateWork`, whose disposition (rebase, hold, discard) is an
explicit result. Operational state stands in the StateStore
surface (CAS put under audit, read by get), generically; hosted
operational state stands in Postgres, which holds no pack
population. Two diff forms stand distinct: `tracker-staging-diff-v1`
is a flat-snapshot review artifact that applies nothing;
`pack-row-diff-v1` is the population rebase currency (per-row
apply, schema version checked first, deletions as tombstone
entries, conflicts named).

Engines: the interim engine (sql.js whole-file) stands under the
25 MB per-volume ceiling. The paged engine (SQLite WASM over
OPFS) is the triggered leg at 16 to 24 h, outside the adoption
total; its triggers are a standing volume crossing the ceiling
and a surface's slice latency convicting the whole-file form, and
its sensor is the compiler leg's ceiling report. With the
documents split carried, the trigger's standing exposure is the
core file's own growth at about 2.7 times headroom. A volume over
the ceiling before the triggered leg lands reads as the explicit
over-ceiling state.

Displacement conditions: Form A (Postgres rows with CDN assets)
displaces Form B only if concurrent multi-writer row editing
becomes the standing need, or a client class appears that cannot
run the range engine. Form C (fully self-contained) displaces
both where no network source is permitted. Form A prices the
documents class better at scale; the per-publication split is
Form B's carried answer to that exposure, at 2 to 4 h inside
the adoption legs.

## The catalog package

The published version's catalog form (entries, heads, lineage)
runs through the dag-catalog package. The contract is the
package's specification, `docs/DAG-CATALOG-SPEC.md` in the
dag-catalog repo; the package is the implementation of it the
build consumes. Pins: npm `dag-catalog@0.2.0` where a Node
runtime stands (dependency-free ESM, Node 18 or later, no
build step); the git tag `v0.2.0` is the equivalent pin; the
Python package at the same tag serves the compiler lane.

The catalog form of a published version:

- An entry is `checkpoint` (no parents) or `delta` (exactly
  one parent). The entry id is `manifest_sha256`, the SHA-256
  of the canonical-JSON preimage over exactly five fields:
  kind, parents, relations, logical fingerprint, schema
  versions. The pack's row-set hash stands as the population
  relation's logical fingerprint content. Republication of
  identical content yields the same entry id and is a no-op.
- Layout at the source: parts at consumer-declared paths;
  entries at `entries/<entry_id>.json`; one head per name at
  `heads/<name>.json`, default head `main`. The head is the
  pointer of The pack model above: moving the pointer is
  moving the head, under the fail-closed resolution below.
- A part descriptor carries `path`, `sha256`, `byte_size`,
  and the consumer-supplied `row_count`, `key_min`, `key_max`.
  The core stores and returns the three optional fields; it
  never computes them. The compiler emits descriptors from
  the assets rows, which carry the facts.

The surface, as the build calls it:

- A provider is an object with a `name` and four verbs by
  relative path: `fetch(path)` returning the object's bytes
  (a `FetchError` on absence), `put(path, bytes)`,
  `list(prefix)` returning paths, `exists(path)` returning a
  boolean. `LocalDirectoryProvider(root)` ships in the
  package. A remote source in a Node runtime is reached
  through a provider object implementing the four verbs
  against that source; the protocol is the whole surface.
- `new FileCatalog(provider)` carries the operations.
  Publish: `publishNew({kind, parts_by_relation, head,
  created_at, metadata, schema_versions})` returns the entry
  id, where `parts_by_relation` maps each relation name to
  its `[path, bytes]` pairs; `publish(entry, payloads,
  {head, expected_parent_id})` records an entry and advances
  the head by expected-parent compare-and-swap, raising
  `StaleParentError` on a mismatch; `recordEntry(entry,
  payloads)` writes parts and the entry without moving a
  head; `buildManifest({kind, parent, parts_by_relation,
  schema_versions, logical_fingerprint})` returns the
  manifest and its payloads.
- Read: `readHead(head)` returns the entry id the head names
  or null; `getEntry(entryId)` returns the entry, raising
  `EntryNotVisibleError` where the entry cannot be fetched
  and `PartIntegrityError` where it hashes to another id;
  `resolveLineage(head)` returns the lineage's manifests,
  checkpoint first and tip last, failing closed on a head
  naming an unfetchable entry, with no fallback to a parent;
  `lineageParts(head)` returns the lineage's part sets in
  lineage order; `fetchPart(descriptor)` returns the part's
  bytes hash-verified against its descriptor, raising
  `PartIntegrityError` on a mismatch. Which part wins where
  two parts of one relation shadow each other is the
  consumer's relation layer, not the core's.
- Publish order is a provider obligation: every part, then
  the entry, then the head, so a partial publish never
  displaces the last good head. `recordEntry` discharges the
  completion check of The pack model for the catalog form:
  each part's hash is verified before its put, and a part
  already stored with other bytes is refused. The publishing
  deployment is the sole writer of a head; readers never
  write.

Wiring, by Block 1 leg:

- Leg 1, the compiler lane, consumes the Python package at
  the git tag and emits each published version as a
  checkpoint entry over its volume set and asset objects.
  The seed bundle is a checkpoint whose parts arrive as one
  bundle; the zip is transport, as The pack model states.
- Leg 2, the client open path, consumes the npm pin where a
  Node runtime stands (the server face, the publish
  machinery): publish is `publishNew` or `publish` against
  the configured source's provider, and the pointer move is
  the head move. On Hugging Face, the provider's publish act
  is the version-defining commit created on the expected
  parent, and the head names the entry that commit carries.
  The browser client takes no package import: it implements
  its read slice against the specification (resolve the
  head, walk the lineage, range-read the parts) under the
  open path of The pack model.
- Leg 5, the overlay: the overlay is a delta entry over the
  standing version, naming the rows-only overlay volumes and
  the new asset objects as its parts; resolution pins the
  lineage set, fail-closed on a broken parent link.

Providers and the default source: the Hugging Face bucket
provider (the Python package's `provider_huggingface` module,
extra `dag-catalog[huggingface]`) is the verified provider
form for the default source instance, Hugging Face. The
Vercel Blob instance stands under its publish discipline in
The pack model (the publish lease, or one named publisher).

Conformance: the vector stands at `node/test/fixtures/
vector.json` in the dag-catalog repo, generated from the
Python implementation. It fixes a checkpoint and a delta:
their inputs, entry ids, entry file bytes, and head file
bytes. Wiring the pin runs the package's own suite against
it (`node --test` in the package's `node/` directory). The
tracker's integration checks run the refusal cases against
tracker-shaped fixtures: a publish against a moved head
(`StaleParentError`); a head naming an unfetchable entry
(`EntryNotVisibleError`, no parent fallback); a part whose
bytes differ from its descriptor (`PartIntegrityError`); a
delta as a head's first entry (refused). The integration
price stands in the master plan, Block 1, inside legs 1
and 2.

## The sheet model

A sheet is a named, saved slice over the one population,
standing as one record with a kind, never as three models and
never as a tag family. Its derivation record is
`archive/SHEET-MODEL-STUDY.md`; the display form stands in the
frontend track (Sheet displays; Tile roster). The legs stand
priced in the master plan, Block 7, at 45 to 69 h in total.

The record (one row per sheet): `sheet_id` (stable, never
reused), `name` (the sheet's one name, standing in one place),
`kind` (inventory, shipment, work_package, count, checklist),
`pack_scope` (the
pack it was authored against, with mounts named; provenance),
`state` (the kind's lifecycle state, below), `definition` (the
slice definition, below), `display_state` (the serializable
per-sheet display record: density, sort, grouping, lens),
`version` (a CAS counter under audit), and `base_hash` (the
pack row-set hash the sheet last resolved cleanly against).

The slice definition carries one of three membership forms,
and a sheet moves between them only by an explicit act that
restates it:

- Derived: a saved predicate over the population (the filter
  record of the frontend track, The filter facet set, stored
  whole). Membership is whatever the predicate resolves to at
  open and at export. This is the inventory sheet's natural
  form.
- Explicit: a member list. Each member row carries `item_id`
  (pack-scoped), `qty_claimed` (the quantity this sheet claims
  of the item; null where the kind claims no quantity), `role`
  (the kind's line role), and `line_state`. This is the
  shipment's natural form.
- Mixed: a derived base with explicit adds and removes carried
  as member rows over it. The predicate never silently
  re-admits a removed item.

The kind extensions ride the same record:

- Inventory carries no extension beyond the definition. Its
  lines are the resolved members at their standing quantities.
  It is the count, hand-receipt, and review slice.
- Shipment carries `destination` (a place id, or a free place
  name where no place stands) and `ship_date` (nullable until
  set), with member rows in the allocation role (below). A
  shipment is an explicit sheet; a derived shipment is not a
  form.
- Work package carries requirement lines, not members:
  `req_uid`, `kind`, `ref_uid`, `qty_req`, `min_status`,
  `criticality`, and the scale rule, in the standing schema's
  own fields (`workPackageSchema.ts`), plus the run record
  (state, verdict, contention flags, the items snapshot with
  assigned ids) in the standing run form. The package's slice
  is its run snapshot: the requirements are the definition,
  the snapshot is the membership a display or an export reads.
  The standing authoring paths carry over entire (Save
  Selection, Compose Builder, Clone Variant, Smart Paste
  Intake through the strict parser). A requirement's source
  scope may name the whole population, a location subtree, or
  one or more sheets; standing in a source sheet is an
  eligibility condition, not a transfer, and a package never
  edits its source sheets.

- Count carries member rows in the expected role: each row's
  `qty_claimed` is the quantity the count expects of the item.
  A count sheet's lines are an expected set. Its lifecycle is
  the template's own (Open, Closed as a template); the counting
  stands in the session record, not on the sheet.
- Checklist carries member rows in the check role, in standing
  order, `qty_claimed` null on every row. A checklist sheet is
  a template, pack-carried or authored; the checking stands in
  the run record, not on the sheet.

An inventory or shipment sheet is never a count scope: its
lines are holdings or allocations, not an expected set. Import
identity is unchanged; a sheet arrives with its kind standing,
and a session claims the sheet without reclassifying it.

Home: sheet records are operational state, not pack data.
They stand in the StateStore surface (B18) as its second
specified citizen beside the view record, one CAS put under
audit per act, with member and requirement rows in the working
store keyed by the pack's content hash and carried across a
version change by `migrateWork` semantics: lines whose items
stand carry over, lines whose items do not stand are held and
named, and the sheet's `base_hash` restates on the operator's
disposition. Pack-carried package definitions (the seed files'
packages) enter as templates: read-only until cloned into an
operational sheet, the clone being the editable record.
Hosted, the same records stand in Postgres, which holds no
pack population. A sheet is never published into a pack and
never exported as pack data; its export is the derived
workbook below.

Notes: a note is a StateStore record, the surface's third
specified citizen beside the view record and the sheet
record. A note record carries its text, its author, and its
date, keyed by (pack id, item id) to the item it annotates;
it is operational state and never enters a published pack.
Across a pack version change a note stands while its item
stands; when the item no longer stands in the loaded pack,
the note detaches: it leaves the media surface and stands
in the state export's orphaned set, naming its last target,
and reattaches if the item identity returns. The state
export carries notes entire, standing and orphaned. A
sheet's export carrying the notes of its standing items is
a deferred leg, priced 1 to 2 h: a Notes column on the
sheet export's Items tab fed from the StateStore, marked
as operational data in _META.

Count sessions and checklist runs: the StateStore surface's
specified citizens stand: first the saved-view record, second
the sheet record, third the note record, fourth the count
session record, fifth the checklist run record.

The session record: `session_id`; the scope (a count sheet id,
or the pick definition that formed it); `pack_scope` and the
`base_hash` the expected set froze against at open; the counter
identity as recorded at open (copied from the operator's stored
user info by the surface; the stored info itself is client
convenience state and no served record reads it); `state`
(Open, Counting, Closed); per-line standings (the counted
quantity, or uncounted; the coded variance reason standing at
close); the finds (item id, counted quantity, coded reason);
the sign-off pair (counter and verifier identities, never
equal, with timestamps); and `recount_of` where the session is
a recount, with its parent link standing on the parent as
`recount_id` once opened. A closed session's lines are
read-only; no act edits them.

The run record: `run_id`; the checklist sheet id; the target
(an item id or a place id); the checker identity as recorded at
start; `state` (Running, Complete); per-line standings
(checked, failed, unchecked) with failed lines carrying a
reference to their note record; and the checker's sign with
its timestamp at completion.

Quantities: membership never moves a quantity by itself. Four
claim strengths stand, and each kind uses the weakest that
says what it means:

- Reference: the item stands in the slice. No available
  effect. Inventory sheets reference.
- Soft claim: a planned sheet names a quantity it expects to
  draw. No available effect; contention is computed and shown.
- Hard allocation: a frozen or assembling sheet holds a
  quantity. Reduces available.
- Fulfilment: the quantity left the population (shipped,
  issued, consumed). Reduces on hand, by a population act,
  never by the sheet.

Derived quantities, computed at read and never stored:
`committed(item)` is the sum of hard allocations over active
sheets; `available(item) = qty_on_hand - committed`;
`contended(item)` stands where soft claims plus hard
allocations exceed on hand. Availability is computed per
pack, never aggregated across packs: member rows are
pack-scoped, a line may name an item of a mounted pack with
its pack id standing on the line, and quantity totals stand
per pack, not summed over unlike populations.

Shipments claim, then allocate, then fulfil. In Planned state
its lines are soft claims. Entering Assembling hardens them
to allocations. The Ship act is the fulfilment: it validates
every line against on hand, decrements on hand by the shipped
quantity through the standing quantity act (the
count/adjustment lineage, not a sheet-private write), and
closes each line fulfilled with its shipped quantity standing
on the line. A line shipped short ships at its validated
quantity and carries the shortfall as a named line state; it
never silently ships the claimed figure. A partial shipment
closes the sheet as Shipped with its short lines standing on
the record; a second shipment for the balance is a new sheet,
cloned from the short lines by the clone act. The pack-out
manifest's completeness check carries over as the
Assembling-state line check (packed, short, missing over
claimed lines).

Hardening is the partial-hardening act: a hardening that
would exceed on hand fails on the contended lines, naming
the item and the standing allocations, and hardens its
uncontended lines only where the operator confirms the
partial act in the act's own form; otherwise it fails whole.
The Ship act revalidates regardless of allocation order.

Work packages demand, then reserve, then release. A planning
run is demand only: it evaluates requirements against the
catalog and reports contention, drawing nothing. Freezing a
run reserves its assigned serialized units and quantities (a
hard allocation in the same ledger, sourced to the run).
Completing a run releases every reservation; a quantity
leaves on hand only where a line's disposition is recorded
as issued or consumed, through the same population act as a
shipment's fulfilment. Spawning MMP tasks moves no quantity.

Serialized items (qty_on_hand of 1, instance-class) allocate
by item id: a hard allocation names the unit, and the same
unit cannot stand hard-allocated to two active sheets. Bulk
items allocate by quantity against the item's on-hand figure.

Overlap is a backend derivation over the member, requirement,
and allocation rows, served ready; no display re-derives it.
It stands in three places: on the item, as one row per sheet
(sheet name, kind, claim strength, claimed quantity, line
state), served with the item's slice and standing in the
item's datasheet (the frontend track, Datasheet: the
Memberships block) and as a count-and-kinds cell in tabular
displays; on the sheet, as its header overlap summary (lines
whose items stand in another active sheet, by kind, with the
contended lines named) and as per-line badges naming the
other sheet and kind, each in its own element, never a joined
string; and across sheets, as the list surface's per-sheet
overlap count and the membership facet of the filter record,
which answers the cross questions directly (in this shipment
and still unallocated elsewhere; in no work package; in two
or more active sheets). An item standing in an inventory
sheet, a shipment, and a work package at once is the ordinary
case: the claims compose under the one available figure.

Lifecycle, by kind. Inventory: Open, Closed; Close is a state
only, the sheet remains readable and exportable, and reopening
is an act. Shipment: Planned, Assembling, Shipped, Cancelled;
Ship fulfils; Cancel releases every allocation and soft
claim; a shipped sheet is immutable, its lines standing as
the record of what left. Work package: the standing run
states (Planned, Spawned, Frozen, Closed); Freeze reserves;
Close releases reservations and records line dispositions;
the definition outlives its runs, and a new run is a new
snapshot over the same definition. State transitions are acts
on the sheet record under CAS; a transition that fails
validation fails whole, naming the lines, and changes
nothing.

Removed items leave tombstoned member rows: where every item
of a sheet is removed, the sheet stands in its removed-lines
state, member rows carrying the removal tombstone, current
counts reading zero; the sheet is not deleted and does not
vanish from the list, and its export carries the standing
population (no rows) with the removed count on its Summary.
Reinstatement of an item does not resurrect its line;
re-adding is an act. A sheet referencing a pack not mounted
stands in the list in its unmounted form (name, kind, state,
the pack it names, its stored line count at last resolution;
no lines, no further counts); opening it offers the mount
act through the standing pack surface, and it never falls
back to another pack's rows, under the fail-closed identity
invariant.

The named-sheet export: `exportSheet(sheet_id, form)` is the
spreadsheet form of `exportPack` (B13), specified here at
buildable precision; the whole-pack export stands as it is,
and the named-sheet export is its sibling, not its
replacement. One act, one workbook, derived at the act from
the database and the sheet record, under schema
`tracker-sheet-export-v1`, over the standing writer's form
extended:

- Summary: the sheet's identity block (name, kind, state,
  pack id and row-set hash, base hash, export timestamp, line
  count), quantity totals (required, on hand, claimed,
  committed elsewhere, available) standing per pack,
  overlap totals by kind, and the contention count. Formulas
  stand live over the Items tab's actual extent, never a
  fixed bound. A mid-assembly export states the state and
  the snapshot's version; the export is a snapshot at a
  named sheet version and pack hash, taken in one read, and
  never blocks or is blocked by an edit.
- Items: one row per line, grouped by pack, then location
  path, then system, group boundaries as rows in the table's
  own form. Columns, in order: SHEET_ID, SHEET_NAME,
  SHEET_KIND, PACK_ID, ITEM_ID, NAME, PART_NUMBER, NSN, CAGE,
  SYSTEM_OR_KIT, LOCATION_PATH, PLATE, CALLOUT, CONDITION,
  STATUS, VERIFICATION, QTY_REQUIRED, QTY_ON_HAND,
  QTY_IN_SHEET, QTY_COMMITTED_OTHER, QTY_AVAILABLE,
  LINE_STATE, OTHER_SHEETS_COUNT. QTY_IN_SHEET is the line's
  claimed quantity under the kind's claim strength (for an
  inventory sheet, the standing on-hand figure restated as
  the line's quantity; for a shipment, the allocation; for a
  package assignment, the reserved or drawn quantity);
  QTY_COMMITTED_OTHER is the item's hard allocations to
  other active sheets; QTY_AVAILABLE is the derived figure
  above. An item exported in a shipment workbook still shows
  its inventory home: LOCATION_PATH is the item's standing
  place, SYSTEM_OR_KIT its standing system. Identifiers are
  written as text under the standing formula guard; no
  identifier is ever a number, a date, or a formula. An
  uncounted line exports its LINE_STATE, never an empty cell.
- Memberships: one row per item-and-sheet membership standing
  on any exported item (item id, sheet id, sheet name, kind,
  claim strength, claimed quantity, line state). Overlap is
  data on this tab, not prose on the Items tab.
- Requirements and Assignments (work-package exports only):
  one row per requirement line (req_uid, kind, ref_uid,
  qty_req, min_status, criticality, resolved status), and
  one row per assigned item per requirement.
- Lists: the validation lists the workbook's own values draw
  from, generated from the exported data entire (statuses,
  kinds, locations, systems), with no truncation.
- _META (veryHidden, protected): schema id, sheet id, sheet
  version, pack id, row-set hash, export id, the column
  schema, and the round-trip key statement.

Scale: every formula, validation, and conditional rule is
generated over the export's actual row extent. The standing
writer's fixed bounds (formulas and rules pre-wired to row
2000, Lists ranges to row 20, zone and category lists
truncated at 18 and 8, the auto-generated staging diff at 20
rows) do not carry into this form, and curing them in the
standing forms is part of the export leg's price where the
code is shared. A sheet over the whole EAF register (1,727
lines) is a routine case; slice pulls are paged and indexed,
and the list surface never hydrates a sheet's lines to count
them, counts being served derivations.

The round trip: the workbook is a seeding artifact under the
standing rule (loose sheets are compiler inputs only), with
the _META block as its key; an import reads schema id, sheet
id, and pack row-set hash before any row. Three landings
stand. Same sheet, same base: the workbook re-imported
against the pack version it was exported from carries the
same slice; it lands through the staging review of Import
identity and the safe apply (below), the review presenting
the exact identity and the restated record (from the Items,
Memberships, and (for packages) Requirements tabs, item
identity by pack-scoped ITEM_ID), the import verifying to
the export's own counts and totals or failing whole. Another
database, or an edited workbook: the import produces a
`tracker-staging-diff-v1` over the sheet (per-key before and
after over definition, members, and requirement lines) and
applies nothing; the review stands in the Import surface,
and the apply act, on the operator's confirmation, is a CAS
put of the restated sheet record under audit, under the safe
apply below, never a
`pack-row-diff-v1` (that form is population rebase currency,
and a sheet is not population). Item identity resolves by
ITEM_ID within the named pack; a row whose id does not
resolve, or resolves only by part number or NSN, stands in
the diff as an unmatched row with its candidate matches
named, and no apply carries it silently. A workbook whose
_META names a pack the target does not hold is a seeding
input to the compiler path like any loose sheet, and the
sheet it carries stands as a template until the pack stands.

Import identity and the safe apply: a workbook's identity is
its content, never its name. File name, workbook title, and
sheet name carry no identity and enter no comparison.
Identity stands in two checks, in order:

- The round-trip key. A workbook whose `_META` stands intact
  names its sheet id, version, and pack row-set hash (The
  named-sheet export, above). The key is a claim, checked
  against the content measurement below; agreement stands as
  identity, and disagreement stands in the review as a named
  conflict, neither resolving silently.
- The content fingerprint. Every import, keyed or not, is
  fingerprinted from its lines. A line's key is its
  pack-scoped ITEM_ID where the row resolves to one; where
  it does not resolve, the line keys on its normalized
  content tuple (part number, name, NSN where present). A
  line hash is SHA-256 over the line's normalized tuple
  (line key, the claimed quantity under the reading the
  workbook's form gives it, line state, role where the kind
  carries one), text trimmed and case-folded, quantities read
  as numbers. The sheet content hash is SHA-256 over the
  sorted line hashes with the kind and the line count. Row
  order, file name, and sheet name move nothing in either
  hash.

The comparison: the fingerprint is compared against every
standing sheet of the same kind in the same pack scope, each
standing sheet's content hash and line hashes served as
derivations over its resolved lines at its standing version.
Three outcomes stand, and each is a measurement:

- Exact: the content hash equals a standing sheet's content
  hash. The import is that sheet at that content.
- Probable: no exact match stands, and a standing sheet
  scores at or over threshold on either measure, the
  unchanged-line Jaccard (lines whose key and line hash both
  stand in both, over the union of line keys) at 0.5, or
  containment (the share of the smaller line set standing
  unchanged in the larger) at 0.9. Every sheet over threshold
  stands as a candidate, ranked by score; two candidates
  standing together is an ordinary result, and both stand.
  For each candidate the comparison counts lines unchanged,
  changed (key in both, line hash differing), added, and
  removed.
- No match: every standing sheet of the kind and scope was
  compared, and the best score on each measure stands under
  threshold. The review record carries the count of sheets
  compared and the best scores; the claim that no existing
  replacement stands is this measurement, never a default.
  Where no sheet of the kind stands in the scope, the
  outcome is no match with zero sheets compared, stated as
  vacuous in the record.

The measures stay honest at register scale (a sheet over the
whole EAF register, 1,727 lines, is the standing case)
because line hashes carry quantity and line state: an item
standing in two sheets at divergent quantities scores as
changed, not matched, and shared membership alone inflates
nothing. The comparison is set work over hashed line keys,
linear in the import's lines per candidate, over candidates
pre-filtered by kind and pack scope. A probable score is a
presentation to the operator, never an act: no score
applies, merges, or creates anything.

The cases the comparison disposes: a renamed file, a renamed
sheet, and a reordered workbook fingerprint identically to
their original. An edited subset scores probable against its
origin sheet, its changed lines counted. A workbook standing
as a subset or a superset of a standing sheet is caught by
containment where the Jaccard alone understates it, and the
review names the direction (lines the import adds to the
candidate; lines the candidate carries that the import
lacks).

The safe apply: import never writes. Reading, fingerprinting,
and comparison produce the staging review record only (a
`tracker-staging-diff-v1` over the chosen target, or over a
new sheet where creation stands), and the review is the only
door to a write, in every landing, the same-base round trip
included. Three outcomes stand, each an explicit operator
act recorded under audit with the review's identity result
attached:

- Update: a CAS put of the restated sheet record against the
  identified target, carrying the target's version and the
  base hash the comparison ran against as its expected
  values. Where the target's version or the pack base moved
  since the comparison, the put fails whole, nothing applies,
  and the review restates on a fresh comparison.
- Create: a CAS put of a new sheet record. Create stands in
  the review only on a measured no-match, or where every
  probable candidate stands dismissed by an explicit
  per-candidate dismissal act recorded in the review with
  its score. An undismissed probable candidate bars create.
- Discard: the review record closes; nothing was written.

Reversibility stands stated at each step. Before an apply,
nothing has been written, and discard reverses everything.
An apply restates one sheet record, and its reversal is the
record's retained prior version: the StateStore retains
each superseded sheet record version (the record with its
member and requirement rows), at least the two most recent,
and revert is an act, a new CAS put carrying a retained
version's content, itself under audit. No import act touches
the population, another sheet, or the published record; a
sheet's population effects stand only through its own
lifecycle acts after it.

## Adoption invariants

Every adoption leg answers to these (adoption spec section 1):

- RP-367 isolation. The standing database is the loaded pack's
  own records only. Mounted packs are sibling files, referenced
  from `pack_mounts`, never folded into the working pack's file
  and never merged into its rows. The fold-in conviction figures
  stand: 5,952,636 payload bytes would duplicate into motor-t and
  6,332,416 into eaf.
- The responsiveness invariant. The shell and navigation hold no
  population state and derive nothing from the whole population.
  Each display pulls its own slice by indexed query.
  Whole-population client hydration does not return.
- Immutability of the published record, as stated above.
- Working and operational state never stand in the published
  record, as stated above.
- Fail-closed identity. An unregistered, missing, or unauthorized
  pack or source is an explicit state, never a fallback to
  another pack's rows or another source's bytes.
- Rows versus blobs. Anything filtered, joined, counted,
  searched, or paged is a row; anything fetched whole by key is
  an asset object. Derivations are compiler work, carried as
  rows; the viewer never re-derives them from payloads.
- One backend contract, agnostic adapters. Updates land against
  the contract, never against an adapter's private store; no
  adapter carries its own statement of the population.

## Contract standing states

The backend ledger (`archive/COVERAGE.md`) counts 39 items: 31 at
buildable precision, 6 at contract level only, 2 named
obligations with no specification yet.

Buildable (31): the contract's operations as specified in the
layout study's section 2 and the adoption legs, including source
configuration with its explicit unconfigured state; resolve,
open, close, switch, and unload with fail-closed missing-pack
semantics; bounded indexed slice reads with the one named scan
exception; payload reads verified against the asset row's
SHA-256; the working acts and `migrateWork`; publish with
whole-version visibility, act-stamped authorship, and idempotency
keyed by the row-set hash; derived exports; import with
hash-refusal and divergence semantics; share as a returned
reference; retire under retention and staging protections; and
seed as a contract operation with fail-entire verification.

Contract level only (6): exportPack (B13; its spreadsheet form,
the named-sheet export, stands at buildable precision under The
sheet model, and its remaining forms stand at contract level);
the StateStore surface
(B18, whose first specified citizen is the saved-view record,
whose second is the sheet record, whose third is the note
record, whose fourth is the count session record, and whose
fifth is the checklist run record; see the frontend track, Saved views, The sheet model
above, and Notes above); per-publication documents
volumes (B21, carried in adoption legs 1 and 2); access grants
(B31); plate text inventories (B36, standing in the estate under
the SVG rework); the scene backend's P1 and P2 (B37, priced in
Block 5 of the master plan).

Obligations (2): B38 and B39, stated under Obligations.

Standing measures the contract carries: motor-t's volume set at
28,344,320 bytes (core 9,367,552; documents 10,948,608 across its
per-publication volumes; decomposition 8,028,160); eaf's core at
258,048; the seed zip at 4,839,751; the measured index set at 2.3
percent over the unindexed core; eaf compiling to 307 unique
asset objects. Retention: a superseded version stands retained at
least 30 days and among the two most recent superseded versions
regardless of age; staged material younger than 7 days is never
collected; the garbage pass stands inside the adoption's source
hygiene leg at monthly cadence or riding a publish's close, and
EAF steady state models at about 120 MB of volumes plus retained
assets. The held-material age surface (a held working store and a
held local copy surface their age against the retention bound)
stands inside the migration act's price.

## Data classes

Rows (the database): population tables; the register;
`media_mappings`; the assets register; geometry specs and
parameters as JSON text columns; scene contracts; the archetype
catalogue; the document catalogue; spatial assignments;
adjudicated slice tables (`seed_inventory` folds into `items`;
`seed_triage_holds` is an operational-store seed input);
derivations; identity and provenance, including the row-set hash;
plate text inventories.

Asset objects (the source, read path only): sprites and raster
depictions; media originals; mesh bytes; document PDFs; plate
SVG bytes; material files.

Documents at scale: the register's 34 publications land on EAF
and model to about 34 MB of text (about 17 MB card-heavy),
crossing the documents FTS trigger in every case; the
per-publication split bounds each documents volume by its
largest publication, modelled at about 3 MB (the M31 -1), about
eight times of headroom. Register PDF mass models at 70 to 730
MB as asset objects and holds as designed. Edition updates and
the cleanup cycle hold as designed (see Contract standing
states, retention). Images and media hold as designed: publish
moves new objects only; a 200-rendition cycle models at about 22
MB. Sheet updates hold as designed: a routine 5 percent update
models at 15 to 30 KB of row-diff; the items trigram FTS trigger
stands at about 2,000 items, priced inside the compiler leg.

## The scene contract

One scene source per pack (`scene.json`), never an extension of
a family source: placement is a property of the place. Per place
it names the frame (extent, origin, axis convention), the zone
geometry inside it, and the placed instances, each a reference to
a family source with a transform (position, rotation; scale only
where a sizing variant does not already carry it). Items with no
family mesh stand as zone-anchored markers at their container's
placement, carrying their record identity and no invented
geometry. One source, two projections: the scene projector emits
the place's 2D top view and the scene carriage file the viewer's
composition step reads; a depiction that disagrees with the other
is a projector defect, not a second truth.

Standing facts: the meshes exist (422 OBJ files, 212 unique
models; eaf 79 of 79 and motor-t 19 of 19 sources paired;
generic-structures 51 of 52, str-shelf-light without one).
Motor-t carries a scene contract (bay-yard-scene-contract-v1:
garage bay 53.0 by 22.5 m, clear height 7.5; yard 95.0 by 55.0 m
with seven named zones) and zone membership for its 60 vehicles;
zone geometry does not stand. EAF carries an 8-node location tree
and item membership; no EAF frame exists. EAF's 94 SVGs are
authored renditions, not projections; the projection path removes
that divergence. `scene.json` must be created (item B37). The
scene legs stand priced and uncommissioned in the master plan,
Block 5. 3D at scene scale is register residue R14, sequenced to
the composition step (P3).

## Toggle layout

Every switch in the programme homes in one of four classes. The
classification rule: anything resolving to a switch homes in its
class here and leaves the open-decisions list. A toggle's entry
names its home, its default, and its reader.

Class A, hosted configuration (served state): the served pack
set; access grants (the read grant, the write grant at the
publish act, the delete grant scoped to unreferenced objects
under retention). Reader: the serving and publish machinery.

Class B, client pack-source configuration: the source endpoint,
the optional read token, and the standing (default) pack. Homed
in the Settings Packs section's form; the values stand in the
app's local configuration store. Defaults: Hugging Face; Motor
T. Reader: the client open path. The write credential is not a
Class B value: it stands in the Settings publish surface, at the
write act only (Class A grants name it).

Class C, build process: the build-target toggle (dual-target
build configuration: offline-file and hosted-web; the window
buttons' act, register item R12, resolves here); release-manifest
regeneration. Reader: the build.

Class D, application preferences: polarity (served state only; no
switch stands, see the frontend track); the window-scroll
default, whose per-window value stands in the view record's
display state with the Preferences default here. Reader: the
shell and the Settings Preferences section.

Named homes for the competition record's toggle list
(`COMPETITIONS.md` section 17.1): the build-target toggle, Class
C; the set-polarity act, unpriced, whose home if ruled is the
operational state surface beside the polarity derivation;
optional tile kinds' standing, the tile registry (a configuration
registry: the roster stands in the frontend track, Tile roster,
and the registry is this track's record of which kinds stand);
window scroll as an option, the per-window display-state value
with its Class D default; source configuration values, the app's
local configuration store (adoption leg 2), with the Settings page
carrying the form only; the density level set, the kit tokens
(`docs/UI-KIT-FUNDAMENTALS.md`).

## The sample pack

A real pack compiled from a bounded seed slice (one location
tree, its items, plates, a model, a manual), marked
`role = 'sample'` in its `pack_file` row, carrying the full
volume form with real bounded content in every volume; the
compiler refuses a sample with an empty volume. Nothing in its
data names itself as an example. Under the motorpool default it
is not the first-run face and never the default open. Its two
jobs: the fallback an offline bundle with no configured source
opens rather than opening nothing, and the compiler's
verification fixture. Its authoring (2 to 3 h) rides inside
adoption legs 1 and 5. An over-ceiling configured volume is not a
third job; it reads as the explicit over-ceiling state.

## Obligations

Named obligations standing against the backend, with no
specification yet beyond their names:

- B38: carriage restatement at the next bundle build. The SVG
  rework restated the pack files; the carriage layer (asset zips,
  media mappings) was not restated and stands owed at the next
  bundle build.
- B39: the ISO-007 and ISO-008 pack-isolation scanner
  shell-contract restatement (register item RP-428), owed by the
  rebuild. It stands confirmed as the sole surviving pack-family
  gate finding, identical at base.
- The AI-assist headless seam: the seam (port, domain standing,
  adapter implementations) stands in src with no UI consumer;
  its disposition is a code-phase drop, and the `/api/ai` route
  is deleted with it. The persistence suite's CP-33 tests stand
  on the seam until the drop.
- Producers emit the SVG zoom form at next regeneration for the
  views they verifiably own; re-derivation of divergent views is
  a separate act (SVG rework exception 1).

## Register pointers

The register itself is never folded into this track. Standing
pointers: RP-367 (pack isolation; governs the adoption invariants
and the coordinator's merge ruling, under which the standing
database is the loaded pack's own records only and composeMounts
does not return); RP-427 (three q5-grouped SVGs failing strict
XML parse on a raw ampersand); RP-428 (B39 above); SN-01 (held
open for the owner's ruling). The master plan's backlog carries
the coverage census's gap rows with their register annotations.

Standing restatements of the count and checklist gap rows:

- G8 (count-session scopes): designed at COMPETITIONS 33.5.
  Scope formation by sheet, place, zone, type, explicit pick,
  and the single-item scope; the expected set is a served
  derivation frozen at open against the base_hash, and the
  close comparator reads the frozen set. Remaining leg: the
  session record, the scope derivation, and the frozen
  comparator, 8 to 12 h.
- G9 (the count close family): designed at COMPETITIONS 33.5.
  Blind entry with affirmative zero (a zero entered is a
  counted line; an empty line is not), the frozen snapshot
  comparator, coded variance reasons standing on variance
  lines and finds at close, role-separated sign-off (counter
  then verifier, identities unequal), lock at close, and
  tolerance-triggered recount as a linked session over the
  variance lines only (tolerance zero on an instance line, a
  tenth of expected rounded up on a quantity line; tolerance
  stands on the count programme's record). Stands inside the
  G8 leg's price. The tiered cycle-count programme's cadence
  surface is not designed; the programme record stands as
  data the surfaces read.
- G10 (count outputs): the exception report (the variance and
  find derivation over closed sessions) and the closing
  accounting (expected, counted, and variance totals by scope)
  are served derivations, 4 to 6 h. The disposition
  certificate and the printable count packet are document
  legs, 3 to 5 h, named and not designed under the owner's
  PDF deprioritization.
- G27 (checklists, new): the checklist kind extension, the
  run record, and the completion derivation (a run completes
  when every line stands checked or failed and every failed
  line carries its note), 5 to 8 h. Designed at COMPETITIONS
  33.6.
