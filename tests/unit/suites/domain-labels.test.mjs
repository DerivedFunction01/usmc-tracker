/* Unit suite: domain labels, locate routes, and substrate guards.
 * Covers src/core/domain/labels/humanLabels.ts, locateRoute.ts,
 * mediaHotspot.ts, and structureFamily.ts.
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { loadCore } from "../harness.mjs";

const { humanLabels, locateRoute, mediaHotspot, structureFamily } = await loadCore();

test("humanLabels: hasDisplayValue rejects blanks and placeholder spellings", () => {
  assert.equal(humanLabels.hasDisplayValue("Wrench"), true);
  assert.equal(humanLabels.hasDisplayValue("  padded  "), true);
  assert.equal(humanLabels.hasDisplayValue(""), false);
  assert.equal(humanLabels.hasDisplayValue("   "), false);
  assert.equal(humanLabels.hasDisplayValue(null), false);
  assert.equal(humanLabels.hasDisplayValue(undefined), false);
  assert.equal(humanLabels.hasDisplayValue("null"), false);
  assert.equal(humanLabels.hasDisplayValue("Not Set"), false);
  assert.equal(humanLabels.hasDisplayValue(0), true);
});

test("humanLabels: displayLocationName strikes the proxy qualifier and keeps the dimension", () => {
  assert.equal(
    humanLabels.displayLocationName("Outside Motor Pool Yard (95.0 x 55.0 m proxy)"),
    "Outside Motor Pool Yard (95.0 x 55.0 m)"
  );
  assert.equal(humanLabels.displayLocationName("Bay A (proxy)"), "Bay A");
  assert.equal(humanLabels.displayLocationName("53.0 x 22.5 m 8-Bay Motor T Garage"), "53.0 x 22.5 m 8-Bay Motor T Garage");
});

test("humanLabels: formatConditionNote maps stored tokens and keeps free tokens", () => {
  assert.equal(
    humanLabels.formatConditionNote("IN_STOCK; military_nsn_verified"),
    "In Stock; Verified NSN"
  );
  assert.equal(humanLabels.formatConditionNote("NMCM; ERO-2101; oem_verified"), "NMCM; ERO-2101; Verified OEM");
  assert.equal(humanLabels.formatConditionNote(""), "");
});

test("humanLabels: cleanText trims real values and empties placeholders", () => {
  assert.equal(humanLabels.cleanText("  Wrench  "), "Wrench");
  assert.equal(humanLabels.cleanText("undefined"), "");
  assert.equal(humanLabels.cleanText(null), "");
});

test("humanLabels: humanLabel resolves the enum map first", () => {
  assert.equal(humanLabels.humanLabel("military_nsn_verified"), "Verified NSN");
  assert.equal(humanLabels.humanLabel("in_stock"), "In Stock");
  assert.equal(humanLabels.humanLabel("stand_in"), "Illustration");
  assert.equal(humanLabels.humanLabel("go_no_go"), "Go / No-Go");
});

test("humanLabels: humanLabel title-cases unknown snake tokens and keeps acronyms", () => {
  assert.equal(humanLabels.humanLabel("widget_count_state"), "Widget Count State");
  assert.equal(humanLabels.humanLabel("nsn_check"), "NSN Check");
  assert.equal(humanLabels.humanLabel("FMC"), "FMC");
  assert.equal(humanLabels.humanLabel("already plain"), "already plain");
  assert.equal(humanLabels.humanLabel(""), "");
});

test("humanLabels: formatConditionCode maps known codes and passes through unknown ones", () => {
  assert.equal(humanLabels.formatConditionCode("A"), "A - Serviceable (New/Ready)");
  assert.equal(humanLabels.formatConditionCode("f"), "F - Unserviceable (Repairable)");
  assert.equal(humanLabels.formatConditionCode("Z"), "Z");
  assert.equal(humanLabels.formatConditionCode(""), "");
  assert.equal(humanLabels.CONDITION_CODE_OPTIONS[0].value, "");
  assert.equal(humanLabels.CONDITION_CODE_OPTIONS.length, 7);
});

test("humanLabels: formatProvenance joins parts without dangling separators", () => {
  assert.equal(
    humanLabels.formatProvenance("military_nsn_verified", "verified", "human_review"),
    "Verified NSN, Verified, Settled by Human Review"
  );
  assert.equal(humanLabels.formatProvenance("proxy", "proxy", null), "Proxy");
  assert.equal(humanLabels.formatProvenance(null, null, null), "");
  assert.equal(
    humanLabels.formatProvenance(null, "in_stock", "operator_confirmed"),
    "In Stock, Settled by Operator Confirmed"
  );
});

test("locateRoute: build and parse round-trip a plain route", () => {
  const route = { pack: "pack-a", kind: "item", entityId: "ITM-1" };
  assert.equal(locateRoute.buildLocateRoute(route), "#/locate/pack-a/item/ITM-1");
  assert.deepEqual(locateRoute.parseLocateRoute("#/locate/pack-a/item/ITM-1"), route);
});

test("locateRoute: optional fields ride the query string", () => {
  const built = locateRoute.buildLocateRoute({
    pack: "pack-a",
    kind: "hotspot",
    entityId: "PLT-1",
    hotspotId: "HS-9",
    zoomView: "front",
    highlight: true,
  });
  assert.deepEqual(locateRoute.parseLocateRoute(built), {
    pack: "pack-a",
    kind: "hotspot",
    entityId: "PLT-1",
    hotspotId: "HS-9",
    zoomView: "front",
    highlight: true,
  });
});

test("locateRoute: entity ids carrying slashes survive the round-trip", () => {
  const built = locateRoute.buildLocateRoute({ pack: "pack-a", kind: "asset", entityId: "set/plate-1" });
  assert.equal(locateRoute.parseLocateRoute(built).entityId, "set/plate-1");
});

test("locateRoute: parse rejects foreign hashes, bad kinds, and short paths", () => {
  assert.equal(locateRoute.parseLocateRoute(""), null);
  assert.equal(locateRoute.parseLocateRoute("#/register"), null);
  assert.equal(locateRoute.parseLocateRoute("#/locate/pack-a/bogus/ITM-1"), null);
  assert.equal(locateRoute.parseLocateRoute("#/locate/pack-a/item"), null);
});

test("mediaHotspot: isNormalizedBBox accepts only four finite numbers in the unit square", () => {
  assert.equal(mediaHotspot.isNormalizedBBox([0, 0.25, 0.5, 1]), true);
  assert.equal(mediaHotspot.isNormalizedBBox([0, 0.25, 0.5]), false);
  assert.equal(mediaHotspot.isNormalizedBBox([0, 0.25, 0.5, 1.5]), false);
  assert.equal(mediaHotspot.isNormalizedBBox([0, 0.25, 0.5, Number.NaN]), false);
  assert.equal(mediaHotspot.isNormalizedBBox("0,0,1,1"), false);
});

const HOTSPOT = {
  hotspot_id: "HS-1",
  asset_id: "AST-1",
  bbox: [0.1, 0.2, 0.3, 0.4],
  target_entity_id: "ITM-1",
  target_type: "item",
  zoom_view: "front",
  nav_route: "#/locate/pack-a/item/ITM-1",
  geometry_grade: "measured",
  relation: "depicts",
};

test("mediaHotspot: isMediaHotspot accepts a complete record", () => {
  assert.equal(mediaHotspot.isMediaHotspot(HOTSPOT), true);
});

test("mediaHotspot: isMediaHotspot rejects missing ids and bad boxes", () => {
  assert.equal(mediaHotspot.isMediaHotspot({ ...HOTSPOT, hotspot_id: "" }), false);
  assert.equal(mediaHotspot.isMediaHotspot({ ...HOTSPOT, bbox: [2, 0, 1, 1] }), false);
  assert.equal(mediaHotspot.isMediaHotspot({ ...HOTSPOT, relation: 7 }), false);
  assert.equal(mediaHotspot.isMediaHotspot(null), false);
  assert.equal(mediaHotspot.isMediaHotspot("HS-1"), false);
});

test("structureFamily: isStructureCatalog keys on schema and the two arrays", () => {
  assert.equal(
    structureFamily.isStructureCatalog({
      schema: "ops-structure-catalog-v1",
      finish_palette: [],
      families: [],
    }),
    true
  );
  assert.equal(
    structureFamily.isStructureCatalog({ schema: "other-v9", finish_palette: [], families: [] }),
    false
  );
  assert.equal(
    structureFamily.isStructureCatalog({ schema: "ops-structure-catalog-v1", families: [] }),
    false
  );
  assert.equal(structureFamily.isStructureCatalog(null), false);
});

test("humanLabels: vehicle readiness codes stand as their own labels", () => {
  assert.equal(humanLabels.humanLabel("NMCM"), "NMCM");
  assert.equal(humanLabels.humanLabel("NMCS"), "NMCS");
  assert.equal(humanLabels.humanLabel("HOLD"), "HOLD");
  assert.equal(humanLabels.humanLabel("nmcm"), "NMCM");
  assert.equal(humanLabels.humanLabel("nmcs"), "NMCS");
});
