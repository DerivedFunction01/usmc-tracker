#!/usr/bin/env node
/**
 * Scanner: css-aggregate
 * Rule: CSS-AGGREGATE. One definition per selector tree-wide; a
 * total-CSS ceiling; kit-family ownership of every loaded sheet.
 */
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { formatResult, makeFinding, printResult, readJsonSafe, walkFiles, withTempDir, writeFile } from "../../common.mjs";

export const META = { name: "css-aggregate", rule: "CSS-AGGREGATE" };
const CONTRACT_REL = "tools/gate/scanners/data/css-aggregate.json";
const KIT_HOME = "src/ui/";
const FINDING_CAP = 40;

function loadContract(root) {
  const parsed = readJsonSafe(path.join(root, CONTRACT_REL));
  if (parsed.ok && parsed.data && typeof parsed.data.ceiling_lines === "number") return parsed.data;
  const own = readJsonSafe(path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "data", "css-aggregate.json"));
  if (own.ok && own.data) return own.data;
  return null;
}

function extractSelectors(cssText) {
  const noComments = cssText.replace(/\/\*[\s\S]*?\*\//g, "");
  const selectors = [];
  const rx = /([^{}]+)\{/g;
  let m;
  while ((m = rx.exec(noComments)) !== null) {
    const prelude = m[1].trim();
    if (!prelude || prelude.startsWith("@")) continue;
    for (const part of prelude.split(",")) {
      const sel = part.trim().replace(/\s+/g, " ");
      if (!sel || sel === "from" || sel === "to" || /%$/.test(sel)) continue;
      selectors.push(sel);
    }
  }
  return selectors;
}

export function scan(root) {
  const contract = loadContract(root);
  if (!contract) {
    return formatResult({
      name: META.name,
      population: { css_files: 0, mode: "missing-contract" },
      findings: [makeFinding({ rule: META.rule, path: CONTRACT_REL, severity: "error", category: "missing-contract", detail: "FAIL_CLOSED: css-aggregate contract not found in the target or beside the scanner" })],
    });
  }
  const baseline = contract.baseline || { duplicate_selectors: [], total_lines: 0, unowned_loaded: [], unloaded: [] };

  const cssFiles = walkFiles(root, [".css"]).map((f) => path.relative(root, f).split(path.sep).join("/"));
  let totalLines = 0;
  const selectorFiles = new Map();
  for (const rel of cssFiles) {
    const text = fs.readFileSync(path.join(root, rel), "utf8");
    totalLines += text.split(/\r?\n/).length;
    for (const sel of extractSelectors(text)) {
      if (!selectorFiles.has(sel)) selectorFiles.set(sel, new Set());
      selectorFiles.get(sel).add(rel);
    }
  }
  const duplicates = [...selectorFiles.entries()].filter(([, files]) => files.size > 1).map(([sel]) => sel).sort();

  // Loaded set: stylesheet paths referenced from source, HTML, or
  // another stylesheet (@import chains count - a sheet pulled in by
  // the stack is loaded, and shell-owned).
  const sourceText = [];
  for (const ext of [".ts", ".tsx", ".js", ".jsx", ".mjs", ".html", ".css"]) {
    for (const f of walkFiles(root, [ext])) {
      sourceText.push(fs.readFileSync(f, "utf8"));
    }
  }
  const joinedSource = sourceText.join("\n");
  const loaded = cssFiles.filter((rel) => joinedSource.includes(path.basename(rel)));
  const unloaded = cssFiles.filter((rel) => !loaded.includes(rel));
  const unownedLoaded = loaded.filter((rel) => !rel.startsWith(KIT_HOME));
  const tokenInShell = cssFiles.filter((rel) => path.basename(rel) === "tokens.css" && !rel.startsWith(KIT_HOME));

  const findings = [];
  for (const sel of duplicates.slice(0, FINDING_CAP)) {
    findings.push(makeFinding({
      rule: META.rule,
      path: [...selectorFiles.get(sel)].join(", "),
      severity: "error",
      category: "duplicate-selector",
      detail: `selector '${sel}' defined in ${selectorFiles.get(sel).size} files; one definition per selector tree-wide`,
    }));
  }
  if (duplicates.length > FINDING_CAP) {
    findings.push(makeFinding({
      rule: META.rule,
      path: ".",
      severity: "error",
      category: "duplicate-selector",
      detail: `... and ${duplicates.length - FINDING_CAP} further duplicated selectors (${duplicates.length} total)`,
    }));
  }
  if (totalLines > contract.ceiling_lines) {
    findings.push(makeFinding({
      rule: META.rule,
      path: ".",
      severity: "error",
      category: "css-ceiling",
      detail: `total CSS is ${totalLines} lines against the ceiling of ${contract.ceiling_lines} set from the kit's measured need; the shell stack is deleted whole by the frontend discard, not migrated rule by rule`,
    }));
  }
  for (const rel of unownedLoaded) {
    findings.push(makeFinding({
      rule: META.rule,
      path: rel,
      severity: "error",
      category: tokenInShell.includes(rel) ? "kit-token-file-in-shell" : "stylesheet-not-kit-owned",
      detail: tokenInShell.includes(rel)
        ? "the kit's token file stands in the shell; it is re-homed into the kit by the frontend remake - named here as a finding until then"
        : "loaded stylesheet is not owned by a kit family (src/ui/); CSS is owned per kit family beside its components",
    }));
  }
  for (const rel of unloaded) {
    findings.push(makeFinding({
      rule: META.rule,
      path: rel,
      severity: "error",
      category: "stylesheet-unloaded",
      detail: "stylesheet is loaded by nothing; dead weight or a silently missing half of a family's styles - a finding on either reading",
    }));
  }
  // Baseline ratchet: growth past the recorded census state.
  const baseDup = new Set(baseline.duplicate_selectors || []);
  const newDuplicates = duplicates.filter((s) => !baseDup.has(s));
  if (newDuplicates.length > 0) {
    findings.push(makeFinding({
      rule: META.rule,
      path: ".",
      severity: "error",
      category: "baseline-growth",
      detail: `${newDuplicates.length} duplicated selector(s) stand past the baseline register (first: '${newDuplicates[0]}'); the aggregate only shrinks`,
    }));
  }
  if (typeof baseline.total_lines === "number" && totalLines > baseline.total_lines) {
    findings.push(makeFinding({
      rule: META.rule,
      path: ".",
      severity: "error",
      category: "baseline-growth",
      detail: `total CSS grew past the baseline register (${totalLines} > ${baseline.total_lines} lines); the aggregate only shrinks`,
    }));
  }

  return formatResult({
    name: META.name,
    population: {
      css_files: cssFiles.length,
      total_lines: totalLines,
      ceiling_lines: contract.ceiling_lines,
      duplicate_selectors: duplicates.length,
      unowned_loaded: unownedLoaded.length,
      unloaded: unloaded.length,
    },
    findings,
    extra: { duplicates, unowned_loaded: unownedLoaded, unloaded },
  });
}

export function selfTest() {
  return withTempDir("gate_css_aggregate_", (dir) => {
    writeFile(dir, CONTRACT_REL, JSON.stringify({
      ceiling_lines: 100,
      baseline: { duplicate_selectors: [], total_lines: 100000, unowned_loaded: [], unloaded: [] },
    }));
    writeFile(dir, "src/ui/kit.css", ".a { color: red; }\n.b { color: blue; }\n");
    writeFile(dir, "src/shell/tokens.css", ".a { color: green; }\n");
    writeFile(dir, "src/shell/dead.css", ".c { color: pink; }\n");
    writeFile(dir, "src/main.ts", 'import "../ui/kit.css";\nimport "./tokens.css";\n');
    const res = scan(dir);
    assert.equal(res.verdict, "FAIL");
    const cats = new Set(res.findings.map((f) => f.category));
    assert.ok(cats.has("duplicate-selector"), "duplicate selector convicted");
    assert.ok(cats.has("kit-token-file-in-shell"), "token file in shell named");
    assert.ok(cats.has("stylesheet-unloaded"), "unloaded sheet convicted");
    const clean = withTempDir("gate_css_aggregate_clean_", (d2) => {
      writeFile(d2, CONTRACT_REL, JSON.stringify({
        ceiling_lines: 100,
        baseline: { duplicate_selectors: [], total_lines: 100000, unowned_loaded: [], unloaded: [] },
      }));
      writeFile(d2, "src/ui/kit.css", ".a { color: red; }\n");
      writeFile(d2, "src/main.ts", 'import "../ui/kit.css";\n');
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
      console.error(`css-aggregate self-test: ${err.message}`);
    }
    console.log(`[${ok ? "PASS" : "FAIL"}] css-aggregate --self-test`);
    process.exit(ok ? 0 : 1);
  }
  const targetIdx = args.indexOf("--target");
  const root = targetIdx >= 0 && args[targetIdx + 1] ? path.resolve(args[targetIdx + 1]) : path.resolve(process.cwd());
  const res = scan(root);
  if (args.includes("--json")) console.log(JSON.stringify(res, null, 2));
  else printResult(res);
  process.exit(res.verdict === "PASS" ? 0 : 1);
}
