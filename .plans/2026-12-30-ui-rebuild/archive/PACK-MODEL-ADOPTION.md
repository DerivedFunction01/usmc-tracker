# Pack Model Adoption Spec

The build commission for the pack model adoption. The source of record is PACK-LAYOUT-STUDY.md: its section 2 states the backend contract, its section 3 the class split and the volume form, its sections 5 and 7 the write lifecycle and seeding, and its sections 8 and 13.7 the prices under the split as repriced after review, challenge, and the scale annex. PACK-MODEL-STUDY.md as amended stands behind it (its section 6 the recommendation, its section 7 the engine verification); where the two differ on the artifact's form or a price, the layout study governs, because the pack it prices is the split's volume set, not the combined file. SPEC.md carries the adopted pack-model item in Open items; this file is the executable form of that item.

The builder is an external coding agent working in the tracker repo. This seat reviews each leg's delta at the leg's gate before the next leg proceeds (section 5).

The ruling (owner, 2026-12-31, tracker side chat, by option tap): form B, the interim engine, the per-publication documents split carried. Form B is the layout study's primary (SQLite volumes at the configured source, content-addressed assets beside the files, publish as compile, completion check, and pointer move); the interim engine (sql.js whole-file under the per-volume ceiling) is the standing offline engine, and the paged engine stands as the triggered leg at the ceiling (section 4). The adoption total is 57 to 90 h. Section 4 records the ruling; section 6 records the fold-in that produced this form of the spec.

Named input, discharged: the pack layout and lifecycle study (owner-commissioned 2026-12-31) has landed, and its verdict is folded into the storage legs (legs 1, 3, and 5) and the engine sections under the supersession rule this header carried while it stood open. No named input is outstanding.

## 1. Invariants every leg answers to

- RP-367 isolation. The standing database is the loaded pack's own records only. Mounted packs are sibling files, referenced from `pack_mounts`, never folded into the working pack's file and never merged into its rows.
- The responsiveness invariant (SPEC.md). The shell and navigation hold no population state and derive nothing from the whole population. Each display pulls its own slice by indexed query. Whole-pack client hydration does not return.
- The published record is immutable. One pack is one logical record in named physical volumes under schema `pack-sqlite-v1` (layout study section 3.3): the core rows file, one documents volume per publication, and the decomposition volume, each content-hash named and bound in the identity rows, opened read-only. A new version is a new volume set; no journal, no working copy, no in-place update stands against a published volume. Payload bytes never stand inside a pack file: sprites, media, meshes, document PDFs, plate SVG bytes, and material files stand as content-addressed asset objects beside the files, named by the database's asset rows, which are their only index.
- Working and operational state never stand in the published record. Operator work stands in the local working store, keyed by the canonical record's content hash; hosted operational state stands in Postgres, which keeps its standing job and holds no pack population.
- Fail-closed identity. An unregistered, missing, or unauthorized pack or source is an explicit state, never a fallback to another pack's rows or another source's bytes.
- Rows versus blobs (layout study section 3). Anything the app filters, joins, counts, searches, or pages is a row. Anything the app fetches whole by key and hands to a renderer is an asset object. Derivations are compiler work, carried as rows; the viewer never re-derives them from payloads.
- One backend contract, agnostic adapters (owner direction, 2026-12-31; contract at layout study section 2). The pack's storage stands under one backend contract covering the full lifecycle, writes as well as reads: updates land against the contract, never against an adapter's private store, and no adapter carries its own statement of the population. The adopted adapter is form B (SQLite volumes with CDN assets, layout study section 4.2). Form A (Postgres rows with CDN assets) is the designated successor under its named displacement conditions, and form C (fully self-contained) is the no-network deployment form (layout study section 12). The storage legs below are written in form B's concrete layout, which the study fixes: the volume set and its naming, the pointer and the completion check, the publish disciplines per instance, and the contract's operations as specified.

## 2. The legs, in build order

| Leg | Act | Price |
|---|---|---|
| 1 | Compiler (the per-publication documents split rides in this leg and leg 2) | 13 to 19 h |
| 2 | Client open path (row-diff, publish machinery, and migration act sub-legs inside it) | 20 to 32 h |
| 3 | Hosted serving and source hygiene | 7 to 12 h |
| 4 | Offline engine: interim form, sql.js under the per-volume ceiling (the standing engine) | 3 to 5 h |
| 5 | Migration of the four packs, dual carriage for one release | 6 to 10 h |
| 6 | Gate and scanner restatement | 6 to 8 h |
| 1 and 2 | Per-publication documents volumes (the scale annex's sub-leg, carried from the start) | 2 to 4 h |

Adoption: 57 to 90 h on the interim path. The paged engine (SQLite WASM over OPFS, 16 to 24 h) stands as the triggered leg at the 25 MB per-volume ceiling, outside the total until its trigger fires (section 4). The sample pack's authoring rides inside legs 1 and 5 (2 to 3 h of them).

### Leg 1: Compiler (13 to 19 h)

Builds:

- The standing bundle builder (`tools/build-packs.mjs`) gains the production compiler. One compile of a pack's loose estate emits the pack's volume set under schema `pack-sqlite-v1` in the layout study's form (its section 3.3): the core rows file (the population and register tables carried whole, the served slices as tables compiled from the loose JSON, `assets` and `media_mappings` as standing, `geometry_models` with specs as text columns on their owning rows, `served_derivations`, spatial assignments, and the identity and provenance tables: `pack_file` with its `role` column, the assets-version binding, and the row-set hash, `pack_lineage`, `pack_mounts` as references only, `provenance_sources`, `source_manuals`), the documents volumes (the document catalogue and extracted text as rows, one volume per publication under the split carried in this leg and leg 2), and the decomposition volume (the figure decomposition table). The `payloads` table does not stand: the compiler binds the asset set by hash as content-addressed objects beside the files, and the `assets` rows are their only index. The measured index set of the pack-model study's section 3.2 stands on the core.
- The FTS options, priced at 1 to 2 h inside this leg: the documents FTS5 index, taken at adoption for motor-t (its trigger is met, layout study section 3.1) and carried inside each publication volume thereafter; the items FTS5 trigram index over the part number, NSN, and name fields, a compiler option taken at its trigger (a pack expected to pass about 2,000 items, scale annex section 13.5).
- The derivation output: at publish, the compiler derives the hosted serving set from the compiled volumes (leg 3's input) and verifies it against them.
- The export paths: a working copy exports as a new compiled version through the compiler, lineage appended; incremental republication exports as a rows-only delta overlay plus new content-addressed asset objects (leg 5 carries the overlay's reading form; payload bytes never stand inside an overlay).
- The seed artifact as a named output: the compiled volume set and its transport zip (layout study section 7). The loose sheets are compiler inputs only; nothing the compiler emits is a sheet.
- The verification pass: row counts and asset hashes checked against the standing manifests at compile time, the reconciliation census of the input estate reported in full, and every volume's size reported against the 25 MB ceiling (the triggered leg's sensor, section 4).

Input condition: the reconciled estate. The standing estate stated the population three ways (the records database, the inventory seed, the server's slice files); the compiled record is where they become one. The reconciliation lane has landed and the one-record estate stands; this leg's verification pass is the standing check that the condition holds, and a disagreement between the statements fails the compile rather than resolving silently. The named standing gap the pass must close: eaf carries 161 asset rows in its records database against 317 carried asset entries in its asset manifest, compiling to 307 unique asset objects with every carried entry accounted for.

Must not break:

- RP-367. The compiler writes references into `pack_mounts` and never copies a mounted pack's rows or assets into the working pack's set. The measured cost of folding stands as the conviction figure: 5,952,636 payload bytes duplicated into motor-t and 6,332,416 into eaf.
- Immutability. The compiler writes a new volume set beside the estate; it never edits a published volume.
- The rows-versus-blobs line (section 1). Geometry specs and scene contracts ride as text columns on their owning rows, and archetype records stand in the `archetypes` slice table this leg compiles; neither stands as a payload the viewer must parse into records. The embedded archetype mesh files are asset objects, not file content.

Acceptance, each check failable:

- All four packs (motor-t, eaf, common, generic-structures) compile, and the verification pass is green on each: row counts and asset hashes agree with the standing manifests, with zero unaccounted carried entries.
- Volume sizes land in the layout study's measured envelope (its section 3.3): motor-t's set at 28,344,320 bytes (core rows file 9,367,552; documents 10,948,608 across its per-publication volumes; decomposition 8,028,160) and eaf's core at 258,048, each within page rounding of a recompile from the same estate; the index set costs no more than 3 percent over the unindexed core (measured: 2.3 percent on motor-t).
- Seed transport: the compiled seed zip for motor-t's set measures 4,839,751 bytes (layout study section 7), and a recompile's zip lands within page rounding of it.
- No payload byte stands inside any compiled volume: a census of the volume set finds zero payload rows and zero embedded payload bytes, and every asset the rows name resolves to a content-addressed object beside the files.
- No mounted pack's rows or asset objects stand in a compiled set: a census of the motor-t set finds zero rows and zero named objects belonging to a mounted pack.
- The derivation output verifies against the volumes: every derived count and slice equals the same figure queried from the volumes.
- The ceiling report stands: the verification pass names each volume's size against the 25 MB ceiling for every pack, and no documents volume carries more than its own publication's text.

Gate: `npm run check` green, and `npm run test:roundtrip` green (repo AGENTS.md names the canonical gate and the test scripts; section 5 carries the standing form).

### Leg 2: Client open path (20 to 32 h)

The price composes from the layout study's section 8.1: the base open path at 12 to 18 h, the row-diff sub-leg at 4 to 7 h, the publish machinery at 2 to 3 h, and the migration act at 2 to 4 h. The configuration surface stands inside the base.

Builds:

- The open act reworked (`src/core/packio.ts`, `src/core/store.ts`): the client opens a pack by identity from the configured source, resolving the version pointer (the hub head on Hugging Face; the pointer object on any other source, layout study section 5.2) and pinning the version's full volume hash set in the open handle. The core rows file is read by HTTP ranges; no whole-file fetch stands in any open path. The documents and decomposition volumes attach on demand, resolved only from the handle's pinned hash set and hash-verified at attach; a failed attach fails the requesting face closed and leaves the core session undisturbed. Pack switching closes one version set and opens another. The working-state split lands here: the published volumes are opened read-only, and operator work stands in the local working store keyed by the canonical record's content hash.
- The range-reading engine, a named build item of this leg: a paged SQLite engine over an HTTP range VFS (SQLite WASM carrying a range-request VFS), built in this leg or adopted as a library; the choice is the builder's, and the byte bars in this leg's acceptance are its contract. No such engine stands in the estate today (the standing `src/core/db.ts` constructs its database whole over sql.js), and the study names none; the engine stands inside this leg's base price as part of the open-path rework, stated plainly so the dependency is carried, not assumed. The triggered paged engine (section 4) is the same engine carrying the OPFS access handle in place of the range VFS; its price stands in section 4, not here.
- Slice reads: each display's slice is an indexed query with a limit against the open volumes, over the range-reading engine. Scope is the open pack or one pack id from its mounts closure; a composed slice across the closure is a named query kind with its own result form, never an implicit behavior of an unscoped slice (layout study section 2.2). A display reaching into a mounted pack queries that pack's volumes under its own pack id.
- The row-diff sub-leg (4 to 7 h): `pack-row-diff-v1` build and apply at the layout study's completed specification (its section 2.4): a per-table row diff computed between two database versions sharing a base, its schema version carried and checked first, its table set enumerated by class with working-only tables excluded, deletions as tombstone-flagged entries, per-row apply with each conflict named unapplied, and the two collision rules stated in the artifact (insert against insert; tombstone against edit). A publish riding on an apply proceeds only when the conflict set is empty or the operator accepts the applied set as the publish's content. The standing `tracker-staging-diff-v1` keeps its role as a review artifact for operational state and applies nothing.
- The publish machinery sub-leg (2 to 3 h): publish compiles the working store into a new immutable version (lineage appended), uploads the version's volume files and new asset objects to the configured source under the write credential, runs the completion check (a named sub-act: every volume and asset object the version's identity and asset rows name is confirmed present at the source), and only then moves the pointer. The disciplines per instance (layout study sections 5.2 and 5.3): on Hugging Face, asset objects precede the version in any number of commits, and the version-defining commit (the volume set and the manifest) is created on the expected parent, the base hash the working store's sentinel names; a moved head refuses the publish before it is attempted. On the Vercel Blob store, publishers serialize through the publish lease (a lease object acquired by conditional create, carrying the publisher's identity and a 15 minute expiry the holder refreshes during long uploads); a publisher that cannot acquire the lease does not publish. Publish is idempotent over its working state, keyed by the row-set hash carried in `pack_file`: a retry first resolves the pointer, and where the standing version's lineage parent and row-set hash match, publish returns the standing version under the named already-published result and writes nothing. A losing publisher re-applies its changes as a `pack-row-diff-v1` against the winning version and republishes.
- The migration act sub-leg (2 to 4 h): `migrateWork` (layout study section 2.4). On an open whose version hash differs from the standing working store's sentinel parent, the open returns a migration state: the old store is enumerated, its unpublished change set is computed as a `pack-row-diff-v1` against its base together with its working-only contents, and the change set is named to the operator; the disposition (rebase, hold, discard) is an explicit result of the act, never an implicit overwrite. The held-material age surface rides inside this sub-leg (scale annex section 13.6, the Steam Power transfer): a held working store, and a held local copy, surface their age against the retention bound, so a base about to age past recoverability is loud before it is lost.
- The configuration surface (a named sub-leg, 3 to 5 h, inside this leg's base price): a serving configuration carried by the client, standing in the Settings surface beside Packs (SPEC.md, Shell layout). The configuration record carries a source endpoint (a bucket or CDN base URL), a pack path pattern, an optional bearer token, and the default pack id. It covers source resolution, re-resolution when a signed source URL expires (re-resolution pins the session's content hash through the hub, never the current head), and the fail-closed states for an unreachable or unauthorized source. Defaults: the default source instance is Hugging Face; the Vercel Blob store stands as the second configured instance; the default pack is Motor T. Beside it, the write credential (layout study section 5.4): a separate write-scope token standing in the Settings publish surface, held only by a client that publishes, never in the read configuration and never in the bundle, used only inside the publish act. The delete grant is a third grant, held by the publisher role and scoped to unreferenced objects (leg 3's hygiene act).
- The sample pack opens by the same open act as any pack (its standing is priced in section 3).

Must not break:

- The responsiveness invariant. No population state enters the shell; the shell carries pack identity and status only, and selection is a key the shell carries.
- RP-367. Opening a pack loads that pack's volumes only; a mounted pack's rows are reachable only through its own volumes under its own pack id.
- Token discipline. The read token is a read-scope credential held in the app's local configuration store. It never stands in a pack file and never in the bundle. It is sent to the source's hub or resolution endpoint only, never to a CDN address the resolution returns. The write token stands under its own discipline above.
- Fail-closed identity. A pack the configuration does not name, or a source that refuses, reads as the explicit unconfigured or unauthorized state.

Acceptance, each check failable:

- Cold open plus first slice at motor scale moves on the order of 0.2 MB over HTTP against the 9,367,552 byte core file (measured: open and schema touch 57,344 storage bytes; an item page by location 147,456; plate callouts 192,512; media rows for a plate 122,880). The bar: under 1 MB moved for a cold open plus one display's slice, counted at the network layer. A whole-file request in any open path is a failure on its face (the whole-file floor is the core's 9,367,552 bytes).
- Range semantics hold on both configured instances: a range request at the head of the object and at a deep offset returns 206 with an exact Content-Range (measured on both instances, pack-model study section 7.3). The cache-miss and cache-hit clause is measured for the Vercel Blob instance; Hugging Face cache-state behavior is measured at this leg's gate and recorded there, not claimed from the study.
- Slice latency over the range engine is not a study measure (the study's single-digit millisecond figures are native SQLite on a local file, and its section 7.3 withholds an edge latency figure). The leg's gate measures warm slice latency against the configured source and records it; the review point sets the standing latency threshold from that measure. The byte bar above is this leg's failable latency-side acceptance until then.
- The largest payload (21,374,888 bytes) fetches whole by key as a content-addressed object and hash-verifies against its asset row; no function response stands in the read path.
- Pack switch leaves no residue: after switching, a query against the closed pack's id returns the explicit closed state, and no row of the closed pack stands in any display's slice.
- The configuration record round-trips through the local configuration store (endpoint, path pattern, read token, default pack), and a bundle census finds neither token's value anywhere in the built output and nowhere in any pack file.
- On a signed URL's expiry, the client re-resolves the session's pinned content hash through the hub endpoint and the read completes; the token appears in no request addressed to the CDN.
- Publish: a publish whose named set the completion check cannot confirm whole at the source does not move the pointer. A retry of a completed publish returns the already-published result and writes nothing. Two publishers on the Blob instance serialize on the lease: the second does not publish while the first holds it. A publish against a moved Hugging Face head is refused before the version-defining commit is attempted.
- Migration: opening a new version with unpublished work standing returns the migration state naming the change set, and a held store's age surfaces against the retention bound in that state.

Gate: `npm run check` green, `npm run test:db` green, `npm run test:workstate` green.

### Leg 3: Hosted serving and source hygiene (7 to 12 h)

The price composes from the layout study's section 8.2: hosted serving at 5 to 8 h, source hygiene at 2 to 4 h.

Builds:

- Hosted serving, form B's hosted face (layout study section 4.4): the derived serving set materialized on resolution. A hosted request resolves the pointer; the server materializes the set for the resolved content hash on the first request under it, keyed by that hash, serving the prior set only to requests pinned to the prior hash; a materialization failure returns the named unavailable result for that hash, and the prior population is never served under the new version's name. The set is a stored derivation rebuilt whole from the compiled volumes, carrying the version's hash, never edited and never read as a source. Leg 1 builds the derivation; this leg serves it and repoints the standing router to it. Client surfaces read the volumes by ranges (leg 2), not the set; the set serves the server-rendered surfaces that cannot range-read.
- The server-side source configuration: the server face carries the same source facts as deployment configuration (the standing names are `CARRIAGE_BLOB_BASE_URL` and `DEFAULT_PACK_ID`).
- Carriage retirement on the hosted face: the carriage index derivation (storage key to object URL, scoped by `CARRIAGE_PACK_IDS`) retires; the database's asset rows are the index. The loose slice JSON files retire as a server read path; they stand afterward only as compiler inputs in the pack tree.
- Source hygiene, the garbage pass (2 to 4 h): the `retire` operation applied over the source's unreferenced set under the delete grant (layout study sections 2.5, 5.4, and 5.6), under two protections: retention (a superseded version stands retained for at least 30 days after supersession, and the two most recent superseded versions stand retained regardless of age) and staging (staged and in-flight material younger than 7 days is never collected). The pass refuses a node the pointer or a tag names, a node inside its retention, and a node inside its staging bound. Its cadence is monthly, or a pass riding the publish act's close (scale annex section 13.3).

Must not break:

- No function opens a whole pack file. A serverless function carrying a pack volume in its bundle, or fetching one whole per cold instance, is not a serving form (pack-model study section 7.3, measured against the platform limits: 250 MB bundle cap, 500 MB per-instance scratch discarded with the instance, 4.5 MB non-streamed response cap). The narrowed sub-form, a function range-reading per query, stands only where a source must stay token-gated away from the client, and is not the default form.
- Postgres is untouched: operational state only, optimistic concurrency as standing.
- Derivations are compiler output, verified at publish; the server materializes the compiled set and never derives population figures at request time.

Acceptance, each check failable:

- The publish verification is green: every derived count, hash, and slice in the hosted serving set equals the same figure read from the canonical volumes; a disagreement fails the publish.
- Materialization on resolution: the first request under a new hash materializes that hash's set before any surface serves it; a request pinned to the prior hash reads the prior set; no response serves the prior population under the new version's name; a failed materialization returns the named unavailable result and serves nothing under that hash.
- A code census of the server path finds no read of the loose slice files (`inventory_seed.json`, `work_packages.json`, `mmp_tasks.json`, `vehicle_state.json`, `triage_holds.json`) as a serving path and no carriage index derivation standing.
- No bundle in the hosted build carries a pack volume: a bundle census over the function output finds zero pack volume bytes.
- Hygiene: a planted unreferenced object past its retention is collected by the pass; a planted object inside its retention, inside its staging bound, or named by the pointer stands after the pass.

Gate: `npm run check` green, `npm run build:server` green, `npm run build:hosted` green.

### Leg 4: Offline engine (the standing engine under the ruling; section 4 carries the ruling and the triggered leg)

Interim form (3 to 5 h). Builds:

- sql.js over the whole byte array of a volume, admitted only under the per-volume ceiling (25 MB, layout study section 8.3). The core rows file opens at start; the documents and decomposition volumes load whole at the faces that attach them. The ceiling is enforced by file size before any byte loads: a volume over the ceiling is refused with the explicit over-ceiling state naming the triggered leg (section 4). At adoption scale every standing volume is under the ceiling: motor-t's core at 9,367,552 bytes derives to roughly 0.29 s whole-file load from the study's measured points, its largest publication volume is modelled at about 3 MB (scale annex section 13.2), and motor-scale offline is served, not deferred. The sample pack is not the over-ceiling fallback: its jobs are the two the study names (section 3), and an over-ceiling configured volume reads as the explicit over-ceiling state, nothing opened in its place.
- The pack record is a companion: the volume set stands beside the single-file app or is downloaded into OPFS on first use from the configured source, and the engine reads the local copies. The offline app is the app file plus the pack's volume set; that is the viewer's shape, accepted in the study.

Must not break:

- Offline parity: the same published volume set serves both build targets; no second offline-only pack form is compiled.
- The responsiveness invariant, in its offline form: the shell holds no population state, and slices are queries, never a hydrated population standing in the root.

Acceptance, each check failable:

- Eaf, the sample, and motor-t open offline under the interim engine and serve slices: motor-t's core loads whole and a documents face attaches and loads its publication volume whole. Hash equality splits by the copy's form: a copy downloaded into OPFS hashes equal to the published volume's hash, and a companion volume standing beside the app hashes equal read in place before open.
- The ceiling check fires before load: a planted volume over 25 MB loads zero bytes and reads as the explicit over-ceiling state, and leg 1's ceiling report names it as the triggered leg's firing condition. Warm slice latency on the whole-file engine is measured and recorded at the leg's gate, as in leg 2.

Gate: `npm run check` green, `npm run build` green (the offline-file target), `npm run test:db` green.

### Leg 5: Migration (6 to 10 h)

Builds:

- The four packs (motor-t, eaf, common, generic-structures) compiled by leg 1's compiler into form B volume sets and placed at the configured source, standing as the published form. Mounts stay sibling packs through migration; no pack's compiled set absorbs another's. Form A's and form C's faces are not migration targets: form A derives its rows from the same compiled artifact if its displacement condition ever fires (layout study section 7), and form C is the same volume set bundled (its section 4.3).
- Session extraction: the standing records databases carry a small amount of working state (eaf's carries one session and five lines). Migration extracts those rows into the working store, and the published volumes carry no live session rows.
- Dual carriage for one release: one release compiles both forms from the same inputs, and the volume set is verified against the zips (row counts, payload hashes, slice equivalence). The following release drops the zips, the zip hydrator, and the carriage index: that drop is this leg's closing act, gated after leg 6, because its census runs under leg 6's restated scanners. The migration price (6 to 10 h) is read to include both acts, stated here so the leg's price and its gate agree: this leg carries two review points, at the dual-carriage release and at the drop, and closes at the second.
- The overlay delta form: incremental republication survives as a rows-only overlay file plus new content-addressed asset objects (layout study sections 5.6 and 7.4). The reader resolves a pinned set (the base version's checkpoint plus its delta chain in lineage order), verifies every part's digest on the way, and halts fail-closed on a broken parent link; overlay rows win by key. Payload bytes never stand inside an overlay. A one-row or one-payload change publishes an overlay and its new objects, not the whole transport form.
- The sample pack's authoring rides inside this leg and leg 1 (its price stands in section 2).

Must not break:

- Dual carriage is one release, not a standing dual form: the second release's drop is part of this leg, not a later intention, and the leg does not close until the drop lands.
- The published volumes carry no working state (section 1); extraction is verified, not assumed.
- Mounts stay sibling packs through migration; no pack's compiled set absorbs another's.

Acceptance, each check failable:

- All four packs compile and pass leg 1's verification; the dual-carriage equivalence report is green (counts, hashes, and slice equivalence against the zips, per pack).
- The extracted sessions stand in the working store (eaf's one session and five lines named and counted) and a session census of each published volume set finds zero live session rows.
- The overlay form measures: a one-payload change to motor-t publishes the changed asset object plus a rows-only overlay on the order of the changed rows, against the whole set's 4,839,751 byte seed zip; the reader resolves base plus overlay as one surface, the overlay's row winning on a shared key, and a planted broken parent link halts the resolution fail-closed.
- After the drop release, a build-output census under leg 6's restated scanners finds no records zip, no asset zip, and no carriage index artifact standing. This check is the leg's closing gate and cannot be evidenced earlier; the dual-carriage review point accepts the leg's other checks only.

Gate: `npm run check` green, `npm run test:roundtrip` green.

### Leg 6: Gate and scanner restatement (6 to 8 h)

Builds:

- The pack layout scanner restated to the volume-set form: a pack's published artifact is its volume set with its sources standing in the pack tree; the split zip identity (a records id over database bytes beside an asset id over a carried list) is a finding, a sheet or slice file standing at a serving source is a finding, and a payload byte standing inside a pack file is a finding (layout study section 8.1).
- The carriage-form scanner: a carriage index derivation standing anywhere is a finding, because the database's asset rows are the index. Payload delivery as content-addressed objects named by the asset rows is the passing form.
- The document-weight scanner restated for the bundle: the standing build embeds the starter records zips as base64 in the offline single file (about 25 MB decoded before a face stands, priced in the fundamentals record). That embedding retires with the zip form; its return is a finding.
- Registration follows the repo's one form: legs named in `tools/gate/registry.mjs`, scanners discovered under `tools/gate/scanners/`, the canonical gate the single runner (repo AGENTS.md).

Must not break:

- Zero waivers, zero allowlist padding, zero weakened rules (repo AGENTS.md). A restated scanner that cannot convict the old form is not a restatement.

Acceptance, each check failable:

- A planted two-zip pack fixture (records zip plus asset zip, split identity) fails the restated layout scanner; the four migrated packs pass it.
- A planted slice file standing at a serving source fails the layout scanner, and planted payload bytes inside a pack file fail it.
- A planted carriage-index derivation in a scratch tree fails the carriage-form scanner.
- A planted base64 embedding of a records zip in a scratch offline bundle fails the restated document-weight scanner; the migrated offline bundle passes it.
- `npm run check` is green end to end on the migrated estate.

Gate: `npm run check` itself, green with no waivers.

## 3. The sample pack and the overlay, where they stand

- The sample pack (compiler and migration legs, legs 1 and 5): a real pack compiled from a bounded seed slice (one location tree, its items, plates, a model, a manual), marked `role = 'sample'` in its `pack_file` row, bundled beside the app the way a viewer's example database is bundled. Nothing in its data names itself as an example. It carries the full volume form with real, bounded content in every volume (its documents volume carries real manual text over its bounded slice, its decomposition volume the decomposition of its own population), and the compiler refuses a sample with an empty volume, so the fallback open exercises attach and verification on the real path (layout study section 3.3). Under the motorpool default it is not the first-run face and never the default open. Its two jobs, exactly the study's: the fallback an offline bundle with no configured source opens rather than opening nothing, and the compiler's verification fixture. An over-ceiling configured volume under the interim engine is not a third job; it reads as the explicit over-ceiling state (leg 4).
- The overlay delta (compiler export path, leg 1; reading form and migration, leg 5): incremental republication survives the volume form as a rows-only overlay file plus new content-addressed asset objects, resolved as a pinned set over the base version. It is the only incremental form; republishing the whole volume set for a one-row change is a defect against leg 5's acceptance.

## 4. The engine ruling

The owner ruled on 2026-12-31 (tracker side chat, by option tap): form B with the interim engine, the per-publication documents split carried from the start. The fork this section carried open is closed.

| | Standing form under the ruling |
|---|---|
| Engine | Interim: sql.js whole-file under the 25 MB per-volume ceiling, 3 to 5 h (leg 4) |
| Motor-scale offline | Served at adoption (the core rows file at 9,367,552 bytes) |
| Documents | Per-publication volumes, carried from the start (legs 1 and 2, 2 to 4 h) |
| Total adoption | 57 to 90 h |

The paged engine (SQLite WASM over OPFS, 16 to 24 h) is not cancelled and not in the total: it stands as the triggered leg, and it lands when any standing volume crosses the 25 MB ceiling or when a surface's slice latency convicts the whole-file form (layout study section 8.3). The trigger is a named event with a sensor (leg 1's ceiling report), not a drift. With the documents split carried, the trigger's standing exposure is the core file's own growth, at about 2.7 times headroom over its measured size; the documents class never fires it, because no publication volume approaches the ceiling (the largest is modelled at about 3 MB, scale annex section 13.2). A volume crossing the ceiling before the triggered leg lands reads as the explicit over-ceiling state under leg 4, never as a silent load past the ceiling.

## 5. Builder's working rules

- The gate is the definition of done. Per leg: `npm run check` green and the leg's named test scripts green, with zero waivers and zero allowlist padding. No leg is reported done on a partial gate.
- Generated files are regenerated, never hand-edited: compiled pack files, manifests, and `RELEASE-MANIFEST.json` (regenerated from live builds; the freshness scanner fails closed on stale sizes or digests).
- Frozen checkpoints are not modified, and candidates are not self-promoted (repo AGENTS.md).
- Pack-agnostic code: no pack name stands in code outside `packs/<pack_id>/`. The compiler, the client, and the server name no pack; packs are data and configuration.
- No explanatory prose ships in any surface, and UI text defaults to cut (SPEC.md, Fundamentals). UI separators carry the repo ban: no em-dash, en-dash, middot, or pipe separators in UI text.
- Review points: each leg ends at its gate. The builder presents the leg's delta and its acceptance evidence at the gate; this seat reviews the delta before the next leg proceeds. A leg whose acceptance check fails is not carried into the next leg on a promise. Leg 5 is the named exception in form only: it carries two review points by its own terms (leg 5), closes at the second, and legs that do not depend on its closing act proceed from its first.
- Prices are the layout study's as folded in section 2 (its sections 8 and 13.7). Work the spec does not name is not in the commission; a gap the builder finds is reported at the review point, not filled by invention.

## 6. Review record

Refinement round 1 (2026-12-31): a clean-context reviewer that did not write this spec read it against the study as amended and against the estate. Verdict: stands with convictions. Verified clean: every price and both totals against study sections 5 and 7.5; every headline measure against sections 2 and 7.2; every named module, script, and env name against the estate; the fork's internal consistency; the form (no em-dash or en-dash characters; no prose beyond the working content). Ten convictions, each cured in this spec:

1. Leg 2 depended on a range-reading engine nothing named, built, or priced. Cured: the engine is a named build item of leg 2, its price stated as standing inside the leg's 12 to 18 h, and leg 4's full form is written as the same engine with the OPFS handle.
2. Leg 2's latency acceptance applied native local measures to a network engine. Cured: the millisecond bar is struck; the byte bar stands as the failable acceptance, and warm slice latency is measured at the leg's gate, the review point setting the threshold from the measure.
3. Leg 4's full form carried the same unmeasured latency bar for the OPFS engine. Cured the same way.
4. Leg 2 overstated the Hugging Face range measurement to cache hit and cache miss alike; the study measures cache states for the Blob instance only. Cured: the clause is scoped to Blob, and HF cache-state behavior is measured at the gate.
5. The interim form contradicted itself: an over-ceiling pack both read as the explicit deferred state and opened the sample as fallback, a third sample job the study never names. Cured to the study's form in legs 4, section 3, and section 4: the deferred state stands, and the sample keeps its two named jobs.
6. Leg 3's cold-cost acceptance stated no bar and could not fail. Cured: the check is that the server reads zero bytes of the canonical file to stand its serving set up, with the derivation output's size recorded at publish and no size bar claimed.
7. Leg 6 built three scanner restatements and accepted only two. Cured: the document-weight scanner gains a planted-fixture acceptance.
8. Leg 5 carried the following release's drop inside the migration price without saying so, and its closing acceptance could not be evidenced at the leg's own gate. Cured: the price is stated as read to include the drop, the drop is the leg's closing act gated after leg 6, the leg carries two review points, and section 5 is conformed.
9. Leg 4's hash acceptance assumed the OPFS-download form the same leg makes optional. Cured: the check splits by form (OPFS copy hash; companion file hash read in place).
10. Leg 1's must-not-break placed archetype records as text columns against the schema's archetypes slice table and the leg's own builds. Cured: archetype records stand in the archetypes table in the sentence's restated form.

Amendment (owner direction, 2026-12-31): while the review ran, the owner directed the pack layout to be figured over the full lifecycle, writes as well as reads, under one backend contract with agnostic adapters, and commissioned the pack layout and lifecycle study on it. The storage legs (1, 3, 5) are restated against the contract-and-adapters form in this same landing (header, section 1, legs 1, 3, and 5), with that study cited as the named input fixing their concrete layout. Its verdict folds into this spec on landing and the fold-in is recorded here.

Refinement round 2 (2026-12-31): a second clean-context reviewer verified the cures and the amendment. Verdict: stands, no convictions. All ten round 1 cures verified present in the form this record states, none contradicting the study and none inventing a price or a measure; the storage-leg restatement verified internally consistent (header, section 1, legs 1, 3, and 5), the write path provided for with no concrete write form invented, no other leg impeded, and no standing term of the pack-model study contradicted except under the header's named supersession in favour of the layout study. Prices, totals, the fork, the defaults, the review-point rules, and the form all re-verified clean. The spec stands as written; what it waits on is named in its header and section 4 (the owner's engine ruling) and in its input conditions (the reconciliation lane's one-record estate for leg 1; the layout study's verdict for legs 1, 3, and 5).

Fold-in (2026-12-31): the layout study landed (PACK-LAYOUT-STUDY.md, sections 1 to 13, its scale annex at section 13), the reconciliation lane landed (the one-record estate stands, leg 1's input condition discharged), and the owner ruled on the adoption (tracker side chat, 2026-12-31, by option tap): form B, the interim engine, the per-publication documents split carried, 57 to 90 h. Under the header's supersession rule the study's form B layout folds into this spec and the engine fork closes. What changed, leg by leg:

- Header and section 1: the source of record is restated to the layout study, with the pack-model study standing behind it where the two differ. The published-file invariant is restated as the volume set (core rows file, per-publication documents volumes, decomposition volume), with payload bytes standing as content-addressed asset objects beside the files and never inside them. The contract invariant names the adopted adapter: form B stands, form A is the designated successor under the layout study's section 12 conditions, form C the no-network form. The header's named input reads discharged; no named input is outstanding.
- Leg 1 (13 to 19 h, price held): the compiler emits the volume set, not the combined file. The `payloads` table is struck; the asset set is bound by hash as content-addressed objects with the `assets` rows as their only index. The FTS options land priced inside the leg (the documents index taken at adoption for motor-t; the items trigram index at its named trigger). The seed artifact is a named output, the ceiling report is a verification-pass duty, and the acceptance figures restate to the measured volume sizes (set 28,344,320 bytes; core 9,367,552; documents 10,948,608; decomposition 8,028,160; eaf core 258,048) and the compiled seed zip (4,839,751 bytes), replacing the combined file's size and transport-parity figures. The eaf census restates in object form (307 unique asset objects). The input condition is updated to the landed reconciliation.
- Leg 2 (12 to 18 h to 20 to 32 h): repriced on the layout study's section 8.1 composition (base 12 to 18; row-diff 4 to 7; publish machinery 2 to 3; migration act 2 to 4). The open act resolves the pointer and pins the version's full volume hash set in the handle, attaching volumes from the pinned set only. The publish machinery lands as named builds (the completion check, the expected-parent discipline on Hugging Face, the Blob publish lease, idempotency keyed by the row-set hash), the completed `pack-row-diff-v1` lands as its sub-leg, and `migrateWork` lands as the migration act, carrying the held-material age surface inside its price (the scale annex's Steam Power transfer, its section 13.6). The write credential joins the configuration surface as a separate grant in the Settings publish surface. Acceptance byte bars restate against the 9,367,552 byte core file, and publish and migration acceptances land with their builds.
- Leg 3 (4 to 6 h to 7 to 12 h): rewritten from the Postgres-with-CDN adapter to form B's hosted face. The hosted serving act is the derived serving set materialized on resolution (5 to 8 h, the derivation bridge restated with its trigger), the router repoints to it, and the round 1 cure's zero-bytes acceptance is superseded by the materialization acceptances, because form B's server materializes the set from the file rather than never reading it. The source hygiene sub-leg lands inside the leg (the protected garbage pass, 2 to 4 h, its retention and staging protections and cadence from the study and the annex). The Postgres adapter text stands nowhere in the leg; form A survives in this spec only as section 1's designated successor.
- Leg 4 and section 4 (the fork closed): the interim form is the standing engine (3 to 5 h), restated per volume under the 25 MB ceiling. The full form is not deleted: it stands as the triggered leg (16 to 24 h, outside the total until it fires) with its trigger named (any standing volume crossing the ceiling, or a slice-latency conviction) and its sensor named (leg 1's ceiling report). Motor-scale offline is served at adoption under the interim form; the former deferral of the default pack's offline open is struck, and the sample's two jobs stand unchanged.
- Leg 5 (6 to 10 h, price held): the migration targets restate to the four packs' form B volume sets at the configured source; form A and form C are named as non-targets with their derivation forms stated. The overlay restates as a rows-only overlay file plus new content-addressed asset objects under the catalog resolution form, and its acceptance restates against the seed zip's transport figure with a fail-closed broken-link check added.
- Leg 6 (6 to 8 h, price held): the scanners restate to the split (a sheet or slice file at a serving source and a payload byte inside a pack file are layout findings; the asset rows as the only index is the carriage scanner's passing form), with planted-fixture acceptances for each new finding form.
- Totals: the adoption total restates to 57 to 90 h in section 2 and section 4. The combined-file totals (57 to 85 h full, 44 to 66 h interim) survive nowhere in this spec or in SPEC.md's pack-model item, and neither do the figures of the legs the fold-in repriced or rewrote (the client open path's 12 to 18 h, hosted serving's 4 to 6 h, the paged engine standing as an adoption leg at 16 to 24 h); the held legs' figures stand as their bullets above record (compiler 13 to 19 h, interim engine 3 to 5 h, migration 6 to 10 h, gate restatement 6 to 8 h). The layout study's own totals agree with this spec's: its section 8 carries form B at 55 to 86 h before the annex's sub-leg, and its section 13.7 restates the total to 57 to 90 h with the sub-leg carried.

Consistency pass (2026-12-31): a clean-context reader that did not write the fold-in read SPEC.md's pack-model item, this spec entire, and the layout study's operative sections (the verdict, sections 3.3, 4.2, 5, 7, 8, 11, 12, and 13) against each other, recomputing the price sums itself. Verdict: stands with one conviction, cured in this same landing. Checks clean: the totals and their composition (the section 2 table sums to 57 to 90 h; leg 2 recomposes to 20 to 32 h and leg 3 to 7 to 12 h from their named sub-legs); no operative survival of the combined-file model (no payloads table, no single-file form, no transport-parity figure, no motor-scale offline deferral, no Postgres adapter leg); the fork closed with the paged engine standing as the triggered leg, its triggers and sensor named; SPEC's item in agreement with this spec and the study on the form, the defaults, the engine stance, the split, the total, and the displacement conditions; and every figure this spec cites from the study verified as the study's own. The one conviction: the fold-in entry's totals bullet overclaimed, stating that every leg figure the combined-file totals summed from survives nowhere, where four held figures (compiler, interim engine, migration, gate restatement) stand operatively at their prices. Cured: the bullet is restated above to name what survives nowhere (the old totals and the repriced legs' figures) and what stands (the held figures), and no price, sum, or build content was affected.
