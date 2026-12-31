/**
 * Scanner: privacy-gate-counted
 * Rule: PROV-PRIVACY-COUNTED (docs/MAKING-PLAN.md §2.4).
 * Verifies each pack manifest declares privacy_exclusions_enforced as a
 * counted list and checks no pack asset file carries zero-byte empty content.
 */
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { formatResult, makeFinding, readJsonSafe, runScannerCli, walkFiles, withTempDir, writeFile } from "../../common.mjs";
import { discoverPackDirs } from "../../pack-discovery.mjs";

export const META = { name: "privacy-gate-counted", rule: "PROV-PRIVACY-COUNTED" };

export function scan(root) {
  const packs = discoverPackDirs(root);
  const findings = [];
  let checked = 0;

  for (const pack of packs) {
    const rel = `packs/${pack}/pack-manifest.json`;
    const mp = path.join(root, rel);
    if (!fs.existsSync(mp)) continue;
    const parsed = readJsonSafe(mp);
    if (!parsed.ok || !parsed.data) continue;
    checked += 1;
    const excl = parsed.data.privacy_exclusions_enforced;
    if (!Array.isArray(excl) || excl.length === 0) {
      findings.push(makeFinding({
        rule: META.rule,
        path: rel,
        severity: "notice",
        category: "uncounted-privacy-exclusions",
        detail: "manifest does not declare a non-empty privacy_exclusions_enforced list",
      }));
    }
    const assetsDir = path.join(root, "packs", pack, "assets");
    for (const f of walkFiles(assetsDir)) {
      if (fs.statSync(f).size === 0) {
        findings.push(makeFinding({
          rule: META.rule,
          path: path.relative(root, f),
          severity: "error",
          category: "empty-asset",
          detail: "zero-byte asset file in pack",
        }));
      }
    }
  }
  return formatResult({ name: META.name, population: { packs: packs.length, checked }, findings });
}

export function selfTest() {
  return withTempDir("gate_privcnt_", (dir) => {
    writeFile(dir, "packs/alpha/assets/a.svg", "<svg/>");
    writeFile(dir, "packs/alpha/pack-manifest.json", JSON.stringify({ privacy_exclusions_enforced: ["ex-1"] }));
    assert.equal(scan(dir).verdict, "PASS");
    writeFile(dir, "packs/alpha/assets/empty.svg", "");
    assert.equal(scan(dir).verdict, "FAIL");
    return true;
  });
}

if (import.meta.url === `file://${process.argv[1]}`) runScannerCli(META, scan, selfTest);
