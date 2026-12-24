/**
 * Pack-constraint shared module (port of scripts/gates/scan_pack_common.py,
 * port-pack-constraints). Helper for tools/gate/scanners/pack-constraints.mjs;
 * lives outside scanners/ so the registry does not discover it as a leg.
 */
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { sha256Bytes } from "../../scripts/derive-manifest-evidence.mjs";

export const SCHEMA_VERSION = "pack-constraint-scan";
export const BUNDLE_MAX_BYTES = 10 * 1024 * 1024;
export const DIST_HTML_MAX_BYTES = 5 * 1024 * 1024;
export const FILE_MAX_LINES = 800;
export const FILE_CREEP_LINES = 700;
export const FOLDER_MAX_FILES = 20;
export const FOLDER_CREEP_FILES = 16;
export const MIN_BUNDLED_PNGS = 10;

export const FROZEN_BASELINES = {
  ["e" + "af-inventory-tracker-handoff.zip"]: { label: "c326688", size_bytes: 6406599, md5: "472b7bddf43bc706ff61c477aabc765e" },
  ["e" + "af-inventory-tracker-handoff-phase0-g1.zip"]: { label: "phase0-g1", size_bytes: 6422166, md5: "143e23352198b7e1a8ba094f46dd8d64" },
};

export const BANNED_CORE_IMPORTS = [
  "core/store", "core/db", "core/instance", "core/queries", "core/sessions",
  "core/packio", "core/workstate", "core/assets", "core/hash", "core/routing",
];

export const ALLOWED_EXTERNAL_SUBSTRINGS = [
  "http://www.w3.org/", "https://www.w3.org/", "https://reactjs.org/",
  "https://react.dev/", "https://fb.me/", "http://fb.me/",
  "https://developer.mozilla.org/", "https://sql.js.org/",
  "https://github.com/sql-js/", "https://tc39.es/",
  "http://localhost", "http://127.0.0.1",
];

export const SKIP_DIRS = new Set([
  "node_modules", ".git", "__pycache__", ".pytest_cache", ".mypy_cache", ".ruff_cache", "var",
]);

export const PY_DASH_C = /\bpython3?\s+-c\b/;
export const HEREDOC_RE = /<<-?\s*['"]?[A-Za-z_][A-Za-z0-9_]*['"]?/;
export const BARE_GIT_RE = /^\s*git\s+(?:clone|fetch|pull|push|checkout|switch|status|diff|commit|add|reset|clean|bundle|archive|worktree|rev-parse|ls-files|show)\b/;
export const SHELL_CHAIN_RE = /\s&&\s/;
export const SHELL_PIPE_RE = /\s\|\s/;
export const NETWORK_CALL_RE = /\b(?:fetch|XMLHttpRequest)\s*\(\s*['"]https?:\/\//;
export const EXT_TAG_RE = /<(?:script|link|img|iframe)\b[^>]*\b(?:src|href)\s*=\s*['"]https?:\/\/[^'"]+['"]/i;
export const URL_RE = /https?:\/\/[^\s'"<>\\\)]+/g;
export const SW_PATTERNS = [
  ["sw-register", /serviceWorker\.register\s*\(/],
  ["sw-navigator", /navigator\.serviceWorker\b/],
  ["workbox-ref", /\bworkbox\b/i],
  ["manifest-link", /<link\b[^>]*rel\s*=\s*['"]manifest['"]/i],
];
export const SECURITY_PATTERNS = [
  ["eval-call", /\beval\s*\(/],
  ["exec-call", /\bexec\s*\(/],
  ["pickle-load", /\bpickle\.loads?\s*\(/],
  ["marshal-load", /\bmarshal\.loads?\s*\(/],
  ["os-system", /\bos\.system\s*\(/],
  ["shell-true", /\bshell\s*=\s*True\b/],
];
export const LITERAL_PATTERNS = [
  ["ssn-shaped", /\b\d{3}-\d{2}-\d{4}\b/],
  ["github-token", /ghp_[A-Za-z0-9]{20,}/],
];
export const CRED_RE = /\b(password|passwd|secret|token|api_key|apikey)\b\s*=\s*["']([^"']+)["']/i;
export const PLACEHOLDER_MARKERS = [
  "example", "placeholder", "changeme", "change-me", "xxxx",
  "dummy", "sample", "test", "fake", "none", "null",
];

export function fileHashes(path) {
  const buf = readFileSync(path);
  return {
    size_bytes: statSync(path).size,
    sha256: sha256Bytes(buf),
    md5: createHash("md5").update(buf).digest("hex"),
  };
}

export function makeFinding(checkId, rule, severity, path, message, line = null) {
  return { check_id: checkId, rule, severity, path, line, message };
}

export function relPosix(root, p) {
  return relative(root, p).split(sep).join("/");
}

function suffixLower(p) {
  const name = p.split(sep).pop();
  const idx = name.lastIndexOf(".");
  if (idx <= 0) return "";
  return name.slice(idx).toLowerCase();
}

// Python sorted(root.rglob("*")) with the parent-parts skip rule.
export function walkRepoFiles(root, suffixes = null) {
  const resolved = resolveRoot(root);
  const found = [];
  const visit = (dir) => {
    let entries;
    try {
      entries = readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const ent of entries) {
      const full = join(dir, ent.name);
      if (ent.isDirectory()) {
        if (!SKIP_DIRS.has(ent.name)) visit(full);
      } else if (ent.isFile()) {
        if (suffixes === null || suffixes.includes(suffixLower(full))) found.push(full);
      }
    }
  };
  if (existsSync(resolved)) visit(resolved);
  return found.sort();
}

function resolveRoot(root) {
  return root;
}

const utf8Strict = new TextDecoder("utf-8", { fatal: true });
export function readTextSafe(path) {
  try {
    return utf8Strict.decode(readFileSync(path));
  } catch {
    return null;
  }
}

export function isPlaceholder(val) {
  const low = val.trim().toLowerCase();
  if (low.length < 4 || new Set(low).size === 1) return true;
  return PLACEHOLDER_MARKERS.some((m) => low.includes(m));
}

export function pySplitlines(text) {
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

// Minimal HTML start-tag scanner with HTMLParser's semantics for the
// three facts the a11y check reads: <html lang>, <meta name=viewport>,
// and positive tabindex counts. Comments, declarations, and
// script/style raw text are not parsed for tags, as in HTMLParser.
export function scanHtmlFacts(txt) {
  const facts = { has_lang: false, has_viewport: false, positive_tabindex: 0 };
  const lower = txt.toLowerCase();
  let i = 0;
  const n = txt.length;
  while (i < n) {
    const lt = txt.indexOf("<", i);
    if (lt < 0) break;
    if (txt.startsWith("<!--", lt)) {
      const end = txt.indexOf("-->", lt + 4);
      i = end < 0 ? n : end + 3;
      continue;
    }
    if (txt.startsWith("<!", lt) || txt.startsWith("<?", lt) || txt.startsWith("</", lt)) {
      const end = txt.indexOf(">", lt);
      i = end < 0 ? n : end + 1;
      continue;
    }
    const tagMatch = /^<([A-Za-z][^\s/>]*)/.exec(txt.slice(lt, lt + 128));
    if (!tagMatch) {
      i = lt + 1;
      continue;
    }
    const tag = tagMatch[1].toLowerCase();
    // Find the tag's closing '>' respecting quoted attribute values.
    let j = lt + tagMatch[0].length;
    let quote = null;
    let tagEnd = -1;
    while (j < n) {
      const c = txt[j];
      if (quote) {
        if (c === quote) quote = null;
      } else if (c === '"' || c === "'") {
        quote = c;
      } else if (c === ">") {
        tagEnd = j;
        break;
      }
      j += 1;
    }
    if (tagEnd < 0) break;
    const attrText = txt.slice(lt + tagMatch[0].length, tagEnd);
    const attrs = {};
    const attrRe = /([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
    let am;
    while ((am = attrRe.exec(attrText)) !== null) {
      const name = am[1].toLowerCase();
      const value = am[2] !== undefined ? am[2] : am[3] !== undefined ? am[3] : am[4] !== undefined ? am[4] : null;
      attrs[name] = value === null ? null : decodeAttrEntities(value);
    }
    if (tag === "html" && attrs.lang) facts.has_lang = true;
    if (tag === "meta" && (attrs.name || "").toLowerCase() === "viewport") facts.has_viewport = true;
    if (attrs.tabindex !== undefined && attrs.tabindex !== null) {
      const v = parseInt(attrs.tabindex, 10);
      if (!Number.isNaN(v) && String(v) === attrs.tabindex.trim().replace(/^\+/, "") && v > 0) {
        facts.positive_tabindex += 1;
      } else if (/^\s*[+-]?\d+\s*$/.test(attrs.tabindex) && parseInt(attrs.tabindex, 10) > 0) {
        facts.positive_tabindex += 1;
      }
    }
    i = tagEnd + 1;
    if (tag === "script" || tag === "style") {
      const close = lower.indexOf(`</${tag}`, i);
      if (close < 0) break;
      i = close;
    }
  }
  return facts;
}

function decodeAttrEntities(value) {
  return value
    .replace(/&#x([0-9a-fA-F]+);/g, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

// ---- Checks from scan_pack_common.py ----

export function checkZeroSqlBoundary(root) {
  const findings = [];
  const targets = [];
  for (const sub of ["src/views", "src/shell"]) {
    const d = join(root, sub);
    if (existsSync(d) && statSync(d).isDirectory()) targets.push(...walkRepoFiles(d, [".ts", ".tsx"]));
  }
  const importRe = /(?:import|from)\s+[^'"]*['"]([^'"]+)['"]/g;
  const storeDbRe = /\bstore\.db\b/;
  const queryRe = /\.(?:query|queryOne)\s*\(/;
  for (const p of targets) {
    const txt = readTextSafe(p);
    if (txt === null) continue;
    const relp = relPosix(root, p);
    pySplitlines(txt).forEach((line, i) => {
      const lineno = i + 1;
      const stripped = line.trim();
      if (stripped.startsWith("//") || stripped.startsWith("*")) return;
      importRe.lastIndex = 0;
      let m;
      while ((m = importRe.exec(line)) !== null) {
        const spec = m[1];
        for (const banned of BANNED_CORE_IMPORTS) {
          if (spec.endsWith(banned) || spec.includes(`/${banned}`)) {
            findings.push(makeFinding(
              "zero_sql_boundary", "g1/banned-core-import", "error", relp,
              `Banned direct core import '${spec}' (must use src/core/ports).`, lineno
            ));
          }
        }
      }
      if (storeDbRe.test(line)) {
        findings.push(makeFinding(
          "zero_sql_boundary", "g1/store-db-access", "error", relp,
          "Direct store.db access forbidden under src/views and src/shell.", lineno
        ));
      }
      if (queryRe.test(line)) {
        findings.push(makeFinding(
          "zero_sql_boundary", "g1/direct-sql-query", "error", relp,
          "Direct .query() / .queryOne() call forbidden under src/views and src/shell.", lineno
        ));
      }
    });
  }
  const status = findings.some((f) => f.severity === "error") ? "FAIL" : "PASS";
  return [status, findings, { scanned_files: targets.length, error_count: findings.length }];
}

export function checkFileSwProhibition(root) {
  const findings = [];
  const targets = [];
  const srcDir = join(root, "src");
  if (existsSync(srcDir) && statSync(srcDir).isDirectory()) {
    targets.push(...walkRepoFiles(srcDir, [".ts", ".tsx", ".js", ".mjs", ".html"]));
  }
  const distHtml = join(root, "dist", "tracker-app.html");
  if (existsSync(distHtml) && statSync(distHtml).isFile()) targets.push(distHtml);
  for (const p of targets) {
    const txt = readTextSafe(p);
    if (txt === null) continue;
    const relp = relPosix(root, p);
    for (const [ruleName, pat] of SW_PATTERNS) {
      const re = new RegExp(pat.source, pat.flags.includes("g") ? pat.flags : pat.flags + "g");
      let m;
      while ((m = re.exec(txt)) !== null) {
        const lineno = txt.slice(0, m.index).split("\n").length;
        findings.push(makeFinding(
          "file_sw_prohibition", `d3/${ruleName}`, "error", relp,
          `D3 forbids service worker / PWA manifest pattern '${ruleName}' on file:// route.`, lineno
        ));
      }
    }
  }
  const status = findings.some((f) => f.severity === "error") ? "FAIL" : "PASS";
  return [status, findings, { scanned_files: targets.length }];
}

export function checkZeroNetworkDist(root) {
  const findings = [];
  const distHtml = join(root, "dist", "tracker-app.html");
  if (!existsSync(distHtml) || !statSync(distHtml).isFile()) {
    return ["FAIL", [makeFinding("zero_network_dist", "r1/missing-dist", "error", "dist/tracker-app.html", "Missing dist/tracker-app.html.")], { exists: false }];
  }
  const txt = readTextSafe(distHtml) || "";
  const size = statSync(distHtml).size;
  if (size > DIST_HTML_MAX_BYTES) {
    findings.push(makeFinding(
      "zero_network_dist", "perf/dist-size-cap", "notice", "dist/tracker-app.html",
      `dist/tracker-app.html (${size} bytes) exceeds 5 MiB advisory cap.`
    ));
  }
  for (const m of txt.matchAll(new RegExp(EXT_TAG_RE.source, "gi"))) {
    findings.push(makeFinding(
      "zero_network_dist", "r1/external-asset-tag", "error", "dist/tracker-app.html",
      `External HTML asset tag detected: ${m[0].slice(0, 100)}`
    ));
  }
  for (const m of txt.matchAll(new RegExp(NETWORK_CALL_RE.source, "g"))) {
    findings.push(makeFinding(
      "zero_network_dist", "r1/external-fetch-call", "error", "dist/tracker-app.html",
      `External network call detected: ${m[0].slice(0, 100)}`
    ));
  }
  const urls = [...new Set(txt.match(URL_RE) || [])].sort();
  const allowed = urls.filter((u) => ALLOWED_EXTERNAL_SUBSTRINGS.some((a) => u.startsWith(a)));
  const unknown = urls.filter((u) => !allowed.includes(u));
  for (const u of unknown) {
    findings.push(makeFinding(
      "zero_network_dist", "r1/unallowlisted-url-string", "notice", "dist/tracker-app.html",
      `Unallowlisted URL string (verify non-fetchable doc/comment): ${u.slice(0, 120)}`
    ));
  }
  const hasErr = findings.some((f) => f.severity === "error");
  return [hasErr ? "FAIL" : "PASS", findings, {
    dist_size_bytes: size,
    total_url_strings: urls.length,
    allowlisted_url_count: allowed.length,
    unallowlisted_url_count: unknown.length,
  }];
}

export function checkBundleSizeCap(zipPath) {
  if (zipPath === null) {
    return ["PASS", [], { checked: false, reason: "directory target (no zip archive provided)" }];
  }
  const size = statSync(zipPath).size;
  const findings = [];
  if (size >= BUNDLE_MAX_BYTES) {
    findings.push(makeFinding(
      "bundle_size_cap", "bundle/size-cap-10mb", "error", zipPath.split(sep).pop(),
      `Bundle size ${size} bytes exceeds 10 MiB (${BUNDLE_MAX_BYTES} bytes) cap.`
    ));
  }
  return [findings.length ? "FAIL" : "PASS", findings, { checked: true, size_bytes: size, cap_bytes: BUNDLE_MAX_BYTES }];
}

export function checkRequiredArtifacts(root) {
  const findings = [];
  const requiredExact = ["dist/tracker-app.html", "eslint.config.mjs", "package.json", "tsconfig.json"];
  const foundMap = {};
  for (const relp of requiredExact) {
    const ok = existsSync(join(root, relp)) && statSync(join(root, relp)).isFile();
    foundMap[relp] = ok ? relp : null;
    if (!ok) {
      findings.push(makeFinding("required_artifacts", "docs/missing-core-file", "error", relp, `Required file missing: ${relp}`));
    }
  }
  const allFiles = walkRepoFiles(root);
  const relPaths = allFiles.map((p) => relPosix(root, p));
  const findNamed = (filename) => relPaths.filter((rp) => rp.split("/").pop() === filename);
  for (const fname of ["behavioral_manifest.md", "checks.json", "ax_skeleton.json"]) {
    const matches = findNamed(fname);
    foundMap[fname] = matches.length ? matches[0] : null;
    if (!matches.length) {
      findings.push(makeFinding("required_artifacts", "docs/missing-lane-artifact", "error", fname, `Required lane artifact missing: ${fname}`));
    }
  }
  const eslintReports = findNamed("eslint-report.json");
  foundMap["eslint-report.json"] = eslintReports.length ? eslintReports[0] : null;
  if (!eslintReports.length) {
    findings.push(makeFinding(
      "required_artifacts", "docs/missing-eslint-report", "notice", "eslint-report.json",
      "Optional-but-recommended eslint-report.json (-f json) not bundled inside archive."
    ));
  }
  const status = findings.some((f) => f.severity === "error") ? "FAIL" : "PASS";
  return [status, findings, { found: foundMap }];
}

export function checkAxAndPngCompleteness(root) {
  const findings = [];
  const allFiles = walkRepoFiles(root);
  const pngFiles = allFiles.filter((p) => suffixLower(p) === ".png").map((p) => relPosix(root, p));
  if (pngFiles.length === 0) {
    findings.push(makeFinding("ax_png_completeness", "evidence/no-bundled-pngs", "error", ".", "Zero PNG screenshots bundled in lane archive."));
  } else if (pngFiles.length < MIN_BUNDLED_PNGS) {
    findings.push(makeFinding(
      "ax_png_completeness", "evidence/low-png-count", "notice", ".",
      `Only ${pngFiles.length} PNG screenshots bundled (recommended >= ${MIN_BUNDLED_PNGS}).`
    ));
  }

  const axFiles = allFiles.filter((p) => p.split(sep).pop() === "ax_skeleton.json");
  let axEntryCount = 0;
  let axKeys = [];
  if (axFiles.length === 0) {
    findings.push(makeFinding("ax_png_completeness", "evidence/missing-ax-skeleton", "error", "ax_skeleton.json", "ax_skeleton.json missing."));
  } else {
    const axPath = axFiles[0];
    const relp = relPosix(root, axPath);
    const txt = readTextSafe(axPath);
    let data = null;
    let parsed = true;
    try {
      data = JSON.parse(txt || "");
    } catch (exc) {
      parsed = false;
      findings.push(makeFinding("ax_png_completeness", "evidence/invalid-ax-json", "error", relp, `Invalid JSON in ax_skeleton.json: ${exc.message}`));
    }
    if (parsed && data !== null && typeof data === "object" && !Array.isArray(data)) {
      if ("captures" in data && data.captures && typeof data.captures === "object" && !Array.isArray(data.captures)) {
        axKeys = Object.keys(data.captures).sort();
      } else if ("entries" in data && (Array.isArray(data.entries) || (data.entries && typeof data.entries === "object"))) {
        axKeys = Array.isArray(data.entries) ? data.entries.map((_, i) => String(i)) : Object.keys(data.entries).sort();
      } else if ("snapshots" in data && (Array.isArray(data.snapshots) || (data.snapshots && typeof data.snapshots === "object"))) {
        axKeys = Array.isArray(data.snapshots) ? data.snapshots.map((_, i) => String(i)) : Object.keys(data.snapshots).sort();
      } else if ("views" in data && data.views && typeof data.views === "object" && !Array.isArray(data.views)) {
        axKeys = Object.keys(data.views).sort();
      } else if ("routes" in data && data.routes && typeof data.routes === "object" && !Array.isArray(data.routes)) {
        axKeys = Object.keys(data.routes).sort();
      } else {
        axKeys = Object.keys(data).sort();
      }
      axEntryCount = axKeys.length;
      const blob = JSON.stringify(data);
      const has1440 = axKeys.some((k) => k.includes("1440")) || blob.includes("1440");
      const has390 = axKeys.some((k) => k.includes("390")) || blob.includes("390");
      if (!has1440 || !has390) {
        findings.push(makeFinding(
          "ax_png_completeness", "evidence/ax-missing-viewport", "notice", relp,
          `Expected both 1440px and 390px entries in ax_skeleton.json (found 1440=${has1440 ? "True" : "False"}, 390=${has390 ? "True" : "False"}).`
        ));
      }
    } else if (parsed && Array.isArray(data)) {
      axEntryCount = data.length;
      const blob = JSON.stringify(data);
      if (!blob.includes("1440") || !blob.includes("390")) {
        findings.push(makeFinding(
          "ax_png_completeness", "evidence/ax-missing-viewport", "notice", relp,
          "ax_skeleton.json list lacks 1440 or 390 viewport markers."
        ));
      }
    }
  }

  const status = findings.some((f) => f.severity === "error") ? "FAIL" : "PASS";
  return [status, findings, { png_count: pngFiles.length, ax_entry_count: axEntryCount, ax_sample_keys: axKeys.slice(0, 12) }];
}

export function checkChecksJsonIntegrity(root) {
  const findings = [];
  const matches = walkRepoFiles(root).filter((p) => p.split(sep).pop() === "checks.json");
  if (matches.length === 0) {
    return ["FAIL", [makeFinding("checks_json_integrity", "verify/missing-checks-json", "error", "checks.json", "Missing checks.json.")], {}];
  }
  const cpath = matches[0];
  const relp = relPosix(root, cpath);
  let data;
  try {
    data = JSON.parse(readTextSafe(cpath) || "");
  } catch (exc) {
    return ["FAIL", [makeFinding("checks_json_integrity", "verify/invalid-checks-json", "error", relp, `Invalid JSON: ${exc.message}`)], {}];
  }

  const consoleErrs = data.console_errors ?? [];
  const pageErrs = data.page_errors ?? [];
  if (Array.isArray(consoleErrs) && consoleErrs.length) {
    findings.push(makeFinding("checks_json_integrity", "verify/console-errors", "error", relp, `Non-empty console_errors (${consoleErrs.length}).`));
  }
  if (Array.isArray(pageErrs) && pageErrs.length) {
    findings.push(makeFinding("checks_json_integrity", "verify/page-errors", "error", relp, `Non-empty page_errors (${pageErrs.length}).`));
  }
  if ("all_pass" in data && data.all_pass !== true) {
    findings.push(makeFinding("checks_json_integrity", "verify/all-pass-false", "error", relp, "checks.json all_pass is not true."));
  }
  if ("zero_errors" in data && data.zero_errors !== true) {
    findings.push(makeFinding("checks_json_integrity", "verify/zero-errors-false", "error", relp, "checks.json zero_errors is not true."));
  }

  const polaritiesFound = [];
  if (Array.isArray(data.contrast)) {
    for (const entry of data.contrast) {
      if (entry && typeof entry === "object" && entry.polarity) {
        polaritiesFound.push(String(entry.polarity).toLowerCase());
        for (const [k, v] of Object.entries(entry)) {
          if (k !== "polarity" && typeof v === "number" && v < 4.5) {
            findings.push(makeFinding(
              "checks_json_integrity", "a11y/contrast-below-aa", "error", relp,
              `Contrast ${entry.polarity}.${k}=${v} < 4.5 WCAG AA floor.`
            ));
          }
        }
      }
    }
  } else if (data.wcag_aa && typeof data.wcag_aa === "object" && !Array.isArray(data.wcag_aa)) {
    for (const [pol, info] of Object.entries(data.wcag_aa)) {
      polaritiesFound.push(String(pol).toLowerCase());
      if (info && typeof info === "object" && info.aa_pass_all === false) {
        findings.push(makeFinding(
          "checks_json_integrity", "a11y/contrast-below-aa", "error", relp,
          `wcag_aa.${pol}.aa_pass_all is false.`
        ));
      }
    }
  }
  if (Array.isArray(data.polarities)) {
    for (const pol of data.polarities) {
      if (pol) polaritiesFound.push(String(pol).toLowerCase());
    }
  }
  if (new Set(polaritiesFound).size < 3) {
    findings.push(makeFinding(
      "checks_json_integrity", "a11y/missing-polarity-coverage", "notice", relp,
      `Expected 3 polarities (Light/Day, Dark/Dusk, NVG); found ${JSON.stringify([...new Set(polaritiesFound)].sort())}.`
    ));
  }

  const eslintErrors = data.eslint_errors ?? 0;
  if (eslintErrors !== 0 && eslintErrors !== null && eslintErrors !== undefined) {
    findings.push(makeFinding("checks_json_integrity", "lint/eslint-errors", "error", relp, `eslint_errors=${eslintErrors}`));
  }
  const eslintWarnings = data.eslint_warnings ?? 0;
  if (eslintWarnings !== 0 && eslintWarnings !== null && eslintWarnings !== undefined) {
    findings.push(makeFinding("checks_json_integrity", "lint/eslint-warnings", "notice", relp, `eslint_warnings=${eslintWarnings}`));
  }

  const erMatches = walkRepoFiles(root).filter((p) => p.split(sep).pop() === "eslint-report.json");
  let eslintReportErrors = null;
  if (erMatches.length) {
    try {
      const erData = JSON.parse(readTextSafe(erMatches[0]) || "");
      if (Array.isArray(erData)) {
        eslintReportErrors = erData.reduce((n, item) => n + (item && typeof item === "object" ? Number(item.errorCount || 0) : 0), 0);
        const eslintReportWarns = erData.reduce((n, item) => n + (item && typeof item === "object" ? Number(item.warningCount || 0) : 0), 0);
        if (eslintReportErrors > 0 || eslintReportWarns > 0) {
          findings.push(makeFinding(
            "checks_json_integrity", "lint/eslint-report-nonzero",
            eslintReportErrors > 0 ? "error" : "notice",
            relPosix(root, erMatches[0]),
            `eslint-report.json reports ${eslintReportErrors} errors, ${eslintReportWarns} warnings.`
          ));
        }
      }
    } catch {
      findings.push(makeFinding(
        "checks_json_integrity", "lint/eslint-report-invalid", "error",
        relPosix(root, erMatches[0]), "Invalid JSON in eslint-report.json."
      ));
    }
  }

  const status = findings.some((f) => f.severity === "error") ? "FAIL" : "PASS";
  return [status, findings, { polarities: [...new Set(polaritiesFound)].sort(), eslint_report_errors: eslintReportErrors }];
}
