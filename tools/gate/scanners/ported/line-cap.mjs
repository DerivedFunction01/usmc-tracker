#!/usr/bin/env node
// Line-cap scanner (port of scripts/gates/line_cap_scanner.py,
// port-line-cap). Steam's self-contained JS form: one file, stdlib
// only, constants read from tools/gate/scanners/data/line-cap.json.
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";

const SCANNED_EXTENSIONS = new Set([
  ".css", ".ts", ".tsx", ".js", ".mjs", ".py", ".sql", ".md", ".txt", ".json",
]);

const SKIP_DIRS = new Set(["node_modules", ".git", "__pycache__", "dist", "dist-hosted"]);

// Explicitly named immutable raw data / lockfile fixtures only. The
// Python form tests plain set membership against the relative path,
// so the pack-glob entries below are inert literals there; they are
// carried verbatim so this port's counts equal the Python form's.
const EXPLICIT_IMMUTABLE_DATA_EXCLUSIONS = new Set([
  "package-lock.json",
  "packs/*/inventory_seed.json",
  "packs/*/work_packages.json",
  "packs/*/data/spatial-overlay.json",
  "packs/*/data/media-mappings.json",
  // Generated data named on the same basis as the lockfile above:
  // the release manifest the release rule regenerates from live
  // builds, and the loop design's frozen census sets. Neither
  // carries authored lines.
  "RELEASE-MANIFEST.json",
  "docs/qa/loop-design/frozen-sets/evaluation-set.json",
  "docs/qa/loop-design/frozen-sets/regression-set.json",
]);

// Generated pack data, on the publication-text form below: compiled
// pack manifests, decomposition data, and embedded mesh payloads are
// generated artifacts, never authored lines. Named by file name, one
// by one; the exclusion tests the name against the pack path form,
// so no pack stands named in this machinery.
const GENERATED_PACK_DATA_NAMES = new Set([
  "pack-manifest.json",
  "tools-manifest.json",
  "structure-manifest.json",
  "figure-decomposition.json",
  "arch-hmmwv-arm.json",
  "arch-hmmwv-cargo.json",
  "arch-hmmwv-cmd.json",
]);
const PACK_PATH_RE = /^packs\/[^/]+\//;

// The carried publications (MTD-07): byte-fixed text extractions of
// record standing under a pack's documents/ home - immutable raw
// data, never authored lines. Named by file name, one by one; the
// exclusion tests the name against the pack-documents path form, so
// no pack stands named in this machinery.
const IMMUTABLE_PUBLICATION_TEXT_NAMES = new Set([
  "tm-9-2320-280-10.txt",
  "tm-9-2320-280-20-1.txt",
  "tm-9-2320-280-20-2.txt",
  "tm-9-2320-280-20-3.txt",
  "tm-9-2320-280-24p-1.txt",
  "tm-9-2320-280-24p-2.txt",
  "tm-9-2320-280-34.txt",
  "tm-9-2320-387-10.txt",
  "tm-9-2320-387-24-1.txt",
  "tm-9-2320-387-24p.txt",
  "tm-9-2330-392-14p.txt",
]);
const PACK_DOCUMENTS_PATH_RE = /^packs\/[^/]+\/documents\/[^/]+$/;

function isExplicitlyExcluded(rel) {
  if (EXPLICIT_IMMUTABLE_DATA_EXCLUSIONS.has(rel)) return true;
  if (PACK_PATH_RE.test(rel) && GENERATED_PACK_DATA_NAMES.has(rel.slice(rel.lastIndexOf("/") + 1))) return true;
  if (!PACK_DOCUMENTS_PATH_RE.test(rel)) return false;
  return IMMUTABLE_PUBLICATION_TEXT_NAMES.has(rel.slice(rel.lastIndexOf("/") + 1));
}

// Python str.splitlines(): splits on \n, \r, \r\n, \v, \f, \x1c-\x1e,
// \x85, \u2028, \u2029; a trailing boundary yields no empty final line.
const LINE_BOUNDARY = new Set(["\n", "\r", "\v", "\f", "\x1c", "\x1d", "\x1e", "\x85", "\u2028", "\u2029"]);
function pySplitlines(text) {
  const lines = [];
  let cur = "";
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (LINE_BOUNDARY.has(ch)) {
      if (ch === "\r" && text[i + 1] === "\n") i += 1;
      lines.push(cur);
      cur = "";
    } else {
      cur += ch;
    }
  }
  if (cur.length > 0) lines.push(cur);
  return lines;
}

function suffixOf(name) {
  const idx = name.lastIndexOf(".");
  if (idx <= 0 || idx === name.length - 1) return "";
  return name.slice(idx).toLowerCase();
}

function walkAll(root) {
  const out = [];
  const visit = (dir) => {
    let entries;
    try {
      entries = readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    entries.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
    for (const ent of entries) {
      const full = join(dir, ent.name);
      if (ent.isDirectory()) {
        visit(full);
      } else if (ent.isFile()) {
        out.push(full);
      } else if (ent.isSymbolicLink()) {
        try {
          if (statSync(full).isFile()) out.push(full);
        } catch { /* dangling link: Python is_file() is False too */ }
      }
    }
  };
  visit(root);
  return out.sort();
}

function readLineCaps(repoRoot) {
  let maxLines = 800;
  let creepLines = 700;
  let source = "default-cb0-fallback";
  const contract = join(repoRoot, "tools", "gate", "scanners", "data", "line-cap.json");
  if (existsSync(contract)) {
    try {
      const data = JSON.parse(readFileSync(contract, "utf8"));
      if (Number.isInteger(data.max_lines)) maxLines = data.max_lines;
      if (Number.isInteger(data.creep_lines)) creepLines = data.creep_lines;
      source = "tools/gate/scanners/data/line-cap.json";
    } catch { /* Python swallows OSError/JSON errors the same way */ }
  }
  return { maxLines, creepLines, source };
}

export function scanLineCaps(repoRoot, label = "") {
  const { maxLines, creepLines, source } = readLineCaps(repoRoot);
  const violations = [];
  const creepNotices = [];
  const excludedSeen = [];
  let scannedCount = 0;

  for (const p of walkAll(repoRoot)) {
    const rel = relative(repoRoot, p).split(sep).join("/");
    const parts = rel.split("/");
    if (parts.some((part) => SKIP_DIRS.has(part))) continue;
    if (parts.length >= 2 && parts[0] === "server" && parts[1] === "dist") continue;
    const suffix = suffixOf(parts[parts.length - 1]);
    if (!SCANNED_EXTENSIONS.has(suffix)) continue;

    let nlines;
    try {
      nlines = pySplitlines(readFileSync(p, "utf8")).length;
    } catch (exc) {
      violations.push({ path: rel, lines: -1, cap: maxLines, over_by: 0, reason: `unreadable file: ${exc.message}` });
      continue;
    }

    if (isExplicitlyExcluded(rel)) {
      excludedSeen.push({ path: rel, lines: nlines, reason: "explicitly named immutable raw data/lockfile fixture" });
      continue;
    }

    scannedCount += 1;
    if (nlines > maxLines) {
      violations.push({ path: rel, lines: nlines, cap: maxLines, over_by: nlines - maxLines, extension: suffix });
    } else if (nlines >= creepLines) {
      creepNotices.push({ path: rel, lines: nlines, creep_band: `${creepLines}-${maxLines}` });
    }
  }

  const byLinesThenPath = (a, b) => (b.lines - a.lines) || (a.path < b.path ? -1 : a.path > b.path ? 1 : 0);
  violations.sort(byLinesThenPath);
  creepNotices.sort(byLinesThenPath);

  return {
    schema: "tracker-strict-line-cap-v1",
    generated_at: new Date().toISOString().replace(/\.\d+Z$/, "Z"),
    label: label || repoRoot.split(sep).filter(Boolean).pop(),
    target: String(repoRoot),
    threshold_source: source,
    file_max_lines: maxLines,
    file_creep_lines: creepLines,
    scanned_extensions: [...SCANNED_EXTENSIONS],
    verdict: violations.length === 0 ? "PASS" : "FAIL",
    summary: {
      files_scanned: scannedCount,
      violations: violations.length,
      creep_notices: creepNotices.length,
      excluded_immutable_fixtures: excludedSeen.length,
    },
    violations,
    creep_notices: creepNotices,
    excluded_immutable_fixtures: excludedSeen,
  };
}

function parseArgs(argv) {
  const out = { target: null, targetPos: null, label: "", outJson: "" };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--target" && argv[i + 1]) out.target = argv[++i];
    else if (a === "--label" && argv[i + 1] !== undefined) out.label = argv[++i];
    else if (a === "--out-json" && argv[i + 1]) out.outJson = argv[++i];
    else if (!a.startsWith("-") && out.targetPos === null) out.targetPos = a;
  }
  return out;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.targetPos && args.target && resolve(args.targetPos) !== resolve(args.target)) {
    console.error("Conflicting positional target and --target");
    return 2;
  }
  const target = resolve(args.target || args.targetPos || ".");
  if (!existsSync(target) || !statSync(target).isDirectory()) {
    console.error(`ERROR: Target directory not found: ${target}`);
    return 2;
  }
  const report = scanLineCaps(target, args.label);
  if (args.outJson) {
    mkdirSync(dirname(resolve(args.outJson)), { recursive: true });
    writeFileSync(resolve(args.outJson), JSON.stringify(report, null, 2) + "\n", "utf8");
  }
  const s = report.summary;
  console.log(
    `[${report.verdict}] line-cap scan (${report.label}) | ` +
    `cap=${report.file_max_lines} (from ${report.threshold_source}) | ` +
    `scanned=${s.files_scanned} violations=${s.violations} ` +
    `creep=${s.creep_notices} excluded_fixtures=${s.excluded_immutable_fixtures}`
  );
  for (const v of report.violations) {
    console.log(`  [VIOLATION] ${v.path}: ${v.lines} lines (cap ${v.cap}, +${v.over_by})`);
  }
  return report.verdict === "PASS" ? 0 : 1;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  process.exit(main());
}
