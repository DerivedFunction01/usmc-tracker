#!/usr/bin/env node
// Anti-slop static scanner (port of scripts/gates/anti_slop_static_scan.py,
// port-anti-slop). The family's rule classes are defined once in
// scripts/gates/tokens.contract.json (shared_rule_classes) and read
// from there, per the gate reorganization; ceilings and token files
// come from the same contract.
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";

const HEX_RE = /#[0-9a-fA-F]{3,8}\b/g;
const RGB_RE = /\brgba?\s*\(/g;
const INLINE_STYLE_RE = /style=\{\{/;
const IMPORTANT_RE = /!important\b/;
const RAW_UL_RE = /<ul[\s>]/;
const BI_NAV_BTN_RE = /\bbi-nav-btn\b/;
const BORDER_RADIUS_7_RE = /border-radius\s*:\s*7px\b/;
const COMMENT_LINE_RE = /^\s*(\/\/|\*|\/\*)/;
const ACTION_BTN_HINT_RE = /(type="submit"|Copy TSV|Download|Print|Stage|Add<\/button>|Export|Save view)/i;
const NON_NAV_TOKEN_EXEMPT = ["xlsxTemplates.ts"];

function escRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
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

function walkDir(dir) {
  const out = [];
  const visit = (d) => {
    let entries;
    try {
      entries = readdirSync(d, { withFileTypes: true });
    } catch {
      return;
    }
    const files = entries.filter((e) => e.isFile()).map((e) => e.name).sort();
    for (const f of files) out.push(join(d, f));
    for (const e of entries) {
      if (e.isDirectory()) visit(join(d, e.name));
    }
  };
  visit(dir);
  return out;
}

function countRule(findings, rule) {
  return findings.reduce((n, f) => n + (f.rule === rule ? 1 : 0), 0);
}

export function scanRepo(repoRoot, contract) {
  const srcDir = join(repoRoot, "src");
  if (!existsSync(srcDir) || !statSync(srcDir).isDirectory()) {
    throw new Error(`Missing src/ directory under ${repoRoot}`);
  }

  const tokenFiles = new Set(contract.token_files || []);
  const ceilings = contract.ceilings;
  const shared = (contract.shared_rule_classes && contract.shared_rule_classes.classes) || [];
  const byClass = {};
  for (const c of shared) byClass[c.id] = contract[c.contract_key] || [];
  const badEnums = byClass["raw-enum-leak"] || contract.forbidden_dom_enums || [];
  const badSnakes = byClass["raw-snake-leak"] || contract.forbidden_dom_snake_case || [];
  const badJargon = byClass["internal-jargon"] || contract.forbidden_internal_jargon || [];

  const findings = [];
  const inlineByFile = new Map();
  const metrics = {
    hardcoded_hex_outside_tokens: 0,
    hardcoded_rgb_outside_tokens: 0,
    important_overrides: 0,
    threshold_evasion_radius_7px: 0,
    inline_style_total: 0,
    raw_ul_in_views: 0,
    bi_nav_btn_tsx_uses: 0,
    bi_nav_btn_action_reuse: 0,
    semantic_clean_badge_risk: 0,
    raw_enum_literals_tsx: 0,
    raw_snake_literals_tsx: 0,
    internal_jargon_hits: 0,
  };
  const touched = new Set();
  const bump = (k) => { metrics[k] += 1; touched.add(k); };

  for (const fpath of walkDir(srcDir)) {
    const fname = fpath.split(sep).pop();
    if (!fname.endsWith(".ts") && !fname.endsWith(".tsx") && !fname.endsWith(".css")) {
      if (!(fname.endsWith(".ts") || fname.endsWith(".tsx") || fname.endsWith(".css"))) continue;
    }
    const rel = relative(repoRoot, fpath).split(sep).join("/");
    const isTokenFile = tokenFiles.has(rel);
    const isCss = fname.endsWith(".css");
    const isTsx = fname.endsWith(".tsx");
    const isViewOrPanel = (
      rel.includes("/views/") || rel.includes("/ops/") || rel.includes("/waveA/") ||
      rel.includes("/mmp/") || rel.includes("/wp/") || rel.includes("/io/") ||
      rel.includes("BiDashboard") || rel.includes("SlicerBar") || rel.includes("ReadinessOpsPanel")
    );

    let lines;
    try {
      lines = pySplitlines(readFileSync(fpath, "utf8"));
    } catch {
      continue;
    }

    let inBlockComment = false;
    lines.forEach((line, i) => {
      const idx = i + 1;
      const stripped = line.trim();
      if (stripped.includes("/*") && !stripped.includes("*/")) {
        inBlockComment = true;
        return;
      }
      if (stripped.includes("*/") && inBlockComment) {
        inBlockComment = false;
        return;
      }
      if (inBlockComment || COMMENT_LINE_RE.test(stripped)) return;

      const exemptToken = NON_NAV_TOKEN_EXEMPT.some((s) => fname.endsWith(s));

      if (!isTokenFile && !exemptToken) {
        HEX_RE.lastIndex = 0;
        let m;
        while ((m = HEX_RE.exec(line)) !== null) {
          const val = m[0];
          if ([4, 5, 7, 9].includes(val.length)) {
            bump("hardcoded_hex_outside_tokens");
            if (countRule(findings, "HEX_OUTSIDE_TOKENS") < 40) {
              findings.push({ rule: "HEX_OUTSIDE_TOKENS", severity: "FAIL", file: rel, line: idx, detail: `Hardcoded hex ${val} outside token files`, snippet: stripped.slice(0, 140) });
            }
          }
        }
        RGB_RE.lastIndex = 0;
        while (RGB_RE.exec(line) !== null) {
          bump("hardcoded_rgb_outside_tokens");
          if (countRule(findings, "RGB_OUTSIDE_TOKENS") < 30) {
            findings.push({ rule: "RGB_OUTSIDE_TOKENS", severity: "FAIL", file: rel, line: idx, detail: "Hardcoded rgb()/rgba() outside token files", snippet: stripped.slice(0, 140) });
          }
        }
      }

      if (isCss && !isTokenFile && IMPORTANT_RE.test(line)) {
        bump("important_overrides");
        if (countRule(findings, "IMPORTANT_SPAM") < 30) {
          findings.push({ rule: "IMPORTANT_SPAM", severity: "FAIL", file: rel, line: idx, detail: "CSS !important override breaks token cascade", snippet: stripped.slice(0, 140) });
        }
      }

      if (isCss && BORDER_RADIUS_7_RE.test(line)) {
        bump("threshold_evasion_radius_7px");
        findings.push({ rule: "GOODHART_RADIUS_EVASION", severity: "WARN", file: rel, line: idx, detail: "border-radius: 7px sits 1px below old >=8px pill detector; use hairline 0/2/4px or true tab underline", snippet: stripped.slice(0, 140) });
      }

      if (isTsx && INLINE_STYLE_RE.test(line)) {
        bump("inline_style_total");
        inlineByFile.set(rel, (inlineByFile.get(rel) || 0) + 1);
        if (countRule(findings, "INLINE_STYLE_ADHOC") < 40) {
          findings.push({ rule: "INLINE_STYLE_ADHOC", severity: "FAIL", file: rel, line: idx, detail: "Ad-hoc inline style={{...}} bypasses stylesheet tokens", snippet: stripped.slice(0, 140) });
        }
      }

      if (isTsx && isViewOrPanel && RAW_UL_RE.test(line)) {
        bump("raw_ul_in_views");
        findings.push({ rule: "RAW_UL_IN_VIEW", severity: "FAIL", file: rel, line: idx, detail: "Raw <ul> list in operational view; use src/ui/ TreeList or DataGrid primitive", snippet: stripped.slice(0, 140) });
      }

      if (isTsx && BI_NAV_BTN_RE.test(line)) {
        bump("bi_nav_btn_tsx_uses");
        if (ACTION_BTN_HINT_RE.test(line)) {
          bump("bi_nav_btn_action_reuse");
          findings.push({ rule: "BI_NAV_BTN_MISUSE", severity: "FAIL", file: rel, line: idx, detail: "Nav tab class .bi-nav-btn reused on action/submit button; split primary/secondary/tab variants", snippet: stripped.slice(0, 140) });
        }
      }

      if (isTsx && line.includes("bi-badge ok")) {
        const window = lines.slice(Math.max(0, idx - 4), Math.min(lines.length, idx + 3)).join(" ");
        if (window.includes("Clean") || window.includes("total <= 0")) {
          bump("semantic_clean_badge_risk");
          findings.push({ rule: "SEMANTIC_BADGE_TRUTH", severity: "FAIL", file: rel, line: idx, detail: "Green 'Clean' badge derived from segment array total <= 0 instead of authoritative shortfall count", snippet: window.trim().slice(0, 160) });
        }
      }

      if (isTsx) {
        for (const tok of badEnums) {
          if (new RegExp(`\\b${escRe(tok)}\\b`).test(line) && !line.trim().startsWith("import ")) {
            bump("raw_enum_literals_tsx");
            if (countRule(findings, "RAW_ENUM_LEAK_STATIC") < 30) {
              findings.push({ rule: "RAW_ENUM_LEAK_STATIC", severity: "FAIL", file: rel, line: idx, detail: `Raw enum literal '${tok}' in TSX; map through humanLabels.ts`, snippet: stripped.slice(0, 140) });
            }
          }
        }
        for (const tok of badSnakes) {
          if (line.includes(tok) && !["import ", "SELECT ", "FROM ", "WHERE ", "slicers.", "item.", "it.", "row.", "d.", "props.", "const ", "let ", "type ", "interface ", "onDrill", "updateSlicer"].some((k) => line.includes(k))) {
            if (new RegExp(`["'].*${escRe(tok)}.*["']`).test(line)) {
              bump("raw_snake_literals_tsx");
              if (countRule(findings, "RAW_SNAKE_LEAK_STATIC") < 30) {
                findings.push({ rule: "RAW_SNAKE_LEAK_STATIC", severity: "FAIL", file: rel, line: idx, detail: `Raw snake_case string '${tok}' in TSX literal; humanize for operator DOM`, snippet: stripped.slice(0, 140) });
              }
            }
          }
        }
      }

      if (isTsx && !rel.includes("src/adapters/")) {
        for (const j of badJargon) {
          if (new RegExp(`(?<!\\.)${escRe(j)}`).test(line) && /["']/.test(line)) {
            bump("internal_jargon_hits");
            findings.push({ rule: "INTERNAL_JARGON_IN_UI", severity: "FAIL", file: rel, line: idx, detail: `Internal implementation jargon '${j}' found in UI source string`, snippet: stripped.slice(0, 140) });
          }
        }
      }
    });
  }

  const jsonTargets = [];
  const dataDir = join(repoRoot, "src", "core", "data");
  if (existsSync(dataDir)) {
    for (const name of readdirSync(dataDir).sort()) {
      if (name.endsWith(".json")) jsonTargets.push(join(dataDir, name));
    }
  }
  const packsDir = join(repoRoot, "packs");
  if (existsSync(packsDir)) {
    for (const name of readdirSync(packsDir).sort()) {
      const emb = join(packsDir, name, "assets", "packs", "embedded-meshes-v2.1.json");
      if (existsSync(emb) && statSync(emb).isFile()) jsonTargets.push(emb);
    }
  }

  const walkJsonStrings = (obj, relPath, pathKey = "") => {
    if (typeof obj === "string") {
      for (const j of badJargon) {
        if (obj.includes(j)) {
          bump("internal_jargon_hits");
          if (countRule(findings, "INTERNAL_JARGON_IN_UI") < 60) {
            findings.push({ rule: "INTERNAL_JARGON_IN_UI", severity: "FAIL", file: relPath, line: 0, detail: `Internal jargon '${j}' in rendered JSON (${pathKey})`, snippet: obj.slice(0, 140) });
          }
        }
      }
    } else if (Array.isArray(obj)) {
      obj.forEach((v, i2) => walkJsonStrings(v, relPath, `${pathKey}[${i2}]`));
    } else if (obj !== null && typeof obj === "object") {
      for (const [k, v] of Object.entries(obj)) {
        if (["v", "f", "vertices", "faces", "normals"].includes(k)) continue;
        walkJsonStrings(v, relPath, pathKey ? `${pathKey}.${k}` : k);
      }
    }
  };

  for (const jp of jsonTargets) {
    const relJ = relative(repoRoot, jp).split(sep).join("/");
    let jdata;
    try {
      jdata = JSON.parse(readFileSync(jp, "utf8"));
    } catch {
      continue;
    }
    walkJsonStrings(jdata, relJ);
  }

  const hotInlineFiles = [...inlineByFile.entries()]
    .map(([file, count]) => ({ file, count }))
    .sort((a, b) => b.count - a.count)
    .filter((x) => x.count > ceilings.inline_style_attr_per_tsx_file_max);

  const gateDefs = [
    ["hardcoded_hex_outside_tokens", "hardcoded_hex_outside_tokens", ceilings.hardcoded_hex_outside_tokens_max],
    ["hardcoded_rgb_outside_tokens", "hardcoded_rgb_outside_tokens", ceilings.hardcoded_rgb_outside_tokens_max],
    ["important_overrides_outside_tokens", "important_overrides", ceilings.important_overrides_outside_media_max],
    ["inline_style_attr_repo_total", "inline_style_total", ceilings.inline_style_attr_repo_total_max],
    ["raw_ul_in_operational_views", "raw_ul_in_views", ceilings.raw_ul_in_operational_views_max],
    ["bi_nav_btn_action_reuse", "bi_nav_btn_action_reuse", ceilings.bi_nav_btn_action_reuse_max],
    ["semantic_clean_badge_truth", "semantic_clean_badge_risk", 0],
    ["raw_enum_literals_tsx", "raw_enum_literals_tsx", 0],
    ["raw_snake_literals_tsx", "raw_snake_literals_tsx", 0],
    ["internal_jargon_in_ui", "internal_jargon_hits", 0],
  ];
  const gates = gateDefs.map(([gate, metricKey, ceiling]) => ({
    gate,
    actual: metrics[metricKey],
    ceiling,
    pass: metrics[metricKey] <= ceiling,
  }));

  // Python's metrics dict carries only the counters its defaultdict
  // touched, plus every key the gate table reads. Emit the same set.
  const metricsOut = {};
  for (const k of Object.keys(metrics)) {
    if (touched.has(k) || gateDefs.some(([, mk]) => mk === k)) {
      metricsOut[k] = metrics[k];
    }
  }

  const overallPass = gates.every((g) => g.pass);
  return {
    scanner: "anti_slop_static_scan.py",
    contract_version: contract.contract_version,
    repo_root: String(repoRoot),
    verdict: overallPass ? "PASS" : "FAIL",
    gates_passed: gates.filter((g) => g.pass).length,
    gates_total: gates.length,
    gates,
    metrics: metricsOut,
    hot_inline_style_files: hotInlineFiles.slice(0, 10),
    findings_count_sampled: findings.length,
    findings,
  };
}

function parseArgs(argv) {
  const out = { repoRoot: null, contract: null, jsonOut: null, target: null };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--contract" && argv[i + 1]) out.contract = argv[++i];
    else if (a === "--json" && argv[i + 1]) out.jsonOut = argv[++i];
    else if (a === "--target" && argv[i + 1]) out.target = argv[++i];
    else if (!a.startsWith("-") && out.repoRoot === null) out.repoRoot = a;
  }
  return out;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const repoRoot = resolve(args.repoRoot || args.target || ".");
  const contractPath = args.contract
    ? resolve(args.contract)
    : join(repoRoot, "scripts", "gates", "tokens.contract.json");
  const contract = JSON.parse(readFileSync(contractPath, "utf8"));
  const report = scanRepo(repoRoot, contract);

  console.log(`=== Anti-Slop Static Scan: ${report.verdict} (${report.gates_passed}/${report.gates_total} gates passed) ===`);
  for (const g of report.gates) {
    console.log(`  [${g.pass ? "PASS" : "FAIL"}] ${g.gate}: actual=${g.actual} (ceiling=${g.ceiling})`);
  }
  if (report.hot_inline_style_files.length > 0) {
    console.log("\nTop inline style={{}} files:");
    for (const item of report.hot_inline_style_files.slice(0, 5)) {
      console.log(`  - ${item.file}: ${item.count} hits`);
    }
  }
  if (args.jsonOut) {
    const outPath = resolve(args.jsonOut);
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, JSON.stringify(report, null, 2), "utf8");
    console.log(`\nSaved JSON report -> ${outPath}`);
  }
  return report.verdict === "PASS" ? 0 : 1;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  process.exit(main());
}
