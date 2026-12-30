/* Unit suite: the unified kit's two new members' pure models.
 * Covers src/ui/primitives/form/qtyStepperModel.ts (the qty stepper's
 * value law) and src/ui/layout/spacingModel.ts (the auto-gap
 * scale) through the ui bundle, and pins the spacing scale against
 * the --space-* tokens standing in src/ui/tokens.css and the
 * ui-gap-* rules in src/ui/layout.css, read read-only from the
 * tree. Fixtures are fixed literals throughout; no pack id standing
 * in the tree appears here.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { loadUi } from "../harness.mjs";

const { qtyStepperModel, spacingModel } = await loadUi();
const Q = qtyStepperModel;
const S = spacingModel;

test("qty-stepper: clampQty holds a value inside the default bounds", () => {
  assert.equal(Q.clampQty(7, {}), 7);
  assert.equal(Q.clampQty(-3, {}), 0);
  assert.equal(Q.clampQty(2.9, {}), 2);
});

test("qty-stepper: clampQty holds a value inside named bounds", () => {
  assert.equal(Q.clampQty(0, { min: 1, max: 6 }), 1);
  assert.equal(Q.clampQty(9, { min: 1, max: 6 }), 6);
  assert.equal(Q.clampQty(4, { min: 1, max: 6 }), 4);
});

test("qty-stepper: stepQty moves by the step and clamps at the bounds", () => {
  assert.equal(Q.stepQty(3, 1, {}), 4);
  assert.equal(Q.stepQty(3, -1, {}), 2);
  assert.equal(Q.stepQty(0, -1, {}), 0);
  assert.equal(Q.stepQty(6, 1, { min: 1, max: 6 }), 6);
  assert.equal(Q.stepQty(4, 1, { step: 5 }), 9);
});

test("qty-stepper: stepQty from the unset state lands on the minimum", () => {
  assert.equal(Q.stepQty(null, 1, {}), 0);
  assert.equal(Q.stepQty(null, -1, {}), 0);
  assert.equal(Q.stepQty(null, 1, { min: 1, max: 6 }), 1);
});

test("qty-stepper: canStepQty closes the decrement at the minimum and at unset", () => {
  assert.equal(Q.canStepQty(0, -1, {}), false);
  assert.equal(Q.canStepQty(null, -1, {}), false);
  assert.equal(Q.canStepQty(1, -1, {}), true);
  assert.equal(Q.canStepQty(3, -1, { min: 3 }), false);
});

test("qty-stepper: canStepQty closes the increment at the maximum only", () => {
  assert.equal(Q.canStepQty(null, 1, {}), true);
  assert.equal(Q.canStepQty(99, 1, {}), true);
  assert.equal(Q.canStepQty(5, 1, { max: 6 }), true);
  assert.equal(Q.canStepQty(6, 1, { max: 6 }), false);
});

test("qty-stepper: parseQtyText reads digit strings as their integer", () => {
  assert.deepEqual(Q.parseQtyText("12"), { kind: "value", value: 12 });
  assert.deepEqual(Q.parseQtyText(" 0 "), { kind: "value", value: 0 });
  assert.deepEqual(Q.parseQtyText("007"), { kind: "value", value: 7 });
});

test("qty-stepper: parseQtyText keeps empty as its own kind, never zero", () => {
  assert.deepEqual(Q.parseQtyText(""), { kind: "empty" });
  assert.deepEqual(Q.parseQtyText("   "), { kind: "empty" });
});

test("qty-stepper: parseQtyText refuses non-digit text whole", () => {
  for (const bad of ["1a", "-1", "1.5", "1,000", "abc", "+3"]) {
    assert.deepEqual(Q.parseQtyText(bad), { kind: "invalid" }, bad);
  }
});

test("qty-stepper: settleQtyText settles empty to unset where the empty state stands", () => {
  assert.equal(Q.settleQtyText("", {}, 5), null);
  assert.equal(Q.settleQtyText("", { allowEmpty: false }, 5), 5);
  assert.equal(Q.settleQtyText("", { allowEmpty: false }, null), null);
});

test("qty-stepper: settleQtyText clamps a parsed value and reverts invalid text", () => {
  assert.equal(Q.settleQtyText("42", { max: 6 }, 3), 6);
  assert.equal(Q.settleQtyText("42", {}, 3), 42);
  assert.equal(Q.settleQtyText("x", {}, 3), 3);
  assert.equal(Q.settleQtyText("0", {}, 3), 0);
});

test("spacing: the scale stands at seven steps in the declared order", () => {
  assert.deepEqual([...S.SPACE_STEPS], ["0", "1", "2", "3", "4", "5", "6"]);
  assert.deepEqual(
    S.SPACE_STEPS.map((s) => S.SPACE_STEP_PX[s]),
    [0, 4, 8, 12, 16, 24, 32]
  );
  assert.equal(S.DEFAULT_SPACE_STEP, "2");
});

test("spacing: gapClassName names no modifier at the default step", () => {
  assert.equal(S.gapClassName(undefined), "");
  assert.equal(S.gapClassName("2"), "");
});

test("spacing: gapClassName names the step's modifier off the default", () => {
  assert.equal(S.gapClassName("0"), "ui-gap-0");
  assert.equal(S.gapClassName("1"), "ui-gap-1");
  assert.equal(S.gapClassName("6"), "ui-gap-6");
});

test("spacing: the tokens in tokens.css stand at the model's values", () => {
  const css = readFileSync("src/ui/tokens.css", "utf8");
  for (const step of S.SPACE_STEPS) {
    const px = S.SPACE_STEP_PX[step];
    const want = px === 0 ? `--space-${step}: 0;` : `--space-${step}: ${px}px;`;
    assert.ok(css.includes(want), `tokens.css carries ${want}`);
  }
});

test("spacing: every step's modifier rule stands in layout.css on its token", () => {
  const css = readFileSync("src/ui/layout.css", "utf8");
  for (const step of S.SPACE_STEPS) {
    assert.ok(
      css.includes(`.ui-gap-${step} { gap: var(--space-${step}); }`),
      `layout.css carries the ui-gap-${step} rule`
    );
  }
  assert.ok(css.includes(".ui-stack { display: flex; flex-direction: column; gap: var(--space-2); }"));
  assert.ok(css.includes(".ui-flow { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2); }"));
});
