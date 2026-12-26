/* Unit suite: the plate stage binding and rendition line
 * (src/core/domain/itemProjections plateStage / plateRenditionLabel /
 * anchoredItemsByAsset). A plate can carry two corpus assets: a
 * source page standing for citation and the figure's own rendition
 * carrying the anchored callouts. The stage is the asset the plate's
 * callouts are mapped on, so the drawing a plate face renders and
 * the markers standing on it are one rendition; the rendition line
 * claims only the form that stands. Fixtures are invented records. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { loadCore } from "../harness.mjs";

const { itemProjections } = await loadCore();
const { anchoredItemsByAsset, plateStage, plateRenditionLabel } = itemProjections;

function mapping(asset_id, entity_id, region = { x: 0.1, y: 0.1, w: 0.05, h: 0.05 }) {
  return {
    mapping_id: `MAP-${asset_id}-${entity_id}`,
    population: "t",
    asset_id,
    entity_kind: "item",
    entity_id,
    relation: "depicts",
    region,
    photo_stand_in: false,
    provisional_proxy: false,
    rendition_grade: "own",
    confidence: "own",
    note: "",
  };
}

const pageAsset = {
  asset_id: "AST-T-PAGE",
  plate_id: "PLT-T-9",
  mime_type: "image/svg+xml",
  view_key: "aa/aa01.svg",
};
const rasterAsset = {
  asset_id: "AST-T-RASTER",
  plate_id: "PLT-T-9",
  mime_type: "image/png",
  view_key: "assets/bb/bb02.png",
};
const callouts = new Set(["IT-1", "IT-2", "IT-3"]);

test("plate-stage: the anchored asset stages over the source page", () => {
  const mappings = [
    mapping("AST-T-PAGE", "VEH-1"),
    mapping("AST-T-RASTER", "IT-1"),
    mapping("AST-T-RASTER", "IT-2"),
    mapping("AST-T-RASTER", "IT-3"),
  ];
  const stage = plateStage([pageAsset, rasterAsset], anchoredItemsByAsset(mappings), callouts);
  assert.equal(stage.asset?.asset_id, "AST-T-RASTER");
  assert.equal(stage.anchoredCallouts, 3);
});

test("plate-stage: mappings that are not the plate's callouts do not anchor", () => {
  const mappings = [mapping("AST-T-PAGE", "VEH-1"), mapping("AST-T-PAGE", "IT-9")];
  const stage = plateStage([pageAsset, rasterAsset], anchoredItemsByAsset(mappings), callouts);
  assert.equal(stage.asset?.asset_id, "AST-T-PAGE");
  assert.equal(stage.anchoredCallouts, 0);
});

test("plate-stage: region-less and non-item mappings do not anchor", () => {
  const mappings = [
    { ...mapping("AST-T-RASTER", "IT-1"), region: null },
    { ...mapping("AST-T-RASTER", "IT-2"), entity_kind: "plate" },
  ];
  const stage = plateStage([pageAsset, rasterAsset], anchoredItemsByAsset(mappings), callouts);
  assert.equal(stage.asset?.asset_id, "AST-T-PAGE");
  assert.equal(stage.anchoredCallouts, 0);
});

test("plate-stage: a single-asset plate stages on its only asset", () => {
  const mappings = [mapping("AST-T-RASTER", "IT-1"), mapping("AST-T-RASTER", "IT-2")];
  const stage = plateStage([rasterAsset], anchoredItemsByAsset(mappings), callouts);
  assert.equal(stage.asset?.asset_id, "AST-T-RASTER");
  assert.equal(stage.anchoredCallouts, 2);
});

test("plate-stage: no assets stage on nothing", () => {
  const stage = plateStage([], anchoredItemsByAsset([]), callouts);
  assert.equal(stage.asset, null);
  assert.equal(stage.anchoredCallouts, 0);
});

test("plate-rendition: the line names the rendition that stands", () => {
  assert.equal(
    plateRenditionLabel({ asset: rasterAsset, anchoredCallouts: 3 }),
    "Raster (anchored)",
  );
  assert.equal(
    plateRenditionLabel({ asset: rasterAsset, anchoredCallouts: 0 }),
    "Raster",
  );
  assert.equal(
    plateRenditionLabel({ asset: pageAsset, anchoredCallouts: 2 }),
    "Vector SVG (anchored)",
  );
  assert.equal(
    plateRenditionLabel({ asset: pageAsset, anchoredCallouts: 0 }),
    "Vector SVG",
  );
  assert.equal(plateRenditionLabel({ asset: null, anchoredCallouts: 0 }), "No rendition held");
});

test("plate-rendition: no claim where no image stands on the stage", () => {
  // The records-only state: the stage asset's binding and its
  // anchored callouts stand in the records, but no payload is
  // loaded, so the detail's line takes the absence form.
  assert.equal(
    plateRenditionLabel({ asset: rasterAsset, anchoredCallouts: 3 }, false),
    "No rendition held",
  );
  assert.equal(
    plateRenditionLabel({ asset: pageAsset, anchoredCallouts: 2 }, false),
    "No rendition held",
  );
  assert.equal(
    plateRenditionLabel({ asset: rasterAsset, anchoredCallouts: 3 }, true),
    "Raster (anchored)",
  );
});
