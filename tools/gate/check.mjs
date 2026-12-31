#!/usr/bin/env node
// Unified fail-closed gate runner: one entry, one verdict.
// Every leg is named in tools/gate/registry.mjs (discovery_mode
// "registry"); preflight is node --check over the gate's own .mjs
// files only (no Python phase inside this runner) and refuses the
// run up front when a gate file does not parse. Legs run in a
// bounded parallel pool, each with a per-leg timeout; every leg's
// verdict line prints as the leg completes, and the JSON verdict
// face is rewritten after each completed leg (complete: false)
// and finalized when the run completes (complete: true). A
// verdict file is a record of one run, never a standing result:
// it is stamped with the run's start and carries only that run's
// legs. Scanner self-tests live in tools/tests/scanners-suite.mjs,
// not in this runner.
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { availableParallelism } from "node:os";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  CARRIED_PY_LEGS,
  INTERNAL_LEGS,
  TARGET_LEGS,
  blockingLegs,
  discoverJsLegs,
} from "./registry.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(HERE, "..", "..");
const MAX_BUFFER_BYTES = 24 * 1024 * 1024;

function parseArgs(argv) {
  let target = REPO_ROOT;
  let jsonOut = "";
  let recordsTarget = "";
  let jobs = 0;
  let legTimeoutMs = 300000;
  const planFiles = [];
  let personasFile = "";
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--target" && argv[i + 1]) {
      target = resolve(process.cwd(), argv[++i]);
    } else if (a.startsWith("--target=")) {
      target = resolve(process.cwd(), a.slice("--target=".length));
    } else if (a === "--json-out" && argv[i + 1]) {
      jsonOut = resolve(process.cwd(), argv[++i]);
    } else if (a === "--records-target" && argv[i + 1]) {
      recordsTarget = resolve(process.cwd(), argv[++i]);
    } else if (a === "--plan" && argv[i + 1]) {
      planFiles.push(resolve(process.cwd(), argv[++i]));
    } else if (a === "--personas" && argv[i + 1]) {
      personasFile = resolve(process.cwd(), argv[++i]);
    } else if (a === "--jobs" && argv[i + 1]) {
      jobs = Math.max(1, Number.parseInt(argv[++i], 10) || 0);
    } else if (a === "--leg-timeout" && argv[i + 1]) {
      legTimeoutMs = Math.max(1000, Number.parseInt(argv[++i], 10) || 300000);
    } else if (a === "--extra-py-dir" && argv[i + 1]) {
      // Accepted for the check.py delegator's compatibility; no
      // external Python copy is compiled or run by this runner.
      argv[++i];
    } else if (!a.startsWith("-")) {
      target = resolve(process.cwd(), a);
    }
  }
  if (!jobs) jobs = Math.min(8, Math.max(2, availableParallelism()));
  return { target, jsonOut, recordsTarget, planFiles, personasFile, jobs, legTimeoutMs };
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

// One bounded subprocess run: resolves with the exit code (or a
// timeout/spawn marker), the captured output (truncated at the
// buffer ceiling), and the wall time. Never rejects, never hangs
// past timeoutMs.
function runBounded(cmd, args, cwd, timeoutMs) {
  return new Promise((resolvePromise) => {
    const t0 = Date.now();
    let out = "";
    let err = "";
    let truncated = false;
    let timedOut = false;
    let settled = false;
    const child = spawn(cmd, args, { cwd, env: process.env });
    const timer = setTimeout(() => {
      timedOut = true;
      child.kill("SIGKILL");
    }, timeoutMs);
    const append = (slot, chunk) => {
      if (slot.length > MAX_BUFFER_BYTES) {
        truncated = true;
        return slot;
      }
      return slot + chunk;
    };
    child.stdout.on("data", (d) => { out = append(out, d); });
    child.stderr.on("data", (d) => { err = append(err, d); });
    const settle = (rec) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolvePromise({ ms: Date.now() - t0, stdout: out, stderr: err, truncated, timedOut, ...rec });
    };
    child.on("error", (e) => settle({ rc: 1, spawnError: String(e.message || e) }));
    child.on("close", (code) => settle({ rc: typeof code === "number" ? code : 1, spawnError: "" }));
  });
}

// A bounded pool over async thunks: at most `jobs` in flight,
// results land in submission order.
async function runPool(thunks, jobs, onDone) {
  const results = new Array(thunks.length);
  let next = 0;
  async function worker() {
    while (next < thunks.length) {
      const i = next;
      next += 1;
      results[i] = await thunks[i]();
      if (onDone) onDone(results[i], i);
    }
  }
  await Promise.all(Array.from({ length: Math.min(jobs, thunks.length || 1) }, worker));
  return results;
}

function extractCounts(stdout) {
  const m = stdout.match(/errors=(\d+)\s+notices=(\d+)/);
  if (m) return { errors: Number(m[1]), notices: Number(m[2]) };
  return { errors: null, notices: null };
}

function extractSubchecks(name, stdout, rc) {
  let m = stdout.match(/\|\s*(\d+)\/(\d+)\s+PASS/);
  if (m) return { total: Number(m[2]), passed: Number(m[1]), failed: Number(m[2]) - Number(m[1]) };
  m = stdout.match(/\((\d+)\/(\d+)\s+gates\s+passed\)/);
  if (m) return { total: Number(m[2]), passed: Number(m[1]), failed: Number(m[2]) - Number(m[1]) };
  m = stdout.match(/gates=(\d+)\/(\d+)\s+PASS/);
  if (m) return { total: Number(m[2]), passed: Number(m[1]), failed: Number(m[2]) - Number(m[1]) };
  m = stdout.match(/checks=(\d+)\/(\d+)\s+PASS/);
  if (m) return { total: Number(m[2]), passed: Number(m[1]), failed: Number(m[2]) - Number(m[1]) };
  return { total: 1, passed: rc === 0 ? 1 : 0, failed: rc === 0 ? 0 : 1 };
}

function jsLegArgs(leg, target) {
  const full = join(target, leg.module);
  if (leg.argForm === "positional") return [full, target];
  return [full, "--target", target];
}

function blockingLegArgs(leg, target, inputs) {
  const full = join(target, leg.module);
  const args = [full, "--target", target, "--gate", leg.gate];
  if (leg.gate === "plan_register_integrity") for (const p of inputs.planFiles) args.push("--plan", p);
  if (leg.gate === "persona_discovery_fields" && inputs.personasFile) args.push("--personas", inputs.personasFile);
  return args;
}

// The DV-041 internal legs, run in-process by the runner.
async function runInternalLeg(leg, target, timeoutMs) {
  const t0 = Date.now();
  if (leg.id === "dv041:server-compile") {
    const tscBin = join(target, "node_modules", ".bin", "tsc");
    const srvTsconfig = join(target, "server", "tsconfig.json");
    const compiledRouter = join(target, "server", "dist", "server", "src", "router.js");
    const compiledApi = join(target, "server", "dist", "api", "index.js");
    let ok = false;
    let summary = "";
    if (existsSync(tscBin) && existsSync(srvTsconfig)) {
      const r = await runBounded(tscBin, ["-p", srvTsconfig, "--noEmit"], target, timeoutMs);
      ok = !r.timedOut && r.rc === 0;
      summary = ok
        ? "tsc -p server/tsconfig.json --noEmit PASS"
        : r.timedOut
          ? `tsc exceeded the per-leg timeout (${timeoutMs}ms)`
          : (r.stderr || r.stdout || "tsc failed").trim().split("\n")[0].slice(0, 140);
    } else if (existsSync(compiledRouter) && existsSync(compiledApi)) {
      const r1 = await runBounded(process.execPath, ["--check", compiledRouter], target, timeoutMs);
      const r2 = await runBounded(process.execPath, ["--check", compiledApi], target, timeoutMs);
      ok = r1.rc === 0 && r2.rc === 0;
      summary = ok
        ? "compiled server/dist syntax check PASS (no node_modules)"
        : "compiled server/dist syntax check FAIL";
    } else {
      summary = "missing server/tsconfig.json and compiled server/dist outputs";
    }
    return {
      name: leg.id, family: leg.family, kind: "internal",
      status: ok ? "PASS" : "FAIL", rc: ok ? 0 : 1, ms: Date.now() - t0,
      errors: ok ? 0 : 1, notices: 0,
      subchecks_total: 1, subchecks_passed: ok ? 1 : 0, subchecks_failed: ok ? 0 : 1,
      summary,
    };
  }
  // dv041:zero-byte-source: a zero-byte source file is a truncated
  // write, not an empty module. __init__.py is exempt.
  const zeroBytes = [];
  const srcExts = [".ts", ".tsx", ".js", ".mjs", ".css", ".py"];
  for (const d of ["src", "server/src", "api", "tools", "scripts"]) {
    const fullDir = join(target, d);
    if (!existsSync(fullDir)) continue;
    for (const ext of srcExts) {
      for (const f of listFilesRecursive(fullDir, ext)) {
        if (statSync(f).size === 0 && !f.endsWith("__init__.py")) {
          zeroBytes.push(relative(target, f).replace(/\\/g, "/"));
        }
      }
    }
  }
  const ok = zeroBytes.length === 0;
  return {
    name: leg.id, family: leg.family, kind: "internal",
    status: ok ? "PASS" : "FAIL", rc: ok ? 0 : 1, ms: Date.now() - t0,
    errors: zeroBytes.length, notices: 0,
    subchecks_total: 1, subchecks_passed: ok ? 1 : 0, subchecks_failed: ok ? 0 : 1,
    summary: ok
      ? "0 zero-byte source files across src/server/api/tools/scripts"
      : `zero-byte files: ${zeroBytes.slice(0, 5).join(", ")}`,
  };
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const target = resolve(opts.target);
  const inputs = { planFiles: opts.planFiles, personasFile: opts.personasFile };
  const startedAt = new Date().toISOString();
  const outPath = opts.jsonOut || join(target, "var", "gate-verdict.json");

  const face = {
    schema: "unified-gate-check",
    target: relative(target, target) || ".",
    discovery_mode: "registry",
    registry: "tools/gate/registry.mjs",
    generated_at: startedAt,
    complete: false,
    jobs: opts.jobs,
    leg_timeout_ms: opts.legTimeoutMs,
    preflight_checked: 0,
    preflight_failed: 0,
    preflight_failures: [],
    runners_run: 0,
    runners_passed: 0,
    runners_failed: 0,
    checks_total: 0,
    checks_passed: 0,
    checks_failed: 0,
    carried: [],
    verdict: "FAIL",
    results: [],
  };
  const writeFace = () => {
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, JSON.stringify(face, null, 2) + "\n");
  };

  // Phase 1: preflight. node --check over the gate's own .mjs
  // files only; a file that does not parse refuses the run.
  const gateDir = join(target, "tools", "gate");
  const gateFiles = listFilesRecursive(gateDir, ".mjs");
  const preflight = await runPool(
    gateFiles.map((f) => async () => {
      const r = await runBounded(process.execPath, ["--check", f], target, opts.legTimeoutMs);
      return {
        file: relative(target, f).replace(/\\/g, "/"),
        kind: "node--check",
        ok: !r.timedOut && r.rc === 0,
        detail: (r.stderr || "").trim().slice(0, 400),
      };
    }),
    opts.jobs,
  );
  face.preflight_checked = preflight.length;
  face.preflight_failures = preflight.filter((p) => !p.ok);
  face.preflight_failed = face.preflight_failures.length;
  if (face.preflight_failed > 0) {
    face.refused = true;
    face.complete = true;
    writeFace();
    console.error(
      `\nCHECK: REFUSED — ${face.preflight_failed} gate file(s) do not parse; no leg has run.`,
    );
    for (const f of face.preflight_failures) {
      console.error(`\n--- ${f.file} (${f.kind}) ---\n${f.detail}`);
    }
    console.error(
      "\nA gate file that does not parse is a defect in the gate itself: cure the file; do not route around the guard.",
    );
    process.exit(1);
  }
  console.log(`[preflight] ${face.preflight_checked}/${face.preflight_checked} gate files parse`);

  // Phase 2: assemble the registered legs, in registry order.
  const legRuns = []; // { leg, thunk } — thunk resolves to a result record
  const carried = [];
  const recordMissing = (leg, kind) => ({
    name: leg.id, family: leg.family, kind, status: "FAIL", rc: 1, ms: 0,
    errors: 1, notices: 0, subchecks_total: 1, subchecks_passed: 0, subchecks_failed: 1,
    summary: "MISSING required scanner",
  });
  const subprocessLeg = (leg, kind, args) => async () => {
    const full = join(target, leg.module);
    if (!existsSync(full)) return recordMissing(leg, kind);
    const r = await runBounded(process.execPath, args, target, opts.legTimeoutMs);
    const stdout = r.stdout.trim();
    const counts = extractCounts(stdout);
    const sub = extractSubchecks(leg.module, stdout, r.rc);
    const summary = r.timedOut
      ? `TIMEOUT after ${opts.legTimeoutMs}ms (leg killed; no verdict from the leg)`
      : (stdout.split("\n").find((l) => l.trim()) || r.stderr.trim().split("\n")[0] || r.spawnError || "").slice(0, 140);
    return {
      name: leg.id, family: leg.family, kind,
      status: !r.timedOut && r.rc === 0 ? "PASS" : "FAIL",
      rc: r.timedOut ? "TIMEOUT" : r.rc, ms: r.ms,
      errors: counts.errors, notices: counts.notices,
      subchecks_total: sub.total, subchecks_passed: sub.passed, subchecks_failed: sub.failed,
      summary,
    };
  };

  for (const leg of discoverJsLegs(target)) {
    legRuns.push(subprocessLeg(leg, "js", jsLegArgs(leg, target)));
  }
  for (const leg of CARRIED_PY_LEGS) {
    carried.push({
      name: leg.id, family: leg.family, kind: leg.kind, status: "CARRIED",
      reason: "carried Python leg; port todo named in the registry",
      port_todo: leg.port_todo || null,
    });
  }
  for (const leg of blockingLegs()) {
    if (leg.input_gated) {
      const supplied = leg.gate === "plan_register_integrity"
        ? inputs.planFiles.length > 0
        : Boolean(inputs.personasFile);
      if (!supplied) {
        carried.push({
          name: leg.id, family: leg.family, kind: leg.kind, status: "CARRIED",
          reason: `input-gated leg; runs when the runner is handed ${leg.input}`,
        });
        continue;
      }
    }
    legRuns.push(subprocessLeg(leg, "js", blockingLegArgs(leg, target, inputs)));
  }
  for (const leg of TARGET_LEGS) {
    if (!opts.recordsTarget) {
      carried.push({
        name: leg.id, family: leg.family, kind: leg.kind, status: "CARRIED",
        reason: `runs when the runner is handed ${leg.flag} <records-branch checkout>`,
      });
      continue;
    }
    legRuns.push(async () => {
      const full = join(target, leg.module);
      if (!existsSync(full)) return recordMissing(leg, leg.kind);
      const r = await runBounded(
        process.execPath,
        [full, "--target", opts.recordsTarget, "--target-kind", "records"],
        target,
        opts.legTimeoutMs,
      );
      const stdout = r.stdout.trim();
      const counts = extractCounts(stdout);
      const sub = extractSubchecks(leg.module, stdout, r.rc);
      return {
        name: leg.id, family: leg.family, kind: leg.kind,
        status: !r.timedOut && r.rc === 0 ? "PASS" : "FAIL",
        rc: r.timedOut ? "TIMEOUT" : r.rc, ms: r.ms,
        errors: counts.errors, notices: counts.notices,
        subchecks_total: sub.total, subchecks_passed: sub.passed, subchecks_failed: sub.failed,
        summary: (stdout.split("\n").find((l) => l.trim()) || "").slice(0, 140),
      };
    });
  }
  for (const leg of INTERNAL_LEGS) {
    legRuns.push(() => runInternalLeg(leg, target, opts.legTimeoutMs));
  }
  face.carried = carried;

  // Phase 3: run the legs in the bounded pool. Each verdict line
  // prints as its leg completes; the face is rewritten after each
  // completed leg with the results in registry order.
  const completed = new Array(legRuns.length).fill(null);
  const refreshFace = () => {
    const done = completed.filter(Boolean);
    face.results = done;
    face.runners_run = done.length;
    face.runners_passed = done.filter((r) => r.status === "PASS").length;
    face.runners_failed = face.runners_run - face.runners_passed;
    face.checks_total = done.reduce((a, r) => a + r.subchecks_total, 0);
    face.checks_passed = done.reduce((a, r) => a + r.subchecks_passed, 0);
    face.checks_failed = done.reduce((a, r) => a + r.subchecks_failed, 0);
    face.verdict = face.complete && face.runners_failed === 0 && face.checks_failed === 0
      ? "PASS"
      : "FAIL";
    writeFace();
  };
  writeFace();
  await runPool(legRuns, opts.jobs, (rec, i) => {
    completed[i] = rec;
    console.log(`  [${rec.status}] ${rec.name} (${rec.ms}ms): ${rec.summary}`);
    refreshFace();
  });

  face.complete = true;
  refreshFace();
  console.log(
    `[${face.verdict}] unified-gate-check: preflight=${face.preflight_checked}/${face.preflight_checked} runners=${face.runners_passed}/${face.runners_run} checks=${face.checks_passed}/${face.checks_total} mode=registry jobs=${opts.jobs}`,
  );
  for (const c of carried) {
    console.log(`  [CARRIED] ${c.name}: ${c.reason}${c.port_todo ? ` (port: ${c.port_todo})` : ""}`);
  }
  process.exit(face.verdict === "PASS" ? 0 : 1);
}

main();
