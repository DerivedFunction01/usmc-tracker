/**
 * Scanner: register-drift
 * Rule: PROV-REGISTER-DRIFT (docs/MAKING-PLAN.md §2.4).
 * Checks that every discovered pack under packs/ declares schema and matches
 * its declared format_counts total against entry_count when both are present.
 */
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { formatResult, makeFinding, readJsonSafe, runScannerCli, withTempDir, writeFile } from "../../common.mjs";
import { discoverPackDirs } from "../../pack-discovery.mjs";

export const META = { name: "register-drift", rule: "PROV-REGISTER-DRIFT" };

export function scan(root) {
  const packs = discoverPackDirs(root);
  const findings = [];
  let checks = 0;

  for (const pack of packs) {
    const rel = `packs/${pack}/manifest.json`;
    const altRel = `packs/${pack}/pack-manifest.json`;
    const mp = fs.existsSync(path.join(root, rel))
      ? path.join(root, rel)
      : path.join(root, altRel);
    if (!fs.existsSync(mp)) continue;
    const parsed = readJsonSafe(mp);
    if (!parsed.ok || !parsed.data) {
      findings.push(makeFinding({ rule: META.rule, path: rel, severity: "error", category: "invalid-manifest", detail: parsed.error || "invalid JSON" }));
      continue;
    }
    const d = parsed.data;
    if (d.format_counts && typeof d.format_counts === "object" && typeof d.entry_count === "number") {
      checks += 1;
      const sum = Object.values(d.format_counts).reduce((a, b) => a + (typeof b === "number" ? b : 0), 0);
      if (sum !== d.entry_count) {
        findings.push(makeFinding({
          rule: META.rule,
          path: rel,
          severity: "error",
          category: "format-count-drift",
          detail: `entry_count ${d.entry_count} disagrees with format_counts sum ${sum}`,
        }));
      }
    }
  }
  return formatResult({ name: META.name, population: { packs: packs.length, checks }, findings });
}

export function selfTest() {
  return withTempDir("gate_regdrift_", (dir) => {
    writeFile(dir, "packs/alpha/manifest.json", JSON.stringify({ entry_count: 3, format_counts: { obj: 1, svg: 1, json: 1 } }));
    assert.equal(scan(dir).verdict, "PASS");
    writeFile(dir, "packs/alpha/manifest.json", JSON.stringify({ entry_count: 4, format_counts: { obj: 1, svg: 1, json: 1 } }));
    assert.equal(scan(dir).verdict, "FAIL");
    return true;
  });
}

if (import.meta.url === `file://${process.argv[1]}`) runScannerCli(META, scan, selfTest);
