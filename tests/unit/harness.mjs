/* Suite-side harness helper. Suites import the bundles the runner
 * built (tests/unit/run.mjs) through here, never by path: the runner
 * names a fresh temp dir per run and passes it in the environment.
 * The harness contract stands in HARNESS.md.
 */
import { createRequire } from "node:module";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const bundleDir = process.env.TRACKER_UNIT_BUNDLE_DIR;
if (!bundleDir) {
  throw new Error(
    "TRACKER_UNIT_BUNDLE_DIR is unset: run the suite through npm run test:unit, which builds the bundles first"
  );
}

let corePromise = null;
export function loadCore() {
  if (!corePromise) {
    corePromise = import(pathToFileURL(join(bundleDir, "core.mjs")).href);
  }
  return corePromise;
}

let uiPromise = null;
export function loadUi() {
  if (!uiPromise) {
    uiPromise = import(pathToFileURL(join(bundleDir, "ui.mjs")).href);
  }
  return uiPromise;
}

let serverModule = null;
export function loadServer() {
  if (!serverModule) {
    const require = createRequire(import.meta.url);
    serverModule = require(join(bundleDir, "server.cjs"));
  }
  return serverModule;
}
