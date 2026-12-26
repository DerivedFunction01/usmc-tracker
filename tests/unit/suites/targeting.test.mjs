/* Unit suite: the targeting surface's pure decisions.
 * Covers src/ui/overlays/paletteModel.ts (query mode, matching,
 * grouping, scope narrowing) through the ui bundle, and the locate
 * deep link's parsing and landing map in src/core/routing.ts with
 * src/core/domain/locateRoute.ts through the core bundle. Fixtures
 * are fixed literals throughout; no pack id standing in the tree
 * appears here.
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { loadCore, loadUi } from "../harness.mjs";

const { routing, locateRoute } = await loadCore();
const { paletteModel } = await loadUi();

const entry = (id, name, type, extra = {}) => ({ id, name, type, ...extra });

test("targeting: paletteQuery reads a plain query as record mode", () => {
  assert.deepEqual(paletteModel.paletteQuery("wrench"), { mode: "record", text: "wrench" });
});

test("targeting: paletteQuery reads the command prefix as command mode and strips it", () => {
  assert.deepEqual(paletteModel.paletteQuery("> open packs"), { mode: "command", text: "open packs" });
  assert.deepEqual(paletteModel.paletteQuery(">open packs"), { mode: "command", text: "open packs" });
});

test("targeting: record mode groups results by type in the standing order", () => {
  const entries = [
    entry("p1", "North bay", "Place"),
    entry("r1", "Wrench", "Record"),
    entry("d1", "Register", "Destination"),
    entry("r2", "Wrench, large", "Record"),
  ];
  const groups = paletteModel.paletteResults(entries, "wrench", null);
  // Only matching types stand, in type order, ranked inside the group.
  assert.deepEqual(groups.map((g) => g.type), ["Record"]);
  assert.deepEqual(groups[0].entries.map((e) => e.id), ["r1", "r2"]);
});

test("targeting: record mode never mixes acts into record results", () => {
  const entries = [
    entry("a1", "Open packs drawer", "Act"),
    entry("r1", "Pack, sealing", "Record"),
  ];
  const groups = paletteModel.paletteResults(entries, "pack", null);
  assert.deepEqual(groups.map((g) => g.type), ["Record"]);
});

test("targeting: command mode serves acts only", () => {
  const entries = [
    entry("a1", "Open packs drawer", "Act"),
    entry("r1", "Pack, sealing", "Record"),
  ];
  const groups = paletteModel.paletteResults(entries, "> pack", null);
  assert.deepEqual(groups.map((g) => g.type), ["Act"]);
  assert.deepEqual(groups[0].entries.map((e) => e.id), ["a1"]);
});

test("targeting: matching runs over the whole population past the rendered window", () => {
  const entries = [];
  for (let i = 0; i < 150; i++) entries.push(entry(`r${i}`, `Bolt ${i}`, "Record"));
  entries.push(entry("deep", "Bolt, target washer", "Record"));
  const groups = paletteModel.paletteResults(entries, "target washer", null, 40);
  const ids = groups.flatMap((g) => g.entries.map((e) => e.id));
  // The deep match stands first inside its group even though the
  // population runs past any provider-side cap.
  assert.equal(ids[0], "deep");
});

test("targeting: the rendered window bounds the list, never the match set", () => {
  const entries = [];
  for (let i = 0; i < 60; i++) entries.push(entry(`r${i}`, `Bolt ${i}`, "Record"));
  const groups = paletteModel.paletteResults(entries, "bolt", null, 40);
  const total = groups.reduce((n, g) => n + g.entries.length, 0);
  assert.equal(total, 40);
});

test("targeting: a scope narrows results to its named type", () => {
  const entries = [
    entry("p1", "Wrench bay", "Place"),
    entry("r1", "Wrench", "Record"),
  ];
  const groups = paletteModel.paletteResults(entries, "wrench", "Place");
  assert.deepEqual(groups.map((g) => g.type), ["Place"]);
});

test("targeting: scopes name the standing types in group order", () => {
  const entries = [entry("s1", "Count", "Session"), entry("r1", "Wrench", "Record"), entry("p1", "Bay", "Place")];
  assert.deepEqual(paletteModel.paletteScopes(entries), ["Record", "Place", "Session"]);
});

test("targeting: parseHash reads the locate form as the locate route", () => {
  const parsed = routing.parseHash("#/locate/pack-a/item/ITM-1");
  assert.equal(parsed.view, "locate");
  assert.equal(parsed.param, "locate/pack-a/item/ITM-1");
});

test("targeting: locateLanding maps each kind to the surface that honours it", () => {
  assert.deepEqual(
    (({ view, param }) => ({ view, param }))(routing.locateLanding("#/locate/pack-a/location/LOC-1")),
    { view: "place", param: "LOC-1" },
  );
  assert.deepEqual(
    (({ view, param }) => ({ view, param }))(routing.locateLanding("#/locate/pack-a/plate/PLT-9")),
    { view: "register", param: "PLT-9" },
  );
  assert.deepEqual(
    (({ view, param }) => ({ view, param }))(routing.locateLanding("#/locate/pack-a/asset/AST-2")),
    { view: "register", param: "AST-2" },
  );
  assert.deepEqual(
    (({ view, param }) => ({ view, param }))(routing.locateLanding("#/locate/pack-a/item/ITM-3")),
    { view: "register", param: "ITM-3" },
  );
  assert.deepEqual(
    (({ view, param }) => ({ view, param }))(routing.locateLanding("#/locate/pack-a/structure/STR-4")),
    { view: "place", param: "STR-4" },
  );
});

test("targeting: locateLanding refuses a hash that is not a locate link", () => {
  assert.equal(routing.locateLanding("#/register"), null);
  assert.equal(routing.locateLanding("#/locate/pack-a/bogus/X-1"), null);
});

test("targeting: a built locate link round-trips through the landing map", () => {
  const hash = locateRoute.buildLocateRoute({ pack: "pack-a", kind: "plate", entityId: "PLT-9", highlight: true });
  const landing = routing.locateLanding(hash);
  assert.equal(landing.view, "register");
  assert.equal(landing.param, "PLT-9");
  assert.equal(landing.route.highlight, true);
});
