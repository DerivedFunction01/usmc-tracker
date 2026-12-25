#!/usr/bin/env node
// Fail-closed repository portability and hygiene denylist scanner.
// Supports tracked structural rules (--rules) + untracked local literals denylist (--denylist / PORTABILITY_DENYLIST_PATH / .local/portability-denylist.json).
import { spawnSync } from "node:child_process";
import {
  existsSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, extname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const DEFAULT_STRUCTURAL = join(HERE, "repo-portability-denylist.json");
const SELF_PATH = fileURLToPath(import.meta.url);

function parseArgs(argv) {
  let target = resolve(HERE, "..", "..", "..");
  let denylistPath = "";
  let extraDenylistPath = "";
  let rulesPath = "";
  let selfCheck = false;
  let jsonMode = false;
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--target") {
      if (!argv[i + 1]) return { error: "Missing value for --target" };
      target = resolve(argv[++i]);
    } else if (a === "--denylist") {
      if (!argv[i + 1]) return { error: "Missing value for --denylist" };
      denylistPath = resolve(argv[++i]);
    } else if (a.startsWith("--denylist=")) {
      const val = a.slice("--denylist=".length);
      if (!val) return { error: "Empty value for --denylist" };
      denylistPath = resolve(val);
    } else if (a === "--extra-denylist") {
      if (!argv[i + 1]) return { error: "Missing value for --extra-denylist" };
      extraDenylistPath = resolve(argv[++i]);
    } else if (a.startsWith("--extra-denylist=")) {
      const val = a.slice("--extra-denylist=".length);
      if (!val) return { error: "Empty value for --extra-denylist" };
      extraDenylistPath = resolve(val);
    } else if (a === "--rules") {
      if (!argv[i + 1]) return { error: "Missing value for --rules" };
      rulesPath = resolve(argv[++i]);
    } else if (a.startsWith("--rules=")) {
      const val = a.slice("--rules=".length);
      if (!val) return { error: "Empty value for --rules" };
      rulesPath = resolve(val);
    } else if (a === "--self-check") {
      selfCheck = true;
    } else if (a === "--json") {
      jsonMode = true;
    } else if (!a.startsWith("-")) {
      target = resolve(a);
    } else {
      return { error: `Unknown argument: ${a}` };
    }
  }
  return { target, denylistPath, extraDenylistPath, rulesPath, selfCheck, jsonMode };
}

function loadDenylistFile(filePath, label) {
  if (!filePath || !existsSync(filePath)) {
    throw new Error(`${label} file missing or unreadable: ${filePath}`);
  }
  let stat;
  try {
    stat = statSync(filePath);
  } catch (err) {
    throw new Error(`Cannot stat ${label} file: ${err.message}`, { cause: err });
  }
  if (!stat.isFile() || stat.size === 0) {
    throw new Error(`${label} file is empty or not a regular file: ${filePath}`);
  }
  let raw;
  try {
    raw = readFileSync(filePath, "utf8");
  } catch (err) {
    throw new Error(`Failed reading ${label} file: ${err.message}`, { cause: err });
  }
  if (!raw.trim()) {
    throw new Error(`${label} file is blank: ${filePath}`);
  }
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    throw new Error(`Malformed JSON in ${label} file: ${err.message}`, { cause: err });
  }
  if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.rules)) {
    throw new Error(`${label} JSON must contain a non-empty 'rules' array`);
  }
  if (parsed.rules.length === 0) {
    throw new Error(`${label} 'rules' array is empty (fail-closed)`);
  }
  const compiled = [];
  for (let i = 0; i < parsed.rules.length; i += 1) {
    const r = parsed.rules[i];
    if (!r || typeof r.id !== "string" || !r.id.trim()) {
      throw new Error(`Rule at index ${i} in ${label} missing non-empty 'id'`);
    }
    if (typeof r.pattern !== "string" || !r.pattern.trim()) {
      throw new Error(`Rule '${r.id}' in ${label} missing non-empty 'pattern'`);
    }
    const flags = typeof r.flags === "string" ? r.flags.replace(/g/g, "") : "";
    let re;
    try {
      re = new RegExp(r.pattern, flags);
    } catch (err) {
      throw new Error(`Rule '${r.id}' in ${label} has invalid regex: ${err.message}`, { cause: err });
    }
    compiled.push({
      id: r.id,
      category: typeof r.category === "string" ? r.category : "uncategorized",
      message: typeof r.message === "string" ? r.message : "Denylist match",
      re,
    });
  }
  const maxFileBytes =
    typeof parsed.max_file_bytes === "number" && parsed.max_file_bytes > 0
      ? parsed.max_file_bytes
      : 2 * 1024 * 1024;
  const skipDirs = Array.isArray(parsed.skip_dirs) ? parsed.skip_dirs : [".git", "node_modules", "__pycache__"];
  const skipExts = Array.isArray(parsed.skip_extensions) ? parsed.skip_extensions.map((e) => e.toLowerCase()) : [];
  const scannerRuleFiles = Array.isArray(parsed.scanner_rule_files)
    ? parsed.scanner_rule_files.map((p) => String(p).replace(/\\/g, "/"))
    : [];
  return { compiled, maxFileBytes, skipDirs, skipExts, scannerRuleFiles };
}

function mergeConfigs(configs) {
  const compiled = [];
  const skipDirs = new Set([".git", "node_modules", "__pycache__"]);
  const skipExts = new Set();
  const scannerRuleFiles = new Set();
  let maxFileBytes = 2 * 1024 * 1024;
  for (const c of configs) {
    compiled.push(...c.compiled);
    for (const d of c.skipDirs) skipDirs.add(d);
    for (const e of c.skipExts) skipExts.add(e);
    for (const rf of c.scannerRuleFiles) scannerRuleFiles.add(rf);
    if (c.maxFileBytes > 0) maxFileBytes = Math.min(maxFileBytes, c.maxFileBytes);
  }
  return { compiled, maxFileBytes, skipDirs, skipExts, scannerRuleFiles };
}

function isLikelyBinary(buf) {
  const limit = Math.min(buf.length, 4096);
  for (let i = 0; i < limit; i += 1) {
    if (buf[i] === 0) return true;
  }
  return false;
}

function walkFiles(dir, skipDirs, skipExts, maxFileBytes, excludedAbs, stats, out) {
  let entries;
  try {
    entries = readdirSync(dir).sort();
  } catch (err) {
    stats.readErrors.push({ path: dir, error: err.message });
    return;
  }
  for (const name of entries) {
    const full = join(dir, name);
    let st;
    try {
      st = lstatSync(full);
    } catch (err) {
      stats.readErrors.push({ path: full, error: err.message });
      continue;
    }
    if (st.isSymbolicLink()) {
      stats.skippedSymlinks += 1;
      continue;
    }
    if (st.isDirectory()) {
      if (skipDirs.has(name)) {
        stats.skippedDirs += 1;
        continue;
      }
      walkFiles(full, skipDirs, skipExts, maxFileBytes, excludedAbs, stats, out);
      continue;
    }
    if (!st.isFile()) continue;
    if (excludedAbs.has(resolve(full))) {
      stats.skippedConfig += 1;
      continue;
    }
    if (skipExts.has(extname(name).toLowerCase())) {
      stats.skippedBinaryExt += 1;
      continue;
    }
    if (st.size > maxFileBytes) {
      stats.skippedSize += 1;
      continue;
    }
    out.push(full);
  }
}

function scanTarget(target, config, excludedFiles) {
  if (!existsSync(target) || !statSync(target).isDirectory()) {
    throw new Error(`Target directory does not exist: ${target}`);
  }
  const excludedAbs = new Set(excludedFiles.map((f) => resolve(f)));
  for (const rf of config.scannerRuleFiles) {
    excludedAbs.add(resolve(target, rf));
  }
  const stats = {
    scanned: 0,
    skippedDirs: 0,
    skippedSymlinks: 0,
    skippedConfig: 0,
    skippedBinaryExt: 0,
    skippedSize: 0,
    skippedBinaryContent: 0,
    readErrors: [],
  };
  const files = [];
  walkFiles(target, config.skipDirs, config.skipExts, config.maxFileBytes, excludedAbs, stats, files);
  const findings = [];
  for (const full of files) {
    let buf;
    try {
      buf = readFileSync(full);
    } catch (err) {
      stats.readErrors.push({ path: full, error: err.message });
      continue;
    }
    if (isLikelyBinary(buf)) {
      stats.skippedBinaryContent += 1;
      continue;
    }
    stats.scanned += 1;
    const text = buf.toString("utf8");
    const lines = text.split(/\r?\n/);
    const rel = relative(target, full).replace(/\\/g, "/");
    for (let idx = 0; idx < lines.length; idx += 1) {
      const line = lines[idx];
      for (const rule of config.compiled) {
        if (rule.re.test(line)) {
          findings.push({
            file: rel,
            line: idx + 1,
            rule_id: rule.id,
            category: rule.category,
            message: rule.message,
            snippet: line.trim().slice(0, 140),
          });
        }
      }
    }
  }
  return { stats, findings };
}

function runSub(args, envExtra = {}) {
  return spawnSync(process.execPath, [SELF_PATH, ...args], {
    encoding: "utf8",
    maxBuffer: 8 * 1024 * 1024,
    env: { ...process.env, ...envExtra },
  });
}

function runSelfCheck() {
  const scratch = mkdtempSync(join(tmpdir(), "rpd-check-"));
  const checks = [];
  try {
    const missingDenylist = join(scratch, "does-not-exist.json");
    const emptyDenylist = join(scratch, "empty.json");
    const malformedDenylist = join(scratch, "malformed.json");
    const fakeLocalDenylist = join(scratch, "local-test.json");
    writeFileSync(emptyDenylist, JSON.stringify({ schema: "test", rules: [] }), "utf8");
    writeFileSync(malformedDenylist, "{not-valid-json", "utf8");

    const fakeDriveId = "1FakeTestDriveId00000000000000000";
    writeFileSync(
      fakeLocalDenylist,
      JSON.stringify({
        schema: "repo-portability-denylist-v1",
        rules: [
          {
            id: "local-drive-id-test",
            category: "drive_id_literal",
            pattern: fakeDriveId,
            flags: "",
            message: "Fake test drive ID literal",
          },
        ],
      }),
      "utf8",
    );

    const dirtyDir = join(scratch, "dirty");
    const edgeDir = join(scratch, "edge");
    const cleanDir = join(scratch, "clean");
    mkdirSync(dirtyDir, { recursive: true });
    mkdirSync(edgeDir, { recursive: true });
    mkdirSync(cleanDir, { recursive: true });

    const tAi = Buffer.from("Z2VtaW5p", "base64").toString("utf8");
    const tVendor = Buffer.from("R29vZ2xl", "base64").toString("utf8");
    const tUrl = Buffer.from("aHR0cHM6Ly9kcml2ZS5nb29nbGUuY29tL2ZpbGUvZC8xMjM=", "base64").toString("utf8");
    const tPath = Buffer.from("LmdlbWluaS9zYW1wbGUv", "base64").toString("utf8");
    const tCursorIde = Buffer.from("Y3Vyc29yIGlkZQ==", "base64").toString("utf8");
    const tHost = Buffer.from("bXktZGVza3RvcC1hYjEyY2QzNA==", "base64").toString("utf8");
    const tWinD = Buffer.from("RDpcVXNlcnNcYWxpY2VcZmlsZS50eHQ=", "base64").toString("utf8");

    writeFileSync(
      join(dirtyDir, "sample.md"),
      [
        `assistant: ${tAi}`,
        `vendor: ${tVendor}`,
        `link: ${tUrl}`,
        `local: ${tPath}`,
        `ref: ${fakeDriveId}`,
      ].join("\n"),
      "utf8",
    );
    writeFileSync(
      join(edgeDir, "edge.md"),
      [
        `editor: ${tCursorIde}`,
        `host: ${tHost}`,
        `winpath: ${tWinD}`,
      ].join("\n"),
      "utf8",
    );
    writeFileSync(
      join(cleanDir, "note.md"),
      [
        "# Module Overview",
        "Pure relative repository documentation.",
        "cursor: pointer;",
        "className='bi-desktop-table'",
        "const [cursor, setCursor] = useState(0);",
      ].join("\n"),
      "utf8",
    );

    // 1. No denylist provided (no flag, no env, no .local/portability-denylist.json) -> strict rc=2
    const rUnprovided = runSub(["--target", cleanDir], { PORTABILITY_DENYLIST_PATH: "" });
    checks.push({
      id: "no-denylist-provided-fails-closed-rc2",
      ok: rUnprovided.status === 2,
      rc: rUnprovided.status,
    });

    // 2. Missing denylist -> strict rc=2
    const rMissing = runSub(["--target", cleanDir, "--denylist", missingDenylist], { PORTABILITY_DENYLIST_PATH: "" });
    checks.push({
      id: "missing-denylist-fails-closed-rc2",
      ok: rMissing.status === 2,
      rc: rMissing.status,
    });

    // 3. Empty denylist -> strict rc=2
    const rEmpty = runSub(["--target", cleanDir, "--denylist", emptyDenylist], { PORTABILITY_DENYLIST_PATH: "" });
    checks.push({
      id: "empty-denylist-fails-closed-rc2",
      ok: rEmpty.status === 2,
      rc: rEmpty.status,
    });

    // 4. Malformed denylist -> strict rc=2
    const rMalformed = runSub(["--target", cleanDir, "--denylist", malformedDenylist], { PORTABILITY_DENYLIST_PATH: "" });
    checks.push({
      id: "malformed-denylist-fails-closed-rc2",
      ok: rMalformed.status === 2,
      rc: rMalformed.status,
    });

    // 5. Dirty fixture with structural rules + untracked fake Drive ID -> rc=1
    const rDirty = runSub(
      ["--target", dirtyDir, "--rules", DEFAULT_STRUCTURAL, "--denylist", fakeLocalDenylist],
      { PORTABILITY_DENYLIST_PATH: "" },
    );
    checks.push({
      id: "dirty-drive-id-and-path-fixture-fails",
      ok:
        rDirty.status === 1 &&
        (rDirty.stdout || "").includes("ai-ref-01") &&
        (rDirty.stdout || "").includes("vendor-ref-01") &&
        (rDirty.stdout || "").includes("ext-ref-01") &&
        (rDirty.stdout || "").includes("path-ref-01") &&
        (rDirty.stdout || "").includes("local-drive-id-test"),
      rc: rDirty.status,
    });

    // 6. Edge-case bypass regressions -> rc=1
    const rEdge = runSub(["--target", edgeDir, "--denylist", DEFAULT_STRUCTURAL], { PORTABILITY_DENYLIST_PATH: "" });
    checks.push({
      id: "edge-bypass-regressions-caught",
      ok:
        rEdge.status === 1 &&
        (rEdge.stdout || "").includes("ai-ref-08") &&
        (rEdge.stdout || "").includes("hw-ref-05") &&
        (rEdge.stdout || "").includes("path-ref-06"),
      rc: rEdge.status,
    });

    // 7. Clean fixture with CSS cursor / bi-desktop-table -> rc=0
    const rClean = runSub(
      ["--target", cleanDir, "--rules", DEFAULT_STRUCTURAL, "--denylist", fakeLocalDenylist],
      { PORTABILITY_DENYLIST_PATH: "" },
    );
    checks.push({
      id: "clean-fixture-with-css-passes",
      ok: rClean.status === 0 && (rClean.stdout || "").includes("skipped_size="),
      rc: rClean.status,
    });
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }

  const passed = checks.filter((c) => c.ok).length;
  const total = checks.length;
  const ok = passed === total;
  console.log(`[${ok ? "PASS" : "FAIL"}] repo-portability-denylist --self-check | ${passed}/${total} PASS`);
  for (const c of checks) {
    console.log(`  [${c.ok ? "PASS" : "FAIL"}] ${c.id} (rc=${c.rc})`);
  }
  process.exit(ok ? 0 : 1);
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.error) {
    console.error(`[FAIL] repo-portability-denylist: ${args.error}`);
    process.exit(2);
  }
  if (args.selfCheck) {
    runSelfCheck();
    return;
  }

  const envPath = (process.env.PORTABILITY_DENYLIST_PATH || "").trim();
  const localDefault = join(args.target, ".local", "portability-denylist.json");
  let resolvedDenylist = args.denylistPath || (envPath ? resolve(envPath) : "");
  if (!resolvedDenylist && existsSync(localDefault)) {
    resolvedDenylist = localDefault;
  }
  if (!resolvedDenylist) {
    console.error(
      "[FAIL] repo-portability-denylist: No denylist provided (pass --denylist <file>, set PORTABILITY_DENYLIST_PATH, or provide .local/portability-denylist.json)",
    );
    process.exit(2);
  }

  const configs = [];
  const excludedFiles = [];
  try {
    if (args.rulesPath) {
      configs.push(loadDenylistFile(args.rulesPath, "rules"));
      excludedFiles.push(args.rulesPath);
    }
    configs.push(loadDenylistFile(resolvedDenylist, "denylist"));
    excludedFiles.push(resolvedDenylist);
    if (args.extraDenylistPath) {
      configs.push(loadDenylistFile(args.extraDenylistPath, "extra-denylist"));
      excludedFiles.push(args.extraDenylistPath);
    }
  } catch (err) {
    console.error(`[FAIL] repo-portability-denylist: ${err.message}`);
    process.exit(2);
  }

  const config = mergeConfigs(configs);
  let res;
  try {
    res = scanTarget(args.target, config, excludedFiles);
  } catch (err) {
    console.error(`[FAIL] repo-portability-denylist: ${err.message}`);
    process.exit(2);
  }
  const hasReadErrors = res.stats.readErrors.length > 0;
  const ok = res.findings.length === 0 && !hasReadErrors;
  if (args.jsonMode) {
    console.log(
      JSON.stringify(
        {
          schema: "repo-portability-denylist-result",
          verdict: ok ? "PASS" : "FAIL",
          rules_loaded: config.compiled.length,
          stats: res.stats,
          finding_count: res.findings.length,
          findings: res.findings,
        },
        null,
        2,
      ),
    );
  } else {
    console.log(
      `[${ok ? "PASS" : "FAIL"}] repo-portability-denylist: rules=${config.compiled.length} scanned=${res.stats.scanned} skipped_size=${res.stats.skippedSize} skipped_symlinks=${res.stats.skippedSymlinks} read_errors=${res.stats.readErrors.length} findings=${res.findings.length} ${ok ? "PASS" : "FAIL"}`,
    );
    for (const reErr of res.stats.readErrors.slice(0, 20)) {
      console.error(`  [READ ERROR] ${reErr.path}: ${reErr.error}`);
    }
    for (const f of res.findings.slice(0, 80)) {
      console.log(`  [${f.rule_id}] ${f.file}:${f.line} - ${f.message}: ${f.snippet}`);
    }
    if (res.findings.length > 80) {
      console.log(`  ... and ${res.findings.length - 80} more findings`);
    }
  }
  process.exit(ok ? 0 : 1);
}

main();
