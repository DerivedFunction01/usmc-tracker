/* Unit suite: scoped settings record (IO-35, design section 3.6).
 * Covers parseSettingsRecord, applySettingsEdit, and
 * resolveEffectiveSettings in domain/settings.ts over fictional
 * fixtures: operator and population scopes, population over
 * operator over seed, the population scope refusing the operator
 * stamp, and invalid values dropping at parse. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { loadCore } from "../harness.mjs";

const { settings } = await loadCore();
const SEED = { polarity: "light", motionEnabled: true };

test("settings: effective standing resolves population over operator over seed", () => {
  const eff = settings.resolveEffectiveSettings(
    { polarity: "dark", motion: "off", operatorName: "AB" },
    { polarity: "nvg" },
    SEED,
  );
  assert.equal(eff.polarity, "nvg");
  assert.equal(eff.polarityScope, "population");
  assert.equal(eff.motionEnabled, false);
  assert.equal(eff.motionScope, "operator");
  assert.equal(eff.operatorName, "AB");
});

test("settings: seed stands where no record carries a value", () => {
  const eff = settings.resolveEffectiveSettings({}, {}, SEED);
  assert.equal(eff.polarity, "light");
  assert.equal(eff.motionEnabled, true);
  assert.equal(eff.operatorName, "");
  assert.equal(eff.polarityScope, "seed");
});

test("settings: population record never carries the operator stamp", () => {
  assert.deepEqual(
    settings.parseSettingsRecord("population", { polarity: "dark", operatorName: "AB" }),
    { polarity: "dark" },
  );
  assert.throws(() =>
    settings.applySettingsEdit("population", {}, { operatorName: "AB" }),
  );
});

test("settings: parse drops invalid values and unknown keys", () => {
  assert.deepEqual(
    settings.parseSettingsRecord("operator", { polarity: "blue", motion: "auto", extra: 1 }),
    {},
  );
  assert.deepEqual(
    settings.parseSettingsRecord("operator", { polarity: "dark", operatorName: " AB " }),
    { polarity: "dark", operatorName: "AB" },
  );
});

test("settings: an edit naming no field is refused and a null clears its field", () => {
  assert.throws(() => settings.applySettingsEdit("operator", {}, {}));
  assert.deepEqual(
    settings.applySettingsEdit("population", { polarity: "nvg" }, { polarity: null }),
    {},
  );
});
