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

export function qtyDisplay(item: Row): string {
  const oh = cleanText(item.qty_on_hand_raw) || cleanText(item.qty_on_hand_num);
  const req = cleanText(item.qty_required_raw);
  if (oh && req) return `${oh} / ${req}`;
  if (oh) return `${oh} OH`;
  if (req) return `Not recorded / ${req}`;
  return "Not recorded";
}

/** One fact per column (RP-406): the part number and the NSN stand
 * as separate columns, each rendering its own value or an honest
 * absence, never stacked in one cell. */
export function partDisplay(item: Row): string {
  return cleanText(item.part_number) || "Not recorded";
}

export function nsnDisplay(item: Row): string {
  return cleanText(item.nsn) || "Not recorded";
}

/** One fact per column (RP-406): on-hand and required quantities
 * stand as separate numeric columns; a header never promises a
 * pair its cells half-render. */
export function qtyOhDisplay(item: Row): string {
  return cleanText(item.qty_on_hand_raw) || cleanText(item.qty_on_hand_num) || "Not recorded";
}

export function qtyReqDisplay(item: Row): string {
  return cleanText(item.qty_required_raw) || "Not recorded";
}
