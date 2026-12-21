/* Database adapter over sqlite-wasm (sql.js inline build). The records pack */
import type { Database } from "sql.js";
import initSqlJs from "sql.js/dist/sql-wasm-inline.js";

export type Row = Record<string, unknown>;

let sqlPromise: Promise<Awaited<ReturnType<typeof initSqlJs>>> | null = null;

function sql() {
  if (!sqlPromise) {
    sqlPromise = initSqlJs();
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
