// The blocking gate's pack-name leak and autodiscovery legs.
// Split from blocking-gate-checks.mjs under the same line cap that
// split the Python package into scanner and checks modules.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { extname, join } from "node:path";
import {
  SKIP_DIRS, UI_SEPARATOR_SUFFIXES, makeFinding, readTextSafe,
  relPosix, splitLines,
} from "./blocking-gate-lib.mjs";

const PACK_STOP_WORDS = new Set([
  "pack", "packs", "default", "app", "core", "tracker", "inventory",
  "data", "test", "demo", "base", "ui", "web", "main", "unit", "item",
  "items", "mode", "view", "type", "v1", "v2", "v3",
]);
const PACK_MANIFEST_KEYS = new Set([
  "id", "packid", "pack_id", "slug", "name", "displayname", "display_name",
  "shortname", "short_name", "title", "label", "alias", "aliases",
  "brand", "branding", "keywords", "code",
]);
const PACK_LEAK_SKIP_DIRS = new Set([
  ...SKIP_DIRS, "docs", "evidence", "coverage", "downloads", "tests", "__tests__",
  "dist", "dist-hosted",
]);

// Named rule tables and verification harnesses the canonical
// pack-leakage scanner (tools/gate/scanners/packs/
// no-hardcoded-pack-names.mjs, docs/SCANNERS.md pack-leakage row)
// skips for its content scan; the same skips stand here so the two
// implementations of the one rule read the same population.
const PACK_LEAK_SKIP_FILES = new Set([
  "scripts/gates/policy_static_scanner.py",
  "scripts/gates/tokens.contract.json",
  "scripts/verify-dual-target.mjs",
  "tools/gate/scanners/data/directory-contract.json",
]);
const PACK_LEAK_SKIP_SUBTREES = ["scripts/gates/e2e", "scripts/gates/scanner"];
const PACK_LEAK_SUFFIXES = new Set([...UI_SEPARATOR_SUFFIXES, ".py"]);

function collectStrings(val, out) {
  if (typeof val === "string") {
    const s = val.trim();
    if (s) out.push(s);
  } else if (Array.isArray(val)) {
    for (const item of val) collectStrings(item, out);
  } else if (val && typeof val === "object") {
    for (const v of Object.values(val)) collectStrings(v, out);
  }
}

function expandPackVariants(rawTerm) {
  const clean = rawTerm.trim().toLowerCase();
  if (clean.length < 2 || PACK_STOP_WORDS.has(clean)) return [];
  const variants = new Set([clean]);
  const parts = clean.split(/[-_\s]+/).filter(Boolean);
  if (parts.length > 1) {
    variants.add(parts.join("-"));
    variants.add(parts.join(" "));
    variants.add(parts.join("_"));
    variants.add(parts.join(""));
  }
  return [...variants].filter((v) => v.length >= 2 && !PACK_STOP_WORDS.has(v)).sort();
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function buildPackTokenRe(variant) {
  const esc = escapeRegExp(variant);
  if (variant.length <= 4 && /^[a-z0-9]+$/.test(variant)) {
    return new RegExp(
      `(?<![A-Za-z0-9])${esc}(?![a-z0-9])|(?<![A-Za-z0-9])${esc}(?=[A-Z_\\-\\s"'\\/:.)\\]]|$)`,
      "i",
    );
  }
  return new RegExp(`(?<![A-Za-z0-9])${esc}(?![A-Za-z0-9])`, "i");
}

function tokenSegments(name) {
  const segments = new Set();
  for (const part of String(name).split(/[^A-Za-z0-9]+/)) {
    if (!part) continue;
    segments.add(part.toLowerCase());
    for (const sub of part.replace(/([a-z0-9])([A-Z])/g, "$1 $2").split(" ")) {
      if (sub) segments.add(sub.toLowerCase());
    }
  }
  return segments;
}

function machineryStanding(root, term) {
  const evidence = [];
  const textExts = new Set([".mjs", ".cjs", ".js", ".jsx", ".ts", ".tsx", ".py"]);
  for (const home of ["tools", "scripts"]) {
    const base = join(root, home);
    if (!existsSync(base) || !statSync(base).isDirectory()) continue;
    const visit = (dir) => {
      let entries;
      try {
        entries = readdirSync(dir, { withFileTypes: true })
          .filter((e) => e.name !== "node_modules" && e.name !== ".git" && e.name !== "__pycache__")
          .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
      } catch {
        return;
      }
      const subdirs = [];
      const files = [];
      for (const ent of entries) {
        if (ent.isDirectory()) subdirs.push(ent);
        else files.push(ent);
      }
      for (const ent of [...subdirs, ...files]) {
        if (tokenSegments(ent.name).has(term) && evidence.length < 4) {
          const rel = relPosix(root, join(dir, ent.name));
          if (!evidence.includes(rel)) evidence.push(rel);
        }
      }
      for (const ent of files) {
        if (evidence.length >= 4) break;
        if (!textExts.has(extname(ent.name).toLowerCase())) continue;
        const txt = readTextSafe(join(dir, ent.name));
        if (txt === null) continue;
        const codeOnly = txt.replace(/(["'`])(?:\\.|(?!\1)[^\\])*\1/g, '""');
        for (const ident of codeOnly.match(/[A-Za-z_$][A-Za-z0-9_$]*/g) || []) {
          if (tokenSegments(ident).has(term)) {
            const rel = relPosix(root, join(dir, ent.name));
            if (!evidence.includes(rel)) evidence.push(rel);
            break;
          }
        }
      }
      for (const ent of subdirs) visit(join(dir, ent.name));
    };
    visit(base);
  }
  return evidence;
}

export function checkNoHardcodedPackNames(root) {
  const findings = [];
  const packsDir = join(root, "packs");
  const manifests = [];
  const termEntries = [];
  const seenDedup = new Set();
  const excludedTerms = [];

  const sharedSubstrate = new Set();
  const manifestData = new Map();
  if (existsSync(packsDir) && statSync(packsDir).isDirectory()) {
    const mountedBy = new Map();
    const entryNames = readdirSync(packsDir, { withFileTypes: true })
      .filter((e) => e.isDirectory())
      .map((e) => e.name)
      .sort();
    for (const entryName of entryNames) {
      const mf = join(packsDir, entryName, "pack-manifest.json");
      if (!existsSync(mf)) continue;
      try {
        manifestData.set(entryName, JSON.parse(readFileSync(mf, "utf8")));
      } catch {
        continue;
      }
    }
    for (const [entryName, data] of manifestData) {
      const mounts = data && typeof data === "object" ? data.mounts : null;
      if (Array.isArray(mounts)) {
        for (const target of mounts) {
          if (typeof target === "string" && target.trim() && target.trim() !== entryName) {
            if (!mountedBy.has(target.trim())) mountedBy.set(target.trim(), []);
            mountedBy.get(target.trim()).push(entryName);
          }
        }
      }
    }
    for (const name of manifestData.keys()) {
      if (mountedBy.has(name)) sharedSubstrate.add(name);
    }
  }

  const standingCache = new Map();

  if (existsSync(packsDir) && statSync(packsDir).isDirectory()) {
    const entryNames = readdirSync(packsDir, { withFileTypes: true })
      .filter((e) => e.isDirectory())
      .map((e) => e.name)
      .sort();
    for (const entryName of entryNames) {
      const mf = join(packsDir, entryName, "pack-manifest.json");
      if (!existsSync(mf)) continue;
      let data;
      try {
        data = JSON.parse(readFileSync(mf, "utf8"));
      } catch {
        continue;
      }
      const relMf = relPosix(root, mf);
      manifests.push(relMf);
      const packIdNames = new Set([entryName.toLowerCase()]);
      if (data && typeof data === "object" && typeof data.pack_id === "string" && data.pack_id.trim()) {
        packIdNames.add(data.pack_id.trim().toLowerCase());
      }
      const rawTerms = [[entryName, true]];
      if (data && typeof data === "object" && !Array.isArray(data)) {
        for (const [k, v] of Object.entries(data)) {
          if (PACK_MANIFEST_KEYS.has(k.toLowerCase())) {
            const collected = [];
            collectStrings(v, collected);
            for (const raw of collected) {
              rawTerms.push([raw, packIdNames.has(raw.trim().toLowerCase())]);
            }
          }
        }
      }
      const isShared = sharedSubstrate.has(entryName);
      for (const [raw, fromPackId] of rawTerms) {
        for (const variant of expandPackVariants(raw)) {
          const dk = `${entryName}::${variant}`;
          if (seenDedup.has(dk)) continue;
          seenDedup.add(dk);
          if (isShared) {
            excludedTerms.push({ pack_id: entryName, variant, ground: "shared-substrate" });
            continue;
          }
          if (fromPackId && /^[a-z0-9]+$/.test(variant)) {
            if (!standingCache.has(variant)) {
              standingCache.set(variant, machineryStanding(root, variant));
            }
            if (standingCache.get(variant).length) {
              excludedTerms.push({
                pack_id: entryName,
                variant,
                ground: "pre-existing-machinery-vocabulary",
                evidence: standingCache.get(variant),
              });
              continue;
            }
          }
          termEntries.push([entryName, relMf, variant, buildPackTokenRe(variant)]);
        }
      }
    }
  }

  if (!manifests.length) {
    findings.push(makeFinding(
      "PACK-LEAK-000", "ERROR",
      "FAIL_CLOSED: 0 pack-manifest.json files found under packs/",
    ));
    return ["FAIL", findings, {
      manifests_loaded: 0,
      files_scanned: 0,
      terms_checked: 0,
      excluded_terms: excludedTerms,
      shared_substrate_packs: [...sharedSubstrate].sort(),
    }];
  }

  let filesScanned = 0;
  const visit = (dir) => {
    const relDir = dir === root ? "" : relPosix(root, dir);
    if (relDir === "packs" || relDir.startsWith("packs/")) return;
    if (relDir === "dist-hosted/packs" || relDir.startsWith("dist-hosted/packs/")) return;
    let entries;
    try {
      entries = readdirSync(dir, { withFileTypes: true }).sort((a, b) =>
        a.name < b.name ? -1 : a.name > b.name ? 1 : 0,
      );
    } catch {
      return;
    }
    const subdirs = [];
    for (const ent of entries) {
      const full = join(dir, ent.name);
      if (ent.isDirectory()) {
        const childRel = relDir ? `${relDir}/${ent.name}` : ent.name;
        if (!PACK_LEAK_SKIP_DIRS.has(ent.name) && childRel !== "packs" && childRel !== "dist-hosted/packs" && !PACK_LEAK_SKIP_SUBTREES.includes(childRel)) {
          subdirs.push(full);
        }
        continue;
      }
      if (!ent.isFile()) continue;
      if (ent.name === "package-lock.json") continue;
      if (PACK_LEAK_SKIP_FILES.has(relPosix(root, full))) continue;
      if (!PACK_LEAK_SUFFIXES.has(extname(ent.name).toLowerCase())) continue;
      const txt = readTextSafe(full);
      if (txt === null) continue;
      filesScanned += 1;
      const rel = relPosix(root, full);
      let inOpenAsks = false;
      const lines = splitLines(txt);
      for (let i = 0; i < lines.length; i += 1) {
        const line = lines[i];
        const sline = line.trim();
        if (!sline) continue;
        if (rel === "RELEASE-MANIFEST.json") {
          if (sline.includes('"open_asks_carried"') && sline.includes("[")) {
            inOpenAsks = true;
            if (sline.includes("]")) inOpenAsks = false;
            continue;
          }
          if (inOpenAsks) {
            if (sline.includes("]")) {
              inOpenAsks = false;
              continue;
            }
            if (/^"[A-Z]{2,6}-[A-Za-z0-9-]+",?$/.test(sline)) continue;
          }
        }
        for (const [packId, relMf, variant, rx] of termEntries) {
          if (rx.test(line)) {
            findings.push(makeFinding(
              "PACK-LEAK-001", "ERROR",
              `Hardcoded pack-declared variant '${variant}' from ${relMf} (pack=${packId}) found outside packs/`,
              rel, i + 1, line.trim(),
            ));
            break;
          }
        }
      }
    }
    for (const d of subdirs) visit(d);
  };
  visit(root);

  if (filesScanned === 0) {
    findings.push(makeFinding(
      "PACK-LEAK-000", "ERROR",
      "FAIL_CLOSED: 0 core files scanned outside packs/",
    ));
  }

  const status = findings.length ? "FAIL" : "PASS";
  return [status, findings, {
    manifests_loaded: manifests.length,
    terms_checked: termEntries.length,
    excluded_terms: excludedTerms,
    shared_substrate_packs: [...sharedSubstrate].sort(),
    files_scanned: filesScanned,
    hits: findings.length,
  }];
}

export function checkAutodiscoveredScanners(root) {
  const scannersDir = join(root, "tools", "gate", "scanners");
  const findings = [];
  if (!existsSync(scannersDir) || !statSync(scannersDir).isDirectory()) {
    return ["PASS", findings, { scanners_dir_present: false, scanners_run: 0, results: {} }];
  }
  const discovered = readdirSync(scannersDir, { withFileTypes: true })
    .filter((e) => e.isFile() && !e.name.startsWith("_") && [".mjs", ".js", ".py"].includes(extname(e.name).toLowerCase()))
    .map((e) => join(scannersDir, e.name))
    .sort();
  if (!discovered.length) {
    findings.push(makeFinding(
      "AUTO-SCAN-000", "ERROR",
      "FAIL_CLOSED: tools/gate/scanners/ exists but contains 0 executable scanners",
      "tools/gate/scanners",
    ));
    return ["FAIL", findings, { scanners_dir_present: true, scanners_run: 0, results: {} }];
  }

  const whichNode = spawnSync("which", ["node"], { encoding: "utf8" });
  const nodeBin = whichNode.status === 0 ? whichNode.stdout.trim().split("\n")[0] : null;
  const resultsMap = {};
  for (const sPath of discovered) {
    const rel = relPosix(root, sPath);
    const suffix = extname(sPath).toLowerCase();
    let cmd;
    if (suffix === ".mjs" || suffix === ".js") {
      if (!nodeBin) {
        resultsMap[rel] = "MISSING_NODE";
        findings.push(makeFinding(
          "AUTO-SCAN-001", "ERROR",
          `Node runtime unavailable to execute discovered scanner ${rel}`,
          rel,
        ));
        continue;
      }
      cmd = [nodeBin, sPath, "--target", root];
    } else {
      cmd = ["python3", sPath, "--target", root];
    }
    const proc = spawnSync(cmd[0], cmd.slice(1), {
      encoding: "utf8",
      timeout: 120000,
      maxBuffer: 24 * 1024 * 1024,
    });
    if (proc.error && proc.error.code === "ETIMEDOUT") {
      throw new Error(`TimeoutExpired: discovered scanner ${rel} exceeded 120s`);
    }
    const rc = typeof proc.status === "number" ? proc.status : 1;
    if (rc !== 0) {
      resultsMap[rel] = `FAIL(rc=${rc})`;
      const detail = (proc.stderr || proc.stdout || "").trim().split("\n");
      const excerpt = detail[detail.length - 1] || `exit=${rc}`;
      findings.push(makeFinding(
        "AUTO-SCAN-001", "ERROR",
        `Auto-discovered scanner ${rel} failed with exit code ${rc}`,
        rel, null, excerpt,
      ));
    } else {
      resultsMap[rel] = "PASS";
    }
  }

  const status = findings.length ? "FAIL" : "PASS";
  return [status, findings, {
    scanners_dir_present: true,
    scanners_run: discovered.length,
    results: resultsMap,
  }];
}
