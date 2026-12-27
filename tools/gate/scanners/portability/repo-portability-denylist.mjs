#!/usr/bin/env node
// Repository portability and hygiene denylist scanner (repo-local leg).
// Two judgements, two sources:
// - the tracked structural rules standing beside this file
//   (repo-portability-denylist.json; --rules selects another file), and
// - the provisioned personal literals on the canonical surface:
//   STARTER_DENYLIST_FILE wins and never falls back, else
//   var/config/denylist.txt in the target when present; no list,
//   no findings. Literal matching is the shared containment
//   semantics (case-insensitive), and literal findings never
//   print the literal or the line it stood on.
// A structural match whose text stands inside a string declared
// by an exception directive at its site (the canonical registry
// form, honored in the registry files only) does not convict.
// The retired private surfaces (--denylist, --extra-denylist,
// PORTABILITY_DENYLIST_PATH, .local/portability-denylist.json)
// fail loudly rather than being silently ignored.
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
import { EXCEPTION_FILES, parseLiterals } from "../portability.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const DEFAULT_STRUCTURAL = join(HERE, "repo-portability-denylist.json");
const SELF_PATH = fileURLToPath(import.meta.url);

const DENYLIST_ENV_VAR = "STARTER_DENYLIST_FILE";
const DEFAULT_DENYLIST_PATH = join("var", "config", "denylist.txt");
const RETIRED_ENV_VAR = "PORTABILITY_DENYLIST_PATH";
const RETIRED_LOCAL_PATH = join(".local", "portability-denylist.json");

// The exception directive marker, built from fragments as in
// the canonical scanner, so this file's own text never forms
// a directive under its own or the canonical leg's reading.
const EXCEPTION_MARKER = "portability" + "-exception:";
const EXCEPTION_DIRECTIVE_RE = new RegExp(
  EXCEPTION_MARKER.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*(\\S+)\\s+—\\s+(\\S.*)$",
);

function retiredArgError(flag) {
  return (
    `Retired argument ${flag}: this leg self-reads the canonical provisioning ` +
    `surface (${DENYLIST_ENV_VAR}, else var/config/denylist.txt); the tracked ` +
    `structural rules stand in the sibling repo-portability-denylist.json ` +
    `(select a rules file with --rules)`
  );
}

function parseArgs(argv) {
  let target = resolve(HERE, "..", "..", "..", "..");
  let rulesPath = "";
  let selfCheck = false;
  let jsonMode = false;
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--target") {
      if (!argv[i + 1]) return { error: "Missing value for --target" };
      target = resolve(argv[++i]);
    } else if (a === "--denylist" || a.startsWith("--denylist=")) {
      return { error: retiredArgError("--denylist") };
    } else if (a === "--extra-denylist" || a.startsWith("--extra-denylist=")) {
      return { error: retiredArgError("--extra-denylist") };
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
  return { target, rulesPath, selfCheck, jsonMode };
}

function loadRulesFile(filePath, label) {
  if (!filePath || !existsSync(filePath)) {
    throw new Error(`${label} file missing or unreadable: ${filePath}`);
  }
  let stat;
  try {
    stat = statSync(filePath);
  } catch (err) {
    throw new Error(`Cannot stat ${label} file: ${err.message}`);
  }
  if (!stat.isFile() || stat.size === 0) {
    throw new Error(`${label} file is empty or not a regular file: ${filePath}`);
  }
  let raw;
  try {
    raw = readFileSync(filePath, "utf8");
  } catch (err) {
    throw new Error(`Failed reading ${label} file: ${err.message}`);
  }
  if (!raw.trim()) {
    throw new Error(`${label} file is blank: ${filePath}`);
  }
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    throw new Error(`Malformed JSON in ${label} file: ${err.message}`);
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
      throw new Error(`Rule '${r.id}' in ${label} has invalid regex: ${err.message}`);
    }
    compiled.push({
      id: r.id,
      category: typeof r.category === "string" ? r.category : "uncategorized",
      message: typeof r.message === "string" ? r.message : "Denylist match",
      re,
      reG: new RegExp(r.pattern, flags.replace(/y/g, "") + "g"),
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

// The canonical provisioning resolution, mirrored from the
// canonical denylist leg: the env var wins and never falls
// back; else the var/config default when present; else no
// list. An unreadable provisioned file reads zero literals.
function resolveProvisionedFile(target) {
  const raw = process.env[DENYLIST_ENV_VAR];
  if (raw) return raw;
  const dflt = join(target, DEFAULT_DENYLIST_PATH);
  if (existsSync(dflt)) return dflt;
  return null;
}

function loadProvisionedLiterals(target) {
  const file = resolveProvisionedFile(target);
  if (file === null) return { literals: [], file: null };
  let lines;
  try {
    lines = readFileSync(file, "utf8").split(/\r?\n/);
  } catch {
    return { literals: [], file };
  }
  return { literals: parseLiterals(lines), file };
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

// The strings a file declares under the canonical exception
// form. Only registry files may declare; a directive standing
// anywhere else exempts nothing here (the canonical leg
// convicts that placement as its own finding).
function declaredExceptionsFor(rel, lines) {
  if (!EXCEPTION_FILES.includes(rel)) return new Set();
  const found = new Set();
  for (const line of lines) {
    const m = EXCEPTION_DIRECTIVE_RE.exec(line);
    if (m) found.add(m[1]);
  }
  return found;
}

function withinDeclared(line, declared, start, end) {
  for (const s of declared) {
    let i = line.indexOf(s);
    while (i !== -1) {
      if (start >= i && end <= i + s.length) return true;
      i = line.indexOf(s, i + 1);
    }
  }
  return false;
}

function scanTarget(target, config, excludedFiles, literals, literalsFile) {
  if (!existsSync(target) || !statSync(target).isDirectory()) {
    throw new Error(`Target directory does not exist: ${target}`);
  }
  const excludedAbs = new Set(excludedFiles.map((f) => resolve(f)));
  for (const rf of config.scannerRuleFiles) {
    excludedAbs.add(resolve(target, rf));
  }
  if (literalsFile !== null) {
    excludedAbs.add(resolve(literalsFile));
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
  const foldedLiterals = literals.map((lit) => lit.toLowerCase());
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
    const declared = declaredExceptionsFor(rel, lines);
    for (let idx = 0; idx < lines.length; idx += 1) {
      const line = lines[idx];
      for (const rule of config.compiled) {
        rule.reG.lastIndex = 0;
        let m;
        while ((m = rule.reG.exec(line)) !== null) {
          const start = m.index;
          const end = start + m[0].length;
          if (!(declared.size > 0 && withinDeclared(line, declared, start, end))) {
            findings.push({
              file: rel,
              line: idx + 1,
              rule_id: rule.id,
              category: rule.category,
              message: rule.message,
              snippet: line.trim().slice(0, 140),
            });
          }
          if (m[0].length === 0) rule.reG.lastIndex += 1;
        }
      }
      if (foldedLiterals.length > 0) {
        const folded = line.toLowerCase();
        if (foldedLiterals.some((lit) => folded.includes(lit))) {
          findings.push({
            file: rel,
            line: idx + 1,
            rule_id: "denylist/personal",
            category: "personal_denylist",
            message: "personal denylist literal present (content withheld)",
            snippet: "(content withheld)",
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
  // Every case runs with the provisioning environment cleared
  // unless the case itself sets it.
  const CLEAR_ENV = { [DENYLIST_ENV_VAR]: "", [RETIRED_ENV_VAR]: "" };
  try {
    const missingRules = join(scratch, "does-not-exist.json");
    const malformedRules = join(scratch, "malformed.json");
    writeFileSync(malformedRules, "{not-valid-json", "utf8");

    const tAi = Buffer.from("Z2VtaW5p", "base64").toString("utf8");
    const tVendor = Buffer.from("R29vZ2xl", "base64").toString("utf8");
    const tUrl = Buffer.from("aHR0cHM6Ly9kcml2ZS5nb29nbGUuY29tL2ZpbGUvZC8xMjM=", "base64").toString("utf8");
    const tPath = Buffer.from("LmdlbWluaS9zYW1wbGUv", "base64").toString("utf8");
    const tCursorIde = Buffer.from("Y3Vyc29yIGlkZQ==", "base64").toString("utf8");
    const tHost = Buffer.from("bXktZGVza3RvcC1hYjEyY2QzNA==", "base64").toString("utf8");
    const tWinD = Buffer.from("RDpcVXNlcnNcYWxpY2VcZmlsZS50eHQ=", "base64").toString("utf8");
    const tLiteral = Buffer.from("Wnhxd3YgVGVzdHBlcnNvbg==", "base64").toString("utf8");
    const tChrome = "/usr/bin/" + "goo" + "gle-chrome";
    const tGround = "a browser discovery candidate; system install locations are the mechanism";

    const dirtyDir = join(scratch, "dirty");
    const edgeDir = join(scratch, "edge");
    const cleanDir = join(scratch, "clean");
    const declaredDir = join(scratch, "declared");
    const bareDir = join(scratch, "bare");
    const misuseDir = join(scratch, "misuse");
    const litDir = join(scratch, "lit");
    const noFallbackDir = join(scratch, "nofallback");
    const defaultDir = join(scratch, "defaulted");
    const retiredLocalDir = join(scratch, "retiredlocal");
    for (const d of [dirtyDir, edgeDir, cleanDir, declaredDir, bareDir, misuseDir, litDir, noFallbackDir, defaultDir, retiredLocalDir]) {
      mkdirSync(d, { recursive: true });
    }

    writeFileSync(
      join(dirtyDir, "sample.md"),
      [
        `assistant: ${tAi}`,
        `vendor: ${tVendor}`,
        `link: ${tUrl}`,
        `local: ${tPath}`,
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

    // A registry file carrying its candidates with directives.
    const declaredFile = join(declaredDir, "tools", "gate", "capture-rendered.mjs");
    mkdirSync(dirname(declaredFile), { recursive: true });
    writeFileSync(
      declaredFile,
      [
        "const candidates = [",
        `  "${tChrome}", // ${EXCEPTION_MARKER} ${tChrome} — ${tGround}`,
        "];",
      ].join("\n"),
      "utf8",
    );
    // The same string with no declaration anywhere.
    writeFileSync(join(bareDir, "plain.txt"), `path: ${tChrome}\n`, "utf8");
    // A directive standing in a file the registry does not name.
    writeFileSync(
      join(misuseDir, "note.md"),
      [`${EXCEPTION_MARKER} ${tChrome} — ${tGround}`, `path: ${tChrome}`].join("\n"),
      "utf8",
    );

    // Provisioned-literal fixtures: the list stands outside the
    // scanned targets except where a case stands it inside one.
    const literalsFile = join(scratch, "literals.txt");
    writeFileSync(literalsFile, `${tLiteral}\n`, "utf8");
    writeFileSync(join(litDir, "note.md"), `ask ${tLiteral} about it\n`, "utf8");
    writeFileSync(join(noFallbackDir, "note.md"), `ask ${tLiteral} about it\n`, "utf8");
    mkdirSync(join(noFallbackDir, "var", "config"), { recursive: true });
    writeFileSync(join(noFallbackDir, "var", "config", "denylist.txt"), `${tLiteral}\n`, "utf8");
    writeFileSync(join(defaultDir, "note.md"), `ask ${tLiteral} about it\n`, "utf8");
    mkdirSync(join(defaultDir, "var", "config"), { recursive: true });
    writeFileSync(join(defaultDir, "var", "config", "denylist.txt"), `${tLiteral}\n`, "utf8");
    mkdirSync(join(retiredLocalDir, ".local"), { recursive: true });
    writeFileSync(join(retiredLocalDir, ".local", "portability-denylist.json"), "{}\n", "utf8");
    writeFileSync(join(retiredLocalDir, "note.md"), "plain text\n", "utf8");

    // 1. Unprovisioned clean tree -> PASS (no list, no findings)
    const rClean = runSub(["--target", cleanDir], CLEAR_ENV);
    checks.push({
      id: "unprovisioned-clean-passes",
      ok: rClean.status === 0 && (rClean.stdout || "").includes("skipped_size="),
      rc: rClean.status,
    });

    // 2. Dirty fixture under the structural rules alone -> rc=1
    const rDirty = runSub(["--target", dirtyDir], CLEAR_ENV);
    checks.push({
      id: "dirty-structural-fixture-fails",
      ok:
        rDirty.status === 1 &&
        (rDirty.stdout || "").includes("ai-ref-01") &&
        (rDirty.stdout || "").includes("vendor-ref-01") &&
        (rDirty.stdout || "").includes("ext-ref-01") &&
        (rDirty.stdout || "").includes("path-ref-01"),
      rc: rDirty.status,
    });

    // 3. Edge-case bypass regressions -> rc=1
    const rEdge = runSub(["--target", edgeDir], CLEAR_ENV);
    checks.push({
      id: "edge-bypass-regressions-caught",
      ok:
        rEdge.status === 1 &&
        (rEdge.stdout || "").includes("ai-ref-08") &&
        (rEdge.stdout || "").includes("hw-ref-05") &&
        (rEdge.stdout || "").includes("path-ref-06"),
      rc: rEdge.status,
    });

    // 4. A declared string in a registry file does not convict
    const rDeclared = runSub(["--target", declaredDir], CLEAR_ENV);
    checks.push({
      id: "declared-exception-honored",
      ok: rDeclared.status === 0 && !(rDeclared.stdout || "").includes("vendor-ref-01"),
      rc: rDeclared.status,
    });

    // 5. The same string with no declaration still convicts
    const rBare = runSub(["--target", bareDir], CLEAR_ENV);
    checks.push({
      id: "undeclared-vendor-string-convicts",
      ok: rBare.status === 1 && (rBare.stdout || "").includes("vendor-ref-01"),
      rc: rBare.status,
    });

    // 6. A directive in a non-registry file exempts nothing
    const rMisuse = runSub(["--target", misuseDir], CLEAR_ENV);
    checks.push({
      id: "directive-outside-registry-does-not-exempt",
      ok: rMisuse.status === 1 && (rMisuse.stdout || "").includes("vendor-ref-01"),
      rc: rMisuse.status,
    });

    // 7. Env-provisioned literals convict, content withheld
    const rLit = runSub(["--target", litDir], { ...CLEAR_ENV, [DENYLIST_ENV_VAR]: literalsFile });
    checks.push({
      id: "env-literals-convict-content-withheld",
      ok:
        rLit.status === 1 &&
        (rLit.stdout || "").includes("denylist/personal") &&
        !(rLit.stdout || "").includes(tLiteral) &&
        !(rLit.stderr || "").includes(tLiteral),
      rc: rLit.status,
    });

    // 8. Env set to an unreadable file never falls back to the default
    const rNoFallback = runSub(["--target", noFallbackDir], {
      ...CLEAR_ENV,
      [DENYLIST_ENV_VAR]: join(scratch, "missing-literals.txt"),
    });
    checks.push({
      id: "env-set-unreadable-no-fallback",
      ok: rNoFallback.status === 0,
      rc: rNoFallback.status,
    });

    // 9. The var/config default provisions when the env is unset,
    //    and the list itself is never scanned
    const rDefault = runSub(["--target", defaultDir], CLEAR_ENV);
    checks.push({
      id: "default-path-provisions-list-not-scanned",
      ok:
        rDefault.status === 1 &&
        (rDefault.stdout || "").includes("denylist/personal") &&
        !(rDefault.stdout || "").includes("var/config/denylist.txt:"),
      rc: rDefault.status,
    });

    // 10. Retired flag fails loudly
    const rRetiredFlag = runSub(["--target", cleanDir, "--denylist", literalsFile], CLEAR_ENV);
    checks.push({
      id: "retired-denylist-flag-fails-loud",
      ok: rRetiredFlag.status === 2 && (rRetiredFlag.stderr || "").includes("Retired argument --denylist"),
      rc: rRetiredFlag.status,
    });

    // 11. Retired extra flag fails loudly
    const rRetiredExtra = runSub(["--target", cleanDir, "--extra-denylist", literalsFile], CLEAR_ENV);
    checks.push({
      id: "retired-extra-denylist-flag-fails-loud",
      ok: rRetiredExtra.status === 2 && (rRetiredExtra.stderr || "").includes("Retired argument --extra-denylist"),
      rc: rRetiredExtra.status,
    });

    // 12. Retired env surface fails loudly
    const rRetiredEnv = runSub(["--target", cleanDir], { ...CLEAR_ENV, [RETIRED_ENV_VAR]: literalsFile });
    checks.push({
      id: "retired-env-fails-loud",
      ok: rRetiredEnv.status === 2 && (rRetiredEnv.stderr || "").includes("Retired provisioning surface"),
      rc: rRetiredEnv.status,
    });

    // 13. A standing retired local file fails loudly
    const rRetiredLocal = runSub(["--target", retiredLocalDir], CLEAR_ENV);
    checks.push({
      id: "retired-local-file-fails-loud",
      ok: rRetiredLocal.status === 2 && (rRetiredLocal.stderr || "").includes("Retired provisioning surface"),
      rc: rRetiredLocal.status,
    });

    // 14. Missing rules file fails closed
    const rMissingRules = runSub(["--target", cleanDir, "--rules", missingRules], CLEAR_ENV);
    checks.push({
      id: "missing-rules-fails-closed-rc2",
      ok: rMissingRules.status === 2,
      rc: rMissingRules.status,
    });

    // 15. Malformed rules file fails closed
    const rMalformedRules = runSub(["--target", cleanDir, "--rules", malformedRules], CLEAR_ENV);
    checks.push({
      id: "malformed-rules-fails-closed-rc2",
      ok: rMalformedRules.status === 2,
      rc: rMalformedRules.status,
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

  const retiredEnv = (process.env[RETIRED_ENV_VAR] || "").trim();
  if (retiredEnv) {
    console.error(
      `[FAIL] repo-portability-denylist: Retired provisioning surface: ${RETIRED_ENV_VAR} is set; ` +
        `this leg self-reads the canonical surface (${DENYLIST_ENV_VAR}, else var/config/denylist.txt)`,
    );
    process.exit(2);
  }
  const retiredLocal = join(args.target, RETIRED_LOCAL_PATH);
  if (existsSync(retiredLocal)) {
    console.error(
      `[FAIL] repo-portability-denylist: Retired provisioning surface: ${RETIRED_LOCAL_PATH} stands in the target; ` +
        `provision the literals as plain text lines on the canonical surface ` +
        `(${DENYLIST_ENV_VAR}, else var/config/denylist.txt)`,
    );
    process.exit(2);
  }

  const rulesPath = args.rulesPath || DEFAULT_STRUCTURAL;
  let config;
  try {
    config = mergeConfigs([loadRulesFile(rulesPath, "rules")]);
  } catch (err) {
    console.error(`[FAIL] repo-portability-denylist: ${err.message}`);
    process.exit(2);
  }

  const { literals, file: literalsFile } = loadProvisionedLiterals(args.target);
  let res;
  try {
    res = scanTarget(args.target, config, [rulesPath], literals, literalsFile);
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
          literals_loaded: literals.length,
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
      `[${ok ? "PASS" : "FAIL"}] repo-portability-denylist: rules=${config.compiled.length} literals=${literals.length} scanned=${res.stats.scanned} skipped_size=${res.stats.skippedSize} skipped_symlinks=${res.stats.skippedSymlinks} read_errors=${res.stats.readErrors.length} findings=${res.findings.length} ${ok ? "PASS" : "FAIL"}`,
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
