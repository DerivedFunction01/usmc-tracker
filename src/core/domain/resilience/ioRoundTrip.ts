/**
 * EAFG-008: five-mode field I/O round-trip with canonical scan.
 * The five field modes (scan, key entry, spreadsheet, workbook,
 * pack transfer) all carry the same canonical record form: the
 * canonical scan drops transport-only fields, sorts keys, and
 * fingerprints the result, so a record that round-trips through
 * any mode verifies against the fingerprint it left with, and a
 * record altered in transit names the fields that changed.
 */
import { canonicalJson, sha256HexSync } from "../../hash";

export const IO_MODES = ["scan", "key-entry", "spreadsheet", "workbook", "pack-transfer"] as const;
export type IoMode = (typeof IO_MODES)[number];

const TRANSPORT_FIELDS = new Set(["_mode", "_exportedAt", "_deviceId", "_rowIndex"]);

export function canonicalScan(record: Readonly<Record<string, unknown>>): {
  readonly canonical: Readonly<Record<string, unknown>>;
  readonly fingerprint: string;
} {
  const canonical: Record<string, unknown> = {};
  for (const key of Object.keys(record).sort()) {
    if (TRANSPORT_FIELDS.has(key)) continue;
    const value = record[key];
    if (value === undefined || value === null || value === "") continue;
    canonical[key] = typeof value === "string" ? value.trim() : value;
  }
  return { canonical, fingerprint: sha256HexSync(canonicalJson(canonical)) };
}

export function verifyRoundTrip(
  outbound: Readonly<Record<string, unknown>>,
  inbound: Readonly<Record<string, unknown>>,
): { readonly ok: boolean; readonly changedFields: readonly string[] } {
  const a = canonicalScan(outbound).canonical;
  const b = canonicalScan(inbound).canonical;
  const fields = new Set([...Object.keys(a), ...Object.keys(b)]);
  const changedFields: string[] = [];
  for (const field of fields) {
    if (canonicalJson(a[field] ?? null) !== canonicalJson(b[field] ?? null)) {
      changedFields.push(field);
    }
  }
  changedFields.sort();
  return { ok: changedFields.length === 0, changedFields };
}
