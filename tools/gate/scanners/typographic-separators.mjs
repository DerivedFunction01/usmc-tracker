#!/usr/bin/env node
// Typographic separator scanner.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, relative, resolve } from "node:path";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";

const SKIP_DIRS = new Set([
  "node_modules",
  ".git",
  "__pycache__",
  ".venv",
  "dist-ssr",
]);

const SCAN_ROOT_SUBDIRS = [
  "src",
  "packs",
  "public",
  "dist-hosted",
  "server",
  "shared",
  "router",
  "ui",
  "components",
];

const SCAN_EXTENSIONS = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
  ".cjs",
  ".css",
  ".html",
  ".svg",
  ".json",
]);

const BANNED_CHARS = [
  { name: "em_dash", ch: "\u2014" },
  { name: "en_dash", ch: "\u2013" },
  { name: "middot", ch: "\u00b7" },
  { name: "bullet", ch: "\u2022" },
];

// Build escape-detection regexes dynamically so this scanner never triggers itself.
const GLYPH_HACK_PATTERNS = [
  { name: "html_named_entity", rx: new RegExp("&(mdash|ndash|middot|bull);", "i") },
  { name: "html_decimal_entity", rx: new RegExp("&#(8212|8211|183|8226);", "i") },
  { name: "html_hex_entity", rx: new RegExp("&#x(2014|2013|00?b7|2022);", "i") },
  { name: "js_unicode_escape", rx: new RegExp("\\\\u(2014|2013|00b7|2022)\\b", "i") },
  { name: "js_unicode_brace_escape", rx: new RegExp("\\\\u\\{(2014|2013|00?b7|2022)\\}", "i") },
  { name: "js_hex_escape_middot", rx: new RegExp("\\\\x[bB]7\\b") },
  { name: "css_escape", rx: new RegExp("content\\s*:\\s*['\"][^'\"]*\\\\(2014|2013|00?b7|2022)", "i") },
  { name: "from_char_code", rx: new RegExp("fromCharCode\\([^)]*(8212|8211|183|8226|0x2014|0x2013|0x0?0b7|0x2022)", "i") },
];

const IGNORE_PIPE_FILES = new Set([
  "src/views/handoff/io/ioMatcher.ts", // parses user-pasted pipe-delimited TSV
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
  /^\s*(?:readonly\s+)?\w+\??:\s*["'./\w<>[\]-]+\s*\|\s*["'./\w<>[\]-]+/,
];

function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir).sort()) {
    const full = join(dir, name);
    let st;
    try {
      st = statSync(full);
    } catch {
      continue;
    }
    if (st.isDirectory()) {
      if (SKIP_DIRS.has(name)) continue;
      walk(full, out);
    } else if (st.isFile()) {
      out.push(full);
    }
  }
  return out;
}

function collectFiles(repoRoot) {
  const seen = new Set();
  const files = [];

  const addFile = (f) => {
    const norm = resolve(f);
    if (seen.has(norm)) return;
    if (!SCAN_EXTENSIONS.has(extname(norm).toLowerCase())) return;
    seen.add(norm);
    files.push(norm);
  };

  let foundSubdir = false;
  for (const sub of SCAN_ROOT_SUBDIRS) {
    const subDir = join(repoRoot, sub);
    if (existsSync(subDir) && statSync(subDir).isDirectory()) {
      foundSubdir = true;
      for (const f of walk(subDir)) addFile(f);
    }
  }

  // Always include top-level UI/code/HTML/CSS/SVG files in repoRoot.
  if (existsSync(repoRoot) && statSync(repoRoot).isDirectory()) {
    for (const name of readdirSync(repoRoot).sort()) {
      const full = join(repoRoot, name);
      try {
        if (statSync(full).isFile()) addFile(full);
      } catch {
        // skip unreadable entry
      }
    }
    // If no standard subdirs exist, scan the whole target directory directly.
    if (!foundSubdir) {
      for (const f of walk(repoRoot)) addFile(f);
    }
  }

  return files;
}

// Exact minified react-dom XML attribute-name regex fragment containing U+00B7 escape.
const REACT_DOM_XML_ATTR_REGEX_SNIPPET = "\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040";

function isDistHostedHtml(rel) {
  const norm = rel.replace(/\\/g, "/").toLowerCase();
  return norm.startsWith("dist-hosted/") && norm.endsWith(".html");
}

function checkGlyphHacks(line, rel, lineNo, hits) {
  const sanitized = isDistHostedHtml(rel) && line.includes(REACT_DOM_XML_ATTR_REGEX_SNIPPET)
    ? line.split(REACT_DOM_XML_ATTR_REGEX_SNIPPET).join("REACT_DOM_XML_ATTR")
    : line;
  for (const { name, rx } of GLYPH_HACK_PATTERNS) {
    if (rx.test(sanitized)) {
      hits.push({
        file: rel,
        line: lineNo,
        type: name,
        rule_id: "SEP-002",
        text: line.trim().slice(0, 140),
      });
    }
  }
}

// SEP-004 source-of-record reading, in the family of the blocking
// gate's FAKE-004 reading: a banned separator glyph that stands as
// carried source text is not an authored separator. Coverage is
// mechanical and narrow, one surface with its form:
//   a pack's plate text layer (packs/<pack>/assets/plates/text/
//   <name>.text_layer.json, and its dist-hosted mirror): the file
//   parses as a pdf-text-layer-v1 record, and the glyph stands inside
//   the record's carried page text, i.e. a string value under the
//   "full_text" key or a span's "str" key. Those strings are the
//   source page's own text as extracted from its native layer or read
//   by OCR: a printed arrow reads as an em dash, a printed table rule
//   as a pipe. A banned glyph anywhere else in that file (any other
//   key), in a text-layer path whose record declares any other
//   schema, or in any other file still convicts, and the SEP-002
//   escape-detection leg is never covered by the reading: an escape
//   sequence is an authored encoding, never source text.
const SOR_TEXT_LAYER_PATH_RE = /^(?:dist-hosted\/)?packs\/[^/]+\/assets\/plates\/text\/[^/]+\.text_layer\.json$/;
const SOR_TEXT_KEYS = new Set(["full_text", "str"]);

function scanJsonValue(val, rel, hits, sorHits = null, keyName = null) {
  if (typeof val === "string") {
    const asSourceText = sorHits !== null && keyName !== null && SOR_TEXT_KEYS.has(keyName);
    const sink = asSourceText ? sorHits : hits;
    const ruleId = asSourceText ? "SEP-004" : "SEP-001";
    for (const b of BANNED_CHARS) {
      if (val.includes(b.ch)) {
        sink.push({
          file: rel,
          line: 1,
          type: b.name,
          rule_id: ruleId,
          text: val.slice(0, 120),
        });
      }
    }
    if (val.includes(" | ")) {
      sink.push({
        file: rel,
        line: 1,
        type: "pipe",
        rule_id: ruleId,
        text: val.slice(0, 120),
      });
    }
    checkGlyphHacks(val, rel, 1, hits);
  } else if (Array.isArray(val)) {
    for (const v of val) scanJsonValue(v, rel, hits, sorHits, keyName);
  } else if (val && typeof val === "object") {
    for (const [k, v] of Object.entries(val)) scanJsonValue(v, rel, hits, sorHits, k);
  }
}

function isPipeViolation(line, s, ext, rel) {
  if (IGNORE_PIPE_FILES.has(rel)) return false;

  if (ext === ".svg" || ext === ".html") {
    return line.includes(" | ") || />\s*\|\s*</.test(line);
  }
  if (ext === ".css") {
    return /content\s*:\s*['"][^'"]*\|/.test(line);
  }

  // TS/JS/JSX/TSX/MJS/CJS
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

// Markdown leg, ported from the Python blocking scanner's
// check_markdown_separators (SEP-MD-001) when the typographic family
// resolved to this JS scanner as its canonical form: Markdown files
// are scanned for the banned separator characters and for the pipe
// separator in prose, skipping fenced code blocks and table rows.
export function scanMarkdown(repoRoot) {
  const root = resolve(repoRoot);
  const hits = [];
  const mdFiles = [];
  const mdRoots = [join(root, "docs"), root];
  const seen = new Set();
  for (const mdRoot of mdRoots) {
    if (!existsSync(mdRoot)) continue;
    const candidates = mdRoot === root
      ? readdirSync(root).filter((n) => n.toLowerCase().endsWith(".md")).map((n) => join(root, n))
      : walk(mdRoot).filter((f) => f.toLowerCase().endsWith(".md"));
    for (const f of candidates) {
      const norm = resolve(f);
      if (seen.has(norm)) continue;
      seen.add(norm);
      mdFiles.push(f);
    }
  }
  for (const file of mdFiles) {
    const rel = relative(root, file).replace(/\\/g, "/");
    const lines = readFileSync(file, "utf8").split(/\r?\n/);
    let inCodeFence = false;
    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i];
      if (line.trim().startsWith("```")) {
        inCodeFence = !inCodeFence;
        continue;
      }
      if (inCodeFence) continue;
      for (const b of BANNED_CHARS) {
        if (line.includes(b.ch)) {
          hits.push({ file: rel, line: i + 1, type: b.name, rule_id: "SEP-MD-001", text: line.trim().slice(0, 140) });
        }
      }
      const s = line.trim();
      const isTableRow = s.startsWith("|") && s.endsWith("|");
      // Inline code spans are code, not prose: a pipe inside backticks
      // (a union type, a command form) is not a prose separator.
      const proseOnly = s.replace(/`[^`]*`/g, "``");
      if (!isTableRow && proseOnly.includes(" | ")) {
        hits.push({ file: rel, line: i + 1, type: "pipe_prose", rule_id: "SEP-MD-001", text: s.slice(0, 140) });
      }
    }
  }
  return { files_scanned: mdFiles.length, hits };
}

export function scanSrc(repoRoot) {
  const root = resolve(repoRoot);
  const hits = [];
  const sorHits = [];
  const counts = {
    em_dash: 0,
    en_dash: 0,
    middot: 0,
    bullet: 0,
    pipe: 0,
  };

  if (!existsSync(root) || !statSync(root).isDirectory()) {
    return {
      verdict: "FAIL",
      error: "FAIL_CLOSED_TARGET_NOT_FOUND",
      files_scanned: 0,
      counts,
      hits: [
        {
          file: root,
          line: 0,
          type: "fail_closed",
          rule_id: "SEP-000",
          text: `Target directory does not exist: ${root}`,
        },
      ],
    };
  }

  const files = collectFiles(root);
  if (files.length === 0) {
    return {
      verdict: "FAIL",
      error: "FAIL_CLOSED_ZERO_FILES_SCANNED",
      files_scanned: 0,
      counts,
      hits: [
        {
          file: root,
          line: 0,
          type: "fail_closed",
          rule_id: "SEP-000",
          text: "Fail-closed: 0 files scanned for typographic separators.",
        },
      ],
    };
  }

  for (const file of files) {
    const rel = relative(root, file).replace(/\\/g, "/");
    const ext = extname(file).toLowerCase();

    if (ext === ".json") {
      try {
        const parsed = JSON.parse(readFileSync(file, "utf8"));
        const sorActive = SOR_TEXT_LAYER_PATH_RE.test(rel)
          && parsed !== null && typeof parsed === "object"
          && parsed.schema === "pdf-text-layer-v1";
        scanJsonValue(parsed, rel, hits, sorActive ? sorHits : null);
      } catch {
        // Fallback line scan for unparseable JSON
        const rawLines = readFileSync(file, "utf8").split(/\r?\n/);
        for (let i = 0; i < rawLines.length; i++) {
          for (const b of BANNED_CHARS) {
            if (rawLines[i].includes(b.ch)) {
              hits.push({ file: rel, line: i + 1, type: b.name, rule_id: "SEP-001", text: rawLines[i].trim().slice(0, 140) });
            }
          }
          if (rawLines[i].includes(" | ")) {
            hits.push({ file: rel, line: i + 1, type: "pipe", rule_id: "SEP-001", text: rawLines[i].trim().slice(0, 140) });
          }
          checkGlyphHacks(rawLines[i], rel, i + 1, hits);
        }
      }
      continue;
    }

    const lines = readFileSync(file, "utf8").split(/\r?\n/);
    let inBlockComment = false;
    let inHtmlComment = false;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const s = line.trim();

      if (ext === ".html" || ext === ".svg") {
        if (inHtmlComment) {
          if (s.includes("-->")) inHtmlComment = false;
          continue;
        }
        if (s.startsWith("<!--")) {
          if (!s.includes("-->")) inHtmlComment = true;
          continue;
        }
      } else {
        if (inBlockComment) {
          if (s.includes("*/")) inBlockComment = false;
          continue;
        }
        if (s.startsWith("/*")) {
          if (!s.includes("*/")) inBlockComment = true;
          continue;
        }
        if (s.startsWith("//") || s.startsWith("*")) continue;
      }

      for (const b of BANNED_CHARS) {
        if (line.includes(b.ch)) {
          hits.push({ file: rel, line: i + 1, type: b.name, rule_id: "SEP-001", text: s.slice(0, 140) });
        }
      }

      checkGlyphHacks(line, rel, i + 1, hits);

      if (isPipeViolation(line, s, ext, rel)) {
        hits.push({ file: rel, line: i + 1, type: "pipe", rule_id: "SEP-001", text: s.slice(0, 140) });
      }
    }
  }

  // Markdown leg (SEP-MD-001), the canonical form of the Python
  // blocking scanner's former markdown_separators gate.
  const md = scanMarkdown(root);
  for (const h of md.hits) hits.push(h);

  for (const h of hits) {
    counts[h.type] = (counts[h.type] || 0) + 1;
  }

  const sorCounts = {};
  for (const h of sorHits) {
    sorCounts[h.type] = (sorCounts[h.type] || 0) + 1;
  }

  return {
    verdict: hits.length === 0 ? "PASS" : "FAIL",
    files_scanned: files.length,
    md_files_scanned: md.files_scanned,
    counts,
    hits,
    sor_counts: sorCounts,
    sor_hits: sorHits,
  };
}

export function runSelfCheck() {
  const td = mkdtempSync(join(tmpdir(), "sep-scan-check-"));
  const checks = {};
  try {
    // 1. Fail-closed on 0 files.
    const emptyDir = join(td, "empty");
    mkdirSync(emptyDir);
    const emptyRes = scanSrc(emptyDir);
    checks.fail_closed_zero_files = emptyRes.verdict === "FAIL" && emptyRes.files_scanned === 0 && emptyRes.error === "FAIL_CLOSED_ZERO_FILES_SCANNED";

    // 2. Fail-closed on missing target.
    const missingRes = scanSrc(join(td, "does-not-exist"));
    checks.fail_closed_missing_dir = missingRes.verdict === "FAIL" && missingRes.files_scanned === 0;

    // 3. Clean ASCII fixture passes.
    const cleanDir = join(td, "clean");
    mkdirSync(join(cleanDir, "src"), { recursive: true });
    writeFileSync(join(cleanDir, "src", "App.tsx"), "export function App() { return <div>Alpha - Beta: Gamma</div>; }\n");
    writeFileSync(join(cleanDir, "src", "types.ts"), "export type Mode = \"a\" | \"b\";\n");
    const cleanRes = scanSrc(cleanDir);
    checks.clean_fixture_passes = cleanRes.verdict === "PASS" && cleanRes.files_scanned === 2 && cleanRes.hits.length === 0;

    // 4. Negative probe across UI, HTML, TS, JS, CSS, SVG, JSON, dist-hosted/.
    const dirtyDir = join(td, "dirty");
    mkdirSync(join(dirtyDir, "src"), { recursive: true });
    mkdirSync(join(dirtyDir, "dist-hosted"), { recursive: true });
    writeFileSync(join(dirtyDir, "src", "en.tsx"), `export const a = "2020\u20132025";\n`);
    writeFileSync(join(dirtyDir, "src", "em.ts"), `export const b = "A \u2014 B";\n`);
    writeFileSync(join(dirtyDir, "src", "mid.js"), `export const c = "A \u00b7 B";\n`);
    writeFileSync(join(dirtyDir, "src", "pipe.tsx"), `export const d = () => <span>One | Two</span>;\n`);
    writeFileSync(join(dirtyDir, "src", "ent.html"), `<p>X &ndash; Y &#8211; Z &#x2013; W</p>\n`);
    writeFileSync(join(dirtyDir, "src", "esc.css"), `.x::before { content: "\\2013"; }\n`);
    writeFileSync(join(dirtyDir, "src", "icon.svg"), `<svg><text>A | B \u2013 C</text></svg>\n`);
    writeFileSync(join(dirtyDir, "src", "jsesc.mjs"), `export const e = "\\u2013";\n`);
    writeFileSync(join(dirtyDir, "dist-hosted", "bundle.html"), `<title>Hosted \u2013 App</title>\n`);

    const dirtyRes = scanSrc(dirtyDir);
    checks.dirty_fixture_fails = dirtyRes.verdict === "FAIL" && dirtyRes.files_scanned === 9;
    checks.catches_en_dash = (dirtyRes.counts.en_dash || 0) >= 3;
    checks.catches_em_dash = (dirtyRes.counts.em_dash || 0) >= 1;
    checks.catches_middot = (dirtyRes.counts.middot || 0) >= 1;
    checks.catches_pipe = (dirtyRes.counts.pipe || 0) >= 2;
    checks.catches_html_named_entity = (dirtyRes.counts.html_named_entity || 0) >= 1;
    checks.catches_html_decimal_entity = (dirtyRes.counts.html_decimal_entity || 0) >= 1;
    checks.catches_html_hex_entity = (dirtyRes.counts.html_hex_entity || 0) >= 1;
    checks.catches_js_unicode_escape = (dirtyRes.counts.js_unicode_escape || 0) >= 1;
    checks.catches_css_escape = (dirtyRes.counts.css_escape || 0) >= 1;
    checks.scans_dist_hosted = dirtyRes.hits.some((h) => h.file.startsWith("dist-hosted/"));
    checks.scans_svg = dirtyRes.hits.some((h) => h.file.endsWith(".svg"));

    // 5. React XML attribute regex exemption cannot mask real app middot escapes.
    const reactOnlyDir = join(td, "react-only");
    mkdirSync(join(reactOnlyDir, "dist-hosted"), { recursive: true });
    writeFileSync(
      join(reactOnlyDir, "dist-hosted", "bundle.html"),
      `<script>const xmlAttr = /${REACT_DOM_XML_ATTR_REGEX_SNIPPET}/;</script>\n`
    );
    const reactOnlyRes = scanSrc(reactOnlyDir);
    checks.react_xml_exemption_allows_only_snippet =
      reactOnlyRes.verdict === "PASS" && reactOnlyRes.hits.length === 0;

    // 5b. Co-located real middot escape in dist-hosted/*.html is STILL caught.
    const reactColocDir = join(td, "react-coloc");
    mkdirSync(join(reactColocDir, "dist-hosted"), { recursive: true });
    writeFileSync(
      join(reactColocDir, "dist-hosted", "bundle.html"),
      `<script>const xmlAttr = /${REACT_DOM_XML_ATTR_REGEX_SNIPPET}/; const label = "A \\u00B7 B";</script>\n`
    );
    const reactColocRes = scanSrc(reactColocDir);
    checks.react_xml_exemption_blocks_colocated_middot_escape =
      reactColocRes.verdict === "FAIL" &&
      reactColocRes.hits.some((h) => h.rule_id === "SEP-002" && h.type === "js_unicode_escape");

    // 5c. Pasting the React XML snippet into src/ does NOT exempt app code.
    const reactAppDir = join(td, "react-app");
    mkdirSync(join(reactAppDir, "src"), { recursive: true });
    writeFileSync(
      join(reactAppDir, "src", "app.ts"),
      `export const rx = "${REACT_DOM_XML_ATTR_REGEX_SNIPPET}"; export const sep = "\\u00B7";\n`
    );
    const reactAppRes = scanSrc(reactAppDir);
    checks.react_xml_exemption_blocks_src_app_middot =
      reactAppRes.verdict === "FAIL" &&
      reactAppRes.hits.some((h) => h.file === "src/app.ts" && h.rule_id === "SEP-002" && h.type === "js_unicode_escape");

    // 5d. Mutated/partial React XML regex snippet in dist-hosted/*.html is NOT exempt.
    const reactMutDir = join(td, "react-mut");
    mkdirSync(join(reactMutDir, "dist-hosted"), { recursive: true });
    writeFileSync(
      join(reactMutDir, "dist-hosted", "bundle.html"),
      `<script>const bad = /\\-.0-9\\u00B7\\u0300-\\u036F/;</script>\n`
    );
    const reactMutRes = scanSrc(reactMutDir);
    checks.react_xml_exemption_blocks_partial_snippet =
      reactMutRes.verdict === "FAIL" &&
      reactMutRes.hits.some((h) => h.rule_id === "SEP-002" && h.type === "js_unicode_escape");

    // 6. Markdown leg (SEP-MD-001): banned characters and pipe prose in
    // Markdown convict; table rows and fenced code blocks do not.
    const mdDir = join(td, "markdown");
    mkdirSync(join(mdDir, "docs"), { recursive: true });
    mkdirSync(join(mdDir, "src"), { recursive: true });
    writeFileSync(join(mdDir, "src", "app.ts"), "export const ok = 1;\n");
    writeFileSync(
      join(mdDir, "docs", "dirty.md"),
      `# Title \u2014 Draft\n\nAlpha | Beta in prose.\n\n| Col A | Col B |\n| --- | --- |\n\n\`\`\`\nconst x = "a \u2014 b";\n\`\`\`\n`
    );
    writeFileSync(join(mdDir, "docs", "clean.md"), "# Clean\n\nNo banned separators here.\n\nMode is `'a' | 'b'` in code ticks.\n");
    const mdRes = scanSrc(mdDir);
    const mdHits = mdRes.hits.filter((h) => h.rule_id === "SEP-MD-001");
    checks.markdown_leg_convicts_prose = mdRes.verdict === "FAIL" && mdHits.length === 2
      && mdHits.some((h) => h.type === "em_dash") && mdHits.some((h) => h.type === "pipe_prose");
    checks.markdown_leg_scans_docs = mdRes.md_files_scanned === 2;

    // 7. SEP-004 source-of-record reading: the printed page's own
    // glyphs standing in a pack's plate text layer (a pdf-text-layer-v1
    // record, under the full_text and span str keys) read as carried
    // source text, not as authored separators.
    const sorDir = join(td, "text-layer");
    mkdirSync(join(sorDir, "packs", "any-pack", "assets", "plates", "text"), { recursive: true });
    writeFileSync(
      join(sorDir, "packs", "any-pack", "assets", "plates", "text", "pl.text_layer.json"),
      JSON.stringify({
        schema: "pdf-text-layer-v1",
        full_text: "leader \u2014 item | rule",
        spans: [{ str: "<\u2014" }, { str: "clean" }],
      }) + "\n"
    );
    const sorRes = scanSrc(sorDir);
    checks.text_layer_source_text_reads =
      sorRes.verdict === "PASS" && sorRes.hits.length === 0 && sorRes.sor_hits.length === 3
      && sorRes.sor_hits.every((h) => h.rule_id === "SEP-004");

    // 8. Seeded convictions: the same glyphs still convict outside the
    // reading's narrow form - in another JSON home (even one declaring
    // the text-layer schema), under a non-text key of a text layer, and
    // in a text-layer path whose record declares any other schema.
    const sorOutsideDir = join(td, "text-layer-outside");
    mkdirSync(join(sorOutsideDir, "packs", "any-pack", "data"), { recursive: true });
    writeFileSync(
      join(sorOutsideDir, "packs", "any-pack", "data", "notes.json"),
      JSON.stringify({ schema: "pdf-text-layer-v1", full_text: "leader \u2014 item" }) + "\n"
    );
    const sorOutsideRes = scanSrc(sorOutsideDir);
    checks.text_layer_reading_blocks_other_json =
      sorOutsideRes.verdict === "FAIL"
      && sorOutsideRes.hits.some((h) => h.rule_id === "SEP-001" && h.type === "em_dash");

    const sorKeyDir = join(td, "text-layer-key");
    mkdirSync(join(sorKeyDir, "packs", "any-pack", "assets", "plates", "text"), { recursive: true });
    writeFileSync(
      join(sorKeyDir, "packs", "any-pack", "assets", "plates", "text", "pl.text_layer.json"),
      JSON.stringify({ schema: "pdf-text-layer-v1", notes: "authored \u2014 note", spans: [{ str: "clean" }] }) + "\n"
    );
    const sorKeyRes = scanSrc(sorKeyDir);
    checks.text_layer_reading_blocks_non_text_key =
      sorKeyRes.verdict === "FAIL"
      && sorKeyRes.hits.some((h) => h.rule_id === "SEP-001" && h.type === "em_dash");

    const sorSchemaDir = join(td, "text-layer-schema");
    mkdirSync(join(sorSchemaDir, "packs", "any-pack", "assets", "plates", "text"), { recursive: true });
    writeFileSync(
      join(sorSchemaDir, "packs", "any-pack", "assets", "plates", "text", "pl.text_layer.json"),
      JSON.stringify({ schema: "some-other-record", full_text: "leader \u2014 item" }) + "\n"
    );
    const sorSchemaRes = scanSrc(sorSchemaDir);
    checks.text_layer_reading_blocks_other_schema =
      sorSchemaRes.verdict === "FAIL"
      && sorSchemaRes.hits.some((h) => h.rule_id === "SEP-001" && h.type === "em_dash");

    const allOk = Object.values(checks).every(Boolean);
    return {
      verdict: allOk ? "PASS" : "FAIL",
      checks,
      dirty_counts: dirtyRes.counts,
      dirty_files_scanned: dirtyRes.files_scanned,
    };
  } finally {
    rmSync(td, { recursive: true, force: true });
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  if (args.includes("--self-check") || args.includes("--self-test")) {
    const res = runSelfCheck();
    console.log(JSON.stringify(res, null, 2));
    process.exit(res.verdict === "PASS" ? 0 : 1);
  }
  const tIdx = args.indexOf("--target");
  const root = (tIdx >= 0 && args[tIdx + 1]) ? args[tIdx + 1] : (args.find((a) => !a.startsWith("-")) || process.cwd());
  const res = scanSrc(root);
  console.log(JSON.stringify(res, null, 2));
  process.exit(res.verdict === "PASS" ? 0 : 1);
}
