# Spatial Representation: Research, Method, and Smoke-Test Plan

Scope: how the tracker represents equipment visually, from plain
2D plates to true 3D, for every system in the register. This plan
carries the research findings, the decision method a cold agent
executes per system, and an iterative smoke test on two subjects,
the BAK-12 and the HMMWV, that validates the method before any
system is built to it. It extends the plate contract
(`docs/PLATE-CONTRACT.md` in the tracker package); it does not
replace it. Representation choices are recorded as data — a
mode-set record per system, graded like everything else in
the register.

## Findings first

1. **The commercial field splits by input, not by preference.**
   Interactive parts catalogs come in two families. CAD-native
   tools (Partful, Cortona3D RapidCatalog, CDS Visual) ingest
   engineering CAD and a BOM and generate exploded 3D views with
   callouts and hotspots automatically. Document-native tools
   (Documoto) ingest legacy PDFs and 2D schematics and hotpoint
   them. Both families converge on the same interaction contract:
   bidirectional selection between the visual and the parts list.
   The tracker's inputs are document-native for every system it
   holds: no OEM CAD is held for any system, and none is public
   for either smoke-test subject. The Documoto pattern is
   therefore the applicable precedent at fleet scale, and 3D is
   an exception route that opens only where a graded asset
   already exists or a bounded build is justified.

2. **The HMMWV has a large 3D asset ecosystem and no technical
   model in it.** Marketplace models are abundant and cheap
   (CGTrader listings run from about $10 to $199, royalty-free
   licenses that prohibit redistribution of the model file
   itself). They are polygon meshes built for rendering and
   games: exterior and interior surfaces, typically tens of
   thousands to two million polygons, part segmentation and
   naming done for animation, not keyed to RPSTL items, and
   internal assemblies not modeled to parts level. GrabCAD
   community CAD exists (STEP/IGES exports, including a 1/48
   scale ambulance built for 3D printing) and is
   reverse-engineered or scale work with unverified provenance.
   No official AM General CAD is public. AM General actively
   protects the HUMVEE marks (it litigated over game depictions
   in *AM General v. Activision Blizzard*), which is a further
   reason a marketplace model is treated as an unverified visual
   asset, never as OEM data. An asset of this class can carry a
   navigation and recognition surface. It cannot carry a parts
   claim until its nodes are segmented and named against the
   register by hand, which is the dominant cost of the 3D route.

3. **The BAK-12 has no public 3D asset at all.** This pass found
   none: no marketplace model, no community CAD. The OEM
   (Curtiss-Wright / ESCO) publishes product literature, not
   models; engineering drawings for BAK-12 components surface
   only inside procurement packages (a 2020 barrier-base
   solicitation references drawing attachments and the TO -3
   itself). For the BAK-12 the 3D route is therefore build or
   capture, priced per assembly, and the manual illustrations
   are the strongest visual input held. This asymmetry between
   the two subjects is exactly what the smoke test is for: the
   method must produce a good ruling for the asset-poor system,
   not only for the asset-rich one.

4. **Capture methods produce surfaces, not assemblies.**
   Photogrammetry (Meshroom/AliceVision, open source, its dense
   stage needing an NVIDIA GPU; COLMAP; Epic's RealityScan,
   free under a revenue threshold with license terms to check;
   phone capture via Polycam or Apple Object Capture) emits a
   unitless, hollow shell of only the surfaces cameras saw.
   Scale is unobservable from photographs alone and must be
   recovered against an object of known dimension in the same
   reconstruction. Shiny, dark, featureless, and thin parts
   reconstruct badly because specular highlights move with the
   camera. Practitioner consensus is consistent: a scan is a
   visual reference; functional dimensions come from calipers
   and CAD, and internal parts are unreachable without
   disassembly photography at every stage. Radiance fields
   (NeRF, 3D Gaussian splatting) are worse fits for parts work,
   not better: their named failure modes are thin structures
   and reflective metal, the two things arresting gear and
   vehicle hardware are made of, and a splat has no per-part
   segmentation, so callout anchoring has nothing to attach to.
   Capture's legitimate role here is the location and
   recognition surface (what the place and the gear look like),
   and, gated-side, staged disassembly capture of a specific
   assembly when nothing else exists.

5. **2D line art is the favorable tracing case.** IPB and RPSTL
   illustrations are high-contrast line art, the input class
   that raster-to-vector tracing (potrace, Inkscape Trace
   Bitmap, VTracer, all free) handles well; photographs are the
   class it handles badly, producing thousands of junk paths. A
   traced illustration gives per-shape addressability, which is
   what layered views are built from: base illustration, callout
   layer, and state overlay as separate toggleable layers over
   one geometry. The traced form is an approximation of the
   printed shapes and inherits the illustration's own limits:
   schematic, not to scale.

6. **The delivery stack prices 3D honestly.** three.js (MIT) in
   a bundled GLB is the package's existing adapter route.
   Practitioner budgets for browser WebGL put a hero model at
   roughly 15,000 to 40,000 triangles and a full active frame at
   150,000 to 400,000 visible triangles, with draw calls costing
   more than triangles; Draco compression cuts GLB size by
   roughly an order of magnitude, and level-of-detail chains are
   manual authoring work, not an export setting. A two-million-
   polygon marketplace Humvee is therefore not an asset the web
   flavor can ship as bought: decimation, segmentation, and
   node naming are the real work, and they are per-assembly
   work, which is why the method scopes 3D by assembly, never by
   whole vehicle.

## The representation options, priced

| Option | What it is | Serves natively | Cost driver | Fidelity ceiling |
|---|---|---|---|---|
| Plain 2D mapping | One annotated plate or plan per assembly/location; raster illustration or hand-authored SVG; hotspots as normalized points | Bidirectional selection, callout anchoring, location lenses | Page extraction and hotspot anchoring, per figure | The source illustration itself |
| 2D layered views | Traced/vector illustration or multi-perspective plate set; toggleable layers (perspectives, explosion steps, state overlays) | All of the above plus perspective change and state-on-diagram | Tracing and layer authoring, per figure | The source illustration, layered |
| Photo plates with vector overlays | Photograph as the plate; hotspot and outline overlays on top | Recognition, identify-in-hand confirmation, location truth | Photography and overlay anchoring, per view | What the camera saw; surfaces only |
| True 3D from an existing asset | Marketplace/community model, converted to GLB, segmented and named against the register, behind the 3D adapter | Rotation, explosion, spatial containment, *if* segmented per part | Segmentation and node naming, per assembly; license price is trivial by comparison | The asset's own accuracy, unverified by default |
| True 3D built from inputs | Manual modeling from illustrations (Blender), or photogrammetry of the physical gear | Same as above, with provenance the builder controls | Skilled hours per assembly; capture needs physical access | Modeler's fidelity to the illustrations; scan: surfaces only, scale recovered by reference |
| Radiance fields (NeRF / splats) | Novel-view rendering from photo sets | Scene context, walk-around backdrop | Capture and training time | Not a parts surface: no per-part identity |

Hybrids are the expected steady state, not a compromise: a 2D
home surface for every system, layered depth where the source
supports it, photo plates where recognition is the act, and 3D
only for the assemblies a graded asset or a justified build
covers. Every higher form degrades to the plain 2D plate, which
is also the print form. The method formalizes this steady
state as the mode set (see Mode sets, below): the forms a
system carries coexist and route by task, rather than one
form standing as the system's representation.

## Input grading

Each input class is graded for what it can support before any
representation is chosen. Grades ride on the plate record with
the representation decision.

| Input | Supports | Cannot support | Failure modes |
|---|---|---|---|
| Manual IPB/RPSTL illustrations (held, public) | Plain 2D, layered 2D, hotspot anchoring from stated callouts | Dimensional claims; hidden-side geometry | Schematic, not to scale; one perspective per figure; scan quality bounds tracing |
| Manual MPL / parts text (held, public) | Callout identity, containment tree, where-used | Any visual form by itself | Text without the figure page is a list, not a plate |
| Unit photographs (held) | Photo plates, location recognition, identify-in-hand | Callouts (photographs state none, per the plate contract); internal structure | One viewpoint; occlusion; markings illegible at working-copy size |
| Online media photos/video | Recognition references, second perspectives, census evidence | Settled geometry; anything gated-side will rely on | Unknown provenance, variant, and date; a photo of a different variant reads as the subject |
| Existing 3D assets (marketplace, community) | A 3D navigation surface after segmentation | Parts claims as bought; dimensional claims | Unverified provenance and scale; segmentation keyed to animation, not part numbers; license bars redistribution of the file |
| OEM / engineering CAD (none held) | Technical 3D, auto-generated callouts and explosions | Nothing in this programme today | Exists for these systems only behind OEM or procurement channels; a gated-side input if it ever arrives |
| Physical access for capture (gated-side) | Photogrammetry of exteriors and staged disassembly; caliper dimensions | Public-side work of any kind | Surfaces only per stage; specular and thin-part failures; scale needs an in-frame reference |

## Interaction requirements, by representation

The package's required interactions, and how each form serves
them. "Overlay" means the interaction is achievable but the
machinery is authored on top of the representation rather than
given by it.

| Interaction | Plain 2D | Layered 2D | Photo + overlay | 3D asset (segmented) | 3D capture (scan) |
|---|---|---|---|---|---|
| Diagram ↔ list bidirectional selection | Native | Native | Native (overlay regions) | Native | No: fused shell, no parts |
| Callout anchoring | Native (contract's normalized x,y) | Native | Native (overlay) | Overlay: node identity plus a saved camera pose, a contract extension | No |
| Where-used | Native | Native | Native | Native | Native |
| Containment navigation | Native (figure tree) | Native (layers per subassembly) | Partial (one view deep) | Native (assembly tree) | No |
| Location lenses (state over place) | Native (SVG plan) | Native | Native | Overkill at site scale; refused | Backdrop only |

Where-used is representation-independent: it is a register
derivation, and every form serves it equally once items are
anchored. The discriminating interactions are bidirectional
selection and callout anchoring, and they are exactly the ones
capture-based 3D cannot serve.

## The method

The method has two parts, in this order: a substrate that is
built for every system regardless of representation, and a
decision procedure that selects representations on top of it.
The substrate is the fallback, and it is first-class: it is
built first, it is never optional, and every representation is
selected from it rather than authored beside it.

### The substrate: the media-mapping layer

**Definition.** Every input artifact the programme holds for a
system — a manual, a manual page, a photograph, a screenshot, a
document, a listing, a recording — is mapped to the entities it
covers: the parts, assemblies, kits, and locations it depicts,
documents, or evidences. The mapping is many-to-many and each
link states its kind and its region:

- **Coverage kind**: *depicts* (the entity is visible in the
  artifact), *documents* (the artifact states facts about the
  entity: an MPL page, an invoice line, a manual procedure), or
  *evidences* (the artifact is proof bearing on the entity's
  state: a count photo, a nameplate shot, a shipping document).
- **Region**, where the artifact has internal geography: the
  page number for a document, the figure and callout for a
  manual page, a hotspot area (the plate contract's normalized
  coordinates) for an image, a timestamp range for a recording.

**The guarantee.** A system whose inputs support no constructed
representation at all still gets, from this layer alone, full
media coverage per entity, navigable in both directions:
entity → every artifact that covers it, and artifact →
everything it covers. Find-the-part degrades to "the pages and
photos that depict or document this part, at these regions,"
which is a working surface, not an error state. This is the
floor under the whole representation ladder, in the same way
the plain 2D plate is the floor under the visual forms: the
ladder's higher rungs are selected from mapped media, and
removing them returns the user to the mappings, not to nothing.

**Relation to what the package already has.** The register's
`source_ref` fields and the plate records are this layer's
seed, but they are not the layer. `source_ref` records where a
row's facts came from, as provenance; it does not claim
coverage, carries no region, and cannot be navigated from the
artifact side. The mapping layer adds three things:

1. **Coverage as a derivation.** Per entity, its mapped media
   by kind and region, computed from the mapping records the
   way shortfalls are computed from stock records. Plates and
   views are then *selected* from coverage: a plate is a
   depicts-mapping whose region structure supports callouts,
   promoted to a plate record under the plate contract, not a
   separately authored object that happens to point at a file.
2. **The artifact side.** Every artifact is itself a record
   that lists what it covers, so a manual, once mapped, is
   browsable as a coverage index ("this TO's figures, and the
   assemblies each one documents") rather than as a file to be
   searched from outside.
3. **Coverage gaps as a queue.** Entities with no mapped media
   of a given kind are a named, counted state, derived and
   surfaced like the location queue and the nomenclature queue:
   parts with no depicts-coverage, assemblies with no
   documents-coverage, locations with no evidences-coverage.
   The queue is the work list for every later improvement,
   including gated-side capture: it states exactly which
   photographs would add coverage and of what.

### Producing stand-ins: the photo sweep and the manual figure tree

Two production methods build mapped media for a system
before any constructed representation exists. They are the
named ways a stand-in is produced, rather than improvised,
and both land directly in the mapping layer.

**The photo sweep.** For a system with no usable manual —
the M31 or a HMMWV whose documents are absent, gated, or
known to diverge from the gear as held — a bounded capture
of roughly twenty to thirty photographs covering all the
locations and angles the system presents produces a working
representation at the lowest cost on the ladder. The sweep
is a protocol, not a walk-around with a camera:

- **The shot list is derived, not chosen on site.** It is
  built before capture from the location tree and the
  containment structure: every location-tree node the system
  occupies gets its establishing shot (the bay, the
  container, the shelf or position, wide enough to place
  everything inside it), and every assembly location gets
  its close shot (the assembly as it sits, its access panels
  open, its connections and neighbours visible). For a
  vehicle or end item the list runs: exterior, all sides;
  each access panel and door, open; each container or bay
  position the system occupies; close-ups where each
  assembly sits.
- **The bound is coverage, not the count.** Twenty to thirty
  photographs is the expected size for a system of this
  scale; the sweep is complete when the shot list is
  complete, and additional angles are taken only where
  occlusion or a discrimination the list names requires
  them.
- **Every photograph is mapped at capture time.** Each
  photo lands as an asset with its depicts links to the
  entities visible in it and region notes naming where in
  the frame and at which position each sits. A sweep photo
  that is not mapped is a file, not coverage, and the sweep
  is not done while any photo is unmapped.
- **The sweep is reconciled like any intake.** Locations
  and assemblies photographed, against the location tree's
  and the containment tree's expectation of what the system
  occupies, gives the sweep's gap list; the gaps enter the
  coverage queues in the ordinary form, as the named
  photographs a later pass would add.

A mapped photo sweep is graded as photo evidence. As
coverage it is substrate, Rung 0 in photographic form;
promoted with vector overlays under the plate contract it
is the photo-plate form the hybrid rung uses, without
pretending to be a diagram: it states no callouts the
photograph does not show and no internals no camera
reached. Its upgrade trigger is named on its record: a
manual arriving for the system, or a task the photographs
cannot perform — telling two similar parts apart, showing
an internal assembly, stating a designed relationship —
that a diagram or a higher mode would serve.

**The manual figure tree.** Where a manual exists with
diagrams but no photographs, each diagram enters from the
tree hierarchy: the manual's figure tree is mapped onto
the containment tree, and each diagram becomes a plate at
its hierarchy position — the parent figure carrying the
assembly's context, the child figures its detail, the
cross-figure links the manual itself states. No capture
act is needed; the intake of the manual and the building
of this mode are the same work.

The two forms are complements with different failure modes,
not substitutes. **Photographs show the actual gear**:
its deviations from the designed configuration, its wear,
its local modifications, and what is actually in the
container today. **Diagrams show the designed assembly**:
its internals, its hidden parts, and the intended
relationships no photograph reaches. A photograph cannot
evidence an internal part; a diagram cannot evidence
actual condition or placement. A system that carries both
modes can be checked against itself, which is why the
method keeps them as separate modes rather than merging
them into one representation (see Mode sets, below).

### Locate-sufficiency: the principle that prices the ladder

Most of the time this programme is trying to save is locate
time: a maintainer who knows what a part is needs to know
where it is, and the manual-flipping cost this plan exists to
kill is a locate cost. Locate therefore decomposes into four
questions, and a representation earns its rung by the
questions it answers faster:

1. **Which system and assembly** does this part belong to?
2. **Which plate or figure** shows it?
3. **Which callout or region** on that plate is it?
4. **Which physical place** is it in — which node of the
   location tree?

Simplified assets answer the first three questions at the
precision the task needs. Traced line art, a schematic plate,
a plain location map: none of them is dimensionally rich, and
none of them needs to be, because questions 1–3 are questions
of identity and position within a structure, not of fidelity.
Question 4 is not answered by the asset at all, at any rung:
it is answered by the location tree and its lenses — the
finite tree reference, the located-ness and shortfall lenses
over it — which are data, not imagery. A photoreal model of a
shelf does not say which shelf; the tree node does.

The default follows. **A system's default representation is
the cheapest one that pins location to the required precision
— assembly, callout, tree node.** A higher rung must justify
itself by a non-locate task it serves better: telling two
similar parts apart in the hand (identify-in-hand
discrimination), orienting oneself inside a dense assembly
where the flat plate's projection confuses, or training. The
justifying task is named in the system's representation
record beside its rung; a rung justified only by locate value
it does not add is over-built, and the record says so when the
ruling is made. This principle is what keeps the ladder from
becoming a fidelity contest: fidelity is bought only where a
named task spends it.

### Budget and time: the pricing basis

Every rung selection is a budget-and-time decision, and the
ladder is priced, not just ordered. Full fidelity is the
ceiling of the ladder, not its goal; the goal is the cheapest
representation that does the named tasks at the required
precision, and a rung is bought only with the tasks that spend
it. Each rung carries a cost form, stated here so a selection
can be priced before it is made:

- **Rung 0** costs mapping labour only: census and mapping
  time per artifact, paid once per system and shared by every
  higher rung.
- **Rung 1** costs page extraction and hotspot anchoring, per
  figure.
- **Rung 2** costs tracing and layer authoring, per figure, on
  top of Rung 1.
- **Rung 3** costs photography and overlay anchoring per view,
  plus any scoped 3D surface it admits, priced as Rung 4 for
  that assembly.
- **Rung 4** costs the asset purchase where one applies
  (trivial beside the labour), conversion and decimation, and
  — the dominant term — segmentation and node naming per
  assembly, plus the maintenance each of these incurs when the
  source changes: a revised manual re-anchors plates, a
  superseded asset re-opens segmentation.

The smoke test measures cost alongside task time: every
iteration records the hours and spend it actually consumed,
per subject and per rung, so by the ruling a rung's price is a
measured number standing beside its measured task times, not
an impression formed while admiring the result. A
representation whose measured cost exceeds the time it saves
on the tasks the system actually performs is over-built at
that price, whatever its fidelity.

### Stand-ins are first-class

A makeshift or good-enough representation is a legitimate
rung selection, under the same discipline the register
applies to a name: **provisional is a data state with a named
settling path, in representations exactly as in
nomenclature.** A traced plate standing in over a scan-grade
source, a photo plate with overlay standing in for a layered
drawing, a visual-grade 3D asset standing in for a technical
model — each is the method working as designed when two
things ride on its record: its **grade**, stating what it is
(a stand-in, and for what), and its **upgrade trigger**, the
named input or budget event whose arrival would justify
revisiting it. The defect form is the ungraded stand-in
presented as finished work: fidelity implied that no source
supports and no trigger named to ever settle it. Graded and
triggered, a stand-in is how a fleet of systems gets useful
representations inside a real budget, most of them never
needing to climb further.

### Extended input taxonomy

The input list this method starts from (documents, photos,
screenshots, manual pages, other media) is extended here where
the evidence
supports it. Each added class is graded for the coverage it
actually provides and assigned to the mapping layer, to the
representations, or out.

| Added input class | Coverage it provides | Where it belongs |
|---|---|---|
| Video walkthroughs (bay, container, gear) | Depicts, with timestamp regions; the only common input that shows spatial relationships and sequence (what is next to what, what is behind what) | Mapping layer. A representation input only as a frame source: a still frame is a photograph with weaker provenance |
| 360° captures (container interior, bay) | Depicts a place from one standpoint; strong location recognition | Mapping layer for locations; a location-representation input behind the same adapter discipline as 3D, degrading to stills |
| Annotated screenshots of the systems themselves (OOMA/NALCOMIS screens) | Documents and evidences: the system's own record of an entity at a moment, including states no held document states | Mapping layer. Never a representation: a screenshot is evidence about the entity, graded as a display at a moment, per the intake playbook for screenshots |
| Audio notes (a maintainer's spoken observation) | Evidences, weakly: an unattributed-by-default claim attached to an entity, requiring the same provenance grading as any secondhand report | Mapping layer, as an evidence artifact whose content enters the register only through transcription into a record with its grading; the audio itself is the artifact of record |
| External catalogue and listing pages (NSN listings, OEM pages, marketplace listings) | Documents: identity and specification evidence for nomenclature and provenance work | Mapping layer as linked media, cited by reference, never copied into the register as holdings; a listing is evidence about a part number, not about a held item |
| Physical-world anchors (printed QR/barcode tags on containers, kits, and end items, resolving to the tracker entity) | No coverage of their own: they are the mapping layer made physical, the join key between the place and the record | Neither layer: an intake and field-use mechanism. The tag carries the entity's register ID; scanning it lands on the entity and its mapped media. Tagging is a gated-side physical act; the register side is only the ID discipline the identity layer already states |

Two classes were considered and kept out. Social or forum
media about the gear adds no coverage the classes above do not
provide with better provenance. Generated imagery (rendered or
synthesized views of the gear) is not an input at all: it is an
output, and admitting it as coverage would let manufactured
media evidence the entities it was manufactured from.

### Mode sets, not single representations

A system does not carry one representation. It carries a
**mode set**: the representations actually built for it —
diagram plates, a photo sweep, a location map, a layered
form, a 3D surface — each graded and costed on its own
record, coexisting. The surface routes by task across the
set:

- **Locate** routes to the cheapest mode that pins the
  part: assembly, callout or region, tree node.
- **Identify** routes to the mode with the discriminating
  detail — the photograph that shows the part as held, or
  the diagram that shows its designed form, whichever tells
  it apart from its neighbours.
- **Orientation** routes to the mode with the structure —
  the layered plate, the figure tree, or the 3D surface
  where one exists.

The system's representation record is therefore a
**mode-set record**: the modes present, each mode's grade,
cost, and upgrade trigger, and the task routing across
them. This revises what the ladder selects. The ladder no
longer prices replacing a system's representation with a
higher one; **it prices adding a mode to the set**, and
adding a mode retires nothing — degradation is routing to
another mode already present, which is why a mode set is
stronger than any single form in it. The
locate-sufficiency principle sets the build order inside
the set: **the mode set must contain at least one
locate-sufficient mode before any other mode is built.**
A system may end with exactly one mode, when that mode is
locate-sufficient and no named task justifies another; the
set is as large as the system's tasks pay for, and no
larger.

### The decision procedure

Executed per system, by whoever holds the system's inputs,
public side or gated side. The procedure consumes the
substrate; it never re-finds media. Its selections add
modes to the system's mode set under the rule above; they
do not replace the modes already present.

1. **Census and map.** Enumerate the system's input artifacts;
   grade each (the input grading table); build the
   media mappings (kind and region per link). The census
   output is the mappings, not a list of files.
2. **State the required interactions.** Default: the full set
   in the interaction table. A system may declare a reduced set
   in its record (a bulk-matting system may not need callout
   anchoring), and the declaration is data, not preference.
3. **Walk the ladder from the floor.** Price the next mode
   from the media actually mapped: the cheapest mode, at
   the lowest rung, that serves a required interaction the
   modes already present do not. The first mode priced is
   always a locate-sufficient one, per the mode-set rule.
   The rungs below are the mode forms, in the order they
   are priced:
   - **Rung 0 — mappings only.** The fallback itself, standing
     as the system's representation until a higher rung is
     earned. A legitimate resting state, not a failure.
     *Locate:* answers question 1 (the documents-coverage
     names the assembly) and question 4 (the location tree),
     and question 2 as a pointer ("these pages, at these
     regions"); it does not answer question 3 — there is no
     plate to point within.
   - **Rung 1 — plain 2D.** A depicts-mapping with stated
     callouts is promoted to a plate under the plate contract;
     hotspots anchored; bidirectional selection on.
     *Locate:* answers questions 1–3 in full — assembly,
     plate, callout — at schematic precision, which is the
     precision locate needs; question 4 remains the tree's.
     For locate alone, this is the sufficient rung.
   - **Rung 2 — layered 2D.** The plate's illustration traces
     cleanly, or the source offers multiple perspectives;
     layers authored (perspectives, explosion steps, state
     overlays).
     *Locate:* answers the same questions as Rung 1; its gain
     is inside question 3 — a second perspective or an
     explosion step resolves a callout the flat projection
     leaves ambiguous in a dense assembly. It adds no locate
     precision where the flat plate was already unambiguous.
   - **Rung 3 — hybrid.** Photo plates with vector overlays
     where recognition is the act; a 3D surface for individual
     assemblies where step 4 admits one, inside a 2D home.
     *Locate:* adds recognition to question 3 — the part as it
     actually looks, in place — which is locate shading into
     identification; its locate gain over Rung 2 is the
     real-world appearance, not position.
   - **Rung 4 — true 3D.** A segmented, register-named model
     for an assembly, behind the 3D adapter, degrading to that
     assembly's Rung 1/2 plate.
     *Locate:* buys no locate precision beyond Rung 2 for
     callout-level location — the callout on a traced plate
     already names the part's place in the assembly, and
     question 4 was never the model's to answer. What Rung
     4's costs (asset acquisition or build, segmentation,
     node naming) actually buy is identification and
     orientation value: discriminating similar parts,
     understanding how an assembly comes apart and goes
     together, training. A Rung 4 selection therefore stands
     or falls on its named non-locate task, per the
     locate-sufficiency principle.
4. **Grade any 3D asset before it is used.** Three grades, and
   the grade displays with the model exactly as a provisional
   plate displays its grade:
   - *asset-visual*: provenance known (seller, license,
     source), nothing dimensionally checked. Recognition and
     navigation only.
   - *asset-checked*: visual, plus spot dimensions verified
     against dimensions the manual states, and the scoped
     assemblies' nodes segmented and named to register items.
     Parts interaction permitted for the named nodes only.
   - *asset-technical*: engineering data from the OEM or an
     engineering channel. No asset held for any system in this
     programme carries this grade, and the procedure does not
     expect one public-side.
5. **Record the decision as data.** The system's
   representation record is a mode-set record. It carries:
   the modes present; and per mode, its rung and form, the
   mappings it was selected from, its grade (the asset grade
   where a 3D asset is a mode), its measured cost, the
   **justifying task** where the mode's rung exceeds the
   locate-sufficient rung (the named non-locate task the
   extra fidelity serves), and its **upgrade trigger** —
   the named input whose arrival would justify adding or
   upgrading a mode (the real IPB, an OEM asset, a gated
   capture session, a completed photo sweep). It also
   carries the task routing: which mode serves locate,
   which identify, which orientation, for this system.
6. **Re-run on trigger, not on schedule.** When an upgrade
   trigger input lands, it enters through the intake playbooks
   as mappings first; the procedure then re-walks from step 3
   for the affected assemblies only, and the question it
   answers is whether a mode is added or an existing mode
   upgraded — the modes already present stay, unless a
   redesign under the plate contract replaces a mode's
   geometry under the same plate identity.

### How the ladder maps to the plate contract's modes

The contract's three completion modes are this procedure's
upgrade mechanics, stated in its terms:

- **Fill** is movement within and up the ladder from mapped
  media: missing plates promoted, callouts anchored, layers
  added, coverage queues burned down. Most gated-side work is
  fill.
- **Mimic** is the ladder applied to a new system by following
  a proven system's pattern: the BAK-12's Rung 1/2 form is the
  pattern the M31's plates mimic until its own IPB lands.
- **Redesign** is replacement under the same `plate_id` when a
  better input arrives: the real IPB's illustration replaces
  the proxy plate; a checked 3D surface is added as a further
  representation of the same plate record, beside the 2D form
  it degrades to, not instead of it. The plate's identity and
  its callouts' item references survive every redesign; only
  geometry re-anchors.

### What the method refuses

- **No dimensional claims from unscaled sources.** Manual
  illustrations are schematic; scans are unitless until a known
  reference is in the reconstruction; marketplace models are
  unscaled until checked. A representation may show shape; it
  states dimensions only where a graded source states them.
- **No 3D asset presented as technical truth below
  asset-technical.** A game or marketplace model renders with
  its grade on its face, the same rule the plate contract
  applies to a provisional plate.
- **No radiance-field surface as a parts surface.** NeRF and
  splat captures carry no per-part identity; they may serve as
  location context, never as a plate.
- **No manufactured geometry.** No callout, hotspot, layer, or
  model node that no mapped source supports — the plate
  contract's rule, extended to 3D segmentation: a node is named
  to a register item only where the assembly's documents place
  that item in that assembly.
- **No rung without its floor.** A system is never represented
  only at a high rung: Rung 0 mappings exist for every system,
  and every higher form names the lower form it degrades to.
  A representation that cannot degrade is not adopted.
- **No coverage claimed from generated media.** Synthesized or
  rendered imagery is output, never evidence (see the taxonomy).

## The iterative plan: smoke test on the BAK-12 and the HMMWV

Two subjects, chosen because they bracket the problem. The
BAK-12 is asset-poor and document-rich: both TOs are held in
full (TO 35E8-2-5-3, 302 pages; TO 35E8-2-5-4, 184 pages, all
59 figures' MPLs extracted, plate coverage complete), it is the
register's analogue system for the M31, and no 3D asset exists
for it anywhere this research found. The HMMWV is document-rich
and asset-rich: the TM 9-2320-280-24P RPSTL is public, the
Motor Transport sample already carries anchored callouts (62
source-stated callouts across its plates; Figure 144 alone
carries items MT-00003 onward with figure item numbers as
callouts), public photography is abundant, and the 3D asset
ecosystem is the largest of any military vehicle. If the method
produces a sound ruling for both, it has survived the two
conditions the fleet actually presents.

**Cost reporting.** Every iteration's report form carries a
cost line: the hours and the spend the iteration actually
consumed, stated per subject and, where the iteration builds
a rung, per rung. Estimates set an iteration's bound before
work starts; the cost line reports actuals against it.
Iteration 4's ruling is where the lines accumulate into the
per-rung prices the method's pricing basis requires.

Smoke assemblies, fixed in advance so iterations are
comparable: for the BAK-12, the **Sheave Assembly** (TO -4
Figure 10, 10 MPL entries) with the **Sheave Assembly-Tape**
(Figure 13, PN MS171644, 8 entries) as its linked second plate;
for the HMMWV, **Figure 144** (front control arms, ball joints,
and mounting hardware). Iteration products land in the
smoke-test product folder (`spatial-smoke/`, alongside this
plan) until the method is adopted into the package.

### Iteration 0 — Input census for both subjects

- **Scope.** Every input artifact for the two subjects,
  enumerated and graded under the input grading table:
  documents and their figure pages, held and public
  photographs, online media, existing 3D assets (with seller,
  license, polygon count, and segmentation state where an asset
  is a candidate), and the gated-side inputs that do not exist
  yet, named as upgrade triggers.
- **Inputs.** The held TOs and the pass-2 extraction; the Motor
  Transport sample fixtures; public sources.
- **Produces.** The census record per subject: artifacts,
  grades, and the coverage each artifact could support. For the
  BAK-12 the census must confirm whether the TO -4 illustration
  page images are held in usable form or must be re-extracted
  from the retrieved PDF, since the extraction to date is text.
  For the HMMWV the census names the specific candidate asset
  (one marketplace model, priced from the listings this
  research found at roughly $10–$199) and the free community
  CAD fallback, each with its expected grade.
- **Acceptance.** Every later iteration's inputs are named in
  the census with a grade; no input enters a later iteration
  ungraded.
- **Stop/fail.** A subject lacking even Rung 1 inputs (a
  depicts-source with stated callouts) is swapped for another
  subject by ruling, and the method records the swap. Neither
  subject is expected to fail this: both hold full MPL and
  illustration sources.

### Iteration 0.5 — The media-mapping layer for both subjects

- **Scope.** Build the substrate before any representation:
  mapping records for the smoke assemblies' artifacts (the TO
  figure pages, the RPSTL figure, the photographs the census
  graded), each link stating coverage kind and region (figure
  and callout; page; hotspot area where an image region is
  meant).
- **Inputs.** Iteration 0's census.
- **Produces.** The mapping records for both subjects; the
  per-entity coverage derivation run over them (each smoke
  item's depicts/documents/evidences media); and the coverage
  gap queues for the smoke scope (items with no depicts-media,
  assemblies with no documents-media), stated as counts.
- **Acceptance.** Both navigation directions work on the
  mapping records alone: pick any smoke item and list its
  media with regions; pick the Figure 10 page and list
  everything it covers. The gap queues reconcile: every smoke
  item is either covered per kind or in that kind's queue, with
  no third state.
- **Stop/fail.** If the mapping record form cannot express a
  real link the census found (a kind or region the schema has
  no room for), the form is revised here, before any
  representation is built on it. This is the cheapest iteration
  to fail and the most expensive to skip.

### Iteration 1 — Plain 2D coupled plates (Rung 1)

- **Scope.** One coupled plate surface per subject, built by
  selecting from Iteration 0.5's mappings: BAK-12 Figure 10
  with Figure 13 as a cross-plate link; HMMWV Figure 144.
  Plate image extracted from the source page; hotspot regions
  anchored for every stated callout, in the plate contract's
  normalized coordinates; bidirectional selection working in a
  prototype surface over the backend's served plate data.
- **Inputs.** The mapped figure pages; the MPL/RPSTL rows
  already in the register and the Motor Transport sample.
- **Produces.** Two working plates (three figures), their
  plate records with rung, grade, and upgrade trigger stated,
  and the anchoring record: which callouts anchored, which did
  not, and why.
- **Acceptance.** The exploration protocol's task checks, run
  on both plates: given a part name or number, land on its
  callout; given a callout, land on its row — for every item on
  both subjects' plates. Zero manufactured hotspots: every
  hotspot traces to a callout the source states and a position
  visible on the page. The plate's grade displays on its face.
- **Stop/fail.** If a callout's printed position cannot be
  located on the held page image (scan quality), that plate
  ships list-only with the gap recorded in its coverage queue —
  the contract's existing behavior — and the census is sent
  back to Iteration 0 for a better page source for that figure
  only.

### Iteration 2 — Layered 2D (Rung 2) on the same assemblies

- **Scope.** The same three figures, layered: the illustration
  traced to SVG (potrace/Inkscape-class tooling) where it
  traces cleanly; layers for callouts, for a second perspective
  (Figure 13 is the sheave's second perspective; for Figure
  144, a second RPSTL figure of the same assembly group if the
  census found one), and for register state as an overlay
  (on-hand and shortfall state where the register computes it;
  where it does not compute — the Motor Transport sample's
  blank on-hand — the overlay shows the non-computable state in
  its own terms, never a zero).
- **Inputs.** Iteration 1's plates and anchoring records.
- **Produces.** The layered form of both subjects' plates,
  with selection preserved across layer and perspective
  changes, and a tracing verdict per figure (traced, or
  raster-with-vector-overlay, with the reason).
- **Acceptance.** Layer and perspective toggles never lose the
  user's selected item; a traced figure passes a visual diff
  review against its raster (no part shape invented, dropped,
  or merged); the layered form loads and renders inside the
  package's dependency-light constraints.
- **Stop/fail.** Tracing quality insufficient at a figure's
  callout density sends that figure to the recorded fallback
  form — untraced raster carrying vector overlay layers — which
  the method then names as Rung 2's form for scan-grade
  sources, rather than treating the figure as an exception.

### Iteration 3 — The best available 3D route (Rungs 3–4), scoped

- **Scope.** 3D for the smoke assemblies only, behind the
  adapter, degrading to Iteration 2's form. HMMWV: acquire the
  census's candidate asset (purchase is a commissioning-authority
  act; the plan
  names the price band and the license check as census outputs,
  and the free community model as the no-cost, lower-grade
  fallback), convert to GLB, decimate to the web budget, and
  segment and name nodes for the Figure 144 assembly group
  only — one assembly's worth of nodes, not the vehicle.
  BAK-12: the census's expected finding is no asset, so this
  iteration tests the build route on the sheave only: a bounded
  manual model from the Figure 10 and 13 illustrations
  (Blender, free), run as an experiment with an hour cap set in
  the iteration record before work starts; photogrammetry is
  named as the gated-side alternative if a physical sheave is
  ever accessible, and is not assumed here.
- **Inputs.** Iteration 0's asset census and grades;
  Iteration 1's anchoring records (the callout set the 3D nodes
  must cover).
- **Produces.** For the HMMWV, a GLB surface with bidirectional
  selection for the scoped nodes and the asset's grade recorded
  and displayed. For the BAK-12, either a sheave model of the
  same form or a costed negative: the hours the bounded build
  consumed and the fidelity it reached.
- **Acceptance.** Selection parity: every scoped node selects
  its register item and is selected by it; the degradation
  switch to the Iteration 2 form works with the selection
  intact; the measured size and render cost are stated against
  the practitioner budgets in the findings.
- **Stop/fail.** Segmentation and naming cost blowing the
  iteration's bound is a legitimate smoke-test result, recorded
  as such: the 3D rung for marketplace assets is then ruled
  not cost-effective at assembly scope, and the method's ladder
  is revised to say so. The BAK-12 build exceeding its cap
  leaves the BAK-12's ruling at Rung 2, with its 3D route
  re-triggered only by an OEM asset or a gated capture. Neither
  failure blocks Iteration 4; both are findings it evaluates.

### Iteration 4 — Head-to-head evaluation and the representation ruling

- **Scope.** The exploration protocol's evaluation, run across
  the modes each subject carries: the weighted tasks (find the part on
  the diagram; find where-used; identify-in-hand from a
  photograph of the part), timed, on the Rung 1, Rung 2, and
  where built, Rung 3/4 forms — and then the **fallback
  check**: the same tasks run with all constructed
  representations removed, on Iteration 0.5's mappings alone.
  The tasks are timed in two classes, never pooled: **locate
  tasks** (find the part on the diagram; find where-used;
  find the part's physical place) and **identify tasks**
  (identify-in-hand). Pooling them would let a rung's
  identify value masquerade as locate value, which the
  locate-sufficiency principle forbids the ruling to do.
- **Inputs.** All prior iterations' products and records.
- **Produces.** A representation ruling per subject stated
  as its **mode set**: which modes the subject carries, each
  mode's form, grade, cost, and upgrade trigger, and the
  tasks each mode covers under the task routing — not a
  single rung per subject. Also the method revised by what
  the smoke test taught (ladder presumptions confirmed,
  narrowed, or struck, in order), and the fallback timing:
  how much slower the tasks run on mappings alone, which is
  the measured price of the floor and the measured value of
  each mode above it. The ruling form reports the **locate
  time per mode explicitly**, beside the identify time per
  mode, so a mode that wins only on identify tasks is
  recorded as winning only on identify tasks.
- **Acceptance.** Each subject has a ruling that names its
  mode set and the inputs that would reopen it; every method
  claim the smoke test contradicted is revised in the method
  text, not annotated beside it; the fallback check's result
  is stated as a number next to the modes' numbers, so the
  floor is evaluated as a surface, not assumed as one. The
  ruling keeps the three-number comparison, now **per
  mode** — **locate time, identify time, and cost** (the
  accumulated cost lines: hours and spend consumed to stand
  that mode up for that subject) — read against the tasks
  the subject actually needs, so a mode is kept on what it
  earns per what it cost, not on fidelity. The ruling
  states, per subject: the **locate-sufficient mode** (the
  cheapest mode in the set whose locate times serve the
  tasks; a set with no locate-sufficient mode fails this
  acceptance outright) and each **added mode** beyond it,
  with the named non-locate task that justifies it; where
  the set is the locate-sufficient mode alone, the ruling
  says so in one line.
- **Stop/fail.** A subject whose tasks show no gain above
  its locate-sufficient mode adds no further mode, and the
  ladder loses any presumption that higher is better for
  that input class. A
  fallback check that cannot complete a task at all is the
  one failure that sends the plan back to Iteration 0.5: the
  substrate, not the representations, is then revised first.

## Sources

Research basis, first-party and practitioner, consulted
2026-12-19. Vendor and marketplace pages are cited for what
they sell and under what license, not for their quality claims.

- Lane H design research report (the tracker systems design
  research, Lane H) — three.js (MIT, r187) as the adapter route;
  hand-authored SVG as the floor form.
- Inspiration research (`INSPIRATION-RESEARCH.md`) — the
  coupled diagram/list contract (Lane A patterns),
  the Visual Warehouse qualification of Lane H's floor-plan
  finding, where-used as a first-class act.
- Partful and Documoto, via vendor and trade coverage
  (getapp.co.uk Partful listing; documoto.com, "What Is a 3D
  Parts Catalog?"; wplegible.com and goodlisticle.com catalog
  comparisons, December 2026) — CAD-native vs document-native
  catalog families; bidirectional selection as the shared
  contract.
- Cortona3D RapidCatalog (cortona3d.com; SoftwareOne
  marketplace listing) — callouts, hotspots, and exploded views
  generated from CAD, as the CAD-native ceiling case.
- CGTrader HMMWV listings (M998A1, M1165A1, M998 low-poly,
  high-poly Humvee), crawled December 2026 — prices roughly
  $10–$199, royalty-free licenses barring redistribution of
  the file, polygon counts from ~24,000 to ~2,000,000.
- GrabCAD library (Humvee Ambulance 1/48, SolidWorks, STEP/
  Parasolid exports) — community CAD class and its provenance
  form.
- *AM General LLC v. Activision Blizzard, Inc.*, No. 17-cv-8644
  (S.D.N.Y.), via Legal500's case summary — the OEM's active
  protection of the HUMVEE marks.
- Curtiss-Wright / ESCO arresting systems pages
  (electro-mechanicalsystems.curtisswright.com) — BAK-12 OEM
  literature; no model or CAD offered.
- GovTribe, solicitation FA5215-20-R-0031 attachments — BAK-12
  engineering drawings existing inside procurement packages,
  with TO 35E8-2-5-3 as the governing document.
- Photogrammetry practice: Meshroom/AliceVision workflow
  write-up (w0rxbend.github.io, "Photogrammetry to Printable
  Part: Meshroom, Mesh Cleanup, and Scale Recovery");
  topologytips.blog, "Free 3D Scanning Software"; 33d.ch,
  "How to Make a 3D Model from Photos" — unitless shell output,
  scale recovery by known reference, specular/thin/featureless
  failure modes, scan-as-reference consensus.
- 3D Gaussian splatting failure modes: glossary.cloud,
  "What is gaussian splatting?" (limitations as documented in
  the original paper and Chen & Wang's survey); algorithmine.com,
  "3D Gaussian Splatting vs NeRF: The Real-World Deployment
  Reality Check for 2026" — thin-structure and reflective-metal
  failures, limited editing and segmentation.
- WebGL budgets and LOD practice: jream.com, "Optimizing GLB
  Polygon Budgets and LODs for Browser and Indie Engines";
  dev.to, "From Modeling to Rendering: Optimizing 3D Model
  Loading Performance in Three.js"; three.js forum, GLB
  inspector discussion — triangle and draw-call budgets, Draco
  compression, manual LOD chains.
- Raster-to-vector tracing: lucky.graphics, "How to Convert
  PNG to SVG: Trace, Redraw or Keep It"; potrace and mkbitmap
  documentation via ainewss.org's workflow summary — line art
  as the favorable tracing case, photographs as the failing
  one.

Unverified and marked as such in the text: all effort figures
for manual modeling and segmentation are planning estimates
set as iteration bounds, not sourced measurements; the
practitioner WebGL budgets are guidance from working
practitioners, not a standard.
