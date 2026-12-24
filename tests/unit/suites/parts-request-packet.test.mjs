/* Unit suite: the MT-06 parts-request packet (MTD-07).
 * Covers src/core/domain/governance/partsRequestPacket.ts: the
 * packet carries the row's identity (NSN, part number, CAGE), the
 * quantity, and the discrepancy, entered once; an incomplete
 * identity produces no packet and the refusal names what is
 * missing. Fixtures are fictional and fixed. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { loadCore } from "../harness.mjs";

const { partsRequestPacket } = await loadCore();
const {
  buildPartsRequestPacket,
  renderPartsRequestPacket,
  partsRequestPacketFilename,
} = partsRequestPacket;

const ROW = {
  itemId: "MT-TEST-001",
  nomenclature: "PARTS KIT, BALL JOINT",
  nsn: "2530-01-555-0147",
  partNumber: "PK-1044-REV2",
  cage: "1A2B3",
  plateId: "PLT-XX-F001",
  calloutNo: "8",
};

test("parts-request-packet: a complete row produces the packet with its identity entered once", () => {
  const result = buildPartsRequestPacket({
    ...ROW,
    quantity: 2,
    discrepancy: "Two kits unserviceable at inspection",
  });
  assert.equal(result.ok, true);
  const text = renderPartsRequestPacket(result.packet);
  assert.match(text, /NSN: 2530-01-555-0147/);
  assert.match(text, /Part number: PK-1044-REV2/);
  assert.match(text, /CAGE: 1A2B3/);
  assert.match(text, /Quantity: 2/);
  assert.match(text, /Discrepancy: Two kits unserviceable at inspection/);
  assert.match(text, /Source figure: PLT-XX-F001, callout 8/);
  assert.match(text, /GCSS-MC stands outside the tracker/);
  assert.equal(partsRequestPacketFilename(result.packet), "parts-request-mt-test-001.txt");
});

test("parts-request-packet: a missing identifier refuses the packet and names it", () => {
  const result = buildPartsRequestPacket({
    ...ROW,
    cage: "",
    quantity: 1,
    discrepancy: "Shortfall against the requirement",
  });
  assert.equal(result.ok, false);
  assert.deepEqual(result.missing, ["CAGE"]);
});

test("parts-request-packet: quantity and discrepancy are required, entered once", () => {
  const result = buildPartsRequestPacket({ ...ROW, quantity: 0, discrepancy: " " });
  assert.equal(result.ok, false);
  assert.deepEqual(result.missing, [
    "discrepancy",
    "quantity (a positive whole number)",
  ]);
});
