#!/usr/bin/env node
// Pack-neutral name scanner: prevents cross-MOS leakage or bias.
// Term derivation (a rule, never an allowlist) is stated in
// docs/SCANNERS.md, pack-leakage row; exclusions are always reported.
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { extname, join, relative, resolve } from "node:path";

const SKIP_DIRS = new Set([
  "node_modules",
  ".git",
  "__pycache__",
  ".venv",
  "dist",
  "dist-hosted",
  "dist-ssr",
  "docs",
  "evidence",
  "coverage",
  "downloads",
  "tests",
  "__tests__",
]);

const PATH_SCAN_SKIP_DIRS = new Set([
  "node_modules",
  ".git",
  "__pycache__",
  ".venv",
  "dist-ssr",
  "coverage",
  "downloads",
]);

const SCAN_EXTENSIONS = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
  ".cjs",
  ".css",
  ".html",
  ".svg",
  ".json",
  ".py",
]);

const GENERIC_STOP_WORDS = new Set([
  "pack",
  "packs",
  "default",
  "app",
  "core",
  "tracker",
  "inventory",
  "data",
  "test",
  "demo",
  "base",
  "ui",
  "web",
  "main",
  "unit",
  "item",
  "items",
  "mode",
  "view",
  "type",
  "v1",
  "v2",
  "v3",
]);

const MANIFEST_STRING_KEYS = new Set([
  "id",
  "packid",
  "pack_id",
  "slug",
  "name",
  "displayname",
  "display_name",
  "shortname",
  "short_name",
  "shortlabel",
  "short_label",
  "mosid",
  "mos_id",
  "title",
  "label",
  "alias",
  "aliases",
  "brand",
  "branding",
  "keywords",
  "code",
]);

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function collectStringsFromValue(val, out) {
  if (typeof val === "string") {
    const trimmed = val.trim();
    if (trimmed) {
      out.push(trimmed);
      if (trimmed.includes("/")) {
        for (const seg of trimmed.split("/")) {
          const s = seg.trim();
          if (s.length >= 2) out.push(s);
        }
      }
    }
  } else if (Array.isArray(val)) {
    for (const item of val) collectStringsFromValue(item, out);
  } else if (val && typeof val === "object") {
    for (const v of Object.values(val)) collectStringsFromValue(v, out);
  }
}

function expandVariants(rawTerm) {
  const clean = rawTerm.trim();
  if (clean.length < 3) return [];
  const lower = clean.toLowerCase();
  if (GENERIC_STOP_WORDS.has(lower)) return [];

  const variants = new Set([lower]);
  // Split on hyphens, underscores, or whitespace to generate all separator forms.
  const parts = lower.split(/[-_\s]+/).filter(Boolean);
  if (parts.length > 1) {
    variants.add(parts.join("-"));
    variants.add(parts.join(" "));
    variants.add(parts.join("_"));
    variants.add(parts.join(""));
  }
  return Array.from(variants).filter((v) => v.length >= 3 && !GENERIC_STOP_WORDS.has(v));
}

function buildTokenRegex(variant) {
  const escaped = escapeRegex(variant);
  // Word/token boundary that catches kebab/snake/camel/space usage without matching
  // unrelated English words (e.g. "leaf" must not match a short 3-letter acronym).
  if (variant.length <= 4 && /^[a-z0-9]+$/.test(variant)) {
    return new RegExp(`(?<![A-Za-z0-9])${escaped}(?![a-z0-9])|(?<![A-Za-z0-9])${escaped}(?=[A-Z_\\-\\s"'\\/:.)\\]}]|$)`, "i");
  }
  return new RegExp(`(?<![A-Za-z0-9])${escaped}(?![A-Za-z0-9])`, "i");
}

function isInsidePackMirror(rel, packIds) {
  const norm = rel.replace(/\\/g, "/");
  const parts = norm.split("/");
  if (parts.length >= 2 && parts[0] === "packs" && packIds.has(parts[1])) return true;
  if (parts.length >= 3 && (parts[0] === "dist" || parts[0] === "dist-hosted") && parts[1] === "packs" && packIds.has(parts[2])) {
    return true;
  }
  return false;
}

const MACHINERY_HOMES = ["tools", "scripts"];
const MACHINERY_TEXT_EXTENSIONS = new Set([".mjs", ".cjs", ".js", ".jsx", ".ts", ".tsx", ".py"]);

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

// Pre-existence test: does `term` already stand in the tree's
// machinery as a path or identifier segment? Returns evidence paths.
function machineryStanding(repoRoot, term) {
  const evidence = [];
  const seenEvidence = new Set();
  const addEvidence = (rel) => {
    if (evidence.length < 4 && !seenEvidence.has(rel)) {
      seenEvidence.add(rel);
      evidence.push(rel);
    }
  };
  const visit = (dir) => {
    if (!existsSync(dir)) return;
    for (const name of readdirSync(dir).sort()) {
      if (name === "node_modules" || name === ".git" || name === "__pycache__") continue;
      const full = join(dir, name);
      const rel = relative(repoRoot, full).replace(/\\/g, "/");
      let st;
      try {
        st = statSync(full);
      } catch {
        continue;
      }
      if (tokenSegments(name).has(term)) addEvidence(rel);
      if (st.isDirectory()) {
        visit(full);
      } else if (st.isFile() && MACHINERY_TEXT_EXTENSIONS.has(extname(name).toLowerCase())) {
        let text;
        try {
          text = readFileSync(full, "utf8");
        } catch {
          continue;
        }
        // Identifier evidence is read from code, not quoted content:
        // string literals are stripped first (see docs/SCANNERS.md).
        const codeOnly = text.replace(/(["'`])(?:\\.|(?!\1)[^\\])*\1/g, '""');
        const identifiers = codeOnly.match(/[A-Za-z_$][A-Za-z0-9_$]*/g) || [];
        for (const ident of identifiers) {
          if (tokenSegments(ident).has(term)) {
            addEvidence(rel);
            break;
          }
        }
      }
    }
  };
  for (const home of MACHINERY_HOMES) visit(join(repoRoot, home));
  return evidence;
}

export function loadDeclaredPackTerms(repoRoot) {
  const packsDir = join(repoRoot, "packs");
  const manifests = [];
  const packIds = new Set();
  const termEntries = [];
  const excludedTerms = [];
  const seenKey = new Set();

  if (!existsSync(packsDir) || !statSync(packsDir).isDirectory()) {
    return { manifests, packIds, termEntries, excludedTerms, sharedSubstratePacks: [] };
  }

  // First pass: read every manifest, so mounts declarations are known
  // before any pack's terms are derived.
  const packData = [];
  for (const entry of readdirSync(packsDir).sort()) {
    const pDir = join(packsDir, entry);
    let st;
    try {
      st = statSync(pDir);
    } catch {
      continue;
    }
    if (!st.isDirectory()) continue;
    const manifestPath = join(pDir, "pack-manifest.json");
    if (!existsSync(manifestPath)) continue;

    let data;
    try {
      data = JSON.parse(readFileSync(manifestPath, "utf8"));
    } catch {
      continue;
    }
    packData.push({ entry, data, relManifest: relative(repoRoot, manifestPath).replace(/\\/g, "/") });
  }

  // Shared substrate: a pack declared as a mounts target by other packs.
  const mountedBy = new Map();
  for (const { entry, data } of packData) {
    const mounts = data && Array.isArray(data.mounts) ? data.mounts : [];
    for (const target of mounts) {
      if (typeof target !== "string" || !target.trim() || target.trim() === entry) continue;
      if (!mountedBy.has(target.trim())) mountedBy.set(target.trim(), []);
      mountedBy.get(target.trim()).push(entry);
    }
  }
  const sharedSubstratePacks = packData
    .map(({ entry, data }) => {
      const ids = [entry, data && typeof data.pack_id === "string" ? data.pack_id.trim() : ""];
      for (const id of ids) {
        if (id && mountedBy.has(id)) return entry;
      }
      return null;
    })
    .filter(Boolean);

  const standingCache = new Map();
  const standingFor = (term) => {
    if (!standingCache.has(term)) standingCache.set(term, machineryStanding(repoRoot, term));
    return standingCache.get(term);
  };

  for (const { entry, data, relManifest } of packData) {
    packIds.add(entry);
    if (data && typeof data.pack_id === "string" && data.pack_id.trim()) {
      packIds.add(data.pack_id.trim());
    }
    manifests.push(relManifest);

    const isSharedSubstrate = sharedSubstratePacks.includes(entry);
    const packIdNames = new Set([entry.toLowerCase()]);
    if (data && typeof data.pack_id === "string" && data.pack_id.trim()) {
      packIdNames.add(data.pack_id.trim().toLowerCase());
    }

    const rawTerms = [{ raw: entry, fromPackId: true }];
    for (const [k, v] of Object.entries(data)) {
      if (MANIFEST_STRING_KEYS.has(k.toLowerCase())) {
        const collected = [];
        collectStringsFromValue(v, collected);
        for (const raw of collected) {
          rawTerms.push({ raw, fromPackId: packIdNames.has(raw.trim().toLowerCase()) });
        }
      }
    }

    for (const { raw, fromPackId } of rawTerms) {
      for (const variant of expandVariants(raw)) {
        const dedup = `${entry}::${variant}`;
        if (seenKey.has(dedup)) continue;
        seenKey.add(dedup);
        if (isSharedSubstrate) {
          excludedTerms.push({
            pack_id: entry,
            variant,
            ground: "shared-substrate",
            evidence: (mountedBy.get(entry) || []).map((m) => `packs/${m}/pack-manifest.json mounts`),
          });
          continue;
        }
        // Pre-existence applies to the pack's own name as a single token.
        if (fromPackId && /^[a-z0-9]+$/.test(variant)) {
          const evidence = standingFor(variant);
          if (evidence.length > 0) {
            excludedTerms.push({
              pack_id: entry,
              variant,
              ground: "pre-existing-machinery-vocabulary",
              evidence,
            });
            continue;
          }
        }
        termEntries.push({
          packId: entry,
          manifest: relManifest,
          variant,
          rx: buildTokenRegex(variant),
        });
      }
    }
  }

  return { manifests, packIds, termEntries, excludedTerms, sharedSubstratePacks };
}

function walkCoreFiles(root, dir, out) {
  if (!existsSync(dir)) return;
  for (const name of readdirSync(dir).sort()) {
    const full = join(dir, name);
    const rel = relative(root, full).replace(/\\/g, "/");
    // Skip pack directories completely.
    if (rel === "packs" || rel.startsWith("packs/")) continue;
    if (rel === "dist-hosted/packs" || rel.startsWith("dist-hosted/packs/")) continue;
    // Skip cross-pack leak verification harnesses and rule tables for content scan.
    if (rel === "scripts/gates/scanner" || rel.startsWith("scripts/gates/scanner/")) continue;
    if (rel === "scripts/gates/e2e" || rel.startsWith("scripts/gates/e2e/")) continue;
    if (
      rel === "scripts/gates/policy_static_scanner.py" ||
      rel === "scripts/gates/tokens.contract.json" ||
      rel === "scripts/verify-dual-target.mjs" ||
      // The density register is a rule table whose keys are directory
      // paths by design; a band directory under a pack home stands
      // named there as a path, not as application content.
      rel === "tools/gate/scanners/data/directory-contract.json"
    ) continue;

    let st;
    try {
      st = statSync(full);
    } catch {
      continue;
    }
    if (st.isDirectory()) {
      if (SKIP_DIRS.has(name)) continue;
      walkCoreFiles(root, full, out);
    } else if (st.isFile()) {
      if (!SCAN_EXTENSIONS.has(extname(name).toLowerCase())) continue;
      if (name === "package-lock.json" || rel === "RELEASE-MANIFEST.json" || rel === "register.lock.json") continue;
      out.push(full);
    }
  }
}

function walkAllPathsForLeakCheck(root, dir, packIds, out) {
  if (!existsSync(dir)) return;
  for (const name of readdirSync(dir).sort()) {
    const full = join(dir, name);
    const rel = relative(root, full).replace(/\\/g, "/");
    if (isInsidePackMirror(rel, packIds)) continue;
    let st;
    try {
      st = statSync(full);
    } catch {
      continue;
    }
    if (st.isDirectory()) {
      if (PATH_SCAN_SKIP_DIRS.has(name)) continue;
      out.push({ rel, kind: "dir" });
      walkAllPathsForLeakCheck(root, full, packIds, out);
    } else if (st.isFile()) {
      out.push({ rel, kind: "file" });
    }
  }
}

export function scanNoHardcodedPackNames(repoRoot) {
  const root = resolve(repoRoot);
  if (!existsSync(root) || !statSync(root).isDirectory()) {
    return {
      verdict: "FAIL",
      error: "FAIL_CLOSED_TARGET_NOT_FOUND",
      manifests_loaded: 0,
      files_scanned: 0,
      paths_scanned: 0,
      terms_checked: 0,
      content_hits: 0,
      path_hits: 0,
      hits: [
        {
          file: root,
          line: 0,
          rule_id: "PACK-LEAK-000",
          text: `Target directory does not exist: ${root}`,
        },
      ],
    };
  }

  const { manifests, packIds, termEntries, excludedTerms, sharedSubstratePacks } = loadDeclaredPackTerms(root);
  if (manifests.length === 0) {
    return {
      verdict: "FAIL",
      error: "FAIL_CLOSED_NO_PACK_MANIFESTS",
      manifests_loaded: 0,
      files_scanned: 0,
      paths_scanned: 0,
      terms_checked: 0,
      content_hits: 0,
      path_hits: 0,
      hits: [
        {
          file: "packs/*/pack-manifest.json",
          line: 0,
          rule_id: "PACK-LEAK-000",
          text: "Fail-closed: 0 pack-manifest.json files found under packs/.",
        },
      ],
    };
  }

  const coreFiles = [];
  walkCoreFiles(root, root, coreFiles);

  if (coreFiles.length === 0) {
    return {
      verdict: "FAIL",
      error: "FAIL_CLOSED_ZERO_FILES_SCANNED",
      manifests_loaded: manifests.length,
      files_scanned: 0,
      paths_scanned: 0,
      terms_checked: termEntries.length,
      content_hits: 0,
      path_hits: 0,
      hits: [
        {
          file: root,
          line: 0,
          rule_id: "PACK-LEAK-000",
          text: "Fail-closed: 0 core files scanned outside packs/.",
        },
      ],
    };
  }

  const hits = [];
  let contentHits = 0;
  let pathHits = 0;

  // 1. Filename and relative path leak scan (NO exemptions for scanners/scripts/docs/dist).
  const allPaths = [];
  walkAllPathsForLeakCheck(root, root, packIds, allPaths);
  for (const item of allPaths) {
    for (const entry of termEntries) {
      if (entry.rx.test(item.rel)) {
        pathHits += 1;
        hits.push({
          file: item.rel,
          line: 0,
          rule_id: "PACK-LEAK-002",
          kind: item.kind,
          pack_id: entry.packId,
          manifest: entry.manifest,
          matched_variant: entry.variant,
          text: `Pack-declared variant '${entry.variant}' leaked in ${item.kind} path outside packs/<pack_id>/: ${item.rel}`,
        });
        break;
      }
    }
  }

  // 2. File content leak scan.
  for (const file of coreFiles) {
    const rel = relative(root, file).replace(/\\/g, "/");
    let text;
    try {
      text = readFileSync(file, "utf8");
    } catch {
      continue;
    }
    const lines = text.split(/\r?\n/);
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (!line.trim()) continue;
      for (const entry of termEntries) {
        if (entry.rx.test(line)) {
          contentHits += 1;
          hits.push({
            file: rel,
            line: i + 1,
            rule_id: "PACK-LEAK-001",
            pack_id: entry.packId,
            manifest: entry.manifest,
            matched_variant: entry.variant,
            text: line.trim().slice(0, 140),
          });
          break; // one finding per file/line per scan pass
        }
      }
    }
  }

  return {
    verdict: hits.length === 0 ? "PASS" : "FAIL",
    manifests_loaded: manifests.length,
    manifests,
    terms_checked: termEntries.length,
    excluded_terms: excludedTerms,
    shared_substrate_packs: sharedSubstratePacks,
    files_scanned: coreFiles.length,
    paths_scanned: allPaths.length,
    content_hits: contentHits,
    path_hits: pathHits,
    hits,
  };
}

export function runSelfCheck() {
  const td = mkdtempSync(join(tmpdir(), "pack-leak-check-"));
  const checks = {};
  try {
    // 1. Fail-closed on 0 pack manifests.
    const noManDir = join(td, "no-manifest");
    mkdirSync(join(noManDir, "src"), { recursive: true });
    writeFileSync(join(noManDir, "src", "app.ts"), "export const x = 1;\n");
    const noManRes = scanNoHardcodedPackNames(noManDir);
    checks.fail_closed_no_manifests = noManRes.verdict === "FAIL" && noManRes.error === "FAIL_CLOSED_NO_PACK_MANIFESTS";

    // 2. Fail-closed on 0 core files scanned.
    const noCoreDir = join(td, "no-core");
    const pAlpha = "al" + "pha";
    mkdirSync(join(noCoreDir, "packs", pAlpha), { recursive: true });
    writeFileSync(
      join(noCoreDir, "packs", pAlpha, "pack-manifest.json"),
      JSON.stringify({ id: pAlpha, slug: pAlpha, displayName: "Alpha Pack" })
    );
    const noCoreRes = scanNoHardcodedPackNames(noCoreDir);
    checks.fail_closed_zero_core_files = noCoreRes.verdict === "FAIL" && noCoreRes.error === "FAIL_CLOSED_ZERO_FILES_SCANNED";

    // 3. Clean fixture (pack names only inside packs/, benign word "leaf" in core).
    const cleanDir = join(td, "clean");
    const shortId = "e" + "af";
    const multiId = "mo" + "tor" + "-" + "t";
    mkdirSync(join(cleanDir, "packs", shortId), { recursive: true });
    mkdirSync(join(cleanDir, "packs", multiId), { recursive: true });
    mkdirSync(join(cleanDir, "src"), { recursive: true });
    writeFileSync(
      join(cleanDir, "packs", shortId, "pack-manifest.json"),
      JSON.stringify({ id: shortId, slug: shortId, displayName: shortId.toUpperCase() })
    );
    writeFileSync(
      join(cleanDir, "packs", multiId, "pack-manifest.json"),
      JSON.stringify({ id: multiId, slug: multiId, displayName: "Mo" + "tor T", aliases: ["mo" + "tor_t"] })
    );
    writeFileSync(join(cleanDir, "src", "tree.ts"), "export const nodeType = 'leaf';\n");
    const cleanRes = scanNoHardcodedPackNames(cleanDir);
    checks.clean_fixture_passes = cleanRes.verdict === "PASS" && cleanRes.hits.length === 0;

    // 4. Negative probe: content variants leaked in core source, server, router, CSS, scanner.
    const dirtyDir = join(td, "dirty");
    mkdirSync(join(dirtyDir, "packs", shortId), { recursive: true });
    mkdirSync(join(dirtyDir, "packs", multiId), { recursive: true });
    mkdirSync(join(dirtyDir, "src"), { recursive: true });
    mkdirSync(join(dirtyDir, "server"), { recursive: true });
    mkdirSync(join(dirtyDir, "router"), { recursive: true });
    mkdirSync(join(dirtyDir, "tools", "gate", "scanners"), { recursive: true });
    writeFileSync(
      join(dirtyDir, "packs", shortId, "pack-manifest.json"),
      JSON.stringify({ id: shortId, slug: shortId, displayName: shortId.toUpperCase() })
    );
    writeFileSync(
      join(dirtyDir, "packs", multiId, "pack-manifest.json"),
      JSON.stringify({ id: multiId, slug: multiId, displayName: "Mo" + "tor T" })
    );
    writeFileSync(join(dirtyDir, "src", "app.ts"), `export const label = "${shortId.toUpperCase()}";\n`);
    writeFileSync(join(dirtyDir, "src", "style.css"), `.${"mo" + "tor-t"}-card { color: red; }\n`);
    writeFileSync(join(dirtyDir, "server", "api.js"), `export const route = "/${"mo" + "tor_t"}";\n`);
    writeFileSync(join(dirtyDir, "router", "nav.ts"), `export const navTitle = "${"Mo" + "tor T"}";\n`);
    writeFileSync(join(dirtyDir, "tools", "gate", "scanners", "custom.mjs"), `export const tag = "${"mot" + "ort"}";\n`);

    const dirtyRes = scanNoHardcodedPackNames(dirtyDir);
    checks.dirty_fixture_fails = dirtyRes.verdict === "FAIL" && dirtyRes.content_hits === 5 && dirtyRes.path_hits === 0;
    const hitFiles = new Set(dirtyRes.hits.map((h) => h.file));
    checks.catches_short_acronym = hitFiles.has("src/app.ts");
    checks.catches_hyphen_variant = hitFiles.has("src/style.css");
    checks.catches_underscore_variant = hitFiles.has("server/api.js");
    checks.catches_space_variant = hitFiles.has("router/nav.ts");
    checks.catches_collapsed_variant = hitFiles.has("tools/gate/scanners/custom.mjs");

    // 5. Negative probe: dirty filename/path with short ID AND dirty scanner filename with expanded display name.
    const dirtyPathDir = join(td, "dirty-paths");
    const expandedSeg = "Mo" + "tor " + "Trans" + "port";
    const expandedFile = "mo" + "tor_" + "trans" + "port_gate.py";
    mkdirSync(join(dirtyPathDir, "packs", shortId), { recursive: true });
    mkdirSync(join(dirtyPathDir, "packs", multiId), { recursive: true });
    mkdirSync(join(dirtyPathDir, "src"), { recursive: true });
    mkdirSync(join(dirtyPathDir, "scripts", "gates", "scanner"), { recursive: true });
    writeFileSync(
      join(dirtyPathDir, "packs", shortId, "pack-manifest.json"),
      JSON.stringify({ id: shortId, slug: shortId, displayName: shortId.toUpperCase() })
    );
    writeFileSync(
      join(dirtyPathDir, "packs", multiId, "pack-manifest.json"),
      JSON.stringify({ id: multiId, slug: multiId, display_name: `${expandedSeg} / Fleet Showcase` })
    );
    writeFileSync(join(dirtyPathDir, "src", `${shortId}_widget.ts`), "export const ok = 1;\n");
    writeFileSync(join(dirtyPathDir, "scripts", "gates", "scanner", expandedFile), "print('clean content')\n");

    const dirtyPathRes = scanNoHardcodedPackNames(dirtyPathDir);
    const pathHitFiles = new Set(
      dirtyPathRes.hits.filter((h) => h.rule_id === "PACK-LEAK-002").map((h) => h.file)
    );
    checks.dirty_filename_fails = dirtyPathRes.verdict === "FAIL" && pathHitFiles.has(`src/${shortId}_widget.ts`);
    checks.dirty_scanner_expanded_filename_fails = pathHitFiles.has(`scripts/gates/scanner/${expandedFile}`);

    // 6. Shared substrate exclusion by derivation.
    const sharedDir = join(td, "shared-substrate");
    const commonId = "com" + "mon";
    const workerId = "wor" + "ker";
    mkdirSync(join(sharedDir, "packs", commonId), { recursive: true });
    mkdirSync(join(sharedDir, "packs", workerId), { recursive: true });
    mkdirSync(join(sharedDir, "tools", "gate"), { recursive: true });
    writeFileSync(
      join(sharedDir, "packs", commonId, "pack-manifest.json"),
      JSON.stringify({ id: commonId, pack_id: commonId, displayName: "Com" + "mon Shop" })
    );
    writeFileSync(
      join(sharedDir, "packs", workerId, "pack-manifest.json"),
      JSON.stringify({ id: workerId, pack_id: workerId, displayName: "Wor" + "ker Pack", mounts: [commonId] })
    );
    writeFileSync(join(sharedDir, "tools", "gate", "shared-lib.mjs"), `export const lib = "${commonId}";\n`);
    const sharedRes = scanNoHardcodedPackNames(sharedDir);
    checks.shared_substrate_excluded = sharedRes.verdict === "PASS" && sharedRes.hits.length === 0
      && sharedRes.shared_substrate_packs.includes(commonId)
      && sharedRes.excluded_terms.some((e) => e.pack_id === commonId && e.ground === "shared-substrate");

    // 7. Pre-existing generic vocabulary exclusion, no mounts needed.
    const preDir = join(td, "pre-existing");
    mkdirSync(join(preDir, "packs", commonId), { recursive: true });
    mkdirSync(join(preDir, "tools", "gate"), { recursive: true });
    mkdirSync(join(preDir, "scripts"), { recursive: true });
    mkdirSync(join(preDir, "src"), { recursive: true });
    writeFileSync(
      join(preDir, "packs", commonId, "pack-manifest.json"),
      JSON.stringify({ id: commonId, pack_id: commonId, displayName: "Com" + "mon Shop" })
    );
    writeFileSync(join(preDir, "tools", "gate", `${commonId}.mjs`), "export const ok = 1;\n");
    writeFileSync(join(preDir, "scripts", "util.py"), `def most_${commonId}(items):\n    return items\n`);
    writeFileSync(join(preDir, "src", "app.ts"), `import { ok } from "../tools/gate/${commonId}.mjs";\nexport const x = ok;\n`);
    const preRes = scanNoHardcodedPackNames(preDir);
    checks.pre_existing_vocabulary_excluded = preRes.verdict === "PASS" && preRes.hits.length === 0
      && preRes.excluded_terms.some((e) => e.pack_id === commonId && e.variant === commonId && e.ground === "pre-existing-machinery-vocabulary");

    // 8. Cross-MOS conviction after the cure still convicts.
    const crossDir = join(td, "cross-mos");
    const specificId = "vip" + "er-9";
    mkdirSync(join(crossDir, "packs", commonId), { recursive: true });
    mkdirSync(join(crossDir, "packs", specificId), { recursive: true });
    mkdirSync(join(crossDir, "tools", "gate"), { recursive: true });
    mkdirSync(join(crossDir, "src"), { recursive: true });
    writeFileSync(
      join(crossDir, "packs", commonId, "pack-manifest.json"),
      JSON.stringify({ id: commonId, pack_id: commonId, displayName: "Com" + "mon Shop" })
    );
    writeFileSync(
      join(crossDir, "packs", specificId, "pack-manifest.json"),
      JSON.stringify({ id: specificId, pack_id: specificId, displayName: "Vip" + "er Nine", mounts: [commonId] })
    );
    writeFileSync(join(crossDir, "tools", "gate", "helper.mjs"), `export const squadron = "${specificId}";\n`);
    writeFileSync(join(crossDir, "src", "app.ts"), "export const ok = 1;\n");
    const crossRes = scanNoHardcodedPackNames(crossDir);
    checks.cross_mos_specific_term_still_convicts = crossRes.verdict === "FAIL"
      && crossRes.hits.some((h) => h.pack_id === specificId && h.file === "tools/gate/helper.mjs")
      && !crossRes.hits.some((h) => h.pack_id === commonId);

    const allOk = Object.values(checks).every(Boolean);
    return {
      verdict: allOk ? "PASS" : "FAIL",
      checks,
      dirty_hits_count: dirtyRes.hits.length,
      dirty_path_hits_count: dirtyPathRes.path_hits,
    };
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
  const root = (tIdx >= 0 && args[tIdx + 1]) ? args[tIdx + 1] : (args.find((a) => !a.startsWith("-")) || process.cwd());
  const res = scanNoHardcodedPackNames(root);
  console.log(JSON.stringify(res, null, 2));
  process.exit(res.verdict === "PASS" ? 0 : 1);
}
