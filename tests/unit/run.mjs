/* Unit suite runner. The harness contract stands in HARNESS.md beside
 * this file: read it before adding a suite.
 *
 * Form: esbuild bundles the TypeScript modules under test into a
 * fresh temp dir (the standing test scripts' form), then node --test
 * runs every suite file under suites/ in parallel, one process per
 * file. Offline throughout: the bundles carry their dependencies,
 * the fixtures are fictional and fixed, and no suite reaches a
 * network, a live database, or the tree's own state dirs.
 */
import { build } from "esbuild";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..", "..");
const SUITES = join(HERE, "suites");

const bundleDir = mkdtempSync(join(tmpdir(), "tracker-unit-bundles-"));

// A fictional pack registry in the build's own shape, standing in for
// the __PACK_REGISTRY__ global the build injects. No real pack id
// appears: pack-a is a standalone seeded pack, pack-b extends pack-a,
// pack-c is a records-less library other packs mount.
const FIXTURE_REGISTRY = [
  {
    pack_id: "pack-a",
    mos_id: "mos-a",
    starter_records_embedded: true,
    has_inventory_seed: true,
    extends: [],
    mounts: [],
  },
  {
    pack_id: "pack-b",
    mos_id: "mos-b",
    starter_records_embedded: true,
    has_inventory_seed: false,
    extends: ["pack-a"],
    mounts: [],
  },
  {
    pack_id: "pack-c",
    mos_id: "mos-c",
    starter_records_embedded: false,
    has_inventory_seed: false,
    extends: [],
    mounts: [],
  },
];

const coreEntry = join(bundleDir, "core-entry.ts");
writeFileSync(
  coreEntry,
  [
    `export * as hash from ${JSON.stringify(join(ROOT, "src/core/hash.ts"))};`,
    `export * as routing from ${JSON.stringify(join(ROOT, "src/core/routing.ts"))};`,
    `export * as csv from ${JSON.stringify(join(ROOT, "src/core/utils/csv.ts"))};`,
    `export * as dates from ${JSON.stringify(join(ROOT, "src/core/utils/dates.ts"))};`,
    `export * as naturalCompare from ${JSON.stringify(join(ROOT, "src/core/utils/naturalCompare.ts"))};`,
    `export * as humanLabels from ${JSON.stringify(join(ROOT, "src/core/domain/labels/humanLabels.ts"))};`,
    `export * as locateRoute from ${JSON.stringify(join(ROOT, "src/core/domain/locateRoute.ts"))};`,
    `export * as mediaHotspot from ${JSON.stringify(join(ROOT, "src/core/domain/mediaHotspot.ts"))};`,
    `export * as structureFamily from ${JSON.stringify(join(ROOT, "src/core/domain/structureFamily.ts"))};`,
    `export * as mmpSchema from ${JSON.stringify(join(ROOT, "src/core/domain/plan/mmpSchema.ts"))};`,
    `export * as workPackageSchema from ${JSON.stringify(join(ROOT, "src/core/domain/plan/workPackageSchema.ts"))};`,
    `export * as workPackageRollup from ${JSON.stringify(join(ROOT, "src/core/domain/plan/workPackageRollup.ts"))};`,
    `export * as vehicleState from ${JSON.stringify(join(ROOT, "src/core/domain/plan/vehicleState.ts"))};`,
    `export * as recordGovernance from ${JSON.stringify(join(ROOT, "src/core/domain/governance/recordGovernance.ts"))};`,
    `export * as workflowContracts from ${JSON.stringify(join(ROOT, "src/core/domain/governance/workflowContracts.ts"))};`,
    `export * as decisionContracts from ${JSON.stringify(join(ROOT, "src/core/domain/governance/decisionContracts.ts"))};`,
    `export * as partsRequestPacket from ${JSON.stringify(join(ROOT, "src/core/domain/governance/partsRequestPacket.ts"))};`,
    `export * as spatialPlacement from ${JSON.stringify(join(ROOT, "src/core/domain/spatial/spatialPlacement.ts"))};`,
    `export * as groupedFamilies from ${JSON.stringify(join(ROOT, "src/core/domain/spatial/groupedFamilies.ts"))};`,
    `export * as modelIdentity from ${JSON.stringify(join(ROOT, "src/core/domain/spatial/modelIdentity.ts"))};`,
    `export * as modelBinding from ${JSON.stringify(join(ROOT, "src/core/domain/spatial/modelBinding.ts"))};`,
    `export * as persistence from ${JSON.stringify(join(ROOT, "src/core/domain/persistence.ts"))};`,
    `export * as itemProjections from ${JSON.stringify(join(ROOT, "src/core/domain/itemProjections.ts"))};`,
    `export * as horizonTimeline from ${JSON.stringify(join(ROOT, "src/core/domain/horizonTimeline.ts"))};`,
    `export * as settings from ${JSON.stringify(join(ROOT, "src/core/domain/settings.ts"))};`,
    `export * as documents from ${JSON.stringify(join(ROOT, "src/core/domain/documents.ts"))};`,
    `export * as resilience from ${JSON.stringify(join(ROOT, "src/core/domain/resilience/index.ts"))};`,
    `export * as xlsxWriter from ${JSON.stringify(join(ROOT, "src/core/domain/xlsx/xlsxWriter.ts"))};`,
    `export * as intakeTranscription from ${JSON.stringify(join(ROOT, "src/core/domain/intake/transcription.ts"))};`,
    `export * as intakeWorkbook from ${JSON.stringify(join(ROOT, "src/core/domain/intake/workbookIntake.ts"))};`,
    `export * as intakeTurnover from ${JSON.stringify(join(ROOT, "src/core/domain/intake/turnover.ts"))};`,
    `export * as intakeSpatialZip from ${JSON.stringify(join(ROOT, "src/core/domain/intake/spatialZipIntake.ts"))};`,
    `export * as xlsxTemplates from ${JSON.stringify(join(ROOT, "src/core/domain/xlsx/xlsxTemplates.ts"))};`,
    `export * as assets from ${JSON.stringify(join(ROOT, "src/core/assets.ts"))};`,
    `export * as packio from ${JSON.stringify(join(ROOT, "src/core/packio.ts"))};`,
    `export * as packIsolation from ${JSON.stringify(join(ROOT, "src/core/packIsolation.ts"))};`,
    `export { TrackerDb } from ${JSON.stringify(join(ROOT, "src/core/db.ts"))};`,
    `export * as workstate from ${JSON.stringify(join(ROOT, "src/core/workstate.ts"))};`,
    `export * as queries from ${JSON.stringify(join(ROOT, "src/core/queries/index.ts"))};`,
    `export * as sessions from ${JSON.stringify(join(ROOT, "src/core/sessions.ts"))};`,
    `export * as qrSvg from ${JSON.stringify(join(ROOT, "src/core/waveA/qrSvg.ts"))};`,
    `export * as waveA from ${JSON.stringify(join(ROOT, "src/core/waveA/waveAStateAdapter.ts"))};`,
    `export * as deltaIo from ${JSON.stringify(join(ROOT, "src/core/waveA/deltaIo.ts"))};`,
    `import { createAdapters as __createAdapters } from ${JSON.stringify(join(ROOT, "src/adapters/index.ts"))};`,
    `import { registerWaveABundleFactory as __registerWaveABundleFactory } from ${JSON.stringify(join(ROOT, "src/core/ports/waveA/waveABundle.ts"))};`,
    `__registerWaveABundleFactory((packSha256) => __createAdapters(packSha256));`,
    "",
  ].join("\n")
);

await build({
  entryPoints: [coreEntry],
  bundle: true,
  format: "esm",
  platform: "node",
  outfile: join(bundleDir, "core.mjs"),
  external: ["node:fs", "node:crypto", "node:path", "node:os", "fs", "crypto", "path", "os"],
  banner: { js: 'import { createRequire as __cr } from "node:module"; const require = __cr(import.meta.url);' },
  define: {
    __BUILD_TARGET__: JSON.stringify("offline-file"),
    __API_BASE_URL__: JSON.stringify(""),
    __PACK_REGISTRY__: JSON.stringify(FIXTURE_REGISTRY),
  },
  logLevel: "silent",
});

// The palette's pure model stands outside src/core (it is kit
// logic with no DOM in it); it bundles on its own so the targeting
// suite proves the palette's decisions in the same offline form.
// The qty stepper's and the spacing scale's pure models stand in
// the same form beside it, for the kit-models suite.
const uiEntry = join(bundleDir, "ui-entry.ts");
writeFileSync(
  uiEntry,
  [
    `export * as paletteModel from ${JSON.stringify(join(ROOT, "src/ui/overlays/paletteModel.ts"))};`,
    `export * as qtyStepperModel from ${JSON.stringify(join(ROOT, "src/ui/primitives/form/qtyStepperModel.ts"))};`,
    `export * as spacingModel from ${JSON.stringify(join(ROOT, "src/ui/layout/spacingModel.ts"))};`,
    "",
  ].join("\n")
);
await build({
  entryPoints: [uiEntry],
  bundle: true,
  format: "esm",
  platform: "node",
  outfile: join(bundleDir, "ui.mjs"),
  logLevel: "silent",
});

const serverEntry = join(bundleDir, "server-entry.ts");
writeFileSync(
  serverEntry,
  [
    `export * as store from ${JSON.stringify(join(ROOT, "server/src/store.ts"))};`,
    `export * as router from ${JSON.stringify(join(ROOT, "server/src/router.ts"))};`,
    `export * as packRegistry from ${JSON.stringify(join(ROOT, "server/src/packRegistry.ts"))};`,
    `export * as packEnv from ${JSON.stringify(join(ROOT, "server/src/packEnv.ts"))};`,
    "",
  ].join("\n")
);

await build({
  entryPoints: [serverEntry],
  bundle: true,
  format: "cjs",
  platform: "node",
  outfile: join(bundleDir, "server.cjs"),
  logLevel: "silent",
});

const suiteFiles = readdirSync(SUITES)
  .filter((name) => name.endsWith(".test.mjs"))
  .sort()
  .map((name) => join(SUITES, name));

if (suiteFiles.length === 0) {
  console.error("unit runner: no suite files under tests/unit/suites");
  process.exit(1);
}

const result = spawnSync(process.execPath, ["--test", ...suiteFiles], {
  cwd: ROOT,
  stdio: "inherit",
  env: { ...process.env, TRACKER_UNIT_BUNDLE_DIR: bundleDir },
});

process.exit(typeof result.status === "number" ? result.status : 1);
