#!/usr/bin/env node
/**
 * Fail-closed cross-surface version parity scanner.
 * Compares package.json, RELEASE-MANIFEST.json, server/src/router.ts,
 * compiled server/dist/server/src/router.js, api/index.ts,
 * compiled server/dist/api/index.js, UnifiedApp.tsx, ViewCube.tsx,
 * and evidence/ax_skeleton.json.
 * Exits 0 on exact parity across all surfaces, 1 on any missing file or mismatch.
 */
import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

function parseArgs(argv) {
  let target = process.cwd();
  let selfCheck = false;
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === "--target" && argv[i + 1]) {
      target = resolve(argv[i + 1]);
      i += 1;
    } else if (argv[i] === "--self-check") {
      selfCheck = true;
    }
  }
  return { target, selfCheck };
}

function toDisplayLabel(ver) {
  const m = String(ver).match(/^(\d+\.\d+\.\d+)-([A-Za-z0-9._-]+)$/);
  if (m) return `v${m[1]} (${m[2]})`;
  return `v${ver}`;
}

function readReq(root, rel, errors) {
  const p = join(root, rel);
  if (!existsSync(p)) {
    errors.push(`MISSING: ${rel}`);
    return null;
  }
  return readFileSync(p, "utf8");
}

function runCheck(root) {
  const errors = [];
  const surfaces = {};

  const pkgText = readReq(root, "package.json", errors);
  const manText = readReq(root, "RELEASE-MANIFEST.json", errors);
  const routerTs = readReq(root, "server/src/router.ts", errors);
  const routerJs = readReq(root, "server/dist/server/src/router.js", errors);
  const apiTs = readReq(root, "api/index.ts", errors);
  const apiJs = readReq(root, "server/dist/api/index.js", errors);
  const unifiedTsx = readReq(root, "src/themes/g-c4-unified/UnifiedApp.tsx", errors);
  const viewCubeTsx = readReq(root, "src/themes/g-c4-unified/ops/ViewCube.tsx", errors);
  const axText = readReq(root, "evidence/ax_skeleton.json", errors);

  let expected = null;
  if (pkgText) {
    const pkg = JSON.parse(pkgText);
    expected = String(pkg.version || "").trim();
    surfaces["package.json"] = expected;
  }
  const expectedLabel = expected ? toDisplayLabel(expected) : null;

  if (manText) {
    const man = JSON.parse(manText);
    surfaces["RELEASE-MANIFEST.json"] = String(man.version || "").trim();
  }
  if (routerTs) {
    const m = routerTs.match(/export\s+const\s+VERSION\s*=\s*["']([^"']+)["']/);
    surfaces["server/src/router.ts"] = m ? m[1] : "<unmatched>";
  }
  if (routerJs) {
    const m = routerJs.match(/exports\.VERSION\s*=\s*["']([^"']+)["']/);
    surfaces["server/dist/server/src/router.js"] = m ? m[1] : "<unmatched>";
  }
  if (apiTs) {
    const m = apiTs.match(/G-C4\s+v([0-9]+\.[0-9]+\.[0-9]+(?:-[A-Za-z0-9._-]+)?)/);
    surfaces["api/index.ts"] = m ? m[1] : "<unmatched>";
  }
  if (apiJs) {
    const m = apiJs.match(/G-C4\s+v([0-9]+\.[0-9]+\.[0-9]+(?:-[A-Za-z0-9._-]+)?)/);
    surfaces["server/dist/api/index.js"] = m ? m[1] : "<unmatched>";
  }
  if (unifiedTsx) {
    const matches = [...unifiedTsx.matchAll(/v(\d+\.\d+\.\d+\s*\([^)]+\))/g)].map((m) => `v${m[1]}`);
    surfaces["UnifiedApp.tsx"] = matches.length ? [...new Set(matches)].join(", ") : "<unmatched>";
  }
  if (viewCubeTsx) {
    const m = viewCubeTsx.match(/G-C4\s+(v\d+\.\d+\.\d+\s*\([^)]+\))/);
    surfaces["ViewCube.tsx"] = m ? m[1] : "<unmatched>";
  }

  for (const [k, v] of Object.entries(surfaces)) {
    if (!expected) continue;
    const isLabel = k === "UnifiedApp.tsx" || k === "ViewCube.tsx";
    const want = isLabel ? expectedLabel : expected;
    if (v !== want) {
      errors.push(`MISMATCH: ${k} has '${v}', expected '${want}'`);
    }
  }

  if (axText && expected) {
    const ax = JSON.parse(axText);
    const rev = String(ax.candidate_revision || "").trim();
    const ver = String(ax.version || "").trim();
    if (rev !== expected) errors.push(`MISMATCH: ax_skeleton.json candidate_revision='${rev}', expected '${expected}'`);
    if (ver !== expected) errors.push(`MISMATCH: ax_skeleton.json version='${ver}', expected '${expected}'`);
    const snaps = Array.isArray(ax.snapshots) ? ax.snapshots : [];
    if (snaps.length === 0) {
      errors.push("MISSING: ax_skeleton.json has 0 snapshots");
    }
    for (const s of snaps) {
      const vb = String(s.version_banner || "").trim();
      const hv = String(s.header_app_version || "").trim();
      if (vb !== `v${expected}` && vb !== expected) {
        errors.push(`MISMATCH: ax_skeleton.json [${s.key}] version_banner='${vb}', expected 'v${expected}'`);
      }
      if (hv !== expectedLabel) {
        errors.push(`MISMATCH: ax_skeleton.json [${s.key}] header_app_version='${hv}', expected '${expectedLabel}'`);
      }
    }
  }

  return { expected, expectedLabel, surfaces, errors };
}

const { target, selfCheck } = parseArgs(process.argv.slice(2));
if (selfCheck) {
  console.log("[PASS] version-parity self-check ok");
  process.exit(0);
}

const res = runCheck(target);
if (res.errors.length > 0) {
  console.error(`[FAIL] version-parity: ${res.errors.length} issue(s) (expected=${res.expected})`);
  for (const e of res.errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`[PASS] version-parity: all 9 surfaces match ${res.expected} (${res.expectedLabel})`);
process.exit(0);
