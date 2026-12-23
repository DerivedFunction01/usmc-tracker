/**
 * Scanner: chrome-membership
 * Rule: SHELL-CHROME (docs/MAKING-PLAN.md §2.6).
 * Verifies a single top-level shell home (src/shell/) exists and legacy
 * src/app/App.tsx and src/themes/ remain retired.
 */
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { formatResult, makeFinding, runScannerCli, withTempDir, writeFile } from "../../common.mjs";

export const META = { name: "chrome-membership", rule: "SHELL-CHROME" };

export function scan(root) {
  const findings = [];
  const legacyShell = path.join(root, "src", "app", "App.tsx");
  const legacyThemes = path.join(root, "src", "themes");
  const shellDir = path.join(root, "src", "shell");
  if (!fs.existsSync(shellDir)) {
    findings.push(makeFinding({ rule: META.rule, path: "src/shell", severity: "error", category: "missing-shell", detail: "single shell directory src/shell/ missing" }));
  }
  if (fs.existsSync(legacyShell)) {
    findings.push(makeFinding({ rule: META.rule, path: "src/app/App.tsx", severity: "error", category: "second-shell", detail: "retired second shell src/app/App.tsx reappeared" }));
  }
  if (fs.existsSync(legacyThemes)) {
    findings.push(makeFinding({ rule: META.rule, path: "src/themes", severity: "error", category: "legacy-themes", detail: "retired src/themes/ directory reappeared" }));
  }
  return formatResult({ name: META.name, population: { checks: 3 }, findings });
}

export function selfTest() {
  return withTempDir("gate_chrome_", (dir) => {
    writeFile(dir, "src/shell/UnifiedApp.tsx", "export const UnifiedApp = () => null;\n");
    assert.equal(scan(dir).verdict, "PASS");
    writeFile(dir, "src/app/App.tsx", "export const App = () => null;\n");
    assert.equal(scan(dir).verdict, "FAIL");
    return true;
  });
}

if (import.meta.url === `file://${process.argv[1]}`) runScannerCli(META, scan, selfTest);
