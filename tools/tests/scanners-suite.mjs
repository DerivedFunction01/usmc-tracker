#!/usr/bin/env node
/**
 * WS-5 Scanners Test Suite (tools/tests/scanners-suite.mjs)
 * Runs --self-check and --target across every scanner in tools/gate/scanners/
 * plus scripts/gates/scanner/blocking_gate_scanner.py --self-check.
 * Pure Node built-ins only. Fails closed if 0 scanners discovered.
 */
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, "..", "..");
const scannersDir = join(repoRoot, "tools", "gate", "scanners");
const blockingScanner = join(repoRoot, "scripts", "gates", "scanner", "blocking_gate_scanner.py");

function runCmd(label, cmd, args) {
  const res = spawnSync(cmd, args, {
    cwd: repoRoot,
    encoding: "utf8",
    timeout: 120000,
    shell: false,
  });
  const ok = res.status === 0;
  return {
    label,
    cmd: [cmd, ...args].join(" "),
    status: res.status ?? -1,
    ok,
    stderr_tail: (res.stderr || "").trim().slice(-300),
  };
}

function main() {
  if (!existsSync(scannersDir)) {
    console.error(JSON.stringify({ verdict: "FAIL", error: "MISSING_SCANNERS_DIR", scannersDir }));
    process.exit(1);
  }

  const mjsScanners = readdirSync(scannersDir)
    .filter((f) => f.endsWith(".mjs") && !f.startsWith("_"))
    .sort();

  if (mjsScanners.length === 0) {
    console.error(JSON.stringify({ verdict: "FAIL", error: "FAIL_CLOSED_ZERO_SCANNERS" }));
    process.exit(1);
  }

  const results = [];

  for (const name of mjsScanners) {
    const full = join(scannersDir, name);
    results.push(runCmd(`self-check:${name}`, process.execPath, [full, "--self-check"]));
    results.push(runCmd(`target:${name}`, process.execPath, [full, "--target", repoRoot]));
  }

  if (existsSync(blockingScanner)) {
    results.push(runCmd("self-check:blocking_gate_scanner.py", "python3", [blockingScanner, "--self-check"]));
  }

  const passed = results.filter((r) => r.ok).length;
  const failed = results.filter((r) => !r.ok);
  const verdict = failed.length === 0 ? "PASS" : "FAIL";

  console.log(JSON.stringify({
    suite: "ws5-scanners-suite",
    verdict,
    scanners_count: mjsScanners.length,
    checks_total: results.length,
    checks_passed: passed,
    checks_failed: failed.length,
    results,
  }, null, 2));

  process.exit(verdict === "PASS" ? 0 : 1);
}

main();
