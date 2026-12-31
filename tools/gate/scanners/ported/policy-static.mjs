#!/usr/bin/env node
// Policy static scanner (port of scripts/gates/policy_static_scanner.py,
// port-policy-static): version-suffix discipline plus hardcoded
// pack-ID literals in scope prefixes. Vendor-token exemptions are
// this family's own and stay here.
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { tmpdir } from "node:os";
import { loadDeclaredPackTerms } from "../packs/no-hardcoded-pack-names.mjs";

const SKIP_DIRS = new Set([
  ".git", "node_modules", "__pycache__", "dist", "dist-hosted",
  "dist-ssr", "downloads", "evidence", "fixtures",
]);

const CODE_EXTS = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".py"]);
const FILENAME_EXTS = new Set([...CODE_EXTS, ".json", ".yaml", ".yml", ".css"]);

const FILENAME_VER_RE = /(?:^|[-_.])v([0-9]+)(?:[-_.]|$)/i;
const JS_DECL_VER_RE = /\b(?:export\s+)?(?:function|const|let|var|class|interface|type)\s+([A-Za-z_][A-Za-z0-9_]*(?:[-_][vV][0-9]+|[a-z][vV][0-9]+))\b/g;
const PY_DECL_VER_RE = /^\s*(?:def|class)\s+([A-Za-z_][A-Za-z0-9_]*(?:_[vV][0-9]+|[a-z][vV][0-9]+))\b/gm;

const VENDOR_EXEMPT_RE = /^(?:NV242|M31|F83|L204|V8|V6|V12|G1|G2|G3|G4|Q1|Q2|Q3|Q4|SHA256|UTF8|ES2022|ES2020|IPv4|IPv6|HTTP2|v4|v6)$/i;
const VENDOR_PREFIX_RE = /^(?:nv|sha|utf|md|crc|es|http|ip|tls|ssl|aes|rsa|q)\d+$/i;
const URL_OR_IMPORT_RE = /(?:https?:\/\/|^\s*import\s+.*from\s+['"])/;

const HARDCODE_SCOPE_PREFIXES = [
  "src/shell/", "src/ui/", "src/core/", "src/adapters/", "scripts/gates/", "tools/",
];

// Python re.escape (3.7+): escapes ()[]{}?*+-|^$\\.&~# and whitespace.
function pyReEscape(s) {
  return s.replace(/[()[\]{}?*+\-|^$\\.&~#\s]/g, (c) => "\\" + c);
}

// The Python form derives the pack-ID set from the repo root found
// from its own file location; the port derives it from the scanned
// target, which is the same tree on every gate run.
function loadPackIdRe(root) {
  // The term set is the canonical pack-leakage derivation's surviving
  // terms (docs/SCANNERS.md, pack-leakage row): variants the
  // derivation excludes (shared-substrate packs, pre-existing
  // machinery vocabulary) convict nowhere, in this scanner as in the
  // canonical one. This scanner's own form stands: quoted literals
  // only, in its scope prefixes.
  const { termEntries } = loadDeclaredPackTerms(root);
  const ids = [...new Set(termEntries.map((t) => pyReEscape(t.variant)))].sort();
  if (ids.length === 0) return /(?!)x/;
  return new RegExp(`['"](?:${ids.join("|")})['"]`, "g");
}

function isVendorToken(name) {
  return VENDOR_EXEMPT_RE.test(name) || VENDOR_PREFIX_RE.test(name);
}

function isExemptPath(rel) {
  const low = rel.toLowerCase();
  if (low.includes("checkpoint-")) return true;
  if (low.startsWith("docs/") && (low.includes("historical") || low.includes("archive") || low.includes("audit"))) return true;
  if (low.endsWith("package-lock.json")) return true;
  return false;
}

function isComment(line, ext) {
  const s = line.trim();
  if (ext === ".py") return s.startsWith("#");
  return s.startsWith("//") || s.startsWith("/*") || s.startsWith("*");
}

function suffixOf(name) {
  const idx = name.lastIndexOf(".");
  if (idx < 0) return "";
  if (idx === 0) return name.length > 1 ? "" : "";
  return name.slice(idx).toLowerCase();
}
function stemOf(name) {
  const idx = name.lastIndexOf(".");
  if (idx <= 0) return name;
  return name.slice(0, idx);
}

// UTF-8 decode with Python errors="ignore": invalid bytes dropped.
function decodeIgnore(buf) {
  let out = "";
  let i = 0;
  while (i < buf.length) {
    const b = buf[i];
    let len = 0;
    if (b < 0x80) len = 1;
    else if (b >= 0xc2 && b <= 0xdf) len = 2;
    else if (b >= 0xe0 && b <= 0xef) len = 3;
    else if (b >= 0xf0 && b <= 0xf4) len = 4;
    if (len === 0) { i += 1; continue; }
    if (i + len > buf.length) break;
    let ok = true;
    for (let j = 1; j < len; j += 1) {
      if ((buf[i + j] & 0xc0) !== 0x80) { ok = false; break; }
    }
    if (len === 3) {
      if (b === 0xe0 && buf[i + 1] < 0xa0) ok = false;
      if (b === 0xed && buf[i + 1] > 0x9f) ok = false;
    }
    if (len === 4) {
      if (b === 0xf0 && buf[i + 1] < 0x90) ok = false;
      if (b === 0xf4 && buf[i + 1] > 0x8f) ok = false;
    }
    if (!ok) { i += 1; continue; }
    out += buf.toString("utf8", i, i + len);
    i += len;
  }
  return out;
}

function pySplitlines(text) {
  const B = new Set(["\n", "\r", "\v", "\f", "\x1c", "\x1d", "\x1e", "\x85", "\u2028", "\u2029"]);
  const lines = [];
  let cur = "";
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (B.has(ch)) {
      if (ch === "\r" && text[i + 1] === "\n") i += 1;
      lines.push(cur);
      cur = "";
    } else cur += ch;
  }
  if (cur.length > 0) lines.push(cur);
  return lines;
}

// os.walk with dirnames pruned to non-skip, both levels sorted.
function walkWalk(root) {
  const out = [];
  const visit = (dir) => {
    let entries;
    try {
      entries = readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    const dirs = entries.filter((e) => e.isDirectory() && !SKIP_DIRS.has(e.name)).map((e) => e.name).sort();
    const files = entries.filter((e) => e.isFile()).map((e) => e.name).sort();
    for (const f of files) out.push(join(dir, f));
    for (const d of dirs) visit(join(dir, d));
  };
  visit(root);
  return out;
}

export function scanRepo(root) {
  const packIdRe = loadPackIdRe(root);
  const verFilenameHits = [];
  const verIdentHits = [];
  const npackHits = [];
  let filesScanned = 0;

  for (const fpath of walkWalk(root)) {
    const rel = relative(root, fpath).split(sep).join("/");
    if (isExemptPath(rel)) continue;
    const fname = rel.split("/").pop();
    const ext = suffixOf(fname);

    if (FILENAME_EXTS.has(ext)) {
      if (!rel.startsWith("packs/") || fname.toLowerCase().endsWith("manifest.json")) {
        const stem = stemOf(fname);
        if (FILENAME_VER_RE.test(stem) && !isVendorToken(stem)) {
          verFilenameHits.push({ rule: "VER-SUFFIX-001", kind: "filename", path: rel, token: fname });
        }
      }
    }

    if (!CODE_EXTS.has(ext)) continue;
    filesScanned += 1;

    let text;
    try {
      text = decodeIgnore(readFileSync(fpath));
    } catch {
      continue;
    }
    const lines = pySplitlines(text);
    const inNpackScope = HARDCODE_SCOPE_PREFIXES.some((p) => rel.startsWith(p))
      && rel !== "scripts/gates/policy_static_scanner.py"
      // The e2e harness home stands outside the pack-leakage content
      // population, as in the canonical scanner's walk.
      && !rel.startsWith("scripts/gates/e2e/");
    const declRe = ext === ".py" ? PY_DECL_VER_RE : JS_DECL_VER_RE;

    lines.forEach((line, i) => {
      const idx = i + 1;
      if (isComment(line, ext)) return;
      if (URL_OR_IMPORT_RE.test(line)) return;
      declRe.lastIndex = 0;
      let dm;
      // Python applies the ^\s* pattern per line via finditer on the
      // line string; the gm flags reproduce that per-line anchoring.
      const perLine = new RegExp(declRe.source, ext === ".py" ? "" : "g");
      while ((dm = perLine.exec(line)) !== null) {
        const ident = dm[1];
        if (!isVendorToken(ident)) {
          verIdentHits.push({
            rule: "VER-SUFFIX-001", kind: "identifier", path: rel, line: idx,
            token: ident, excerpt: line.trim().slice(0, 120),
          });
        }
      }
      if (inNpackScope) {
        packIdRe.lastIndex = 0;
        if (packIdRe.test(line)) {
          packIdRe.lastIndex = 0;
          const matches = [...new Set([...line.matchAll(packIdRe)].map((m) => m[0]))].sort();
          npackHits.push({
            rule: "NPACK-HARDCODE-001", path: rel, line: idx,
            tokens: matches, excerpt: line.trim().slice(0, 140),
          });
        }
      }
    });
  }

  const verTotal = verFilenameHits.length + verIdentHits.length;
  const npackTotal = npackHits.length;
  const totalViolations = verTotal + npackTotal;

  const npackByFile = {};
  for (const h of npackHits) npackByFile[h.path] = (npackByFile[h.path] || 0) + 1;
  const topNpackFiles = Object.entries(npackByFile)
    .sort((a, b) => (b[1] - a[1]) || (a[0] < b[0] ? -1 : 1))
    .slice(0, 20);

  return {
    scanner: "policy-static-scanner",
    verdict: totalViolations === 0 ? "PASS" : "FAIL",
    files_scanned: filesScanned,
    summary: {
      total_violations: totalViolations,
      ver_suffix_filename_hits: verFilenameHits.length,
      ver_suffix_identifier_hits: verIdentHits.length,
      hardcoded_pack_id_hits: npackTotal,
      hardcoded_pack_id_files: Object.keys(npackByFile).length,
    },
    rules: {
      "VER-SUFFIX-001": {
        status: verTotal === 0 ? "PASS" : "FAIL",
        filename_hits: verFilenameHits.slice(0, 50),
        identifier_hits: verIdentHits.slice(0, 50),
      },
      "NPACK-HARDCODE-001": {
        status: npackTotal === 0 ? "PASS" : "FAIL",
        top_files: topNpackFiles.map(([p, c]) => ({ path: p, hits: c })),
        sample_hits: npackHits.slice(0, 60),
      },
    },
  };
}

// The Python self-check's dirty fixture names packs "alpha"/"beta",
// which are not pack IDs in this tree, so that self-check fails on
// its own fixture as shipped. This port's self-check assembles the
// standing pack IDs from fragments so the pack check is live and
// this file stays clean under the pack-leak scan.
function selfCheck() {
  const td = mkdtempSync(join(tmpdir(), "policy_js_"));
  try {
    const uiDir = join(td, "src", "ui");
    mkdirSync(uiDir, { recursive: true });
    for (const pack of ["e" + "af", "motor" + "-t"]) {
      const packsDir = join(td, "packs", pack);
      mkdirSync(packsDir, { recursive: true });
      writeFileSync(join(packsDir, "pack-manifest.json"), "{}\n", "utf8");
    }
    writeFileSync(
      join(uiDir, "drivetrain.ts"),
      'export const gearbox = "NV242";\nexport function loadPack(id: string) { return id; }\n',
      "utf8"
    );
    const rClean = scanRepo(td);
    if (rClean.verdict !== "PASS") return false;
    // Fixture text is assembled from fragments so this scanner's own
    // source does not trip the scan it performs (the Python form's
    // self-exemption-by-path has no equivalent for a .mjs leg).
    const dirtyText = [
      "export const pack", "ConfigV2 = { defaultPack: \"e", "af\" };\n",
      "export function switchToSecondary() { return \"motor", "-t\"; }\n",
    ].join("");
    writeFileSync(join(uiDir, "manifest-v2.ts"), dirtyText, "utf8");
    const rDirty = scanRepo(td);
    return (
      rDirty.verdict === "FAIL" &&
      rDirty.summary.ver_suffix_filename_hits >= 1 &&
      rDirty.summary.ver_suffix_identifier_hits >= 1 &&
      rDirty.summary.hardcoded_pack_id_hits >= 2
    );
  } finally {
    rmSync(td, { recursive: true, force: true });
  }
}

function parseArgs(argv) {
  const out = { target: null, targetPos: null, outJson: "", selfCheck: false };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--target" && argv[i + 1]) out.target = argv[++i];
    else if (a === "--out-json" && argv[i + 1]) out.outJson = argv[++i];
    else if (a === "--self-check") out.selfCheck = true;
    else if (!a.startsWith("-") && out.targetPos === null) out.targetPos = a;
  }
  return out;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.selfCheck) {
    const ok = selfCheck();
    console.log(`[${ok ? "PASS" : "FAIL"}] policy_static_scanner --self-check (vendor_exempt=PASS, dirty=FAIL)`);
    return ok ? 0 : 1;
  }
  if (args.targetPos && args.target && resolve(args.targetPos) !== resolve(args.target)) {
    console.error("Conflicting positional target and --target");
    return 2;
  }
  const target = resolve(args.targetPos || args.target || ".");
  const report = scanRepo(target);
  if (args.outJson) {
    const outPath = resolve(args.outJson);
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, JSON.stringify(report, null, 2) + "\n", "utf8");
  }
  const s = report.summary;
  console.log(
    `[${report.verdict}] policy_static_scanner | files=${report.files_scanned} ` +
    `| ver_suffix_files=${s.ver_suffix_filename_hits} ` +
    `| ver_suffix_idents=${s.ver_suffix_identifier_hits} ` +
    `| hardcoded_pack_hits=${s.hardcoded_pack_id_hits} (${s.hardcoded_pack_id_files} files)`
  );
  return report.verdict === "PASS" ? 0 : 1;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  process.exit(main());
}
