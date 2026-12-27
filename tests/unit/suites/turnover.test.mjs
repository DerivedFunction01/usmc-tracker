/* Unit suite: shift turnover signing (CP-20 / IO-10).
 * Covers signTurnoverSnapshot in workflowContracts.ts over fictional
 * snapshot fixtures with fixed timestamps: the outgoing RO signs
 * first, the incoming RO countersigns as a different person, and the
 * completed object stands signed and locked.
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { loadCore } from "../harness.mjs";

const { workflowContracts } = await loadCore();
const T1 = "2026-07-01T09:00:00Z";
const T2 = "2026-07-01T17:00:00Z";

function draft() {
  return {
    snapshotId: "TRN-FIX-1",
    packSha256: "fixture-pack-x",
    shiftFrom: "Outgoing RO",
    shiftTo: "Incoming RO",
    signedAtIso: null,
    itemCountSnapshot: 12,
    openLoanerIds: [],
    damagedItemIds: [],
    unlocatedCountSnapshot: 1,
    deltaSummaryNote: "fixture turnover",
    createdAtIso: T1,
  };
}

test("turnover: the incoming RO cannot sign before the outgoing RO", () => {
  assert.throws(
    () => workflowContracts.signTurnoverSnapshot(draft(), "incoming", "Sgt In", T2),
    /outgoing RO signs before the incoming RO/
  );
});

test("turnover: two distinct signatures complete and lock the object", () => {
  const once = workflowContracts.signTurnoverSnapshot(draft(), "outgoing", "Sgt Out", T1);
  assert.equal(once.outgoingRoName, "Sgt Out");
  assert.equal(once.signedAtIso, null);
  assert.throws(
    () => workflowContracts.signTurnoverSnapshot(once, "outgoing", "Sgt Other", T2),
    /already stands/
  );
  assert.throws(
    () => workflowContracts.signTurnoverSnapshot(once, "incoming", "Sgt Out", T2),
    /never the outgoing RO's own/
  );
  const twice = workflowContracts.signTurnoverSnapshot(once, "incoming", "Sgt In", T2);
  assert.equal(twice.incomingRoName, "Sgt In");
  assert.equal(twice.signedAtIso, T2);
  assert.equal(twice.isLocked, true);
  assert.throws(
    () => workflowContracts.signTurnoverSnapshot(twice, "incoming", "Sgt Third", T2),
    /signed and locked/
  );
});

test("turnover: a signer name is required", () => {
  assert.throws(
    () => workflowContracts.signTurnoverSnapshot(draft(), "outgoing", "  ", T1),
    /signerName is required/
  );
});
