# Pack Model Study: The Pack as One SQLite File

## Verdict

Adopt in part. The pack as one SQLite file, opened by the app the way a SQLite viewer opens a database, is the better published form: it replaces the records zip, the asset zip, the loose served slices, and the derived carriage index with one artifact, one identity, and one query surface, at measured transport parity with the standing zip pair. The parts that do not adopt: mounted packs are not merged into the working pack's file, operational and working state do not move into the published file, and the whole-file browser engine (sql.js) is not the engine for motor-scale files. The hosted operational store (Postgres) keeps its standing job, which never was the pack population.

## 1. The standing model, as established

- A pack ships as two zips. The records pack is a zip carrying one SQLite database (`tracker.db`) and a JSON manifest (`src/core/packio.ts`, `writeRecordsPack`). The asset pack is a second zip carrying payload files under `assets/<storage_key>` and its own manifest (`writeAssetPack`). Identity is split accordingly: the records pack id is the SHA-256 of the database bytes; the asset pack id is a hash of its carried list.
- Opening a records pack unzips it whole, verifies the database hash, and loads the database into an in-browser sql.js database (`src/core/store.ts`, `loadRecordsPackInternal`; `src/core/db.ts`, `new SQL.Database(bytes)`). The standing database is the loaded pack's own records only (RP-367, stated in `store.ts`); declared mounts never merge records rows.
- Payloads stand outside the records database. Offline, an asset pack is ingested into an asset cache. Hosted, the server derives a carriage index from the asset pack's manifest (storage key to content-addressed object URL) for the packs named in `CARRIAGE_PACK_IDS`, and payload bytes are fetched per payload from the object store and hash-verified on use (`server/src/carriage.ts`, `server/src/packEnv.ts`, `src/core/store/servedPayloads.ts`).
- The hosted population has a second, separate path: the server reads loose JSON slices from the pack tree (`inventory_seed.json`, `work_packages.json`, `mmp_tasks.json`, `vehicle_state.json`, `triage_holds.json`) and caches composed bundles per process (`server/src/packRegistry.ts`). Postgres holds operational state only: `pack_states`, `triage_holds`, and the audit log (`server/src/pgStore.ts`). It holds no pack population.
- The build embeds the starter records zips as base64 in the offline single file, and serves them as fetched zip bytes on the hosted face (`build.mjs`, `virtualStarterRecordsPlugin`). The fundamentals record prices this path: mount tasks at 79, 3680, and 1840 ms, and about 25 MB of embedded base64 decoded before a face stands (docs/UI-KIT-FUNDAMENTALS.md section 5).
- Working state is a mutated copy of the records database, exported whole and persisted with a sentinel at each save point (`src/core/workstate.ts`, `store.ts` `persistWorking`). The published pack and the working copy are the same file form, distinguished only by where they sit.
- No sample pack stands. The nearest forms are the starter packs themselves and the hosted default-pack rule (a mount target is never the default; a seeded standalone pack stands first).

## 2. Measures

Estate census on dev at 58213736, and prototype single files compiled in this study by copying each standing records database and inserting its asset archive's payload members into a `payloads` table (method and scripts: the lane's measure record).

| Measure | motor-t | eaf |
|---|---|---|
| Records database bytes | 7,008,256 | 180,224 |
| Records rows (items, plates, assets) | 530, 906, 968 | 65, 2, 161 |
| Join rows (media_mappings, plate_callouts, repair_rows) | 17,339, 18,103, 18,379 | 1, 10, 0 |
| Asset archive payload members | 992 | 307 |
| Payload bytes, all members | 110,557,443 | 5,324,077 |
| Manifest-carried payload bytes | 79,335,849 (645 keys) | 5,324,077 (317 entries, 307 keys) |
| Single file, own pack | 118,640,640 | 5,840,896 |
| Single file, with the slice index set of section 3 | 121,339,904 | 5,943,296 |
| Single file, mounted payload libraries folded in | 127,561,728 | 12,173,312 |
| Single file, gzip for transport | 106,257,124 | 888,049 |
| Standing zip pair, for comparison | 105,596,639 | 943,467 |

Findings the measures carry:

- Transport parity. The single file gzipped for carriage weighs what the zip pair weighs (motor-t within 0.7 percent, eaf under it). The opened form is larger on disk because SQLite pages are uncompressed; that cost is local, paid once, and buys paged reads.
- The index set is cheap: plus 2,699,264 bytes on motor-t (2.3 percent), plus 102,400 on eaf. The standing databases carry no secondary indexes at all, only primary-key autoindexes, so every standing slice query by location, plate, or entity scans.
- Native SQLite opens either prototype in about 0.2 ms, with first schema touch at 0.5 ms (eaf) to 4.1 ms (motor-t), and indexed slice queries in single-digit milliseconds on a warm cache. The largest single payload (a 21,374,888 byte manual PDF) fetches in 181 ms warm. SQLite itself is not the cost at this scale; engines that must load the whole file before the first query are.
- The browser engine is the constraint. sql.js constructs its database from a complete byte array (`db.ts`), so an in-browser open of the motor-t file moves 121,339,904 bytes into memory before any slice can be read. That is the standing mount cost grown by the payload mass, and it is an engine property, not a file property: a paged engine (server-side SQLite, or SQLite WASM over OPFS) reads only the pages a query touches.
- motor-t's loose tree weighs 240,021,388 bytes, of which the two zips are 105,596,639 and documents are 32,297,030 (manual texts plus PDFs). The compiler's inputs are the loose estate; the compiled file is smaller than the estate because the estate carries the zips, the sources, and the scripts beside the data.

## 3. The proposed model, worked out

### 3.1 The file

One file per pack, extension `.pack.sqlite`, schema `pack-sqlite-v1`, opened read-only by the app. `PRAGMA application_id` and `user_version` name the schema. The file is immutable once compiled: no journal, no working copy, no in-place update. A new version is a new file.

### 3.2 Schema, at table level

Identity and provenance:

- `pack_file`: one row. Pack id, display name, MOS id, register, labeling, and assets versions, basis, dimensional claim, compiler, compiled-at, and a `role` column (`working` or `sample`).
- `pack_lineage`: as standing (parent pack id, exporter, exported at, note).
- `pack_mounts`: the declared mounts closure (pack id, role). References, never copies.
- `provenance_sources`: source archives and inputs by name, kind, SHA-256, and byte size, carrying what the loose manifests record today (the eaf manifest's source archive entry among them).
- `source_manuals`: the manifest's manual catalogue (citation fields, anchors as JSON text), with each manual's text and PDF as payloads.

Population and register (the standing tables, carried whole):

- `locations`, `items`, `kits`, `kit_members`, `plates`, `plate_callouts`, `repair_rows`, `shortfalls`, `requisitions`.

Served slices (today's loose JSON files, as tables):

- `seed_inventory`, `work_packages`, `wp_requirements`, `wp_catalog`, `archetypes`, `mmp_tasks`, `seed_triage_holds`, and `vehicle_state` as a derivations row.

Depictions, geometry, and media:

- `assets` as standing (the payload register: kind, scheme, storage key, hash, size, rendition links, status).
- `media_mappings` as standing.
- `geometry_models`: one row per model (asset id, spec JSON as text, parameter JSON as text). Mesh bytes ride as payloads.
- `documents`: one row per document (citation, kind), its extracted text as a text column, its PDF as a payload. Text is a row because the documents face searches it; an FTS5 index over it is a compiler option priced with the documents slice.

Payloads:

- `payloads`: `pack_id`, `storage_key`, `sha256`, `byte_size`, `media_type`, `kind`, `content` (BLOB), primary key (`pack_id`, `storage_key`), plus an index on `sha256`. One row per unique storage key: eaf's 317 carried entries compile to 307 payload rows, the shared keys stored once.

Derivations:

- `served_derivations` as standing (counts, shortfalls, vehicle state, and the projections a pack's build computes), so a display's summary is a row read, never a population scan.

Indexes (the measured set): items by location, by plate and callout, by part number, by NSN; plate_callouts by plate and by item; media_mappings by entity and by asset; assets by storage key and by hash; payloads by hash.

### 3.3 Rows versus blobs

Anything the app filters, joins, counts, or pages is a row. Anything the app fetches whole by key and hands to a renderer (PNG, PDF, OBJ, SVG, material files) is a payload blob. Text the app searches (manual text) is a row. JSON the app reads as a record (geometry specs, scene contracts, archetype records) is a text column on its owning row. The line is the standing one: derivations, parses, and status semantics are backend or compiler work, served ready; the file carries them as rows, and the viewer never re-derives them from payloads.

### 3.4 The app as viewer

- Open is the viewer's open-file act: the shell takes a pack identity and a status (the standing pack component's whole job), and nothing else. No population state enters the shell, which is the responsiveness invariant in its reference form: the fundamentals record already cites online SQLite viewers as the shape that stays responsive, because the shell never subscribes to the data and each view runs one query for its own slice.
- Each display's slice is an indexed query with a limit, against the open file: the table's page, the dashboard's derivation rows, the sheet's location slice, the viewer's depiction payload by key. Selection is a key, carried by the shell; the Panel reads the selected item's row.
- Switching packs closes one file and opens another. The standing fail-closed rule holds: an unregistered or missing pack is an explicit state, never a fallback to another pack's rows.
- Mounts resolve as sibling files. A display that reaches into a mounted pack (grouped families, models, media) queries that pack's file under its own pack id; the payload table's `pack_id` column is what makes a multi-file shelf one query surface. Folding mounts into the working file is rejected on the measures: it duplicates 5,952,636 payload bytes into motor-t and 6,332,416 into eaf, and it breaks the RP-367 isolation the records faces stand on.
- The sample pack is a real pack compiled from a bounded seed slice (one location tree, its items, plates, a model, a manual), marked `role = 'sample'` in its `pack_file` row, bundled beside the app the way a viewer's example database is bundled. First run opens it by the same open act as any pack. It is a small working pack, not a fixture costume: nothing in it names itself as an example inside the data.

### 3.5 Serving, per build target

- Hosted: the server opens the pack file and answers slice queries. Two forms were priced. Open per request costs a connection and a schema touch per call (measured at about 0.2 ms and 0.5 to 4.1 ms native), which is affordable but wasteful; the standing server already caches per process, so the adopted form is a per-process read-only connection cache keyed by pack id and file hash, with open-per-request as its cold path. The file reaches the server as a deployment artifact or as a once-per-instance fetch from the object store into local cache; the cold-instance fetch of a motor-scale file is the form's named cost. Payload delivery moves from per-object store URLs to payload-by-key responses from the pack reader, cacheable by file hash and storage key; the per-payload edge distribution the object store gives today is the loss this trades away, and it is priced in section 5.
- Offline: the pack file is a companion file the app opens, carried beside the single-file app or downloaded into OPFS on first use. The engine must page: SQLite WASM over an OPFS-held copy is the form that keeps the invariant at motor scale. The interim form, sql.js over the whole byte array, is acceptable only under a size ceiling (eaf and the sample fit at 5,943,296 bytes and under; motor-t at 121,339,904 does not), and adopting it as the general engine would re-import the mount cost the rebuild exists to remove.
- Postgres is untouched. It holds operational state (pack states, triage holds, audit) with optimistic concurrency; the pack file holds published population. The two never held the same facts, and the model keeps it that way.

### 3.6 Working state

The published file is read-only, so operator work stands where it stands today in kind: a separate working database locally (the standing workstate, keyed by the pack file's hash), and Postgres hosted. Count sessions and their lines are working state. The standing records databases carry a small amount of it (eaf's carries one session and five lines); migration extracts those rows into the working store and the published schema drops the pretense that a published pack carries live sessions. Export of a working copy produces a new pack file through the compiler's export path, lineage appended, exactly as the records pack round-trips today.

### 3.7 Authoring and carriage

- Authoring stays where it is: the pack lanes and Gemini work the loose estate (sources, plates, meshes, register inputs). The compiler is a build act that normalizes the estate into the file. It extends the standing bundle builder (`tools/build-packs.mjs`), which already builds the records database through sql.js, gathers payloads by hash from the assets table, and refuses a payload whose bytes do not match its record. The compiler adds: the payload table, the slice tables from the loose JSON, the documents rows, the index set, the identity row, and a verification pass (row counts and payload hashes against the standing manifests).
- The reconciliation inside the compiler is the real work, and it is priced as such: the standing estate states the population three ways (the records database, the inventory seed, the server's slice files), and the compiled file is where they become one record. eaf states the gap plainly: 161 asset rows in its records database against 317 carried asset entries in its asset manifest.
- Carriage: one file replaces the zip pair, the duplicate root manifests, and the carriage index derivation. Drive and HF carriage move one object with one external hash, as they move zips today. Gzipped for transport, the file weighs what the zips weigh (section 2). Versioning: the file carries its version labels and lineage inside `pack_file` and `pack_mounts`; the carriage name carries the content hash, as the records pack id does today.
- The standing zip estate retires by dual carriage: one release compiles both forms from the same inputs, the pack file is verified against the zips (counts, hashes, slice equivalence), and the following release drops the zips, the zip hydrator, and the carriage index. The asset-delta export survives as an overlay pack file (a small pack file whose payload and row sets the viewer reads over the base file), because a one-payload change must not republish 106 MB of transport.

## 4. Verdict by criterion

- Responsiveness invariant: better, conditionally. The viewer form is the invariant's own reference shape, and slice queries are measured in single-digit milliseconds. The condition is the engine: a whole-file browser engine voids the gain at motor scale.
- Slice serving: better. Indexed queries replace table scans (the standing databases carry no secondary indexes) and per-surface JSON derivations; derivations ride as rows.
- Offline parity: better. One file to carry, hash, and open is the strongest offline unit the programme has had, and the same file serves both targets. The cost is that the offline app is no longer one file at motor scale: it is the app file plus the pack file, which is the viewer's shape exactly.
- Carriage simplicity: better. One artifact, one hash, one version set; the carriage index, the dual manifest read, and the zip pair's split identity all retire. The loss is incremental publishing, answered by the overlay delta form.
- Authoring cost: worse once, better after. The compiler's normalization is a real build (section 5), and every pack lane's output contract becomes the compiler's input contract. After it, a pack is verified at compile time instead of at mount time.
- The register's needs: better. The register is already relational (items, repair rows, plates, callouts stand as tables today); the compiled file adds its indexes, its version row, and its lock and provenance records as rows, and the register CSVs become compiler inputs rather than a parallel record.
- Hosted production's standing data: neutral to better. Postgres keeps operational state untouched. The population's hosted face collapses from three paths (client-side sql.js over a fetched zip, server-side loose JSON slices, object-store payloads) to one server-read artifact, at the price of the payload edge-distribution loss named in section 3.5.

## 5. Adoption price

Priced from the standing modules' sizes and the prototype compile (a working single file for each standing pack was built and measured in this study; the compiler prototype is not the production compiler).

| Act | Price |
|---|---|
| Compiler: `build-packs` extension (payloads, slices, documents, indexes, identity, verification) | 10 to 14 h |
| Client open path: packio and store rework (open file, switch, sample, working-state split) | 12 to 18 h |
| Hosted reader: connection cache, router repoint from loose slices, carriage retirement | 12 to 16 h |
| Paged offline engine: SQLite WASM over OPFS | 16 to 24 h |
| Interim offline engine instead: sql.js under a size ceiling | 3 to 5 h |
| Migration: four packs compiled and verified, session extraction, dual-carriage release | 6 to 10 h |
| Gate and scanner restatement: pack layout, carriage form, document weight | 6 to 8 h |

Full adoption: 62 to 90 h. With the interim engine: 49 to 71 h, with motor-scale offline deferred until the paged engine lands. The sample pack's authoring rides inside the compiler and migration acts (2 to 3 h of them).

## 6. Recommendation for SPEC

Adopt into SPEC.md, as a new section beside the responsiveness invariant:

- The pack is one SQLite file (`pack-sqlite-v1`), compiled from the loose estate, immutable, opened read-only. The app is its viewer: the shell carries pack identity and status only, and every display reads its slice by indexed query.
- Mounted packs are sibling files, referenced from `pack_mounts`, never folded into the working pack's file.
- Working and operational state never stand in the published file: the local working store and hosted Postgres keep their standing jobs.
- The sample pack is a bundled working pack, opened by the same act as any pack.
- The offline engine pages (SQLite WASM over OPFS); a whole-file engine stands only under a priced size ceiling.

Evidence: this study's measures and prototypes (lane record at `~/workspace/pack-model-study-lane/`: `measure_packs.txt`, `build_prototypes.py`, `bench.py`).
