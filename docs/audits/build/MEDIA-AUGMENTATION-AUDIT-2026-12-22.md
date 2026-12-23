# Media-Augmentation Audit — the Original Plan, the Current Build, and the Seeds the Design Still Needs

Mode: Challenge (the tracker's declared default for checkpoint and
candidate gradings), under the harsh_ui_critic three-file form
(SKILL.md core, challenge.md machinery). The critic legs ran on
source and held-record evidence (Level D) plus the prior passes'
driven record; no live-browser drive ran in this act, and every
leg that needs one is recorded unexercised, never passed.
Build graded: checkpoint-021 (G-C4 v3.13.0, FINALIZED_IMMUTABLE)
as it stands on main at 56d36d2 and deployed. Commissioned by the
owner 2026-12-22 09:34 EST. No code was edited; the owner's
pause stands.

Outcome counts, Challenge form: claims standing 2, fallen 11,
unattacked 2. The standing claims are narrow (text search reaches
a record; the 3D viewer's geometry focus and the bay map's zone
zoom work as geometry). Every claim that media augments search,
that an operator can point at media and land on a part, or that
one menu targets parts and assemblies, falls.

## Part 1 — The original plan, recovered from the handoff zip

The founding artifact is eaf-inventory-tracker-handoff.zip
(Drive file 1WSlWdI-GqQlP5ludZQIq3NliW1mj0f_K, updated in place
2026-12-19, 2,944,200 bytes, MD5 39441ffe…), recovered here from
its already-extracted cold-verify copy
(~/workspace/tmp-gate/cold-verify/eaf-inventory-tracker-handoff/),
read as text. The plan the zip carries is not a media decoration
plan. It is a media-mapping substrate with a plate contract, and
search augmentation is its stated purpose.

### What the package carried

- Renditions only. The package carries compressed renditions and
  standalone payloads, hash-verified; originals are referenced
  by pointer and hash and held in the source store, re-attached
  by hash where a package needs them (README.md, Layout;
  docs/PLATE-CONTRACT.md, Findings first). assets-manifest.json
  enumerates 10 not-carried originals (7 JPEG, 3 PNG, 361 KB to
  4.77 MB) by asset ID, hash, storage key, and size only; it
  does not enumerate the carried renditions individually.
- Photographs: the DCP source file yields 4 embedded images
  (2 unique photographs) for PLT-DCP; the General Maintenance
  Toolkit source file yields 16 embedded images (8 unique
  photographs) for PLT-TOOLROOM. Each unique photograph stands
  as two payloads: the byte-exact original and its display
  rendition (JPEG, quality 80, long edge at most 1600 px),
  linked by rendition_of (docs/PLATE-CONTRACT.md).
- Plates: 10 plate records in four source-grade classes
  (PLT-M31-PROXY, PLT-BAK12, PLT-E28, PLT-LIGHTING, PLT-AM2,
  PLT-DCP, PLT-VIPIR, PLT-F95, PLT-TOOLROOM, PLT-GEOPROBE),
  each with a completion mode (fill, mimic, redesign). A plate
  is a depicts-mapping whose region structure supports
  callouts, promoted to a plate record; a plate with no held
  image renders its source description and grade, never a
  manufactured placeholder.
- No mesh, GLB, traced SVG, 360 capture, video, or audio
  payload is enumerated in the package. 3D exists in the plan
  as Rung 4 of the representation ladder, behind an adapter,
  degrading to the assembly's 2D plate; the hand-authored 2D
  SVG index over the location tree is the spatial map's form
  (docs/DESIGN-PLAN.md; docs/FRONTEND-BRIEF.md).

### The attachments: media bound to entities, both ways

Every input artifact (manual, manual page, photograph,
screenshot, document, listing, recording) is mapped to the
entities it covers through an assets pointer record and a
media_mappings row per link. Each link states a coverage kind
(depicts, documents, evidences) and a region (page, figure and
callout, hotspot area in normalized coordinates, timestamp
range). The mapping is many-to-many and navigable both ways:
entity to every artifact that covers it, artifact to
everything it covers (docs/SPATIAL-REPRESENTATION.md, The
substrate).

Callouts bind item to plate in both directions: plate_callouts
rows (plate_id, item_id, callout_no, hotspot) with the item
side carrying items.plate_id, items.callout_no, items.hotspot
redundantly for lookup. One callout per item per plate;
numbering is the source's own, never renumbered or
synthesised; a callout that cannot name a register item is not
anchored; photographs state no callouts (a labelled item in a
photo is an observation note) (docs/PLATE-CONTRACT.md).

### Which step of search each attachment augments

The plan names no numbered SEARCH procedure; its operative
decomposition is Locate, in four questions a representation
earns its rung by answering faster: (1) which system and
assembly does this part belong to; (2) which plate or figure
shows it; (3) which callout or region on that plate is it;
(4) which physical place is it in, answered by the location
tree, never by the asset (docs/SPATIAL-REPRESENTATION.md,
Locate-sufficiency). The mode set routes by task: Locate to
the cheapest mode that pins the part, Identify to the mode
with the discriminating detail, Orientation to the mode with
the structure; a mode set must contain at least one
locate-sufficient mode before any other mode is built.

The media-first design is explicit, in three places:

- The Plate view "kills the manual-flipping workflow: select
  a part and see it highlighted on its plate; select a callout
  and land on the parts-list row" (docs/FRONTEND-BRIEF.md).
  Plate-contract view behaviour: select a part and the view
  highlights its callout and hotspot; select a callout and
  the view lands on the corresponding parts-list row.
- The plate-first seed, sharpened: "The manual page is the
  home: systems open on their plates, and parts work starts
  from the diagram and lands on the register." Diagram and
  parts list are one coupled surface with selection shared in
  both directions: "select a row and the diagram selects and
  moves to the part" (the plan's zoom-to-part statement).
  "Search lands on plates, results grouped by illustration
  with a view-in-context jump, so an ambiguous name is
  resolved visually before commitment." Where-used rides on
  every part as a counted entry landing on each plate with
  the callout highlighted. A lookup session accumulates a
  pick list across plates. Home act: "find the part on the
  diagram" (docs/EXPLORATION-SEEDS.md).
- Identify-in-hand: one entry accepts a number fragment, a
  name, a photo, or measured attributes, and returns ranked
  candidates, "every candidate landing on its plate or its
  location photo for visual confirmation, because a candidate
  is a lead and confirmation is visual"
  (docs/EXPLORATION-SEEDS.md).

Location search is recognition, not description: "Search
moves the drawing: a hit's zone highlights and the path to it
renders on the plan." Location nodes carry photos of the
actual shelf section, container interior, or drawer; item
photos identify the thing, location photos identify the
place, and the two are not conflated (docs/EXPLORATION-SEEDS.md,
Location-first, sharpened). Performance is priced in hops:
one act of navigation between a task's start and its answer.

### The targeting navigation the plan specifies

No single named menu component stands in the plan. The
targeting apparatus is four cooperating forms: (1) graphical
browse of plate thumbnails by system with one search box over
all of it, entry by fleet and system scope first, search
returning plate-grouped aggregates before any single plate
opens; (2) two callout forms on the plate, one identifying a
leaf part and one opening a deeper plate, with the selected
end item as a persistent scope over every plate; (3) the
lockdown doors: the hold board as home, the coupled plate
surface and the place surface as peer finding doors, sessions
as the act layer, the identify utility as a global doorway;
(4) the place surface: one drawn plan, every location-tree
node a shape on it, the same drawing recolored by switchable
lenses (located-ness, fullness, last-verified age, shortfall
presence), unlocated items in a permanent no-location tray,
navigation spatial with the tree as its exact form. The
shadow board adds container, then cavity, then item; the
count session is a walk in position order.

### What cannot be recovered whole

- The carried-rendition census: the manifest names no carried
  asset individually, so the rendition count and formats
  cannot be stated from the package documents.
- The asset-to-entity binding of the 10 originals: which
  AST ID belongs to PLT-DCP or PLT-TOOLROOM lives in the
  fixtures index (assets.csv, media_mappings.csv), outside
  the documents read; the 10 originals and the 10 unique
  photographs coincide in count and cannot be proved 1:1.
- Anchored callouts: the package's count is zero on the EAF
  side (no held source states one; every plate_id, callout_no,
  and hotspot blank). The research-home plan
  (SPATIAL-REPRESENTATION-PLAN.md) states the Motor Transport
  sample already carries 62 source-stated callouts across its
  plates (Figure 144 carrying items MT-00003 onward); the
  package documents do not restate that figure, and a reader
  of the package alone would miss it.
- Originals, by design: pointer and hash only.
- The research-home spatial plan also carries what the
  package drops: the commercial findings (Partful, Cortona3D,
  CDS against Documoto, converging on bidirectional
  selection), the priced options table, the interaction
  matrix, and the smoke-test plan on two fixed subjects
  (BAK-12 Sheave Assembly, HMMWV Figure 144) reporting locate
  time, identify time, and cost per mode.

That recovered plan is this audit's design of record.

## Part 2 — The current build graded against it

Evidence: the checkpoint-021 tree read whole over its media,
search, spatial, and plate surfaces (src/views, src/ui/media,
src/themes/g-c4-unified, src/views/ops, src/core/data), against
the plan above and the prior graded record. Driven legs at
viewports: none in this act (source-only commission); the
loaded-state legs stand on passes 8 to 12's drives and are
cited as such. Unattacked: server and API media routes; the
hand-loaded asset-pack path, which exists in code and which
the shipped corpus does not exercise.

### Question (a): does the media augment the search process?

Verdict: FALLS. Every search path in the build is text in,
text or record out, and no path crosses between search and
media in either direction.

- Register search (Register.tsx) matches id, names, part
  number, NSN, system, location; its result opens the Register
  detail, whose media leg is a text list of photo IDs and
  captions ("Photographs held against this item"): no image,
  no viewer, no click. ZP-06 stands unrepaired on cp021.
- Identify (Identify.tsx, searchIdentifyCandidates) matches
  name, PN, NSN, commercial equivalent, LCN, notes; selecting
  a candidate renders an inline panel inside Identify and
  navigates nowhere: not to the record, not to a plate, not
  to media. The plan's identify form lands every candidate on
  its plate or location photo for visual confirmation; the
  build's candidate lands on a text panel.
- The command palette, the build's one cross-cutting finder,
  declares its asset scope empty (CommandPalette.tsx:
  assetActions = []), caps part actions at the first 120
  items, and routes parts to the Register only. Against the
  612-row Motor T population, most parts are unreachable by
  the omni-finder at all.
- The one search-to-plate path (a BI row's plate button)
  reaches a plain plate image with no zoom, no overlay, no
  callouts, and a parts table whose rows do not click, so
  plate-to-record fails on the same surface (ZP-05 stands).
- Media to record: no code path. The Media tab's asset and
  entity modes switch selection inside the tab only; its
  props carry no routing callback, and the app passes none.
- The Media tab itself has no text search: relation filters,
  mode tabs, and a paginated asset list; By-Entity is an
  unfiltered scroll list.
- The media viewer's in-page search stands in code and has
  nothing to search on the shipped corpus: of 16 assets in
  media-mappings.json (10 EAF, 6 MT), zero carry a view,
  thumbnail, PDF, or text-layer key, and 12 of 16 notes read
  "External image reference (not embedded)". The viewer falls
  to its wireframe branch and its search matches an empty
  span set, zero hits by construction.

Standing narrowly: text search reaches a record (Register,
Identify, BI). That is the incumbent's text leg, not the
plan's augmentation.

### Question (b): point at the media first, zoom to the part or assembly

Verdict: FALLS as stated; one sub-claim stands in part.

- Plates (Plates.tsx): index to detail is a plain image where
  a payload is cached, a parts table (callout, item, part
  number; still no NSN, MT-05), and a count sentence about
  anchored callouts. No hotspot or callout overlay, the image
  does not click, the rows do not click. Display beside a
  list, the exact form the owner named.
- Media regions (MediaViewer.tsx): in the wireframe fallback,
  region boxes hover and click to highlight in place with
  legend sync; on a real image layer the same layer is
  aria-hidden with no handlers. The viewer exposes no region
  or entity callback, so a region can never select or
  navigate. The region data is templated, not callouts: 60
  mappings use 20 distinct rectangles; every plate mapping is
  the full frame; item mappings cycle identical small boxes.
- The 3D viewer is the one surface where geometry focus is
  real: hover hit-tests group centroids; click-pick selects a
  group only with Lock Orbit on; frameSelected (ViewCube FIT
  or F) animates the camera to the selected group's bounds.
  The outliner syncs selection and hover both ways. But the
  selection terminates at mesh-group name strings: the
  inspector serves asset, queue, topology, models, basis, and
  no part number, NSN, location, or Register link for the
  model or any group. Zoom to the part exists; the part's
  record does not.
- The direct part-jump is dead code: the spatial panel's
  listener handles jump kinds part, model, and zone, and no
  emitter anywhere emits them; the palette emits spatial
  jumps only for family and drill kinds. The claim that a
  list or search result can jump the view to a part falls on
  an unreachable path.
- The bay SVG does zoom to zone (animated viewBox reframing,
  yard to bay to tool room) and opens one hero model from two
  slots; its targets are locations and the hero model, never
  parts or assemblies, and no record opens from it.
- The five 2D ortho cards are display-only: no click, no
  open-large, no zoom (ZP-03 stands).
- Carriage credit, where the attack fails: the cp016-era
  empty viewer is cured. Embedded mesh packs (29 EAF, 7 MT)
  render on first load, the Motor T branch renders the viewer
  and archetype cards instead of the earlier refusal, and
  fullscreen with an orientation-lock attempt stands in
  source (ZP-01's focused form). None of it creates a
  part-to-record path. The F144 record is still field-shifted
  in cp021's media-mappings.json and still external-referenced
  (MT-09 unrepaired).

### Question (c): one navigation menu to target parts and assemblies

Verdict: FALLS. Targeting is scattered across at least twelve
surfaces, and the surfaces contradict the plan's doors.

- The rail carries 14 destinations in four groups; none names
  Spatial, Models, or Viewer (SH-01 stands). Spatial exists
  only as a sub-tab one level below Home; the Media tab is
  reachable by two doors (Tools route and Home sub-tab), two
  doors to one component.
- Five separate searches exist (Register, Identify, BI
  slicer, spatial graph, grouped-family), each with its own
  result form and its own exits, plus the palette, the plate
  index, the model panel's select and cards, the media tab's
  modes, and the place tree: no surface lets an operator
  target a part or assembly and choose its representation
  (record, plate, media, model) in one place.
- The zoom-to-node act from MMP and work packages sets the
  Spatial tab and passes a node ID that nothing consumes;
  selection lands on the default focus entity. A targeting
  act that arrives nowhere is worse than none: it reads as
  arrival.

### The near-pass claim, attacked

Pass 12's PASS_WITH_MINOR_P2_NIT over checkpoint-021 does not
cover this ground, and any reading of it as a pass on media,
search, or targeting is an overclaim of the form pass 12
itself convicted on DV-031. Pass 12's substance is RP-128 to
RP-132 and the DV-031 pins; its finding 8 states that SH-01's
destination leg, SH-04's item-record leg, SH-05, ZP-03, ZP-05,
and ZP-06 stand unattacked in that pass, and IP-5 (spatial
completion) is not touched in substance. On this audit's
ground those rows were re-attacked against cp021 source and
fall as recorded above. The checkpoint line's own improving
claims (carriage cured, MT refusal cured, RP-127 closed) stand
where they were graded; they are carriage and label claims,
not augmentation claims.

## Part 3 — External seeds and the structure vocabulary

### Seed set A: base-building games, the placement-map model class

Researched from publisher wikis, official-adjacent wikis, and
substantial guides; each entry names its source. Community
wikis are flagged where they are the best available source.

1. Ghost blueprint placement with rotate, flip, and
   force-place that names what it displaces (Factorio,
   wiki.factorio.com/Blueprint). Transfer: placement on the
   tracker's map lands as a ghost preview state, not a
   committed record, with rotation before commit and an
   explicit force that names the displaced, never a silent
   overwrite.
2. Continuous overview-to-detail zoom crossing chart and
   world views at the cursor, plus a shareable map ping
   (Factorio, wiki.factorio.com/Controls). Transfer: one
   continuous zoom from whole-site schematic to the placed
   item, no mode switch, position never lost; a ping can be
   dropped on an exact spot.
3. Pipette (pick the thing you are looking at) and an
   information overlay mode superimposing per-entity data on
   the built map (Factorio, Controls). Transfer: a placed
   item offers "place another like this" and "open its
   record" from the item itself; a toggleable layer overlays
   identity and status on every placed item without opening
   each one.
4. Three-state placement validity: fits, soft clash (warn),
   cannot fit (block), with connector points shown while
   positioning (Satisfactory Build Gun; community wiki,
   satisfactory.fandom.com/wiki/Build_Gun). Transfer: the
   placement preview needs three states, not two, and the
   structure's anchor points visible while positioning.
5. Lock the preview, then nudge in fixed increments
   (Satisfactory; keymap.io controls listing). Transfer:
   fine positioning is lock-then-nudge on a known grid
   increment, not freehand drag precision.
6. One categorised catalogue for placement, zones and objects
   in the same menu (RimWorld Architect menu,
   rimworldwiki.com/wiki/Architect). Transfer: the placement
   catalogue groups by the operator's own spatial categories,
   area first then type, with area-drawing and object
   placement in one flow.
7. Select-to-inspect pane anchored to the selection, with
   same-type multi-select aggregated as a count (RimWorld,
   rimworldwiki.com/wiki/User_interface). Transfer: tapping a
   placed item opens one consistent inspect panel; selecting
   several identical items shows count and shared record.
8. Named single-purpose overlay layers, one act each,
   recolouring the same base map (Oxygen Not Included
   overlays; community wiki controls page). Transfer: the
   map carries a small set of named overlays (occupancy,
   condition, last-verified, shortfall), each one tap, over
   the identical layout; this is the plan's lens set in game
   form.
9. User camera bookmarks and a Home view (Oxygen Not
   Included, same source). Transfer: named saved views of
   the map (a bay, a shelf, a room) jumped to directly, with
   one always-available whole-site view.
10. Opening a tool auto-activates its matching map layer;
    selecting a building opens its card with the numbers
    that decide the next act (Cities: Skylines II Info
    Views; fan wiki guide, wikiskylines.com). Transfer:
    entering a work mode (placing, counting, auditing)
    switches the map to that mode's layer; selection
    surfaces a compact decision card.
11. Catalogue browsable two ways, by room and by function,
    with an eyedropper that names what it points at,
    duplicates it, and focuses the catalogue on it (The
    Sims 4 Build Mode, thesimswiki.com). Transfer: the same
    catalogue by location and by type; point at a placed
    item to jump to its catalogue record.
12. List-to-map zoom-to: announcements and unit lists jump
    the camera to the thing (Dwarf Fortress,
    dwarffortresswiki.org Announcement and controls).
    Transfer: every list, search result, and alert carries a
    zoom-to action that centres and frames the exact placed
    item; list and map are two views of one selection.

### Seed set B: professional media-first part targeting

1. Bidirectional hot-spots: hovering a callout illuminates
   its hot-spot; clicking it scrolls the parts list to that
   line; selecting a line highlights the callout (electronic
   parts catalogues of the Snap-on, Caterpillar SIS, John
   Deere Parts ADVISOR class; parts-technician study guide,
   open-exam-prep.com). This is the plan's coupled surface,
   stated as the industry core pattern.
2. Identity filtering at both illustration and part level,
   type-what-you-know search, and multiple look-ups kept
   open as switchable jobs (Snap-on EPC 5, first-party,
   sbs.snapon.com). Transfer: scope the visual itself to the
   asset in hand; concurrent look-ups as switchable jobs.
3. Graphical component selection as a first-class
   alternative to the text search tree (TecDoc Catalogue
   Graphics module, first-party, shop.tecalliance.net):
   click the part in the graphic to retrieve the component.
   Pointing at the picture is a complete entry path, equal
   to text search.
4. Click a part in the list and the graphic shows that
   part; the graphic carries zoom, reset-view, and
   open-full-size controls; search scoped by serial
   (Caterpillar SIS 2.0, dealer guide,
   toromontcat.com). Transfer: list selection isolates the
   part in the graphic; reset and open-out are explicit
   controls, not gestures to discover.
5. Colour-coded floor map with switchable heat layers,
   click-a-bin live contents, and detail collapsing to zone
   aggregates below a zoom threshold, plus a pick-walk route
   overlay (Visual Warehouse for Dynamics 365 Business
   Central, vendor page, proappslabs.com). Transfer: zoom
   changes the unit of display honestly (items at detail,
   zone aggregates wide), and click-any-cell serves live
   contents.

Seed-corpus gaps, stated: no seed in either set is a
military RPSTL workflow itself (the incumbent's own form is
the book, graded in the Motor T audit); Minecraft, Valheim,
and Fortnite Creative were not swept, the twelve Set A
mechanics already covering placement, selection, camera, and
layers across six games.

### The generic-structure vocabulary

Originated from the deepened persona set (personas.md,
2026-12-22) and the held location register (463 nodes:
site, space, storage unit, container, position). Each
structure names the persona flow that needs it and the
behaviour it must support. A structure with no containment,
address, or search behaviour is furniture, and the map's
objects must not be furniture.

| Structure | Persona ground | Behaviour it must support |
| --- | --- | --- |
| Shelf unit with numbered positions | P7 QA Auditor and P1 Maintainer: the Grey Shelf, positions #1 to #15 plus floor positions, Gray Box, PPE Crates, wall-mounted (locations LOC-005, LOC-018 to LOC-036); its standing defect is staleness invisible until a count | Holds at named positions; each position addressable and searchable; carries per-position contents and last-count state on the map (the plan's last-verified lens reads it) |
| Tool cabinet / toolbox with drawers and slots | P1 Maintainer F1/F2 and P2 Custodian: Red 950 toolbox (7 drawers), Black Toolboxes TB1 to TB3, GM-1/GM-2 kits (8 drawers, 199 slot rows) (LOC-007 to LOC-012) | Contains by drawer and slot; a slot is filled or stands as an obvious empty cavity (the shadow-board form); shortage state per container; counted line by line before issue |
| Shadow board / tool board | P1 F1: the identity facts name container, locker, and board per draw; P2 verifies etched control numbers | Holds one tool per outline; absence visible at a glance without a search; the board is the fastest locate surface the personas own |
| Kit case (hard case, pack, pouch set) | P1 F2 count-before-issue; P9 Custody Holder: DCP kit cases 5301 and 5103, DCP-F83 in a Pelican 1720 case, VIPIR-L204 as ILBE pack plus pouches (LOC-014 to LOC-017) | Holds a kit as a set with a standing inventory list; opens to its contents; issued and returned as one object; count state rides the case, not its members |
| Shipping container (ISO 20 ft, Quadcon class) | P2 Custodian and P4 Expediter: the container yard (LOC-003), the 20 ft ISO container holding F-95 matting (LOC-013), the F70 sheet-per-container population | Holds bulk; issued by number; joint inventory at draw and return; interior searchable by position; stands outdoors on the yard face of the map |
| Crate | P7 and P1: PPE Crates as a Grey Shelf position (LOC-035) | Holds grouped consumables; stackable; contents listed as a group, counted by exception |
| Locker | P1 F1: locker named in the draw's identity facts beside container and board | Holds per-person or per-crew custody stock; custody state per locker; searched by holder |
| Drum (55-gallon) | P4 Expediter (HAZMAT receipts and the order tracker) and the fluid/hazmat stock the packs carry | Holds liquid by type; carries fill and hazard state; placed only in rated areas (the placement-validity seed reads it); counted by drum, not by unit |
| Fuel can (jerrican) | P4 Expediter and P1 Maintainer field draws: fuel as a carried consumable beside the drum stock | Holds liquid in small quantity; portable (moves with a task, returns or is consumed); hazard state as the drum's |
| Work table / bench | P1 F2 and P5 Production Control: the count and kitting acts happen on a surface; the bench is where a container's contents are laid out against its list | A staging surface, not storage: holds temporarily during a count or kit build; the map shows what is staged on it now; nothing's home is a table |
| Bookshelf (publications shelf) | P6 QA Auditor and the unit's required-publications register (34 files): manuals and TMs are held, versioned stock | Holds documents by publication number; version and currency state per item; searched by number, the document form of the plate's source-document binding |
| Chair | No persona flow stores, searches, or counts by a chair | Placeable room furniture only: no containment, no address, no search semantics. Carried in the vocabulary because the owner named it; graded as the vocabulary's furniture bound: a map that lets a chair carry inventory has failed the vocabulary, not extended it |
| Garage bay | P1 and P10 Motor T Maintainer: the indoor bay (LOC-002) where vehicles and end items stand for work | Holds an end item under work; the bay's standing job and its vehicle are the map's largest selectable objects; parts drawn for the job stage here |

What the current build carries of this vocabulary: the
location tree's node kinds (site, space, storage unit,
container, position) and the bay SVG's zone names (yard,
bay, tool room). What it lacks: every structure as a typed
object. No shelf, cabinet, case, crate, drum, or can type
exists in the build's data or surfaces; containers stand as
tree nodes and text, not as placeable, openable objects with
positions and cavities; the spatial surface's selectable
objects are zones and mesh groups, not structures; and no
placement act exists at all (nothing can be placed, moved,
or ghost-previewed on any map in the build). The vocabulary
is the placement map's catalogue (seed A6), and the build
has neither the catalogue nor the map it catalogues for.

## Rows filed

Gap register section 15 (MA), all open, cures structural, no
explainer prose in any cure: MA-01 search-to-media exits (2);
MA-02 media-to-record navigation (1.5); MA-03 the coupled
plate surface (3); MA-04 the part-jump emitter and
list-to-map zoom-to (1.5); MA-05 one targeting surface (2);
MA-06 shipped media carriage for the viewer (2); MA-07 real
region data in place of templated rectangles (2.5); MA-08
the placement map and the generic-structure catalogue (5);
MA-09 map overlays and saved views (1.5); MA-10 the
zoom-to-node act landing on its node (0.5). Total priced
21.5. Cross-points stand on the rows: ZP-03, ZP-05, ZP-06,
SH-01, SH-02, SH-04, MT-01, MT-05, MT-09, IP-5.

## Part 4 — The EAF side's own instruments: Geoprobe, M31, DCP

The spatial view graded against the instruments the EAF side
actually holds, on the flows those instruments imply (find this
gear, inspect its parts, land on its record). Counted acts are
from app arrival; arrival lands on Home with no Spatial entry
in the rail, so every instrument's route opens with one act
(the Spatial sub-tab below Home) that the rail should have
carried.

What stands: all three instruments have embedded meshes in one
canvas viewer. The M31 is the Q1 hero (34 named groups, 57/57
part-number parity, nominal only). The Geoprobe is a Q3B mesh
(MAJ-02-GEOPROBE, 10 groups, proxy basis). The DCP is a Q3B
mesh (MAJ-01-DCP-F83, 14 groups, held-roster proxy geometry;
its card claims a 51-row roster, unlinked). The viewer's
machinery is shared and real: orbit, pan, zoom, explode,
X-ray, slice, wireframe, ortho grid, outliner with group
select, hover sync, hide, and ViewCube presets.

Navigation, priced:

- M31: 1 act to the model, because the viewer defaults to it.
  The default is an accident: the hero's model_id is
  "PRIMARY-ASSET", which is not a key in the embedded pack,
  and every M31 entry point passes it; the M31 appears only
  because the viewer falls back to the first model in its
  list. Find graded A-minus, by fallback. Inspect: 1 act to
  the outliner, 1 per group, F frames it. Record: no path
  exists, at any number of acts.
- Geoprobe: 3 acts (Spatial sub-tab, viewer model select,
  choose the Q3B entry), or 2 clicks and a long scroll past
  the hero card, the bay card, and the MRO cockpit to the
  shared Q3B card. Inspect stands as the M31's machinery over
  10 groups. Record: no path exists.
- DCP: 3 acts, the same form, 14 groups. Record: no path.

The dead routes are the same for all three: the palette's
asset scope is empty and its spatial jump kinds for model
and part are wired but never emitted; the spatial graph holds
all three as plate entities (PLT-GEOPROBE, PLT-DCP,
PLT-M31-PROXY) with no scene bindings and no entity-to-model
wiring, so selecting one shows role and edge text and nothing
else; and no link runs between Register and viewer in either
direction (no shared model-to-item key exists to run on).
Against the implied flow the grades are: find, M31 A-minus,
Geoprobe C, DCP C; inspect, M31 A, Geoprobe and DCP B-plus;
land on the record, all three F. The build can show an
operator the gear and cannot take them from the gear to the
gear's record, which is the augmentation the plan priced.

## Part 5 — The SE checklist module as a work package

The SE checklists are a work package in the held record's own
terms: the generator package (~/workspace/se-checklist-generator/)
renders NAVAIR-format SE preservation checklists from
structured JSON for DCP-F83 (20 inventory items, 42 steps),
VIPIR-L204 (33 items, 31 steps), and NAN-4 (15 items, 35
steps), each asset's data declaring work_package "001". Its
anatomy: a static Body that is never written on, Appendix A
the execution checklist, Appendix B the inventory sheet
(Req against O/H, shortages in the row's Notes and the
Discrepancies table), Appendix C the integrity record
(28-day cycles: Day, Date, Sat/Unsat, Next Due, Initials),
Appendix D depreservation where enabled, and a Placard. Its
steps are typed (check, measurement with the recorded value
in the step's blank, circle_choice with multi where options
co-occur, note), numbered continuously over the enabled set,
with hold points as data blocks (criteria quoting printed
limits, recorded values, gated by qualification: CDI, QAR),
rendered twice from the same block. Its callouts are keyed
citations: warnings and cautions consolidate to full text
exactly twice (the Warnings and Cautions section and the head
of Appendix A) and at every citing step stand as a compact
key reference (HMWS number where verified, else a local key);
notes render in full at their step. Steps cite registries by
ID only (refs, materials, parts, tools, warnings, areas,
forms, qualifications), and the three TPMTE lists are derived
from what the steps cite. Completion is per step (check-off,
recorded measurement, circled choice), closing with the
performer's sign-off and the single Inspected By block. The
M31 deck's callout standard is a separate, named standard and
is not conflated with this one (Part 7).

Augmented into the app, that package's steps, callouts, and
completion state would live inside the app's own surfaces: a
work-package run whose steps execute in order with their
recorded values, hold points stopping the run until the
gated qualification records its values, warning keys opening
their consolidated text in place, and the inventory appendix
bound to the register rows it counts.

What the current build carries toward it: almost nothing.
The build's Work Packages surface is a requirements DAG
(sub-package, equipment, pool, part, tool family, consumable,
task template) with run-level readiness (GO, AT RISK, NO GO)
computed per requirement: no steps field exists in its
schema, no per-step completion, no step types, no hold
points, no callouts. The MMP surface carries one status per
whole task. Sessions carry per-line count state only. SE
content stands as kit-level references: two work-package
modules naming the DCP-F83 and VIPIR-L204 checklists in their
notes, two archetypes, three catalog items, meshes, and one
media asset each; NAN-4 appears nowhere in the tree. The
media-mapping type system declares a work_package_step entity
kind and carries zero mappings of it. An integration spec
stands in the tree (specs/SE-CHECKLIST-AUGMENTATION.md,
"Proposed additive spec patch", checkpoint-011 planning) and
none of its named deliverables exists: no seChecklist module,
no hook, no requirement kind, no migration. The augmentation
was designed on paper inside the checkpoint line and never
built; the checklists still live beside the app, as documents.

## Part 6 — The counting flow, end to end, counted

The persona flow (P1 F2 count a container; P2 F4 the
wall-to-wall; P7 the exception decisions a count feeds),
graded stage by stage on checkpoint-021, cost counted in the
standing form. The plan's count-session seed is the contract:
a session generated for a scope, lines in the order the
counter walks, each line scanned or confirmed as found, not
scanned, or unexpected, a variance proposing recount first
then an adjustment with a reason, a not-found line asking for
a dated photo of the empty place, and close as the posting
moment (shortfalls born from variances, locations verified by
the count, the report as the audit record).

- Find: FALLS. Place, Register, and Plates can each find the
  container, and none hands its selection to a count. The
  operator navigates to Sessions and re-finds the scope in an
  unsearchable dropdown of every location (by name) or every
  kit (by bare ID): 4 to 5 acts and the whole find repeated
  as re-selection, the re-travel and re-ask the personas'
  friction census prices out (FR-1.5, FR-1.6 form).
- Count: FALLS on the seed's terms, the skeleton standing.
  Per item: focus the quantity input, type the quantity,
  blur to commit, 2 acts and 1 entry for every line, a line
  present at expected quantity costing the same full entry
  as a variance. There is no scan act and no one-act confirm.
  Missing has no honest state during the run: a missing item
  left blank reads not_scanned, indistinguishable from
  uncounted, and typed 0 records it as found with quantity
  0. Line order is register-ID order (position assigned over
  ORDER BY item id), not the walk order of the container.
  An unexpected item costs 3 acts and 2 entries, demands its
  exact register ID with no search, and an item not in the
  register is a dead end: no variance, shortfall, or
  requisition can be raised from the count at any cost,
  against P1's bound of a variance raisable in at most 2 acts
  at the gear.
- Record: FALLS in part, the per-line leg standing. Each blur
  writes the line at once (no draft, no save step: the flow's
  one genuine economy). But no attestation, no joint-count or
  supervisor sign-off, no JCN, and no counter identity stands
  on the surface (the operator is a prop defaulting to the
  literal "operator"); durability exits the flow, the close
  summary itself directing the operator to export a records
  pack from another surface (2 further acts). With no pack
  imported the surface is a single import prompt.
- Reconcile: FALLS, and this is the breaking stage. Close
  costs 1 entry and 1 click because it does almost nothing:
  one shared reason field (empty accepted) applied to every
  variance, adjustment rows only for lines where counted and
  expected are both non-null, so not-scanned lines and
  unexpected lines, the two most consequential outcomes,
  post nothing. Close does not update on-hand quantities,
  births no shortfall, verifies or corrects no location,
  proposes no recount, and lists no adjustments afterward
  (a count only). The shortage surfaces read pre-existing
  imported rows, never session output, so P2's shortage is
  never born from a count and P7's decision never becomes
  available: SF2 stands open on this path, and SF5 stands
  open at the served surface (the act layer supports an item
  scope; the UI offers location and kit only, so a one-item
  count costs a whole subtree session). A parallel count
  surface (the I/O Excel grid) is faster per line and counts
  a capped 28-item seed catalogue held in page state, never
  the register: its counts leave as downloaded files and
  never reach a session.

Seed grade: the build implements the seed's skeleton
(generated session, positioned lines, three scan states,
blind mode, close) and none of its load-bearing semantics
(walk order, recount-then-adjust, the empty-place photo,
close as posting).

## Part 7 — Interactive references and the named-point form

Owner's rule as commissioned: when a reference is cited
anywhere in the app, the citation opens exactly that snippet
in the source document, or that image; and for images, named
points are declared once, declaratively, and rendered
wherever the image is cited, the M31 deck's callout form
generalized. That form, on record (~/memory/topics/eaf-m31.md,
owner ruling 2026-12-08; source annotate.py in the deck
machinery): an annotation is a callout, an open ring outlines
the part, a leader runs to a numbered badge placed in dead
space, and a marker or chip covering the part it identifies
is a blocker; annotations label only the parts the steps act
on, per-variant.

What the build does on citation today: FALLS on every leg.

- A register item's source_ref renders as inert text in a
  table row. Its values are free text ("Lane F batch 2 §4");
  items carry no document ID, page, or figure field to
  target, so the cited snippet is unopenable by construction.
- A plate's source document is not rendered at all: the
  detail shows source grade, rendition grade, and a prose
  description. The plate image is a bare image element with
  no click, no open-out.
- The richest citation data in the build, the spatial
  overlay's scene bindings (13 bindings, 2 carrying page and
  figure payloads, e.g. page 38, Figure 10), renders as a
  plain text div. Not clickable.
- The media type system can open a manual page (doc_id,
  page_num, figure_ref, pdf_key, text_layer_key are all
  declared types, and the viewer can render a PDF at a page
  through the hosted engine), and the shipped data populates
  none of it: all 16 assets are plate rasters with no manual
  or key fields, and the Media tab fabricates the citation
  face it shows (page number from list index, figure from
  plate ID, PDF key null).
- The only source link in the entire source tree opens a
  Drive file at its top, hosted builds only, for model
  artifacts: no page, figure, or snippet targeting, and not
  attached to any register or plate citation.
- Register photographs render as text rows (ID and caption):
  no image element, so a cited image cannot be opened from
  its citation at all. The viewer's lightbox exists and is
  reached only by browsing the asset list, never from a
  citation.

The named-point leg: FALLS. What exists is per-citation
rectangles, not per-image named points: one region row per
asset-entity-relation, normalized coordinates, no name or
label field (the tab synthesizes labels from relation and
entity ID), 16 of 60 mappings sharing one identical
full-frame rectangle. Rendering is single-surface (the
viewer's numbered boxes, whose click toggles the active box
and navigates nowhere). The plate surface, the canonical
citation surface, draws nothing: it fetches plate_callouts
and renders a count sentence over a bare image, and the
plate_callouts schema itself carries plate, callout number,
and item, with no coordinates to draw from. The M31 form
(ring on the part, leader to a numbered badge in dead space,
declared per image, rendered wherever cited) has no
counterpart anywhere in the build.

The gap is filed as MA-17 (structured citation targets and
the resolver that opens the document at its page and figure)
and MA-18 (the named-point layer: points declared once per
image with coordinates on plate_callouts, one overlay
component in the M31 form consumed by Plates, the viewer,
and Register photographs, callout-to-item navigation riding
MA-02 and MA-03). One bound is data, not code: the M31's own
IPBs are recorded as no public trace, the DCP's plate source
was read as text only, and the Geoprobe's is commercial
literature at family level, so citation depth for those
three instruments is bounded by held-source acquisition,
priced separately from the wiring.

## Part 8 — Closing accounting: how much of the personas' work the app can carry

The question, as the owner put it: if the sources and the
system are fully built, other than the specific government
programs and software that genuinely need to be open
(GCSS-MC and its class), how much of the personas' work can
be done directly in the app. The accounting runs over the
deepened persona set's flows (personas.md, 2026-12-22: 36
named flows, 34 evidenced; the Motor T maintainer's F2 and
F3 are not evidenced in the held record and are accounted
as such, not classified). Each evidenced flow is marked:
whole (every act of the flow's work is performable in the
app in the fully-built state), up-to (performable in the
app up to a named external act, the act named), or external
(the flow's substance lives in another system or party, its
in-app legs named). The physical acts of the workplace
itself (drawing the container, walking the FOD line,
etching a tool) are the work, not an external system; a
flow whose record work is wholly in-app is whole.

The Motor T side is covered in full, on the owner's ground
(2026-12-22 09:43 EST): the Motor T application should
itself have been able to be fully built from its sources,
so a Motor T leg marked short of whole is a defect with a
named cause (the row that carries it), not a boundary of
nature. The genuinely external remainder is the
government-program class alone.

| Persona flow | Mark | The external act or the defect's row |
| --- | --- | --- |
| P1 F1 Draw a container for a task | whole | |
| P1 F2 Count a container before it goes out | whole | |
| P1 F3 Work a maintenance event (M31 182-day, Card 3) | whole | |
| P1 F4 Report a missing or broken item at the gear | up-to | The requisition it feeds executes in GCSS-MC (P4 F1) |
| P1 F5 FOD walk-down | external | The walk is a directed physical crew act; its crew and completion record is in-app |
| P2 F1 Issue and return at the counter | whole | |
| P2 F2 Raise and carry a shortage | whole | |
| P2 F3 Send a tool out for calibration | up-to | Calibration is performed by MALS or the vendor; dispatch and tracking in-app |
| P2 F4 The semi-annual wall-to-wall | whole | |
| P2 F5 Receive a replacement tool | whole | |
| P3 F1 The blocked review | whole | |
| P3 F2 Verify a receipt | whole | |
| P3 F3 Missing-tool escalation | whole | |
| P3 F4 Sign where the programme requires initials | whole | |
| P4 F1 Raise a requisition from a shortfall | up-to | Submission in GCSS-MC; the packet is built in-app (MT-06) |
| P4 F2 Track the pipeline | up-to | Pipeline states originate in GCSS-MC; the tracker mirrors them |
| P4 F3 Receive and deliver | up-to | The DD Form 1348 is issued in GCSS-MC; verification and delivery in-app |
| P4 F4 Turn in the retrograde | up-to | Turn-in documentation executes in GCSS-MC |
| P5 F1 Work the board | whole | |
| P5 F2 Decide what waits and what cannibalizes | whole | |
| P5 F3 Answer a missing tool | whole | |
| P5 F4 Publish and amend the MMP | whole | |
| P6 F1 Audit a programme against its records | whole | |
| P6 F2 Work the discrepancy lifecycle | whole | |
| P7 F1 The exception review | whole | |
| P7 F2 Decide: order, transfer, or accept | up-to | The decision is in-app; the order executes in GCSS-MC |
| P8 F1 Rebuild from the package alone | external | The gated side (GenAI.mil) is this flow's home by the programme's own design; the app is the package it consumes |
| P8 F2 Populate and settle | external | Gated-side settlement against gated sources, as F1 |
| P8 F3 Replace the plates | external | Gated-side fill and redesign work, as F1 |
| P9 F1 Subcustody | up-to | The joint inspection is physical and the receiving holder's acceptance is theirs; the record is in-app |
| P9 F2 Temporary loan | whole | |
| P9 F3 Calibration at MALS | external | Calibration is performed at MALS; send and receive records in-app (P2 F3) |
| P9 F4 Transfer | external | Transfer executes in OOMA, the receiving activity's system |
| P10 F1 Parts lookup (discrepancy to exact part identity, documented, requested) | up-to | Legs (a) and (b) whole in-app in the fully-built state; leg (c)'s submission in GCSS-MC, its packet in-app. Every shortfall below that on the current build is a defect: MT-01 to MT-06, MT-09 to MT-11, MA-01 to MA-10 |
| P10 F2 The discrepancy-to-work day | not evidenced | Persona-depth gap, carried on MT-07's deepening residue |
| P10 F3 The vehicle PM and inspection day | not evidenced | Persona-depth gap, as F2 |

The count: of 34 evidenced flows, 19 are whole in-app
(56 percent), 9 are in-app up to a named external act
(26 percent), and 6 are external (18 percent). Of the 15
flows not whole, every one traces to the bounded set: the
GCSS-MC class (P1 F4's leg, P4 F1 to F4, P7 F2's order leg,
P10 F1's leg (c)), a performing party (MALS calibration,
the OOMA transfer, the gated side's own programme), or a
physical act whose record is in-app (the FOD walk, the
subcustody joint inspection's physical leg). No evidenced
flow is external for want of a buildable surface. On the
Motor T side expressly: the parts-lookup flow is the only
evidenced Motor T flow, and in the fully-built state it
stands one external act short of whole, that act being
GCSS-MC's; the distance between the current build and that
state is entirely defects with rows (the MT section and
this audit's MA section), including the five unembedded
figures, the absent CAGE field, the unanchored callouts,
and the missing handoff packet, none of which is a
boundary of nature.

What stands between the current build and the fully-built
state, named by register home: the served act layer's
decision and requisition legs (SF2) and the per-item count
scope (SF5); the counting flow's semantics (MA-13 to
MA-16); the media substrate's augmentation legs (MA-01 to
MA-10, MA-17, MA-18) over the spatial completion plan
(IP-5) and the standing SH and ZP rows; the Motor T
fixture and carriage legs (MT-01 to MT-11); the SE
checklist module (MA-12); the spatial instruments' record
binding (MA-11); the standing asks (IP-6) and the act
layer's satisfaction proofs (IP-7); and the directory
contract (IP-8) that keeps the whole buildable in one
tree. The fully-built state is therefore not a new
programme: it is the register, closed.

## Rows filed, supplement

Gap register section 15 grows by MA-11 to MA-18, all open,
cures structural: MA-11 spatial navigation to the EAF
instruments and the record binding (1.5); MA-12 the SE
checklist module as a work package (4); MA-13 the counting
flow's find-to-count disconnect (1); MA-14 counting
semantics, missing state, walk order, confirm act (2);
MA-15 close as the posting moment (2.5); MA-16 the parallel
seed-catalogue count surface (1); MA-17 interactive
citations (2.5); MA-18 the named-point layer in the M31
form (2.5). Supplement priced 17; the section stands at
38.5 in total.
