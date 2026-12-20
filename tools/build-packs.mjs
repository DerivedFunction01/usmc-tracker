/**
 * JS bundle builders (STATIC-DEPLOYMENT.md): assemble the records
 * pack and the asset pack for one population.
 *
 * The records pack carries the tracker's own SQLite database: a
 * copy of the base database (built by the Python importer, this
 * pass) with the backend's derivation outputs materialized into
 * the served_derivations table and a pack_lineage row naming the
 * parent pack. The pack's identity is the sha256 of the final
 * database bytes, stated in records-manifest.json.
 *
 * The asset pack carries payloads under the package's carry rule
 * (tools/build_package.py is the reference form): renditions and
 * standalone payloads travel, hash-verified; originals travel as
 * manifest entries only; ranges share their parent's key;
 * tombstoned and not-stored records carry no payload; a pending
 * intake record refuses the build. Entries are stored, never
 * deflated: the payloads are already compressed.
 *
 * Usage:
 *   node build-packs.mjs --db base.db --derivations DIR \
 *     --population eaf --exporter NAME --out-dir DIR \
 *     [--assets-root DIR] [--parent-pack ID] [--as-of DATE]
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import initSqlJs from "sql.js";
import { zipSync } from "fflate";

const HERE = dirname(fileURLToPath(import.meta.url));
const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");

function arg(name, fallback = null) {
  const i = process.argv.indexOf("--" + name);
  return i >= 0 ? process.argv[i + 1] : fallback;
}

const dbPath = arg("db");
const derivationsDir = arg("derivations-dir");
const population = arg("population", "unknown");
const exporter = arg("exporter", "bundle-build");
const outDir = arg("out-dir");
const assetsRoot = arg("assets-root");
const parentPack = arg("parent-pack");
const asOf = arg("as-of", "2026-12-18");
if (!dbPath || !derivationsDir || !outDir) {
  console.error("required: --db, --derivations-dir, --out-dir");
  process.exit(2);
}
mkdirSync(outDir, { recursive: true });

const SQL = await initSqlJs({
  locateFile: (f) => join(HERE, "..", "node_modules", "sql.js", "dist", f),
});

// ---------- records pack ----------
const db = new SQL.Database(new Uint8Array(readFileSync(dbPath)));
db.run(`CREATE TABLE IF NOT EXISTS served_derivations (
          name TEXT PRIMARY KEY, as_of TEXT, payload TEXT)`);
db.run(`CREATE TABLE IF NOT EXISTS pack_lineage (
          seq INTEGER PRIMARY KEY AUTOINCREMENT,
          parent_pack_id TEXT, exporter TEXT, exported_at TEXT,
          note TEXT)`);
db.run("DELETE FROM served_derivations");
const derivations = {};
for (const file of readdirSync(derivationsDir)) {
  if (!file.endsWith(".json")) continue;
  const name = file.slice(0, -5);
  const payload = readFileSync(join(derivationsDir, file), "utf-8");
  derivations[name] = JSON.parse(payload);
  db.run("INSERT INTO served_derivations (name, as_of, payload) VALUES (?, ?, ?)",
    [name, asOf, payload]);
}
const exportedAt = new Date().toISOString();
db.run("INSERT INTO pack_lineage (parent_pack_id, exporter, exported_at, note) VALUES (?, ?, ?, ?)",
  [parentPack, exporter, exportedAt, "records pack built by the JS bundle builder"]);
// Register counts come from the importer's own count record
// (derivations/counts.json), not from table row counts: the
// locations table also carries the derived subdivision nodes.
const counts = derivations.counts ?? {};
const dbBytes = db.export();
const packId = sha256(dbBytes);
const lineage = [packId, ...(parentPack ? [parentPack] : [])];
const recordsManifest = {
  pack_kind: "records",
  pack_id: packId,
  parent_pack_id: parentPack,
  lineage,
  exporter,
  exported_at: exportedAt,
  population,
  db_file: "tracker.db",
  db_sha256: packId,
  db_bytes: dbBytes.length,
  counts,
  served_as_of: asOf,
  served_derivations: Object.keys(derivations).sort(),
};
const recordsZip = zipSync({
  "tracker.db": [dbBytes, { level: 9 }],
  "records-manifest.json": new TextEncoder().encode(JSON.stringify(recordsManifest, null, 1)),
}, { level: 9 });
writeFileSync(join(outDir, `records-pack-${population}.zip`), recordsZip);
console.log(`records pack: ${recordsZip.length} bytes, db ${dbBytes.length} bytes, id ${packId.slice(0, 16)}…`);

// ---------- asset pack ----------
const assetRows = db.exec(
  `SELECT id, kind, scheme, storage_key, sha256, byte_size, rendition_of,
          rendition_state, status, intake_status
     FROM assets ORDER BY id`);
const entries = {};
const carried = [];
const notCarried = [];
if (assetRows.length) {
  for (const row of assetRows[0].values) {
    const [id, kind, scheme, storageKey, hash, byteSize, renditionOf,
      renditionState, status, intakeStatus] = row;
    if (intakeStatus === "pending") {
      console.error(`asset ${id}: a pending intake record does not ship`);
      process.exit(1);
    }
    if (scheme === "not_stored") continue;
    if (scheme !== "local") {
      console.error(`asset ${id}: scheme ${scheme} has no payload area on this side`);
      process.exit(1);
    }
    if ((status || "stored") === "payload_removed") continue;
    if (renditionState) {
      if (!hash) {
        console.error(`asset ${id}: an original not carried carries its sha256`);
        process.exit(1);
      }
      notCarried.push({ id, sha256: hash, storage_key: storageKey, byte_size: byteSize });
      continue;
    }
    if (entries[`assets/${storageKey}`]) continue; // range sharing its parent's key
    if (!assetsRoot) {
      console.error(`asset ${id}: payload expected but no --assets-root given`);
      process.exit(1);
    }
    const payloadPath = join(assetsRoot, storageKey);
    if (!existsSync(payloadPath)) {
      console.error(`asset ${id}: payload missing from the asset store (${storageKey})`);
      process.exit(1);
    }
    const data = new Uint8Array(readFileSync(payloadPath));
    if (sha256(data) !== hash) {
      console.error(`asset ${id}: store payload hash does not match its pointer record`);
      process.exit(1);
    }
    entries[`assets/${storageKey}`] = [data, { level: 0 }];
    carried.push({ id, storage_key: storageKey, sha256: hash, byte_size: byteSize, kind, rendition_of: renditionOf });
  }
}
const assetManifest = {
  pack_kind: "assets",
  population,
  exporter,
  exported_at: exportedAt,
  carried,
  not_carried_in_package: notCarried,
};
assetManifest.pack_id = sha256(new TextEncoder().encode(JSON.stringify(carried)));
entries["assets-manifest.json"] = new TextEncoder().encode(JSON.stringify(assetManifest, null, 1));
const assetZip = zipSync(entries, { level: 0 });
writeFileSync(join(outDir, `asset-pack-${population}.zip`), assetZip);
console.log(`asset pack: ${assetZip.length} bytes, ${carried.length} payloads carried, ${notCarried.length} originals not carried`);
db.close();
