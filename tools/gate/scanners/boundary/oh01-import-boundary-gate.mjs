#!/usr/bin/env node
// OH-01 S4 Whole-Tree Import-Boundary Allowlist Gate: unidirectional layer
// boundaries across src/core/domain, src/core, src/adapters, src/shell, packs/.
// Supports --self-check with seeded violations.

import fs from "node:fs";
import path from "node:path";

const RULES = [
  {
    zone: "models",
    files: [
      "src/core/domain/adapterTypes.ts",
      "src/core/domain/waveATypes.ts",
      "src/core/domain/themeTypes.ts",
      "src/core/domain/ioTypes.ts",
      "src/core/domain/mediaHotspot.ts",
      "src/core/domain/structureFamily.ts",
      "src/core/domain/locateRoute.ts",
      "src/core/domain/itemProjections.ts",
      "src/core/domain/index.ts",
    ],
    forbidden: [
      /from\s+["']\.\.\//,
    ],
    description: "The model home files in src/core/domain must stay a leaf set (zero relative imports leaving src/core/domain: no adapters, shell, features, server, or runtime core).",
  },
  {
    zone: "adapters",
    dir: "src/adapters",
    forbiddenRoots: ["src/shell"],
    description: "src/adapters must never import from src/shell (resolved-path form: the shell root entry itself is convicted, not only paths under it).",
  },
  {
    zone: "core",
    dir: "src/core",
    forbiddenRoots: ["src/shell", "src/adapters"],
    description: "src/core must never import from src/shell or src/adapters (resolved-path form: the adapters root entry itself is convicted, not only paths under it — the regex form's hole, closed by construction).",
  },
  {
    zone: "packs",
    dir: "packs",
    forbidden: [/from\s+["'].*src\//, /require\(["'].*src\//],
    description: "packs/ data packages must carry zero imports from src/.",
  },
  {
    zone: "ui",
    dirs: ["src/shell", "src/views", "src/ui"],
    allowlist: true,
    description: "src/shell, src/views, and src/ui reach src/core only through src/core/ports/**, plus src/adapters/types, plus type-only imports from the model home src/core/domain/** (DV-036 seam letter).",
  },
];

const IMPORT_RX = /^\s*(?:import|export)\s+(type\s+)?(?:[^"']*?\s+from\s+)?["']([^"']+)["']/;

function uiImportAllowed(typeOnly, resolved) {
  if (resolved.startsWith("src/core/")) {
    if (resolved === "src/core/ports" || resolved.startsWith("src/core/ports/")) return true;
    if (typeOnly && resolved.startsWith("src/core/domain/")) return true;
    return false;
  }
  if (resolved.startsWith("src/adapters")) return resolved === "src/adapters/types";
  return true;
}

function resolvedRootForbidden(rule, fromRel, spec) {
  if (!spec.startsWith(".")) return false;
  const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(fromRel), spec));
  return rule.forbiddenRoots.some((root) => resolved === root || resolved.startsWith(`${root}/`));
}

function resolvedRootViolations(targetRoot, rule, files) {
  const violations = [];
  for (const file of files) {
    const rel = path.relative(targetRoot, file).replace(/\\/g, "/");
    const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
    for (let i = 0; i < lines.length; i += 1) {
      const m = IMPORT_RX.exec(lines[i]);
      if (!m) continue;
      if (resolvedRootForbidden(rule, rel, m[2])) {
        violations.push({ zone: rule.zone, file: rel, line: i + 1, rule: rule.description, excerpt: lines[i].trim().slice(0, 140) });
      }
    }
  }
  return violations;
}

function uiViolations(targetRoot, rule, files) {
  const violations = [];
  for (const file of files) {
    const rel = path.relative(targetRoot, file).replace(/\\/g, "/");
    const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
    for (let i = 0; i < lines.length; i += 1) {
      const m = IMPORT_RX.exec(lines[i]);
      if (!m) continue;
      const spec = m[2];
      if (!spec.startsWith(".")) continue;
      const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(rel), spec));
      if (uiImportAllowed(Boolean(m[1]), resolved)) continue;
      violations.push({ zone: rule.zone, file: rel, line: i + 1, rule: rule.description, excerpt: lines[i].trim().slice(0, 140) });
    }
  }
  return violations;
}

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
    const ruleFiles = rule.files
      ? rule.files.map((f) => path.join(targetRoot, f)).filter((f) => fs.existsSync(f))
      : rule.dirs
        ? rule.dirs.flatMap((d) => walk(path.join(targetRoot, d), exts))
        : walk(path.join(targetRoot, rule.dir), exts);
    if (rule.allowlist) {
      filesScanned += ruleFiles.length;
      violations.push(...uiViolations(targetRoot, rule, ruleFiles));
      continue;
    }
    if (rule.forbiddenRoots) {
      filesScanned += ruleFiles.length;
      violations.push(...resolvedRootViolations(targetRoot, rule, ruleFiles));
      continue;
    }
    for (const file of ruleFiles) {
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
    { zone: "models", sample: 'import { foo } from "../../adapters/web";' },
    { zone: "adapters", sample: 'import { bar } from "../shell/ui";', fromFile: "src/adapters/web.ts" },
    { zone: "adapters", sample: 'import { bar } from "../shell";', fromFile: "src/adapters/web.ts" },
    { zone: "core", sample: 'import { baz } from "../shell/types";', fromFile: "src/core/instance.ts" },
    { zone: "core", sample: 'import { baz } from "../adapters";', fromFile: "src/core/instance.ts" },
    { zone: "core", sample: 'import { baz } from "../../adapters";', fromFile: "src/core/waveA/state.ts" },
    { zone: "core", sample: 'import { baz } from "../adapters/types";', fromFile: "src/core/instance.ts" },
    { zone: "core", sample: 'import { baz } from "./ports/facades/labels";', fromFile: "src/core/instance.ts", expectAllowed: true },
    { zone: "core", sample: 'import { baz } from "../core/domain/index";', fromFile: "src/core/waveA/state.ts", expectAllowed: true },
    { zone: "packs", sample: 'import { qux } from "../../src/models";' },
    { zone: "ui", sample: 'import { quux } from "../core/domain/humanLabels";', fromFile: "src/shell/Panel.tsx" },
    { zone: "ui", sample: 'import { quux } from "../core/packIsolation";', fromFile: "src/shell/Panel.tsx" },
    { zone: "ui", sample: 'import { quux } from "../core/instance";', fromFile: "src/views/Panel.tsx" },
    { zone: "ui", sample: 'import type { quux } from "../core/domain/itemProjections";', fromFile: "src/shell/Panel.tsx", expectAllowed: true },
    { zone: "ui", sample: 'import { quux } from "../core/ports/facades/labels";', fromFile: "src/shell/Panel.tsx", expectAllowed: true },
  ];
  const results = cases.map((c) => {
    const rule = RULES.find((r) => r.zone === c.zone);
    let caught;
    if (rule.allowlist) {
      const m = IMPORT_RX.exec(c.sample);
      const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(c.fromFile), m[2]));
      caught = !uiImportAllowed(Boolean(m[1]), resolved);
    } else if (rule.forbiddenRoots) {
      const m = IMPORT_RX.exec(c.sample);
      caught = resolvedRootForbidden(rule, c.fromFile, m[2]);
    } else {
      caught = rule.forbidden.some((rx) => rx.test(c.sample));
    }
    return { zone: c.zone, caught, ok: c.expectAllowed ? !caught : caught };
  });
  const ok = results.every((r) => r.ok);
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
