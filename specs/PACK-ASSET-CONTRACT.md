# Pack-Asset Contract

Status: adopted. Adopted on the owner's direction (the pack-organization commission), after review against the standing packs and code on dev. Where the drafting record contradicted the draft, the contract was amended to the record before landing; the amendments stand named in the landing act's record. This contract extends `specs/pack-asset-layout.md` (the adopted layout specification) with the two things that specification does not state: the schemas of the records that bind pack assets, and the organizational law that keeps consumers generic. Where this contract and the layout specification conflict, this contract governs on schema and consumer obligations, and the layout specification governs on placement and naming.

## 0. The governing principle: organization, not code

A pack is organized so that no consumer needs to know any individual asset, pack, class, or file in advance. Every fact a consumer needs is declared in pack data, in one declared home, in the schema this contract states. Code discovers packs, classes, renditions, variants, and references by enumerating those declarations.

Consequences, stated as law:

- No consumer code names a pack id, a class id, a filename, or a per-asset exception. A code path that branches on one is a defect against this contract, whatever it fixes.
- A fact that is true of one asset only is data in that asset's record, never a code branch and never a new top-level schema key invented for that asset.
- An exception to any rule in this contract exists only as a declared exception: an entry in the owning pack's manifest, naming the rule, the files it covers, and its ground. An undeclared exception is a nonconformance, not a form.
- Adding a pack, a class, a rendition role, or a variant axis requires no code change. If it requires one, the organization is wrong, not the code.

## 1. Pack homes and the pack root

Packs stand at `packs/<pack-id>/`, discovered by enumeration of `packs/` directories carrying a `pack-manifest.json`. The standing packs and their roles stand as the layout specification section 1 states (common, generic-structures, eaf, motor-t).

A pack root carries exactly these roles, each under one name in every pack:

| Role | File | Standing |
|---|---|---|
| Pack manifest | `pack-manifest.json` | The pack's single authoritative record (section 6.1) |
| Seed | `inventory_seed.json` or the seed file named in the pack manifest's `files[]` | One seed role per pack, named in the manifest, never discovered by guessing a filename |
| Register lock | `register.lock.json` | Present only where the pack carries a register; its absence is a state, not an error |
| Transport zips | `asset-pack-<pack-id>.zip`, `records-pack-<pack-id>.zip` | Generated from pack content by the act that changes the content; never an asset's home, never edited directly, never served carriage, and standing in no git tree as a served input (section 6.6 states the carriage forms and the zips' homes). The records zip stands only where the pack carries a register; a library pack's transport form is the asset zip alone |
| Asset subtree | `assets/` | The one home of every asset file (section 2) |
| Pack data | `data/` | Records that bind assets and carry no geometry |
| Class manifests | `assets/<class>-manifest.json` | One per class group (section 6.2) |
| Pack machinery | `tools/` or `scripts/` at the pack root | The pack's generator scripts, under one of the two standing names (common carries `tools/`, motor-t carries `scripts/`); the name divergence is named in section 10 |

No other root file is pack content. A second manifest form at the root is a nonconformance: the standing `manifest.json` files duplicate the pack manifest with a divergent key set per pack, and the cure is one record, the pack manifest authoritative, the duplicate generated from it or dropped, per pack at its next asset act. Root files and root data directories a pack needs beyond this table (work packages, archetype records, task records, a register directory, a pack spec directory) are pack data: they are named in the pack manifest's `files[]` with their role, and consumers reach them through that declaration, not through a hardcoded path per pack.

## 2. Folder grammar inside a pack

All asset files stand under `assets/`, grouped per class under each form home, as the layout specification section 2 states:

| Class kind | Home |
|---|---|
| Parametric class | `assets/geometry/<class>/<slug>.param.json`; `assets/obj/<class>/<slug>.obj`; `assets/svg/plan/<class>/<slug>-top.svg`; `assets/svg/elev/<class>/<slug>-elev.svg`; `assets/svg/front/<class>/<slug>-front.svg` where a front rendition stands; `assets/materials/<class>/` for its material libraries |
| QA spec record | `assets/geometry/<class>/<slug>.spec.json`, beside the class's parametric home, never in its place |
| Tool sets | `assets/tools/set-<nn>-<nn>/` |
| Plates and figures | `assets/plates/` |
| Scenes and spatial areas | `assets/<area>/`, with LOD homes inside the area home (section 4) |
| Class manifest | `assets/<class>-manifest.json` |

Rules that bind every pack alike:

- One asset subtree per pack. A second mesh home at pack level (the standing motor-t `meshes/` beside `assets/`) is a nonconformance; its content homes under `assets/` or stands as pack data under `data/`, per its kind, at that pack's next asset act.
- No directory under `packs/` exceeds the directory contract's cap (15 source files, creep band 10). Class-manifest files at a pack's `assets/` root (`assets/<class>-manifest.json`, section 6.2) are that subtree's index, not its content: they stand outside the cap's count inside `packs/`, at any class count, so a pack is never in breach by carrying the classes its own grammar requires it to declare. A class group that would breach it groups by sub-family under its home.
- A folder's name states its class, area, or role from the grammar. No folder is named for a wave, a batch, a date, a checkpoint, or a producing session: provenance is manifest content (section 6), never path content.
- Generated output never stands in a pack. Renders, contact sheets, QA reports, and gate records home outside `packs/`; the layout specification section 12 intake terms state what of a staged set becomes pack content and what stays QA evidence.

## 3. Naming grammar

As the layout specification section 3 states, and binding on intake from any source:

- One grammar: `<prefix>-<kebab-slug>`, lowercase, hyphen-separated. No underscores, no uppercase, no spaces.
- The slug carries identity only. Never filename content: iteration (`_iter-1`), version (`-v2` as a revision marker), level of detail, rendition role outside the stated suffix forms (`-top`, `-elev`, `-front`), size, thread, color, wave, or date.
- Prefixes are declared per class kind in the class manifest at the class's intake (`str-`, `fst-`, `plt-`, `veh-`, `trk-`, `bar-`, `veg-` standing). A class's prefix is the head token of its `family_id`, lowercased: the declared prefix set and the family identities are one set, so a consumer or a gate leg derives the prefix from the family it already reads, and no abbreviated alias of a family head is a prefix. A prefix not declared in a class manifest is not a prefix; new content never improvises one per file. The one measured divergence stands named in section 10 (the eaf exteriors class, placed under `ext-` against its family `EXTERIOR-`); its cure is the rename act named there, not an alias admitted to the set.
- The one standing exception is the common tool register identity (`MT-TOOL-01-GMTK-v1.obj` and kin): a register key carried as filename under the tool-set homes, named in the layout specification section 3 and bound in the common pack manifest's `files[]`. It covers exactly those files and is not a precedent.
- A remade or repaired asset keeps its name. A fix changes bytes and the manifest's hash for the file, never its identity: a corrected asset that lands under a new name is a duplicate, and the old file standing beside it is the duplication defect in its standing form.

## 4. LOD and renditions

- LOD stands in exactly one form: `lod1/`, `lod2/`, `lod3/` directories inside the asset's own home, each holding that home's mesh under the same slug. The home mesh is LOD 0. LOD is directory content, never filename content. A parametric class carries no LOD directories; its levels are parameter values.
- Renditions are declared, never discovered. A class's source (its param record, or its QA spec record until adoption converts it) binds its mesh by path and sha256 and each rendition by role. The rendition set a class carries is exactly what its source declares; a missing rendition is an owed item recorded against the class, not a gap a consumer fills by pattern-matching filenames.
- A rendition role beyond the standing roles is a manifest entry in the class's source, never a new filename convention.
- Where a rendition's own spec content diverges from the asset's record, the divergence stands as a rendition-scoped spec record under section 6.4, bound from the asset's record. A rendition is never described by an unbound copy standing beside it.

## 5. Variants, parameters, color

As the layout specification section 6 states: variants are axes of the class's parametric source, never separate authored meshes. Color is a finish axis resolved through the class's material library. A mesh standing more than once for one class, where the difference is a parameter value (size, thread, color, form variant), is the duplication defect. A single-form class is a decision on record in its class manifest, with its colors declared as material-layer values, per the layout specification sections 7 and 12.

## 6. Schemas

Every JSON record named here carries a `schema` field naming its schema and version. A record whose schema field names a schema this contract does not state is unreadable by contract consumers until the schema is added here. Fields are closed: a record carries the core fields of its schema plus, where the schema provides one, a single declared extension object. A new top-level field invented for one pack or one asset is a schema nonconformance, because it is exactly what forces consumers to cherry-pick.

### 6.1 Pack manifest: `pack-manifest.json`, schema `mos-pack-manifest-v1`

Core fields, present in every pack, with these types and meanings:

| Field | Type | Meaning |
|---|---|---|
| `schema` | string | `mos-pack-manifest-v1` |
| `schema_name` | string | `pack-manifest` |
| `pack_id` | string | The pack's directory name, identical |
| `mos_id` | string | The population the pack serves |
| `display_name` | string | Human name; carries no identity a consumer keys on |
| `short_label` | string | Short display label |
| `pack_namespace` | string | `packs/<pack-id>/` |
| `register_ver` | string | Register version the pack's records stand at; absent only where the pack carries no register, stated by its absence in `counts` |
| `labeling_ver` | string | Labeling version |
| `assets_ver` | string | Asset set version; restated by every asset act |
| `dimensional_claim` | boolean | Whether dimensions are claimed measured |
| `basis` | string | The grading basis of the pack's content |
| `mounts` | array of string | Pack ids this pack may resolve references into; the whole of the cross-pack law (section 7) |
| `capabilities` | object | The five standing booleans: `bom_hierarchy`, `media_assets`, `spatial_models`, `triage_holds`, `work_packages` |
| `counts` | object | `assets`, `assemblies`, `parts`, `manuals`, `figures`, `callouts` as integers; the pack's own population counts, restated by the act that changes them |
| `files[]` | array | The pack manifest's own binding of the files it carries: the pack's asset payload entries, and, in motor-t's standing form, its root records, each as `{path, bytes, sha256}` with paths relative to the pack root. Content bound by a class manifest composes through that class manifest and is not re-bound here (layout specification section 12). A `files[]` entry with no file, or a hash mismatch against the standing file, is a finding; the standing resolution rates are measured in section 10 |
| `source_manuals` | array | Source manuals the pack derives from |
| `created_at` | string | ISO timestamp of the manifest's restatement |
| `extensions` | object | The single home of pack-specific record content, keyed by the extension's declared name |

Standing nonconformance, named: every standing pack manifest carries pack-specific top-level fields outside this table (common one, generic-structures six, eaf fourteen, motor-t seventeen, measured at adoption). That content moves into `extensions` under declared keys, or into the pack data it describes, at each pack's next asset act. Until then it is inert: no consumer may read a top-level field outside this table.

### 6.2 Class manifest: `assets/<class>-manifest.json`

One per class group, in the fastener binding form the standing fastener and structure manifests already share. The class manifests at a pack's `assets/` root are that subtree's index: they stand outside the directory cap's count inside `packs/` (section 2), so a pack's class count is never itself a density breach.

| Field | Type | Meaning |
|---|---|---|
| `schema` | string | The class manifest schema name |
| `pack_id` | string | Owning pack |
| `class` | string | Class group name |
| `generator` | string | The generator that produces the class's meshes from its sources, where one stands |
| `summary` | object | The group's counts |
| `families[]` | array | One entry per family: `{family_id, group, label, dimensions_m, files, mesh_verification}` where `files` binds each standing file by role (`obj`, `param_json`, `svg_top`, `svg_elev`, `svg_front`, `spec_json`, `mtl`) as `{path, bytes, sha256}`, paths relative to `assets/`. A family entry may carry further fields of its class's own form (a fastener's drive and head forms and standard reference, a structure's clearance and containment class, a vehicle's fidelity tier): those are the class form's declared fields, never per-asset inventions |
| `basis` | string | Grading basis |
| `dimensional_claim` | boolean | As in 6.1 |
| `source` | object | Present on intaken classes: the staged set's folder and zip identity the class came from |

Two top-level forms stand. The parametric class manifests (fastener, structures) carry `basis` and `dimensional_claim`; the intaken class manifests (vehicle, barrier, heavy-vehicle, vegetation) carry `source` in their place while their classes stand in the QA spec state, and gain the parametric fields when adoption converts a class. The binding core this contract makes law is the `families[]` form, which every standing specimen shares. A family's rendition set, LOD set, and variant axes are read from its `files` binding and its param record, never from a directory listing pattern.

### 6.3 Parametric source: `<slug>.param.json`

Declares: the class slug and family id; `parameters` with enums and defaults; `sizing_variants` and `finish_variants` over them; `geometry_ref` binding the canonical mesh by path and sha256; `svg_refs` binding each rendition by role to its path under the section 2 homes. Thread and like detail are parameter values, never modelled geometry, where the class's standard states so.

### 6.4 QA spec record: `<slug>.spec.json`

Declares: the class, its dimensions, and its provenance, including its provisional marker where the source is a proxy (in the standing specimens, the `unverified_or_proxy_notes` entry naming `provisional_proxy`). It declares no color, variant, or parameter fields. At adoption a class is either converted to a parametric source or accepted as single-form on record in its class manifest (layout specification section 12).

Rendition-scoped spec records. The home record governs the asset. Where a rendition's spec content genuinely diverges from the home record, the divergence stands as a rendition-scoped record: it homes in the rendition's own home, beside the rendition it describes (an LOD rendition's LOD directory; a role rendition's rendition home), under the asset's slug with the `.spec.json` suffix, and the home record binds it by rendition, so a consumer enumerates it from the home record, never from a directory pattern. A rendition-scoped record declares its scope (the asset and the rendition) and carries the fields it restates; every field it does not restate reads from the home record. A staged per-rendition copy whose content agrees with the home record beyond self-referential fields is a copy, not a record: it does not land. Ground at adoption: the Wave 4 intake maps (exceptions E-1 to E-6 of the intake maps record, `pack-intake-maps-2026-12-24`) measured six staged copies, for three motor-t area assets at lod2 and lod3, whose `required_subassemblies` content diverges per rendition; those six land as rendition-scoped records under this form at that pack's intake act, and the fifty-seven non-diverging per-rendition copies in the same maps stand declined under the sentence above.

### 6.5 Archetype and record bindings

Any record binding a mesh or rendition, in any pack file, uses one of two forms:

- Pack-local: a path relative to the pack root, lawful only for content homed in the same pack.
- Pack-qualified: `"<pack-id>:<path relative to that pack's root>"` in a declared `*_ref` field, lawful only into a pack declared in the referencing pack's `mounts`.

A record binding another pack's mesh by a pack-local path field is a finding. The standing motor-t archetype bindings in the path form, and its generator that regenerates them so, are the named nonconformance this clause cures at the Humvee landing (layout specification section 7).

### 6.6 Carriage and distribution

- Payload identity: a payload's served identity is its sha256, in the member form `<2-hex>/<sha256>.<ext>`. No served address names a payload by its pack path alone. A changed payload is a new object at a new address; the old object is never overwritten. The identity costs no new metadata: the pack manifest's `files[]` and the class manifests already bind every payload's path, bytes, and sha256.
- Hosted face: payload bytes stand in a public object store at `packs/<pack-id>/<2-hex>/<sha256>.<ext>`, under a one-year immutable cache lifetime. Publication covers the motor-t and common packs. The API serves the pack manifests and a per-pack carriage index: for each manifest-carried payload, its storage key, its sha256, and its object URL. The index is a derivation from the manifests' own `files[]` declarations, never a second record. The hosted AssetsAdapter resolves a payload cache-first from the standing IndexedDB cache, fetches per payload from its object address, and verifies sha256 on use through the single hash owner (`src/core/hash.ts`) before the payload stands; a hash mismatch refuses the payload and states the absence. A payload class that is genuinely private stands in a private store behind the same adapter seam: the adapter's contract is the same, the store's visibility is the difference.
- Publication: payloads enter the store only through the pack publication act, never as a build side effect and never through a request-body-capped function. The act computes the delta by hash against the store's standing index, uploads only payloads whose hash is absent, verifies every uploaded object by read-back hash, and then restates the carriage index and the pack's `assets_ver`. A publication based on a stale manifest base is refused. App deployments never publish payloads, and payload publications never deploy the app.
- Static bridge: the hosted build's hash-addressed static carriage (the per-payload files standing in the hosted tree) was the interim served form and stands retired for the published packs at the publication cutover: the deployment carries no payload objects, and the carriage index's object URLs stand absolute against the object store. The same content-addressed paths remain the adapter's fallback form against another carriage home; the adapter's declared forms do not change.
- Standalone faces: the folder form carries a thin `index.html` at the hosted document budget, per-destination chunks beside it, and the packs exploded in place at their content-addressed member paths with `packs/registry.json`; with the folder present, every surface and every payload works with no network, because nothing is fetched. The folder travels as a transport zip and is used exploded. The single-file form carries by the import act: the asset-pack zip the user imports, each payload verified by hash at ingest; the document embeds no documents corpus and no asset payloads. The document weight budgets stand enforced by the gate's document-weight-budget leg, whose constants are the budgets' home; the carriage forms stand enforced by the gate's carriage-form leg.
- `asset-pack-<pack-id>.zip`: transport and archive only. Its members stand content-addressed at `assets/<2-hex>/<sha256>.<ext>`; the zip is a transport form of the pack manifest's `files[]` asset entries, regenerable from them, and carries no identity of its own. No served face fetches it, no served face mounts it whole, and no zip stands in git as a served input. Its homes stand outside git: the Drive Releases home for what the collaborator surface must reach, and the private HF bucket for what only this side and the build consume.
- `records-pack-<pack-id>.zip`: exactly `tracker.db` and `records-manifest.json`, unchanged in role: the records line's working transport between faces. The records manifest declares `pack_kind`, `pack_id` (the pack's content hash identity), `parent_pack_id`, `lineage`, `exporter`, `exported_at`, `population`, `db_file`, `db_sha256`, and the served-data fields the standing specimens carry uniformly (`counts`, `db_bytes`, `served_as_of`, `served_derivations`). Lineage is data in this record; no consumer reconstructs it from filenames.
- Library packs: a pack that carries no register (no `register_ver` in its pack manifest, under section 6.1's absence form) and no seed role is a library pack. Its transport form is the asset zip alone: no records zip stands for it, none is owed, and no `tracker.db` obligation attaches to it, because the records form's substance (a database over a register population, with media mappings and locations) is a working pack's, and a library pack has no population from which such a database could honestly be built. A pack's kind is read from its manifest's declarations, never inferred from a generated file's presence; the pack-completeness classification act has landed in that declared form (section 10 states its standing), so a library pack's asset zip stands generated as a transport form, and its presence changes nothing about the pack's kind or its obligations.

## 7. Cross-pack reference law

As the layout specification section 8 states: an asset stands exactly once, in its home pack; a working pack binds common content by pack-qualified reference resolved through its declared mounts closure, at both selection sites; a copied mesh is the duplication defect whatever its name; a reference into an undeclared pack never resolves; no import-time merge and no pre-merged pseudo-pack.

## 8. Intake of a staged or remade set

A staged set (a graded wave bundle, a candidate set, a remade asset) is intaken under the layout specification section 12 terms, with these organizational additions:

- Intake is a conversion into sections 2, 3, and 6, producing a rename and placement map as a record of the act: for every incoming file, its staged name and path, its contract name and path, and its disposition (placed, replaced in place, declined, QA evidence only). The map is the act's record; an intake with no map is unverifiable and does not land.
- A remade asset replaces its predecessor in place: same contract name and path, new bytes, restated hash in every manifest that binds it, and restated distribution zips, in the same act. The predecessor never stands beside the remake in the pack; its prior state is git history and the staged bundle on Drive, which are the archive.
- A staged file whose name or path violates section 3 or 2 is renamed at intake under the map, never accommodated by a consumer exception and never landed as staged.
- Renders, contact sheets, reports, and gate records in a staged bundle are QA evidence: they home with the QA record, never in `packs/`.
- Counts, `files[]`, and class manifest entries are restated by the intake act, per set, so the composed population a consumer enumerates is the post-intake truth.

## 9. Consumer obligations

- Discover packs by enumerating `packs/` for `pack-manifest.json`; discover a pack's content through its manifest, class manifests, and declared data files. A hardcoded pack list, class list, file list, or path per pack in consumer code is a defect.
- Resolve renditions, LOD levels, variants, and finishes from the binding records (sections 6.2 to 6.4), never from filename patterns or directory guesses.
- Treat an undeclared field, an undeclared prefix, an unbound file, and a reference outside the mounts closure as findings to report, not as cases to handle. Handling them in code is how edge cases accumulate; the cure is always in the pack's organization.
- Where a consumer genuinely cannot proceed on the contract's declarations, the gap is filed against this contract or the pack's manifest, and the declaration is added. The code stays generic.

## 10. Conformance standing

Measured against this contract and the layout specification, at adoption. The per-pack measurement below is the adoption record; it is not the current standing. Current conformance is the pack-layout scanner leg's reading over the tree, last reported whole in the catalog-cure act records (pack-layout PASS, errors 0, notices 7 standing).

- common: conforms on naming and class manifests, and its class-manifest bindings resolve whole (100 of 100). Standing against it: QA evidence inside the pack (`qa/` carries mesh-gate reports and renders, against section 2's rule that generated output never stands in a pack); its pack manifest lacks `short_label`, `mounts`, and `extensions`, carries one pack-specific top-level field (`inventory_row_count`), and does not bind its seed in `files[]`; its `files[]` hashes stand stale on 48 of 96 entries against the standing files.
- generic-structures: conforms on placement and naming. Standing against it: its param sources' `svg_refs` paths in the flat form (none of 38 resolve; layout specification section 10) and its structure manifest's bindings stale in whole (0 of 76 resolve, the svg entries in the same flat form); its pack manifest lacks `register_ver`, `labeling_ver`, `assets_ver`, `mounts`, `capabilities`, `source_manuals`, and `extensions`, carries six pack-specific top-level fields, and states its `counts` in a divergent key set (`assets`, `obj`, `svg`, `json` against section 6.1's six population counts); the structure manifest carries no `pack_id`, `class`, or `generator`; no seed role stands in the pack, and `data/structure-catalog.json` stands unbound in `files[]`; its `files[]` hashes stand stale on 5 of 77 entries. The pack is a library pack under section 6.6: the records zip's absence is lawful, and the asset zip stands generated in the section 6.6 form from the pack manifest's files[] asset entries (the pack-completeness classification act named in section 6.6 has landed, and the zip's presence does not change the pack's kind).
- eaf: pre-grammar asset names (iteration suffixes), the duplicate root `manifest.json`, fourteen pack-specific top-level manifest fields, and area homes outside the class form stand as named nonconformances, with: `register_ver` and `labeling_ver` absent from its pack manifest though a register stands (`register.lock.json`), and `extensions` absent; its `files[]` hashes stale on 153 of 161 entries; its root records undeclared in `files[]` (the seed under the divergent name `fixture_seed.json`, `gate-rules.json`, `work_packages.json`, and four wave reference manifests); an embedded-mesh index under `assets/packs/`; and a root data directory (`specs/`) undeclared. Two intake readings are settled by amendment and stand here as their record: the pack's 21 class manifests at its `assets/` root conform under section 2's index exclusion, at any class count; and its exteriors class stands placed under the prefix `ext-` against its family `EXTERIOR-`, a nonconformance under section 3 whose cure is the eaf exteriors rename act (the class's mesh and QA spec record restated to the `exterior-` form, its class manifest's prefix and file bindings restated, the pack manifest's `files[]` entries restated, and the distribution zip regenerated, in one act riding the pack's next asset act or standing alone), commissioned in the amendment act's record and not performed there.
- motor-t: the same class of nonconformances, plus the second mesh home (`meshes/` and the root embedded-mesh index) and archetype bindings in the pack-local path form for content section 7 of the layout specification moves to common, with: seventeen pack-specific top-level manifest fields and `extensions` absent; its `files[]` hashes stale on 23 of 58 entries; its machinery home named `scripts/` against common's `tools/`; and its root register directory (`register/`) undeclared in `files[]`.

The `files[]` staleness measured above is one class across all four packs: acts changed asset bytes without restating the binding, and section 8's restatement duty is the cure, executed by the act that next restates each pack's manifests.

No cure is taken by this contract. Adoption makes the schemas and the consumer law binding, and each cure rides its owning pack's next asset act, verified there against the restated manifests.
