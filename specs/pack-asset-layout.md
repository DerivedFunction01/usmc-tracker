# Pack-Asset Layout Specification

Status: adoption item. Authored under Step 4 of the reconcile-and-frontend-rework plan (adopted 2026-12-23). The owner adopts or amends this specification; scanner enforcement follows adoption and never precedes it (plan Step 4). Until adoption, this document binds nothing and no pack content moves under it.

Scope: every asset file under `packs/`, the references between packs, the built-in material the packs and gate depend on, and the intake of staged candidate asset sets. The specification states the layout as law, measures the standing packs against it in the conformance annex, and names the enforcement legs the gate act adds on adoption.

## 1. Pack homes

| Pack | Home | Role |
|---|---|---|
| common | `packs/common/` | The shared substrate: content common by classification, declared as a mounts target by the working packs. Tool sets, the GMTK kit, fastener classes, generic vehicle classes, site classes. |
| generic-structures | `packs/generic-structures/` | Facility structure classes, parametric, the worked specimen of this specification (section 9). |
| eaf | `packs/eaf/` | Working pack: its own records, instances, and locations; common content bound by reference only. |
| motor-t | `packs/motor-t/` | Working pack: its own records, instances, and locations; common content bound by reference only. |

A pack root carries its `pack-manifest.json` (schema `mos-pack-manifest-v1`), its `manifest.json`, its seed and register files, and its asset subtree. The distribution zips at a pack root (`asset-pack-<pack>.zip`, `records-pack-<pack>.zip`) are generated from the pack's content and restated by the act that changes the content; a zip is never an asset's home.

## 2. Per-class homes inside a pack

All geometry-bearing classes stand under the pack's `assets/` subtree in one form, the form generic-structures and the common fastener classes already stand in:

| Class kind | Home | Contents |
|---|---|---|
| Parametric class (one class, one parametric source) | `assets/geometry/`, `assets/obj/`, `assets/svg/plan/`, `assets/svg/elev/` | The class's `<slug>.param.json` in `geometry/`, its one canonical mesh in `obj/`, its renditions in the two `svg/` homes. Classes share these homes; the slug carries the class identity. |
| Class manifest | `assets/<class>-manifest.json` | One per class group (standing specimens: `assets/structure-manifest.json`, `assets/fastener-manifest.json`), enumerating its families with their file bindings and verification records. |
| Tool sets | `assets/tools/set-<nn>-<nn>/` | Set-grouped tool meshes and renditions, as the common pack's 240 tool files already stand. |
| Kits | The pack root's `kits.json` | A kit is a record set, not a mesh class (standing specimen: the GMTK record in `packs/common/kits.json`, schema `common-kit-library-v1`); its member tools stand in the tool-set homes. |
| Plates and figures | `assets/plates/` | Served figure plates (the motor-t form as it stands). |
| Scenes and spatial areas | `assets/<area>/` | Area meshes and their LOD homes (section 5). |
| Pack data (no geometry) | `data/` | Media mappings, grouped-family shells, spatial overlays: records that bind assets, homed apart from the assets they bind. |

Grouping bound: no directory under `packs/` exceeds the directory contract's cap (15 source files, creep band 10, per the gate's folder-density leg and its band register). A class group that would breach the cap groups by sub-family under its home, as the records branch's class subdirectories do.

## 3. Naming grammar

One grammar for every asset file, stated over the standing specimens:

- A class slug is `<prefix>-<kebab-slug>`: lowercase, hyphen-separated, no underscores, no version suffix, no iteration suffix, no size, no color, no LOD in the slug.
- Prefixes by class kind: `str-` structures, `fst-` fasteners, `plt-` plates. Vehicle, tool, and site classes adopted at intake take a prefix declared in their class manifest at intake; the prefix is part of the grammar from that act, not improvised per file.
- The file set of a parametric class is exactly: `geometry/<slug>.param.json`, `obj/<slug>.obj`, `svg/plan/<slug>-top.svg`, `svg/elev/<slug>-elev.svg`.
- A filename carries identity only. Rendition (plan vs elevation), level of detail, size, thread, and color are never filename content; sections 4 to 6 state where each lives instead.
- Standing exception, named not hidden: the common tool files carry their register identity as filenames (`MT-TOOL-01-GMTK-v1.obj` and kin, 240 files). That identity is a register key, not a layout name, and the files stand as the register's payload under the tool-set homes. The exception covers exactly those files; it is not a precedent for new content.

## 4. The rendition relation lives in the manifest

A class's parametric source binds its files: `geometry_ref` names the mesh by path and sha256, and `svg_refs` names each rendition by role (`top_down`, `front_elevation`), as both standing param forms already do. A rendition that exists is declared in the source; a rendition declared stands in its section 2 home. No consumer discovers renditions by filename pattern: the manifest relation is the only path from a class to its renditions, so a rendition set richer than the plan/elevation pair (a detail plate, a dusk variant) is a manifest entry, never a new filename convention.

## 5. One LOD form

Where levels of detail stand, they stand in exactly one form: `lod1/`, `lod2/`, `lod3/` directories inside the asset's own home, each holding that home's mesh at that level under the same slug. The home mesh itself is LOD 0 (in the contract's terms, the fullest standing level). LOD is directory content, never filename content. A class whose parametric source generates its levels carries no LOD directories: its levels are parameter values (section 6).

## 6. Parameters, variants, and color

Variants are axes of the class's parametric source, never separate authored meshes:

- A form variant is a named value set of the source's parameters (the generic-structures form: `parameters` enums with defaults, `sizing_variants` over them). A variant's mesh is generated from the source by the class's generator; it is not authored, copied, or stored as a second standing mesh beside the canonical one.
- Color is an axis of the same kind. A class's colors stand as `finish_variants` in its parametric source (finish id, material, color tokens), and resolve at render through the material layer: one material library per class group bound into the mesh by `usemtl`, as the tractor-trailer candidate's shared library already stands. A record or view naming an asset in a color names the class, the form, and the finish value.
- A mesh standing more than once for one class, where the difference is a parameter value (size, thread, color, form variant), is the duplication defect. The gate's parametric-duplication leg states this class form already; on adoption it convicts under this specification.
- The generic-structures finish palette (15 finish tokens in `assets/structure-manifest.json`) is the standing color mechanism for structure classes and is incorporated by reference, not restated.

## 7. Vehicle classes and their value sets

Vehicle classes home in the common pack under section 2's parametric form. The staged fleet set, re-run-verified on this side (dimensions as staged and confirmed), with the owner's rulings applied:

| Class | Canonical form | Standing dimensions (m) | Form variants |
|---|---|---|---|
| Midsize sedan | `gov_sedan_midsize` as staged | 4.87 x 1.84 x 1.48 | Single form as staged |
| Compact hatchback | `gov_compact_hatch` as staged | 4.40 x 1.80 x 1.45 | Single form as staged |
| Crew-cab pickup | `gov_pickup_crewcab` as staged | 5.89 x 2.02 x 1.92 | Single form as staged |
| Full-size medium-roof van | `gov_van_cargo_passenger` as staged | 5.53 x 2.07 x 2.48 | Single form as staged |
| Bus | A class with variants | Shuttle as staged: 7.60 x 2.44 x 2.95 | Canonical variant: the long white rectangular coach (owner-attested common form, 2026-12-23). Second variant: the transit shuttle as staged. The coach's dimensions are set when its parametric source is authored; no dimension is stated here, because no measured source carries one. |
| Tractor-trailer group | Three forms as staged | As staged and re-run-verified | Tractor (daycab), trailer dry van 53 ft, trailer flatbed 48 ft. The coupling relation (fifth-wheel and kingpin) is a manifest entry of the group, not a merged mesh. |

Vehicle color value set, each value a finish in the class's source, resolved through the material layer:

| Finish value | Ground |
|---|---|
| Fleet white | The owner's white fleet form; the truck set's material library carries fleet white as a material assignment. |
| Navy | The truck set's material library carries cab navy as a material assignment inside a single mesh. |
| Service green | The owner's service greens, named with the color ruling (2026-12-23 16:07 EST). |
| Service tan | The owner's service tans, named with the same ruling. |

The Humvee exterior stands in the common pack beside the fleet classes, as a vehicle class under this section. Motor T keeps its Humvee records, instances, and locations, and binds the exterior by pack-qualified reference (section 8): what makes a Humvee a Motor T end item is its record, not its shell. The exterior's intake form is owner question OQ-1 below.

Site classes from the staged sets home in the common pack under the same form, their forms as staged and re-run-verified: site control (traffic cone 28 in, traffic drum, Type III barricade, Jersey barrier, chain-link fence panel, barbed-top gate) and site environment (broadleaf shade tree, conifer pine, shrub cluster, scrub tuft patch, terrain berm, rock boulder cluster).

## 8. Cross-pack reference law

- An asset stands exactly once, in its home pack. A working pack that uses a common asset binds it by a pack-qualified reference in a declared `*_ref` field (standing specimen: EAF's archetype shells carrying `archetype_ref: "common:<family_id>"` over all 722 instances), resolved through the mounts closure declared in the working pack's `pack-manifest.json` (`mounts`), at both selection sites, client and server, as the landed migration built them.
- A mesh file copied into a working pack is the duplication defect, whatever its name. Renaming a copy does not cure it; the byte identity is the fact, and the reference is the only lawful form.
- A reference into a pack the referencing pack does not declare in its mounts never resolves. The closure is the whole of the law: no import-time merge, no pre-merged pseudo-pack, state and storage keys stay pack-scoped.

## 9. Fasteners: the contract clause re-read

The contract's fastener ban (`lod_0_to_3_fastener_ban` in `specs/contract.json`; `specs/invariants.md`: spatial meshes under a working pack omit tiny fasteners at LOD 0 to 3) binds in-assembly omission: a working pack's spatial mesh does not model the fasteners inside its assemblies at those levels. Under the owner's ruling of 2026-12-23 15:03 EST, the ban binds duplication, not existence: it does not forbid the fastener class's own canonical meshes. Those stand in the common pack, exactly one per class, under sections 2 and 3, their variants generated from the parametric source:

| Class | Standard form | Parameter axes (values in the class's source) |
|---|---|---|
| FST-FLAT-SLOT | ISO 2009, flat countersunk, slotted | nominal diameter, length under head, thread pitch |
| FST-PAN-PHIL | ISO 7045, pan head, Phillips | nominal diameter, length under head, Phillips size, thread pitch |
| FST-HEX-BOLT | ISO 4014, hex head, washer face | nominal diameter, length, thread pitch |
| FST-SOCK-CAP | ISO 4762, socket head cap | nominal diameter, length, thread pitch |
| FST-BUTN-TORX | ISO 7380, button head, Torx | nominal diameter, length, thread pitch |
| FST-HEX-NUT | ISO 4032, hex nut (the one class with no shank) | nominal diameter, thread pitch |

Thread is a parameter on every class, never modelled geometry, as the standing sources state. A seventh class authored under the same form classifies and homes without a specification amendment: the table enumerates the standing classes, the form governs new ones.

## 10. Generic-structures: the worked specimen, and its spec re-homed

Generic-structures is the specimen this specification generalizes: 19 families standing in the section 2 form, each family's param source binding its mesh and renditions, the whole bound again by `assets/structure-manifest.json`. Its regularity was produced by a catalog standing outside the repo; a layout whose producing spec stands outside the tree is unenforceable inside it, so:

- The catalog (GENERIC-STRUCTURES-CATALOG-2026-12-22) is re-homed into the tree at `specs/generic-structures-catalog.md`, and the structure-manifest's `source_spec` pointer is restated to that path in the same act.
- The catalog currently stands as a divergent pair (two copies at different bytes, 42,293 B and 22,984 B, both on Drive). The re-home cannot take either silently: the reconciliation of the pair is the re-home act's first step, under owner question OQ-2.
- Measured nonconformance in the specimen itself: the families' param sources state `svg_refs` paths in a flat `svg/` form the tree does not use, while the files stand in `svg/plan/` and `svg/elev/`. The tree's form governs (it is the form both standing packs' files and the common sources use); the generic-structures refs are restated to it at that pack's next asset act. This specification moves nothing.

## 11. Built-ins: one declared home each

Built-in material (vendored, synced, or starter-derived) carries one declared home and a provenance or sync rule naming it. Placement is enforced after adoption (section 13); scattered, duplicated, or unnamed-home built-in material is a census finding of the same class as a misplaced pack asset.

| Built-in class | Declared home | Provenance / sync rule |
|---|---|---|
| SDS scanner bundle | `scripts/gates/sds_bundle/` | Vendored snapshot of the starter's bundle. Refreshed from the starter as a snapshot (standing specimen: the path_discipline refresh from starter f59715b); never patched downstream. Its end state is the registry's named form (a JS sync, per `port-sds-bundle`), which replaces this home when it lands. |
| Synced skills | `skills/` (18 standing) | The spec sync registry's carrier set; landings at the spec sync down in the same act. No skill file is authored in this repo. |
| Asset QA instrument | `skills/asset_modeling_qa/` | A synced skill like the others; the mesh gate it carries is the intake instrument (section 12). |
| Gate scanner data | `tools/gate/scanners/data/` | Data the discovered scanners read (line-cap constants, directory contract), homed with the scanners that own it. |
| Seed and fixture data | The owning pack's root and `data/` homes | Each pack's seed files stand named in its `pack-manifest.json`; fixture data for a pack homes in that pack, under one name per role. No fixture or seed file stands outside a declared pack or gate home. |

## 12. Candidate intake form

A staged candidate set is intaken per set, in queue order, on these terms. Intake converts a staged set into pack content under this specification; it is not a copy of the staged folder.

What a set must carry to be intaken:

1. Per asset: the mesh, its material library, its SVG rendition or renditions, and a spec record declaring the asset's class, dimensions, and provenance. A provenance flag (the staged sets carry `provisional_proxy`) stands on the asset's record until a measured source replaces it; intake does not launder the flag.
2. The set's notes and gate report, which are QA evidence. They home in the QA record, never in `packs/`: renders, contact sheets, and notes are not pack content.
3. This side's re-run under the cured in-tree mesh gate, settling the set's QA claims. Self-grading settles nothing; a set whose re-run stands stands intaken-ready, and a set that fails returns as a priced cure or a declined candidate, on the record.

The conversion each asset undergoes at intake:

- Its slug is restated in section 3's grammar, with its class prefix declared in the class manifest.
- Its spec record becomes either a parametric source in section 2's form (parametric sourcing: the class gains a `.param.json` and its generator, and variants and colors become axes) or a declared single-form acceptance: the form stands as one canonical mesh, its colors declared as material-layer values in its record, the acceptance stated in the class manifest so the form's singleness is a decision on record, not an absence. The tractor-trailer set as staged prices exactly this choice per form: its color half already stands in the material layer; its parametric half is absent.
- Its single staged SVG becomes the plan/elevation rendition pair, or the rendition set it carries is declared in the manifest under section 4. A rendition is never invented at intake to fill the pair; a set carrying one rendition intakes with one declared rendition.
- Its counts and manifest entries are restated on landing, per set, in the standing form.

## 13. Enforcement on adoption

Enforcement lands in the gate act's tail, in the reorganized gate's registry form, and only after adoption:

- A discovered JS scanner, `tools/gate/scanners/pack-layout.mjs`, family `pack-layout`, carrying: class-home placement (every asset file under a section 2 home), naming grammar (section 3, including the filename bans), LOD form (section 5), rendition-in-manifest (every rendition on disk declared in its class source, every declared rendition on disk), reference-not-copy (byte identity of any mesh across two packs is a finding, whatever its name), built-in placement (section 11's homes), and the directory cap inside `packs/`.
- The standing `parametric-duplication.mjs` (family `pack-suite`) carries section 6's convictions: it reads each class's own source and convicts a second mesh whose difference is a parameter value, color included.
- The standing pack-suite legs keep their scopes: `pack-constraints` (the CB-0 copy, 19 checks) on pack content rules, `pack-isolation` and the pack-names derivation on the reference law's machinery side. No leg is added to the Python carried set; the layout scanner is authored in JS in the one home, like every post-reorganization scanner.
- The scanner is challenged against the standing packs' measured layout (the conformance annex) before it is switched on: a leg that convicts a standing pack on a form this specification itself records as an exception is a scanner defect, cured in the scanner, not in the pack.

## Conformance annex: the standing packs measured against this specification

- **common**: conforms. Fastener classes and tool sets stand in the section 2 form with their manifests; the GMTK kit stands as a root record set; mounts declared by both working packs; 96 tool assets stand exactly once. Its distribution zips are generated copies, as section 1 provides.
- **generic-structures**: conforms except its param sources' `svg_refs` paths, measured in section 10; cure stated there, riding that pack's next asset act.
- **eaf**: its asset content predates the grammar. Clusters stand with LOD directories in the section 5 form in part (`q3c` families), and in part under area homes (`q4` par groups); filename suffix forms outside the grammar stand in its older content. No cure is taken by this specification: each nonconformance is cured at the pack's next asset act, which re-verifies the manifest hashes a rename invalidates, or stands as a named exception in that act's record.
- **motor-t**: the same standing, in its own forms: LOD directories at area level (`assets/yard/lod1` to `lod3`), iteration and detail suffixes in filenames (`_iter-1`, `_detail`), meshes split between `assets/` and `meshes/` (the archetype meshes). The two mesh homes are the pack's measured nonconformance against section 2; their consolidation is an asset act of that pack, priced when taken, not a consequence of adoption.

Adoption therefore changes no standing file. It makes the layout law, opens intake, and commissions the enforcement scanner; every cure of a standing nonconformance rides its owning pack's next act, priced there.

## Owner questions

- **OQ-1, the Humvee exterior's intake form.** No parametric source stands behind the standing Humvee archetypes (archetype records in `packs/motor-t/meshes/`, meshes embedded), so the exterior's move to common is either a parametric sourcing or a declared single-form acceptance under section 12. Recommendation: single-form acceptance at intake, its colors declared as material-layer values; parametric sourcing priced separately if a variant need is ever proven. The move itself, and Motor T's reference binding, are unaffected by the choice.
- **OQ-2, the generic-structures catalog reconciliation.** The re-home (section 10) must first reconcile the divergent pair. Recommendation: reconcile against the structure-manifest's own summary (35 catalog families, the batch's coverage counts), which is the only in-tree witness to what was actually built; where the manifest is silent, the fuller text governs, and the reconciliation is stated on the re-home act's face rather than absorbed.
- **OQ-3, standing filename cures in eaf and motor-t.** Whether the suffix and mesh-home nonconformances are cured as a standalone rename act or ride each pack's next asset act. Recommendation: ride the next asset act per pack. A rename invalidates manifest hashes and reference paths; landing it with the act that re-verifies them keeps one verification per cure, and adoption alone strands nothing, since the annex records the nonconformances by name in the meantime.
