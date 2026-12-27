/* Unit suite: readiness horizon timeline (IO-29).
 * Covers buildHorizonTimeline in domain/horizonTimeline.ts over
 * fictional fixtures with a fixed reading instant: open custody
 * due-backs and calibration dues on one ordered timeline, resolved
 * events excluded, overdue read against the supplied instant.
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { loadCore } from "../harness.mjs";

const { horizonTimeline } = await loadCore();
const NOW = "2026-07-10T12:00:00.000Z";

test("horizon: due-backs and calibration dues stand on one ordered timeline", () => {
  const entries = horizonTimeline.buildHorizonTimeline(
    [
      { itemId: "ITM-1", kind: "checkout", dueBackAtIso: "2026-07-09T08:00:00.000Z", resolvedByEventId: null, toPerson: "Sgt A" },
      { itemId: "ITM-2", kind: "checkout", dueBackAtIso: "2026-07-08T08:00:00.000Z", resolvedByEventId: "RET-1", toPerson: "Sgt B" },
      { itemId: "ITM-3", kind: "return", dueBackAtIso: "2026-07-11T08:00:00.000Z", resolvedByEventId: null, toPerson: null },
      { itemId: "ITM-4", kind: "loan", dueBackAtIso: "2026-07-12T08:00:00.000Z", resolvedByEventId: null, toPerson: "Cpl C" },
    ],
    [
      { itemId: "ITM-5", calDueDate: "2026-07-15" },
      { itemId: "ITM-6", calDueDate: null },
    ],
    NOW
  );
  assert.deepEqual(
    entries.map((e) => `${e.itemId}:${e.kind}:${e.overdue}`),
    ["ITM-1:loaner_due:true", "ITM-4:loaner_due:false", "ITM-5:calibration_due:false"]
  );
  assert.equal(entries[0].detail, "Due back from Sgt A");
});

test("horizon: an empty register derives an empty timeline", () => {
  assert.deepEqual(horizonTimeline.buildHorizonTimeline([], [], NOW), []);
});
