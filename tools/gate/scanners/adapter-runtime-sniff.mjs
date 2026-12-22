#!/usr/bin/env node
/** Static boundary census for IP-1 / ASD-20261222-DV026.
 * Bans runtime location and URLSearchParams reads anywhere under src/adapters/. */
import fs from "fs";
import path from "path";

const args = process.argv.slice(2);
const targetIdx = args.indexOf("--target");
const rootDir = path.resolve(targetIdx >= 0 && args[targetIdx + 1] ? args[targetIdx + 1] : ".");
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
            file: path.relative(rootDir, full),
            line: lineOfIndex(clean, match.index),
            match: match[0].replace(/\s+/g, ""),
          });
        }
      }
    }
  }
}

walk(adaptersDir);

const report = {
  scanner: "adapter-runtime-sniff",
  rule: "ASD-20261222-DV026",
  scope: "src/adapters",
  verdict: findings.length === 0 ? "PASS" : "FAIL",
  files_scanned: filesScanned,
  errors: findings.length,
  findings,
};

console.log(JSON.stringify(report, null, 2));
if (findings.length > 0) {
  process.exit(1);
}
