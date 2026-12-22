#!/usr/bin/env node
/**
 * Enforce 0 em-dash, en-dash, middot, and pipe separators in rendered UI text.
 * Excludes TS union types, ||, bitwise |, regex literals, and ioMatcher.ts input parsing.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, extname } from "node:path";

const BANNED = [
  { name: "em_dash", ch: "\u2014" },
  { name: "en_dash", ch: "\u2013" },
  { name: "middot", ch: "\u00b7" },
  { name: "bullet", ch: "\u2022" },
  { name: "pipe", ch: "|" },
];

const IGNORE_PIPE_FILES = new Set([
  "src/themes/g-c4-unified/io/ioMatcher.ts", // parses user-pasted pipe-delimited TSV
]);

const IGNORE_PIPE_PATTERNS = [
  /\.join\(\s*["']\|["']\s*\)/,      // regex alternation join("|")
  /\|\|/,                             // logical OR
  /\|=/,                              // bitwise OR assign
  /new RegExp\(/,                     // regex literal builder
  /\.replace\(/,                      // regex replace
  /\.match\(/,                        // regex match
  /\.test\(/,                         // regex test
  /^\|\s*["'\w][\w\s-]*["']?;?$/,     // multiline TS union arm (e.g. | "home")
  /\b(?:Extract|Exclude|Promise|Array|Record|Set|Map|Partial|Pick|Omit|useState|useMemo|useRef)<[^>]*\|/,
  /\bas\s+[^)>]*\|/,                  // TS type assertion (as "a" | "b")
  /:\s*(?:readonly\s+)?["'\\.\w<>[\]]+\s*\|\s*["'\\.\w<>[\]]+/,
  /\bconst\s+\w+\s*:\s*["'\\.\w<>[\]]+\s*\|\s*["'\\.\w<>[\]]+/,
  /\s\|\s*(?:undefined|null)\s*;?$/,
  /^\s*(?:readonly\s+)?\w+\??:\s*["'\./\w<>\[\]-]+\s*\|\s*["'\./\w<>\[\]-]+/,
];

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) {
      if (name === "node_modules" || name === "dist" || name === ".git") continue;
      walk(full, out);
    } else {
      out.push(full);
    }
  }
  return out;
}

function scanJsonValue(val, rel, hits) {
  if (typeof val === "string") {
    for (const b of BANNED) {
      if (val.includes(b.ch)) {
        hits.push({ file: rel, line: 1, type: b.name, text: val.slice(0, 120) });
      }
    }
  } else if (Array.isArray(val)) {
    for (const v of val) scanJsonValue(v, rel, hits);
  } else if (val && typeof val === "object") {
    for (const v of Object.values(val)) scanJsonValue(v, rel, hits);
  }
}

export function scanSrc(repoRoot) {
  const srcDir = join(repoRoot, "src");
  const hits = [];
  const counts = { em_dash: 0, en_dash: 0, middot: 0, bullet: 0, pipe: 0 };

  for (const file of walk(srcDir)) {
    const rel = relative(repoRoot, file).replace(/\\/g, "/");
    const ext = extname(file);
    if (![".ts", ".tsx", ".js", ".jsx", ".json", ".html"].includes(ext)) continue;

    if (ext === ".json") {
      try {
        scanJsonValue(JSON.parse(readFileSync(file, "utf8")), rel, hits);
      } catch {
        // skip unparseable json
      }
      continue;
    }

    const lines = readFileSync(file, "utf8").split(/\r?\n/);
    let inBlockComment = false;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const s = line.trim();
      if (inBlockComment) {
        if (s.includes("*/")) inBlockComment = false;
        continue;
      }
      if (s.startsWith("/*")) {
        if (!s.includes("*/")) inBlockComment = true;
        continue;
      }
      if (s.startsWith("//") || s.startsWith("*")) continue;

      for (const b of BANNED.slice(0, 4)) {
        if (line.includes(b.ch)) {
          hits.push({ file: rel, line: i + 1, type: b.name, text: s.slice(0, 140) });
        }
      }

      if (IGNORE_PIPE_FILES.has(rel)) continue;
      if (!line.includes(" | ") && !/\s\|\{/.test(line) && !/\{"\s*\|/.test(line) && !/>\s*\|\s*</.test(line) && !/["'`]\|\s*/.test(line) && !/\s*\|["'`]/.test(line)) continue;
      if (s.startsWith("export type ") || s.startsWith("type ") || s.startsWith("interface ")) continue;
      if (s.startsWith("declare ")) continue;
      if (/\|\|/.test(s)) {
        const cleaned = s.replace(/\|\|/g, "");
        if (!cleaned.includes(" | ") && !/>\s*\|\s*</.test(cleaned)) continue;
      }
      if (IGNORE_PIPE_PATTERNS.some((rx) => rx.test(s))) continue;
      if (/=\s*[^"'`>]*\s\|\s[^"'`<]*;/.test(s) && !/["'`]/.test(s)) continue;
      if (/^\s*(?:const|let)\s+\w+\s*:\s*/.test(line) && !/["'`][^"'`]*\|[^"'`]*["'`]/.test(line)) continue;
      if (/^\s*export\s+function\s+/.test(line) || /^\s*function\s+/.test(line)) continue;
      if (/^\s*\w+\??:\s*/.test(line) && !/["'`][^"'`]*\s\|\s[^"'`]*["'`]/.test(line)) continue;

      hits.push({ file: rel, line: i + 1, type: "pipe", text: s.slice(0, 140) });
    }
  }

  for (const h of hits) counts[h.type]++;
  return { verdict: hits.length === 0 ? "PASS" : "FAIL", counts, hits };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const tIdx = args.indexOf("--target");
  const root = (tIdx >= 0 && args[tIdx + 1]) ? args[tIdx + 1] : (args.find((a) => !a.startsWith("-")) || process.cwd());
  const res = scanSrc(root);
  console.log(JSON.stringify(res, null, 2));
  process.exit(res.verdict === "PASS" ? 0 : 1);
}
