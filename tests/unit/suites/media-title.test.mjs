/* Unit suite: the media asset served-title derivation
 * (src/core/domain/itemProjections mediaAssetTitle). The corpus
 * overlay carries two record forms: a full form whose record stands
 * with its own title, and a sparse page form (a manual page carried
 * by its citation alone) with no title field at all. The media port
 * serves every record through this derivation, so a served title
 * always stands. Fixtures are invented records in the two forms. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { loadCore } from "../harness.mjs";

const { itemProjections } = await loadCore();
const { mediaAssetTitle } = itemProjections;

test("media-title: a record's own title stands untouched", () => {
  const asset = {
    asset_id: "AST-T-0001",
    title: "TM 0-000-00 Figure 4 (Widget Assembly)",
    plate_id: "PLT-T-4",
    manual: { doc_title: "TM 0-000-00", figure_ref: "Figure 4" },
  };
  assert.equal(mediaAssetTitle(asset, "Other Plate Title"), "TM 0-000-00 Figure 4 (Widget Assembly)");
});

test("media-title: a title-less page record takes its plate's title", () => {
  const asset = {
    asset_id: "AST-T-0002",
    plate_id: "PLT-T-9",
    manual: { doc_id: "tm-0-000-00", figure_ref: "Figure 9" },
  };
  assert.equal(mediaAssetTitle(asset, "Gasket and Seal Kit"), "Gasket and Seal Kit");
});

test("media-title: without a plate title the manual citation names the page", () => {
  const asset = {
    asset_id: "AST-T-0003",
    plate_id: "PLT-T-9",
    manual: { doc_id: "tm-0-000-00", figure_ref: "Figure 9" },
  };
  assert.equal(mediaAssetTitle(asset, null), "Figure 9");
  assert.equal(mediaAssetTitle(asset), "Figure 9");
});

test("media-title: the citation joins the document title where it stands", () => {
  const asset = {
    asset_id: "AST-T-0004",
    plate_id: null,
    manual: { doc_title: "TM 0-111-11", figure_ref: "Figure 3" },
  };
  assert.equal(mediaAssetTitle(asset, null), "TM 0-111-11 Figure 3");
});

test("media-title: a blank or non-string title reads as absent", () => {
  const blank = { asset_id: "AST-T-0005", title: "   ", plate_id: "PLT-T-2", manual: { figure_ref: "Figure 2" } };
  assert.equal(mediaAssetTitle(blank, "Lever Group"), "Lever Group");
  const nonString = { asset_id: "AST-T-0006", title: undefined, plate_id: null, manual: { figure_ref: "Figure 6" } };
  assert.equal(mediaAssetTitle(nonString, null), "Figure 6");
});

test("media-title: the asset id is the last resort and always stands", () => {
  assert.equal(mediaAssetTitle({ asset_id: "AST-T-0007" }, null), "AST-T-0007");
  assert.equal(mediaAssetTitle({ asset_id: "AST-T-0008", manual: null }, ""), "AST-T-0008");
});
