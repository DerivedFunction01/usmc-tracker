/** The schema-guard family of the query forms: the opened
 * database's own column census and the guarded column expression
 * (MO-10's home), so a served query names only the columns that
 * stand in the database it runs against. */
import type { Row, TrackerDb } from "../db";

export function hasColumn(db: TrackerDb, table: string, column: string): boolean {
  return tableColumns(db, table).has(column);
}

/** The columns the items table actually carries: packs are built
 * to different schema vintages, so a served query names only the
 * columns that stand in the opened database. */
export function tableColumns(db: TrackerDb, table: string): Set<string> {
  const cols = new Set<string>();
  try {
    for (const r of db.query(`PRAGMA table_info(${table})`)) {
      if (r.name) cols.add(String(r.name));
    }
  } catch {
    // A table that cannot be described carries no columns.
  }
  return cols;
}

/** The guarded column expression: a served query names a column
 * only when the opened database carries it, and reads NULL under
 * the column's own name otherwise, so one query form serves every
 * schema vintage. `table` is the query's qualifier for the column
 * ("" when the query names the column bare). */
export function guardedExpr(cols: Set<string>, table: string, column: string): string {
  const qualified = table ? `${table}.${column}` : column;
  return cols.has(column) ? qualified : `NULL AS ${column}`;
}
