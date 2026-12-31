#!/usr/bin/env node
// Pack completeness scanner.
// Pack kind is read from the pack manifest's declarations (pack-asset
// contract section 6.6): a pack carrying no register and no seed role is a
// library pack, and a generated file's presence never changes a pack's kind.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { inflateRawSync } from "node:zlib";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_DEFAULT = resolve(HERE, "..", "..", "..", "..");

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

/**
 * Classify a pack from its manifest's declarations (contract section 6.6).
 * Register standing: `register_ver` declared, or the register's own lock
 * standing at the pack root (contract section 1: the lock is present only
 * where the pack carries a register). Seed role: a `files[]` entry binding
 * a seed file, the seed's declared home (contract section 1). A pack with
 * neither is a library pack; distribution zips and other generated files
 * are never read here, so their presence cannot change the kind.
 */
export function classifyPack(manifest, packDir) {
  const registerDeclared =
    (typeof manifest.register_ver === "string" && manifest.register_ver.length > 0) ||
    existsSync(join(packDir, "register.lock.json"));
  const files = Array.isArray(manifest.files) ? manifest.files : [];
  const seedDeclared = files.some(
    (entry) =>
      entry &&
      typeof entry.path === "string" &&
      /(^|\/)[^/]*seed[^/]*\.json$/.test(entry.path)
  );
  return {
    register_declared: registerDeclared,
    seed_declared: seedDeclared,
    kind: registerDeclared || seedDeclared ? "variant" : "library",
  };
}

export async function scanPackCompleteness(target) {
  const packsRoot = join(target, "packs");
  if (!existsSync(packsRoot)) {
    return { fatal: `packs directory missing at ${packsRoot}` };
  }

  const packDirs = readdirSync(packsRoot)
    .filter((name) => {
      const p = join(packsRoot, name);
      return statSync(p).isDirectory() && existsSync(join(p, "pack-manifest.json"));
    })
    .sort();

  if (packDirs.length === 0) {
    return { fatal: "0 packs discovered from packs/*/pack-manifest.json" };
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
    const isVariantPack = classifyPack(manifest, pdir).kind === "variant";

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
    // A pack whose media face is honestly empty declares the absence in
    // its manifest (media_mappings_absent), the same declared-fact form
    // as spatial_single_location_exempt below. The declaration is
    // verified against the measured total: declared over a non-empty
    // face is a contradiction and convicts.
    const mediaAbsent = manifest.media_mappings_absent === true;
    if (totalMediaMappings === 0 && !mediaAbsent) {
      errors.push(`${packId}: 0 media_mappings entries (db=${dbMediaMappings}, overlay=${overlayMappings})`);
    }
    if (mediaAbsent && totalMediaMappings !== 0) {
      errors.push(`${packId}: media_mappings_absent declared but ${totalMediaMappings} media_mappings entries stand (db=${dbMediaMappings}, overlay=${overlayMappings})`);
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
      media_mappings_absent: mediaAbsent,
      db_locations: dbLocations,
      status: "CHECKED",
    });
  }

  return { gate: "pack-completeness", engine: sqliteEngine, packs: summary, errors };
}

function writeFixturePack(root, dirName, manifest, extraFiles = []) {
  const pdir = join(root, "packs", dirName);
  mkdirSync(pdir, { recursive: true });
  writeFileSync(join(pdir, "pack-manifest.json"), JSON.stringify(manifest, null, 2), "utf8");
  for (const name of extraFiles) {
    writeFileSync(join(pdir, name), "fixture\n", "utf8");
  }
  return pdir;
}

export async function runSelfCheck() {
  const td = mkdtempSync(join(tmpdir(), "pack-completeness-check-"));
  try {
    // Library case, both directions of the ruling: a library pack reads as
    // a library with no distribution zip standing, and still reads as a
    // library when a generated asset zip stands beside it.
    const libRoot = join(td, "library");
    writeFixturePack(libRoot, "libpack", { pack_id: "libpack", files: [] }, ["asset-pack-libpack.zip"]);
    const lib = await scanPackCompleteness(libRoot);
    const libraryOk =
      !lib.fatal &&
      lib.errors.length === 0 &&
      lib.packs.length === 1 &&
      lib.packs[0].kind === "library" &&
      lib.packs[0].status === "SKIP_LIBRARY";

    // Working-pack convictions: each declaration form classifies the pack
    // as a working pack, so a missing records form convicts instead of the
    // pack being skipped. Forms: register_ver declared; the register lock
    // standing with register_ver undeclared; a seed role bound in files[].
    const cases = [
      ["regver", { pack_id: "regver", register_ver: "reg-1", files: [] }, []],
      ["reglock", { pack_id: "reglock", files: [] }, ["register.lock.json"]],
      ["seedrole", { pack_id: "seedrole", files: [{ path: "inventory_seed.json", bytes: 1, sha256: "0".repeat(64) }] }, []],
    ];
    const caseResults = {};
    let workingOk = true;
    for (const [name, manifest, extra] of cases) {
      const root = join(td, name);
      writeFixturePack(root, name, manifest, extra);
      const res = await scanPackCompleteness(root);
      const convicted =
        !res.fatal &&
        res.packs.length === 1 &&
        res.packs[0].kind === "variant" &&
        res.errors.some((e) => e.includes(`missing records-pack-${name}.zip`));
      caseResults[name] = convicted ? "variant+convicted" : "MISREAD";
      if (!convicted) workingOk = false;
    }

    const ok = libraryOk && workingOk;
    return {
      verdict: ok ? "PASS" : "FAIL",
      library_with_asset_zip: libraryOk ? "library" : "MISREAD",
      working_pack_cases: caseResults,
    };
  } finally {
    rmSync(td, { recursive: true, force: true });
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  if (args.includes("--self-check") || args.includes("--self-test")) {
    const res = await runSelfCheck();
    console.log(JSON.stringify(res, null, 2));
    process.exit(res.verdict === "PASS" ? 0 : 1);
  }
  const { target } = parseArgs(args);
  const result = await scanPackCompleteness(target);
  if (result.fatal) {
    console.error(`FAIL: ${result.fatal}`);
    process.exit(1);
  }
  console.log(JSON.stringify(result, null, 2));
  if (result.errors.length > 0) {
    console.error(`FAIL pack-completeness: ${result.errors.length} error(s)`);
    process.exit(1);
  }
  console.log(`PASS pack-completeness: ${result.packs.length} packs discovered, 0 errors`);
}
