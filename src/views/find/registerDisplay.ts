import type { CustodyEventRecord, Row } from "../../core/ports";
import type { StatusTone } from "../../ui";
import { cleanText, hasDisplayValue } from "../../core/ports/facades/labels";

/** Row display derivations for the register surface: the name a
 * row stands under, its status tone, and the identity, quantity,
 * and part/NSN lines its cells and inspector render. */

export function label(item: Row): string {
  return String(item.canonical_name || item.name_as_written || item.id);
}

export function custodyParties(e: CustodyEventRecord): string {
  if (e.fromPerson && e.toPerson) return `${e.fromPerson} to ${e.toPerson}`;
  if (e.toPerson) return `to ${e.toPerson}`;
  if (e.fromPerson) return `from ${e.fromPerson}`;
  return "";
}

export function statusTone(raw: unknown): StatusTone {
  const s = String(raw ?? "").toLowerCase();
  if (!s) return "muted";
  if (s.includes("verified") || s.includes("ok") || s.includes("nominal") || s === "settled") return "ok";
  if (s.includes("missing") || s.includes("short") || s.includes("zero") || s.includes("damaged")) return "bad";
  if (s.includes("await") || s.includes("pending") || s.includes("unverif") || s.includes("discrep")) return "warn";
  return "muted";
}

export function buildIdentityLine(item: Row): string {
  const parts: string[] = [];
  if (hasDisplayValue(item.part_number)) parts.push(`Part ${cleanText(item.part_number)}`);
  if (hasDisplayValue(item.nsn)) parts.push(`NSN ${cleanText(item.nsn)}`);
  if (hasDisplayValue(item.cage)) parts.push(`CAGE ${cleanText(item.cage)}`);
  if (hasDisplayValue(item.commercial_equivalent)) {
    const equivFor = cleanText(item.commercial_equivalent_for);
    parts.push(
      equivFor
        ? `Equivalent ${cleanText(item.commercial_equivalent)} (for ${equivFor})`
        : `Equivalent ${cleanText(item.commercial_equivalent)}`,
    );
  }
  if (hasDisplayValue(item.local_control_number)) {
    parts.push(`Local control ${cleanText(item.local_control_number)}`);
  }
  return parts.join(", ");
}

export function qtyDisplay(item: Row): string {
  const oh = cleanText(item.qty_on_hand_raw) || cleanText(item.qty_on_hand_num);
  const req = cleanText(item.qty_required_raw);
  if (oh && req) return `${oh} / ${req}`;
  if (oh) return `${oh} OH`;
  if (req) return `Not recorded / ${req}`;
  return "Not recorded";
}

export function partNsnDisplay(item: Row): { primary: string; secondary: string } {
  const pn = cleanText(item.part_number);
  const nsn = cleanText(item.nsn);
  if (pn && nsn) return { primary: pn, secondary: nsn };
  if (pn) return { primary: pn, secondary: "" };
  if (nsn) return { primary: nsn, secondary: "" };
  return { primary: "-", secondary: "" };
}
