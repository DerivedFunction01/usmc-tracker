#!/usr/bin/env node
// Unified fail-closed aggregate-then-verdict gate runner.
// Every leg is named in tools/gate/registry.mjs; no Python phase
// inside this runner (preflight is node --check only).
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { CARRIED_PY_LEGS, INTERNAL_LEGS, TARGET_LEGS, blockingLegs, discoverJsLegs } from "./registry.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(HERE, "..", "..");

function parseArgs(argv) {
  let target = REPO_ROOT;
  let targetSet = false;
  let jsonOut = "";
  let extraPyDir = "";
  let recordsTarget = "";
  const planFiles = [];
  let personasFile = "";
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--target" && argv[i + 1]) {
      target = resolve(process.cwd(), argv[++i]);
      targetSet = true;
    } else if (a.startsWith("--target=")) {
      target = resolve(process.cwd(), a.slice("--target=".length));
      targetSet = true;
    } else if (a === "--json-out" && argv[i + 1]) {
      jsonOut = resolve(argv[++i]);
    } else if (a === "--extra-py-dir" && argv[i + 1]) {
      // Accepted for the check.py delegator's compatibility; the
      // pack-constraints leg is registered in-tree and no external
      // copy is compiled or run.
      extraPyDir = resolve(argv[++i]);
    } else if (a === "--records-target" && argv[i + 1]) {
      recordsTarget = resolve(process.cwd(), argv[++i]);
    } else if (a === "--plan" && argv[i + 1]) {
      planFiles.push(resolve(process.cwd(), argv[++i]));
    } else if (a === "--personas" && argv[i + 1]) {
      personasFile = resolve(process.cwd(), argv[++i]);
    } else if (!a.startsWith("-") && !targetSet) {
      target = resolve(a);
      targetSet = true;
    }
  }
  return { target, jsonOut, extraPyDir, recordsTarget, planFiles, personasFile };
}

function listFilesRecursive(dir, ext) {
  if (!existsSync(dir)) return [];
  const out = [];
  for (const name of readdirSync(dir).sort()) {
    if (name === "node_modules" || name === "__pycache__" || name === ".git") continue;
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) out.push(...listFilesRecursive(full, ext));
    else if (name.endsWith(ext)) out.push(full);
  }
  return out.sort();
}

function runCmd(cmd, args, cwd) {
  const t0 = Date.now();
  const r = spawnSync(cmd, args, { cwd, encoding: "utf8", maxBuffer: 24 * 1024 * 1024 });
  const ms = Date.now() - t0;
  return {
    rc: typeof r.status === "number" ? r.status : 1,
    stdout: (r.stdout || "").trim(),
    stderr: (r.stderr || "").trim(),
    ms,
  };
}

function extractSubchecks(name, stdout, rc) {
  // Returns { total, passed, failed } parsed from each runner's unedited stdout.
  let m = stdout.match(/\|\s*(\d+)\/(\d+)\s+PASS/);
  if (m) {
    const passed = Number(m[1]);
    const total = Number(m[2]);
    return { total, passed, failed: total - passed };
  }
  m = stdout.match(/\((\d+)\/(\d+)\s+gates\s+passed\)/);
  if (m) {
    const passed = Number(m[1]);
    const total = Number(m[2]);
    return { total, passed, failed: total - passed };
  }
  m = stdout.match(/gates=(\d+)\/(\d+)\s+PASS/);
  if (m) {
    const passed = Number(m[1]);
    const total = Number(m[2]);
    return { total, passed, failed: total - passed };
  }
  m = stdout.match(/checks=(\d+)\/(\d+)\s+PASS/);
  if (m) {
    const passed = Number(m[1]);
    const total = Number(m[2]);
    return { total, passed, failed: total - passed };
  }
  if (name.endsWith("scan_pack_constraints.py")) {
    const errs = stdout.match(/errors=(\d+)/);
    const failed = errs && Number(errs[1]) > 0 ? 1 : (rc === 0 ? 0 : 1);
    return { total: 1, passed: failed === 0 ? 1 : 0, failed };
  }
  return { total: 1, passed: rc === 0 ? 1 : 0, failed: rc === 0 ? 0 : 1 };
}

function jsLegArgs(leg, target) {
  const full = join(target, leg.module);
  if (leg.argForm === "positional") return [full, target];
  if (leg.argForm === "denylist") {
    const args = [full, "--target", target, "--denylist", join(target, "tools", "gate", "scanners", "repo-portability-denylist.json")];
    const localEnv = (process.env.PORTABILITY_DENYLIST_PATH || "").trim();
    const localFile = join(target, ".local", "portability-denylist.json");
    if (localEnv) args.push("--extra-denylist", resolve(localEnv));
    else if (existsSync(localFile)) args.push("--extra-denylist", localFile);
    return args;
  }
  return [full, "--target", target];
}

function pyLegArgs(leg, target, inputs) {
  const full = join(target, leg.module);
  if (leg.argForm === "positional") return [full, target];
  if (leg.argForm === "blocking-gate") {
    const args = [full, "--target", target, "--gate", leg.gate];
    if (leg.gate === "plan_register_integrity") for (const p of inputs.planFiles) args.push("--plan", p);
    if (leg.gate === "persona_discovery_fields" && inputs.personasFile) args.push("--personas", inputs.personasFile);
    if (leg.gate === "markdown_separators") {
      for (const p of inputs.planFiles) args.push("--plan", p);
      if (inputs.personasFile) args.push("--personas", inputs.personasFile);
    }
    return args;
  }
  return [full, "--target", target];
}

function main() {
  const parsed = parseArgs(process.argv.slice(2));
  const target = resolve(process.cwd(), parsed.target);
  const inputs = { planFiles: parsed.planFiles, personasFile: parsed.personasFile };

  // Phase 1: Pre-flight syntax guard over the gate's own .mjs files
  // (node --check only; the py_compile leg died with the Python phase).
  const allGateMjs = listFilesRecursive(join(target, "tools", "gate"), ".mjs");
  const preflight = [];
  for (const f of allGateMjs) {
    const rel = relative(target, f).replace(/\\/g, "/");
    const r = runCmd(process.execPath, ["--check", f], target);
    preflight.push({ file: rel, kind: "node--check", ok: r.rc === 0, rc: r.rc, err: r.stderr });
  }
  const preflightFailed = preflight.filter((p) => !p.ok);
  const results = [];
  const carried = [];

  const recordRun = (leg, cmd, args, kind) => {
    const full = join(target, leg.module);
    if (!existsSync(full)) {
      results.push({ name: leg.id, family: leg.family, kind, status: "FAIL", rc: 1, ms: 0, subchecks_total: 1, subchecks_passed: 0, subchecks_failed: 1, summary: "MISSING required scanner" });
      return;
    }
    const r = runCmd(cmd, args, target);
    const summaryLine = (r.stdout.split("\n").find((l) => l.trim()) || r.stderr.split("\n")[0] || "").slice(0, 140);
    const sub = extractSubchecks(leg.module, r.stdout, r.rc);
    results.push({ name: leg.id, family: leg.family, kind, status: r.rc === 0 ? "PASS" : "FAIL", rc: r.rc, ms: r.ms, subchecks_total: sub.total, subchecks_passed: sub.passed, subchecks_failed: sub.failed, summary: summaryLine });
  };

  // Phase 2: every JS scanner the registry discovers (aggregate-then-verdict)
  for (const leg of discoverJsLegs(target)) {
    recordRun(leg, process.execPath, jsLegArgs(leg, target), "mjs");
  }

  // Phase 3: carried Python legs, each named with its port todo. The
  // blocking scanner runs decomposed, one registered leg per gate.
  for (const leg of CARRIED_PY_LEGS) {
    recordRun(leg, "python3", pyLegArgs(leg, target, inputs), "py-carried");
  }
  for (const leg of blockingLegs()) {
    if (leg.input_gated) {
      const supplied = leg.gate === "plan_register_integrity" ? inputs.planFiles.length > 0 : Boolean(inputs.personasFile);
      if (!supplied) {
        carried.push({ name: leg.id, family: leg.family, kind: leg.kind, status: "CARRIED", port_todo: leg.port_todo, reason: `input-gated leg; runs when the runner is handed ${leg.input}` });
        continue;
      }
    }
    recordRun(leg, "python3", pyLegArgs(leg, target, inputs), "py-carried");
  }

  // Phase 4: named target legs (the records-branch density target)
  for (const leg of TARGET_LEGS) {
    if (!parsed.recordsTarget) {
      carried.push({ name: leg.id, family: leg.family, kind: leg.kind, status: "CARRIED", reason: `runs when the runner is handed ${leg.flag} <records-branch checkout>` });
      continue;
    }
    const full = join(target, leg.module);
    const r = runCmd(process.execPath, [full, "--target", parsed.recordsTarget, "--target-kind", "records"], target);
    const summaryLine = (r.stdout.split("\n").find((l) => l.trim()) || r.stderr.split("\n")[0] || "").slice(0, 140);
    const sub = extractSubchecks(leg.module, r.stdout, r.rc);
    results.push({ name: leg.id, family: leg.family, kind: leg.kind, status: r.rc === 0 ? "PASS" : "FAIL", rc: r.rc, ms: r.ms, subchecks_total: sub.total, subchecks_passed: sub.passed, subchecks_failed: sub.failed, summary: summaryLine });
  }

  // Phase 5: DV-041 server-compile leg and zero-byte source leg
  {
    const t0 = Date.now();
    const tscBin = join(target, "node_modules", ".bin", "tsc");
    const srvTsconfig = join(target, "server", "tsconfig.json");
    const compiledRouter = join(target, "server", "dist", "server", "src", "router.js");
    const compiledApi = join(target, "server", "dist", "api", "index.js");
    let okSrv = false;
    let srvSummary = "";
    if (existsSync(tscBin) && existsSync(srvTsconfig)) {
      const r = runCmd(tscBin, ["-p", srvTsconfig, "--noEmit"], target);
      okSrv = r.rc === 0;
      srvSummary = okSrv ? "tsc -p server/tsconfig.json --noEmit PASS" : (r.stderr || r.stdout || "tsc failed").slice(0, 140);
    } else if (existsSync(compiledRouter) && existsSync(compiledApi)) {
      const r1 = runCmd(process.execPath, ["--check", compiledRouter], target);
      const r2 = runCmd(process.execPath, ["--check", compiledApi], target);
      okSrv = r1.rc === 0 && r2.rc === 0;
      srvSummary = okSrv ? "compiled server/dist syntax check PASS (no node_modules)" : "compiled server/dist syntax check FAIL";
    } else {
      okSrv = false;
      srvSummary = "missing server/tsconfig.json and compiled server/dist outputs";
    }
    results.push({ name: "dv041:server-compile", family: "dv041", kind: "internal", status: okSrv ? "PASS" : "FAIL", rc: okSrv ? 0 : 1, ms: Date.now() - t0, subchecks_total: 1, subchecks_passed: okSrv ? 1 : 0, subchecks_failed: okSrv ? 0 : 1, summary: srvSummary });
  }
  {
    const t0 = Date.now();
    const zeroBytes = [];
    const srcExts = [".ts", ".tsx", ".js", ".mjs", ".css", ".py"];
    const scanDirs = ["src", "server/src", "api", "tools", "scripts"];
    for (const d of scanDirs) {
      const fullDir = join(target, d);
      if (!existsSync(fullDir)) continue;
      for (const ext of srcExts) {
        for (const f of listFilesRecursive(fullDir, ext)) {
          if (statSync(f).size === 0 && !f.endsWith("__init__.py")) zeroBytes.push(relative(target, f).replace(/\\/g, "/"));
        }
      }
    }
    const okZero = zeroBytes.length === 0;
    const zSummary = okZero ? "0 zero-byte source files across src/server/api/tools/scripts" : `zero-byte files: ${zeroBytes.slice(0, 5).join(", ")}`;
    results.push({ name: "dv041:zero-byte-source", family: "dv041", kind: "internal", status: okZero ? "PASS" : "FAIL", rc: okZero ? 0 : 1, ms: Date.now() - t0, subchecks_total: 1, subchecks_passed: okZero ? 1 : 0, subchecks_failed: okZero ? 0 : 1, summary: zSummary });
  }

  const scannersRun = results.length;
  const scannersPassed = results.filter((r) => r.status === "PASS").length;
  const scannersFailed = scannersRun - scannersPassed;
  const subTotal = results.reduce((acc, r) => acc + r.subchecks_total, 0);
  const subPassed = results.reduce((acc, r) => acc + r.subchecks_passed, 0);
  const subFailed = results.reduce((acc, r) => acc + r.subchecks_failed, 0);
  const ok = scannersRun > 0 && preflightFailed.length === 0 && scannersFailed === 0 && subFailed === 0;

  const report = {
    schema: "unified-gate-check",
    target: relative(target, target) || ".",
    discovery_mode: "registry",
    registry: "tools/gate/registry.mjs",
    preflight_checked: preflight.length,
    preflight_failed: preflightFailed.length,
    preflight_failures: preflightFailed,
    runners_run: scannersRun,
    runners_passed: scannersPassed,
    runners_failed: scannersFailed,
    checks_total: subTotal,
    checks_passed: subPassed,
    checks_failed: subFailed,
    carried,
    verdict: ok ? "PASS" : "FAIL",
    results,
  };
  if (parsed.jsonOut) writeFileSync(parsed.jsonOut, JSON.stringify(report, null, 2) + "\n");

  console.log(`[${ok ? "PASS" : "FAIL"}] unified-gate-check: preflight=${preflight.length - preflightFailed.length}/${preflight.length} runners=${scannersPassed}/${scannersRun} checks=${subPassed}/${subTotal} ${ok ? "PASS" : "FAIL"}`);
  for (const r of results) {
    console.log(`  [${r.status}] ${r.name} (${r.subchecks_passed}/${r.subchecks_total}, ${r.ms}ms): ${r.summary}`);
  }
  for (const c of carried) {
    console.log(`  [CARRIED] ${c.name}: ${c.reason}${c.port_todo ? ` (port: ${c.port_todo})` : ""}`);
  }
  if (preflightFailed.length > 0) {
    for (const p of preflightFailed) console.error(`  [PREFLIGHT FAIL] ${p.kind} ${p.file}: ${p.err}`);
  }
  process.exit(ok ? 0 : 1);
}

main();
