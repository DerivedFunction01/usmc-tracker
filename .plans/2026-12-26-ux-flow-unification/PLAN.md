# Unified Visual Surface: Adopted-Form Plan

SUPERSEDED in its destination steps by
.plans/2026-12-26-route-consolidation/PLAN.md under the
owner's route ruling of 2026-12-26 06:38 EST (round 2 of this
lane; design in webapp-loop/ux-flow-consolidation-design-
2026-12-26.md). Step 1 (the viewer chrome kit) stands landed
at dev 00512c2 and is the consolidation plan's ground; steps
2 to 8 below are replaced, not carried.

Executor: unclaimed (staffed by the coordinator as a fresh lane;
this plan's author lane landed step 1 and does not carry the
merger). Ground: the scatter census and graded rounds in
webapp-loop/ux-flow-scatter-census-2026-12-26.md and
webapp-loop/ux-flow-unification-rounds-2026-12-26.md. Grading
basis: the flow and navigation design of record (records branch,
docs/designs/FLOW-NAVIGATION-DESIGN-2026-12-21.md), sections 3.5,
3.6, 6.4, and 9.

## The adopted form

One Visual destination in the Find group. An item's plates, its
model, and its place stand as modes of one surface over the item,
the modes arming only where the item's material stands. The stage
engines stay three (a plate does not orbit; a place is not a
page); the chrome is the viewer chrome kit's, already landed.
Media's corpus apparatus (mappings, coverage, documents) is not
viewer material and keeps its own destination under its own
name; Place keeps its destination for place-first work, and the
Visual surface's Place mode is the item-scoped reading of it.

## Parallelization ruling

Serial prefix: step 2 (the destination model change), because
steps 3 and 4 build on the Visual destination standing. Fan-out
after the prefix: steps 3, 4, and 5 are independent over the
landed kit and the standing destination (disjoint files:
destinations/App wiring; the inspector and register entry; the
Place integration), three lanes over three worktrees. Step 6 is
a rename-and-rehome with no dependency on 3 to 5 beyond the
prefix. Step 7 is the union heavy pass and is serial by the
union batching plan's form.

## Steps

1. **The viewer chrome kit (LANDED with this plan's authoring
   act).** ZoomCluster, ExpandButton, and the one zoom law in
   src/ui/media/ViewerChrome.tsx, adopted by the MediaViewer,
   the ModelViewer, and ZoomStage; the hand-rolled 3D/2D pair
   replaced by the kit SegmentedControl; the MediaViewer's
   duplicate mobile pager removed. Graded in the authoring
   lane's round record.
2. **The destination model change.** destinations.ts: Visual
   stands in the Find group; Media, Models, and Plates retire
   as destinations. The retired hashes land on Visual with the
   material mode preselected (the locate model's landings and
   every deep link re-point, none dropped): #/media/<asset> to
   Visual at the asset's item in Plates mode, #/inspect/<item>
   to Visual in Model mode, #/plates/<plate> to Visual at the
   plate's item in Plates mode. Palette providers re-point to
   the same landings. One lane; files: src/shell/destinations.ts,
   src/shell/App.tsx, src/shell/paletteProviders.ts,
   src/core/routing.ts, the locate model.
3. **The Visual destination surface.** The authoring lane's
   study surface (src/views/inspect/VisualSurface.tsx) promoted
   to the destination: entry from an item (the route param is
   the item), the item picker retired in favor of the record's
   own entry (step 4), modes arming per material, the kit
   chrome throughout. One lane; files: the surface, its styles.
4. **Entry from the item.** The register row's and the
   inspector's visual acts open Visual at the item (the singular
   form: the record states which materials stand, and its acts
   open them in place). ModelInspect's close-return contract
   re-homes as Visual's return to the register with the item
   standing. Identify's plate act lands on Visual in Plates
   mode. One lane; files: Register, RegisterInspector, Identify,
   App wiring.
5. **Place integration.** Visual's Place mode graduates from
   the study's board-only form to the item's location standing
   in Place's own standings (board, walk, picture) scoped to
   that location, consuming MapView and the location port; the
   Place destination itself is untouched. One lane; files: the
   Visual surface, Place's consumed modules read-only.
6. **The corpus re-home.** Media's surface splits: its viewer
   retires into Visual (step 3), and its corpus apparatus
   (mappings tables, entities with media, coverage gaps,
   documents) stands as its own destination named for its
   content. The Media lane's in-flight plate cures land first;
   this step is sequenced after them and consumes their cured
   state. One lane; files: src/views/record/Media.tsx and its
   successor surface, destinations.
7. **The nav cure (disposition N1, graded in the authoring
   lane's rounds).** The header's Packs button is removed. The
   identity line's pack state element (population name and item
   count, standing at every width) becomes the Packs open; the
   palette's standing act ("Open Packs and Storage Drawer")
   remains the second path. The drawer itself is untouched.
   Sequenced with the packs-drawer lane's in-flight cure of the
   same header family: whichever lands second rebases over the
   first. One small lane; files: src/shell/App.tsx and the
   header's styles.
8. **Heavy pass.** One full gate and one two-state Challenge
   critic over the merged tree at the next union point, the
   critic's claim set including: the asset-to-materials path in
   acts, the retired hashes' landings, the modes' arming on
   items with partial material, and the nav (no Packs in the
   mobile nav; the chip opens the drawer; the palette act
   stands).

## Collisions named at adoption

- The viewer lane (asset-viewer-phone-cure) works inside the
  ModelViewer on dev: steps 3 and 4 consume its cured layout
  when it lands; if it lands after step 2's prefix, its work
  rebases over the kit, which already stands.
- The Media lane (media-surface-plate-cures) works the Media
  surface's load path and text: step 6 is sequenced after it by
  the step's own terms.
- The packs-drawer lane (packs-drawer-menu-chip-cure) works the
  header and drawer family: step 7 names the rebase order.
- RP-343 (the M-31 configuration toggle) is the viewer lane's
  row; no step here touches it beyond the kit's standing rule
  that a mode arms only where its material stands, which the
  toggle's cure will cite.
