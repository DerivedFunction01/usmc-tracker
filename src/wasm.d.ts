declare module "*.wasm" {
  const data: Uint8Array;
  export default data;
}
declare module "*.css" {
  const text: string;
  export default text;
}
// @types/sql.js declares the package entry and the sql-wasm
// subpath but not the inline build; it carries the same
// initSqlJs surface (the WASM binary embedded in the loader).
declare module "sql.js/dist/sql-wasm-inline.js" {
  import initSqlJs, { type Database } from "sql.js";
  export default initSqlJs;
  export type { Database };
}
