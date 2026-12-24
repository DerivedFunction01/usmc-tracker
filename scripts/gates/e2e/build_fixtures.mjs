#!/usr/bin/env node
/* Build domain-authentic SQLite records packs dynamically from packs/<id>/ seeds.
 *
 * Discovers every pack directory under <repo>/packs/ that provides either
 * fixture_seed.json or inventory_seed.json and emits <pack_id>-records.zip.
 * Schema matches tools/roundtrip-fixture.mjs. JS port of build_fixtures.py;
 * output is content-equal to the Python form per artifact (the DB dump and
 * the manifest fields; see the port proof record). The Python-format
 * helpers below reproduce CPython json.dumps separators/escaping and
 * round-half-even so the payload bytes match the Python form's.
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import initSqlJs from "sql.js";
import { zipSync } from "fflate";

const TINY_PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGP4z8AAAAMBAQAY3Y2wAAAAAElFTkSuQmCC",
  "base64",
);

const sha256Hex = (data) => createHash("sha256").update(data).digest("hex");

// ---- Python-format helpers (json.dumps forms, round-half-even) ----
function scaledRoundedInt(x, digits) {
  const view = new DataView(new ArrayBuffer(8));
  view.setFloat64(0, x);
  const hi = view.getUint32(0);
  const lo = view.getUint32(4);
  const negative = (hi >>> 31) !== 0;
  const expBits = (hi >>> 20) & 0x7ff;
  let mantissa = (BigInt(hi & 0xfffff) << 32n) | BigInt(lo);
  let exp;
  if (expBits === 0) exp = -1074;
  else {
    mantissa |= 1n << 52n;
    exp = expBits - 1075;
  }
  const num = mantissa * 10n ** BigInt(digits);
  let q;
  if (exp >= 0) {
    q = num << BigInt(exp);
  } else {
    const den = 1n << BigInt(-exp);
    q = num / den;
    const r = num % den;
    const twice = r * 2n;
    if (twice > den || (twice === den && (q & 1n) === 1n)) q += 1n;
  }
  return { negative, q };
}

function pyRound(x, digits) {
  const { negative, q } = scaledRoundedInt(x, digits);
  const v = Number(q) / 10 ** digits;
  return negative ? -v : v;
}

function pyFloatStr(x) {
  if (Number.isInteger(x) && Math.abs(x) < 1e16) return `${x}.0`;
  return String(x);
}

function pyEscapeString(s) {
  let out = '"';
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    if (c === 0x22) out += '\\"';
    else if (c === 0x5c) out += "\\\\";
    else if (c === 0x0a) out += "\\n";
    else if (c === 0x0d) out += "\\r";
    else if (c === 0x09) out += "\\t";
    else if (c === 0x08) out += "\\b";
    else if (c === 0x0c) out += "\\f";
    else if (c >= 0x20 && c <= 0x7e) out += s[i];
    else out += `\\u${c.toString(16).padStart(4, "0")}`;
  }
  return `${out}"`;
}

function writePyValue(v, level, indent) {
  if (v === null || v === undefined) return "null";
  if (typeof v === "boolean") return v ? "true" : "false";
  if (typeof v === "number") return String(v);
  if (typeof v === "string") return pyEscapeString(v);
  if (Array.isArray(v)) {
    if (v.length === 0) return "[]";
    const parts = v.map((e) => writePyValue(e, level + 1, indent));
    if (indent === null) return `[${parts.join(", ")}]`;
    const pad = " ".repeat(indent * (level + 1));
    const closePad = " ".repeat(indent * level);
    return `[\n${parts.map((p) => pad + p).join(",\n")}\n${closePad}]`;
  }
  const keys = Object.keys(v);
  if (keys.length === 0) return "{}";
  if (indent === null) {
    return `{${keys.map((k) => `${pyEscapeString(k)}: ${writePyValue(v[k], level + 1, indent)}`).join(", ")}}`;
  }
  const pad = " ".repeat(indent * (level + 1));
  const closePad = " ".repeat(indent * level);
  const parts = keys.map((k) => `${pad}${pyEscapeString(k)}: ${writePyValue(v[k], level + 1, indent)}`);
  return `{\n${parts.join(",\n")}\n${closePad}}`;
}

const pyDumps = (data) => writePyValue(data, 0, null);
const pyDumpsIndent2 = (data) => writePyValue(data, 0, 2);

// Python dict.get(key, default): the default applies only when absent.
const get = (obj, key, dflt) => (obj !== null && typeof obj === "object" && Object.hasOwn(obj, key) ? obj[key] : dflt);
// Python int(): truncates numbers, parses integer strings.
const pyInt = (v) => (typeof v === "number" ? Math.trunc(v) : parseInt(String(v).trim(), 10));

const SCHEMA = `
        CREATE TABLE locations (id TEXT PRIMARY KEY, parent_id TEXT, name TEXT);
        CREATE TABLE plates (id TEXT PRIMARY KEY, title TEXT, figure_no TEXT);
        CREATE TABLE items (
          id TEXT PRIMARY KEY,
          location_id TEXT,
          plate_id TEXT,
          callout_no TEXT,
          qty_on_hand_num REAL,
          canonical_name TEXT,
          name_as_written TEXT,
          part_number TEXT,
          nsn TEXT,
          system_or_kit TEXT,
          condition_code TEXT,
          condition_note TEXT
        );
        CREATE TABLE kit_members (kit_id TEXT, item_id TEXT);
        CREATE TABLE kits (id TEXT PRIMARY KEY, name TEXT);
        CREATE TABLE requisitions (id TEXT PRIMARY KEY, state TEXT);
        CREATE TABLE plate_callouts (plate_id TEXT, callout_no TEXT, item_id TEXT);
        CREATE TABLE shortfalls (
          id TEXT PRIMARY KEY,
          item_id TEXT,
          shortfall_class TEXT,
          qty_short REAL,
          note TEXT
        );
        CREATE TABLE count_sessions (
          id TEXT PRIMARY KEY,
          scope_location_id TEXT,
          scope_kit_id TEXT,
          scope_ref TEXT,
          mode TEXT,
          state TEXT,
          opened_on TEXT,
          closed_on TEXT,
          counter TEXT,
          basis_class TEXT,
          verification_status TEXT
        );
        CREATE TABLE count_lines (
          session_id TEXT,
          item_id TEXT,
          position INTEGER,
          expected_qty REAL,
          counted_qty REAL,
          scan_state TEXT
        );
        CREATE TABLE count_adjustments (
          id TEXT PRIMARY KEY,
          session_id TEXT,
          item_id TEXT,
          recount_qty REAL,
          reason TEXT,
          author TEXT,
          adjusted_on TEXT
        );
        CREATE TABLE assets (
          id TEXT PRIMARY KEY,
          kind TEXT,
          scheme TEXT,
          storage_key TEXT,
          sha256 TEXT,
          byte_size INTEGER,
          media_type TEXT,
          source_artifact TEXT,
          basis_class TEXT,
          grade TEXT,
          rendition_state TEXT,
          rendition_of TEXT,
          rendition_role TEXT,
          status TEXT,
          intake_status TEXT,
          original_filename TEXT,
          caption TEXT
        );
        CREATE TABLE media_mappings (
          asset_id TEXT,
          entity_kind TEXT,
          entity_id TEXT,
          coverage_kind TEXT,
          region_kind TEXT,
          region_value TEXT
        );
        CREATE TABLE served_derivations (name TEXT PRIMARY KEY, as_of TEXT, payload TEXT);
        CREATE TABLE pack_lineage (
          seq INTEGER PRIMARY KEY AUTOINCREMENT,
          parent_pack_id TEXT,
          exporter TEXT,
          exported_at TEXT,
          note TEXT
        );
        `;

let SQL = null;

function insertMany(db, sql, rows) {
  for (const row of rows) db.run(sql, row);
}

function writePackZip(db, population, counts, outZip, exporter = "wave8-gate-fixture", servedAsOf = "2026-12-22") {
  const dbBytes = db.export();
  const packId = sha256Hex(dbBytes);
  const exportedAt = `${new Date().toISOString().slice(0, 19)}Z`;
  const manifest = {
    pack_kind: "records",
    pack_id: packId,
    parent_pack_id: null,
    lineage: [packId],
    exporter,
    exported_at: exportedAt,
    population,
    db_file: "tracker.db",
    db_sha256: packId,
    db_bytes: dbBytes.length,
    counts,
    served_as_of: servedAsOf,
    served_derivations: ["counts", "shortfalls"],
  };
  mkdirSync(join(outZip, ".."), { recursive: true });
  const zipped = zipSync({
    "tracker.db": dbBytes,
    "records-manifest.json": new TextEncoder().encode(pyDumpsIndent2(manifest)),
  });
  writeFileSync(outZip, zipped);
}

function buildFromFixtureSeed(packId, seedPath, outZip) {
  const seed = JSON.parse(readFileSync(seedPath, "utf8"));
  const items = seed.items ?? [];
  const locs = seed.locations ?? [];
  const plates = seed.plates ?? [];
  const shortfallRows = seed.shortfalls ?? [];
  const asOf = String(get(seed, "served_as_of", null) || "2026-12-22");
  const exporter = String(get(seed, "exporter", null) || "wave8-gate-fixture");

  const db = new SQL.Database();
  db.exec(SCHEMA);

  if (locs.length) insertMany(db, "INSERT INTO locations VALUES (?,?,?)", locs);
  if (plates.length) insertMany(db, "INSERT INTO plates VALUES (?,?,?)", plates);
  if (items.length) insertMany(db, "INSERT INTO items VALUES (?,?,?,?,?,?,?,?,?,?,?,?)", items);

  const calloutPlate = get(seed, "callout_plate_id", null);
  const calloutMax = pyInt(get(seed, "callout_max", 10));
  if (calloutPlate) {
    const callouts = items
      .filter((row) => row[2] === calloutPlate && row[3] !== null && row[3] !== undefined && pyInt(row[3]) <= calloutMax)
      .map((row) => [row[2], row[3], row[0]]);
    if (callouts.length) insertMany(db, "INSERT INTO plate_callouts VALUES (?,?,?)", callouts);
  }

  if (shortfallRows.length) insertMany(db, "INSERT INTO shortfalls VALUES (?,?,?,?,?)", shortfallRows);

  for (const cs of seed.count_sessions ?? []) {
    db.run("INSERT INTO count_sessions VALUES (?,?,?,?,?,?,?,?,?,?,?)", cs);
  }
  if (seed.count_lines) {
    insertMany(db, "INSERT INTO count_lines VALUES (?,?,?,?,?,?)", seed.count_lines);
  }

  let assetCount = 0;
  const sampleAsset = get(seed, "sample_asset", null);
  if (sampleAsset !== null && typeof sampleAsset === "object" && !Array.isArray(sampleAsset)) {
    const imgHash = sha256Hex(TINY_PNG);
    const imgKey = `${imgHash.slice(0, 2)}/${imgHash}.png`;
    const imgId = `AST-${imgHash.slice(0, 12).toUpperCase()}`;
    db.run(
      "INSERT INTO assets VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
      [
        imgId,
        get(sampleAsset, "kind", "plate"),
        get(sampleAsset, "scheme", "local"),
        imgKey,
        imgHash,
        TINY_PNG.length,
        get(sampleAsset, "media_type", "image/png"),
        get(sampleAsset, "source_artifact", `${packId}-plate-01.png`),
        get(sampleAsset, "basis_class", "reference"),
        get(sampleAsset, "grade", "asset-visual"),
        null,
        null,
        null,
        get(sampleAsset, "status", "stored"),
        get(sampleAsset, "intake_status", "registered"),
        get(sampleAsset, "original_filename", `${packId}-plate-01.png`),
        get(sampleAsset, "caption", `${packId} plate`),
      ],
    );
    db.run(
      "INSERT INTO media_mappings VALUES (?,?,?,?,?,?)",
      [
        imgId,
        get(sampleAsset, "entity_kind", "plate"),
        get(sampleAsset, "entity_id", ""),
        get(sampleAsset, "coverage_kind", "depicts"),
        get(sampleAsset, "region_kind", "subject"),
        get(sampleAsset, "region_value", ""),
      ],
    );
    assetCount = 1;
  }

  const counts = { items: items.length, locations: locs.length, plates: plates.length, assets: assetCount };
  let perClass = get(seed, "shortfall_per_class", null) || {};
  if (Object.keys(perClass).length === 0) {
    perClass = {};
    for (const r of shortfallRows) {
      perClass[String(r[2])] = (perClass[String(r[2])] ?? 0) + 1;
    }
  }
  db.run(
    "INSERT INTO served_derivations VALUES ('shortfalls',?,?)",
    [asOf, pyDumps({ computed_total: shortfallRows.length, per_class: perClass, rows: [] })],
  );
  db.run(
    "INSERT INTO served_derivations VALUES ('counts',?,?)",
    [asOf, pyDumps(counts)],
  );
  db.run(
    "INSERT INTO pack_lineage (parent_pack_id, exporter, exported_at, note) VALUES (NULL,?,?,?)",
    [exporter, `${asOf}T00:00:00Z`, String(get(seed, "lineage_note", null) || `${packId} baseline records pack`)],
  );
  writePackZip(db, packId, counts, outZip, exporter, asOf);
  db.close();
  return counts;
}

function buildFromInventorySeed(packId, seedPath, outZip) {
  const seed = JSON.parse(readFileSync(seedPath, "utf8"));
  // Python: seed.get("rows") or seed.get("items") or [] (empty lists are falsy).
  const rows = (seed.rows && seed.rows.length ? seed.rows : null) || (seed.items && seed.items.length ? seed.items : null) || [];

  const db = new SQL.Database();
  db.exec(SCHEMA);

  const zones = [...new Set(rows.map((r) => String(r.location_zone || "").trim()).filter((z) => z))].sort();
  if (zones.length === 0) {
    throw new Error(`${seedPath} has no location_zone values`);
  }
  const locs = zones.map((z) => [z, null, z]);
  const zoneToId = new Map(zones.map((z) => [z, z]));
  insertMany(db, "INSERT INTO locations VALUES (?,?,?)", locs);

  const items = [];
  const shortfalls = [];
  const sfClasses = {};
  for (const r of rows) {
    const iid = String(r.uid || "").trim();
    if (!iid) {
      throw new Error(`${packId} row missing uid: ${JSON.stringify(r)}`);
    }
    const z = String(r.location_zone || "").trim();
    const locId = z ? (zoneToId.get(z) ?? null) : null;
    const name = String(r.label || iid).trim();
    const pn = r.part_number ? String(r.part_number).trim() || null : null;
    const nsn = r.nsn ? String(r.nsn).trim() || null : null;
    const fam = r.parent_sys || r.archetype_uid || r.category || null;
    const rawQty = r.on_hand_qty;
    const qty = rawQty !== null && rawQty !== undefined ? Number(rawQty) : 0.0;
    const authRaw = r.auth_qty;
    const authQty = authRaw !== null && authRaw !== undefined ? Number(authRaw) : qty;
    const status = String(r.status || "").trim().toUpperCase();
    const cond = ["FMC", "IN_STOCK", "CALIBRATED"].includes(status) ? "A" : (["NMCM", "NMCS"].includes(status) ? "F" : "B");
    const noteParts = [status || null, r.ero_sr || null, r.catalog_ref_type || null].filter((p) => p);
    const notes = noteParts.length ? noteParts.join("; ") : null;
    items.push([iid, locId, null, null, qty, name, name, pn, nsn, fam, cond, notes]);
    if (qty < authQty) {
      const deficit = pyRound(authQty - qty, 2);
      const sfClass = (r.ero_sr || r.nmcs_eta || ["NMCS", "HOLD"].includes(status)) ? "awaiting_order" : "missing_status";
      sfClasses[sfClass] = (sfClasses[sfClass] ?? 0) + 1;
      const fmtQty = (v) => (Number.isInteger(v) ? String(Math.trunc(v)) : pyFloatStr(v));
      const sfNote = `${status || "SHORT"} on_hand=${fmtQty(qty)} auth=${fmtQty(authQty)}`;
      shortfalls.push([`SF-${iid}`, iid, sfClass, deficit, sfNote]);
    }
  }

  insertMany(db, "INSERT INTO items VALUES (?,?,?,?,?,?,?,?,?,?,?,?)", items);
  insertMany(db, "INSERT INTO shortfalls VALUES (?,?,?,?,?)", shortfalls);

  const counts = { items: items.length, locations: locs.length, plates: 0, assets: 0 };
  db.run(
    "INSERT INTO served_derivations VALUES ('shortfalls','2026-12-22',?)",
    [pyDumps({ computed_total: shortfalls.length, per_class: sfClasses, rows: [] })],
  );
  db.run(
    "INSERT INTO served_derivations VALUES ('counts','2026-12-22',?)",
    [pyDumps(counts)],
  );
  db.run(
    "INSERT INTO pack_lineage (parent_pack_id, exporter, exported_at, note) VALUES (NULL,'wave8-gate-fixture','2026-12-22T00:00:00Z',?)",
    [`${packId} ${items.length}-row seed`],
  );
  writePackZip(db, packId, counts, outZip);
  db.close();
  return counts;
}

async function main() {
  const args = process.argv.slice(2);
  const argValue = (flag) => {
    const i = args.indexOf(flag);
    if (i < 0 || i + 1 >= args.length) {
      console.error(`build_fixtures: missing required argument ${flag}`);
      process.exit(2);
    }
    return args[i + 1];
  };
  const repoRoot = argValue("--repo");
  const outDir = argValue("--out-dir");

  SQL = await initSqlJs({
    locateFile: (f) => join(repoRoot, "node_modules", "sql.js", "dist", f),
  });

  const packsRoot = join(repoRoot, "packs");
  mkdirSync(outDir, { recursive: true });

  const summary = {};
  if (existsSync(packsRoot)) {
    const packDirs = readdirSync(packsRoot, { withFileTypes: true })
      .filter((e) => e.isDirectory())
      .map((e) => e.name)
      .sort();
    for (const pid of packDirs) {
      const packDir = join(packsRoot, pid);
      const fsPath = join(packDir, "fixture_seed.json");
      const invPath = join(packDir, "inventory_seed.json");
      const outZip = join(outDir, `${pid}-records.zip`);
      if (existsSync(fsPath)) {
        summary[pid] = buildFromFixtureSeed(pid, fsPath, outZip);
      } else if (existsSync(invPath)) {
        summary[pid] = buildFromInventorySeed(pid, invPath, outZip);
      }
    }
  }

  if (Object.keys(summary).length === 0) {
    console.error("No pack fixture seeds found under packs/");
    process.exit(1);
  }
  console.log(pyDumpsIndent2(summary));
  return 0;
}

main().then(
  (code) => process.exit(code),
  (err) => {
    console.error(err instanceof Error ? err.message : String(err));
    process.exit(1);
  },
);
