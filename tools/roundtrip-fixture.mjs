/**
 * Synthetic round-trip fixture builder for tools/roundtrip.mjs.
 *
 * Used ONLY when canonical packs/<population>/{records,asset}-pack-<population>.zip
 * are absent (e.g., repository tarball without the owner's private tracker.db and
 * asset store). Writes strictly to the caller-supplied temp directory (never into
 * canonical packs/). All rows are clearly synthetic placeholder records.
 */
import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import initSqlJs from "sql.js";
import { zipSync } from "fflate";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");

// 1x1 transparent PNG payload used strictly as a synthetic plate image fixture.
const TINY_PNG = Uint8Array.from(
  Buffer.from(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGOQC1gAAAGeAQ/Ad+oSAAAAAElFTkSuQmCC",
    "base64",
  ),
);

export async function buildSyntheticRoundtripPacks(population, outDir) {
  const SQL = await initSqlJs({
    locateFile: (f) => join(ROOT, "node_modules", "sql.js", "dist", f),
  });
  const db = new SQL.Database();

  db.run(`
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
  `);

  db.run("INSERT INTO locations VALUES ('LOC-SYN-BAY', NULL, 'Synthetic Test Bay')");
  db.run("INSERT INTO locations VALUES ('LOC-SYN-OVERFLOW', NULL, 'Synthetic Overflow')");
  db.run("INSERT INTO plates VALUES ('PLT-SYN-01', 'Synthetic Fixture Plate', '1')");

  db.run(
    "INSERT INTO items VALUES ('ITM-SYN-001', 'LOC-SYN-BAY', 'PLT-SYN-01', '1', 2, 'Synthetic Bolt', 'BOLT, SYN', 'SYN-1001', NULL, 'SYN-KIT-A', 'A', 'synthetic fixture')",
  );
  db.run(
    "INSERT INTO items VALUES ('ITM-SYN-002', 'LOC-SYN-BAY', 'PLT-SYN-01', '2', 4, 'Synthetic Bracket', 'BRACKET, SYN', 'SYN-1002', NULL, 'SYN-KIT-A', 'A', 'synthetic fixture')",
  );
  db.run(
    "INSERT INTO items VALUES ('ITM-SYN-003', 'LOC-SYN-OVERFLOW', NULL, NULL, 1, 'Synthetic Pin', 'PIN, SYN', 'SYN-1003', NULL, NULL, 'A', 'synthetic fixture')",
  );

  const imgHash = sha256(TINY_PNG);
  const imgKey = `${imgHash.slice(0, 2)}/${imgHash}.png`;
  const imgId = `AST-${imgHash.slice(0, 12).toUpperCase()}`;

  db.run(
    `INSERT INTO assets (
      id, kind, scheme, storage_key, sha256, byte_size, media_type,
      source_artifact, basis_class, grade, rendition_state, status,
      intake_status, original_filename, caption
    ) VALUES (?, 'plate', 'local', ?, ?, ?, 'image/png', 'synthetic-plate.png',
      'synthetic', 'asset-visual', NULL, 'stored', 'registered',
      'synthetic-plate.png', 'Synthetic round-trip fixture plate')`,
    [imgId, imgKey, imgHash, TINY_PNG.length],
  );
  db.run(
    `INSERT INTO media_mappings VALUES (?, 'plate', 'PLT-SYN-01', 'depicts', 'subject', 'PLT-SYN-01')`,
    [imgId],
  );

  const asOf = "2026-12-21";
  const exportedAt = new Date().toISOString();
  const shortfallsPayload = JSON.stringify({
    computed_total: 0,
    as_of: asOf,
    synthetic_fixture: true,
    rows: [],
  });
  db.run("INSERT INTO served_derivations VALUES ('shortfalls', ?, ?)", [asOf, shortfallsPayload]);
  db.run("INSERT INTO served_derivations VALUES ('counts', ?, ?)", [
    asOf,
    JSON.stringify({ items: 3, locations: 2, plates: 1, assets: 1 }),
  ]);
  db.run(
    "INSERT INTO pack_lineage (parent_pack_id, exporter, exported_at, note) VALUES (NULL, 'roundtrip-fixture', ?, 'synthetic round-trip fixture')",
    [exportedAt],
  );

  const dbBytes = db.export();
  const packId = sha256(dbBytes);
  const recordsManifest = {
    pack_kind: "records",
    pack_id: packId,
    parent_pack_id: null,
    lineage: [packId],
    exporter: "roundtrip-fixture",
    exported_at: exportedAt,
    population,
    db_file: "tracker.db",
    db_sha256: packId,
    db_bytes: dbBytes.length,
    counts: { items: 3, locations: 2, plates: 1, assets: 1 },
    served_as_of: asOf,
    served_derivations: ["counts", "shortfalls"],
  };

  const recordsZip = zipSync(
    {
      "tracker.db": [dbBytes, { level: 9 }],
      "records-manifest.json": new TextEncoder().encode(JSON.stringify(recordsManifest, null, 1)),
    },
    { level: 9 },
  );

  const assetManifest = {
    pack_kind: "assets",
    pack_id: sha256(TINY_PNG),
    population,
    exporter: "roundtrip-fixture",
    exported_at: exportedAt,
    carried: [
      {
        id: imgId,
        storage_key: imgKey,
        sha256: imgHash,
        byte_size: TINY_PNG.length,
        kind: "plate",
        rendition_of: null,
      },
    ],
    not_carried: [],
  };

  const assetsZip = zipSync(
    {
      "assets-manifest.json": new TextEncoder().encode(JSON.stringify(assetManifest, null, 1)),
      [`assets/${imgKey}`]: [TINY_PNG, { level: 0 }],
    },
    { level: 0 },
  );

  const recordsPath = join(outDir, "records.zip");
  const assetsPath = join(outDir, "assets.zip");
  writeFileSync(recordsPath, recordsZip);
  writeFileSync(assetsPath, assetsZip);
  db.close();

  return {
    recordsPath,
    assetsPath,
    assetPackBytes: assetsZip.length,
    source: "synthetic-fixture",
  };
}
