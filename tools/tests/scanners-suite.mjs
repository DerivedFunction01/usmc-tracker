#!/usr/bin/env node
// Scanner self-test suite: recursive discovery over the one scanner
// home; target verdicts belong to the gate and are evidence here.
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, "..", "..");
const scannersDir = join(repoRoot, "tools", "gate", "scanners");
const blockingScanner = join(repoRoot, "scripts", "gates", "scanner", "blocking_gate_scanner.py");

function runCmd(label, cmd, args, timeout = 120000) {
  const res = spawnSync(cmd, args, {
    cwd: repoRoot,
    encoding: "utf8",
    timeout,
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

function listScannersRecursive(dir) {
  const out = [];
  for (const name of readdirSync(dir).sort()) {
    if (name === "node_modules" || name === "__pycache__") continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...listScannersRecursive(full));
    else if (name.endsWith(".mjs") && !name.startsWith("_")) out.push(full);
  }
  return out.sort();
}

function main() {
  if (!existsSync(scannersDir)) {
    console.error(JSON.stringify({ verdict: "FAIL", error: "MISSING_SCANNERS_DIR", scannersDir }));
    process.exit(1);
  }

  const mjsScanners = listScannersRecursive(scannersDir);
  // The synced SDS home (tools/gate/sds/scanners) stands under the
  // same self-check discipline as the scanner home proper.
  const sdsScannersDir = join(repoRoot, "tools", "gate", "sds", "scanners");
  if (existsSync(sdsScannersDir)) mjsScanners.push(...listScannersRecursive(sdsScannersDir));

  if (mjsScanners.length === 0) {
    console.error(JSON.stringify({ verdict: "FAIL", error: "FAIL_CLOSED_ZERO_SCANNERS" }));
    process.exit(1);
  }

  const results = [];
  const targetEvidence = [];

  for (const full of mjsScanners) {
    const rel = relative(repoRoot, full).replace(/\\/g, "/");
    results.push(runCmd(`self-check:${rel}`, process.execPath, [full, "--self-check"]));
    const t = runCmd(`target:${rel}`, process.execPath, [full, "--target", repoRoot], 300000);
    targetEvidence.push({ scanner: rel, target_status: t.ok ? "PASS" : "FAIL", status: t.status });
  }

  if (existsSync(blockingScanner)) {
    results.push(runCmd("self-check:scripts/gates/scanner/blocking_gate_scanner.py", "python3", [blockingScanner, "--self-check"], 300000));
  }

  const passed = results.filter((r) => r.ok).length;
  const failed = results.filter((r) => !r.ok);
  const verdict = failed.length === 0 ? "PASS" : "FAIL";

  console.log(JSON.stringify({
    suite: "scanners-suite",
    verdict,
    scanners_count: mjsScanners.length,
    checks_total: results.length,
    checks_passed: passed,
    checks_failed: failed.length,
    results,
    target_evidence: targetEvidence,
  }, null, 2));

  process.exit(verdict === "PASS" ? 0 : 1);
}

main();
