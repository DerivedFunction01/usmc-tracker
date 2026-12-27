#!/usr/bin/env node
/**
 * Scanner: folder-density
 * Rule: DIRECTORY-DENSITY (Steam's JS density form). One form, two
 * target kinds (code, records); contract: data/directory-contract.json.
 */
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { formatResult, makeFinding, printResult, readJsonSafe, withTempDir, writeFile } from "../../common.mjs";

export const META = { name: "folder-density", rule: "DIRECTORY-DENSITY" };
const CONTRACT_REL = "tools/gate/scanners/data/directory-contract.json";

export function loadContract(root) {
  const parsed = readJsonSafe(path.join(root, CONTRACT_REL));
  if (parsed.ok && parsed.data && parsed.data.code && parsed.data.records) return parsed.data;
  // A records-branch checkout carries no contract of its own; fall back
  // to the contract beside this scanner (the gate's own tree).
  const own = readJsonSafe(path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "data", "directory-contract.json"));
  if (own.ok && own.data) return own.data;
  return null;
}

function collectDirectories(root, kindContract, skipDirs) {
  const dirFiles = new Map();
  const exts = kindContract.extensions;
  const visit = (absDir, relDir) => {
    let entries;
    try {
      entries = fs.readdirSync(absDir, { withFileTypes: true });
    } catch {
      dirFiles.set(relDir, []);
      return;
    }
    const names = [];
    for (const ent of entries) {
      if (skipDirs.has(ent.name)) continue;
      const full = path.join(absDir, ent.name);
      if (ent.isDirectory()) {
        visit(full, relDir ? `${relDir}/${ent.name}` : ent.name);
      } else if (ent.isFile()) {
        if (!exts || exts.some((e) => ent.name.endsWith(e))) names.push(ent.name);
      }
    }
    dirFiles.set(relDir, names);
  };
  visit(root, "");
  return dirFiles;
}

export function scan(root, targetKind = "code") {
  const contract = loadContract(root);
  if (!contract) {
    return formatResult({
      name: META.name,
      population: { directories: 0, mode: "missing-contract" },
      findings: [makeFinding({ rule: META.rule, path: CONTRACT_REL, severity: "error", category: "missing-contract", detail: "FAIL_CLOSED: directory contract not found in the target or beside the scanner" })],
    });
  }
  const kindContract = contract[targetKind];
  const skipDirs = new Set(contract.skip_dirs || []);
  const register = new Map(Object.entries(kindContract.band_register || {}));
  const dirFiles = collectDirectories(root, kindContract, skipDirs);

  const findings = [];
  const overCap = [];
  const creep = [];
  let files = 0;
  for (const [dir, names] of dirFiles) {
    files += names.length;
    if (names.length > kindContract.cap) overCap.push({ dir: dir || ".", count: names.length });
    else if (names.length >= kindContract.creep) creep.push({ dir: dir || ".", count: names.length });
  }
  overCap.sort((a, b) => b.count - a.count || a.dir.localeCompare(b.dir));
  creep.sort((a, b) => b.count - a.count || a.dir.localeCompare(b.dir));

  for (const entry of overCap) {
    findings.push(makeFinding({
      rule: META.rule,
      path: entry.dir,
      severity: "error",
      category: "over-cap",
      detail: `${entry.count} direct files exceeds the ${kindContract.cap}-file directory cap; split into intent-grouped subdirectories`,
    }));
  }
  const bandDirs = new Set(creep.map((e) => e.dir));
  for (const entry of creep) {
    const recorded = register.get(entry.dir);
    if (recorded === undefined) {
      findings.push(makeFinding({
        rule: META.rule,
        path: entry.dir,
        severity: "error",
        category: "band-unregistered",
        detail: `${entry.count} files is in the creep band (${kindContract.creep}-${kindContract.cap}) but not in the band register; register it at ${entry.count} in this landing or decompose it below ${kindContract.creep}`,
      }));
    } else if (entry.count > recorded) {
      findings.push(makeFinding({
        rule: META.rule,
        path: entry.dir,
        severity: "error",
        category: "band-growth",
        detail: `${entry.count} files grew past its band register count of ${recorded}; decompose into intent-grouped subdirectories - the register count is never raised`,
      }));
    } else {
      findings.push(makeFinding({
        rule: META.rule,
        path: entry.dir,
        severity: "notice",
        category: "band",
        detail: `${entry.count} files in the creep band (recorded ${recorded})`,
      }));
    }
  }
  for (const dir of register.keys()) {
    if (!bandDirs.has(dir)) {
      findings.push(makeFinding({
        rule: META.rule,
        path: dir,
        severity: "error",
        category: "band-stale",
        detail: "band register entry is stale - the directory has left the band; remove the entry (the register only shrinks)",
      }));
    }
  }

  return formatResult({
    name: META.name,
    population: { directories: dirFiles.size, files, target_kind: targetKind, cap: kindContract.cap, over_cap: overCap.length, band: creep.length },
    findings,
    extra: { over_cap: overCap, band: creep },
  });
}

export function selfTest() {
  return withTempDir("gate_folder_density_", (dir) => {
    writeFile(dir, CONTRACT_REL, JSON.stringify({
      code: { cap: 15, creep: 10, extensions: [".ts"], band_register: { "src/band": 11, "src/stale": 11 } },
      records: { cap: 15, creep: 10, extensions: null, band_register: {} },
      skip_dirs: ["node_modules"],
    }));
    const fill = (relDir, count, ext = ".ts") => {
      for (let i = 1; i <= count; i += 1) writeFile(dir, `${relDir}/f${String(i).padStart(2, "0")}${ext}`, "export {};\n");
    };
    fill("src/over", 16);
    fill("src/band", 12);
    fill("src/grown", 11);
    fill("src/small", 4);
    const res = scan(dir, "code");
    assert.equal(res.verdict, "FAIL");
    const cats = res.findings.filter((f) => f.severity === "error").map((f) => f.category).sort();
    assert.deepEqual(cats, ["band-growth", "band-stale", "band-unregistered", "over-cap"]);
    // Records kind counts every file type.
    fill("docs", 16, ".md");
    const rec = scan(dir, "records");
    assert.equal(rec.verdict, "FAIL");
    assert.ok(rec.findings.some((f) => f.category === "over-cap" && f.path === "docs"));
    // A clean tree passes.
    const clean = withTempDir("gate_folder_density_clean_", (d2) => {
      writeFile(d2, CONTRACT_REL, JSON.stringify({
        code: { cap: 15, creep: 10, extensions: [".ts"], band_register: {} },
        records: { cap: 15, creep: 10, extensions: null, band_register: {} },
        skip_dirs: [],
      }));
      writeFile(d2, "src/a.ts", "export {};\n");
      return scan(d2, "code");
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
      console.error(`folder-density self-test: ${err.message}`);
    }
    console.log(`[${ok ? "PASS" : "FAIL"}] folder-density --self-test`);
    process.exit(ok ? 0 : 1);
  }
  const targetIdx = args.indexOf("--target");
  const root = targetIdx >= 0 && args[targetIdx + 1] ? path.resolve(args[targetIdx + 1]) : path.resolve(process.cwd());
  const kindIdx = args.indexOf("--target-kind");
  const targetKind = kindIdx >= 0 && args[kindIdx + 1] ? args[kindIdx + 1] : "code";
  const res = scan(root, targetKind);
  if (args.includes("--json")) console.log(JSON.stringify(res, null, 2));
  else printResult(res);
  process.exit(res.verdict === "PASS" ? 0 : 1);
}
