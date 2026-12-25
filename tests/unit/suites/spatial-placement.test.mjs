/* Unit suite: the OH-06 spatial and placement contract.
 * Covers src/core/domain/spatial/spatialPlacement.ts (the placement
 * act's builders, tri-state validity, pipette, saved views, layer
 * derivations), src/core/domain/spatial/modelIdentity.ts (the
 * mesh-group to register binding), and the Wave A storage round trip
 * for placements and saved views. Fixtures are fictional and fixed. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { loadCore } from "../harness.mjs";

const { spatialPlacement, modelIdentity, waveA, groupedFamilies } = await loadCore();
const {
  buildPlacementRecord,
  buildSavedViewRecord,
  deriveLocationLayerReadings,
  pipettePlacement,
  placementCountContribution,
  placementValidity,
  snapTargetsForFamily,
  structureForPlacement,
} = spatialPlacement;

const STAMP = "2026-07-01T09:00:00Z";

function family(overrides) {
  return {
    family_id: "STR-SHELF",
    group: "Storage",
    label: "Industrial Shelving Unit",
    status: "tracked_oh06",
    containment_class: "slot",
    dimensions_m: { width_m: 2, depth_m: 0.6, height_m: 2 },
    clearance_m: {},
    parameters: {},
    sizing_variants: [],
    finish_variants: [],
    personas: [],
    basis_tag: "fixture",
    snap_class: "floor_grid",
    overlay_default: false,
    ...overrides,
  };
}

const CATALOG = {
  schema: "ops-structure-catalog-v1",
  schema_ref: "ops://schemas/structure-family/v1.json",
  title: "Fixture catalog",
  source_spec: "fixture",
  summary: {
    families_total: 3,
    tracked_oh06: 1,
    context_only: 1,
    new_missing: 1,
    sizing_variants_total: 0,
    finish_variants_total: 0,
  },
  finish_palette: [],
  families: [
    family({}),
    family({
      family_id: "STR-CHAIR",
      label: "Chair Furniture Bound",
      containment_class: "none",
      snap_class: "free_mobile",
    }),
    family({ family_id: "STR-NEW", label: "Unbuilt Rack", status: "new_missing" }),
  ],
};

function draft(overrides) {
  return {
    placementId: "PLC-1",
    packSha256: "fixture-pack",
    familyId: "STR-SHELF",
    state: "ghost",
    locationId: "LOC-A",
    author: "operator-1",
    recordedAtIso: STAMP,
    ...overrides,
  };
}

test("spatial: a ghost placement builds frozen with no verifier and no count", () => {
  const rec = buildPlacementRecord(draft({}), CATALOG);
  assert.equal(rec.state, "ghost");
  assert.equal(rec.verifiedBy, null);
  assert.equal(placementCountContribution(rec.state), 0);
  assert.ok(Object.isFrozen(rec));
});

test("spatial: a placed placement requires its verifier and counts one", () => {
  assert.throws(() => buildPlacementRecord(draft({ state: "placed" }), CATALOG), /verifier/);
  const rec = buildPlacementRecord(draft({ state: "placed", verifiedBy: "chief-1" }), CATALOG);
  assert.equal(placementCountContribution(rec.state), 1);
});

test("spatial: a plan mark carries no asset and no verifier", () => {
  assert.throws(
    () => buildPlacementRecord(draft({ state: "plan_mark", assetRef: "AST-1" }), CATALOG),
    /no asset/
  );
  assert.throws(
    () => buildPlacementRecord(draft({ state: "plan_mark", verifiedBy: "chief-1" }), CATALOG),
    /no verifier/
  );
  const rec = buildPlacementRecord(draft({ state: "plan_mark" }), CATALOG);
  assert.equal(rec.assetRef, null);
});

test("spatial: a ghost carrying a verifier is refused", () => {
  assert.throws(() => buildPlacementRecord(draft({ verifiedBy: "chief-1" }), CATALOG), /awaits verification/);
});

test("spatial: unknown and unbuilt families are refused at the builder", () => {
  assert.throws(() => buildPlacementRecord(draft({ familyId: "STR-NONE" }), CATALOG), /does not stand/);
  assert.throws(() => buildPlacementRecord(draft({ familyId: "STR-NEW" }), CATALOG), /not built yet/);
});

test("spatial: a snap target binds only from the family's enumerated set", () => {
  const rec = buildPlacementRecord(draft({ snapTargetId: "grid-north" }), CATALOG);
  assert.equal(rec.snapTargetId, "grid-north");
  assert.throws(() => buildPlacementRecord(draft({ snapTargetId: "wall-left" }), CATALOG), /snap target/);
  assert.deepEqual(
    snapTargetsForFamily(CATALOG.families[1]).map((t) => t.id),
    ["free-standing"]
  );
});

test("spatial: validity is tri-state with the disqualifier named", () => {
  const ctx = { catalog: CATALOG, locationIds: new Set(["LOC-A"]) };
  const placed = buildPlacementRecord(draft({ state: "placed", verifiedBy: "chief-1" }), CATALOG);
  assert.deepEqual(placementValidity(placed, ctx), { state: "valid", disqualifiers: [] });
  const ghost = buildPlacementRecord(draft({}), CATALOG);
  const ghostValidity = placementValidity(ghost, ctx);
  assert.equal(ghostValidity.state, "unverified");
  assert.deepEqual(ghostValidity.disqualifiers, ["awaiting verification"]);
  const stray = buildPlacementRecord(draft({ state: "placed", verifiedBy: "chief-1" }), CATALOG);
  const invalid = placementValidity(stray, { catalog: CATALOG, locationIds: new Set(["LOC-B"]) });
  assert.equal(invalid.state, "invalid");
  assert.match(invalid.disqualifiers.join(" "), /LOC-A does not stand/);
});

test("spatial: the pipette arms an exact copy of a counted source and a ghost of an uncounted one", () => {
  const placed = buildPlacementRecord(
    draft({ state: "placed", verifiedBy: "chief-1", assetRef: "AST-9", snapTargetId: "grid-east" }),
    CATALOG
  );
  const copy = pipettePlacement(placed, { placementId: "PLC-2", author: "operator-2", recordedAtIso: STAMP }, CATALOG);
  assert.equal(copy.state, "placed");
  assert.equal(copy.verifiedBy, "chief-1");
  assert.equal(copy.sourcePlacementId, "PLC-1");
  assert.equal(copy.snapTargetId, "grid-east");
  const ghost = buildPlacementRecord(draft({ placementId: "PLC-3" }), CATALOG);
  const ghostCopy = pipettePlacement(ghost, { placementId: "PLC-4", author: "operator-2", recordedAtIso: STAMP }, CATALOG);
  assert.equal(ghostCopy.state, "ghost");
  assert.equal(ghostCopy.verifiedBy, null);
});

test("spatial: a saved view requires a name and a standing layer and family", () => {
  assert.throws(
    () => buildSavedViewRecord({ viewId: "V-1", packSha256: "p", name: " ", author: "op", recordedAtIso: STAMP }, CATALOG),
    /name is required/
  );
  assert.throws(
    () =>
      buildSavedViewRecord(
        { viewId: "V-1", packSha256: "p", name: "Bay view", layer: "bogus", author: "op", recordedAtIso: STAMP },
        CATALOG
      ),
    /not a place layer/
  );
  const view = buildSavedViewRecord(
    {
      viewId: "V-1",
      packSha256: "p",
      name: "Bay view",
      locationId: "LOC-A",
      layer: "fullness",
      followFamilyId: "STR-SHELF",
      author: "op",
      recordedAtIso: STAMP,
    },
    CATALOG
  );
  assert.equal(view.followFamilyId, "STR-SHELF");
});

test("spatial: layer readings answer the five questions per location", () => {
  const readings = deriveLocationLayerReadings({
    locationIds: ["LOC-A", "LOC-B"],
    items: [
      { locationId: "LOC-A", qtyOnHand: 3, shortfall: false },
      { locationId: "LOC-A", qtyOnHand: 2, shortfall: true },
      { locationId: null, qtyOnHand: 9, shortfall: false },
    ],
    placements: [
      buildPlacementRecord(draft({ state: "placed", verifiedBy: "chief-1" }), CATALOG),
      buildPlacementRecord(draft({ placementId: "PLC-5" }), CATALOG),
    ],
  });
  const a = readings.find((r) => r.locationId === "LOC-A");
  assert.equal(a.locatedItemCount, 2);
  assert.equal(a.onHandTotal, 5);
  assert.equal(a.shortfallPresent, true);
  assert.equal(a.lastVerifiedAtIso, STAMP);
  assert.equal(a.placedCount, 1);
  assert.equal(a.ghostCount, 1);
  const b = readings.find((r) => r.locationId === "LOC-B");
  assert.equal(b.locatedItemCount, 0);
  assert.equal(b.lastVerifiedAtIso, null);
});

test("spatial: the furniture bound carries no contents", () => {
  const chair = buildPlacementRecord(
    draft({ placementId: "PLC-6", familyId: "STR-CHAIR", state: "placed", verifiedBy: "chief-1" }),
    CATALOG
  );
  const structure = structureForPlacement(chair, CATALOG.families[1], { itemCount: 7, onHandTotal: 12 });
  assert.equal(structure.itemCount, 0);
  assert.equal(structure.countContribution, 1);
  const shelf = buildPlacementRecord(
    draft({ placementId: "PLC-7", state: "placed", verifiedBy: "chief-1" }),
    CATALOG
  );
  assert.equal(structureForPlacement(shelf, CATALOG.families[0], { itemCount: 7, onHandTotal: 12 }).itemCount, 7);
});

test("identity: a mesh group resolves by part number first, then by name; the rest stand unbound", () => {
  const index = modelIdentity.buildGroupIdentityIndex([
    { id: "ITM-1", partNumber: "MS51943-33", nsn: "5305-00-000-0001", name: "Screw, Cap", locationId: "LOC-A" },
    { id: "ITM-2", partNumber: null, nsn: null, name: "Hood Assembly", locationId: "LOC-B" },
  ]);
  const byPart = modelIdentity.resolveGroupIdentity(index, "ms51943 33");
  assert.equal(byPart.itemId, "ITM-1");
  assert.equal(byPart.matchedBy, "part_number");
  const byName = modelIdentity.resolveGroupIdentity(index, "HOOD_ASSEMBLY");
  assert.equal(byName.itemId, "ITM-2");
  assert.equal(modelIdentity.resolveGroupIdentity(index, "radiator"), null);
});

test("spatial: placements and saved views round trip through the Wave A adapter", async () => {
  const pack = "fixture-pack-spatial";
  const rec = buildPlacementRecord(draft({ state: "placed", verifiedBy: "chief-1" }), CATALOG);
  await waveA.putPlacement({ ...rec, packSha256: pack });
  const view = buildSavedViewRecord(
    { viewId: "V-9", packSha256: pack, name: "Bay view", locationId: "LOC-A", layer: "count_state", author: "op", recordedAtIso: STAMP },
    CATALOG
  );
  await waveA.putSavedView(view);
  let placements = await waveA.listPlacements(pack);
  assert.equal(placements.length, 1);
  assert.equal(placements[0].familyId, "STR-SHELF");
  let views = await waveA.listSavedViews(pack);
  assert.equal(views.length, 1);
  assert.equal(views[0].name, "Bay view");
  const state = await waveA.loadWaveAState(pack);
  assert.equal(state.placements.length, 1);
  assert.equal(state.savedViews.length, 1);
  await waveA.deletePlacement(pack, rec.placementId);
  await waveA.deleteSavedView(pack, "V-9");
  placements = await waveA.listPlacements(pack);
  views = await waveA.listSavedViews(pack);
  assert.equal(placements.length, 0);
  assert.equal(views.length, 0);
});

test("grouped families: the merge prefers the instance-carrying record and maps the long form", () => {
  const { mergeGroupedFamilies, mapGroupedFamily } = groupedFamilies;
  const longForm = {
    family_id: "QF-FAM-02",
    code: "wrench_set",
    name: "Wrench Set Archetype",
    short_name: "Wrenches",
    obj_archetype: "objs/QF-FAM-02.obj",
    svg_archetype: "svgs/QF-FAM-02.svg",
    mesh_stats: { vertices: 40, faces: 52, triangles: 60 },
    instance_count: 2,
    kit_breakdown: { etched_tool_set: 2 },
    instances: [
      {
        id: "QF-2001",
        name: "Wrench 10mm",
        kit_membership: "etched_tool_set",
        etched_or_control_id: "ETCH-01",
        parsed_size: { drive_in: "1/4", size_label: "10mm" },
        status: "missing",
        location_id: "BAY-1",
      },
      { id: "QF-2002", n: "Wrench 12mm", k: "GM-1", e: "", s: "12mm", st: "present", l: "BAY-1" },
    ],
  };
  const mapped = mapGroupedFamily(longForm);
  assert.equal(mapped.instances.length, 2);
  assert.equal(mapped.instances[0].n, "Wrench 10mm");
  assert.equal(mapped.instances[0].k, "etched_tool_set");
  assert.equal(mapped.instances[0].e, "ETCH-01");
  assert.equal(mapped.instances[0].s, "1/4\" dr, 10mm");
  assert.equal(mapped.instances[0].st, "missing");
  assert.equal(mapped.instances[1].s, "12mm");

  const familyLevelOnly = { ...longForm, instances: undefined };
  const merged = mergeGroupedFamilies(
    {
      "pack-lib": { families: [familyLevelOnly] },
      "pack-main": { families: [{ ...longForm, mesh_stats: undefined, kit_breakdown: undefined }] },
    },
    {
      "pack-lib": { "QF-FAM-02": "v 0 0 0\n" },
      "pack-main": { "QF-FAM-02": "v 9 9 9\n" },
    },
    ["pack-main", "pack-lib"],
  );
  assert.equal(merged.families.length, 1);
  assert.equal(merged.families[0].instances.length, 2);
  // The instance-carrying record carries no mesh stats or kit
  // breakdown; the family-level record fills both.
  assert.equal(merged.families[0].mesh_stats.vertices, 40);
  assert.equal(merged.families[0].kit_breakdown.etched_tool_set, 2);
  // The first allowed pack carrying the geometry owns the archetype.
  assert.equal(merged.archetypeObjByFamily.get("QF-FAM-02"), "v 9 9 9\n");

  const none = mergeGroupedFamilies({}, {}, ["pack-main"]);
  assert.equal(none.families.length, 0);
});
