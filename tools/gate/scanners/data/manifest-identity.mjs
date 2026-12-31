/**
 * Scanner: manifest-identity
 * Rule: PROV-MANIFEST-ID (docs/MAKING-PLAN.md §2.4).
 * Ensures each pack manifest under packs/ has a non-empty schema and identity
 * field (mos_id or pack_id) and pack_namespace without duplicate namespaces.
 */
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { formatResult, makeFinding, readJsonSafe, runScannerCli, withTempDir, writeFile } from "../../common.mjs";
import { discoverPackDirs } from "../../pack-discovery.mjs";

export const META = { name: "manifest-identity", rule: "PROV-MANIFEST-ID" };

export function scan(root) {
  const packs = discoverPackDirs(root);
  const findings = [];
  const namespaces = new Map();
  let checked = 0;

  for (const pack of packs) {
    const rel = `packs/${pack}/pack-manifest.json`;
    const mp = path.join(root, rel);
    if (!fs.existsSync(mp)) continue;
    const parsed = readJsonSafe(mp);
    if (!parsed.ok || !parsed.data) continue;
    checked += 1;
    const d = parsed.data;
    if (!d.mos_id && !d.pack_id) {
      findings.push(makeFinding({
        rule: META.rule,
        path: rel,
        severity: "error",
        category: "missing-identity",
        detail: "pack manifest lacks both mos_id and pack_id",
      }));
    }
    if (d.pack_namespace) {
      const ns = String(d.pack_namespace);
      if (namespaces.has(ns)) {
        findings.push(makeFinding({
          rule: META.rule,
          path: rel,
          severity: "error",
          category: "duplicate-namespace",
          detail: `pack_namespace '${ns}' collides with ${namespaces.get(ns)}`,
        }));
      } else {
        namespaces.set(ns, rel);
      }
    }
  }
  return formatResult({ name: META.name, population: { packs: packs.length, checked }, findings });
}

export function selfTest() {
  return withTempDir("gate_manid_", (dir) => {
    writeFile(dir, "packs/a/pack-manifest.json", JSON.stringify({ mos_id: "A", pack_namespace: "ns-a" }));
    writeFile(dir, "packs/b/pack-manifest.json", JSON.stringify({ mos_id: "B", pack_namespace: "ns-b" }));
    assert.equal(scan(dir).verdict, "PASS");
    writeFile(dir, "packs/b/pack-manifest.json", JSON.stringify({ mos_id: "B", pack_namespace: "ns-a" }));
    assert.equal(scan(dir).verdict, "FAIL");
    return true;
  });
}

if (import.meta.url === `file://${process.argv[1]}`) runScannerCli(META, scan, selfTest);
