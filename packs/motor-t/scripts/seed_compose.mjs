/* Seed composition for the Motor T pack: the backfill of record,
 * the discipline cure pass, and the composed seed pair writer (the
 * mounts split between packs/motor-t and packs/common). Split from
 * generate-motor-t-pack.mjs along the composition seam. */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { REF_DATE } from "./motor_t_assets.mjs";

/* The backfill of record (seed_backfill.json, beside this generator):
 * the checkpoint-010 NSN backfill fields, the SL-3 basis pair, and the
 * standing label cures, extracted verbatim from the composed seed
 * pair so regeneration reproduces it whole. Its standing_part_number
 * entries are comparison data for the cure pass, never written out. */
const SEED_BACKFILL = JSON.parse(readFileSync(new URL("./seed_backfill.json", import.meta.url), "utf8"));

/* The backfill and discipline pass. The backfill of record
 * (seed_backfill.json) supplies the fields the source tables do not
 * produce; the MTD-04 cures authored at the source tables win where
 * they speak: a book-carried NSN filled at the table stands over the
 * backfill's blank, a book-located row keeps the class its table
 * authored, and an nsn_pn still carrying a placeholder segment is
 * recomposed from the cured row. Part rows no source carries an NSN
 * for are restated to the absence class. */
export function applySeedCures(rows) {
  for (const row of rows) {
    const entry = SEED_BACKFILL[row.uid];
    if (entry) {
      const tableClass = row.catalog_ref_type;
      if (!row.nsn) row.nsn = entry.nsn;
      row.catalog_ref_type = row.figure !== null && row.item_kind === "part" ? tableClass : entry.catalog_ref_type;
      const placeholderSegment = entry.nsn_pn.split(" / ").some((s) => /-ref$/i.test(s));
      if (placeholderSegment || row.nsn !== entry.nsn) {
        row.nsn_pn = row.nsn ? (row.part_number ? `${row.nsn} / ${row.part_number}` : row.nsn) : row.part_number;
      } else {
        row.nsn_pn = entry.nsn_pn;
      }
      if ("basis" in entry) row.basis = entry.basis;
      if ("dimensional_claim" in entry) row.dimensional_claim = entry.dimensional_claim;
      if ("label" in entry) row.label = entry.label;
    }
    if (row.item_kind === "part" && !row.nsn) row.catalog_ref_type = "nsn_not_carried";
  }
}

export function countsByField(rows, field) {
  const counts = {};
  for (const k of [...new Set(rows.map((r) => r[field]))].sort()) {
    counts[k] = rows.filter((r) => r[field] === k).length;
  }
  return counts;
}

function writeSeedFile(path, packId, mosId, rows) {
  const data = {
    schema: "eaf-inventory-seed-v1", pack_id: packId, mos_id: mosId,
    ref_date: REF_DATE, row_count: rows.length,
    counts_by_kind: countsByField(rows, "item_kind"),
    counts_by_ref_type: countsByField(rows, "catalog_ref_type"),
    verified_nsn_lines: rows.filter((r) => r.nsn).length,
    distinct_manufacturers: [...new Set(rows.filter((r) => r.manufacturer).map((r) => r.manufacturer))].sort(),
    rows,
    nsn_backfill_checkpoint: "checkpoint-010 (G-C4 v3.3.0)",
  };
  writeFileSync(path, `${JSON.stringify(data)}\n`, "utf8");
}

/* The composed pair: tool_family rows stand in packs/common under
 * the mounts composition; the rest in packs/motor-t. */
export function writeComposedPair(rows, outDir) {
  const mtRows = rows.filter((r) => r.item_kind !== "tool_family");
  const cmRows = rows.filter((r) => r.item_kind === "tool_family");
  writeSeedFile(join(outDir, "inventory_seed.json"), "motor-t", "MOTOR-T", mtRows);
  writeSeedFile(join(outDir, "..", "common", "inventory_seed.json"), "common", "COMMON", cmRows);
  return [mtRows, cmRows];
}
