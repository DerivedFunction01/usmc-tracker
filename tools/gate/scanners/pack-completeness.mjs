#!/usr/bin/env node
/**
 * Auto-discovered, pack-agnostic pack completeness gate.
 * Iterates all starter packs discovered from packs/<id>/pack-manifest.json
 * (zero hardcoded pack names).
 *
 * Works both post-`npm ci` (using fflate/sql.js if present) and on a clean
 * extracted tarball without node_modules (using Node built-in zlib zip reader
 * and stdlib Python sqlite3 fallback when sql.js is absent).
 *
 * Fails closed (exit 1) if any variant pack:
 * - has a missing or stub asset-pack-<id>.zip (<10 KB or 0 carried payloads)
 * - has 0 media_mappings entries (in both tracker.db and data/media-mappings.json)
 * - collapses all spatial records into <=1 trivial location stub without explicit
 *   spatial_single_location_exempt: true in pack-manifest.json.
 *
 * Library packs (no records-pack-*.zip, no asset-pack-*.zip, no inventory_seed.json)
 * are reported and skipped cleanly.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { inflateRawSync } from "node:zlib";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_DEFAULT = resolve(HERE, "..", "..", "..");

function parseArgs(argv) {
  let target = REPO_DEFAULT;
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === "--target" && argv[i + 1]) {
      target = resolve(argv[i + 1]);
      i += 1;
    }
  }
  return { target };
}

/**
 * Pure-Node built-in ZIP reader (supports Stored=0 and Deflate=8).
 * Returns a Map<string, Buffer> for requested entry names (or all if omitted).
 */
function readZipEntries(zipBuf, wantedNames = null) {
  const entries = new Map();
  let eocdOffset = -1;
  const minOffset = Math.max(0, zipBuf.length - 65557);
  for (let i = zipBuf.length - 22; i >= minOffset; i -= 1) {
    if (zipBuf.readUInt32LE(i) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }
  if (eocdOffset < 0) {
    throw new Error("End of central directory signature not found");
  }
  const cdEntries = zipBuf.readUInt16LE(eocdOffset + 10);
  let cdOffset = zipBuf.readUInt32LE(eocdOffset + 16);

  for (let i = 0; i < cdEntries; i += 1) {
    if (zipBuf.readUInt32LE(cdOffset) !== 0x02014b50) {
      throw new Error("Invalid central directory header signature");
    }
    const method = zipBuf.readUInt16LE(cdOffset + 10);
    const compSize = zipBuf.readUInt32LE(cdOffset + 20);
    const nameLen = zipBuf.readUInt16LE(cdOffset + 28);
    const extraLen = zipBuf.readUInt16LE(cdOffset + 30);
    const commentLen = zipBuf.readUInt16LE(cdOffset + 32);
    const localHeaderOffset = zipBuf.readUInt32LE(cdOffset + 42);
    const name = zipBuf.subarray(cdOffset + 46, cdOffset + 46 + nameLen).toString("utf8");
    cdOffset += 46 + nameLen + extraLen + commentLen;

    if (wantedNames && !wantedNames.has(name)) continue;

    if (zipBuf.readUInt32LE(localHeaderOffset) !== 0x04034b50) {
      throw new Error(`Invalid local file header for ${name}`);
    }
    const lNameLen = zipBuf.readUInt16LE(localHeaderOffset + 26);
    const lExtraLen = zipBuf.readUInt16LE(localHeaderOffset + 28);
    const dataStart = localHeaderOffset + 30 + lNameLen + lExtraLen;
    const rawSlice = zipBuf.subarray(dataStart, dataStart + compSize);
    if (method === 0) {
      entries.set(name, Buffer.from(rawSlice));
    } else if (method === 8) {
      entries.set(name, inflateRawSync(rawSlice));
    } else {
      throw new Error(`Unsupported zip compression method ${method} for ${name}`);
    }
  }
  return entries;
}

async function loadSqlJsIfAvailable(target) {
  const candidates = [
    join(target, "node_modules", "sql.js", "dist", "sql-wasm.js"),
    join(REPO_DEFAULT, "node_modules", "sql.js", "dist", "sql-wasm.js"),
  ];
  for (const c of candidates) {
    if (existsSync(c)) {
      const mod = await import("sql.js");
      const initSqlJs = mod.default || mod;
      const distDir = dirname(c);
      return await initSqlJs({
        locateFile: (f) => join(distDir, f),
      });
    }
  }
  return null;
}

function countTablesWithPythonSqlite(dbBytes) {
  const td = mkdtempSync(join(tmpdir(), "pack-check-"));
  const dbPath = join(td, "tracker.db");
  const pyPath = join(td, "count_tables.py");
  try {
    writeFileSync(dbPath, dbBytes);
    writeFileSync(
      pyPath,
      [
        "import json, sqlite3, sys",
        "con = sqlite3.connect(sys.argv[1])",
        "cur = con.cursor()",
        "out = {}",
        "for t in ('assets', 'media_mappings', 'locations'):",
        "    cur.execute('SELECT COUNT(*) FROM ' + t)",
        "    out[t] = int(cur.fetchone()[0])",
        "con.close()",
        "print(json.dumps(out))",
      ].join("\n"),
      "utf8"
    );
    const stdout = execFileSync("python3", [pyPath, dbPath], { encoding: "utf8" });
    return JSON.parse(stdout.trim());
  } finally {
    rmSync(td, { recursive: true, force: true });
  }
}

const { target } = parseArgs(process.argv.slice(2));
const packsRoot = join(target, "packs");
if (!existsSync(packsRoot)) {
  console.error(`FAIL: packs directory missing at ${packsRoot}`);
  process.exit(1);
}

const packDirs = readdirSync(packsRoot)
  .filter((name) => {
    const p = join(packsRoot, name);
    return statSync(p).isDirectory() && existsSync(join(p, "pack-manifest.json"));
  })
  .sort();

if (packDirs.length === 0) {
  console.error("FAIL: 0 packs discovered from packs/*/pack-manifest.json");
  process.exit(1);
}

const SQL = await loadSqlJsIfAvailable(target);
const sqliteEngine = SQL ? "sql.js" : "python-sqlite3";

const errors = [];
const summary = [];

for (const dirName of packDirs) {
  const pdir = join(packsRoot, dirName);
  const manifest = JSON.parse(readFileSync(join(pdir, "pack-manifest.json"), "utf8"));
  const packId = String(manifest.pack_id || dirName);
  const recordsZip = join(pdir, `records-pack-${packId}.zip`);
  const assetZip = join(pdir, `asset-pack-${packId}.zip`);
  const seedFile = join(pdir, "inventory_seed.json");
  const isVariantPack = existsSync(recordsZip) || existsSync(assetZip) || existsSync(seedFile);

  if (!isVariantPack) {
    summary.push({ pack_id: packId, kind: "library", status: "SKIP_LIBRARY" });
    continue;
  }

  let assetBytes = 0;
  let carriedCount = 0;
  if (!existsSync(assetZip)) {
    errors.push(`${packId}: missing ${`asset-pack-${packId}.zip`}`);
  } else {
    const rawZip = readFileSync(assetZip);
    assetBytes = rawZip.length;
    if (assetBytes < 10240) {
      errors.push(`${packId}: asset-pack-${packId}.zip is a stub (${assetBytes} B < 10240 B)`);
    }
    try {
      const files = readZipEntries(rawZip, new Set(["assets-manifest.json"]));
      const am = files.get("assets-manifest.json");
      if (!am) {
        errors.push(`${packId}: asset-pack-${packId}.zip missing assets-manifest.json`);
      } else {
        const amJson = JSON.parse(am.toString("utf8"));
        carriedCount = Array.isArray(amJson.carried) ? amJson.carried.length : 0;
        if (carriedCount === 0) {
          errors.push(`${packId}: asset-pack-${packId}.zip carries 0 real payloads (carried: [])`);
        }
      }
    } catch (err) {
      errors.push(`${packId}: failed to inspect asset-pack-${packId}.zip: ${err.message}`);
    }
  }

  let dbAssets = 0;
  let dbMediaMappings = 0;
  let dbLocations = 0;
  if (!existsSync(recordsZip)) {
    errors.push(`${packId}: missing records-pack-${packId}.zip`);
  } else {
    try {
      const rawRecZip = readFileSync(recordsZip);
      const files = readZipEntries(rawRecZip, new Set(["tracker.db"]));
      const dbBytes = files.get("tracker.db");
      if (!dbBytes) {
        errors.push(`${packId}: records-pack-${packId}.zip missing tracker.db`);
      } else if (SQL) {
        const db = new SQL.Database(new Uint8Array(dbBytes));
        const cnt = (tbl) => {
          const r = db.exec(`SELECT COUNT(*) FROM ${tbl}`);
          return r.length ? Number(r[0].values[0][0]) : 0;
        };
        dbAssets = cnt("assets");
        dbMediaMappings = cnt("media_mappings");
        dbLocations = cnt("locations");
        db.close();
      } else {
        const counts = countTablesWithPythonSqlite(dbBytes);
        dbAssets = counts.assets;
        dbMediaMappings = counts.media_mappings;
        dbLocations = counts.locations;
      }
    } catch (err) {
      errors.push(`${packId}: failed to inspect records-pack-${packId}.zip: ${err.message}`);
    }
  }

  let overlayMappings = 0;
  const mmPath = join(pdir, "data", "media-mappings.json");
  if (existsSync(mmPath)) {
    const mm = JSON.parse(readFileSync(mmPath, "utf8"));
    overlayMappings = Array.isArray(mm.media_mappings) ? mm.media_mappings.length : 0;
  }

  const totalMediaMappings = dbMediaMappings + overlayMappings;
  if (totalMediaMappings === 0) {
    errors.push(`${packId}: 0 media_mappings entries (db=${dbMediaMappings}, overlay=${overlayMappings})`);
  }

  const exemptSingleLoc = manifest.spatial_single_location_exempt === true;
  if (dbLocations <= 1 && !exemptSingleLoc) {
    errors.push(`${packId}: only ${dbLocations} location(s) in tracker.db without spatial_single_location_exempt`);
  }

  summary.push({
    pack_id: packId,
    kind: "variant",
    asset_zip_bytes: assetBytes,
    carried_payloads: carriedCount,
    db_assets: dbAssets,
    db_media_mappings: dbMediaMappings,
    overlay_media_mappings: overlayMappings,
    db_locations: dbLocations,
    status: "CHECKED",
  });
}

console.log(JSON.stringify({ gate: "pack-completeness", engine: sqliteEngine, packs: summary, errors }, null, 2));
if (errors.length > 0) {
  console.error(`FAIL pack-completeness: ${errors.length} error(s)`);
  process.exit(1);
}
console.log(`PASS pack-completeness: ${summary.length} packs discovered, 0 errors`);
