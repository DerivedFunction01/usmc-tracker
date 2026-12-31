# Scene 3D Plan: one model per pack, 2D and 3D as projections of it

Owner's direction (2026-12-30): a 3D model stands built alongside the 2D
SVG maps for both content packs (eaf and motor-t), covering the generic
components and structures: buildings, vehicles, gear: so the hybrid
shell's 3D view and selection focus viewer have a real model to show,
the way Augment3d stands behind the Eos console. This document is the
census and the priced plan. No build work stands in it.

Census basis: origin/dev at 60808f99, read fresh 2026-12-30. Counts are
mechanical (find/glob over the pack trees; spec-to-mesh pairing by the
source's own geometry_ref where one stands, else by file name).

Estimates follow the Estimates passage of the spec's
supervision-rules (spec-driven-starter, docs/supervision-rules.md):
a price per step in the plan file, stated at the scale the work runs,
the plan's duration its wall-clock critical path under the declared
fan-out, and any long estimate naming the class that floors it.

## Census: the headline

The estate is much closer to a scene model than the ruling assumed.
The 3D meshes already exist, verified, for effectively every component
family in both packs; several 2D SVG views are already projected from
those meshes; and the kit already ships a working single-mesh 3D
viewer. What does not exist anywhere is the scene itself: no source
places one component relative to another. The build is composition,
not modeling.

## Census: per pack

### Parametric sources

Two source forms stand, carrying the same substance:

- `.spec.json`: eaf 79, motor-t 19, common 85, generic-structures 32.
  Each describes one component family: dimensions_m (x/y/z with
  tolerance), fidelity_tier, lod, required_subassemblies, grounding,
  basis and dimensional_claim declarations, reference sources.
  Motor-t's carry a coordinate_convention; eaf's sit in cluster
  folders mirroring its asset clusters (containers, bay-06, par-*,
  support-*, mep, interiors, exteriors, major).
- `.param.json`: common 6 (the fasteners), generic-structures 20
  (the structures). Each describes one family parametrically:
  dimensions_m, clearance_m, parameter enums (sizes are parameters,
  never files), sizing and finish variants, and a geometry_ref
  naming the family's OBJ mesh with its sha256 and a mesh
  verification block (vertex/face/group counts, bbox measured
  against the stated dimensions, deltas at or near zero).

Coverage: every eaf spec (79/79) and every motor-t source (19/19)
pairs with a standing mesh. Generic-structures pairs 51/52
(str-shelf-light stands without one). Common's 91 sources pair to
its 91 unique meshes through versioned names and the pack
manifests; 43 pair by exact name, the rest by their manifest
entries: the exact pairing count is a manifest audit away
(see Unpriced).

What no source describes: a footprint in a shared frame, a
placement, a rotation, a neighbour. Dimensions are per family,
in the family's own local coordinates (grounded at y=0 in the
param form's axis convention). Elevations and plans are not in
the sources; they are derived from the meshes (below).

### The meshes

OBJ files standing: eaf 121 files / 79 unique models, motor-t
34 / 13, common 235 / 91, generic-structures 32 / 32. The file
surplus over unique models is LOD and fidelity renditions:
motor-t's bay and yard models stand at lod1/lod2/lod3 beside
their canonical mesh; eaf's large models stand in fidelity
tiers (obj/Q1, Q3A, Q3B: the M31 outer shell and the HMMWV
among them). Generic-structures' param sources mark their
meshes reusable_single_mesh: one mesh serves every sizing
variant of the family.

Mesh carriage into the app already exists. build.mjs embeds
mesh packs (virtual:embedded-meshes-primary / -mt): eaf's
embedded-meshes-v2.1.json carries 31 models; motor-t carries
its seven vehicle archetypes as per-archetype embedded files
(arch-hmmwv-cargo/arm/cmd, arch-jltv, arch-mtvr, arch-trailer,
arch-wrecker) while its combined embedded-meshes-mt.json
stands with zero models at this tip. Motor-t's archetype
records (archetypes.json, 7 archetypes) bind each vehicle
archetype to its mesh and its elevation SVG by cross-pack
reference (common:assets/obj/vehicles/...).

### The generation pipeline

- `packs/motor-t/scripts/project_svg_views.mjs` is the standing
  producer of the motor-t and common-tool SVG views, and it is
  already a projector: every view is drawn from its own model's
  OBJ geometry: the mesh's named groups projected onto the view
  plane (side u=x v=y; front u=z v=y; top u=x v=z), drawn as
  per-group hull paths, wheel groups as circles at their measured
  cluster centers. A view can be re-derived from its mesh at any
  time by re-running the script. Its targets: motor-t vehicle
  views (front/side/top), bay top views, the wash/fuel yard
  sheet, and common tool icons. The remaining yard sheets are
  drawn from stated facts hardcoded in the script (stall size
  and spacing per sheet, as titled constants): the only
  placement-shaped data in the pipeline, standing as code, not
  as a source.
- eaf's 94 SVGs (clusters/<cluster>/, front and top views per
  component) are authored renditions (data-basis
  "provisional_proxy"), not mesh projections. Eaf's meshes and
  eaf's 2D views are two depictions maintained separately:
  the divergence this plan's projection path removes.
- `packs/common/tools/generate_fasteners_svg.py` generates the
  fastener SVGs from the param sources (the generator Lane B's
  prose act cured of its desc/basis emissions).
- `tools/model_fidelity_census.py` is the standing mesh
  instrument: per-model vertex/face/group counts, template-reuse
  detection, and vehicle configuration facts checked against
  public reference forms. A census reports; it does not grade.
- The kit's viewer: `src/ui/media/ModelViewer.tsx` renders the
  embedded meshes with orbit, zoom, pan, preset views (ViewCube),
  an outliner (CadOutliner), explode vectors, group bounds, and
  orthographic SVG paths computed from the same mesh data
  (viewerMath buildOrthoSvgPaths): a single-model viewer,
  standing and stripped of nothing by the UI strip (it is kit).
  `src/core/ports/spatial/useSpatialModels.ts` and
  useSpatialOverlay.ts are its data ports; EgoGraph (kit) renders
  the 1-hop spatial relation graph over the same entities.

### Standing spatial data

- motor-t `bay_yard_scene_contract.json` (schema
  bay-yard-scene-contract-v1): the garage bay's dimensions
  (53.0 x 22.5 m, clear height 7.5 m, bay width bands, depth
  bands) and the motor pool yard's (95.0 x 55.0 m) with its
  seven named zones (MT-LOT-READY, MT-LOT-DEADLINE, MT-LOT-PMCS,
  MT-YD-WASH, MT-YD-FUEL, MT-YD-STAGE, MT-YD-TRAILER). Zone
  names and overall dimensions stand; zone geometry (where a
  zone sits in the yard frame) does not.
- motor-t `vehicle_state.json`: 60 vehicles, each carrying a
  location_zone drawn from the contract's zones plus the bay
  zones MT-BAY-03..07. Zone membership stands; no vehicle
  carries a position inside its zone.
- eaf `fixture_seed.json`: an 8-node location tree
  (LOC-EAF-ROOT, BAY-1, BAY-2, RACK-A, RACK-B, BENCH, OVERFLOW,
  QUAR: a parent/child hierarchy) and every item carrying its
  location id. Membership stands; no location carries geometry.
- motor-t `data/figure-decomposition.json`: the TM figure
  plates decomposed into part rows with 2D anchors (normalized
  boxes on the plate raster): callout geometry on a 2D plate,
  not placement in space. It feeds the datasheet, not the scene.
- Per-family grounding and coordinate conventions stand in the
  sources (above), each in its own local frame.

## The gap, stated plainly

A 3D scene model needs exactly three things no source carries:

1. **A shared frame per place.** The bay, the yard, the EAF
   site: each needs one coordinate frame with its extent. The
   contract gives extents for motor-t's two places and nothing
   for eaf's; no frame exists as a source anywhere.
2. **Placements.** Which family instances stand in which place,
   at what position and rotation. Standing data gives
   membership only (vehicle to zone, item to location). The one
   exception: yard stall grids: stands as constants inside a
   generator script.
3. **A scene source that names the composition.** Nothing
   enumerates "the bay scene = garage shell + these bays'
   equipment at these placements," so neither a 3D view nor a
   projected 2D plan of a *place* (as against a single
   component) can be derived today. The viewer renders one
   model at a time because one model is all any source names.

Everything else a scene needs already stands: the meshes, their
dimensions and verification, the LOD renditions, the projector,
the embedded-mesh carriage, and the viewer.

## The plan

One scene source per pack, built from the same parametric and
component sources the 2D SVGs derive from. The scene source is
a separate file (working name `scene.json`, schema following
the bay-yard-scene-contract-v1 precedent), never an extension
of each family source: placement is a property of the place,
not of the component, and the family sources stay reusable
across packs exactly as the mounts closure keeps them today.
The scene file names, per place: the frame (extent, origin,
axis convention), the zone geometry inside it, and the placed
instances: each a reference to a family source (never a copied
mesh) with a transform (position, rotation; scale only where a
sizing variant does not already carry it).

Component coverage order, per pack: (1) the structures that
frame the places: motor-t's garage shell and yard frame, eaf's
M31 outer shell and bay structures, generic-structures' racks
and shelters as the packs mount them; (2) vehicles: motor-t's
seven archetypes and eaf's HMMWV; (3) gear and components:
the families with standing meshes, placed by their standing
location membership; (4) items with no family mesh (register
small parts, e.g. the M31's brake/valve/sheave items) stand in
the scene as zone-anchored markers at their container's
placement, carrying their record identity and no invented
geometry.

Projection path: the standing projector family grows a scene
mode. project_svg_views (or its sibling scene projector,
same machinery) reads the scene source and emits the place's
2D top view: the 2D map of the place becomes a projection of
the scene, as a component's front/side/top already are
projections of its mesh. The same scene source emits the
scene carriage file (an embedded-meshes variant naming placed
instances) that the viewer's composition step reads. One
source, two projections; a depiction that disagrees with the
other is a projector defect, not a second truth.

### Steps and prices

Shared steps (priced once, serving both packs):

- **P1: Scene schema and validator.** The scene.json schema
  (frame, zones, placed instances, transform form), a
  validator in the fidelity census's form (a census reports:
  every placed ref resolves to a family source, every
  transform sits inside its frame, bbox of the placed mesh at
  its transform inside its zone). Price: 2 h. Basis: one schema
  following a standing precedent (bay-yard-scene-contract-v1)
  and one instrument following a standing instrument
  (model_fidelity_census.py). Class: language-model-bound
  authoring.
- **P2: Scene projection and carriage.** The projector's
  scene mode (place top view from the scene source) and the
  scene carriage emitter (placed instances for the viewer).
  Price: 4 h. Basis: the projector's hull/projection machinery
  and the build's embedded-mesh carriage both stand; the work
  is composition over them, scoped to two emitters. Class:
  language-model-bound authoring.
- **P3: Viewer composition (shell side, named for the
  rebuild's feature order, not a pack step).** ModelViewer's
  successor reads a scene carriage: many placed meshes, the
  standing selection framing its instance (the focus viewer's
  isolate/frame controls over the scene), the ortho path
  builder unchanged. Price: 5 h. Basis: the single-model
  viewer's interaction and rendering machinery stands entire;
  the delta is instancing and selection framing. Class:
  language-model-bound authoring. This step is sequenced by
  the rebuild's one-feature-at-a-time order, not by this plan.

Per pack (the two packs run as parallel lanes):

- **Motor-t M1: Frames and zones.** Scene source for the
  garage bay and the motor pool yard from the standing
  contract: frames from its dimensions, zone geometry for the
  seven yard zones and the five standing bay zones, the yard
  stall grids lifted out of the projector's constants into
  the source (the projector then reads them from there).
  Price: 2.5 h. Basis: dimensions and zone names stand; the
  work is zone geometry over 12 zones plus one constants
  migration. Class: language-model-bound authoring.
- **Motor-t M2: Placements.** The 60 standing vehicles placed
  in their zones (archetype mesh per vehicle record), the
  bay's seven structure families and the yard's two placed in
  the bay/yard frames. Price: 3 h. Basis: 69 placements, each
  a ref plus a transform, membership already recorded in
  vehicle_state.json; density inside a zone follows the
  standing stall facts. Class: language-model-bound authoring.
- **Motor-t M3: Verification (form under V below).** 1 h.
- **EAF E1: Frames and zones.** Scene source for the EAF
  site: frames for the location tree's places (the two bays,
  the overflow yard, the hold cage as places; racks and bench
  as placed structures inside them). No dimensions stand for
  eaf's places in any source; the frames are authored at
  proxy basis from the M31 shell's and the bay structures'
  standing dimensions, and the source declares that basis
  the way the pack's other proxy sources declare theirs.
  Price: 3 h. Basis: 8 locations, 4 place frames; the extra
  half hour over M1 is the absent dimensions. Class:
  language-model-bound authoring.
- **EAF E2: Placements.** The 79 component families placed
  by their standing location membership (fixture_seed items
  resolve to families through the pack's manifests), the M31
  assembly standing as its shell with its meshed subassemblies
  placed, AM-2 and SATS groupings at their locations. Price:
  3.5 h. Basis: 79 family placements, membership recorded;
  the M31 composition is the one genuinely new arrangement.
  Class: language-model-bound authoring.
- **EAF E3: Verification (form under V below).** 1 h.

- **V: Verification form, per pack.** A drawn sample sized
  to the claim: one place per pack (motor-t: the garage bay;
  eaf: Bay 1 with the M31 standing in it) verified three
  ways: the validator's census over the sample (refs,
  transforms, zone containment), the placed meshes' bboxes
  re-measured against their family sources' stated
  dimensions (the mesh_verification form the param sources
  already carry), and the projected 2D top view of the
  sample read against the scene by the critic. The whole
  scene inherits the sample's verdict form; the full
  population is not re-verified place by place. Prices
  stand as M3/E3 above. Class: critic and verification runs.

### Totals

Declared fan-out: three lanes: the shared pipeline lane
(P1, P2), the motor-t lane (M1-M3), the eaf lane (E1-E3);
P3 rides the rebuild's own order afterward.

- Motor-t leg: 6.5 h of lane work (M1 2.5 + M2 3 + M3 1).
- EAF leg: 7.5 h of lane work (E1 3 + E2 3.5 + E3 1).
- Shared leg: 6 h (P1 2 + P2 4), on both packs' critical
  path only as far as P1 (the schema precedes placements;
  P2 can land while placements are authored).
- Plan wall-clock: about 10 h of lane time on the critical
  path (P1, then the longer pack leg, with P2 folded in
  parallel), plus P3's 5 h when the rebuild's order reaches
  the 3D view. Not the serial sum of the steps.

### The road not taken

- **Hand-authored meshes per component.** The estate already
  carries 422 OBJ files (212 unique models) with measured
  verification; the families a scene needs are modeled.
  Re-authoring buys no coverage and repeats the most
  expensive class the pack programme has already paid:
  mesh modeling with verification ran orders of magnitude
  past this plan's whole price (the standing mesh estate is
  the product of multiple full pack waves). Priced as
  rejected: the difference is the entire mesh estate,
  against this plan's composition-only cost.
- **Scenes authored per view (a 2D scene and a 3D scene
  maintained separately).** Cheaper on the first day by
  roughly P2's price (4 h, the shared projector work), and
  buys the divergence eaf already exhibits between its
  authored SVGs and its meshes: two depictions, reconciled
  by hand forever. The recurring reconciliation cost is
  real but not priced here; the one-source form is chosen
  on the programme's one-home-per-fact rule, not on price.

### Unpriced, with what prices it

- **Common's exact spec-to-mesh pairing.** 43 of 91 sources
  pair by exact name; the rest pair through versioned names
  and manifest entries. A manifest pairing audit (a census
  run over common's manifests against its geometry and obj
  trees, under an hour of instrument time) prices the common
  leg of any scene work exactly. Common feeds both packs
  through the mounts closure, so the audit precedes E2/M2
  placements of common families if their counts matter to
  the grade; the placements above are priced on the two
  content packs' own families.
- **Meshes for meshless items.** Whether register small
  parts (the M31's parts rows, fasteners below family
  scale) ever get their own meshes is a coverage decision
  for the owner; the plan carries them as markers. A count
  of meshless items per pack (the same audit form) prices
  the decision.
- **Surveyed placement for eaf.** E1's frames are proxy, as
  the pack's basis declarations already stand. If a later
  ruling wants eaf's places dimensioned like motor-t's
  contract, that is a source-authoring act of M1's size
  (2.5 h) once the dimensions are determined; determining
  them is reference work outside this plan's evidence.
