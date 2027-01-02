# Backend Transfer Study: The Tracker Backend Against the DAG Catalog

Operative form: `spec/backend.md`, The catalog package.

## Verdict

The two backends already share one publish-and-resolution
contract, stated twice: once as the tracker's layout study
section 5.6 (transferred from the edgar-sec catalog's mechanics
in prose) and once as the dag-catalog package's implemented
specification (v0.1.0, built and tagged). The transfer work is
therefore mostly a vocabulary ruling, not a mechanism harvest:
the package's vocabulary governs the publish and resolution
layer of the Form B build, and the build consumes the package
specification instead of re-deriving section 5.6. Of the
tracker mechanisms the package does not already carry, two
transfer with restatement (the Hugging Face expected-parent
commit as a provider publish discipline; the completion check
as the remote provider's publish obligation), two transfer as
consumer-layer conventions (content-hash part naming;
per-publication splitting as relation partitioning), one
transfers as a provider capability candidate (range fetch),
and two do not transfer (the Blob publish lease, against the
package's declared single-writer bucket face; the staging-diff
review form, an operational-state artifact with no catalog
home). The retire and garbage pass cannot transfer as-is: the
package's provider protocol carries no delete primitive.

On the Node question: no npm package exists anywhere in the
estate, and none is needed. The catalog contract is a format
(canonical JSON preimage, SHA-256 identity, a parts / entries /
heads file layout), language-neutral by construction. The
recommendation is format shared, code separate: the tracker
implements the contract in TypeScript inside the already
priced Form B legs, bound by cross-implementation test
vectors, and the compiler lane consumes the Python package
directly by its stated distribution form (a pinned git tag),
where out-of-process consumption is natural. A Node port
published to npm is priced and not recommended: it buys a
second code home for a contract whose value is being one
format, at 10 to 18 h plus standing dual maintenance.

Two corrections to the record this study was commissioned
against. First, the tracker was swept by the dag-catalog
census and classified adjacent only (census,
workhorse-and-sweep.md: manifest-bound assets, no append-only
entries, no parents); it was never censused as a consumer or a
store, and no transfer analysis stood before this study.
Second, `RemoteCatalogRoot` is the edgar-sec engine's class,
recorded in the census evidence (census/edgar-sec.md); it does
not stand in the shipped package, whose provider fetches whole
bytes by relative path. The pruned-fetch candidate below is
therefore the tracker's range-read pattern judged against the
package's provider seam, not a form the package already holds.

## 1. The backend inventory

Each mechanism the tracker backend stands on, its form, where
it stands, and its precision. Standing code is origin/main
e49e7434; spec-only rows stand in the plan folder's backend
track, the adoption spec, and the layout study.

| # | Mechanism | Form | Stands | Precision |
|---|-----------|------|--------|-----------|
| 1 | Records pack carriage: a zip holding pack-manifest.json and tracker.db, read by fflate unzip (packio.ts) | zip | standing code | buildable |
| 2 | Asset pack carriage and asset delta: ingest with per-entry hash refusal, export of the delta set (store.ts) | zip | standing code | buildable |
| 3 | Whole-file database load: tracker.db opened by sql.js in the browser | database | standing code | buildable |
| 4 | Manifest byte bindings: every pack file bound by path, byte size, and SHA-256 in pack-manifest.json and the per-class manifests (1,447 bindings measured estate-wide at the restamp) | manifest (JSON) | standing code and pack data | buildable |
| 5 | Carriage index: content-addressed object URLs, packs/\<pack-id\>/\<2-hex\>/\<sha256\>.\<ext\> against the Blob store's public base, derived from the manifests at read time (server/src/carriage.ts) | bucket / CDN | standing code | buildable |
| 6 | Hosted operational store: Postgres StateStore with CAS put (expected hash or version), audit row per accepted write (server/src/pgStore.ts); production population reads under CARRIAGE_PACK_IDS | database / API | standing code | buildable |
| 7 | Hosted slice API: indexed slice endpoints, composed slices over the mounts closure (server/src/router.ts, packRegistry.ts) | API | standing code | buildable |
| 8 | Working store: writable local database over OPFS keyed by the canonical record's content hash, sentinel carrying lineage in prose form (workstate.ts, store.ts) | database (local) | standing code | buildable |
| 9 | tracker-staging-diff-v1: flat-snapshot review envelope, action REVIEW on every entry, applies nothing (both sync adapters) | file (JSON) | standing code | buildable |
| 10 | Form B volume set: core, per-publication documents, and decomposition SQLite volumes under pack-sqlite-v1, content-hash named, bound in the identity rows | database files at a bucket | spec only (adoption spec, Block 1 U1/U1a) | buildable |
| 11 | Range-read open path: the client reads pack files by HTTP ranges from the configured source; measured on both instances (exact 206, about 0.2 MB moved for a cold open plus a slice at motor scale) | bucket / CDN ranges | verified by measurement (pack model study section 7); spec only, no code | buildable |
| 12 | Form B publish: compile a new immutable version, upload volumes and asset objects, run the completion check over every named object, then move the pointer; HF realizes the pointer as the dataset branch head, Blob as a pointer object | bucket | spec only (layout study sections 2.5, 5.1, 5.2) | contract |
| 13 | Provider-specific publish atomicity: on HF the version-defining commit is created on the sentinel's expected parent (hub commit parentage enforces it); on Blob, publishers serialize through a publish lease (conditional create, 15-minute expiry) or the deployment stands restricted to one named publisher | bucket | spec only (layout study section 5.3) | contract |
| 14 | Catalog form of publish and resolution: digest-pinned node manifests (checkpoint / delta kinds, parents as id plus parent manifest SHA-256, checkpoint anchor, per-relation part descriptors), expected-parent CAS, pinned resolution fail-closed, garbage under retention and staging protections | file / bucket | spec only (layout study section 5.6) | contract |
| 15 | pack-row-diff-v1: per-table row diff between two database versions sharing a base, schema version checked first, deletions as tombstones, conflicts named per row | file (JSON) | spec only (layout study section 2.4); priced inside Block 1 U2 | buildable |
| 16 | Zip seeding: the seed artifact is the compiled database; the zip is its transport (motor-t set 4,839,751 bytes); verification fail-entire before the target serves a row | zip | spec (layout study section 2.7); a loose standing form in the seed scripts | contract |
| 17 | Publish-time derivation: the compiler derives the hosted serving set from the published file at publish; the set is keyed by the file's content hash and is never a source | database / API | spec; the standing loose-slice serving path is its predecessor | contract |
| 18 | Retire and garbage pass: superseded versions retained at least 30 days and among the two most recent; staged material younger than 7 days never collected; monthly cadence or riding a publish's close | bucket | spec only (layout study sections 2.5, 5.6; Block 1 U3) | contract |

## 2. Transfer census: tracker to dag-catalog

Judged mechanism by mechanism against the package as it stands
(src/dag_catalog: provider.py, manifest.py, lineage.py,
file_catalog.py; docs/DAG-CATALOG-SPEC.md). The package's
provider protocol is fetch, put, list, and exists by relative
path, whole bytes; it carries no conditional-put primitive and
no delete primitive, and its bucket face is declared
single-writer (spec, Entries and publish; plan D4).

| Mechanism (inventory #) | Verdict | Ground |
|---|---|---|
| Expected-parent CAS publish (14) | already in the package | publish advances a head by expected-parent compare-and-swap and raises StaleParentError; not a transfer, a shared mechanism (section 3) |
| Pinned resolution, fail-closed lineage (14) | already in the package | walk_lineage verifies every parent digest and fails closed on a missing parent, a mismatch, or a cycle; EntryNotVisibleError covers the head naming an unfetchable entry |
| Per-relation part descriptors with row count (14) | already in the package | PartDescriptor carries path, sha256, byte size, and optional row count and key bounds; the core stores and returns the optional fields without computing them |
| Publish idempotency (12) | already in the package, in its vocabulary | republication of identical content yields the same entry id and is a no-op; the tracker's row-set hash is the logical fingerprint's content (section 3) |
| Completion check before the pointer move (12) | transfers | the core already carries the invariant locally: publish writes parts, then the entry, then the head, and record_entry verifies each part's hash before put and refuses a part already stored with other bytes. The tracker's form is the same invariant at a remote source: enumerate every volume and asset object the version names and confirm each present before the pointer moves. It lands as the remote provider's publish obligation when the first remote provider lands, not as a core change |
| HF expected-parent commit (13) | transfers with restatement | the core's CAS is a check against the head read at publish time under single-writer discipline; the hub's commit parentage enforces the same predicate natively and atomically. The mechanism transfers as the HF provider's publish discipline (the version-defining commit created on the expected parent), named in that provider's adoption act, which the spec already reserves: the first remote provider lands with the first consumer's adoption act and that act names the provider. The core contract does not change |
| Content-hash naming of volumes and objects (10, 5) | transfers with restatement | parts are content-addressed by SHA-256 but stand at consumer-declared paths; the hash is verified at fetch, not carried in the name. The tracker's form (the object's name is its hash, in the standing carriage form packs/\<pack\>/\<2-hex\>/\<sha256\>.\<ext\>) transfers as a named path convention a consumer or provider may adopt for its parts; it buys resolution-by-hash and free deduplication at the source. No core change: the convention is a path discipline over the existing descriptor |
| Per-publication volume splitting (10) | transfers with restatement | splitting a publication set into per-publication volumes is a partitioning of one relation's part set by independently attached unit. The catalog's relations map already names part sets per relation, and the spec assigns relation-layer choices to the consumer. The transfer is the discipline, expressed as relation naming in the consuming system; no core change |
| Zip seeding as a publish input form (16) | transfers with restatement | the package has no archive form: publish takes parts as bytes per relation. What transfers is the seed discipline (a checkpoint entry whose parts arrive as one bundle, verified fail-entire before anything resolves against it), realizable as a consumer-side intake helper that unpacks a bundle into parts and calls publish. The zip itself does not transfer; it is transport, as the tracker's own contract states |
| Range and slice read pattern (11) | transfers with restatement, as a provider capability | the shipped provider fetches whole bytes; the tracker's pattern fetches only the byte ranges a query touches, the pruned-fetch principle at page granularity rather than part granularity. It cannot enter the core contract (resolution semantics are part-granular and provider-agnostic), and the package deliberately did not carry the edgar engine's pruned materialization into the core. It transfers as an optional range-fetch capability on a future remote provider, where a consumer whose parts are database files can read slices without fetching whole parts. Named here as a candidate for the provider the first consumer's adoption act names; not priced as package work in this study |
| Blob publish lease (13) | does not transfer | the lease is a multi-writer serialization device. The package's bucket face is declared single-writer, and the protocol carries no conditional put for a lease to stand on. A deployment that cannot hold single-writer discipline is outside the package's stated form; the lease remains a tracker-side deployment discipline for the Blob instance, recorded there, not a catalog mechanism |
| Staging-diff review form (9) | does not transfer | the catalog is append-only and carries no review artifact; the staging diff is an operational-state form (it diffs flat snapshots of working and operational state and applies nothing). The discipline it embodies, that nothing applies silently and divergence is named, already stands in the core as fail-closed publish and resolution. No mechanism is missing |
| Retire and garbage pass (18) | does not transfer as-is; a protocol extension candidate | the provider protocol has no delete primitive, so no collection pass can stand on it. The retention and staging protections are policy a future delete-bearing provider could carry; naming the extension (a delete primitive plus the two protections as the collection contract) is this study's output, and the package work itself is its own seat's, unpriced here |

## 3. The reverse direction: what the package gives the Form B build

The layout study's section 5.6 restated the edgar catalog's
mechanics in the tracker's vocabulary because, at its writing,
the mechanics had no implemented home the build could cite.
They have one now: dag-catalog v0.1.0, built, gated, and
tagged, with the contract in docs/DAG-CATALOG-SPEC.md. The
Form B build should consume that specification for its publish
and resolution layer instead of re-deriving section 5.6, and
section 5.6 stands as the derivation record.

The overlaps, where the two texts state one mechanism in two
vocabularies, with the governing vocabulary named:

| Mechanism | Tracker vocabulary | Catalog vocabulary | Governs |
|---|---|---|---|
| The published unit | a published version; a node (layout study 5.6) | an entry (checkpoint or delta kind) | catalog |
| The unit's identity | the row-set hash; the sentinel's lineage in prose | manifest_sha256, which is the entry id; the hash preimage is exactly five fields in canonical JSON (kind, parents, relations, logical fingerprint, schema versions) | catalog for identity; the row-set hash survives as the logical fingerprint's content for the population relation |
| The current-version reference | the pointer; the pointer object | the head: heads/\<name\>.json, the single mutable object per head | catalog; the HF branch head and the Blob pointer object stand as provider realizations of a head |
| Publish serialization | expected parent (layout study 5.3, 5.6) | expected-parent compare-and-swap, StaleParentError | catalog (one name; the tracker text already uses it) |
| Whole-version visibility | second readers see whole versions only | a head naming an entry a reader cannot yet fetch fails closed with EntryNotVisibleError; publish order is parts, entry, head | catalog |
| Overlay publication | the overlay delta form (Block 1 U5): a rows-only overlay plus new asset objects, resolved as a pinned set | a delta entry: exactly one parent, relations naming its parts | catalog |
| Part description | the asset row (kind, storage key, SHA-256, byte size, status) | the part descriptor (path, sha256, byte size, optional row count and key bounds) | both stand: the asset row is the database's index inside the pack; the descriptor is the publish layer's form. The compiler (U1) emits descriptors from asset rows |
| Retire and collection | retire; the garbage pass, with retention and staging protections | no counterpart | tracker; the package has no delete primitive (section 2) |

What the build takes from the package as specification,
concretely: the manifest preimage definition and its canonical
JSON form; the entry kinds and the single-parent rule; the
publish order and the fail-closed resolution semantics,
including EntryNotVisibleError; the part descriptor shape,
including the optional row count and key bounds the compiler
already has the facts for. Block 1's U2 publish machinery and
U5 overlay leg are specified against DAG-CATALOG-SPEC.md
(Shape, Identity, Entries and publish, Resolution) at their
build time; nothing in Block 1's price moves for this, because
section 5.6 already priced the same mechanisms from the prose
restatement. The one gap the ruling exposes stands in section
2: the garbage pass has no catalog counterpart, so U3's source
hygiene leg keeps the tracker text as its only specification.

## 4. The Node question

### 4.1 Whether an npm package exists

None exists. The evidence, all three legs read this study:

- Every package.json in the workspace estate is marked
  private (the tracker's own reads name ops-tracker-static-app,
  version 3.37.0-cp048-rc1, private: true; the one scoped name
  in the estate, @workhorse/kit, is likewise private: true),
  or is a scratch default with no publication form. No
  package.json in the estate carries a publishConfig. No
  .npmrc stands in the tracker or the catalog repo.
- The npm registry answers 404 for dag-catalog, usmc-tracker,
  and the scoped candidates under his handles
  (@derivedfunction/dag-catalog, @derivedfunction1/dag-catalog),
  read 2027-01-01.
- His package distribution history is Python-form throughout:
  dag-catalog publishes through tools/packaging/publish.py
  under a publish spec naming TestPyPI and PyPI (owner-run,
  dry run by default), and portable-python carries the same
  form. The catalog's own distribution rule is narrower still:
  consumers pin a git tag, and the PyPI gate (two real
  consumers, or one plus a challenge over the built API, and
  the owner's explicit go) stands unmet.

The recollection, priced: what stands is npm the toolchain.
The tracker is an npm project, its dependencies resolve
through npm, and the Vercel CLI on this machine is fetched
through the npmmirror registry. No published or publishable
npm package stands anywhere in the estate, and no npm account
or scope is provisioned. "Had npm somewhere" is true of the
toolchain and false of a package.

### 4.2 The options, priced

Option 1: a Node port of dag-catalog, published to npm, the
tracker consuming it as a dependency. The port itself is
small in lines (the Python core is four modules) and large in
obligation: the manifest preimage's canonical JSON must hash
identically across languages, the lineage walk's fail-closed
semantics must match case for case, and the test suite ports
with it. Price: 8 to 14 h for the port with its suite and
cross-implementation vectors, plus 2 to 4 h for the npm
publication apparatus in the estate's publish form (account,
scope, a publish tool under a spec, dry run by default), plus
a standing cost no hour figure closes: every contract change
lands twice, in two languages, forever, against the estate's
one-home rule for a shared contract. The browser face is not
the obstacle (a pure TypeScript implementation with a
fetch-based provider runs in the client); the second code
home is.

Option 2: format shared, code separate. The tracker implements
the same contract in TypeScript, specified by
DAG-CATALOG-SPEC.md, with no shared package in either
language. This is not work stacked on Form B: U2 already
prices the publish machinery (2 to 3 h inside leg 2) and U1
the compiler that emits the manifests. What the option adds
is the conformance obligation: shared test vectors (fixed
manifest preimages and part sets whose entry ids both
implementations must reproduce byte-for-byte, and a lineage
fixture both walks must accept and refuse identically),
priced at 2 to 4 h inside Block 1's existing legs. The
estate already works this way across its own process boundary:
the tracker server restates the client pack module's shapes in
its own projection form because the server cannot import the
client module (server/src/carriage.ts), and the shapes agree
by specification, not by shared code.

Option 3: the tracker consumes the Python package
out-of-process. Ruled in, in exactly one place: the compiler
and publish tooling on the author's side, which is build-time
work on his own machines and venues, where a Python process
is natural and the package's stated distribution form (pin a
git tag) is the consumption. That consumption costs nothing
added: it substitutes for re-deriving publish in the bundle
builder's tooling. Ruled out, at any price short of a port:
the browser client, which cannot run the Python package (no
WASM build of it stands, and standing one up is a new
apparatus, not a consumption form), and the hosted server
face, whose platform is Node functions with no standing
Python sidecar form. A client that must verify lineage and
fetch parts in the browser implements the contract where it
runs, which is option 2.

### 4.3 Recommendation

Option 2, with option 3's ruled-in half adopted for the
compiler lane. The deciding facts: the contract's value is
that it is one format with one specification home; the
tracker's build already prices implementing that format where
it runs; the only new price is the conformance vectors at 2 to
4 h; and the package's own PyPI gate states the estate's rule
for publication (real consumers first, publication after), a
rule an npm publication today would invert, there being
exactly one consumer and its need met by the format. The npm
port is revisited only if a second Node-side consumer of the
catalog contract appears; at that point the port's price
stands as priced in option 1 and the publication gate is
argued on two consumers, as the PyPI gate is.

## 5. What this study changes

- MASTER-PLAN Block 1: U2's publish machinery and U5's overlay
  leg take DAG-CATALOG-SPEC.md as their specification for the
  publish and resolution layer (section 3); a conformance-vector
  sub-item at 2 to 4 h stands inside legs 1 and 2. No Block 1
  total moves.
- The backend track: section 5.6 of the layout study stands as
  the derivation record; a pointer sentence in the backend
  track's pack model section, naming the package specification
  as the governing text for publish and resolution, is the
  fold-in this study recommends to the coordinator.
- dag-catalog: no changes. The transfer candidates that touch
  the package (the completion check and the HF discipline as
  provider-adoption content; range fetch as a provider
  capability candidate; the delete primitive as a named
  extension candidate) go to its seat as a handoff with this
  study, for its census and plan to dispose.
