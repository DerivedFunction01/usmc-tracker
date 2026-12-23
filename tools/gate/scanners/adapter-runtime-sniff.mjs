#!/usr/bin/env node
/** Static boundary census for IP-1 / ASD-20261222-DV026.
 * Bans runtime location and URLSearchParams reads anywhere under src/adapters/. */
import fs from "fs";
import os from "os";
import path from "path";

const args = process.argv.slice(2);
function resolveTargetDir(argv) {
  for (const flag of ["--target", "--root"]) {
    const idx = argv.indexOf(flag);
    if (idx >= 0 && argv[idx + 1] && !argv[idx + 1].startsWith("-")) return argv[idx + 1];
  }
  const positional = argv.find((a) => !a.startsWith("-"));
  return positional || ".";
}
const rootDir = path.resolve(resolveTargetDir(args));
const adaptersDir = path.join(rootDir, "src", "adapters");

const PATTERNS = [
  { id: "RUNTIME-SNIFF-WINDOW-LOC", re: /\bwindow\s*\.\s*location\b/g },
  { id: "RUNTIME-SNIFF-DOC-LOC", re: /\bdocument\s*\.\s*location\b/g },
  { id: "RUNTIME-SNIFF-LOC-SEARCH", re: /\blocation\s*\.\s*search\b/g },
  { id: "RUNTIME-SNIFF-LOC-HASH", re: /\blocation\s*\.\s*hash\b/g },
  { id: "RUNTIME-SNIFF-URLSEARCHPARAMS", re: /\bURLSearchParams\b/g },
];

function stripComments(src) {
  return src
    .replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "))
    .replace(/\/\/[^\n]*/g, (m) => " ".repeat(m.length));
}

function lineOfIndex(text, idx) {
  let line = 1;
  for (let i = 0; i < idx; i += 1) {
    if (text.charCodeAt(i) === 10) line += 1;
  }
  return line;
}

function scanRoot(targetRoot) {
  const targetAdapters = path.join(targetRoot, "src", "adapters");
  const findings = [];
  let filesScanned = 0;

  function walk(dir) {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name === "node_modules" || entry.name === "dist") continue;
        walk(full);
      } else if (/\.(ts|tsx|js|jsx|mjs|cjs)$/.test(entry.name)) {
        filesScanned += 1;
        const raw = fs.readFileSync(full, "utf8");
        const clean = stripComments(raw);
        for (const p of PATTERNS) {
          p.re.lastIndex = 0;
          let match;
          while ((match = p.re.exec(clean)) !== null) {
            findings.push({
              rule: p.id,
              file: path.relative(targetRoot, full).replace(/\\/g, "/"),
              line: lineOfIndex(clean, match.index),
              match: match[0].replace(/\s+/g, ""),
            });
          }
        }
      }
    }
  }

  walk(targetAdapters);

  return {
    scanner: "adapter-runtime-sniff",
    rule: "ASD-20261222-DV026",
    scope: "src/adapters",
    verdict: filesScanned > 0 && findings.length === 0 ? "PASS" : "FAIL",
    files_scanned: filesScanned,
    fail_closed_zero_files: filesScanned === 0,
    errors: findings.length + (filesScanned === 0 ? 1 : 0),
    findings: filesScanned === 0
      ? [...findings, { rule: "RUNTIME-SNIFF-000", file: path.relative(targetRoot, targetAdapters) || "src/adapters", line: 0, match: "FAIL_CLOSED: 0 files scanned" }]
      : findings,
  };
}

function runSelfCheck() {
  const td = fs.mkdtempSync(path.join(os.tmpdir(), "adapter-sniff-check-"));
  const checks = {};
  try {
    // 1. Fail-closed on 0 adapter files.
    const emptyDir = path.join(td, "empty");
    fs.mkdirSync(path.join(emptyDir, "src", "adapters"), { recursive: true });
    const emptyRes = scanRoot(emptyDir);
    checks.fail_closed_zero_files = emptyRes.verdict === "FAIL" && emptyRes.fail_closed_zero_files === true;

    // 2. Clean adapter fixture passes (comments mentioning banned APIs are ignored).
    const cleanDir = path.join(td, "clean");
    fs.mkdirSync(path.join(cleanDir, "src", "adapters"), { recursive: true });
    fs.writeFileSync(
      path.join(cleanDir, "src", "adapters", "clean.ts"),
      "// window.location is banned here\n/* URLSearchParams also banned */\nexport const mode = 'offline';\n"
    );
    const cleanRes = scanRoot(cleanDir);
    checks.clean_adapter_passes = cleanRes.verdict === "PASS" && cleanRes.files_scanned === 1 && cleanRes.errors === 0;

    // 3. Seeded dirty adapter catches all 5 runtime sniff patterns.
    const dirtyDir = path.join(td, "dirty");
    fs.mkdirSync(path.join(dirtyDir, "src", "adapters"), { recursive: true });
    fs.writeFileSync(
      path.join(dirtyDir, "src", "adapters", "dirty.ts"),
      [
        "export const a = window.location.href;",
        "export const b = document.location.pathname;",
        "export const c = location.search;",
        "export const d = location.hash;",
        "export const e = new URLSearchParams();",
      ].join("\n") + "\n"
    );
    const dirtyRes = scanRoot(dirtyDir);
    const caughtRules = new Set(dirtyRes.findings.map((f) => f.rule));
    checks.dirty_adapter_fails = dirtyRes.verdict === "FAIL";
    checks.catches_window_location = caughtRules.has("RUNTIME-SNIFF-WINDOW-LOC");
    checks.catches_document_location = caughtRules.has("RUNTIME-SNIFF-DOC-LOC");
    checks.catches_location_search = caughtRules.has("RUNTIME-SNIFF-LOC-SEARCH");
    checks.catches_location_hash = caughtRules.has("RUNTIME-SNIFF-LOC-HASH");
    checks.catches_urlsearchparams = caughtRules.has("RUNTIME-SNIFF-URLSEARCHPARAMS");

    const allOk = Object.values(checks).every(Boolean);
    return { scanner: "adapter-runtime-sniff", mode: "self-check", verdict: allOk ? "PASS" : "FAIL", checks };
  } finally {
    fs.rmSync(td, { recursive: true, force: true });
  }
}

if (args.includes("--self-check") || args.includes("--self-test")) {
  const res = runSelfCheck();
  console.log(JSON.stringify(res, null, 2));
  process.exit(res.verdict === "PASS" ? 0 : 1);
}

const report = scanRoot(rootDir);
console.log(JSON.stringify(report, null, 2));
if (report.files_scanned === 0 || report.errors > 0) {
  process.exit(1);
}
