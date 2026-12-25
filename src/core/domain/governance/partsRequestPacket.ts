/** MT-06 (full-detail plan, MTD-07): the parts-request packet.
 * An item row produces the packet that ends the re-entry into the
 * supply system: the row's own identity (NSN, part number, CAGE),
 * the quantity requested, and the discrepancy the request answers,
 * rendered in the standing export form (a document carried out of
 * the tracker through the shared download helper). The identity is
 * read from the row, never re-entered; the only entered values are
 * the quantity and the discrepancy, entered once on the row's
 * surface. The submission itself stands outside the tracker: the
 * packet names it as its external act. A row whose identity stands
 * incomplete produces no packet; the refusal names each missing
 * identifier. */

export interface PartsRequestPacketInput {
  itemId: string;
  nomenclature: string;
  nsn: string;
  partNumber: string;
  cage: string;
  plateId?: string;
  calloutNo?: string;
  quantity: number;
  discrepancy: string;
}

export interface PartsRequestPacket {
  itemId: string;
  nomenclature: string;
  nsn: string;
  partNumber: string;
  cage: string;
  plateId: string;
  calloutNo: string;
  quantity: number;
  discrepancy: string;
}

export interface PartsRequestPacketSuccess {
  ok: true;
  packet: PartsRequestPacket;
}

export interface PartsRequestPacketRefusal {
  ok: false;
  missing: string[];
}

export type PartsRequestPacketResult = PartsRequestPacketSuccess | PartsRequestPacketRefusal;

function clean(value: string | undefined): string {
  return String(value ?? "").trim();
}

export function buildPartsRequestPacket(
  input: PartsRequestPacketInput,
): PartsRequestPacketResult {
  const missing: string[] = [];
  const nsn = clean(input.nsn);
  const partNumber = clean(input.partNumber);
  const cage = clean(input.cage);
  if (!nsn) missing.push("NSN");
  if (!partNumber) missing.push("part number");
  if (!cage) missing.push("CAGE");
  if (!clean(input.discrepancy)) missing.push("discrepancy");
  if (!Number.isInteger(input.quantity) || input.quantity < 1) {
    missing.push("quantity (a positive whole number)");
  }
  if (missing.length > 0) return { ok: false, missing };
  const packet: PartsRequestPacket = Object.freeze({
    itemId: clean(input.itemId),
    nomenclature: clean(input.nomenclature),
    nsn,
    partNumber,
    cage,
    plateId: clean(input.plateId),
    calloutNo: clean(input.calloutNo),
    quantity: input.quantity,
    discrepancy: clean(input.discrepancy),
  });
  return { ok: true, packet };
}

export function renderPartsRequestPacket(packet: PartsRequestPacket): string {
  const lines: string[] = [
    "PARTS REQUEST PACKET",
    "",
    `Item: ${packet.nomenclature} (${packet.itemId})`,
    `NSN: ${packet.nsn}`,
    `Part number: ${packet.partNumber}`,
    `CAGE: ${packet.cage}`,
    `Quantity: ${packet.quantity}`,
    `Discrepancy: ${packet.discrepancy}`,
  ];
  if (packet.plateId) {
    lines.push(
      packet.calloutNo
        ? `Source figure: ${packet.plateId}, callout ${packet.calloutNo}`
        : `Source figure: ${packet.plateId}`,
    );
  }
  lines.push(
    "",
    "External act: submission of this request in GCSS-MC stands outside the tracker.",
  );
  return lines.join("\n") + "\n";
}

export function partsRequestPacketFilename(packet: PartsRequestPacket): string {
  const slug = packet.itemId.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return `parts-request-${slug}.txt`;
}
