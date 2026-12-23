/**
 * Scanner: dom-extras
 * Rule: RENDERED-DOM-EXTRAS: badge overlap, painted-invisible text,
 * and target-size floors, read from evidence/dom-extras.json.
 */
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { formatResult, makeFinding, printResult, readJsonSafe, withTempDir, writeFile } from "../../common.mjs";

export const META = { name: "dom-extras", rule: "RENDERED-DOM-EXTRAS" };
const SNAPSHOT_REL = "evidence/dom-extras.json";

export function scan(root) {
  const sp = path.join(root, SNAPSHOT_REL);
  const findings = [];
  if (!fs.existsSync(sp)) {
    findings.push(makeFinding({
      rule: META.rule,
      path: SNAPSHOT_REL,
      severity: "error",
      category: "missing-snapshot",
      detail: "Badge overlap / painted-invisible / target-size floor check - FAIL_CLOSED: required live browser snapshot missing; generate and attach evidence/dom-extras.json",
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
      category: "dom-extras-violation",
      detail: typeof v === "string" ? v : (v?.message || JSON.stringify(v)),
    }));
  }
  const warnings = Array.isArray(parsed.data.warnings) ? parsed.data.warnings : [];
  for (const w of warnings) {
    findings.push(makeFinding({
      rule: META.rule,
      path: SNAPSHOT_REL,
      severity: "notice",
      category: "dom-extras-warning",
      detail: typeof w === "string" ? w : (w?.message || JSON.stringify(w)),
    }));
  }
  const counts = parsed.data.counts || {};
  return formatResult({
    name: META.name,
    population: { snapshot: 1, violations: violations.length, warnings: warnings.length, badges_checked: counts.badges_checked ?? 0, targets_checked: counts.targets_checked ?? 0, mode: "snapshot" },
    findings,
  });
}

export function selfTest() {
  return withTempDir("gate_dom_extras_", (dir) => {
    assert.equal(scan(dir).verdict, "FAIL");
    assert.equal(scan(dir).errors, 1);
    writeFile(dir, SNAPSHOT_REL, JSON.stringify({ violations: [], warnings: [], counts: { badges_checked: 3, targets_checked: 10 } }));
    assert.equal(scan(dir).verdict, "PASS");
    assert.equal(scan(dir).notices, 0);
    writeFile(dir, SNAPSHOT_REL, JSON.stringify({ violations: ["[tablet_768x1024] Interactive target under the 44px touch floor: button 30x30px"], warnings: [], counts: {} }));
    assert.equal(scan(dir).verdict, "FAIL");
    writeFile(dir, SNAPSHOT_REL, JSON.stringify({ violations: [], warnings: ["[desktop_1440x900] Interactive target under 44px on a non-touch viewport: a 36x36px"], counts: {} }));
    assert.equal(scan(dir).verdict, "PASS");
    assert.equal(scan(dir).notices, 1);
    return true;
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  if (args.includes("--self-test") || args.includes("--self-check")) {
    let ok = false;
    try {
      ok = selfTest();
    } catch (err) {
      console.error(`dom-extras self-test: ${err.message}`);
    }
    console.log(`[${ok ? "PASS" : "FAIL"}] dom-extras --self-test`);
    process.exit(ok ? 0 : 1);
  }
  const targetIdx = args.indexOf("--target");
  const root = targetIdx >= 0 && args[targetIdx + 1] ? path.resolve(args[targetIdx + 1]) : path.resolve(process.cwd());
  const res = scan(root);
  if (args.includes("--json")) console.log(JSON.stringify(res, null, 2));
  else printResult(res);
  process.exit(res.verdict === "PASS" ? 0 : 1);
}
