declare module "sql.js/dist/sql-wasm-inline.js" {
  import type { SqlJsStatic, SqlJsConfig } from "sql.js";
  export default function initSqlJs(config?: SqlJsConfig): Promise<SqlJsStatic>;
}
declare module "*.wasm" {
  const data: Uint8Array;
  export default data;
}
declare module "*.css" {
  const text: string;
  export default text;
}
