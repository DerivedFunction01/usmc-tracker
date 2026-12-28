#!/usr/bin/env node
// Pack isolation scanner.
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

function toNorm(raw) {
  return String(raw || "").trim().toLowerCase().replace(/_/g, "-");
}

function toArray(val) {
  if (!Array.isArray(val)) return [];
  return val.map(toNorm).filter(Boolean);
}

export function scanPackIsolation(repoRoot) {
  const root = resolve(repoRoot);
  const findings = [];
  const checks = {};

  const packsDir = join(root, "packs");
  const packIds = new Set();
  const manifests = [];
  if (existsSync(packsDir) && statSync(packsDir).isDirectory()) {
    for (const name of readdirSync(packsDir).sort()) {
      const pDir = join(packsDir, name);
      if (!statSync(pDir).isDirectory()) continue;
      const pmPath = join(pDir, "pack-manifest.json");
      if (!existsSync(pmPath)) continue;
      try {
        const pm = JSON.parse(readFileSync(pmPath, "utf8"));
        const id = toNorm(pm.pack_id || name);
        packIds.add(id);
        manifests.push({ dir: name, id, extends: toArray(pm.extends), mounts: toArray(pm.mounts) });
      } catch (err) {
        findings.push({ rule_id: "ISO-001", file: `packs/${name}/pack-manifest.json`, text: `Invalid JSON: ${err}` });
      }
    }
  }
  checks.manifests_discovered = manifests.length >= 2;
  if (!checks.manifests_discovered) {
    findings.push({ rule_id: "ISO-000", file: "packs/", text: `Fail-closed: expected >=2 pack manifests, found ${manifests.length}.` });
  }

  // Validate declared opt-in overlap targets exist as peer packs.
  let overlapValid = true;
  for (const m of manifests) {
    for (const ref of [...m.extends, ...m.mounts]) {
      if (!packIds.has(ref)) {
        overlapValid = false;
        findings.push({
          rule_id: "ISO-002",
          file: `packs/${m.dir}/pack-manifest.json`,
          text: `Declared overlap target '${ref}' is not a registered peer pack.`,
        });
      }
    }
  }
  checks.opt_in_overlap_targets_valid = overlapValid;

  // Check build.mjs emits pack-keyed virtual:pack-data and virtual:starter-records.
  const buildPath = join(root, "build.mjs");
  const buildSrc = existsSync(buildPath) ? readFileSync(buildPath, "utf8") : "";
  checks.build_pack_keyed_data =
    buildSrc.includes("const byPack = {}") &&
    buildSrc.includes("virtual:starter-records") &&
    buildSrc.includes("virtual:pack-mmp-tasks");
  if (!checks.build_pack_keyed_data) {
    findings.push({
      rule_id: "ISO-003",
      file: "build.mjs",
      text: "build.mjs must emit pack-keyed virtual:pack-data, virtual:starter-records, and virtual:pack-mmp-tasks.",
    });
  }

  // Check hyphenated pack IDs are preserved in ports.
  for (const rel of ["src/core/ports/media/useMediaMappings.ts", "src/core/ports/spatial/useSpatialOverlay.ts"]) {
    const p = join(root, rel);
    const key = rel.includes("Media") ? "media_preserves_hyphenated_id" : "overlay_preserves_hyphenated_id";
    if (!existsSync(p)) {
      checks[key] = false;
      findings.push({ rule_id: "ISO-004", file: rel, text: `Missing required port file: ${rel}` });
      continue;
    }
    const text = readFileSync(p, "utf8");
    const hasSplitBug = /split\s*\(\s*["']-["']\s*\)/.test(text);
    const usesIsolation = text.includes("getAllowedPackIds");
    checks[key] = !hasSplitBug && usesIsolation;
    if (hasSplitBug) {
      findings.push({ rule_id: "ISO-004", file: rel, text: "Truncates hyphenated pack ID with split('-')." });
    }
    if (!usesIsolation) {
      findings.push({ rule_id: "ISO-005", file: rel, text: "Must filter via getAllowedPackIds()." });
    }
  }

  // Check core packIsolation module exists.
  const isoPath = join(root, "src/core/packIsolation.ts");
  const isoSrc = existsSync(isoPath) ? readFileSync(isoPath, "utf8") : "";
  checks.core_isolation_module =
    isoSrc.includes("export function getAllowedPackIds") &&
    isoSrc.includes("export function selectPackScopedData") &&
    isoSrc.includes("export function packStorageKey");
  if (!checks.core_isolation_module) {
    findings.push({ rule_id: "ISO-006", file: "src/core/packIsolation.ts", text: "Missing required packIsolation exports." });
  }

  // Check App drill board persistence & fail-closed missing-pack UI.
  // The persistence functions stand homed in the shell's persisted-
  // state module (src/shell/persistedState.ts) under the shell
  // decomposition; the persistence reading covers App and that module
  // together, the fail-closed UI reading stays on App itself.
  const appPath = join(root, "src/shell/App.tsx");
  const appSrc = existsSync(appPath) ? readFileSync(appPath, "utf8") : "";
  const persistedPath = join(root, "src/shell/persistedState.ts");
  const persistedSrc = existsSync(persistedPath) ? readFileSync(persistedPath, "utf8") : "";
  const shellPersistenceSrc = `${appSrc}\n${persistedSrc}`;
  checks.drill_board_persisted_by_pack =
    shellPersistenceSrc.includes("writePersistedMmpTasks") &&
    shellPersistenceSrc.includes("readPersistedMmpTasks") &&
    shellPersistenceSrc.includes("packStorageKey");
  checks.missing_pack_fail_closed_ui = appSrc.includes('data-testid="missing-pack-state"');
  if (!checks.drill_board_persisted_by_pack) {
    findings.push({ rule_id: "ISO-007", file: "src/shell/App.tsx", text: "MMP / drill board must persist scoped by pack_id." });
  }
  if (!checks.missing_pack_fail_closed_ui) {
    findings.push({ rule_id: "ISO-008", file: "src/shell/App.tsx", text: "Missing fail-closed data-testid='missing-pack-state' UI." });
  }

  return {
    verdict: findings.length === 0 ? "PASS" : "FAIL",
    manifests_checked: manifests.length,
    checks,
    findings,
  };
}

export function runSelfCheck() {
  const td = mkdtempSync(join(tmpdir(), "pack-iso-check-"));
  try {
    // Negative probe: missing manifests and split('-') bug
    mkdirSync(join(td, "src/core/ports/media"), { recursive: true });
    writeFileSync(join(td, "src/core/ports/media/useMediaMappings.ts"), 'const x = p.split("-")[0];\n');
    const bad = scanPackIsolation(td);
    const ok = bad.verdict === "FAIL" && bad.findings.length >= 4;
    return { verdict: ok ? "PASS" : "FAIL", negative_probe_findings: bad.findings.length };
  } finally {
    rmSync(td, { recursive: true, force: true });
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  if (args.includes("--self-check") || args.includes("--self-test")) {
    const res = runSelfCheck();
    console.log(JSON.stringify(res, null, 2));
    process.exit(res.verdict === "PASS" ? 0 : 1);
  }
  const tIdx = args.indexOf("--target");
  const root = tIdx >= 0 && args[tIdx + 1] ? args[tIdx + 1] : process.cwd();
  const res = scanPackIsolation(root);
  console.log(JSON.stringify(res, null, 2));
  process.exit(res.verdict === "PASS" ? 0 : 1);
}
