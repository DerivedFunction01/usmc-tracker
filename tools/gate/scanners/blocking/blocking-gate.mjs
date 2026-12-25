#!/usr/bin/env node
// Blocking gate scanner: the decomposed per-gate form, one leg per
// gate name, counts carried from the Python form it replaces.
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, extname, join, resolve } from "node:path";
import {
  BANNED_CHARS, CODE_SUFFIXES, FAKE_PREFIX_RE, FAKE_WORDS_RE,
  GLYPH_HACK_PATTERNS, GPS_RE, PAR12_OBJ_RE, SEQUENTIAL_BOILERPLATE_RE,
  STUB_PHRASES_RE, UI_SEPARATOR_SUFFIXES, UI_TEXT_SUFFIXES, countOccurrences, fileName,
  isCommentLine, isTestPath, makeFinding, readTextSafe, relPosix,
  resolvePath, splitLines, walkFiles,
} from "../../blocking/blocking-gate-lib.mjs";
import {
  checkPersonaDiscoveryFields, checkPlanAndRegisterIntegrity,
  checkReleaseBundleHygiene,
} from "../../blocking/blocking-gate-checks.mjs";
import {
  checkAutodiscoveredScanners, checkNoHardcodedPackNames,
} from "../../blocking/blocking-gate-packs.mjs";

// FAKE-004 source-of-record reading, in the family of the FAKE-003
// historical-reference reading above: a fake-list term that stands as
// carried source text is not the programme labeling its own fixtures.
// Coverage is mechanical and narrow, two surfaces, each with its form:
//   (a) a pack's figure decomposition data (packs/<pack>/data/
//       figure-decomposition.json, and its dist-hosted mirror): the term
//       stands inside the quoted value of a "description" or "title"
//       entry, in the file's indented form at that entry's own line or
//       in the compact single-line form inside that entry's value, and
//       the term is the word "dummy" in the printed books'
//       part nomenclature for a blanking plug, i.e. followed by the
//       connector name in full ("DUMMY CONNECTOR", comma or space
//       separated, any case) or by its fixed-width truncation ("DUMMY
//       CON" as a whole token). Any other fake-list term in that file,
//       and "dummy" in any other form there, still convicts.
//   (b) the checklist template corpus (src/**/checklistTemplates.ts
//       and its decomposed per-template files under
//       src/**/checklistTemplates/):
//       the term stands inside the quoted value of a "body" entry, and
//       the term is the word "synthetic" as the prohibited-material
//       adjective of the flammable-solvent warning, i.e. followed by
//       "wiping cloths". "Synthetic" in any other form there, and any
//       other fake-list term, still convicts.
// The reading never applies to authored prose anywhere else, never to
// the SYN- prefix forms, and only when every fake-list match on the
// line is covered; a line carrying any uncovered match convicts whole.
const FAKE_WORDS_GLOBAL_RE = new RegExp(FAKE_WORDS_RE.source, "gi");
const SOR_DECOMPOSITION_PATH_RE = /(?:^|\/)packs\/[^/]+\/data\/figure-decomposition\.json$/;
const SOR_DECOMPOSITION_ENTRY_RE = /^\s*"(?:description|title)"\s*:/;
const SOR_COMPACT_ENTRY_RE = /(?:^|[,{])"(?:description|title)":"(?:[^"\\]|\\.)*$/;
const SOR_DUMMY_NOMENCLATURE_RE = /^[,\s]+con(?:nector)?\b/i;
const SOR_CHECKLIST_PATH_RE = /^src\/(?:.+\/)?checklistTemplates(?:\.ts|\/[^/]+\.ts)$/;
const SOR_CHECKLIST_ENTRY_RE = /^\s*"body"\s*:/;
const SOR_SYNTHETIC_WARNING_RE = /^\s+wiping cloths\b/i;

function sorMatchCovered(rel, line, match) {
  const word = match[0].toLowerCase();
  const after = line.slice(match.index + match[0].length);
  const colon = line.indexOf(":");
  const valueQuote = colon < 0 ? -1 : line.indexOf('"', colon);
  const inQuotedValue = valueQuote >= 0 && match.index > valueQuote;
  if (!inQuotedValue) return false;
  if (SOR_DECOMPOSITION_PATH_RE.test(rel)) {
    return word === "dummy"
      && (SOR_DECOMPOSITION_ENTRY_RE.test(line)
        || SOR_COMPACT_ENTRY_RE.test(line.slice(0, match.index)))
      && SOR_DUMMY_NOMENCLATURE_RE.test(after);
  }
  if (SOR_CHECKLIST_PATH_RE.test(rel)) {
    return word === "synthetic"
      && SOR_CHECKLIST_ENTRY_RE.test(line)
      && SOR_SYNTHETIC_WARNING_RE.test(after);
  }
  return false;
}

function fakeWordsReadAsSourceText(rel, line) {
  const matches = [...line.matchAll(FAKE_WORDS_GLOBAL_RE)];
  return matches.length > 0 && matches.every((m) => sorMatchCovered(rel, line, m));
}

function checkFakeFixtures(root) {
  const blocking = [];
  const comments = [];
  let synPrefixHits = 0;
  let sourceTextHits = 0;
  const scanDirs = [
    ["src", new Set([...UI_TEXT_SUFFIXES, ".md"])],
    ["packs", new Set([...UI_TEXT_SUFFIXES, ".md"])],
    ["dist-hosted/packs", new Set([...UI_TEXT_SUFFIXES, ".md"])],
    ["public", new Set([...UI_TEXT_SUFFIXES, ".md"])],
    ["docs", new Set([...UI_TEXT_SUFFIXES, ".md"])],
    ["scripts", new Set([".py", ".mjs", ".js", ".ts"])],
  ];
  const skipNamePrefixes = ["META-ANALYSIS-", "OVERHAUL-PLAN-", "GEMINI-CRITIC-", "DEVILS-ADVOCATE-"];
  for (const [sub, suffixes] of scanDirs) {
    const base = join(root, sub);
    if (!existsSync(base)) continue;
    for (const p of walkFiles(base, suffixes)) {
      const rel = relPosix(root, p);
      if (skipNamePrefixes.some((pre) => fileName(p).startsWith(pre))) continue;
      const txtFile = readTextSafe(p);
      if (!txtFile) continue;
      const suffix = extname(p).toLowerCase();
      let inBlockComment = false;
      const lines = splitLines(txtFile);
      for (let i = 0; i < lines.length; i += 1) {
        const line = lines[i];
        const idx = i + 1;
        const stripped = line.trim();
        if (CODE_SUFFIXES.has(suffix) || suffix === ".css") {
          if (stripped.startsWith("/*") && !stripped.includes("*/")) inBlockComment = true;
          if (inBlockComment) {
            if (FAKE_WORDS_RE.test(line) || FAKE_PREFIX_RE.test(line)) {
              comments.push(makeFinding(
                "FAKE-002", "INFO",
                "Self-labeled fake term or SYN- prefix in code comment (non-rendered)",
                rel, idx, stripped,
              ));
            }
            if (stripped.includes("*/")) inBlockComment = false;
            continue;
          }
        }
        let hasWord = FAKE_WORDS_RE.test(line);
        let hasSyn = FAKE_PREFIX_RE.test(line);
        let hasSeq = SEQUENTIAL_BOILERPLATE_RE.test(line);
        if (hasSeq && ["packs/", "manifest.json", "SpatialGraphTab.tsx"].some((s) => rel.includes(s))) {
          comments.push(makeFinding(
            "FAKE-003", "INFO",
            "Pre-existing historical pack entity reference outside fixture generator (tracked for follow-on migration)",
            rel, idx, stripped,
          ));
          hasSeq = false;
        }
        if (hasWord && !hasSyn && !hasSeq && fakeWordsReadAsSourceText(rel, line)) {
          sourceTextHits += 1;
          comments.push(makeFinding(
            "FAKE-004", "INFO",
            "Fake-list term standing as source-of-record text (publication part nomenclature or carried warning text), not a fixture self-label",
            rel, idx, stripped,
          ));
          continue;
        }
        if (!(hasWord || hasSyn || hasSeq)) continue;
        if (hasSeq && !isCommentLine(line, suffix) && !rel.includes("blocking_gate_scanner")) {
          blocking.push(makeFinding(
            "FAKE-003", "ERROR",
            "Sequential boilerplate fixture naming pattern detected (numbered generic component, part-number, item-id, NSN, or kit-pair sequence)",
            rel, idx, stripped,
          ));
          continue;
        }
        if (isCommentLine(line, suffix) || isTestPath(rel)) {
          comments.push(makeFinding(
            "FAKE-002", "INFO",
            "Self-labeled fake term or SYN- prefix in non-rendered comment or test file",
            rel, idx, stripped,
          ));
        } else {
          if (hasSyn) synPrefixHits += 1;
          const msg = hasSyn
            ? "Self-labeled SYN- fake ID prefix or synthetic_unit_serial found"
            : "Rendered UI copy, seed JSON, generator script, label, or doc calls itself synthetic/fictional/fake/dummy/mock";
          blocking.push(makeFinding("FAKE-001", "ERROR", msg, rel, idx, stripped));
        }
      }
    }
  }
  const status = blocking.length ? "FAIL" : "PASS";
  return [status, [...blocking, ...comments], {
    blocking_hits: blocking.length,
    syn_prefix_hits: synPrefixHits,
    comment_or_test_hits: comments.length,
    source_text_hits: sourceTextHits,
  }];
}

const UI_SEPARATOR_DIRS = [
  "src", "packs", "public", "dist-hosted", "server", "shared", "router", "ui", "components",
];

function checkUiSeparatorsAndHacks(root) {
  const findings = [];
  const counts = new Map();
  const bump = (k, n) => counts.set(k, (counts.get(k) || 0) + n);
  const seen = new Set();
  const filesToScan = [];

  if (!existsSync(root) || !statSync(root).isDirectory()) {
    findings.push(makeFinding(
      "SEP-000", "ERROR",
      `FAIL_CLOSED: target directory does not exist: ${root}`,
    ));
    return ["FAIL", findings, { files_scanned: 0, separator_counts: {}, total_hits: 1 }];
  }

  let foundSubdir = false;
  for (const sub of UI_SEPARATOR_DIRS) {
    const base = join(root, sub);
    if (existsSync(base) && statSync(base).isDirectory()) {
      foundSubdir = true;
      for (const p of walkFiles(base, UI_SEPARATOR_SUFFIXES)) {
        const rp = resolvePath(p);
        if (!seen.has(rp)) {
          seen.add(rp);
          filesToScan.push(p);
        }
      }
    }
  }
  const rootEntries = readdirSync(root, { withFileTypes: true })
    .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
  for (const ent of rootEntries) {
    if (!ent.isFile()) continue;
    const full = join(root, ent.name);
    const suffix = extname(ent.name).toLowerCase();
    if (!UI_SEPARATOR_SUFFIXES.has(suffix)) continue;
    const rp = resolvePath(full);
    if (!seen.has(rp)) {
      seen.add(rp);
      filesToScan.push(full);
    }
  }
  if (!foundSubdir) {
    for (const p of walkFiles(root, UI_SEPARATOR_SUFFIXES)) {
      const rp = resolvePath(p);
      if (!seen.has(rp)) {
        seen.add(rp);
        filesToScan.push(p);
      }
    }
  }

  const REACT_DOM_XML_ATTR = "\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040";
  let filesScanned = 0;
  for (const p of filesToScan) {
    const rel = relPosix(root, p);
    if (isTestPath(rel)) continue;
    const txt = readTextSafe(p);
    if (txt === null) continue;
    filesScanned += 1;
    const suffix = extname(p).toLowerCase();
    const lines = splitLines(txt);
    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i];
      const idx = i + 1;
      if (isCommentLine(line, suffix)) continue;
      for (const [ch, name] of BANNED_CHARS) {
        if (line.includes(ch)) {
          bump(name, countOccurrences(line, ch));
          findings.push(makeFinding(
            "SEP-001", "ERROR",
            `Banned UI typographic separator (${name}) found`,
            rel, idx, line.trim(),
          ));
        }
      }
      if (suffix === ".json" && line.includes(" | ")) {
        bump("pipe", countOccurrences(line, " | "));
        findings.push(makeFinding(
          "SEP-001", "ERROR",
          "Banned pipe separator (' | ') found in JSON value",
          rel, idx, line.trim(),
        ));
      } else if ([".svg", ".html"].includes(suffix) && (line.includes(" | ") || />\s*\|\s*</.test(line))) {
        bump("pipe", 1);
        findings.push(makeFinding(
          "SEP-001", "ERROR",
          `Banned pipe separator (' | ') found in ${suffix.toUpperCase()}`,
          rel, idx, line.trim(),
        ));
      } else if (suffix === ".css" && /content\s*:\s*['"][^'"]*\|/.test(line)) {
        bump("pipe", 1);
        findings.push(makeFinding(
          "SEP-001", "ERROR",
          "Banned pipe separator (' | ') found in CSS content string",
          rel, idx, line.trim(),
        ));
      } else if ([".tsx", ".jsx"].includes(suffix)) {
        const jsxPipe = />[^<{]*\s\|\s[^<}]*</.exec(line);
        const strPipe = /(?<![\w\s])"[^"]*\s\|\s[^"]*"|'[^']*\s\|\s[^']*'/.exec(line);
        const isTypeUnion = /^\s*(?:export\s+)?(?:type|interface)\s+/.test(line)
          || /useState<[^>]*\|[^>]*>/.test(line);
        if ((jsxPipe || strPipe) && !isTypeUnion) {
          if (jsxPipe || (strPipe && strPipe[0].includes(" | "))) {
            if (jsxPipe || !/['"]\s*\|\s*['"]/.test(strPipe[0])) {
              bump("pipe", 1);
              findings.push(makeFinding(
                "SEP-001", "ERROR",
                "Banned pipe separator (' | ') found in TSX/JSX rendered string",
                rel, idx, line.trim(),
              ));
            }
          }
        }
      }
      const scanLine = line.includes(REACT_DOM_XML_ATTR)
        ? line.split(REACT_DOM_XML_ATTR).join("REACT_DOM_XML_ATTR")
        : line;
      for (const [pat, hackName] of GLYPH_HACK_PATTERNS) {
        if (pat.test(scanLine)) {
          bump(hackName, 1);
          findings.push(makeFinding(
            "SEP-002", "ERROR",
            `Glyph substitution hack (${hackName}) violates UI-BAN-EMDASH-MIDDOT-PIPE`,
            rel, idx, line.trim(),
          ));
        }
      }
    }
  }

  if (filesScanned === 0) {
    findings.push(makeFinding(
      "SEP-000", "ERROR",
      "FAIL_CLOSED: 0 UI/source files scanned for typographic separators",
    ));
  }
  const status = findings.length ? "FAIL" : "PASS";
  return [status, findings, {
    files_scanned: filesScanned,
    separator_counts: Object.fromEntries(counts),
    total_hits: findings.length,
  }];
}

function checkMarkdownSeparators(mdPaths) {
  const findings = [];
  const counts = new Map();
  const bump = (k, n) => counts.set(k, (counts.get(k) || 0) + n);
  let filesScanned = 0;
  for (const p of mdPaths) {
    if (!existsSync(p)) continue;
    const txt = readTextSafe(p);
    if (txt === null) continue;
    filesScanned += 1;
    let inCodeFence = false;
    const lines = splitLines(txt);
    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i];
      const idx = i + 1;
      if (line.trim().startsWith("```")) {
        inCodeFence = !inCodeFence;
        continue;
      }
      if (inCodeFence) continue;
      for (const [ch, name] of BANNED_CHARS) {
        if (line.includes(ch)) {
          bump(name, countOccurrences(line, ch));
          findings.push(makeFinding(
            "SEP-MD-001", "ERROR",
            `Banned typographic separator (${name}) in Markdown spec/report`,
            fileName(p), idx, line.trim(),
          ));
        }
      }
      const s = line.trim();
      const isTableRow = s.startsWith("|") && s.endsWith("|");
      if (!isTableRow && s.includes(" | ")) {
        bump("pipe_prose", 1);
        findings.push(makeFinding(
          "SEP-MD-001", "ERROR",
          "Banned pipe separator (' | ') in Markdown prose/heading",
          fileName(p), idx, s,
        ));
      }
    }
  }
  if (mdPaths.length && filesScanned === 0) {
    findings.push(makeFinding(
      "SEP-MD-000", "ERROR",
      "FAIL_CLOSED: 0 Markdown files scanned",
    ));
  }
  const status = findings.length ? "FAIL" : "PASS";
  return [status, findings, {
    files_scanned: filesScanned,
    counts: Object.fromEntries(counts),
    total_hits: findings.length,
  }];
}

function checkClosureAndAxIntegrity(root, closurePath) {
  const findings = [];
  const manifestPath = join(root, "RELEASE-MANIFEST.json");
  let manifest = {};
  if (existsSync(manifestPath)) {
    manifest = JSON.parse(readTextSafe(manifestPath));
  } else {
    findings.push(makeFinding("CLS-002", "ERROR", "Missing RELEASE-MANIFEST.json in repo root"));
  }
  const expectedVersion = String(manifest.version ?? "").trim();
  const openAsks = [...(manifest.open_asks_carried || [])];

  if (closurePath && existsSync(closurePath)) {
    const ctxt = readTextSafe(closurePath) || "";
    const cname = fileName(closurePath);
    const lines = splitLines(ctxt);
    for (let i = 0; i < lines.length; i += 1) {
      if (/\bNone_[0-9a-zA-Z]+/.test(lines[i])) {
        findings.push(makeFinding(
          "CLS-003", "ERROR",
          "None_ pack/prefix artifact detected in closure report",
          cname, i + 1, lines[i].trim(),
        ));
      }
    }
    const ipNotes = new Map();
    for (let i = 0; i < lines.length; i += 1) {
      const m = /^\|\s*`?(IP-[1-8])`?\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|/.exec(lines[i].trim());
      if (m) {
        const ipId = m[1];
        const statusCol = m[2].trim();
        const noteCol = m[3].trim();
        if (STUB_PHRASES_RE.test(noteCol) || STUB_PHRASES_RE.test(statusCol)) {
          findings.push(makeFinding(
            "CLS-001", "ERROR",
            `Stubbed/placeholder row for ${ipId} in closure matrix`,
            cname, i + 1, lines[i].trim(),
          ));
        }
        const key = noteCol.toLowerCase();
        if (!ipNotes.has(key)) ipNotes.set(key, []);
        ipNotes.get(key).push(ipId);
      }
    }
    for (const [note, ids] of ipNotes) {
      if (ids.length >= 3) {
        findings.push(makeFinding(
          "CLS-001", "ERROR",
          `Duplicate generic filler across ${ids.length} IP rows (${ids.join(", ")}): '${note}'`,
          cname,
        ));
      }
    }
    for (const ask of openAsks) {
      if (!ctxt.includes(ask)) {
        findings.push(makeFinding(
          "CLS-002", "ERROR",
          `open_asks_carried item '${ask}' from RELEASE-MANIFEST.json is missing from closure report`,
          cname,
        ));
      }
    }
  } else if (closurePath !== null && closurePath !== undefined) {
    findings.push(makeFinding("CLS-002", "ERROR", `Closure report not found: ${closurePath}`));
  }

  const axPath = join(root, "evidence", "ax_skeleton.json");
  if (existsSync(axPath)) {
    const ax = JSON.parse(readTextSafe(axPath));
    const snaps = ax.snapshots || [];
    if (!snaps.length) {
      findings.push(makeFinding("CLS-004", "ERROR", "ax_skeleton.json contains 0 snapshots", "evidence/ax_skeleton.json"));
    }
    for (let i = 0; i < snaps.length; i += 1) {
      const s = snaps[i];
      const packVal = s.pack;
      if (packVal === null || packVal === undefined || String(packVal).trim() === "" || String(packVal).startsWith("None_")) {
        findings.push(makeFinding(
          "CLS-003", "ERROR",
          `ax_skeleton.json snapshot[${i}] missing or invalid 'pack' key (causes None_<viewport> prefix)`,
          "evidence/ax_skeleton.json",
        ));
      }
      const vb = String(s.version_banner || "").trim();
      const hav = String(s.header_app_version || "").trim();
      if (!vb) {
        findings.push(makeFinding(
          "CLS-004", "ERROR",
          `ax_skeleton.json snapshot[${i}] has blank/missing version_banner`,
          "evidence/ax_skeleton.json",
        ));
      } else if (expectedVersion && !vb.includes(expectedVersion)) {
        findings.push(makeFinding(
          "CLS-004", "ERROR",
          `ax_skeleton.json snapshot[${i}] version_banner '${vb}' does not contain release version '${expectedVersion}'`,
          "evidence/ax_skeleton.json",
        ));
      }
      if (!hav) {
        findings.push(makeFinding(
          "CLS-004", "ERROR",
          `ax_skeleton.json snapshot[${i}] has blank/missing header_app_version`,
          "evidence/ax_skeleton.json",
        ));
      }
    }
  } else {
    findings.push(makeFinding("CLS-004", "ERROR", "Missing evidence/ax_skeleton.json"));
  }

  const status = findings.length ? "FAIL" : "PASS";
  return [status, findings, { open_asks_checked: openAsks.length, total_hits: findings.length }];
}

function runSelfCheck() {
  const checks = [];
  checks.push(["FAKE_WORDS_RE", FAKE_WORDS_RE.test("Synthetic hold seeded")]);
  checks.push(["BANNED_CHARS_EMDASH", BANNED_CHARS.some(([ch]) => ch === "\u2014")]);
  checks.push(["BANNED_CHARS_EN_DASH", BANNED_CHARS.some(([ch]) => ch === "\u2013")]);
  checks.push(["BANNED_CHARS_MIDDOT", BANNED_CHARS.some(([ch]) => ch === "\u00b7")]);
  checks.push(["BANNED_CHARS_BULLET", BANNED_CHARS.some(([ch]) => ch === "\u2022")]);
  checks.push(["GLYPH_HACK_MDASH", GLYPH_HACK_PATTERNS.some(([p]) => p.test("&mdash;"))]);
  checks.push(["GPS_RE", GPS_RE.test("34.5678, -77.1234")]);
  checks.push(["PAR12_OBJ_RE", PAR12_OBJ_RE.test("assets/par-12_mesh.obj")]);
  checks.push(["FAKE_PREFIX_SYN_ERO", FAKE_PREFIX_RE.test("SYN-ERO-2101")]);
  checks.push(["FAKE_PREFIX_SYN_MLSR", FAKE_PREFIX_RE.test("SYN-MLSR-008")]);
  checks.push(["FAKE_PREFIX_SYN_SERIAL", FAKE_PREFIX_RE.test("synthetic_unit_serial")]);
  checks.push(["ERO_MLSR_RE", JSON.stringify("ERO-2101 SYN-MLSR-008".match(/\b(?:SYN-)?(?:ERO|MLSR)-[A-Za-z0-9-]+/g)) === JSON.stringify(["ERO-2101", "SYN-MLSR-008"])]);
  checks.push(["GLYPH_HACK_NDASH", GLYPH_HACK_PATTERNS.some(([p]) => p.test("&ndash;"))]);
  checks.push(["GLYPH_HACK_DEC_8211", GLYPH_HACK_PATTERNS.some(([p]) => p.test("&#8211;"))]);
  checks.push(["GLYPH_HACK_HEX_2013", GLYPH_HACK_PATTERNS.some(([p]) => p.test("&#x2013;"))]);
  checks.push(["GLYPH_HACK_UNICODE_2013", GLYPH_HACK_PATTERNS.some(([p]) => p.test("\\u2013"))]);
  checks.push(["GLYPH_HACK_BRACE_2013", GLYPH_HACK_PATTERNS.some(([p]) => p.test("\\u{2013}"))]);

  const td = mkdtempSync(join(tmpdir(), "blocking-gate-selfcheck-"));
  try {
    const emptySep = join(td, "empty_sep");
    mkdirSync(emptySep, { recursive: true });
    const [stEs, flEs] = checkUiSeparatorsAndHacks(emptySep);
    checks.push(["SEP_FAIL_CLOSED_ZERO_FILES", stEs === "FAIL" && flEs.some((f) => f.rule_id === "SEP-000")]);

    const [stMd, flMd] = checkMarkdownSeparators([join(td, "missing.md")]);
    checks.push(["MD_FAIL_CLOSED_ZERO_FILES", stMd === "FAIL" && flMd.some((f) => f.rule_id === "SEP-MD-000")]);

    const dirtySep = join(td, "dirty_sep");
    mkdirSync(join(dirtySep, "dist-hosted"), { recursive: true });
    writeFileSync(join(dirtySep, "dist-hosted", "index.html"), "<title>A \u2013 B &ndash; C</title>\n", "utf8");
    writeFileSync(join(dirtySep, "dist-hosted", "diagram.svg"), "<svg><text>X | Y</text></svg>\n", "utf8");
    const [stDs, flDs] = checkUiSeparatorsAndHacks(dirtySep);
    checks.push(["SEP_CATCHES_ENDASH_SVG_DIST", stDs === "FAIL" && flDs.length >= 3]);

    const pA = "e" + "af";
    const pB = "mo" + "tor-t";
    const noMf = join(td, "no_mf");
    mkdirSync(join(noMf, "src"), { recursive: true });
    writeFileSync(join(noMf, "src", "a.ts"), "export const x = 1;\n", "utf8");
    const [stNm, flNm] = checkNoHardcodedPackNames(noMf);
    checks.push(["PACK_LEAK_FAIL_CLOSED_NO_MANIFEST", stNm === "FAIL" && flNm.some((f) => f.rule_id === "PACK-LEAK-000")]);

    const noCore = join(td, "no_core");
    mkdirSync(join(noCore, "packs", pA), { recursive: true });
    writeFileSync(join(noCore, "packs", pA, "pack-manifest.json"), JSON.stringify({ id: pA }), "utf8");
    const [stNc, flNc] = checkNoHardcodedPackNames(noCore);
    checks.push(["PACK_LEAK_FAIL_CLOSED_ZERO_CORE", stNc === "FAIL" && flNc.some((f) => f.rule_id === "PACK-LEAK-000")]);

    const cleanPk = join(td, "clean_pk");
    mkdirSync(join(cleanPk, "packs", pA), { recursive: true });
    mkdirSync(join(cleanPk, "src"), { recursive: true });
    writeFileSync(join(cleanPk, "packs", pA, "pack-manifest.json"), JSON.stringify({ id: pA, displayName: pA.toUpperCase() }), "utf8");
    writeFileSync(join(cleanPk, "src", "tree.ts"), "export const k = 'leaf';\n", "utf8");
    const [stCp] = checkNoHardcodedPackNames(cleanPk);
    checks.push(["PACK_LEAK_CLEAN_PASSES", stCp === "PASS"]);

    const dirtyPk = join(td, "dirty_pk");
    mkdirSync(join(dirtyPk, "packs", pB), { recursive: true });
    mkdirSync(join(dirtyPk, "server"), { recursive: true });
    writeFileSync(join(dirtyPk, "packs", pB, "pack-manifest.json"), JSON.stringify({ id: pB, displayName: "Mo" + "tor T" }), "utf8");
    writeFileSync(join(dirtyPk, "server", "r.js"), `export const a = '${"mot" + "ort"}';\nexport const b = '${"mo" + "tor_t"}';\n`, "utf8");
    const [stDp, flDp] = checkNoHardcodedPackNames(dirtyPk);
    checks.push(["PACK_LEAK_DIRTY_CAUGHT", stDp === "FAIL" && flDp.length === 2]);

    const emptyAd = join(td, "empty_ad");
    mkdirSync(join(emptyAd, "tools", "gate", "scanners"), { recursive: true });
    const [stAd, flAd] = checkAutodiscoveredScanners(emptyAd);
    checks.push(["AUTO_SCAN_FAIL_CLOSED_EMPTY_DIR", stAd === "FAIL" && flAd.some((f) => f.rule_id === "AUTO-SCAN-000")]);

    const sorClean = join(td, "sor_clean");
    mkdirSync(join(sorClean, "packs", "zz", "data"), { recursive: true });
    mkdirSync(join(sorClean, "src", "core", "domain", "plan"), { recursive: true });
    writeFileSync(join(sorClean, "packs", "zz", "data", "figure-decomposition.json"), [
      '     "description": "DUMMY CONNECTOR,PLU PART OF KIT P/N     1 5705698",',
      '     "description": ".BACKSHELL,DUMMY CON",',
      '   "title": "Figure 479. Dipstick and Dummy Connector Plug-400 AMP Alternator Kit.",',
      "",
    ].join("\n"), "utf8");
    writeFileSync(join(sorClean, "src", "core", "domain", "plan", "checklistTemplates.ts"), [
      '        "body": "Do not use synthetic wiping cloths, as static discharge could ignite vapors."',
      '        "body": "Synthetic wiping cloths are strictly prohibited due to electrostatic discharge risks."',
      "",
    ].join("\n"), "utf8");
    const [stSor, flSor, statsSor] = checkFakeFixtures(sorClean);
    checks.push(["FAKE_SOR_CLEAN_READS_SOURCE_TEXT", stSor === "PASS"
      && statsSor.source_text_hits === 5
      && flSor.filter((f) => f.rule_id === "FAKE-004").length === 5]);

    const sorSeedData = join(td, "sor_seed_data");
    mkdirSync(join(sorSeedData, "packs", "zz", "data"), { recursive: true });
    writeFileSync(join(sorSeedData, "packs", "zz", "data", "figure-decomposition.json"),
      '     "description": "synthetic fixture row",\n', "utf8");
    const [stSeedData, flSeedData] = checkFakeFixtures(sorSeedData);
    checks.push(["FAKE_SOR_SEED_IN_DECOMPOSITION_CONVICTED", stSeedData === "FAIL"
      && flSeedData.some((f) => f.rule_id === "FAKE-001" && f.severity === "ERROR")]);

    const sorSeedDummy = join(td, "sor_seed_dummy");
    mkdirSync(join(sorSeedDummy, "packs", "zz", "data"), { recursive: true });
    writeFileSync(join(sorSeedDummy, "packs", "zz", "data", "figure-decomposition.json"),
      '     "description": "dummy placeholder row",\n', "utf8");
    const [stSeedDummy, flSeedDummy] = checkFakeFixtures(sorSeedDummy);
    checks.push(["FAKE_SOR_DUMMY_OUTSIDE_NOMENCLATURE_CONVICTED", stSeedDummy === "FAIL"
      && flSeedDummy.some((f) => f.rule_id === "FAKE-001" && f.severity === "ERROR")]);

    const sorSeedChecklist = join(td, "sor_seed_checklist");
    mkdirSync(join(sorSeedChecklist, "src", "core", "domain", "plan"), { recursive: true });
    writeFileSync(join(sorSeedChecklist, "src", "core", "domain", "plan", "checklistTemplates.ts"),
      '        "body": "Synthetic entry written for demonstration."\n', "utf8");
    const [stSeedCl, flSeedCl] = checkFakeFixtures(sorSeedChecklist);
    checks.push(["FAKE_SOR_SEED_IN_CHECKLIST_CONVICTED", stSeedCl === "FAIL"
      && flSeedCl.some((f) => f.rule_id === "FAKE-001" && f.severity === "ERROR")]);

    const sorSeedOtherFile = join(td, "sor_seed_other_file");
    mkdirSync(join(sorSeedOtherFile, "packs", "zz", "data"), { recursive: true });
    writeFileSync(join(sorSeedOtherFile, "packs", "zz", "data", "other-data.json"),
      '     "description": "DUMMY CONNECTOR,PLU",\n', "utf8");
    const [stSeedOther, flSeedOther] = checkFakeFixtures(sorSeedOtherFile);
    checks.push(["FAKE_SOR_NOMENCLATURE_OUTSIDE_SURFACE_CONVICTED", stSeedOther === "FAIL"
      && flSeedOther.some((f) => f.rule_id === "FAKE-001" && f.severity === "ERROR")]);

    const sorSeedProse = join(td, "sor_seed_prose");
    mkdirSync(join(sorSeedProse, "src"), { recursive: true });
    writeFileSync(join(sorSeedProse, "src", "labels.ts"),
      'export const note = "mock data for the demo";\n', "utf8");
    const [stSeedProse, flSeedProse] = checkFakeFixtures(sorSeedProse);
    checks.push(["FAKE_SOR_AUTHORED_PROSE_STILL_CONVICTED", stSeedProse === "FAIL"
      && flSeedProse.some((f) => f.rule_id === "FAKE-001" && f.severity === "ERROR")]);
  } finally {
    rmSync(td, { recursive: true, force: true });
  }

  const allOk = checks.every(([, ok]) => ok);
  return { verdict: allOk ? "PASS" : "FAIL", checks: Object.fromEntries(checks) };
}

const KNOWN_GATES = [
  "fake_fixtures", "ui_typographic_separators", "no_hardcoded_pack_names",
  "autodiscovered_scanners", "closure_and_ax_integrity", "release_bundle_hygiene",
  "markdown_separators", "plan_register_integrity", "persona_discovery_fields",
];

function parseArgs(argv) {
  const args = {
    target: null, tarball: null, prevTarball: null, closure: null,
    personas: null, readyForAudit: null, driveListing: null,
    plan: [], jsonOut: null, gates: [], selfCheck: false,
  };
  const valueFlags = {
    "--target": "target", "--tarball": "tarball", "--prev-tarball": "prevTarball",
    "--closure": "closure", "--personas": "personas",
    "--ready-for-audit": "readyForAudit", "--drive-listing": "driveListing",
    "--json-out": "jsonOut",
  };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--self-check") {
      args.selfCheck = true;
    } else if (a === "--plan") {
      if (i + 1 >= argv.length) cliError("--plan requires a value");
      args.plan.push(argv[++i]);
    } else if (a === "--gate") {
      if (i + 1 >= argv.length) cliError("--gate requires a value");
      args.gates.push(argv[++i]);
    } else if (a in valueFlags) {
      if (i + 1 >= argv.length) cliError(`${a} requires a value`);
      args[valueFlags[a]] = argv[++i];
    } else {
      cliError(`unrecognized arguments: ${a}`);
    }
  }
  return args;
}

function cliError(message) {
  console.error(`blocking-gate: error: ${message}`);
  process.exit(2);
}

function main() {
  const args = parseArgs(process.argv.slice(2));

  if (args.selfCheck) {
    const res = runSelfCheck();
    console.log(JSON.stringify(res, null, 2));
    process.exit(res.verdict === "PASS" ? 0 : 1);
  }

  if (!args.target && !args.plan.length && !args.personas) {
    cliError("Provide --target (and/or --plan, --personas)");
  }

  const selected = args.gates.length ? new Set(args.gates) : null;
  if (selected !== null) {
    const unknown = [...selected].filter((g) => !KNOWN_GATES.includes(g)).sort();
    if (unknown.length) {
      cliError(`unknown --gate name(s): ${unknown.join(", ")}; known: ${[...KNOWN_GATES].sort().join(", ")}`);
    }
  }
  const wanted = (name) => selected === null || selected.has(name);

  const results = {
    schema: "blocking-gate-scan-v1",
    generated_at: new Date().toISOString().replace(/\.\d{3}Z$/, "Z"),
    target: args.target || null,
    gates: {},
    summary: {},
  };

  if (args.target) {
    const root = resolve(args.target);
    const gateThunks = [
      ["fake_fixtures", () => checkFakeFixtures(root)],
      ["ui_typographic_separators", () => checkUiSeparatorsAndHacks(root)],
      ["no_hardcoded_pack_names", () => checkNoHardcodedPackNames(root)],
      ["autodiscovered_scanners", () => checkAutodiscoveredScanners(root)],
      ["closure_and_ax_integrity", () => checkClosureAndAxIntegrity(root, args.closure ? resolve(args.closure) : null)],
      ["release_bundle_hygiene", () => checkReleaseBundleHygiene(root, {
        tarballPath: args.tarball ? resolve(args.tarball) : null,
        prevTarballPath: args.prevTarball ? resolve(args.prevTarball) : null,
        readyForAuditPath: args.readyForAudit ? resolve(args.readyForAudit) : null,
        driveListingPath: args.driveListing ? resolve(args.driveListing) : null,
      })],
    ];
    for (const [name, thunk] of gateThunks) {
      if (!wanted(name)) continue;
      const [status, findings, stats] = thunk();
      results.gates[name] = { status, stats, findings };
    }
  }

  const mdSepPaths = [...args.plan.map((p) => resolve(p))];
  if (args.closure && existsSync(resolve(args.closure))) mdSepPaths.push(resolve(args.closure));
  if (args.personas && existsSync(resolve(args.personas))) mdSepPaths.push(resolve(args.personas));
  if (args.target) {
    for (const relMd of ["docs/REPO-LAYOUT.md", "REPO-LAYOUT.md"]) {
      const cand = join(resolve(args.target), relMd);
      if (existsSync(cand) && !mdSepPaths.includes(cand)) mdSepPaths.push(cand);
    }
  }
  if (mdSepPaths.length && wanted("markdown_separators")) {
    const [st, fl, stats] = checkMarkdownSeparators(mdSepPaths);
    results.gates.markdown_separators = { status: st, stats, findings: fl };
  }

  if (args.plan.length && wanted("plan_register_integrity")) {
    const [st, fl, stats] = checkPlanAndRegisterIntegrity(args.plan.map((p) => resolve(p)));
    results.gates.plan_register_integrity = { status: st, stats, findings: fl };
  }

  if (args.personas && wanted("persona_discovery_fields")) {
    const [st, fl, stats] = checkPersonaDiscoveryFields(resolve(args.personas));
    results.gates.persona_discovery_fields = { status: st, stats, findings: fl };
  }

  const gateNames = Object.keys(results.gates);
  const totalGates = gateNames.length;
  const failedGates = gateNames.filter((k) => results.gates[k].status === "FAIL");
  const countSeverity = (sev) => gateNames.reduce(
    (acc, k) => acc + results.gates[k].findings.filter((f) => f.severity === sev).length, 0,
  );
  const totalErrors = countSeverity("ERROR");
  const totalWarnings = countSeverity("WARNING");
  const totalInfo = countSeverity("INFO");
  const verdict = failedGates.length ? "FAIL" : "PASS";
  results.verdict = verdict;
  results.summary = {
    gates_total: totalGates,
    gates_passed: totalGates - failedGates.length,
    gates_failed: failedGates.length,
    failed_gates: failedGates,
    blocking_errors: totalErrors,
    warnings: totalWarnings,
    info: totalInfo,
  };

  if (args.jsonOut) {
    const outPath = resolve(args.jsonOut);
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, JSON.stringify(results, null, 2), "utf8");
  }

  console.log(`[${verdict}] gates=${totalGates - failedGates.length}/${totalGates} PASS | errors=${totalErrors} warnings=${totalWarnings} info=${totalInfo}`);
  for (const [gname, gval] of Object.entries(results.gates)) {
    console.log(`  - ${gname}: ${gval.status} (${JSON.stringify(gval.stats)})`);
  }
  process.exit(verdict === "PASS" ? 0 : 1);
}

main();
