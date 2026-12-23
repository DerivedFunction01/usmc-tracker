/**
 * Scanner: block-separation
 * Rule: RENDERED-BLOCK-SEP (docs/MAKING-PLAN.md §2.6 - rendered/manual leg).
 * Reads a rendered verification snapshot when present (evidence/block-separation.json);
 * fails closed with severity "error" if the snapshot is missing.
 */
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { formatResult, makeFinding, readJsonSafe, runScannerCli, withTempDir, writeFile } from "../../common.mjs";

export const META = { name: "block-separation", rule: "RENDERED-BLOCK-SEP" };
const SNAPSHOT_REL = "evidence/block-separation.json";

export function scan(root) {
  const sp = path.join(root, SNAPSHOT_REL);
  const findings = [];
  if (!fs.existsSync(sp)) {
    findings.push(makeFinding({
      rule: META.rule,
      path: SNAPSHOT_REL,
      severity: "error",
      category: "missing-snapshot",
      detail: "Section/card vertical separation check - FAIL_CLOSED: required live browser snapshot missing; generate and attach evidence/block-separation.json",
    }));
    return formatResult({ name: META.name, population: { snapshot: 0, mode: "missing-snapshot" }, findings });
  }
  const parsed = readJsonSafe(sp);
  if (!parsed.ok || !parsed.data) {
    findings.push(makeFinding({
      rule: META.rule,
      path: SNAPSHOT_REL,
      severity: "error",
      category: "invalid-snapshot",
      detail: parsed.error || "invalid JSON snapshot",
    }));
    return formatResult({ name: META.name, population: { snapshot: 1, mode: "snapshot" }, findings });
  }
  const violations = Array.isArray(parsed.data.violations) ? parsed.data.violations : [];
  for (const v of violations) {
    findings.push(makeFinding({
      rule: META.rule,
      path: SNAPSHOT_REL,
      severity: "error",
      category: "separation-violation",
      detail: typeof v === "string" ? v : (v?.message || JSON.stringify(v)),
    }));
  }
  return formatResult({ name: META.name, population: { snapshot: 1, violations: violations.length, mode: "snapshot" }, findings });
}

export function selfTest() {
  return withTempDir("gate_block_separation_", (dir) => {
    assert.equal(scan(dir).verdict, "FAIL");
    assert.equal(scan(dir).errors, 1);
    writeFile(dir, SNAPSHOT_REL, JSON.stringify({"violations": []}));
    assert.equal(scan(dir).verdict, "PASS");
    assert.equal(scan(dir).notices, 0);
    writeFile(dir, SNAPSHOT_REL, JSON.stringify({"violations": ["sample failure"]}));
    assert.equal(scan(dir).verdict, "FAIL");
    return true;
  });
}

if (import.meta.url === `file://${process.argv[1]}`) runScannerCli(META, scan, selfTest);
