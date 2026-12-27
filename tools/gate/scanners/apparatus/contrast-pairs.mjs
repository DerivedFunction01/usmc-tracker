#!/usr/bin/env node
/**
 * Scanner: contrast-pairs
 * Rule: CONTRAST-PAIRS (Steam's form): the anti-slop contract's ruled
 * token pairs hold their bars, read from the token CSS alone.
 */
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { formatResult, makeFinding, printResult, readJsonSafe, walkFiles, withTempDir, writeFile } from "../../common.mjs";

export const META = { name: "contrast-pairs", rule: "CONTRAST-PAIRS" };
const CONTRACT_REL = "scripts/gates/tokens.contract.json";

function parseScopes(cssText) {
  const noComments = cssText.replace(/\/\*[\s\S]*?\*\//g, "");
  const scopes = new Map();
  const blockRx = /([^{}]+)\{([^{}]*)\}/g;
  let m;
  while ((m = blockRx.exec(noComments)) !== null) {
    const prelude = m[1].trim();
    if (!prelude.includes(":root")) continue;
    const props = new Map();
    for (const decl of m[2].split(";")) {
      const dm = /^\s*(--[a-z0-9-]+)\s*:\s*(.+?)\s*$/i.exec(decl);
      if (dm) props.set(dm[1], dm[2]);
    }
    if (props.size > 0) scopes.set(prelude.replace(/\s+/g, " "), props);
  }
  return scopes;
}

function resolveHex(value, props, depth = 0) {
  if (!value || depth > 8) return null;
  const v = value.trim();
  const hex = /^#([0-9a-f]{6}|[0-9a-f]{3})$/i.exec(v);
  if (hex) {
    let h = hex[1];
    if (h.length === 3) h = h.split("").map((c) => c + c).join("");
    return {
      r: parseInt(h.slice(0, 2), 16),
      g: parseInt(h.slice(2, 4), 16),
      b: parseInt(h.slice(4, 6), 16),
    };
  }
  const varMatch = /^var\(\s*(--[a-z0-9-]+)\s*(?:,\s*(.+))?\)$/i.exec(v);
  if (varMatch) {
    if (props.has(varMatch[1])) return resolveHex(props.get(varMatch[1]), props, depth + 1);
    if (varMatch[2]) return resolveHex(varMatch[2], props, depth + 1);
  }
  return null;
}

function luminance({ r, g, b }) {
  const f = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function ratio(fg, bg) {
  const l1 = luminance(fg);
  const l2 = luminance(bg);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

export function scan(root) {
  const contractRes = readJsonSafe(path.join(root, CONTRACT_REL));
  if (!contractRes.ok || !contractRes.data || !contractRes.data.contrast_pairs) {
    return formatResult({
      name: META.name,
      population: { pairs_checked: 0, mode: "missing-contract" },
      findings: [makeFinding({ rule: META.rule, path: CONTRACT_REL, severity: "error", category: "missing-contract", detail: "FAIL_CLOSED: anti-slop contract or its contrast_pairs declaration not found" })],
    });
  }
  const contract = contractRes.data;
  const ceilings = contract.ceilings || {};
  const textBar = ceilings.body_text_contrast_min_wcag_aa ?? 4.5;
  const nontextBar = ceilings.ui_border_contrast_min_wcag_1411 ?? 3.0;
  const tokenFiles = contract.token_files && contract.token_files.length > 0
    ? contract.token_files
    : walkFiles(root, [".css"]).filter((f) => path.basename(f) === "tokens.css").map((f) => path.relative(root, f).split(path.sep).join("/"));

  const findings = [];
  let pairsChecked = 0;
  let pairsFailed = 0;
  for (const rel of tokenFiles) {
    const abs = path.join(root, rel);
    if (!fs.existsSync(abs)) {
      findings.push(makeFinding({ rule: META.rule, path: rel, severity: "error", category: "missing-token-file", detail: "contract token file not found" }));
      continue;
    }
    const scopes = parseScopes(fs.readFileSync(abs, "utf8"));
    if (scopes.size === 0) {
      findings.push(makeFinding({ rule: META.rule, path: rel, severity: "error", category: "no-token-scopes", detail: "no :root token scopes parsed from the token file" }));
      continue;
    }
    const groups = [
      { pairs: contract.contrast_pairs.text_pairs || [], bar: textBar, kind: "text" },
      { pairs: contract.contrast_pairs.nontext_pairs || [], bar: nontextBar, kind: "non-text" },
    ];
    for (const [scopeName, props] of scopes) {
      for (const group of groups) {
        for (const [fgName, bgName] of group.pairs) {
          if (!props.has(fgName) || !props.has(bgName)) continue;
          pairsChecked += 1;
          const fg = resolveHex(props.get(fgName), props);
          const bg = resolveHex(props.get(bgName), props);
          if (!fg || !bg) {
            pairsFailed += 1;
            findings.push(makeFinding({
              rule: META.rule,
              path: rel,
              severity: "error",
              category: "unresolvable-pair",
              detail: `${scopeName}: ${fgName} on ${bgName} does not resolve to a hex color`,
            }));
            continue;
          }
          const r = ratio(fg, bg);
          if (r < group.bar) {
            pairsFailed += 1;
            findings.push(makeFinding({
              rule: META.rule,
              path: rel,
              severity: "error",
              category: "pair-under-bar",
              detail: `${scopeName}: ${fgName} on ${bgName} is ${r.toFixed(2)}:1 against the ${group.kind} bar of ${group.bar}:1`,
            }));
          }
        }
      }
    }
  }
  if (pairsChecked === 0) {
    findings.push(makeFinding({ rule: META.rule, path: CONTRACT_REL, severity: "error", category: "zero-pairs", detail: "FAIL_CLOSED: zero ruled pairs were checked" }));
  }
  return formatResult({
    name: META.name,
    population: { pairs_checked: pairsChecked, pairs_failed: pairsFailed, token_files: tokenFiles.length },
    findings,
  });
}

export function selfTest() {
  return withTempDir("gate_contrast_pairs_", (dir) => {
    writeFile(dir, CONTRACT_REL, JSON.stringify({
      ceilings: { body_text_contrast_min_wcag_aa: 4.5, ui_border_contrast_min_wcag_1411: 3.0 },
      token_files: ["src/tokens.css"],
      contrast_pairs: { text_pairs: [["--ink", "--bg"], ["--faint", "--bg"]], nontext_pairs: [["--edge", "--bg"]] },
    }));
    writeFile(dir, "src/tokens.css", `:root[data-polarity="day"] {\n --bg: #ffffff;\n --ink: #111111;\n --faint: #cccccc;\n --edge: #222222;\n}\n`);
    const res = scan(dir);
    assert.equal(res.verdict, "FAIL");
    assert.equal(res.population.pairs_checked, 3);
    assert.equal(res.population.pairs_failed, 1);
    assert.ok(res.findings.some((f) => f.detail.includes("--faint")));
    const clean = withTempDir("gate_contrast_pairs_clean_", (d2) => {
      writeFile(d2, CONTRACT_REL, JSON.stringify({
        ceilings: { body_text_contrast_min_wcag_aa: 4.5, ui_border_contrast_min_wcag_1411: 3.0 },
        token_files: ["src/tokens.css"],
        contrast_pairs: { text_pairs: [["--ink", "--bg"]], nontext_pairs: [] },
      }));
      writeFile(d2, "src/tokens.css", `:root {\n --bg: #ffffff;\n --ink: #111111;\n}\n`);
      return scan(d2);
    });
    assert.equal(clean.verdict, "PASS");
    return true;
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  if (args.includes("--self-test") || args.includes("--self-check")) {
    let ok = false;
    try {
      ok = selfTest();
    } catch (err) {
      console.error(`contrast-pairs self-test: ${err.message}`);
    }
    console.log(`[${ok ? "PASS" : "FAIL"}] contrast-pairs --self-test`);
    process.exit(ok ? 0 : 1);
  }
  const targetIdx = args.indexOf("--target");
  const root = targetIdx >= 0 && args[targetIdx + 1] ? path.resolve(args[targetIdx + 1]) : path.resolve(process.cwd());
  const res = scan(root);
  if (args.includes("--json")) console.log(JSON.stringify(res, null, 2));
  else printResult(res);
  process.exit(res.verdict === "PASS" ? 0 : 1);
}
