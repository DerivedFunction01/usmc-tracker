/**
 * Shared helpers for the JavaScript scanner suite (tools/gate/).
 *
 * Pure Node stdlib only. Zero third-party dependencies.
 * R6 compliance: populations and excluded-identifier sets are derived from
 * the tree or external provisioning files, never hardcoded here.
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import os from "node:os";
import { execFileSync } from "node:child_process";

export const SKIP_DIRS = new Set([
  ".git",
  "node_modules",
  "__pycache__",
  ".pytest_cache",
  ".mypy_cache",
  ".ruff_cache",
  "var",
]);

export function sha256Hex(buf) {
  return crypto.createHash("sha256").update(buf).digest("hex");
}

export function relPath(root, target) {
  return path.relative(root, target).split(path.sep).join("/");
}

export function walkFiles(base, suffixes = null) {
  if (!fs.existsSync(base)) return [];
  const out = [];
  function visit(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) =>
      a.name.localeCompare(b.name)
    );
    for (const ent of entries) {
      if (SKIP_DIRS.has(ent.name)) continue;
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) {
        visit(full);
      } else if (ent.isFile()) {
        if (!suffixes || suffixes.some((s) => ent.name.endsWith(s))) {
          out.push(full);
        }
      }
    }
  }
  visit(base);
  return out;
}

export function listTrackedFiles(root) {
  try {
    const stdout = execFileSync("git", ["-C", root, "ls-files"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });
    return stdout
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l.length > 0 && fs.existsSync(path.join(root, l)));
  } catch {
    return walkFiles(root).map((p) => relPath(root, p));
  }
}

export function stripComments(text) {
  let out = text.replace(/\/\*[\s\S]*?\*\//g, "");
  out = out.replace(/^\s*\/\/.*$/gm, "");
  out = out.replace(/(?<![/"'`])\/\/[^\n"'`]*/g, "");
  return out;
}

/**
 * R6: derive standing packs from packs/ directories containing manifest.json
 * (or packs/ directories when testing PACK-MANIFEST absence).
 */
export function discoverPackDirs(root) {
  const packsRoot = path.join(root, "packs");
  if (!fs.existsSync(packsRoot)) return [];
  return fs
    .readdirSync(packsRoot, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort((a, b) => a.localeCompare(b));
}

export function readJsonSafe(filePath) {
  try {
    return { ok: true, data: JSON.parse(fs.readFileSync(filePath, "utf8")) };
  } catch (err) {
    return { ok: false, error: String(err.message || err) };
  }
}

export function resolveProvisionedList({ envVar, defaultRelPath, root }) {
  const envVal = process.env[envVar];
  if (envVal !== undefined && envVal.length > 0) {
    const candidate = path.resolve(envVal);
    if (!fs.existsSync(candidate)) {
      return { ok: false, source: `${envVar}=${candidate}`, reason: "file_not_found", entries: [], filePath: candidate };
    }
    try {
      const raw = fs.readFileSync(candidate, "utf8");
      const entries = parseLineList(raw);
      if (entries.length === 0) {
        return { ok: false, source: `${envVar}=${candidate}`, reason: "empty_list", entries: [], filePath: candidate };
      }
      return { ok: true, source: `${envVar}=${candidate}`, entries, filePath: candidate };
    } catch {
      return { ok: false, source: `${envVar}=${candidate}`, reason: "unreadable", entries: [], filePath: candidate };
    }
  }
  const fallback = path.join(root, defaultRelPath);
  if (!fs.existsSync(fallback)) {
    return { ok: false, source: `${defaultRelPath}`, reason: "not_provisioned", entries: [], filePath: fallback };
  }
  try {
    const raw = fs.readFileSync(fallback, "utf8");
    const entries = parseLineList(raw);
    if (entries.length === 0) {
      return { ok: false, source: `${defaultRelPath}`, reason: "empty_list", entries: [], filePath: fallback };
    }
    return { ok: true, source: `${defaultRelPath}`, entries, filePath: fallback };
  } catch {
    return { ok: false, source: `${defaultRelPath}`, reason: "unreadable", entries: [], filePath: fallback };
  }
}

function parseLineList(raw) {
  return raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0 && !line.startsWith("#"));
}

export function makeFinding({ rule, path: filePath, line = null, severity = "error", category = null, detail = "" }) {
  return { rule, path: filePath, line, severity, category, detail };
}

export function formatResult({ name, population, findings, extra = {} }) {
  const errors = findings.filter((f) => f.severity === "error").length;
  const notices = findings.filter((f) => f.severity === "notice").length;
  const verdict = errors === 0 ? "PASS" : "FAIL";
  return { name, verdict, errors, notices, population, findings, ...extra };
}

export function printResult(res) {
  const popStr = Object.entries(res.population || {})
    .map(([k, v]) => `${k}=${v}`)
    .join(" ");
  console.log(`[${res.verdict}] ${res.name} | ${popStr} errors=${res.errors} notices=${res.notices}`);
  for (const f of res.findings) {
    const loc = f.line !== null && f.line !== undefined ? `${f.path}:${f.line}` : f.path;
    const cat = f.category ? ` category=${f.category}` : "";
    const det = f.detail ? `: ${f.detail}` : "";
    console.log(`  ${f.severity.toUpperCase()} [${f.rule}] ${loc}${cat}${det}`);
  }
}

export function withTempDir(prefix, fn) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  try {
    return fn(dir);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

export function writeFile(root, rel, content) {
  const full = path.join(root, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, "utf8");
  return full;
}

export function runScannerCli(moduleMeta, scanFn, selfTestFn) {
  const args = process.argv.slice(2);
  if (args.includes("--self-test")) {
    const ok = selfTestFn();
    console.log(`[${ok ? "PASS" : "FAIL"}] ${moduleMeta.name} --self-test`);
    process.exit(ok ? 0 : 1);
  }
  const targetIdx = args.indexOf("--target");
  const root = targetIdx >= 0 && args[targetIdx + 1]
    ? path.resolve(args[targetIdx + 1])
    : path.resolve(process.cwd());
  const res = scanFn(root);
  if (args.includes("--json")) {
    console.log(JSON.stringify(res, null, 2));
  } else {
    printResult(res);
  }
  process.exit(res.verdict === "PASS" ? 0 : 1);
}
