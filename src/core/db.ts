/** Database adapter over sqlite-wasm (sql.js). The records pack
 * carries the tracker's own SQLite database; this adapter opens
 * it in memory, serves row queries to the surfaces, accepts the
 * act layer's writes, and exports the database bytes for the
 * records-pack export. Declared dependency: sql.js, imported in
 * its inline build (dist/sql-wasm-inline.js), whose loader
 * carries the WASM binary embedded in the JS itself, so no
 * fetch is ever made for it: the file:// route forbids one, and
 * ADAPTER-BOUNDARY rule 2 allows zero fetch( in the offline-file
 * artifact (the default build's loader carries the fetch-based
 * wasm-by-URL branch as text even when a binary is passed
 * inline). Degradation: none; without the database the app
 * does not run, and it says so. */
import initSqlJs, { type Database } from "sql.js/dist/sql-wasm-inline.js";

export type Row = Record<string, unknown>;

let sqlPromise: Promise<Awaited<ReturnType<typeof initSqlJs>>> | null = null;

function sql() {
  if (!sqlPromise) {
    // No wasmBinary passthrough: the inline build's binary is
    // embedded in the loader, so there is no separate .wasm
    // asset to hand it.
    sqlPromise = initSqlJs({});
  }
  return sqlPromise;
}

export class TrackerDb {
  private constructor(private db: Database) {}

  static async open(bytes: Uint8Array): Promise<TrackerDb> {
    const SQL = await sql();
    return new TrackerDb(new SQL.Database(bytes));
  }

  static async empty(): Promise<TrackerDb> {
    const SQL = await sql();
    return new TrackerDb(new SQL.Database());
  }

  query(sqlText: string, params: unknown[] = []): Row[] {
    const result = this.db.exec(sqlText, params as never[]);
    if (!result.length) return [];
    const { columns, values } = result[0];
    return values.map((vals) =>
      Object.fromEntries(columns.map((c, i) => [c, vals[i]]))
    );
  }

  queryOne(sqlText: string, params: unknown[] = []): Row | null {
    const rows = this.query(sqlText, params);
    return rows.length ? rows[0] : null;
  }

  run(sqlText: string, params: unknown[] = []): void {
    this.db.run(sqlText, params as never[]);
  }

  exportBytes(): Uint8Array {
    return this.db.export();
  }

  close(): void {
    this.db.close();
  }
}
