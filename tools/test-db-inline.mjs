/**
 * Direct exercise of the app's own database path
 * (src/core/db.ts's TrackerDb) after the ARTIFACT-FETCH cure:
 * db.ts imports sql.js's inline build, whose loader embeds the
 * WASM binary, in place of the default build plus a separate
 * .wasm passthrough. This harness proves the inline build
 * behaves as the app uses it:
 *
 *   1. TrackerDb.empty() + the served schema's DDL, inserts and
 *      parameterized queries, including the app's own query
 *      forms from src/core/queries.ts over the same database.
 *   2. exportBytes() -> TrackerDb.open(bytes): every row reads
 *      back whole.
 *   3. Byte interop with the default sql.js build (the form
 *      tools/build-packs.mjs writes pack databases with): a
 *      database exported by the default build opens whole in
 *      TrackerDb, and a TrackerDb export opens whole in the
 *      default build.
 *   4. The bundled db graph (db.ts + queries.ts as esbuild
 *      bundles them for this harness) carries no fetch( text.
 *
 *   node tools/test-db-inline.mjs
 */
import { build } from "esbuild";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import initSqlJsDefault from "sql.js";

const HERE = dirname(fileURLToPath(import.meta.url));
const out = join(mkdtempSync(join(tmpdir(), "db-inline-test-")), "db.cjs");
await build({
  stdin: {
    contents:
      'export { TrackerDb } from "./db.ts";\n' +
      'export { countItems, listLocations, itemsInLocationSubtree } from "./queries.ts";\n',
    resolveDir: join(HERE, "..", "src", "core"),
    loader: "ts",
  },
  // CJS: the Emscripten loader's Node leg reaches node:fs through
  // require, which an ESM bundle cannot serve.
  bundle: true, format: "cjs", platform: "node", outfile: out, logLevel: "silent",
});
const mod = await import(pathToFileURL(out).href);
const app = { ...mod, ...(mod.default ?? {}) };
const { TrackerDb, countItems, listLocations, itemsInLocationSubtree } = app;

let failures = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? " — " + detail : ""}`);
  if (!ok) failures += 1;
};
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/* 4 (checked first, it is the cure's ground): no fetch( text
 * anywhere in the bundled db graph. */
const bundleText = readFileSync(out, "utf8");
check("bundled db graph carries no fetch(", !bundleText.includes("fetch("),
  `${bundleText.length} bundle bytes`);

/* 1. The app's db path: empty database, served-schema DDL,
 * inserts, parameterized queries, the app's query forms. */
const db = await TrackerDb.empty();
db.run("CREATE TABLE locations (id TEXT PRIMARY KEY, parent_id TEXT, name TEXT)");
db.run("CREATE TABLE items (id TEXT PRIMARY KEY, location_id TEXT, name_as_written TEXT)");
const locations = [
  { id: "LOC-1", parent_id: null, name: "Expeditionary Airfield" },
  { id: "LOC-2", parent_id: "LOC-1", name: "Tool Room" },
  { id: "LOC-3", parent_id: "LOC-2", name: "Cabinet 4" },
];
for (const l of locations) db.run("INSERT INTO locations VALUES (?, ?, ?)", [l.id, l.parent_id, l.name]);
const items = [
  { id: "ITM-00001", location_id: "LOC-3", name_as_written: "WRENCH, COMBINATION 15MM" },
  { id: "ITM-00002", location_id: "LOC-3", name_as_written: "O-RING MS29513-344" },
  { id: "ITM-00003", location_id: "LOC-2", name_as_written: "TORQUE WRENCH 1/2 IN" },
];
for (const it of items) db.run("INSERT INTO items VALUES (?, ?, ?)", [it.id, it.location_id, it.name_as_written]);

check("countItems over TrackerDb", countItems(db) === 3, `n=${countItems(db)}`);
check("listLocations reads back whole", same(listLocations(db), [...locations].sort((a, b) => a.name.localeCompare(b.name))));
check("parameterized queryOne", same(db.queryOne("SELECT * FROM items WHERE id = ?", ["ITM-00002"]), items[1]));
check("recursive subtree query form",
  same(itemsInLocationSubtree(db, "LOC-1", "i.id, i.name_as_written", "ORDER BY i.id"),
    items.map((i) => ({ id: i.id, name_as_written: i.name_as_written }))));

/* 2. Export bytes, re-open from the bytes, rows whole. */
const bytes = db.exportBytes();
check("exportBytes yields a SQLite file", bytes.length > 0 && new TextDecoder().decode(bytes.slice(0, 6)) === "SQLite");
const reopened = await TrackerDb.open(bytes);
check("re-opened locations whole", same(reopened.query("SELECT * FROM locations ORDER BY id"), locations));
check("re-opened items whole", same(reopened.query("SELECT * FROM items ORDER BY id"), items));
reopened.close();
db.close();

/* 3. Byte interop with the default sql.js build, both ways. */
const SQL = await initSqlJsDefault({
  locateFile: (f) => join(HERE, "..", "node_modules", "sql.js", "dist", f),
});
const foreign = new SQL.Database();
foreign.run("CREATE TABLE items (id TEXT PRIMARY KEY, location_id TEXT, name_as_written TEXT)");
foreign.run("INSERT INTO items VALUES (?, ?, ?)", ["ITM-00009", "LOC-2", "PACK-BUILT ROW"]);
const foreignBytes = foreign.export();
foreign.close();
const fromForeign = await TrackerDb.open(foreignBytes);
check("default-build export opens whole in TrackerDb",
  same(fromForeign.query("SELECT * FROM items"), [{ id: "ITM-00009", location_id: "LOC-2", name_as_written: "PACK-BUILT ROW" }]));
const appBytes = fromForeign.exportBytes();
fromForeign.close();
const backInDefault = new SQL.Database(appBytes);
const backRows = backInDefault.exec("SELECT id, location_id, name_as_written FROM items");
backInDefault.close();
check("TrackerDb export opens whole in the default build",
  backRows.length === 1 && same(backRows[0].values, [["ITM-00009", "LOC-2", "PACK-BUILT ROW"]]));

console.log(failures ? `${failures} FAILURES` : "ALL PASS");
process.exit(failures ? 1 : 0);
