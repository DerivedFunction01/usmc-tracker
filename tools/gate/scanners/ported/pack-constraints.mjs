#!/usr/bin/env node
// Deterministic pack-agnostic constraint scanner (port of
// scripts/gates/scan_pack_constraints.py + scan_pack_common.py,
// port-pack-constraints): 19 checks, one copy. The seven checks and
// shared constants from scan_pack_common.py live in
// tools/gate/pack-common.mjs.
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join, resolve, sep } from "node:path";
import { readZipMembers } from "../../zip-members.mjs";
import { xmlWellFormedError } from "../../xml-check.mjs";
import {
  BARE_GIT_RE,
  CRED_RE,
  FOLDER_CREEP_FILES,
  FOLDER_MAX_FILES,
  FROZEN_BASELINES,
  HEREDOC_RE,
  LITERAL_PATTERNS,
  PY_DASH_C,
  SCHEMA_VERSION,
  SECURITY_PATTERNS,
  SHELL_CHAIN_RE,
  SHELL_PIPE_RE,
  checkAxAndPngCompleteness,
  checkBundleSizeCap,
  checkChecksJsonIntegrity,
  checkFileSwProhibition,
  checkRequiredArtifacts,
  checkZeroNetworkDist,
  checkZeroSqlBoundary,
  fileHashes,
  isPlaceholder,
  makeFinding,
  pySplitlines,
  readTextSafe,
  relPosix,
  scanHtmlFacts,
  walkRepoFiles,
} from "../../pack-common.mjs";

const FILE_MAX_LINES_I = 800;
const FILE_CREEP_LINES_I = 700;
const M31_ITER_ROOT = "M31 Modeling Iterations";
const M31_ITER_SUBFOLDERS = ["Modeling", "Assemblies", "Views", "Verification"];
const M31_ITER_RE = /(?:^|[_\-/])iter-\d+(?:[_\-./]|$)/i;
const M31_ITER_DIR_RE = /^iter-\d+$/i;
const ALLOWED_VARIANT_WEIGHTS = ["lightweight", "full"];
const ALLOWED_MEDIA_KINDS = ["depicts", "documents", "evidences"];
const STAND_IN_GRADES = ["photo_stand_in", "stand_in"];

function suffixLower(p) {
  const name = p.split(sep).pop();
  const idx = name.lastIndexOf(".");
  if (idx <= 0) return "";
  return name.slice(idx).toLowerCase();
}

function checkFrozenArchives(root, frozenDir) {
  const findings = [];
  for (const p of walkRepoFiles(root, [".zip"])) {
    const name = p.split(sep).pop();
    if (Object.prototype.hasOwnProperty.call(FROZEN_BASELINES, name)) {
      findings.push(makeFinding(
        "frozen_archive_protection", "provenance/embedded-frozen-archive", "error",
        relPosix(root, p),
        `Frozen baseline archive '${name}' must not be embedded inside lane bundle.`
      ));
    }
  }
  const verified = {};
  if (frozenDir && existsSync(frozenDir) && statSync(frozenDir).isDirectory()) {
    for (const [fname, spec] of Object.entries(FROZEN_BASELINES)) {
      const fp = join(frozenDir, fname);
      if (!existsSync(fp) || !statSync(fp).isFile()) {
        verified[fname] = "not_present";
        continue;
      }
      const h = fileHashes(fp);
      if (h.size_bytes !== spec.size_bytes || h.md5 !== spec.md5) {
        verified[fname] = "MISMATCH";
        findings.push(makeFinding(
          "frozen_archive_protection", "provenance/frozen-checksum-mismatch", "error",
          fname,
          `Frozen baseline ${spec.label} mismatch: got size=${h.size_bytes} md5=${h.md5}.`
        ));
      } else {
        verified[fname] = "OK";
      }
    }
  }
  const status = findings.some((f) => f.severity === "error") ? "FAIL" : "PASS";
  return [status, findings, { verified_external: verified }];
}

function checkA11yStaticHtml(root) {
  const distHtml = join(root, "dist", "tracker-app.html");
  if (!existsSync(distHtml) || !statSync(distHtml).isFile()) {
    return ["FAIL", [makeFinding("a11y_static_html", "a11y/missing-html", "error", "dist/tracker-app.html", "Missing dist/tracker-app.html.")], {}];
  }
  const findings = [];
  const facts = scanHtmlFacts(readTextSafe(distHtml) || "");
  if (!facts.has_lang) {
    findings.push(makeFinding("a11y_static_html", "a11y-static/html-lang", "error", "dist/tracker-app.html", "<html> element missing lang attribute."));
  }
  if (!facts.has_viewport) {
    findings.push(makeFinding("a11y_static_html", "a11y-static/missing-viewport", "error", "dist/tracker-app.html", "Missing <meta name='viewport'>."));
  }
  if (facts.positive_tabindex > 0) {
    findings.push(makeFinding("a11y_static_html", "a11y-static/tabindex", "error", "dist/tracker-app.html", `Found ${facts.positive_tabindex} positive tabindex attribute(s).`));
  }
  const status = findings.length ? "FAIL" : "PASS";
  return [status, findings, { has_lang: facts.has_lang, has_viewport: facts.has_viewport }];
}

function checkSecurityAndLiterals(root) {
  const findings = [];
  const targets = [];
  for (const sub of ["src", "tools"]) {
    const d = join(root, sub);
    if (existsSync(d) && statSync(d).isDirectory()) {
      targets.push(...walkRepoFiles(d, [".py", ".ts", ".tsx", ".mjs", ".js"]));
    }
  }
  for (const p of targets) {
    const txt = readTextSafe(p);
    if (txt === null) continue;
    const relp = relPosix(root, p);
    const isPy = suffixLower(p) === ".py";
    pySplitlines(txt).forEach((line, idx) => {
      const lineno = idx + 1;
      if (isPy) {
        for (const [ruleName, pat] of SECURITY_PATTERNS) {
          if (pat.test(line)) {
            findings.push(makeFinding("security_and_literals", `security-baseline/${ruleName}`, "error", relp, `Banned dynamic/unsafe pattern '${ruleName}'.`, lineno));
          }
        }
      }
      for (const [ruleName, pat] of LITERAL_PATTERNS) {
        if (pat.test(line)) {
          findings.push(makeFinding("security_and_literals", `literal/${ruleName}`, "error", relp, `Sensitive literal pattern '${ruleName}' detected (content withheld).`, lineno));
        }
      }
      const m = line.match(CRED_RE);
      if (m && !isPlaceholder(m[2])) {
        findings.push(makeFinding("security_and_literals", "literal/credential-shaped", "error", relp, "Non-placeholder credential assignment detected (content withheld).", lineno));
      }
    });
  }
  const status = findings.length ? "FAIL" : "PASS";
  return [status, findings, { scanned_files: targets.length }];
}

function checkStructureHygiene(root) {
  const findings = [];
  const codeFiles = walkRepoFiles(root, [".py", ".ts", ".tsx", ".mjs", ".js"]);
  for (const p of codeFiles) {
    const txt = readTextSafe(p);
    if (txt === null) continue;
    const nlines = pySplitlines(txt).length;
    const relp = relPosix(root, p);
    if (nlines > FILE_MAX_LINES_I) {
      findings.push(makeFinding("structure_hygiene", "length/over-cap", "error", relp, `File has ${nlines} lines (cap ${FILE_MAX_LINES_I}).`));
    } else if (nlines >= FILE_CREEP_LINES_I) {
      findings.push(makeFinding("structure_hygiene", "length/creep-band", "notice", relp, `File has ${nlines} lines (creep band ${FILE_CREEP_LINES_I}-${FILE_MAX_LINES_I}).`));
    }
  }
  const folderCounts = new Map();
  for (const p of walkRepoFiles(root)) {
    const parent = relPosix(root, dirname(p)) || ".";
    // The pack-asset layout specification (section 2) carries the
    // directory cap's index exclusion: class manifests at a pack's
    // assets/ root are that subtree's index, not its content, and
    // stand outside the cap's count at any class count. The
    // pack-layout leg applies the exclusion under the same shared
    // cap constants; this leg reads the same folders, so it counts
    // them the same way. Content files at the root count in full.
    const parts = parent.split("/");
    const isPackAssetsRoot =
      parts.length >= 3 && parts[parts.length - 3] === "packs" && parts[parts.length - 1] === "assets";
    if (isPackAssetsRoot && p.split(sep).pop().endsWith("-manifest.json")) continue;
    folderCounts.set(parent, (folderCounts.get(parent) || 0) + 1);
  }
  const viewsIterSubfolders = [];
  for (const folder of [...folderCounts.keys()].sort()) {
    const count = folderCounts.get(folder);
    const fparts = folder.split("/");
    if (fparts.length >= 2 && fparts[fparts.length - 2] === "Views" && M31_ITER_DIR_RE.test(fparts[fparts.length - 1])) {
      viewsIterSubfolders.push(folder);
    }
    const hint = fparts[fparts.length - 1] === "Views" ? " (archive by Views/iter-<n>/ subfolders)" : "";
    if (count > FOLDER_MAX_FILES) {
      findings.push(makeFinding("structure_hygiene", "folder_density/over-cap", "error", folder, `Folder has ${count} direct files (cap ${FOLDER_MAX_FILES})${hint}.`));
    } else if (count >= FOLDER_CREEP_FILES) {
      findings.push(makeFinding("structure_hygiene", "folder_density/creep-band", "notice", folder, `Folder has ${count} direct files (creep band ${FOLDER_CREEP_FILES}-${FOLDER_MAX_FILES})${hint}.`));
    }
  }
  const status = findings.some((f) => f.severity === "error") ? "FAIL" : "PASS";
  return [status, findings, {
    code_files_checked: codeFiles.length,
    folders_checked: folderCounts.size,
    views_iter_subfolders: viewsIterSubfolders.sort(),
  }];
}

function scanShellLine(relp, lineno, line, findings) {
  const stripped = line.trim();
  if (!stripped || stripped.startsWith("#")) return;
  if (PY_DASH_C.test(line)) {
    findings.push(makeFinding("bash_script_hygiene", "hygiene/inline-python-c", "error", relp, "Inline python -c violates standalone script rule.", lineno));
  }
  if (HEREDOC_RE.test(line)) {
    findings.push(makeFinding("bash_script_hygiene", "hygiene/heredoc", "error", relp, "Heredoc violates standalone script rule.", lineno));
  }
  if (SHELL_PIPE_RE.test(line)) {
    findings.push(makeFinding("bash_script_hygiene", "hygiene/bash-pipe", "notice", relp, "Shell pipe detected; prefer standalone Python script.", lineno));
  }
  if (SHELL_CHAIN_RE.test(line)) {
    findings.push(makeFinding("bash_script_hygiene", "hygiene/bash-and-chain", "notice", relp, "Shell '&&' chaining detected; prefer standalone Python script.", lineno));
  }
  if (BARE_GIT_RE.test(line)) {
    findings.push(makeFinding("bash_script_hygiene", "hygiene/bare-git-command", "error", relp, "Bare git command in bash/doc violates standalone script rule.", lineno));
  }
}

function checkBashScriptHygiene(root, singleFile = null) {
  const findings = [];
  const files = singleFile !== null ? [singleFile] : walkRepoFiles(root, [".sh", ".py", ".md"]);
  let scanned = 0;
  for (const p of files) {
    const txt = readTextSafe(p);
    if (txt === null) continue;
    scanned += 1;
    const relp = singleFile !== null ? p.split(sep).pop() : relPosix(root, p);
    const suffix = suffixLower(p);
    const lines = pySplitlines(txt);
    if (suffix === ".sh") {
      lines.forEach((line, idx) => scanShellLine(relp, idx + 1, line, findings));
    } else if (suffix === ".md") {
      let inShellFence = false;
      lines.forEach((line, idx) => {
        const lineno = idx + 1;
        const st = line.trim();
        if (st.startsWith("```")) {
          const rest = st.slice(3).trim();
          const lang = rest ? rest.toLowerCase().split(/\s+/)[0] : "";
          inShellFence = !inShellFence && ["sh", "bash", "shell", "zsh"].includes(lang);
          return;
        }
        if (inShellFence) scanShellLine(relp, lineno, line, findings);
      });
    } else if (suffix === ".py") {
      lines.forEach((line, idx) => {
        const lineno = idx + 1;
        const st = line.trim();
        if (st.startsWith("#") || line.includes("re.compile(") || line.includes("re.search(")) return;
        if (SECURITY_PATTERNS[5][1].test(line)) {
          findings.push(makeFinding("bash_script_hygiene", "hygiene/subprocess-shell-true", "error", relp, "subprocess with unsafe shell mode violates fixed-argv hygiene.", lineno));
        }
        if (PY_DASH_C.test(line) && !line.includes("make_finding") && !line.includes("violates")) {
          findings.push(makeFinding("bash_script_hygiene", "hygiene/inline-python-c-in-py", "error", relp, "Python helper invokes inline python -c.", lineno));
        }
        if (HEREDOC_RE.test(line) && !line.includes("make_finding") && !line.includes("violates")) {
          findings.push(makeFinding("bash_script_hygiene", "hygiene/heredoc-in-py", "notice", relp, "Python helper embeds shell heredoc marker.", lineno));
        }
      });
    }
  }
  const status = findings.some((f) => f.severity === "error") ? "FAIL" : "PASS";
  return [status, findings, { scanned_files: scanned }];
}

function checkSvgXmlValidity(root) {
  const findings = [];
  const svgs = walkRepoFiles(root).filter((p) => suffixLower(p) === ".svg");
  let invalid = 0;
  let doubleEscaped = 0;
  for (const svg of svgs) {
    const relp = relPosix(root, svg);
    const txt = readTextSafe(svg) || "";
    if (txt.includes("&amp;quot;")) {
      doubleEscaped += 1;
      findings.push(makeFinding("svg_xml_validity", "svg/double-escaped-entity", "error", relp, "Double-escaped &amp;quot; entity detected."));
    }
    const err = xmlWellFormedError(txt);
    if (err !== null) {
      invalid += 1;
      findings.push(makeFinding("svg_xml_validity", "svg/xml-parse-error", "error", relp, `Strict XML parse failed: ${err}`));
    }
  }
  const status = findings.some((f) => f.severity === "error") ? "FAIL" : "PASS";
  return [status, findings, { svg_count: svgs.length, invalid, double_escaped: doubleEscaped }];
}

function checkZeroAiNoEndpoint(root) {
  const findings = [];
  const forbidden = [
    "api." + "ope" + "nai.com",
    "generativelanguage.googleapis.com",
    "api." + "anth" + "ropic.com",
  ];
  const distFiles = walkRepoFiles(root).filter((p) => {
    const suf = suffixLower(p);
    if (![".html", ".js", ".mjs"].includes(suf)) return false;
    const rel = "/" + relPosix(root, p);
    return rel.includes("/dist/") || p.split(sep).pop() === "tracker-app.raw.html";
  });
  let hits = 0;
  for (const df of distFiles) {
    const relp = relPosix(root, df);
    const txt = readTextSafe(df) || "";
    for (const pat of forbidden) {
      if (txt.includes(pat)) {
        hits += 1;
        findings.push(makeFinding("zero_ai_no_endpoint", "ai/hardcoded-endpoint", "error", relp, `Forbidden hardcoded LLM endpoint in dist bundle: ${pat}`));
      }
    }
  }
  const status = findings.some((f) => f.severity === "error") ? "FAIL" : "PASS";
  return [status, findings, { dist_files_checked: distFiles.length, hits }];
}

function checkThreeLayerBleed(root) {
  const findings = [];
  const allFiles = walkRepoFiles(root);
  const exts = new Set(allFiles.map((p) => suffixLower(p)));
  const hasSpatial = exts.has(".obj") || exts.has(".svg");
  const hasCode = exts.has(".ts") || exts.has(".tsx") || exts.has(".html");
  for (const p of allFiles) {
    const relp = relPosix(root, p);
    const suf = suffixLower(p);
    if ([".sqlite", ".sqlite3", ".duckdb"].includes(suf)) {
      findings.push(makeFinding("three_layer_bleed", "layer/records-db-bleed", "error", relp, `Records database binary ${suf} bundled in archive.`));
    }
    if (hasSpatial && !hasCode && [".js", ".ts", ".tsx", ".sql"].includes(suf)) {
      findings.push(makeFinding("three_layer_bleed", "layer/code-in-assets", "error", relp, `Code file ${suf} found inside spatial-assets bundle.`));
    }
  }
  const status = findings.some((f) => f.severity === "error") ? "FAIL" : "PASS";
  return [status, findings, { files_checked: allFiles.length, has_spatial: hasSpatial, has_code: hasCode }];
}

function* walkJsonNodes(node, pathHint = "") {
  if (node && typeof node === "object" && !Array.isArray(node)) {
    yield [node, pathHint];
    for (const [k, v] of Object.entries(node)) {
      const sub = pathHint ? `${pathHint}.${k}` : String(k);
      yield* walkJsonNodes(v, sub);
    }
  } else if (Array.isArray(node)) {
    for (let idx = 0; idx < node.length; idx += 1) {
      yield* walkJsonNodes(node[idx], `${pathHint}[${idx}]`);
    }
  }
}

function pyStr(v) {
  if (v === null || v === undefined) return "None";
  if (v === true) return "True";
  if (v === false) return "False";
  return String(v);
}

// Python truthiness for JSON-shaped values (empty dict/list/string are falsy).
function pyTruthy(v) {
  if (v === null || v === undefined || v === false || v === 0 || v === "") return false;
  if (Array.isArray(v)) return v.length > 0;
  if (typeof v === "object") return Object.keys(v).length > 0;
  return true;
}

function checkCorpusVariantWeight(root) {
  const findings = [];
  const targets = walkRepoFiles(root, [".json"]).filter((p) =>
    ["checks.json", "verification_summary.json", "manifest.json", "variant_manifest.json"].includes(p.split(sep).pop()));
  const foundWeights = [];
  for (const p of targets) {
    const relp = relPosix(root, p);
    let data;
    try {
      data = JSON.parse(readTextSafe(p) || "");
    } catch {
      continue;
    }
    if (data && typeof data === "object" && !Array.isArray(data) && "variant_weight" in data) {
      const val = pyStr(data.variant_weight).trim();
      foundWeights.push({ path: relp, variant_weight: val });
      if (!ALLOWED_VARIANT_WEIGHTS.includes(val)) {
        findings.push(makeFinding("corpus_variant_weight", "corpus/invalid-variant-weight", "error", relp, `Invalid variant_weight '${val}' (must be lightweight or full).`));
      }
    }
  }
  if (foundWeights.length === 0) {
    findings.push(makeFinding("corpus_variant_weight", "corpus/missing-variant-weight", "notice", "checks.json", "Missing variant_weight metadata (expected 'lightweight' or 'full')."));
  }
  const status = findings.some((f) => f.severity === "error") ? "FAIL" : "PASS";
  return [status, findings, { checked_files: targets.length, declared: foundWeights }];
}

function checkCorpusM31IterNaming(root) {
  const findings = [];
  let m31Files = 0;
  const isDirectM31Root = basename(resolve(root)) === M31_ITER_ROOT;
  const viewsIterDirs = new Set();
  for (const p of walkRepoFiles(root)) {
    const relp = relPosix(root, p);
    let after;
    if (isDirectM31Root) {
      after = relp;
    } else if (relp.includes(M31_ITER_ROOT)) {
      const idx = relp.indexOf(M31_ITER_ROOT + "/");
      after = idx >= 0 ? relp.slice(idx + M31_ITER_ROOT.length + 1) : relp;
    } else {
      continue;
    }
    m31Files += 1;
    const parts = after.split("/");
    if (parts.length < 2 || !M31_ITER_SUBFOLDERS.includes(parts[0])) {
      findings.push(makeFinding("corpus_m31_iter_naming", "corpus/m31-loose-iteration-file", "notice", relp, "File inside M31 Modeling Iterations/ should live under Modeling, Assemblies, Views, or Verification."));
    }
    const inViewsIterSub = parts.length >= 3 && parts[0] === "Views" && M31_ITER_DIR_RE.test(parts[1]);
    if (inViewsIterSub) viewsIterDirs.add(`${parts[0]}/${parts[1]}`);
    if (!M31_ITER_RE.test(p.split(sep).pop()) && !inViewsIterSub) {
      findings.push(makeFinding("corpus_m31_iter_naming", "corpus/m31-missing-iter-tag", "error", relp, "Artifact inside M31 Modeling Iterations/ missing 'iter-<n>' in filename."));
    }
  }
  const status = findings.some((f) => f.severity === "error") ? "FAIL" : "PASS";
  return [status, findings, {
    m31_files_checked: m31Files,
    direct_root_mode: isDirectM31Root,
    views_iter_subfolders: [...viewsIterDirs].sort(),
  }];
}

function checkCorpusPhotoStandIn(root) {
  const findings = [];
  const jsonFiles = walkRepoFiles(root, [".json"]).filter((p) =>
    !["package-lock.json", "eslint-report.json"].includes(p.split(sep).pop()));
  let standInCount = 0;
  let fabricatedHits = 0;
  for (const p of jsonFiles) {
    const relp = relPosix(root, p);
    let data;
    try {
      data = JSON.parse(readTextSafe(p) || "");
    } catch {
      continue;
    }
    for (const [node, hint] of walkJsonNodes(data)) {
      if (node.metric_dimensions_fabricated === true) {
        fabricatedHits += 1;
        findings.push(makeFinding("corpus_photo_stand_in", "corpus/fabricated-dimensions", "error", relp, `metric_dimensions_fabricated is true at ${hint || "root"}.`));
      }
      const gradeRaw = "rendition_grade" in node ? node.rendition_grade : ("grade" in node ? node.grade : "");
      const grade = pyStr(gradeRaw ?? "").trim().toLowerCase();
      if (STAND_IN_GRADES.includes(grade)) {
        standInCount += 1;
        const callouts = pyTruthy(node.callouts) ? node.callouts : node.anchored_callouts;
        if (Array.isArray(callouts) && callouts.length > 0) {
          findings.push(makeFinding("corpus_photo_stand_in", "corpus/photo-stand-in-with-callouts", "error", relp, `${grade} record at ${hint} has ${callouts.length} fabricated/anchored callout(s).`));
        }
        const mode = "mode" in node ? node.mode : node.completion_mode;
        if (mode !== null && mode !== undefined && pyStr(mode).trim().toLowerCase() !== "redesign") {
          findings.push(makeFinding("corpus_photo_stand_in", "corpus/photo-stand-in-wrong-mode", "error", relp, `${grade} record at ${hint} uses mode '${pyStr(mode)}' (expected 'redesign').`));
        }
      }
      const hintLow = hint.toLowerCase();
      if (hintLow.includes("hotspot") || hintLow.includes("region")) {
        for (const coord of ["x", "y"]) {
          const v = node[coord];
          if (typeof v === "number" && (v < 0.0 || v > 1.0)) {
            findings.push(makeFinding("corpus_photo_stand_in", "corpus/hotspot-out-of-bounds", "error", relp, `Normalized coord ${coord}=${v} outside [0,1] at ${hint}.`));
          }
        }
      }
    }
  }
  const status = findings.some((f) => f.severity === "error") ? "FAIL" : "PASS";
  return [status, findings, { json_files_scanned: jsonFiles.length, stand_in_records: standInCount, fabricated_hits: fabricatedHits }];
}

function checkCorpusMediaMappings(root) {
  const findings = [];
  const overlays = [];
  for (const p of walkRepoFiles(root, [".json"])) {
    const relp = relPosix(root, p);
    const name = p.split(sep).pop();
    if (["package-lock.json", "eslint-report.json", "ax_skeleton.json"].includes(name)) continue;
    let data;
    try {
      data = JSON.parse(readTextSafe(p) || "");
    } catch {
      continue;
    }
    if (!data || typeof data !== "object" || Array.isArray(data)) continue;
    const isOverlay = "scene_bindings" in data || "spatial_edges" in data || "media_mappings" in data || name === "spatial-overlay.json";
    if (!isOverlay) continue;
    overlays.push(relp);
    const mm = data.media_mappings;
    if (mm === null || mm === undefined) {
      findings.push(makeFinding("corpus_media_mappings", "corpus/missing-media-mappings", "notice", relp, "Spatial/media overlay lacks 'media_mappings' substrate (depicts/documents/evidences)."));
    } else if (Array.isArray(mm)) {
      mm.forEach((item, idx) => {
        if (item && typeof item === "object" && !Array.isArray(item)) {
          const kindRaw = "kind" in item ? item.kind : ("coverage_kind" in item ? item.coverage_kind : "");
          const kind = pyStr(kindRaw ?? "").trim().toLowerCase();
          if (!ALLOWED_MEDIA_KINDS.includes(kind)) {
            findings.push(makeFinding("corpus_media_mappings", "corpus/invalid-media-mapping-kind", "error", relp, `media_mappings[${idx}] invalid kind '${kind}' (expected depicts/documents/evidences).`));
          }
        }
      });
    }
    if (!("coverage_gaps" in data)) {
      findings.push(makeFinding("corpus_media_mappings", "corpus/missing-coverage-gaps", "notice", relp, "Spatial/media overlay lacks derived 'coverage_gaps' queue."));
    }
  }
  const status = findings.some((f) => f.severity === "error") ? "FAIL" : "PASS";
  return [status, findings, { overlays_found: overlays }];
}

export function runScan(targetArg, label = null, frozenDir = null) {
  const target = resolve(targetArg);
  let zipPath = null;
  let zipMeta = null;
  let scanRoot = target;
  let tmpDir = null;
  try {
    if (existsSync(target) && statSync(target).isFile() && suffixLower(target) === ".zip") {
      zipPath = target;
      zipMeta = fileHashes(target);
      tmpDir = mkdtempSync(join(tmpdir(), "pack_scan_"));
      scanRoot = tmpDir;
      for (const member of readZipMembers(readFileSync(target))) {
        const dest = resolve(join(tmpDir, member.name));
        if (dest !== tmpDir && !dest.startsWith(tmpDir + sep)) continue;
        if (member.name.endsWith("/")) {
          mkdirSync(dest, { recursive: true });
          continue;
        }
        mkdirSync(dirname(dest), { recursive: true });
        writeFileSync(dest, member.data);
      }
    }
    const runners = [
      ["zero_sql_boundary", () => checkZeroSqlBoundary(scanRoot)],
      ["file_sw_prohibition", () => checkFileSwProhibition(scanRoot)],
      ["zero_network_dist", () => checkZeroNetworkDist(scanRoot)],
      ["bundle_size_cap", () => checkBundleSizeCap(zipPath)],
      ["required_artifacts", () => checkRequiredArtifacts(scanRoot)],
      ["ax_png_completeness", () => checkAxAndPngCompleteness(scanRoot)],
      ["checks_json_integrity", () => checkChecksJsonIntegrity(scanRoot)],
      ["frozen_archive_protection", () => checkFrozenArchives(scanRoot, frozenDir)],
      ["a11y_static_html", () => checkA11yStaticHtml(scanRoot)],
      ["security_and_literals", () => checkSecurityAndLiterals(scanRoot)],
      ["structure_hygiene", () => checkStructureHygiene(scanRoot)],
      ["bash_script_hygiene", () => checkBashScriptHygiene(scanRoot)],
      ["svg_xml_validity", () => checkSvgXmlValidity(scanRoot)],
      ["zero_ai_no_endpoint", () => checkZeroAiNoEndpoint(scanRoot)],
      ["three_layer_bleed", () => checkThreeLayerBleed(scanRoot)],
      ["corpus_variant_weight", () => checkCorpusVariantWeight(scanRoot)],
      ["corpus_m31_iter_naming", () => checkCorpusM31IterNaming(scanRoot)],
      ["corpus_photo_stand_in", () => checkCorpusPhotoStandIn(scanRoot)],
      ["corpus_media_mappings", () => checkCorpusMediaMappings(scanRoot)],
    ];
    const checks = {};
    const allFindings = [];
    for (const [cid, fn] of runners) {
      const [status, flist, metrics] = fn();
      checks[cid] = {
        status,
        errors: flist.filter((f) => f.severity === "error").length,
        notices: flist.filter((f) => f.severity === "notice").length,
        metrics,
      };
      allFindings.push(...flist);
    }
    const totalErrors = allFindings.filter((f) => f.severity === "error").length;
    const totalNotices = allFindings.filter((f) => f.severity === "notice").length;
    return {
      schema: SCHEMA_VERSION,
      captured_at: new Date().toISOString().replace(/\.\d+Z$/, "Z"),
      label: label || basename(target),
      target: basename(target),
      target_kind: zipPath !== null ? "zip" : "directory",
      archive_hashes: zipMeta,
      overall: totalErrors === 0 ? "PASS" : "FAIL",
      summary: {
        checks_total: Object.keys(checks).length,
        checks_passed: Object.values(checks).filter((c) => c.status === "PASS").length,
        checks_failed: Object.values(checks).filter((c) => c.status === "FAIL").length,
        errors: totalErrors,
        notices: totalNotices,
      },
      checks,
      findings: allFindings,
    };
  } finally {
    if (tmpDir !== null) rmSync(tmpDir, { recursive: true, force: true });
  }
}

function runSelfCheck() {
  const selfPath = resolve(new URL(import.meta.url).pathname);
  const [status, flist, metrics] = checkBashScriptHygiene(dirname(selfPath), selfPath);
  const secFindings = [];
  const txt = readTextSafe(selfPath) || "";
  pySplitlines(txt).forEach((line, idx) => {
    if (line.includes("re.compile(") || line.includes("re.search(") || line.trim().startsWith("#")) return;
    for (const [ruleName, pat] of SECURITY_PATTERNS) {
      if (pat.test(line)) {
        secFindings.push(makeFinding("self_security", ruleName, "error", basename(selfPath), `Self-check flagged ${ruleName}.`, idx + 1));
      }
    }
  });
  const allFindings = [...flist, ...secFindings];
  const errors = allFindings.filter((f) => f.severity === "error").length;
  return {
    schema: SCHEMA_VERSION,
    mode: "self-check",
    captured_at: new Date().toISOString().replace(/\.\d+Z$/, "Z"),
    target: basename(selfPath),
    overall: errors === 0 ? "PASS" : "FAIL",
    checks: {
      bash_script_hygiene: { status, metrics },
      security_baseline: { status: secFindings.length ? "FAIL" : "PASS" },
    },
    errors,
    notices: allFindings.filter((f) => f.severity === "notice").length,
    findings: allFindings,
  };
}

function parseArgs(argv) {
  const out = { target: null, label: null, frozenDir: null, outJson: null, selfCheck: false };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--target" && argv[i + 1]) out.target = argv[++i];
    else if (a === "--label" && argv[i + 1]) out.label = argv[++i];
    else if (a === "--frozen-dir" && argv[i + 1]) out.frozenDir = argv[++i];
    else if (a === "--out-json" && argv[i + 1]) out.outJson = argv[++i];
    else if (a === "--self-check") out.selfCheck = true;
  }
  return out;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  let report;
  if (args.selfCheck) {
    report = runSelfCheck();
  } else if (args.target) {
    const target = resolve(args.target);
    if (!existsSync(target)) {
      console.error(`ERROR: target not found: ${target}`);
      return 2;
    }
    report = runScan(target, args.label, args.frozenDir ? resolve(args.frozenDir) : null);
  } else {
    console.error("ERROR: provide --target or --self-check");
    return 2;
  }
  if (args.outJson) {
    const outPath = resolve(args.outJson);
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, JSON.stringify(report, null, 2) + "\n", "utf8");
  }
  const s = report.summary || {};
  const errors = s.errors !== undefined ? s.errors : report.errors || 0;
  const notices = s.notices !== undefined ? s.notices : report.notices || 0;
  console.log(`[${report.overall}] ${report.target} | errors=${errors} notices=${notices}`);
  return report.overall === "PASS" ? 0 : 1;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  process.exit(main());
}
