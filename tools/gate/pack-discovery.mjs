// Repo-local helper for the data scanner family: pack directory
// discovery over the tree being graded. This helper stood in the
// tree's locally evolved copy of the synced common module; the
// canonical common module does not carry it, so it is vendored
// here, at the gate level beside pack-common.mjs, outside the
// synced paths and outside the scanner discovery root.
import fs from "node:fs";
import path from "node:path";

export function discoverPackDirs(root) {
  const packsRoot = path.join(root, "packs");
  if (!fs.existsSync(packsRoot)) return [];
  return fs
    .readdirSync(packsRoot, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort((a, b) => a.localeCompare(b));
}
