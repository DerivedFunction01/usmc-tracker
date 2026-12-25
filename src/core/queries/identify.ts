/** Identify query forms: the candidate search over the item
 * columns the opened database carries. */
import type { Row, TrackerDb } from "../db";
import { tableColumns } from "./schema";

/* ---- Identify queries ---- */

const IDENTIFY_SEARCH_COLUMNS = [
  "id",
  "canonical_name",
  "name_as_written",
  "part_number",
  "nsn",
  "commercial_equivalent",
  "local_control_number",
  "notes",
] as const;

export function searchIdentifyCandidates(db: TrackerDb, fragment: string, limit = 50): Row[] {
  const cols = tableColumns(db, "items");
  const present = IDENTIFY_SEARCH_COLUMNS.filter((c) => cols.has(c));
  if (present.length === 0) return [];
  const like = `%${fragment.replace(/[%_]/g, "")}%`;
  const where = present.map((c) => `${c} LIKE ?`).join(" OR ");
  return db.query(
    `SELECT * FROM items WHERE ${where} ORDER BY id LIMIT ?`,
    [...present.map(() => like), limit]
  );
}
