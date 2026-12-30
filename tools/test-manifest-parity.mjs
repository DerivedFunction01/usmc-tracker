/* Manifest parity check (MO-05): the pack manifest schema of record
 * stands in src/core/packio.ts, and every manifest reader consumes it
 * or is pinned to it. This script proves, over the standing pack
 * manifests, that:
 *   1. the server reader's projection (server/src/packRegistry.ts)
 *      reads each manifest identically to packio's parsePackManifest,
 *      and its served summaries carry the schema's fields under the
 *      reader's declared fallback chain;
 *   2. the offline assets adapter reads each pack's manifest through
 *      packio's reader and serves its assets_ver;
 *   3. the zip hydrator recognizes each pack's manifest entry through
 *      packio's entry form and classifies the archive as a pack.
 * Run with: npm run test:manifest-parity
 */
import assert from "node:assert/strict";
import { build } from "esbuild";
import { existsSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";
import { strToU8, zipSync } from "fflate";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
process.chdir(ROOT);

const bundleDir = mkdtempSync(join(tmpdir(), "tracker-manifest-parity-"));

const clientEntry = join(bundleDir, "client-entry.ts");
writeFileSync(
  clientEntry,
  [
    `export * as packio from ${JSON.stringify(join(ROOT, "src/core/packio.ts"))};`,
    `export { OfflineZipAssetsAdapter } from ${JSON.stringify(join(ROOT, "src/adapters/offline-file/assets.ts"))};`,
    `export { hydrateSpatialZip } from ${JSON.stringify(join(ROOT, "src/ui/media/viewer/zipHydrator.ts"))};`,
    "",
  ].join("\n")
);
// The ports barrel the hydrator imports through carries the build's
// virtual pack-data modules; the parity path never reads them, so
// they bundle as empty defaults, the build plugin's shape in stub
// form.
const virtualStubPlugin = {
  name: "virtual-stub",
  setup(buildApi) {
    buildApi.onResolve({ filter: /^virtual:/ }, (args) => ({ path: args.path, namespace: "virtual-stub" }));
    buildApi.onLoad({ filter: /.*/, namespace: "virtual-stub" }, () => ({ contents: "export default {};" }));
  },
};

await build({
  entryPoints: [clientEntry],
  bundle: true,
  format: "esm",
  platform: "node",
  plugins: [virtualStubPlugin],
  outfile: join(bundleDir, "client.mjs"),
  external: ["node:fs", "node:crypto", "node:path", "node:os", "fs", "crypto", "path", "os"],
  banner: { js: 'import { createRequire as __cr } from "node:module"; const require = __cr(import.meta.url);' },
  define: {
    __BUILD_TARGET__: JSON.stringify("offline-file"),
    __API_BASE_URL__: JSON.stringify(""),
    __PACK_REGISTRY__: JSON.stringify([]),
  },
  logLevel: "silent",
});

const serverEntry = join(bundleDir, "server-entry.ts");
writeFileSync(
  serverEntry,
  `export * as packRegistry from ${JSON.stringify(join(ROOT, "server/src/packRegistry.ts"))};\n`
);
await build({
  entryPoints: [serverEntry],
  bundle: true,
  format: "cjs",
  platform: "node",
  outfile: join(bundleDir, "server.cjs"),
  external: ["node:fs", "node:crypto", "node:path", "node:os", "fs", "crypto", "path", "os"],
  logLevel: "silent",
});

const client = await import(pathToFileURL(join(bundleDir, "client.mjs")).href);
const require = createRequire(import.meta.url);
const { packRegistry } = require(join(bundleDir, "server.cjs"));
const { packio } = client;

// The two projections agree on a synthetic record carrying every
// core field, a declared extensions home, and pack-specific fields.
const synthetic = {
  schema: "mos-pack-manifest-v1",
  schema_name: "pack-manifest",
  pack_id: "pack-synthetic",
  mos_id: "MOS-SYNTHETIC",
  display_name: "Synthetic Pack",
  short_label: "Synth",
  pack_namespace: "packs/pack-synthetic/",
  register_ver: "synth-reg-1",
  labeling_ver: "synth-lbl-1",
  assets_ver: "synth-assets-1",
  dimensional_claim: true,
  basis: "proxy",
  mounts: ["pack-a"],
  capabilities: { media_assets: true },
  counts: { assets: 1, parts: 1 },
  files: [{ path: "assets/a.obj", bytes: 3, sha256: "f".repeat(64) }],
  source_manuals: [],
  created_at: "2026-01-01T00:00:00Z",
  aliases: ["synth"],
  default_parent_sys: "SYNTH-SYS-01",
  extends: ["pack-a"],
  entry_count: 1,
  extensions: { declared: "kept", entry_count: 7 },
};
assert.deepEqual(packRegistry.projectPackManifest(synthetic), packio.parsePackManifest(synthetic));
console.log("projection parity: synthetic full-core record identical through both readers");

const packDirs = readdirSync(join(ROOT, "packs"), { withFileTypes: true })
  .filter((d) => d.isDirectory() && existsSync(join(ROOT, "packs", d.name, "pack-manifest.json")))
  .map((d) => d.name)
  .sort();
assert.ok(packDirs.length >= 1, "no pack manifests discovered");

const summaries = new Map(packRegistry.listPackSummaries().map((s) => [s.pack_id, s]));
const OBJ_TEXT = "v 0 0 0\nv 1 0 0\nv 0 1 0\ng probe\nf 1 2 3\n";

for (const dirName of packDirs) {
  const dirPath = join(ROOT, "packs", dirName);
  const primaryBytes = readFileSync(join(dirPath, "pack-manifest.json"));
  const primaryRaw = JSON.parse(primaryBytes.toString("utf-8"));
  const legacyPath = join(dirPath, "manifest.json");
  const legacyRaw = existsSync(legacyPath) ? JSON.parse(readFileSync(legacyPath, "utf-8")) : null;

  const primary = packio.parsePackManifest(primaryRaw);
  // The legacy companion is not a pack manifest under the schema (the
  // eaf companion carries no pack_id at all, part of its named
  // divergence); the server's fallback chain reads its fields raw,
  // so the expected values below read them raw too.
  const legacyField = (key) => (legacyRaw && typeof legacyRaw[key] === "string" ? legacyRaw[key] : undefined);
  assert.equal(primary.pack_id, dirName, `${dirName}: manifest pack_id names its directory`);

  // 1. Server projection and served summary.
  assert.deepEqual(
    packRegistry.projectPackManifest(primaryRaw),
    primary,
    `${dirName}: server projection differs from packio's parse`
  );
  const packId = primary.pack_id.trim().toLowerCase();
  const summary = summaries.get(packId);
  assert.ok(summary, `${dirName}: server registry serves no summary`);
  const mosId = (primary.mos_id || legacyField("mos_id") || packId.toUpperCase()).trim();
  assert.equal(summary.mos_id, mosId, `${dirName}: mos_id parity`);
  assert.equal(
    summary.display_name,
    primary.display_name || legacyField("display_name") || `${mosId} Pack`,
    `${dirName}: display_name parity`
  );
  assert.equal(
    summary.register_ver,
    primary.register_ver || legacyField("register_ver") || "reg-unversioned",
    `${dirName}: register_ver parity`
  );
  assert.equal(
    summary.labeling_ver,
    primary.labeling_ver || legacyField("labeling_ver") || "lbl-unversioned",
    `${dirName}: labeling_ver parity`
  );
  assert.equal(
    summary.assets_ver,
    primary.assets_ver || legacyField("assets_ver") || "assets-unversioned",
    `${dirName}: assets_ver parity`
  );
  assert.equal(summary.dimensional_claim, Boolean(primary.dimensional_claim), `${dirName}: dimensional_claim parity`);

  // 2. Offline adapter, reading the manifest through packio's reader.
  const adapter = new client.OfflineZipAssetsAdapter();
  const zipBytes = zipSync({ "pack-manifest.json": new Uint8Array(primaryBytes) });
  const loaded = await adapter.loadZip(zipBytes);
  // A manifest declaring no assets_ver (generic-structures, contract
  // section 10) leaves the adapter at its standing default label.
  assert.equal(
    loaded.assetsVer,
    primary.assets_ver ?? "assets-pack-clean",
    `${dirName}: offline adapter assets_ver parity`
  );

  // 3. Zip hydrator, recognizing the manifest entry through packio's form.
  const packZip = zipSync({
    "pack-manifest.json": new Uint8Array(primaryBytes),
    "assets/probe.obj": strToU8(OBJ_TEXT),
  });
  const hydrated = await client.hydrateSpatialZip(new File([packZip], "bundle.zip"));
  assert.equal(hydrated.packKind, "spatial-assets", `${dirName}: hydrator pack classification parity`);
  assert.equal(hydrated.jsonCount, 1, `${dirName}: hydrator manifest count parity`);

  console.log(`parity ${dirName}: client, server, offline adapter, and hydrator readings identical`);
}

console.log(`MANIFEST PARITY PASS over ${packDirs.length} packs: ${packDirs.join(", ")}`);
