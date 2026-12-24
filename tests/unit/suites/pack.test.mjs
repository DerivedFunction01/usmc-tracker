/* Unit suite: pack I/O and pack isolation.
 * Covers src/core/packio.ts and src/core/packIsolation.ts. The
 * isolation half runs against the runner's fictional registry
 * (pack-a standalone and seeded, pack-b extending pack-a, pack-c a
 * records-less library): no real pack id appears in this suite.
 * The pack-key parity leg also covers the server's pinned second
 * implementation of the rule (server/src/store.ts normalizePackKey):
 * the server cannot import the client module, so one fixture set
 * here holds both implementations to the client's governing form.
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { strFromU8, strToU8, zipSync } from "fflate";
import { loadCore, loadServer } from "../harness.mjs";

const { packio, packIsolation, assets } = await loadCore();
const iso = packIsolation;
const { store: serverStore } = loadServer();

const RECORDS_MANIFEST = {
  pack_kind: "records",
  pack_id: "pack-a",
  parent_pack_id: null,
  lineage: ["pack-a"],
  exporter: "unit-suite",
  exported_at: "2026-07-01T00:00:00Z",
  population: "fixture",
  db_file: "tracker.db",
  db_sha256: "d".repeat(64),
  db_bytes: 3,
  counts: { items: 2 },
  served_as_of: "2026-07-01",
  served_derivations: [],
};

test("packio: writeRecordsPack and readPack round-trip a records pack", () => {
  const dbBytes = new Uint8Array([10, 20, 30]);
  const bytes = packio.writeRecordsPack(dbBytes, RECORDS_MANIFEST);
  const files = packio.readPack(bytes);
  assert.deepEqual(files["tracker.db"], dbBytes);
  const manifest = packio.readManifest(files, "pack-manifest.json");
  assert.equal(manifest.pack_id, "pack-a");
  assert.equal(manifest.schema_name, "pack-manifest");
  assert.deepEqual(manifest.counts, { items: 2 });
});

test("packio: readPack refuses raw JSON and non-zip bytes", () => {
  assert.throws(() => packio.readPack(strToU8('{"pack":true}')), /raw JSON/);
  assert.throws(() => packio.readPack(new Uint8Array([1, 2, 3, 4])), /not a valid .zip/);
});

test("packio: readManifest falls back to the legacy name and convicts absence", () => {
  const files = { "legacy-manifest.json": strToU8('{"pack_id":"pack-z"}') };
  assert.equal(packio.readManifest(files, "pack-manifest.json", "legacy-manifest.json").pack_id, "pack-z");
  assert.throws(() => packio.readManifest(files, "absent.json"), /carries no absent\.json/);
  assert.throws(
    () => packio.readManifest({ "pack-manifest.json": strToU8("{broken") }, "pack-manifest.json"),
    /not valid JSON/
  );
});

test("packio: parsePackManifest projects the schema of record and folds the rest into extensions", () => {
  const parsed = packio.parsePackManifest({
    schema: "mos-pack-manifest-v1",
    schema_name: "pack-manifest",
    pack_id: "pack-z",
    mos_id: "MOS-Z",
    display_name: "Pack Z",
    assets_ver: "z-assets-1",
    dimensional_claim: false,
    mounts: ["pack-a"],
    counts: { assets: 3, parts: 2 },
    files: [{ path: "assets/z.obj", bytes: 4, sha256: "e".repeat(64) }],
    pack_specific_note: "folded",
    entry_count: 3,
    extensions: { declared_home: "kept", entry_count: 99 },
  });
  assert.equal(parsed.pack_id, "pack-z");
  assert.equal(parsed.assets_ver, "z-assets-1");
  assert.deepEqual(parsed.mounts, ["pack-a"]);
  assert.deepEqual(parsed.counts, { assets: 3, parts: 2 });
  assert.equal(parsed.files.length, 1);
  assert.equal("pack_specific_note" in parsed, false);
  assert.equal("entry_count" in parsed, false);
  assert.equal(parsed.extensions.pack_specific_note, "folded");
  assert.equal(parsed.extensions.declared_home, "kept");
  // A key declared under extensions wins over the folded top-level copy.
  assert.equal(parsed.extensions.entry_count, 99);
});

test("packio: parsePackManifest convicts a foreign schema and a missing pack_id", () => {
  assert.throws(() => packio.parsePackManifest({ schema: "other-v9", pack_id: "pack-z" }), /schema is not/);
  assert.throws(() => packio.parsePackManifest({ schema: "mos-pack-manifest-v1" }), /no pack_id/);
  assert.throws(() => packio.parsePackManifest("not-an-object"), /not a JSON object/);
});

test("packio: readPackManifest reads the pack name and falls back to the legacy name", () => {
  const body = JSON.stringify({ schema: "mos-pack-manifest-v1", pack_id: "pack-z", mos_id: "MOS-Z" });
  assert.equal(packio.readPackManifest({ "pack-manifest.json": strToU8(body) }).pack_id, "pack-z");
  assert.equal(packio.readPackManifest({ "manifest.json": strToU8(body) }).mos_id, "MOS-Z");
  assert.throws(() => packio.readPackManifest({}), /carries no pack-manifest\.json/);
});

test("packio: isPackManifestEntryName recognizes manifest entries at any depth", () => {
  assert.equal(packio.isPackManifestEntryName("pack-manifest.json"), true);
  assert.equal(packio.isPackManifestEntryName("folder/manifest.json"), true);
  assert.equal(packio.isPackManifestEntryName("folder/other.json"), false);
  assert.equal(packio.isPackManifestEntryName("pack-manifest.json.bak"), false);
});

test("packio: writeAssetPack places payloads under assets and carries the manifest", () => {
  const bytes = packio.writeAssetPack(
    [{ storage_key: "img/plate-1.bin", bytes: new Uint8Array([7, 8]) }],
    { pack_kind: "assets", carried: [], not_carried_in_package: [] }
  );
  const files = packio.readPack(bytes);
  assert.deepEqual(files["assets/img/plate-1.bin"], new Uint8Array([7, 8]));
  assert.equal(packio.readManifest(files, "pack-manifest.json").pack_kind, "assets");
});

test("packio: readPack reads a foreign zip in the same form", () => {
  const bytes = zipSync({ "notes.txt": strToU8("hello") });
  assert.equal(strFromU8(packio.readPack(bytes)["notes.txt"]), "hello");
});

test("isolation: normalizePackKey trims, lowers, and folds underscores", () => {
  assert.equal(iso.normalizePackKey(" Pack_B "), "pack-b");
  assert.equal(iso.normalizePackKey("PACK-A"), "pack-a");
  assert.equal(iso.normalizePackKey(null), "");
  assert.equal(iso.normalizePackKey(undefined), "");
});

/* One fixture set for the pack-key rule, read by both
 * implementations. The cases are the census set (MO-02): the
 * underscore fold, characters the server's former copy stripped
 * (punctuation, internal spaces, symbols), case folding beyond
 * ASCII, and the empty key, which stays empty in the rule itself;
 * the server's "default" pack is a call-site fallback, proven in
 * the server suite, and appears here only as a plain input. */
const PACK_KEY_FIXTURES = [
  ["pack-a", "pack-a"],
  [" Pack_B ", "pack-b"],
  ["PACK-A", "pack-a"],
  ["a_b_c", "a-b-c"],
  ["Pack.B", "pack.b"],
  ["pack b", "pack b"],
  ["p@ck#1", "p@ck#1"],
  ["PÄCK_X", "päck-x"],
  ["-_A_-", "--a--"],
  ["default", "default"],
  ["", ""],
  ["   ", ""],
  [null, ""],
  [undefined, ""],
];

test("pack-key parity: the client and server implementations read one fixture set identically", () => {
  for (const [raw, expected] of PACK_KEY_FIXTURES) {
    assert.equal(iso.normalizePackKey(raw), expected, `client normalizePackKey(${String(raw)})`);
    assert.equal(serverStore.normalizePackKey(raw), expected, `server normalizePackKey(${String(raw)})`);
  }
});

test("isolation: the registry reads through descriptors by id and by mos id", () => {
  assert.equal(iso.getRegisteredPacks().length, 3);
  assert.equal(iso.getPackDescriptor("pack-a").pack_id, "pack-a");
  assert.equal(iso.getPackDescriptor("MOS_B").pack_id, "pack-b");
  assert.equal(iso.getPackDescriptor("pack-ghost"), null);
  assert.equal(iso.getPackDescriptor(""), null);
});

test("isolation: the default starter follows the server rule over the fixture registry", () => {
  // pack-a is an extends target, so it is never the default; pack-b
  // is the standalone records pack standing first in the pool.
  assert.equal(iso.getDefaultStarterPackId(), "pack-b");
});

test("isolation: allowed packs are the active pack plus its declared closure", () => {
  assert.deepEqual(iso.getAllowedPackIds("pack-b"), ["pack-b", "pack-a"]);
  assert.deepEqual(iso.getAllowedPackIds("pack-a"), ["pack-a"]);
  assert.deepEqual(iso.getAllowedPackIds("pack-c"), ["pack-c"]);
  assert.deepEqual(iso.getAllowedPackIds(""), []);
  assert.deepEqual(iso.getAllowedPackIds("pack-local"), ["pack-local"]);
});

test("isolation: pack-qualified refs parse strictly", () => {
  assert.deepEqual(iso.parsePackQualifiedRef("pack-a:ITM-1"), { packId: "pack-a", recordId: "ITM-1" });
  assert.equal(iso.parsePackQualifiedRef("ITM-1"), null);
  assert.equal(iso.parsePackQualifiedRef("pack-a:"), null);
  assert.equal(iso.parsePackQualifiedRef("Pack_A:ITM-1"), null);
  assert.equal(iso.parsePackQualifiedRef(null), null);
});

test("isolation: qualified refs resolve only inside the mounts closure", () => {
  assert.deepEqual(iso.resolvePackQualifiedRef("pack-a:ITM-1", "pack-b"), {
    packId: "pack-a",
    recordId: "ITM-1",
  });
  assert.equal(iso.resolvePackQualifiedRef("pack-c:ITM-1", "pack-b"), null);
  assert.equal(iso.resolvePackQualifiedRef("pack-a:ITM-1", ""), null);
});

test("isolation: resolveReferencedRecord finds records in the referenced slice only", () => {
  const byPack = {
    "pack-a": { items: [{ id: "ITM-1", name: "Widget" }] },
    "pack-c": { items: [{ id: "ITM-2", name: "Gadget" }] },
  };
  assert.deepEqual(iso.resolveReferencedRecord(byPack, "pack-b", "pack-a:ITM-1"), {
    id: "ITM-1",
    name: "Widget",
  });
  assert.equal(iso.resolveReferencedRecord(byPack, "pack-b", "pack-c:ITM-2"), null);
  assert.equal(iso.resolveReferencedRecord(byPack, "pack-b", "pack-a:ITM-GHOST"), null);
  assert.equal(iso.resolveReferencedRecord(null, "pack-b", "pack-a:ITM-1"), null);
});

test("isolation: packStorageKey namespaces by pack with an unloaded fallback", () => {
  assert.equal(iso.packStorageKey("Pack_B", "state"), "tracker-pack:pack-b:state");
  assert.equal(iso.packStorageKey(null, "state"), "tracker-pack:unloaded:state");
});

test("isolation: isPackLoadedMatch requires membership in the allowed set", () => {
  assert.equal(iso.isPackLoadedMatch("pack-a", ["pack-b", "pack-a"]), true);
  assert.equal(iso.isPackLoadedMatch("pack-c", ["pack-b", "pack-a"]), false);
  assert.equal(iso.isPackLoadedMatch("", ["pack-a"]), false);
  assert.equal(iso.isPackLoadedMatch("pack-a", []), false);
});

test("isolation: decodeBase64ToBytes decodes fixed vectors", () => {
  assert.deepEqual(iso.decodeBase64ToBytes("aGk="), new Uint8Array([104, 105]));
  assert.deepEqual(iso.decodeBase64ToBytes(""), new Uint8Array([]));
});

test("assets: the cache in this runtime takes the session-memory form and round-trips", async () => {
  const cache = await assets.openAssetCache();
  assert.equal(cache.form, "session memory (nothing persists between sessions)");
  assert.equal(await cache.has("plate-1"), false);
  assert.equal(await cache.get("plate-1"), null);
  await cache.put("plate-1", new Uint8Array([5, 6, 7]));
  assert.equal(await cache.has("plate-1"), true);
  assert.deepEqual(await cache.get("plate-1"), new Uint8Array([5, 6, 7]));
  assert.deepEqual(await cache.keys(), ["plate-1"]);
});
