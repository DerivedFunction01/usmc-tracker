#!/usr/bin/env node
// OH-01 S4 Whole-Tree Import-Boundary Allowlist Gate
// Enforces unidirectional layer boundaries across src/models, src/core,
// src/adapters, src/themes, and packs/. Supports --self-check with seeded violations.

import fs from "node:fs";
import path from "node:path";

const RULES = [
  {
    zone: "models",
    dir: "src/models",
    forbidden: [
      /from\s+["']\.\.\/(?:adapters|themes|features|server)\//,
      /from\s+["']\.\.\/core\/(?!data\/grouped-families-v2\.1\.json)/,
    ],
    description: "src/models must stay a leaf package (zero imports from adapters, themes, features, server, or runtime core).",
  },
  {
    zone: "adapters",
    dir: "src/adapters",
    forbidden: [/from\s+["']\.\.\/themes\//],
    description: "src/adapters must never import from src/themes.",
  },
  {
    zone: "core",
    dir: "src/core",
    forbidden: [/from\s+["']\.\.\/themes\//, /from\s+["']\.\.\/adapters\//],
    description: "src/core must never import from src/themes or src/adapters.",
  },
  {
    zone: "packs",
    dir: "packs",
    forbidden: [/from\s+["'].*src\//, /require\(["'].*src\//],
    description: "packs/ data packages must carry zero imports from src/.",
  },
];

function walk(dir, exts) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "node_modules" || entry.name === ".git") continue;
      out.push(...walk(full, exts));
    } else if (exts.has(path.extname(entry.name))) {
      out.push(full);
    }
  }
  return out;
}

function scanTree(targetRoot) {
  const violations = [];
  let filesScanned = 0;
  const exts = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs"]);
  for (const rule of RULES) {
    const absDir = path.join(targetRoot, rule.dir);
    for (const file of walk(absDir, exts)) {
      filesScanned += 1;
      const text = fs.readFileSync(file, "utf8");
      const rel = path.relative(targetRoot, file).replace(/\\/g, "/");
      const lines = text.split(/\r?\n/);
      for (let i = 0; i < lines.length; i += 1) {
        const line = lines[i];
        for (const rx of rule.forbidden) {
          if (rx.test(line)) {
            violations.push({
              zone: rule.zone,
              file: rel,
              line: i + 1,
              rule: rule.description,
              excerpt: line.trim().slice(0, 140),
            });
          }
        }
      }
    }
  }
  return {
    schema: "ops-oh01-import-boundary-v1",
    target: targetRoot,
    files_scanned: filesScanned,
    fail_closed_zero_files: filesScanned === 0,
    violation_count: violations.length + (filesScanned === 0 ? 1 : 0),
    verdict: filesScanned > 0 && violations.length === 0 ? "PASS" : "FAIL",
    violations: filesScanned === 0
      ? [...violations, { zone: "all", file: targetRoot, line: 0, rule: "FAIL_CLOSED: 0 files scanned", excerpt: "No matching source files found under target root." }]
      : violations,
  };
}

function selfCheck() {
  const cases = [
    { zone: "models", sample: 'import { foo } from "../adapters/web";' },
    { zone: "adapters", sample: 'import { bar } from "../themes/g-c4-unified/ui";' },
    { zone: "core", sample: 'import { baz } from "../themes/g-c4-unified/types";' },
    { zone: "packs", sample: 'import { qux } from "../../src/models";' },
  ];
  const results = cases.map((c) => {
    const rule = RULES.find((r) => r.zone === c.zone);
    const caught = rule.forbidden.some((rx) => rx.test(c.sample));
    return { zone: c.zone, caught };
  });
  const ok = results.every((r) => r.caught);
  console.log(JSON.stringify({ mode: "self-check", verdict: ok ? "PASS" : "FAIL", results }, null, 2));
  process.exit(ok ? 0 : 1);
}

const args = process.argv.slice(2);
if (args.includes("--self-check")) {
  selfCheck();
}
function resolveTargetDir(argv) {
  for (const flag of ["--target", "--root"]) {
    const idx = argv.indexOf(flag);
    if (idx >= 0 && argv[idx + 1] && !argv[idx + 1].startsWith("-")) return argv[idx + 1];
  }
  const positional = argv.find((a) => !a.startsWith("-"));
  return positional || process.cwd();
}
const target = resolveTargetDir(args);
const report = scanTree(path.resolve(target));
console.log(JSON.stringify(report, null, 2));
process.exit(report.violation_count === 0 ? 0 : 1);
