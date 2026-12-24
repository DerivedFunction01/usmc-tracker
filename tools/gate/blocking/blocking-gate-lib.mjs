// Shared helpers and detectors for the blocking gate port.
// Mirrors the Python scanner package's common surface; pure stdlib.
import { createHash } from "node:crypto";
import { gunzipSync } from "node:zlib";
import { existsSync, readFileSync, readdirSync, realpathSync, statSync } from "node:fs";
import { basename, extname, join, relative } from "node:path";

export const FAKE_WORDS_RE = /\b(synthetic|fictional|fake|dummy|mock)\b/i;
export const FAKE_PREFIX_RE = /\bSYN-[A-Za-z0-9_-]+|\bsynthetic_unit_serial\b/i;
export const ERO_MLSR_RE = /\b(?:SYN-)?(?:ERO|MLSR)-[A-Za-z0-9-]+/g;
export const SEQUENTIAL_BOILERPLATE_RE =
  /(?:\b[A-Za-z0-9]+(?:\s+[A-Za-z0-9]+){0,3}\s+Component\s+0*\d{2,4}\b|\b(?:[A-Z]{2,4}-)?PN-0+\d{1,4}\b|\bITM-[A-Z]{2,4}-0*\d{3}\b|\b(?:MT|SYN|FIX|MOCK|DEMO)-0{2,}\d{2,4}\b|\bSF-(?:MT|SYN|FIX|MOCK|DEMO)-0{0,2}\d{3,4}\b|\b\d{4}-\d{2}-100-0*\d{4}\b|\b[A-Z]{2,}-KIT-[AB]\b|f["'](?:[A-Z]{2,4}\s+Gear\s+Component|COMPONENT,\s*[A-Z]{2,4}-|[A-Z]{2,4}-PN-|ITM-[A-Z]{2,4}-|5305-00-100-|MT-|SF-MT-)[^"']*\{\s*\w+:0[234]d\s*\})/i;

export const BANNED_CHARS = [
  ["\u2014", "em_dash"],
  ["\u2013", "en_dash"],
  ["\u00b7", "middot"],
  ["\u2022", "bullet"],
];

export const GLYPH_HACK_PATTERNS = [
  [/&(mdash|ndash|middot|bull);/i, "html_named_entity"],
  [/&#(8212|8211|183|8226);/i, "html_decimal_entity"],
  [/&#x(2014|2013|00?b7|2022);/i, "html_hex_entity"],
  [/\\u(2014|2013|00b7|2022)\b/i, "js_unicode_escape"],
  [/\\u\{(2014|2013|00?b7|2022)\}/i, "js_unicode_brace_escape"],
  [/\\x[bB]7\b/, "js_hex_escape_middot"],
  [/content\s*:\s*['"][^'"]*\\(2014|2013|00?b7|2022)/i, "css_escape"],
  [/fromCharCode\([^)]*(8212|8211|183|8226|0x2014|0x2013|0x0?0b7|0x2022)/i, "from_char_code"],
];

export const PAR12_OBJ_RE = /par[-_ ]?12.*\.obj$/i;
export const GPS_RE =
  /(?<!\d)(-?(?:[1-8]?\d)\.\d{4,6})\s*,\s*(-?(?:1[0-7]\d|\d{1,2})\.\d{4,6})(?!\d)/;
export const RESTRICTED_ITEM_RE = /(?:item|itm|row|ref|entry)\s*#?\s*(18|33|36)\b/i;
export const STUB_PHRASES_RE =
  /\b(follow[- ]on overhaul plan alignment|tbd|todo|placeholder|stub|fill in later|coming soon)\b/i;

export const SKIP_DIRS = new Set(["node_modules", ".git", "__pycache__", ".venv", "dist-ssr"]);
export const CODE_SUFFIXES = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs"]);
export const UI_TEXT_SUFFIXES = new Set([
  ".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".css", ".html", ".json",
]);
export const UI_SEPARATOR_SUFFIXES = new Set([
  ".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".css", ".svg", ".html", ".json",
]);
const TEST_PATH_HINTS = ["__tests__", ".test.", ".spec.", "/tests/", "scripts/gates/", "scanner/"];

export function sha256File(path) {
  const h = createHash("sha256");
  h.update(readFileSync(path));
  return h.digest("hex");
}

export function sha256Buffer(buf) {
  return createHash("sha256").update(buf).digest("hex");
}

const utf8Decoder = new TextDecoder("utf-8");

export function readTextSafe(path) {
  try {
    return utf8Decoder.decode(readFileSync(path));
  } catch {
    return null;
  }
}

export function makeFinding(ruleId, severity, message, path = null, line = null, excerpt = null) {
  const out = { rule_id: ruleId, severity, message };
  if (path) out.path = path;
  if (line !== null && line !== undefined) out.line = line;
  if (excerpt) out.excerpt = excerpt.slice(0, 160);
  return out;
}

export function isCommentLine(line, suffix) {
  const s = line.trim();
  if (CODE_SUFFIXES.has(suffix) || suffix === ".css") {
    if (s.startsWith("//") || s.startsWith("/*") || s.startsWith("*")) return true;
  }
  if (suffix === ".py") {
    if (s.startsWith("#")) return true;
  }
  if (suffix === ".html" || suffix === ".svg") {
    if (s.startsWith("<!--") && s.endsWith("-->")) return true;
  }
  return false;
}

export function isTestPath(relPath) {
  const norm = relPath.replace(/\\/g, "/").toLowerCase();
  return TEST_PATH_HINTS.some((h) => norm.includes(h));
}

export function relPosix(root, p) {
  return relative(root, p).replace(/\\/g, "/");
}

export function splitLines(text) {
  if (text === "") return [];
  const parts = text.split(/\r\n|\r|\n|\v|\f|\x1c|\x1d|\x1e|\x85|\u2028|\u2029/);
  if (parts.length > 1 && parts[parts.length - 1] === "") parts.pop();
  return parts;
}

function dirEntriesSorted(dir) {
  return readdirSync(dir, { withFileTypes: true }).sort((a, b) =>
    a.name < b.name ? -1 : a.name > b.name ? 1 : 0,
  );
}

// os.walk parity: a directory's own files first (sorted), then its
// subdirectories in sorted order, SKIP_DIRS pruned, links not followed.
export function walkFiles(root, suffixes = null) {
  const out = [];
  if (!existsSync(root)) return out;
  let rootStat;
  try {
    rootStat = statSync(root);
  } catch {
    return out;
  }
  if (!rootStat.isDirectory()) return out;
  const visit = (dir) => {
    let entries;
    try {
      entries = dirEntriesSorted(dir);
    } catch {
      return;
    }
    const subdirs = [];
    for (const ent of entries) {
      const full = join(dir, ent.name);
      if (ent.isSymbolicLink()) {
        let st = null;
        try {
          st = statSync(full);
        } catch {
          st = null;
        }
        if (st && st.isDirectory()) continue;
        if (!st || st.isFile()) {
          if (suffixes === null || suffixes.has(extname(ent.name).toLowerCase())) out.push(full);
        }
        continue;
      }
      if (ent.isDirectory()) {
        if (!SKIP_DIRS.has(ent.name)) subdirs.push(full);
        continue;
      }
      if (ent.isFile()) {
        if (suffixes === null || suffixes.has(extname(ent.name).toLowerCase())) out.push(full);
      }
    }
    for (const d of subdirs) visit(d);
  };
  visit(root);
  return out;
}

export function resolvePath(p) {
  try {
    return realpathSync(p);
  } catch {
    return p;
  }
}

export function fileName(p) {
  return basename(p);
}

export function countOccurrences(line, ch) {
  let n = 0;
  let idx = line.indexOf(ch);
  while (idx !== -1) {
    n += 1;
    idx = line.indexOf(ch, idx + ch.length);
  }
  return n;
}

// Minimal tar reader (ustar + GNU longname + pax path records) over a
// plain or gzip-compressed archive; the stdlib carries no tar reader.
export function readTarMembers(path) {
  let buf = readFileSync(path);
  if (buf.length >= 2 && buf[0] === 0x1f && buf[1] === 0x8b) {
    buf = gunzipSync(buf);
  }
  const members = [];
  let offset = 0;
  let longName = null;
  let paxPath = null;
  const readStr = (start, len) => {
    const slice = buf.subarray(start, start + len);
    const end = slice.indexOf(0);
    return utf8Decoder.decode(end === -1 ? slice : slice.subarray(0, end));
  };
  while (offset + 512 <= buf.length) {
    const header = buf.subarray(offset, offset + 512);
    if (header.every((b) => b === 0)) break;
    let name = readStr(offset, 100);
    const sizeField = readStr(offset + 124, 12).trim();
    const size = sizeField ? parseInt(sizeField, 8) || 0 : 0;
    const typeflag = String.fromCharCode(buf[offset + 156]);
    const linkname = readStr(offset + 157, 100);
    const magic = readStr(offset + 257, 6);
    if (magic.startsWith("ustar")) {
      const prefix = readStr(offset + 345, 155);
      if (prefix) name = `${prefix}/${name}`;
    }
    const dataStart = offset + 512;
    if (typeflag === "L") {
      longName = utf8Decoder.decode(buf.subarray(dataStart, dataStart + size)).replace(/\0+$/, "");
    } else if (typeflag === "x") {
      const text = utf8Decoder.decode(buf.subarray(dataStart, dataStart + size));
      const m = text.match(/\d+ path=([^\n]*)\n/);
      paxPath = m ? m[1] : null;
    } else {
      members.push({
        name: paxPath || longName || name,
        typeflag,
        linkname,
        size,
        data: buf.subarray(dataStart, dataStart + size),
      });
      longName = null;
      paxPath = null;
    }
    offset = dataStart + Math.ceil(size / 512) * 512;
  }
  return members;
}
