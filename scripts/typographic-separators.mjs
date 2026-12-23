#!/usr/bin/env node
/**
 * Canonical UI-BAN-EMDASH-MIDDOT-PIPE scanner (single source of truth).
 * Enforces zero U+2014 (em_dash), U+2013 (en_dash), U+00B7 (middot),
 * U+2022 (bullet), and U+007C (pipe separator) across source, packs,
 * and built dist/ output. Fails closed when files_scanned === 0.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const BANNED_NON_PIPE = [
  { name: "em_dash", code: "U+2014", ch: "\u2014" },
  { name: "en_dash", code: "U+2013", ch: "\u2013" },
  { name: "middot", code: "U+00B7", ch: "\u00B7" },
  { name: "bullet", code: "U+2022", ch: "\u2022" },
];

const IGNORE_DIRS = new Set([
  ".git",
  "node_modules",
  "downloads",
  "__pycache__",
  "dist-ssr",
  "server",
]);

const CODE_EXTS = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".css", ".html"]);
const PACK_EXTS = new Set([".json", ".svg"]);

const IGNORE_PIPE_FILES = new Set([
  "src/themes/g-c4-unified/io/ioMatcher.ts",
]);

const IGNORE_PIPE_PATTERNS = [
  /\.join\(\s*["']\|["']\s*\)/,
  /\|\|/,
  /\|=/,
  /new RegExp\(/,
  /\.replace\(/,
  /\.match\(/,
  /\.test\(/,
  /^\|\s*["'\w][\w\s-]*["']?;?$/,
  /\b(?:Extract|Exclude|Promise|Array|Record|Set|Map|Partial|Pick|Omit|useState|useMemo|useRef)<[^>]*\|/,
  /\bas\s+[^)>]*\|/,
  /:\s*(?:readonly\s+)?["'\\.\w<>[\]]+\s*\|\s*["'\\.\w<>[\]]+/,
  /\bconst\s+\w+\s*:\s*["'\\.\w<>[\]]+\s*\|\s*["'\\.\w<>[\]]+/,
  /\s\|\s*(?:undefined|null)\s*;?$/,
  /^\s*(?:readonly\s+)?\w+\??:\s*["'./\w<>[\]-]+\s*\|\s*["'./\w<>[\]-]+/,
];

function buildCommentMask(text, ext) {
  const n = text.length;
  const mask = new Uint8Array(n);
  if (ext === ".json") return mask;

  if (ext === ".html" || ext === ".svg") {
    let i = 0;
    while (i < n) {
      if (text.startsWith("<!--", i)) {
        const end = text.indexOf("-->", i + 4);
        const stop = end === -1 ? n : end + 3;
        for (let k = i; k < stop; k += 1) mask[k] = 1;
        i = stop;
      } else {
        i += 1;
      }
    }
    return mask;
  }

  let i = 0;
  let inBlock = false;
  let inLine = false;
  let inStr = null;
  while (i < n) {
    const ch = text[i];
    const next = text[i + 1];
    if (inBlock) {
      mask[i] = 1;
      if (ch === "*" && next === "/") {
        mask[i + 1] = 1;
        inBlock = false;
        i += 2;
        continue;
      }
      i += 1;
      continue;
    }
    if (inLine) {
      if (ch === "\n") inLine = false;
      else mask[i] = 1;
      i += 1;
      continue;
    }
    if (inStr) {
      if (ch === "\\") {
        i += 2;
        continue;
      }
      if (ch === inStr) inStr = null;
      i += 1;
      continue;
    }
    if (ext === ".css") {
      if (ch === "/" && next === "*") {
        mask[i] = 1;
        mask[i + 1] = 1;
        inBlock = true;
        i += 2;
        continue;
      }
      if (ch === "'" || ch === '"') inStr = ch;
      i += 1;
      continue;
    }
    if (ch === "/" && next === "*") {
      mask[i] = 1;
      mask[i + 1] = 1;
      inBlock = true;
      i += 2;
      continue;
    }
    if (ch === "/" && next === "/") {
      const prev = i > 0 ? text[i - 1] : "";
      if (prev !== ":") {
        mask[i] = 1;
        mask[i + 1] = 1;
        inLine = true;
        i += 2;
        continue;
      }
    }
    if (ch === "'" || ch === '"' || ch === "`") inStr = ch;
    i += 1;
  }
  return mask;
}

function collectFiles(targetPath) {
  const out = [];
  if (!fs.existsSync(targetPath)) return out;
  const st = fs.statSync(targetPath);
  if (st.isFile()) {
    return [targetPath];
  }

  function walk(dir, exts) {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        if (IGNORE_DIRS.has(entry.name)) continue;
        walk(path.join(dir, entry.name), exts);
      } else if (entry.isFile()) {
        const ext = path.extname(entry.name).toLowerCase();
        if (exts.has(ext)) out.push(path.join(dir, entry.name));
      }
    }
  }

  const hasRepoLayout =
    fs.existsSync(path.join(targetPath, "src")) ||
    fs.existsSync(path.join(targetPath, "packs"));

  if (hasRepoLayout) {
    walk(path.join(targetPath, "src"), CODE_EXTS);
    walk(path.join(targetPath, "packs"), PACK_EXTS);
    walk(path.join(targetPath, "dist"), new Set([".html", ".js", ".css"]));
    walk(path.join(targetPath, "dist-hosted"), new Set([".html", ".js", ".css"]));
  } else {
    // Direct directory target (e.g. dist/, src/, or fixture dir)
    walk(targetPath, new Set([...CODE_EXTS, ...PACK_EXTS]));
  }
  return [...new Set(out)].sort();
}

function isPipeSeparatorHit(rel, ext, line, s) {
  if (ext === ".json" || ext === ".svg" || ext === ".css") return false;
  if (ext === ".html") return false; // checked separately via stripped visible HTML text
  if (IGNORE_PIPE_FILES.has(rel)) return false;
  if (
    !line.includes(" | ") &&
    !/\s\|\{/.test(line) &&
    !/\{"\s*\|/.test(line) &&
    !/>\s*\|\s*</.test(line) &&
    !/["'`]\|\s*/.test(line) &&
    !/\s*\|["'`]/.test(line)
  ) {
    return false;
  }
  if (s.startsWith("export type ") || s.startsWith("type ") || s.startsWith("interface ")) return false;
  if (s.startsWith("declare ")) return false;
  if (/\|\|/.test(s)) {
    const cleaned = s.replace(/\|\|/g, "");
    if (!cleaned.includes(" | ") && !/>\s*\|\s*</.test(cleaned)) return false;
  }
  if (IGNORE_PIPE_PATTERNS.some((rx) => rx.test(s))) return false;
  if (/=\s*[^"'`>]*\s\|\s[^"'`<]*;/.test(s) && !/["'`]/.test(s)) return false;
  if (/^\s*(?:const|let)\s+\w+\s*:\s*/.test(line) && !/["'`][^"'`]*\|[^"'`]*["'`]/.test(line)) return false;
  if (/^\s*export\s+function\s+/.test(line) || /^\s*function\s+/.test(line)) return false;
  if (/^\s*\w+\??:\s*/.test(line) && !/["'`][^"'`]*\s\|\s[^"'`]*["'`]/.test(line)) return false;
  return true;
}

export function scan(targetDir, { maxSamples = 40 } = {}) {
  const resolved = path.resolve(targetDir);
  const files = collectFiles(resolved);
  const counts = { em_dash: 0, en_dash: 0, middot: 0, bullet: 0, pipe: 0 };
  const commentCounts = { em_dash: 0, en_dash: 0, middot: 0, bullet: 0, pipe: 0 };
  const renderedHits = [];
  const commentHits = [];
  const fileStats = new Map();

  if (files.length === 0) {
    return {
      scanner: "typographic-separators",
      rule: "UI-BAN-EMDASH-MIDDOT-PIPE",
      banned: ["U+2014", "U+2013", "U+00B7", "U+2022", "U+007C"],
      verdict: "FAIL",
      vacuous: true,
      error: "vacuous_scan_zero_files",
      target: resolved,
      files_scanned: 0,
      errors: 1,
      counts,
      comment_hits: 0,
      comment_counts: commentCounts,
      sample_rendered_hits: [],
      sample_comment_hits: [],
    };
  }

  const baseForRel = fs.statSync(resolved).isDirectory() ? resolved : path.dirname(resolved);

  for (const filePath of files) {
    const rel = path.relative(baseForRel, filePath).replace(/\\/g, "/");
    const ext = path.extname(filePath).toLowerCase();
    const text = fs.readFileSync(filePath, "utf8");
    const isBuiltHtml = ext === ".html" && (rel.startsWith("dist/") || rel.startsWith("dist-hosted/") || text.length > 100000);

    const hasAnyBanned = BANNED_NON_PIPE.some((b) => text.includes(b.ch)) || text.includes("|");
    if (!hasAnyBanned) continue;

    if (isBuiltHtml) {
      // Check non-pipe banned codepoints across full built HTML (including bundled JS strings)
      for (const b of BANNED_NON_PIPE) {
        let idx = text.indexOf(b.ch);
        while (idx !== -1) {
          counts[b.name] += 1;
          if (renderedHits.length < maxSamples) {
            renderedHits.push({
              file: rel,
              line: 1,
              type: b.name,
              char: b.code,
              scope: "bundle",
              snippet: text.slice(Math.max(0, idx - 30), idx + 30).replace(/\s+/g, " "),
            });
          }
          idx = text.indexOf(b.ch, idx + 1);
        }
      }
      // Check visible HTML text outside <script>/<style>/<comment> for pipe separators
      const stripped = text
        .replace(/<script[\s\S]*?<\/script>/gi, " ")
        .replace(/<style[\s\S]*?<\/style>/gi, " ")
        .replace(/<!--[\s\S]*?-->/g, " ")
        .replace(/<[^>]+>/g, " ");
      if (stripped.includes(" | ")) {
        counts.pipe += 1;
        renderedHits.push({
          file: rel,
          line: 1,
          type: "pipe",
          char: "U+007C",
          scope: "rendered_html",
          snippet: stripped.slice(Math.max(0, stripped.indexOf(" | ") - 30), stripped.indexOf(" | ") + 30).trim(),
        });
      }
      continue;
    }

    const mask = buildCommentMask(text, ext);
    const lines = text.split(/\r?\n/);
    let offset = 0;

    for (let li = 0; li < lines.length; li += 1) {
      const line = lines[li];
      const s = line.trim();
      for (let ci = 0; ci < line.length; ci += 1) {
        const ch = line[ci];
        const b = BANNED_NON_PIPE.find((item) => item.ch === ch);
        if (!b) continue;
        const isComment = mask[offset + ci] === 1;
        const rec = {
          file: rel,
          line: li + 1,
          col: ci + 1,
          type: b.name,
          char: b.code,
          scope: isComment ? "comment" : "rendered",
          snippet: s.slice(0, 140),
        };
        if (isComment) {
          commentCounts[b.name] += 1;
          commentHits.push(rec);
        } else {
          counts[b.name] += 1;
          renderedHits.push(rec);
        }
        const st = fileStats.get(rel) || { file: rel, rendered: 0, comments: 0 };
        if (isComment) st.comments += 1;
        else st.rendered += 1;
        fileStats.set(rel, st);
      }

      if (isPipeSeparatorHit(rel, ext, line, s)) {
        const firstPipe = line.indexOf("|");
        const isComment = firstPipe >= 0 && mask[offset + firstPipe] === 1;
        if (!isComment) {
          counts.pipe += 1;
          renderedHits.push({
            file: rel,
            line: li + 1,
            type: "pipe",
            char: "U+007C",
            scope: "rendered",
            snippet: s.slice(0, 140),
          });
          const st = fileStats.get(rel) || { file: rel, rendered: 0, comments: 0 };
          st.rendered += 1;
          fileStats.set(rel, st);
        }
      }

      offset += line.length + (text[offset + line.length] === "\r" ? 2 : 1);
    }
  }

  const totalErrors = counts.em_dash + counts.en_dash + counts.middot + counts.bullet + counts.pipe;
  const totalComments =
    commentCounts.em_dash + commentCounts.en_dash + commentCounts.middot + commentCounts.bullet + commentCounts.pipe;

  return {
    scanner: "typographic-separators",
    rule: "UI-BAN-EMDASH-MIDDOT-PIPE",
    banned: ["U+2014", "U+2013", "U+00B7", "U+2022", "U+007C"],
    verdict: totalErrors === 0 ? "PASS" : "FAIL",
    vacuous: false,
    target: resolved,
    files_scanned: files.length,
    errors: totalErrors,
    counts,
    rendered_em_dash: counts.em_dash,
    rendered_en_dash: counts.en_dash,
    rendered_middot: counts.middot,
    rendered_bullet: counts.bullet,
    rendered_pipe: counts.pipe,
    comment_hits: totalComments,
    comment_counts: commentCounts,
    files_with_hits: fileStats.size,
    sample_rendered_hits: renderedHits.slice(0, maxSamples),
    sample_comment_hits: commentHits.slice(0, 15),
  };
}

export function scanSrc(repoRoot) {
  return scan(repoRoot);
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

function selfCheck() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "typographic-sep-"));
  try {
    // 1. Empty directory must fail closed (non-vacuous)
    const emptyDir = path.join(tmp, "empty");
    fs.mkdirSync(emptyDir, { recursive: true });
    const rEmpty = scan(emptyDir);
    assert(rEmpty.verdict === "FAIL" && rEmpty.vacuous === true && rEmpty.files_scanned === 0, "empty dir must fail closed");

    // 2. Clean fixture must PASS
    const cleanDir = path.join(tmp, "clean");
    fs.mkdirSync(path.join(cleanDir, "src", "ui"), { recursive: true });
    fs.writeFileSync(
      path.join(cleanDir, "src", "ui", "App.tsx"),
      "export const App = () => <div>Status: Ready, 12 items - OK</div>;\n"
    );
    const rClean = scan(cleanDir);
    assert(rClean.verdict === "PASS" && rClean.errors === 0 && rClean.files_scanned === 1, `clean failed: ${JSON.stringify(rClean)}`);

    // 3. Dirty fixture covering all 5 banned codepoints
    const dirtyDir = path.join(tmp, "dirty");
    fs.mkdirSync(path.join(dirtyDir, "src", "ui"), { recursive: true });
    fs.writeFileSync(
      path.join(dirtyDir, "src", "ui", "Dirty.tsx"),
      `export const Dirty = () => <p>A \u2014 B \u2013 C \u00B7 D \u2022 E | F</p>;\n`
    );
    const rDirty = scan(dirtyDir);
    assert(rDirty.verdict === "FAIL", "dirty expected FAIL");
    assert(rDirty.counts.em_dash === 1, "expected 1 em_dash");
    assert(rDirty.counts.en_dash === 1, "expected 1 en_dash");
    assert(rDirty.counts.middot === 1, "expected 1 middot");
    assert(rDirty.counts.bullet === 1, "expected 1 bullet");
    assert(rDirty.counts.pipe === 1, "expected 1 pipe");

    console.log("[PASS] typographic-separators --self-check (empty=FAIL/vacuous, clean=PASS/0, dirty=FAIL/5 [1 each])");
    return 0;
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));
if (isMain) {
  const args = process.argv.slice(2);
  if (args.includes("--self-check") || args.includes("--self-test")) {
    process.exit(selfCheck());
  }
  const tIdx = args.indexOf("--target");
  const target =
    tIdx >= 0 && args[tIdx + 1]
      ? args[tIdx + 1]
      : args.find((a) => !a.startsWith("-")) || process.cwd();
  const res = scan(target);
  console.log(JSON.stringify(res, null, 2));
  process.exit(res.verdict === "PASS" ? 0 : 1);
}
