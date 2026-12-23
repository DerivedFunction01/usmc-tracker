# Motor T Model Fidelity Census — 2026-12-23

The census of every rendered model the Motor T (motor pool) pack presents,
taken over the promoted checkpoint-025 tree (origin main 82ad150, G-C4
v3.19.0) as served on the deployed face (the tree's dist-hosted asset copy
is byte-identical to the pack's asset tree, verified by recursive diff in
this act). Owner direction, 2026-12-23 ~00:18 EST: "The rendered models
for some of them are also lazy placeholders. How did the challenger /
analysis miss them?" The first sentence is convicted below, at a scale
larger than "some". The second is answered in section 5: the miss is an
instrument gap, named as one, with the cure filed as RP-258.

## 1. Headline

The pack carries 147 asset files: 64 OBJ models and 83 SVG views. The
census classifies every one.

| Class | Count | Form |
|---|---|---|
| Vehicle archetype meshes (OBJ) | 7 | One parametric template: three cuboids (chassis, cab, hood) and four octagonal-prism wheels; 88 vertices / 58 faces for five of the seven, the variants and vehicle families distinguished by scale parameters and header text only |
| Tool models (OBJ) | 48 | One cuboid each: 8 vertices, 6 faces, 1 object, for all 48, across twelve unlike product classes |
| Bay models (OBJ) | 7 | Six single cuboids; the garage shell five cuboids |
| Yard models (OBJ) | 2 | One cuboid; two cuboids |
| SVG views | 83 | Nine distinct drawing skeletons under all 83 files, once titles, label text, and fill color are stripped |
| Inventory rows carrying any model | 60 of 612 | The 54 vehicle rows and 6 trailer rows, all served by the seven archetype meshes; the remaining 552 rows (all Class IX parts, SL-3 / BII, tools, POL, TMDE) carry no model keyed to the row |

No model in the pack is a decomposed model of the thing it names. No
model's geometry distinguishes the named thing from a generic member of
its class, with the single partial exception of the garage shell (five
cuboids: slab and four walls) and the yard frame (two cuboids). Two
vehicle models are geometrically false against the named thing, not
merely plain (section 2). The pack's own metadata declares the standing:
the manifest carries basis "proxy" and dimensional_claim: false, and
every OBJ header carries the same declaration. That declaration stands
in the pack's manifests and file headers, one layer below the face; no
surface in the pack serves it beside the model it describes, and no
standing instrument read it as a claim. The stand-in rule governs the
rest: a proxy's existence is no defect; the pack presents these files as
the vehicles', tools', and bays' models, under the products' own names
and spec-sheet data, and at that presentation the fidelity is the
defect.

The same programme's EAF pack carries the contrast: its HMMWV (M998,
iter-3) stands at 1,408 vertices, 924 faces, 15 objects; its M31 at
4,668 vertices, 2,892 faces, 34 objects; its MTVR MK23 at 780 vertices,
870 faces. Modeled fidelity exists in this programme, in the sibling
pack, at one to two orders of magnitude above everything censused here.
The Motor T pack's form is a per-pack condition, not a programme limit.

## 2. Vehicle archetype meshes (7)

One generator template (packs/motor-t/scripts/motor_t_assets.py, an
ObjBuilder emitting boxes and wheel prisms) produces all seven. Each
file's own header reads "LOD 0 reference proxy" and "LOD 0-1 proxy
silhouette (fastener-free, dimensional_claim: false)". The embedded
runtime copy (embedded-meshes-mt.json, model_count 7) carries the same
seven geometries.

| Model | Purports to be | Vertices / faces / objects | Bounding box (m) | What it actually is |
|---|---|---|---|---|
| hmmwv_m1151_iter-1.obj | AM General M1151A1 armament carrier | 88 / 58 / 7 (chassis, cab, hood, 4 wheels) | 2.43 x 4.54 x 1.84 | The template. No turret, weapons station, armament ring, or cargo bed stands in the geometry; the armament variant is distinguished from the cargo variant by a 0.04 m cab-height parameter and its header |
| hmmwv_m1152_iter-1.obj | AM General M1152A1 cargo | 88 / 58 / 7, same object names | 2.43 x 4.54 x 1.80 | The template. No cargo bed, troop seats, or tailgate; the bed the variant exists for is the chassis cuboid's top face |
| hmmwv_m1165_iter-1.obj | AM General M1165A1 command / utility | 88 / 58 / 7, same object names | 2.33 x 4.54 x 1.80 | The template at a 0.09 m narrower width parameter |
| jltv_m1279_iter-1.obj | Oshkosh JLTV M1279 | 88 / 58 / 7, same object names | 2.59 x 5.72 x 2.19 | The HMMWV template scaled. The JLTV's cab-forward armored form, its distinguishing silhouette against every other vehicle in the pack, stands nowhere in the geometry |
| mtvr_mk23_iter-1.obj | Oshkosh MTVR MK23 7-ton cargo (archetype also serves MK25 / MK27) | 88 / 58 / 7, same object names | 2.59 x 7.35 x 2.73 | The template scaled, with four wheels. The named vehicle is a 6x6: six wheels, three axles. The model carries two axles. Geometrically false against the named thing |
| mtvr_mk36_wrecker_iter-1.obj | Oshkosh MTVR MK36 7-ton wrecker | 96 / 64 / 8 (template plus one "boom" cuboid) | 2.59 x 8.65 x 3.41 | The template plus one box named boom, with four wheels. The named vehicle is a 6x6 with a rotating recovery crane; four wheels and a static box stand in its place. Geometrically false against the named thing |
| m1102_trailer_iter-1.obj | M1102 tactical cargo trailer (archetype also serves M105) | 80 / 52 / 6 (chassis, "cab", 4 wheels) | 2.26 x 3.08 x 1.49 | The template minus the hood, retaining an object named cab, with four wheels. The named thing is a single-axle trailer: two wheels, a bed, a lunette. It has no cab and does not carry four wheels. Geometrically false against the named thing |

Reuse, measured: the five 88-vertex files share identical vertex, face,
and object counts and identical object names; pairwise, their geometries
are one template under per-file scale parameters (the HMMWV three within
0.10 m of each other on every axis). One archetype serves three named
variants in two cases (ARCH-MTVR for MK23 / MK25 / MK27; ARCH-TRAILER
for M1102 / M105; ARCH-JLTV for M1278 / M1279 / M1280), so ten named
vehicles stand on seven files and one template. No group in any vehicle
mesh names a part the pack's own lookup cites: the groups are chassis,
cab, hood, and four wheels, whole. There is no control arm, ball joint,
or any suspension, steering, or drivetrain part in any mesh, which is
the geometric ground under MT-01's standing finding (no figure
decomposition) stated at its full depth: the decomposition is absent
because the parts are absent.

## 3. Tool models (48)

All 48 files are one cuboid: 8 vertices, 6 faces, 1 object, the object
named for the tool. Within a class, variants v1 to v4 differ by a small
length increment only (for example the GMTK case at 0.644 / 0.670 /
0.696 / 0.722 m), so the pack's 48 tool models are twelve cuboids at
four sizes each. Each header names a real commercial product and reads
"(parametric LOD 0)" with the same proxy declaration.

| Files | Named product | Cuboid (m) | The named thing's distinguishing form, absent |
|---|---|---|---|
| MT-TOOL-01..04 (GMTK) | GMTK case | 0.64-0.72 x 0.45 x 0.35 | A lidded case: no lid split, handle, or latch |
| MT-TOOL-05..08 (TW50) | Snap-on ATECH3FR250B torque wrench | 0.57-0.64 x 0.05 x 0.04 | A wrench: a bar, head, and handle in one slab |
| MT-TOOL-09..12 (TW38) | Snap-on ATECH2FM100 torque wrench | 0.42-0.47 x 0.04 x 0.03 | The same slab at a smaller size |
| MT-TOOL-13..16 (NXQ) | Nexiq USB-Link 3 diagnostic adapter | 0.24-0.27 x 0.14 x 0.06 | No connector, cable, or port |
| MT-TOOL-17..20 (FLK) | Fluke 88V multimeter | 0.19-0.21 x 0.09 x 0.05 | No screen, dial, or leads |
| MT-TOOL-21..24 (JACK) | Hein-Werner HW93652 jack | 0.18-0.20 x 0.18 x 0.28 | A jack's frame, saddle, handle, and casters, as one block |
| MT-TOOL-25..28 (STND) | ESCO 10498 jack stand | 0.28-0.31 x 0.28 x 0.42 | A stand's column, base, and saddle, as one block |
| MT-TOOL-29..32 (DRUM) | Shell Rotella 55-gallon drum | 0.57-0.64 x 0.58 x 0.88 | A drum is a cylinder; the model is a rectangular box |
| MT-TOOL-33..36 (CAB) | Justrite 894500 safety cabinet | 1.08-1.21 x 0.46 x 1.65 | No doors, handles, or vents |
| MT-TOOL-37..40 (PIG) | New Pig KIT211 spill kit | 0.57-0.64 x 0.58 x 0.48 | A kit container with no lid or marking geometry |
| MT-TOOL-41..44 (LIFT) | Stertil-Koni ST1075 vehicle lift | 1.24-1.39 x 1.15 x 2.46 | A lift's column and arms, as one block |
| MT-TOOL-45..48 (MIG) | Lincoln 210 MP welder | 0.27-0.30 x 0.48 x 0.36 | No handle, controls, or cable |

The tool rows of the inventory seed (60 rows: Shop Tool / Equipment 56,
Shop Tool / GMTK 4) carry no asset field; the seed schema has no mesh or
asset key on any row. These 48 files are therefore not keyed to the
rows that name the same products: they stand as asset files reachable
through the pack's spatial surfaces, not as the rows' models.

## 4. Bay and yard models (9), and the SVG view set (83)

| Model | Purports to be | Vertices / faces / objects | What it actually is |
|---|---|---|---|
| mt_garage_shell_iter-1.obj | Motor T main garage shell, 53.0 x 22.5 x 7.5 m | 40 / 30 / 5 (floor_slab, north_wall, west_wall, east_wall, south_lintel) | Five cuboids forming a shell outline; the pack's one partially structured model |
| mt_battery_hazmat_iter-1.obj | Justrite 894500 and NOCO charging station | 8 / 6 / 1 | One cuboid |
| mt_bay_lift_pit_iter-1.obj | Stertil-Koni ST 1075 lift and pit | 8 / 6 / 1 | One cuboid; the lift it names also stands as MT-TOOL-41..44, a second cuboid at a different size |
| mt_dispatch_desk_iter-1.obj | Admin / dispatch desk | 8 / 6 / 1 | One cuboid |
| mt_parts_cage_iter-1.obj | Vidmar Class IX parts cage | 8 / 6 / 1 | One cuboid; no cage structure, drawers, or doors |
| mt_pol_berm_rack_iter-1.obj | New Pig berm and drum rack | 8 / 6 / 1 | One cuboid |
| mt_tool_crib_iter-1.obj | Tool crib | 8 / 6 / 1 | One cuboid |
| mt_wash_fuel_island_iter-1.obj | Wash rack and fuel dispensing island | 8 / 6 / 1 | One cuboid |
| mt_yard_frame_iter-1.obj | Motor pool yard frame, 95 x 55 m | 16 / 12 / 2 (yard_apron, wash_pad) | Two flat cuboids: a ground schematic, the honest form for a yard plan |

The SVG views repeat the OBJ story in two dimensions. Stripping titles,
label text, and fill colors, the 83 SVGs reduce to nine drawing
skeletons:

| Skeleton | Files | Members |
|---|---|---|
| Tool icon | 48 | Every tool SVG, all twelve classes |
| Vehicle front view | 7 | All seven vehicles, one drawing |
| Vehicle side view | 7 | All seven vehicles, one drawing: one body rectangle, one cab rectangle, two circles; the MTVR and the trailer wear the HMMWV's side profile |
| Vehicle top view | 7 | All seven vehicles, one drawing |
| Bay ortho | 6 | Battery hazmat, lift pit, dispatch desk, parts cage, POL berm rack, tool crib: one rectangle with a label |
| Yard detail | 5 | Deadline lot, ready lot, wash / fuel, stage, trailer details: one drawing |
| Garage elevation | 1 | Unique |
| Garage floorplan | 1 | Unique; carries the proxy declaration as visible text on the drawing |
| Yard layout top | 1 | Unique; carries the proxy declaration as visible text |

So a visitor who opens the side view of the MTVR MK23, the JLTV, and
the M1102 trailer sees one drawing three times, in three fill colors,
under three titles. The two drawings that declare their proxy basis on
their face (garage floorplan, yard layout) are the pack's honest
exceptions, and they prove the declaration could have ridden the
surface where the programme chose to put it there.


## 5. How the standing instruments missed it

The owner's question, answered instrument by instrument. Every prior
instrument saw some part of this ground; none carried a measure that
reads geometry against the named thing.

- The Motor T parts-lookup audit (2026-12-22) saw the vehicle meshes
  and recorded them accurately, as far as it went: "the HMMWV archetype
  meshes, whole-vehicle with no figure decomposition" (MT-01's
  evidence), and graded the consequence for the lookup (the visual find
  cannot be performed). Its measure was the lookup path: whether a part
  can be found from a figure. It did not census the meshes themselves,
  so "whole-vehicle" stood in the record for what is in fact a
  three-cuboid proxy, and the tools, bays, and yard, which no lookup
  task touches, stood outside its frame entirely.
- The media-augmentation audit (over checkpoint-021) graded the media
  claims: whether media augments search, whether selection reaches a
  part. It read the meshes as viewer inputs (its mesh-group remarks are
  descriptive: selection terminates at mesh-group name strings) and
  convicted the claims that failed. Fidelity of the geometry, whether
  the mesh is the thing it names, was not among its claims to grade,
  because no claim on the record asserted a fidelity level for it to
  test against.
- The lazy-fixture census (the §5G detection duty; RP-236 and its
  three-generation count) censuses text populations: names, identifiers,
  and values running in sequence. Its instrument reads fields. A cuboid
  named for a Fluke 88V has a realistic name, a realistic part number,
  and a verified provenance class; every text measure passes it. The
  laziness stands in the geometry, which is not a text population, and
  the census has no geometric leg.
- The detection duties as a whole (§5G) bind two classes: lazy fixtures
  in text, and closure claims against their evidence. A model file is
  neither a text population nor a closure claim. The class this census
  convicts stood between the duties, in a medium no duty reads.
- The blind challenger (running now, tasks authored 2026-12-23) drives
  the pack as the maintainer persona and reports counted interaction
  cost and the points where the thread is lost. Its figure task will
  meet the missing decomposition as a task failure, which is MT-01's
  ground again. Its measure is the drive; a cuboid that renders,
  orbits, and zooms without error costs the persona nothing extra, so
  the drive alone cannot convict fidelity either. The challenger is
  the wrong instrument for this class by design, and §5F says so on its
  face: it grades what a user can do, not what a file is.
- The pack's own declarations were never read as claims. The manifest's
  basis: "proxy", every header's "dimensional_claim: false", the
  generator's "(parametric LOD 0)": the builder's side stated the
  fidelity plainly, in the files. No instrument in the standing set
  reads asset headers or pack manifests against the surfaces that
  present the same files under product names and OEM spec data (the
  archetype records carry curb weight, GVWR, payload, and dimensions
  sourced to OEM spec PDFs, beside a mesh whose own header disclaims
  dimensional standing). The gap is not that the fact was hidden; it is
  that no measure compared the two layers.

The gap is therefore an instrument gap, not an attention gap: the
standing set contains no census of rendered-model fidelity, in any
pack. RP-258 files the instrument itself, so the class has a detection
duty after this census rather than another act of notice.

## 6. Filed

Into the gap register §9, each open, each with its cure stated as the
fidelity standard a replacement model must meet:

- RP-255, the vehicle archetype template: seven archetype meshes (ten
  named vehicles) standing on one parametric template of three cuboids
  and four wheel prisms, two of them geometrically false against the
  named thing (the 6x6 MTVRs at four wheels; the single-axle trailer
  with a cab object and four wheels). Price 3. Closing leg: this side's
  mesh census over a promoted tree reading each archetype at the filed
  standard (the named thing's configuration facts in the geometry as
  separately named groups: axle and wheel count and placement, body
  configuration, and the parts the pack's own figures cite), no two
  unlike named vehicles sharing one template's geometry.
- RP-256, the tool models: 48 named commercial tools standing as one
  cuboid each, twelve product classes indistinguishable in geometry,
  their SVG views one drawing. Price 2. Closing leg: the census
  re-run reading each tool class at its distinguishing form.
- RP-257, the bay and yard scene models: eight of nine standing as one
  or two cuboids under facility names, their ortho views one drawing.
  Price 1. Closing leg: the census re-run reading the scene assets at
  forms that distinguish the named facilities.
- RP-258, the missing instrument: no standing detection duty censuses
  rendered-model fidelity, so a placeholder mesh passes every check a
  lazy text population fails. Cure: a model-fidelity census leg in the
  standing detection set (per named model: vertex, face, and group
  counts; template-reuse detection across unlike names; configuration
  facts checked against the named thing's public reference form; the
  pack's basis declarations read against its surfaces), run wherever
  the lazy-fixture census runs. Price 0.5. Closing leg: the leg
  standing in the detection set's text and its first run over both
  packs recorded.

Cross-points: MT-01 (the lookup consequence, standing), MT-02 (the
fixture population's form), FL-03 (the mesh headers' vocabulary, a
label cure that does not reach the geometry), MA-07 (templated media
regions, the same generator habit in the region data), RP-236 (the
text-population census this one extends into geometry).

## 7. Standing for the full-detail plan

This census stands in webapp-loop/ where the Motor T full-detail plan
(motor-t-full-detail-plan-2026-12-23.md) reads its inputs, and the plan
act is notified through this record: the plan's definition of fully
detailed, and its asset steps, take the models from this census, not
from the pack's manifest counts. The plan's current text treats the
seven vehicle meshes under FL-03's header cure (the mesh headers
restated at their generator); that treatment cures what the files say
and leaves what the files are standing. RP-255 to RP-257 carry the
geometry. A plan adoption that prices the pack's detail without these
rows prices the text population only, which is the miss this census
exists to close.

## Method and evidence

Mesh census over every OBJ in packs/motor-t/assets of the checkpoint-025
tree: vertex, face, object, and group counts, bounding boxes, content
hashes, and header text, read file by file (the census script and its
raw output stand with this act's working papers). SVG skeleton census:
titles, label text, and fill colors stripped, the remaining drawing
hashed, 83 files into nine skeletons. Coverage: inventory_seed.json's
612 rows read for archetype keys (60 carrying one, 552 carrying none;
no row carrying any asset key). Served form: the tree's dist-hosted
asset copy diffed recursively against the pack tree, byte-identical, so
the deployed face serves the censused files. Reference forms for the
named vehicles are the public configuration facts of the type (axle
count and body configuration as published for the M1102, the MTVR
family, and the JLTV), the same public basis the pack's own archetype
records cite. No live-face capture stands in this act; the blind
challenger's drive of the deployed face is a separate act, and this
census's classifications rest on asset structure and the pack's own
served views, which are the face's own files.
