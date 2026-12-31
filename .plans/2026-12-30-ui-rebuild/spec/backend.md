# Backend Track

This track carries the backend spec entire. The index (`SPEC.md`)
maps it; the build sequence stands in `MASTER-PLAN.md`. The
operative contract text is `archive/PACK-LAYOUT-STUDY.md` section
2; this track states the adopted form normatively and points at
the study for the contract's full specification. The adoption
spec (`archive/PACK-MODEL-ADOPTION.md`) is the master plan's
first unit block in executable form.

## The pack model (adopted Form B)

Adopted (owner ruling, 2026-12-31): Form B, the interim engine,
the per-publication documents split carried. Price 57 to 90 h;
the legs stand in the master plan, Block 1.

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
Upload-driven seeding for asset sets and delta overlays follows
the DAG catalog form: digest-pinned manifests, expected-parent
publication, pinned resolution, fail-closed on a broken link.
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
documents class better at scale; that stands on the record, and
Form B's exposure closes for the split's 2 to 4 h.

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

Contract level only (6): exportPack (B13); the StateStore surface
(B18, whose first specified citizen is the saved-view record; see
the frontend track, Saved views); per-publication documents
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
