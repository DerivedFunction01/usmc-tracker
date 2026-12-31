# Pack Model Adoption Spec

The build commission for the pack model adoption. The source of record is PACK-MODEL-STUDY.md as amended: its section 5 prices the legs, its section 6 states the recommendation, and its section 7 verifies the engine forms against the serverless and offline constraints and governs where it differs from the earlier sections. SPEC.md carries the reconciled pack-model item in Open items; this file is the executable form of that item.

The builder is an external coding agent working in the tracker repo. This seat reviews each leg's delta at the leg's gate before the next leg proceeds (section 5). The engine fork (section 4) is the owner's ruling: this spec carries both forms priced and does not choose.

Named input: the pack layout and lifecycle study (owner-commissioned 2026-12-31) fixes the concrete pack layout, asset placement, and the full-lifecycle write form for the storage legs (legs 1, 3, and 5). Those legs are written against the backend contract and its adapter forms (section 1); where a concrete-layout term below comes from the pack-model study, the layout study's verdict supersedes it on landing and folds into this spec, and the fold-in is recorded in section 6.

## 1. Invariants every leg answers to

- RP-367 isolation. The standing database is the loaded pack's own records only. Mounted packs are sibling files, referenced from `pack_mounts`, never folded into the working pack's file and never merged into its rows.
- The responsiveness invariant (SPEC.md). The shell and navigation hold no population state and derive nothing from the whole population. Each display pulls its own slice by indexed query. Whole-pack client hydration does not return.
- The published file is immutable. One file per pack, extension `.pack.sqlite`, schema `pack-sqlite-v1`, opened read-only. A new version is a new file; no journal, no working copy, no in-place update stands against a published file.
- Working and operational state never stand in the published file. Operator work stands in the local working store, keyed by the pack file's hash; hosted operational state stands in Postgres, which keeps its standing job and holds no pack population.
- Fail-closed identity. An unregistered, missing, or unauthorized pack or source is an explicit state, never a fallback to another pack's rows or another source's bytes.
- Rows versus blobs (study section 3.3). Anything the app filters, joins, counts, searches, or pages is a row. Anything the app fetches whole by key and hands to a renderer is a payload blob. Derivations are compiler work, carried as rows; the viewer never re-derives them from payloads.
- One backend contract, agnostic adapters (owner direction, 2026-12-31). The pack's storage stands under one backend contract, and the serving forms are adapters of that contract, interchangeable: Postgres with CDN, SQLite with CDN, and fully self-contained. No adapter carries its own statement of the population; each reads or derives from the contract's one artifact. The contract covers the full lifecycle, writes as well as reads: updates land against the contract, never against an adapter's private store. The concrete layout (the artifact's form, asset placement inside it, and how an update lands: new compiled version, overlay, or adapter-side write) is the layout study's named question (see the header's named input); the storage legs below are written against the contract and take that verdict as their layout input.

## 2. The legs, in build order

| Leg | Act | Price |
|---|---|---|
| 1 | Compiler | 13 to 19 h |
| 2 | Client open path (the configuration surface stands inside it) | 12 to 18 h |
| 3 | Hosted serving by publish-time derivation | 4 to 6 h |
| 4 | Offline engine: full form, paged (SQLite WASM over OPFS) | 16 to 24 h |
| 4i | Offline engine: interim form, sql.js under a size ceiling (the fork's other branch) | 3 to 5 h |
| 5 | Migration of the four packs, dual carriage for one release | 6 to 10 h |
| 6 | Gate and scanner restatement | 6 to 8 h |

Full adoption: 57 to 85 h. With the interim engine: 44 to 66 h, motor-scale offline deferred until the paged engine lands. The sample pack's authoring rides inside legs 1 and 5 (2 to 3 h of them). Legs 1, 2, 3, 5, and 6 are written once and stand under either ruling; leg 4 is the fork (section 4).

### Leg 1: Compiler (13 to 19 h)

Builds:

- The standing bundle builder (`tools/build-packs.mjs`) gains the production compiler. One compile of a pack's loose estate emits the backend contract's artifact: the pack in the contract's form, from which every adapter (Postgres with CDN, SQLite with CDN, fully self-contained) reads or derives, and no adapter statement of the population stands beside it. In the form the pack-model study fixes, the artifact is its `.pack.sqlite` under schema `pack-sqlite-v1` (study section 3.2); the artifact's concrete layout, including asset placement, is the layout study's named input (header), and this leg's output form folds that verdict in on its landing: the identity and provenance tables (`pack_file` with its `role` column, `pack_lineage`, `pack_mounts` as references only, `provenance_sources`, `source_manuals`), the population and register tables carried whole, the served slices as tables compiled from the loose JSON, `assets` and `media_mappings` as standing, `geometry_models`, `documents` with extracted text as a row, the `payloads` table (one row per unique storage key), `served_derivations`, and the measured index set of study section 3.2. An FTS5 index over document text is a compiler option carried in this leg.
- The derivation output: at publish, the compiler derives the hosted serving set from the compiled file (leg 3's input) and verifies it against the file.
- The export paths: a working copy exports as a new pack file through the compiler, lineage appended; a one-payload change exports as an overlay pack file (leg 5 carries the overlay's reading form).
- The verification pass: row counts and payload hashes checked against the standing manifests at compile time, and the reconciliation census of the input estate reported in full.

Input condition: the reconciled estate. The standing estate states the population three ways (the records database, the inventory seed, the server's slice files); the compiled file is where they become one record. The reconciliation lane now running establishes the one-record estate per pack; this leg's verification pass is the check that the condition holds, and a disagreement between the statements fails the compile rather than resolving silently. The named standing gap the pass must close: eaf carries 161 asset rows in its records database against 317 carried asset entries in its asset manifest, compiling to 307 unique payload rows with every carried entry accounted for.

Must not break:

- RP-367. The compiler writes references into `pack_mounts` and never copies a mounted pack's rows or payloads into the working pack's file. The measured cost of folding stands as the conviction figure: 5,952,636 payload bytes duplicated into motor-t and 6,332,416 into eaf.
- Immutability. The compiler writes a new file beside the estate; it never edits a published pack file.
- The rows-versus-blobs line (section 1). Geometry specs and scene contracts ride as text columns on their owning rows, and archetype records stand in the `archetypes` slice table this leg compiles; neither stands as a payload the viewer must parse into records.

Acceptance, each check failable:

- All four packs (motor-t, eaf, common, generic-structures) compile, and the verification pass is green on each: row counts and payload hashes agree with the standing manifests, with zero unaccounted carried entries.
- File sizes land in the study's measured envelope: motor-t with the index set at 121,339,904 bytes and eaf at 5,943,296 bytes, each within page rounding of a recompile from the same estate; the index set costs no more than 3 percent over the unindexed file (measured: 2.3 percent on motor-t).
- Transport parity: the motor-t file gzipped for carriage weighs within 2 percent of the standing zip pair's 105,596,639 bytes (measured: 106,257,124).
- No mounted pack's payload bytes stand in a compiled file: a payload census of the motor-t file finds zero payload rows whose storage keys belong to a mounted pack.
- The derivation output verifies against the file: every derived count and slice equals the same figure queried from the file.

Gate: `npm run check` green, and `npm run test:roundtrip` green (repo AGENTS.md names the canonical gate and the test scripts; section 5 carries the standing form).

### Leg 2: Client open path (12 to 18 h)

Builds:

- The open act reworked (`src/core/packio.ts`, `src/core/store.ts`): the client opens a pack by identity from the configured source, reading the file by HTTP ranges; no whole-file fetch stands in any open path. Pack switching closes one file and opens another. The working-state split lands here: the published file is opened read-only, and operator work stands in the local working store keyed by the pack file's hash.
- The range-reading engine, a named build item of this leg: a paged SQLite engine over an HTTP range VFS (SQLite WASM carrying a range-request VFS), built in this leg or adopted as a library; the choice is the builder's, and the byte bars in this leg's acceptance are its contract. No such engine stands in the estate today (the standing `src/core/db.ts` constructs its database whole over sql.js), and the study names none; the engine stands inside this leg's 12 to 18 h price as part of the open-path rework the study prices, stated plainly so the dependency is carried, not assumed. Leg 4's full form is the same paged engine carrying the OPFS access handle; leg 4's price carries that integration.
- Slice reads: each display's slice is an indexed query with a limit against the open file, over the range-reading engine. A display reaching into a mounted pack queries that pack's file under its own pack id; the `payloads` table's `pack_id` column makes the multi-file shelf one query surface.
- The configuration surface (a named sub-leg, 3 to 5 h, inside this leg's price): a serving configuration carried by the client, standing in the Settings surface beside Packs (SPEC.md, Shell layout). The configuration record carries a source endpoint (a bucket or CDN base URL), a pack path pattern, an optional bearer token, and the default pack id. It covers source resolution, re-resolution when a signed source URL expires, and the fail-closed states for an unreachable or unauthorized source. Defaults: the default source instance is Hugging Face; the Vercel Blob store stands as the second configured instance; the default pack is Motor T.
- The sample pack opens by the same open act as any pack (its standing is priced in section 3).

Must not break:

- The responsiveness invariant. No population state enters the shell; the shell carries pack identity and status only, and selection is a key the shell carries.
- RP-367. Opening a pack loads that pack's file only; a mounted pack's rows are reachable only through its own file under its own pack id.
- Token discipline. The token is a read-scope credential held in the app's local configuration store. It never stands in the pack file and never in the bundle. It is sent to the source's hub or resolution endpoint only, never to a CDN address the resolution returns.
- Fail-closed identity. A pack the configuration does not name, or a source that refuses, reads as the explicit unconfigured or unauthorized state.

Acceptance, each check failable:

- Cold open plus first slice at motor scale moves on the order of 0.2 MB over HTTP (measured: open and schema touch 57,344 storage bytes; an item page by location 147,456; plate callouts 192,512; media rows for a plate 122,880). The bar: under 1 MB moved for a cold open plus one display's slice, counted at the network layer. A whole-file request in any open path is a failure on its face (the whole-file floor is the file's 121,339,904 bytes).
- Range semantics hold on both configured instances: a range request at the head of the object and at a deep offset returns 206 with an exact Content-Range (measured on both instances, study section 7.3). The cache-miss and cache-hit clause is measured for the Vercel Blob instance; Hugging Face cache-state behavior is measured at this leg's gate and recorded there, not claimed from the study.
- Slice latency over the range engine is not a study measure (the study's single-digit millisecond figures are native SQLite on a local file, and its section 7.3 withholds an edge latency figure). The leg's gate measures warm slice latency against the configured source and records it; the review point sets the standing latency threshold from that measure. The byte bar above is this leg's failable latency-side acceptance until then.
- The largest payload (21,374,888 bytes) fetches whole by key and hash-verifies, delivered as a byte span of the same file; no function response stands in the read path.
- Pack switch leaves no residue: after switching, a query against the closed pack's id returns the explicit closed state, and no row of the closed pack stands in any display's slice.
- The configuration record round-trips through the local configuration store (endpoint, path pattern, token, default pack), and a bundle census finds the token's value nowhere in the built output and nowhere in any pack file.
- On a signed URL's expiry, the client re-resolves through the hub endpoint and the read completes; the token appears in no request addressed to the CDN.

Gate: `npm run check` green, `npm run test:db` green, `npm run test:workstate` green.

### Leg 3: Hosted serving (4 to 6 h)

Builds:

- This leg is the hosted adapter of the backend contract (section 1): the Postgres-with-CDN form. At publish, the hosted serving set is derived from the contract's canonical artifact and verified against it (leg 1 builds the derivation; this leg serves it). The standing server path serves those derivations with its standing per-process bundle cache. Publish-time derivation is the hosted bridge and the accelerator for hot surfaces; the range-read client of leg 2 is the SQLite-with-CDN adapter's read form and the steady-state reader; the fully self-contained form is leg 4's offline bundle. The three are interchangeable forms of the one contract, and none carries its own statement of the population.
- The lifecycle write path, against the contract: hosted work writes as well as reads (updates received at the CDN; inventory sheets and rows added in use). Writes land against the contract, never against this adapter's private store: hosted operational writes stand in Postgres as they stand today, and a published-population update lands in the contract's update form (new compiled version or overlay), whose concrete layout is the layout study's named input (header). This leg builds the serving adapter and takes that verdict as its layout input; it invents no write form of its own.
- The server-side source configuration: the server face carries the same source facts as deployment configuration (the standing names are `CARRIAGE_BLOB_BASE_URL` and `DEFAULT_PACK_ID`).
- Carriage retirement on the hosted face: the carriage index derivation (storage key to object URL, scoped by `CARRIAGE_PACK_IDS`) and the per-payload object-store fetch retire. The loose slice JSON files retire as a server read path; they stand afterward only as compiler inputs in the pack tree.

Must not break:

- No function opens the whole file. A serverless function carrying the pack file in its bundle, or fetching it whole per cold instance, is not a serving form (study section 7.3, measured against the platform limits: 250 MB bundle cap, 500 MB per-instance scratch discarded with the instance, 4.5 MB non-streamed response cap). The narrowed sub-form, a function range-reading per query, stands only where a source must stay token-gated away from the client, and is not the default form.
- Postgres is untouched: operational state only, optimistic concurrency as standing.
- Derivations are compiler output, verified at publish; the server never derives population figures at request time.

Acceptance, each check failable:

- The publish verification is green: every derived count, hash, and slice in the hosted serving set equals the same figure read from the canonical file; a disagreement fails the publish.
- The server reads zero bytes of the canonical pack file to stand its serving set up: it reads the derivation output only, counted at the storage layer at motor scale (the file it never reads stands at 121,339,904 bytes). The derivation output's own byte size is recorded at publish beside the file's size; no size bar is claimed for it, because the study measures none.
- A code census of the server path finds no read of the loose slice files (`inventory_seed.json`, `work_packages.json`, `mmp_tasks.json`, `vehicle_state.json`, `triage_holds.json`) and no carriage index derivation standing.
- No bundle in the hosted build carries a pack file: a bundle census over the function output finds zero `.pack.sqlite` bytes.

Gate: `npm run check` green, `npm run build:server` green, `npm run build:hosted` green.

### Leg 4: Offline engine (the fork; section 4 carries the ruling)

Full form (16 to 24 h). Builds:

- SQLite WASM over OPFS: the paged engine leg 2 builds, carrying the OPFS sync access handle in place of the range VFS. The pack file is a companion file: it stands beside the single-file app or is downloaded into OPFS on first use, and the engine reads it through the access handle, page by page. The offline app is the app file plus the pack file; that is the viewer's shape, accepted in the study.

Interim form (3 to 5 h). Builds:

- sql.js over the whole byte array, admitted only under a size ceiling. The ceiling is enforced by file size before any byte loads: a file over the ceiling is refused with the explicit deferred state. Eaf at 5,943,296 bytes and the sample fit; motor-t at 121,339,904 bytes does not, and motor-scale offline stands deferred until the paged engine lands. The sample pack is not the over-ceiling fallback: its jobs are the two the study names (section 3), and an over-ceiling configured pack reads as the deferred state, nothing opened in its place.

Must not break (either form):

- Offline parity: the same published file serves both build targets; no second offline-only pack form is compiled.
- The responsiveness invariant, in its offline form: the shell holds no population state, and slices are queries, never a hydrated population standing in the root.

Acceptance, each check failable:

- Full form: a cold open at motor scale reads on the order of 0.2 MB from storage, counted at the storage layer (the page economy of study section 7.2), and never the whole file. Hash equality splits by the leg's two admitted forms: a copy downloaded into OPFS hashes equal to the published file's hash, and a companion file standing beside the app hashes equal read in place before open. Warm slice latency on the OPFS engine is not a study measure; the leg's gate measures and records it, as in leg 2.
- Interim form: the ceiling check fires before load (a file over the ceiling loads zero bytes and reads as the explicit deferred state); eaf and the sample open and serve slices under it.

Gate: `npm run check` green, `npm run build` green (the offline-file target), `npm run test:db` green.

### Leg 5: Migration (6 to 10 h)

Builds:

- The four packs (motor-t, eaf, common, generic-structures) compiled by leg 1's compiler and verified, standing as the published form. The migration targets are the contract's forms (section 1): each pack stands in the contract's one artifact, derivable to the Postgres-with-CDN adapter and readable by the SQLite-with-CDN adapter, with no per-adapter population statement created for any pack. The concrete migration targets (the artifact's layout and asset placement per pack) are the layout study's named input (header).
- Session extraction: the standing records databases carry a small amount of working state (eaf's carries one session and five lines). Migration extracts those rows into the working store, and the published files carry no live session rows.
- Dual carriage for one release: one release compiles both forms from the same inputs, and the pack file is verified against the zips (row counts, payload hashes, slice equivalence). The following release drops the zips, the zip hydrator, and the carriage index: that drop is this leg's closing act, gated after leg 6, because its census runs under leg 6's restated scanners. The study's migration price (6 to 10 h) is read to include both acts, stated here so the leg's price and its gate agree: this leg carries two review points, at the dual-carriage release and at the drop, and closes at the second.
- The overlay delta form: the asset-delta export survives as an overlay pack file, a small pack file whose payload and row sets the viewer reads over the base file, overlay rows winning by key. A one-payload change publishes an overlay, not the whole transport form.
- The sample pack's authoring rides inside this leg and leg 1 (its price stands in section 2).

Must not break:

- Dual carriage is one release, not a standing dual form: the second release's drop is part of this leg, not a later intention, and the leg does not close until the drop lands.
- The published files carry no working state (section 1); extraction is verified, not assumed.
- Mounts stay sibling files through migration; no pack's compiled file absorbs another's.

Acceptance, each check failable:

- All four packs compile and pass leg 1's verification; the dual-carriage equivalence report is green (counts, hashes, and slice equivalence against the zips, per pack).
- The extracted sessions stand in the working store (eaf's one session and five lines named and counted) and a session census of each published file finds zero live session rows.
- The overlay form measures: a one-payload change to motor-t publishes an overlay whose size is on the order of the changed payload, against the whole file's 106,257,124 gzip transport bytes; the viewer reads base plus overlay as one surface, the overlay's row winning on a shared key.
- After the drop release, a build-output census under leg 6's restated scanners finds no records zip, no asset zip, and no carriage index artifact standing. This check is the leg's closing gate and cannot be evidenced earlier; the dual-carriage review point accepts the leg's other checks only.

Gate: `npm run check` green, `npm run test:roundtrip` green.

### Leg 6: Gate and scanner restatement (6 to 8 h)

Builds:

- The pack layout scanner restated to the one-file form: a pack's published artifact is its `.pack.sqlite` with its sources standing in the pack tree; the split zip identity (a records id over database bytes beside an asset id over a carried list) is a finding.
- The carriage-form scanner: a carriage index derivation, or per-payload object publishing standing as carriage, is a finding. Payload delivery as byte spans of the published file is the passing form.
- The document-weight scanner restated for the bundle: the standing build embeds the starter records zips as base64 in the offline single file (about 25 MB decoded before a face stands, priced in the fundamentals record). That embedding retires with the zip form; its return is a finding.
- Registration follows the repo's one form: legs named in `tools/gate/registry.mjs`, scanners discovered under `tools/gate/scanners/`, the canonical gate the single runner (repo AGENTS.md).

Must not break:

- Zero waivers, zero allowlist padding, zero weakened rules (repo AGENTS.md). A restated scanner that cannot convict the old form is not a restatement.

Acceptance, each check failable:

- A planted two-zip pack fixture (records zip plus asset zip, split identity) fails the restated layout scanner; the four migrated packs pass it.
- A planted carriage-index derivation in a scratch tree fails the carriage-form scanner.
- A planted base64 embedding of a records zip in a scratch offline bundle fails the restated document-weight scanner; the migrated offline bundle passes it.
- `npm run check` is green end to end on the migrated estate.

Gate: `npm run check` itself, green with no waivers.

## 3. The sample pack and the overlay, where they stand

- The sample pack (compiler and migration legs, legs 1 and 5): a real pack compiled from a bounded seed slice (one location tree, its items, plates, a model, a manual), marked `role = 'sample'` in its `pack_file` row, bundled beside the app the way a viewer's example database is bundled. Nothing in its data names itself as an example. Under the motorpool default it is not the first-run face and never the default open. Its two jobs, exactly the study's (sections 6 and 7.4): the fallback an offline bundle with no configured source opens rather than opening nothing, and the compiler's verification fixture. An over-ceiling configured pack under the interim engine is not a third job; it reads as the explicit deferred state (leg 4).
- The overlay delta (compiler export path, leg 1; reading form and migration, leg 5): incremental publishing survives the one-file form as an overlay pack file read over the base file. It is the only incremental form; republishing the whole file for a one-payload change is a defect against leg 5's acceptance.

## 4. The engine fork, carried open

The owner rules between two forms of leg 4. Every other leg stands identical under either ruling.

| | Full form | Interim form |
|---|---|---|
| Leg 4 | Paged engine, SQLite WASM over OPFS, 16 to 24 h | sql.js whole-file under a size ceiling, 3 to 5 h |
| Motor-scale offline | Served at adoption | Deferred until the paged engine lands |
| Total adoption | 57 to 85 h | 44 to 66 h |

What the interim ruling defers is named, not implied: the default pack is Motor T, and under the interim form the default pack does not open offline; an offline open of it reads as the explicit deferred state, and nothing opens in its place (the sample's jobs are the two in section 3, and this is not one of them). The paged engine remains a priced later leg under the interim ruling, not a cancelled one.

## 5. Builder's working rules

- The gate is the definition of done. Per leg: `npm run check` green and the leg's named test scripts green, with zero waivers and zero allowlist padding. No leg is reported done on a partial gate.
- Generated files are regenerated, never hand-edited: compiled pack files, manifests, and `RELEASE-MANIFEST.json` (regenerated from live builds; the freshness scanner fails closed on stale sizes or digests).
- Frozen checkpoints are not modified, and candidates are not self-promoted (repo AGENTS.md).
- Pack-agnostic code: no pack name stands in code outside `packs/<pack_id>/`. The compiler, the client, and the server name no pack; packs are data and configuration.
- No explanatory prose ships in any surface, and UI text defaults to cut (SPEC.md, Fundamentals). UI separators carry the repo ban: no em-dash, en-dash, middot, or pipe separators in UI text.
- Review points: each leg ends at its gate. The builder presents the leg's delta and its acceptance evidence at the gate; this seat reviews the delta before the next leg proceeds. A leg whose acceptance check fails is not carried into the next leg on a promise. Leg 5 is the named exception in form only: it carries two review points by its own terms (leg 5), closes at the second, and legs that do not depend on its closing act proceed from its first.
- Prices are the study's, restated in section 2. Work the spec does not name is not in the commission; a gap the builder finds is reported at the review point, not filled by invention.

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
