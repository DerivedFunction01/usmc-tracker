# Spatial Hiddenness — Whether the Face Presents the Spatial Corpus as a Capability

The account of the spatial discoverability act,
2026-12-21. Published as SPATIAL-HIDDENNESS-2026-12-21.md
in Drive Docs & Specs and Reports & Audits, beside the
zoom and orientation account and the flow and
navigation design of record.

## 1. Basis and method

The owner's question (2026-12-21 16:59 EST): with all
the 3D models and the 2D SVGs made, does it feel
"hidden" what it could do? Played from a game, game
engine, or CAD perspective.

The zoom and orientation account graded whether the
viewer is big enough (FC-25 to FC-31). This act asks
the prior question those criteria do not reach:
whether the face presents the spatial corpus as a
capability at all. A capability can be hidden four
ways: by name (nothing in the navigation model
announces it), by path (the acts between arrival and
the capability are many, deep, or unsigned), by
carriage (the surface stands but the corpus never
reaches it), and by extent (no face states what the
corpus holds or which records it covers).

The current face is read on the checkpoint line's
current base: origin main at checkpoint-016 (G-C4
v3.8.0, commit 6b67812), its tree read in source at
the grading workspace, the deployed face the same
artifact (the deployment of record serves the
checkpoint's published hosted build, default pack
Motor Transport). Evidence class is source throughout,
named where it is not: the checkpoint's bundled
loaded captures are the r6 set and Home-only (the
standing DV-031 finding), so no loaded capture of a
spatial surface stands in the checkpoint's evidence,
and no claim here rests on one. The grading runs in
the devil's-advocate form the plan now requires
(WEBAPP-LOOP-PLAN.md section 5A): the presumption is
that the capability is hidden; each leg below is an
attack, and a leg stands only where the attack failed
on evidence. Every attack names its seed; an attack
with no seed behind it is marked opinion; an
uncovered case is stated as a seed-corpus gap.
Grading and publication only; no code was edited in
this act.

## 2. The corpus as it stands

What the packs hold, counted in the tree:

- EAF pack: 161 asset files (71 OBJ, 89 SVG, 1 JSON),
  and inside it an embedded mesh pack
  (assets/packs/embedded-meshes-v2.1.json) carrying 29
  loadable models with groups, topology, and
  orthographic data. Its manifest states the extent
  in its own file: entry_count 161, format counts
  obj 71 and svg 89, par12_obj_count 0.
- Motor T pack: 147 asset files (64 OBJ, 83 SVG), an
  archetypes file carrying 7 vehicle archetypes, each
  with a mesh path and an SVG path into the pack's
  assets and its dimensions, and a bay and yard scene
  contract (garage bay, motor pool yard). Its
  manifest states assets-154 and archetype_count 7.
- The spatial overlay (src/core/data): 89 entities
  and 76 edges (72 entities and 58 edges on the EAF
  population, 17 and 18 on Motor T).

Total: 308 spatial asset files across the two packs,
29 loadable EAF models, 7 Motor T archetypes with
meshes. The corpus exists. The question is what the
face does with it.

## 3. The census

### H1. Name: no destination announces it

The navigation model carries 14 destinations in four
groups (Ops: Home, Triage, Audit; Inventory: Register,
Place, Plates, Identify; Workflow: Sessions, Custody,
MMP, Work Pkgs; Tools: I/O, Media, Print). No
destination names the spatial corpus, the models, or
the viewer. The spatial matter stands as the fifth of
six sub-tabs inside Home, labelled "Spatial Graph":
the label announces a relation graph, not the model
library, and it stands one level below a destination
that is itself a dashboard. (UnifiedApp.tsx, the
destination model; ReadinessOpsPanel.tsx, the sub-tab
bar.) Evidence: source.

### H2. Path: two acts and a long scroll, at best

On the EAF population, the shortest path from arrival
to the viewer: arrive at Home (act 1: open the Spatial
Graph sub-tab), then inside SpatialGraphTab the
models panel stands below the tab's own head, and
inside that panel the viewer stands at the panel's
foot (SpatialModelsPanel.tsx, the viewer at line 523
of 738), below the compliance status strip, the hero
card, the bay and yard plan, and the queue cards. Two
navigation acts and a full panel of scrolling stand
between arrival and the viewer's stage, and nothing
on the way names the models as the destination.
Evidence: source.

### H3. Carriage: the viewer ships empty

The viewer's own embedded pack is an empty constant
in the source (AssetModelViewer.tsx: the embedded
pack is constructed with model_count 0 and an empty
model map), and the shipped bundle carries the same
state: the hosted artifact's viewer face reads "No
models embedded." The 29-model embedded mesh pack
standing in the EAF pack is referenced by no code in
src, server, api, tools, or scripts (a tree-wide
search returns the file and no reader). The viewer's
only load path is a file the operator supplies: a
"Load Asset .zip" button and drag-and-drop, both
feeding the local zip hydrator. So the path of H2
ends at an empty stage: arrival to manipulating a
model has no route through the face at all. The
models select reads empty; the property inspector
reads "0 loaded"; the canvas renders the fallback
empty mesh over its grid. Evidence: source; the
built artifact's own strings.

### H4. The served population: an explicit refusal

The deployment's default pack is Motor Transport,
and on that population the models panel returns
before any spatial content (SpatialModelsPanel.tsx,
the isMt branch): one paragraph, "No bay or
equipment mesh contract is attached to this pack
yet. EAF reference models are hidden to keep packs
strictly isolated." The pack it describes carries
147 asset files, 7 archetypes with mesh and SVG
paths, and a bay and yard scene contract (section 2).
The relation graph around the paragraph does stand
on Motor T (17 entities, 18 edges): the face serves
the population the relations and withholds the
models. The sentence's ground, pack isolation, is a
data-scoping rule; nothing in it requires the
assets the pack itself ships to be unreachable.
Evidence: source; the pack's own files.

### H5. Extent and coverage: stated nowhere on a face

No surface states the corpus's extent: no model
count, no mesh count, no coverage figure stands on
the panel, the viewer, Home, or any destination.
The extent statements exist only inside pack
metadata files (section 2), which no surface reads
aloud. The panel's status strip states one hero
model's identifier, iteration, and verdict: the
provenance of a build, not the extent of a library.
Coverage, which items carry a model and which do
not, is stated nowhere: the item record carries no
model standing in either direction. Evidence:
source.

### H6. The item path: one invisible door, opening on the empty stage

No act on any item record reaches its model: the
Register detail offers no inspect-model act, and
Plates' inspect path reaches the plate, not the
model. The one path that exists is the command
palette's spatial jump (CommandPalette.tsx: the
palette dispatches the spatial jump event the panel
listens for): unsigned, undiscoverable except by
palette search, and it lands in the viewer of H3,
empty. Evidence: source.

### H7. Manipulation: the attack that fails

The toolset, read whole in AssetModelViewer.tsx,
is of the seeded class in kind: drag orbit with a
ViewCube (snap presets, lock-orbit with click
picking on the model), five camera presets on keys
1 to 5, wireframe, an X-Ray mode (translucency with
the wire standing), reversible isolate with ghosting
(I, Esc restores), a non-destructive section slice
on two axes (Shift+X), exploded-assembly separation,
an outliner carrying group visibility and a
bidirectional hover sync between the parts list and
the geometry, animated focus to a picked group, a
HUD, and a property inspector contextual to the
active model. No seed in section 4 convicts this
toolset; once a model stands in it, the manipulation
is the class the seeds describe. One absence is
ground, not defect: no measurement act stands, and
none is claimable, because the pack contract holds
dimensional_claim false (nominal geometry only); the
seeds' computed acts (Protection Analysis's
penetration result) rest on a simulation model this
corpus expressly does not carry. The hiddenness is
not in the toolset. It is in H1 to H6: name, path,
carriage, extent.

## 4. The grading

**War Thunder's hangar (Gaijin, at the publisher's
sources; zoom account section 2.1).** The vehicle is
the surface: it stands full-size in the hangar, the
stats card overlays it, and the inspection modes
(Armour, X-Ray, Protection Analysis) layer over that
model. The capability is the home the player returns
to, not a sub-tab of one. Against H1 and H2 the
attack succeeds: this face's model stands unnamed in
its navigation, fifth sub-tab down, at a panel's
foot. Convicted by the comparison.

**Destiny 2's inspect and Tarkov's inspect (Bungie
and Battlestate, at their sources; zoom account
section 2.1).** One act from the inventory grid opens
the item full-screen with its acts inside. Against
H6 the attack succeeds: no act from any record opens
its model, and the one jump that exists is unsigned
and lands empty. Convicted by the comparison.

**The game engines' scene presentation (the
viewport as the primary surface, the hierarchy and
inspector around it, the asset browser announcing
its library).** This attack is marked as resting on
a seed-corpus gap: the specimen register (37
products, ten categories, read whole for this act)
contains no game engine and no CAD tool; VS Code and
Figma are its nearest specimens and neither is a
scene editor. The engine form reaches this programme
only through the home-defect register's CAD anchor
and the design's adoption of it, not through a
seeded product of the class. The gap is recorded
here as a seed-corpus gap, the second this programme
has filed (the first: DV-017's events-density case,
gemini-critic-7.md). What can still be said on the
register's own evidence: Figma's canvas membership
(the canvas is the surface, panels and inspector
around it) and VS Code's zoned workbench both invert
H2's order, the working surface first and the
apparatus around it. On that narrower ground the
attack succeeds: here the working surface is last
and smallest in its own panel. Convicted on the
narrower ground, the gap standing.

**CAD viewport-first discipline (the home-defect
register's anchor; adopted by the design at section
6.4).** The viewport first, the inspector contextual
to the selection, tools standing only while their
object stands. The current face inverts each term:
the viewport is the panel's last component, the
inspector reads an empty mesh's zeros, and the
tools stand complete over no object. Against H3 the
attack succeeds. Convicted by the comparison.

**T9's extraction (this side's seed, from the ATAK
manual): the map is the whole display; there is no
home separate from the map.** The spatial corpus's
home here is a sub-tab inside a Home that is a
dashboard of other matters. Against H1 the attack
succeeds on this side's own seed. Convicted by the
comparison.

**Attacks that failed.** The manipulation toolset
(H7) stands against every seed named above. The bay
and yard sector plan (FB-T9's device: sector zoom,
the whole one act away) stands, graded standing in
the zoom census (ZP-04's ground) and not re-opened
here. The media viewer's lightbox stands (the zoom
account's C6). The hiddenness is not a toolset
finding and not a size finding; ZP-01 and ZP-02
stand open beside this account on their own legs
(the focused form, the axis), and this account does
not move them.

**Verdict: hidden.** On the population the
deployment serves, the capability is an empty-state
paragraph (H4). On the population where its panel
stands, it is unnamed in the navigation model (H1),
two acts and a panel's scroll from arrival (H2),
empty when reached, its 29 loadable models readable
by no code path in the tree (H3), its extent stated
on no face (H5), and unreachable from the records it
models (H6). The one thing that is not hidden is
the toolset's design (H7), which no operator can
reach. A capability hidden by name, by path, by
carriage, and by extent is hidden in the owner's
sense: the face does not say what it could do,
because on the face, it cannot do it.

## 5. The design check

The adopted design (flow-navigation-design.md) is
checked against each finding. Where it already
answers, the finding's cure form is the design's
section. Where it is silent or weaker than the
seeds, the gap is the design's, filed here and
priced for its next amendment.

**Answered by the design.** The viewer's form:
section 7's per-class table carries the 3D model
viewer row whole (the viewer opens as a dedicated
surface at working size, carrying its toolbar,
outliner, and inspector; landscape on request; never
a squished canvas embedded in another surface's
panel), which is ZP-01's alternative adopted. The
viewport discipline: section 6.4 (the viewport
first, the inspector contextual to the selection,
tools standing only while their object stands). The
jump law: section 3.9 with FC-31 (a jump between
surfaces on one record carries the record), which
governs H6's cure once a model stands to land on.

**DG-1: the model of record gives the capability no
home (design gap, priced 1).** Section 3.1 folds the
spatial graph into Place as its matter, and the 26
destinations name no entry for the model viewer or
the model library, rowed or unrowed. The viewer's
form is designed (section 7) but its place in the
navigation model is not: the design repeats, one
level up, the burial the current face commits (a
class inside a destination, as the current face has
a sub-tab inside Home). Weaker than the seeds: the
hangar and the asset browser announce the library as
a first-class surface. The amendment: the model of
record carries the spatial capability as a named
entry with its row-admission stated under section
3.2's rule, its home decided on the record (a
destination of its own, or Place's named first
matter with the viewer as its standing surface, the
pick stated with its reason).

**DG-2: carriage is nowhere stated (design gap,
priced 0.5).** The design states the forms of
surfaces that stand served; it never states that
the viewer opens loaded with the standing pack's
models as its standing state. Carriage is
mechanically the pack and adapter layer's, but the
design is the record that settles standing states,
and a build faithful to the design as written could
still ship the empty viewer behind a dedicated
route. The amendment: one standing-state clause in
the spatial form (the viewer opens on the loaded
pack's model set; the file-supplied load stands as
an additional act, not the only one).

**DG-3: no extent or coverage statement is designed
(design gap, priced 0.5).** Home states its data
basis under the design; no form states the spatial
corpus's extent on its surface or a model's standing
on the item record. The amendment: a coverage
statement form for the spatial surface (the corpus's
counts, served from the pack manifest the build
already carries) and a model standing on the item
record in both directions (carries a model, carries
none), in the register's served-count form.

**DG-4: the population condition is left with its
loophole open (design gap, priced 0.25).** Section
6.4 stands the picture "where the population carries
geometry." The Motor T pack carries geometry (147
files, a scene contract, 7 archetypes), so read
plainly the design already convicts H4; but the
design never names the case, and the current face's
isolation sentence survives as an unexamined reading
of the condition. The amendment: the condition is
stated against the pack's own contents (a population
carries geometry when its pack carries spatial
assets), and a pack-isolation rule is stated to
govern data scoping, never the reachability of a
pack's own assets.

## 6. Rows filed

Filed in the canonical gap register as its section
13 (SH-01 to SH-05), each row carrying its seed
comparison and its cure form. All stand on Gemini's
line (G), owner unclaimed. Cross-points: ZP-01,
ZP-02 (the size and axis legs, standing open on
their own evidence); RP-117 (the spatial panel's
embedded composition); SN-09 (Place's map form).

- SH-01: no destination names the spatial capability
  (H1). Cure form: DG-1, then the entry in the model
  of record. Price: 1.
- SH-02: the viewer ships empty; the pack's models
  are reachable by no code path (H3). Cure form:
  DG-2's standing state, then the carriage leg
  through the pack and ports seam for both
  populations. Price: 2.
- SH-03: the Motor T branch hides a pack that
  carries its own spatial corpus (H4). Cure form:
  DG-4, then the branch cure: the pack's scene
  contract and archetypes stand in the panel as the
  EAF population's do. Price: 1.
- SH-04: no face states the corpus's extent or an
  item's model coverage (H5). Cure form: DG-3's
  statement forms, served from the pack manifest.
  Price: 1.
- SH-05: no act on an item record reaches its model
  (H6). Cure form: an inspect act on the record, in
  the inspect class's form, landing on the model
  under the design's jump law; rides SH-02's
  carriage. Price: 1.

Standing, recorded here and not filed: the
manipulation toolset (H7, of the seeded class in
kind); the bay and yard sector plan (the zoom
census's ground); the media viewer (the zoom
account's C6).

With section 13 filed, the register stands at 429
items: 404 open, 7 implemented-unverified, 15
closed-verified, 3 closed-other.
