#!/usr/bin/env node
// Asset detail quality gate.
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { basename, extname, join, relative, resolve } from "node:path";
import { sha256Bytes, sha256File } from "../../../../scripts/derive-manifest-evidence.mjs";

const SKIP_DIRS = new Set([
  "node_modules",
  ".git",
  "__pycache__",
  ".venv",
  "dist-ssr",
  "coverage",
  "downloads",
]);

const FLOORS = {
  vehicle: { minV: 400, minF: 350, minG: 8, minBytes: 18000 },
  heavy_vehicle: { minV: 400, minF: 350, minG: 8, minBytes: 18000 },
  equipment: { minV: 300, minF: 250, minG: 6, minBytes: 12000 },
  structure: { minV: 120, minF: 120, minG: 3, minBytes: 5120 },
  barrier: { minV: 120, minF: 120, minG: 3, minBytes: 5120 },
  vegetation: { minV: 120, minF: 120, minG: 3, minBytes: 5120 },
  tool_case: { minV: 100, minF: 90, minG: 3, minBytes: 4000 },
  hand_tool: { minV: 48, minF: 40, minG: 2, minBytes: 1800 },
  fastener: { minV: 48, minF: 40, minG: 2, minBytes: 1800 },
  major_equipment: { minV: 300, minF: 250, minG: 6, minBytes: 12000 },
};

const VALID_BASIS_VALUES = new Set(["proxy", "held", "documented", "nominal", "unverified"]);

function parseArgs(argv) {
  const opts = {
    root: process.cwd(),
    scanDir: null,
    manifest: null,
    jsonOut: null,
  };
  for (let i = 2; i < argv.length; i += 1) {
    const a = argv[i];
    if ((a === "--root" || a === "--target") && argv[i + 1]) {
      opts.root = resolve(argv[++i]);
    } else if (a === "--scan-dir" && argv[i + 1]) {
      opts.scanDir = resolve(argv[++i]);
    } else if (a === "--manifest" && argv[i + 1]) {
      opts.manifest = resolve(argv[++i]);
    } else if (a === "--json" && argv[i + 1]) {
      opts.jsonOut = resolve(argv[++i]);
    }
  }
  return opts;
}

function walkFiles(dir, extFilter, out = []) {
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir)) {
    if (SKIP_DIRS.has(entry)) continue;
    const full = join(dir, entry);
    let st;
    try {
      st = statSync(full);
    } catch {
      continue;
    }
    if (st.isDirectory()) {
      walkFiles(full, extFilter, out);
    } else if (!extFilter || extFilter.has(extname(entry).toLowerCase())) {
      out.push(full);
    }
  }
  return out;
}

function discoverPacks(rootDir) {
  const packsRoot = join(rootDir, "packs");
  if (!existsSync(packsRoot)) return [];
  const manifests = walkFiles(packsRoot, new Set([".json"])).filter(
    (p) => basename(p) === "pack-manifest.json"
  );
  const packs = [];
  for (const mPath of manifests) {
    try {
      const data = JSON.parse(readFileSync(mPath, "utf8"));
      packs.push({
        id: data.pack_id || data.id || basename(resolve(mPath, "..")),
        dir: resolve(mPath, ".."),
        manifestPath: mPath,
        dimensional_claim: data.dimensional_claim,
      });
    } catch {
      // Skip malformed manifests; handled by manifest validation elsewhere
    }
  }
  return packs;
}

function parseObjFile(filePath) {
  const raw = readFileSync(filePath);
  const text = raw.toString("utf8");
  const lines = text.split(/\r?\n/);

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;
  let vertexCount = 0;
  let faceCount = 0;
  const groups = new Set();
  const headerMeta = {};
  const headerLines = [];

  for (const line of lines) {
    const s = line.trim();
    if (!s) continue;
    if (s.startsWith("#")) {
      if (headerLines.length < 30) headerLines.push(s);
      const kv = s.slice(1).match(/^\s*([a-zA-Z0-9_-]+)\s*:\s*(.+?)\s*$/);
      if (kv) {
        headerMeta[kv[1].toLowerCase()] = kv[2].replace(/^["']|["']$/g, "").trim();
      }
      continue;
    }
    if (s.startsWith("v ")) {
      const parts = s.split(/\s+/);
      if (parts.length >= 4) {
        const x = Number(parts[1]);
        const y = Number(parts[2]);
        const z = Number(parts[3]);
        if (Number.isFinite(x) && Number.isFinite(y) && Number.isFinite(z)) {
          vertexCount += 1;
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
          if (z < minZ) minZ = z;
          if (z > maxZ) maxZ = z;
        }
      }
    } else if (s.startsWith("f ")) {
      faceCount += 1;
    } else if (s.startsWith("g ") || s.startsWith("o ")) {
      const name = s.slice(2).trim();
      if (name) groups.add(name);
    }
  }

  const dx = vertexCount > 0 ? maxX - minX : 0;
  const dy = vertexCount > 0 ? maxY - minY : 0;
  const dz = vertexCount > 0 ? maxZ - minZ : 0;
  const dims = [dx, dy, dz].sort((a, b) => b - a);
  const maxDim = dims[0] > 0 ? dims[0] : 1;
  const ratios = dims.map((d) => Number((d / maxDim).toFixed(2)));
  const groupCount = groups.size > 0 ? groups.size : faceCount > 0 ? 1 : 0;
  const sha256 = sha256Bytes(raw);

  return {
    vertexCount,
    faceCount,
    groupCount,
    rawGroupCount: groups.size,
    groups: Array.from(groups).sort(),
    bytes: raw.length,
    bbox: [Number(dx.toFixed(4)), Number(dy.toFixed(4)), Number(dz.toFixed(4))],
    ratios,
    yMin: vertexCount > 0 ? Number(minY.toFixed(4)) : 0,
    headerMeta,
    headerLines,
    sha256,
    fingerprint: `${vertexCount}v:${faceCount}f:${groupCount}g:${ratios.join("x")}`,
  };
}

function classifyLod(relPath, headerMeta) {
  const lp = relPath.toLowerCase();
  const lodMeta = (headerMeta.lod || "").toLowerCase();
  const m = lp.match(/lod[_-]?([0-3])/) || lodMeta.match(/^([0-3])$/);
  if (m) return Number(m[1]);
  return 0;
}

// Declared identity outranks inference: a class manifest (schema "<class>-assets-manifest")
// names each family's OBJ in families[].files.obj.path, resolved against the manifest's
// own directory; the class key is the schema prefix, hyphens as underscores. The schema
// prefix names the organizational class group, which is a detail class only where the two
// coincide; the asset's own QA spec record (bound in the same family entry as
// files.spec_json.path) declares the asset's detail class as asset_class, and that
// declaration outranks the schema-derived key wherever it names a floor class.
function discoverDeclaredClasses(scanTarget) {
  const declared = new Map();
  const manifests = walkFiles(scanTarget, new Set([".json"])).sort();
  for (const mPath of manifests) {
    let data;
    try {
      data = JSON.parse(readFileSync(mPath, "utf8"));
    } catch {
      continue;
    }
    if (!data || typeof data.schema !== "string") continue;
    const m = data.schema.match(/^([a-z0-9]+(?:-[a-z0-9]+)*)-assets-manifest$/);
    if (!m) continue;
    const classKey = m[1].replace(/-/g, "_");
    const dir = resolve(mPath, "..");
    const families = Array.isArray(data.families) ? data.families : [];
    for (const fam of families) {
      const objPath = fam && fam.files && fam.files.obj && fam.files.obj.path;
      if (typeof objPath === "string" && objPath) {
        const resolved = resolve(dir, objPath);
        if (!declared.has(resolved)) declared.set(resolved, classKey);
      }
    }
    for (const fam of families) {
      const objPath = fam && fam.files && fam.files.obj && fam.files.obj.path;
      const specPath = fam && fam.files && fam.files.spec_json && fam.files.spec_json.path;
      if (typeof objPath !== "string" || !objPath) continue;
      if (typeof specPath !== "string" || !specPath) continue;
      let spec;
      try {
        spec = JSON.parse(readFileSync(resolve(dir, specPath), "utf8"));
      } catch {
        continue;
      }
      const assetClass = spec && typeof spec.asset_class === "string" ? spec.asset_class : null;
      if (assetClass && Object.prototype.hasOwnProperty.call(FLOORS, assetClass)) {
        declared.set(resolve(dir, objPath), assetClass);
      }
    }
  }
  return declared;
}

function classifyAsset(relPath, stats, fullPath, declaredClasses) {
  if (fullPath && declaredClasses && declaredClasses.has(fullPath)) {
    return declaredClasses.get(fullPath);
  }
  const lp = relPath.toLowerCase();
  const fn = basename(lp);
  if (
    fn.includes("hmmwv") ||
    fn.includes("mtvr") ||
    fn.includes("jltv") ||
    fn.includes("trailer") ||
    fn.includes("m1102") ||
    fn.includes("m998") ||
    fn.includes("truck")
  ) {
    return "vehicle";
  }
  if (
    lp.includes("/q4/") ||
    /^par-\d+-v\d+\.obj$/i.test(fn) ||
    fn.includes("wrench") ||
    fn.includes("socket") ||
    fn.includes("ratchet") ||
    fn.includes("driver") ||
    fn.includes("pliers") ||
    fn.includes("hammer") ||
    fn.includes("chisel") ||
    fn.includes("punch") ||
    fn.includes("pry") ||
    fn.includes("clamp") ||
    fn.includes("file") ||
    fn.includes("hacksaw") ||
    fn.includes("drill") ||
    fn.includes("gauge") ||
    fn.includes("caliper") ||
    fn.includes("meter")
  ) {
    return "hand_tool";
  }
  if (
    lp.includes("/tools/") ||
    fn.includes("gmtk") ||
    fn.includes("flk") ||
    fn.includes("kit") ||
    fn.includes("case") ||
    fn.includes("toolbox") ||
    fn.includes("tool_bag")
  ) {
    return "tool_case";
  }
  if (
    fn.includes("rack") ||
    fn.includes("bench") ||
    fn.includes("cabinet") ||
    fn.includes("shelf") ||
    fn.includes("stand") ||
    fn.includes("table") ||
    fn.includes("locker") ||
    lp.includes("/bay/") ||
    lp.includes("structures")
  ) {
    return "structure";
  }
  if (
    lp.includes("/q1/") ||
    lp.includes("/q3") ||
    lp.includes("/yard/") ||
    fn.includes("island") ||
    fn.includes("geoprobe") ||
    fn.includes("m31") ||
    fn.includes("vipir") ||
    fn.includes("generator")
  ) {
    return "equipment";
  }
  if (stats.faceCount <= 250 || stats.bytes < 5120) {
    return "structure";
  }
  return "equipment";
}

function normalizeAssetTypeKey(relPath) {
  const fn = basename(relPath, ".obj").toLowerCase();
  // Strip iteration suffixes and variant numbers only to group true size variants
  const noIter = fn.replace(/_iter-\d+$/i, "").replace(/-v\d+$/i, "");
  return noIter;
}

function loadExternalManifest(manifestPath) {
  if (!manifestPath || !existsSync(manifestPath)) return null;
  try {
    return JSON.parse(readFileSync(manifestPath, "utf8"));
  } catch {
    return null;
  }
}

function indexManifestAssets(manifest) {
  const map = new Map();
  if (!manifest) return map;
  const list = Array.isArray(manifest.assets)
    ? manifest.assets
    : Array.isArray(manifest.items)
      ? manifest.items
      : [];
  for (const item of list) {
    const key = (item.variant_id || item.id || item.file || "").toLowerCase();
    if (key) map.set(key, item);
    if (item.file) map.set(basename(item.file).toLowerCase(), item);
  }
  return map;
}

function main() {
  const opts = parseArgs(process.argv);
  const rootDir = opts.root;
  const scanTarget = opts.scanDir ? opts.scanDir : join(rootDir, "packs");
  const packs = discoverPacks(rootDir);

  if (!opts.scanDir && !existsSync(scanTarget)) {
    console.error(`FAIL: scan target does not exist: ${scanTarget}`);
    process.exit(1);
  }

  const objFiles = walkFiles(scanTarget, new Set([".obj"])).sort();
  if (objFiles.length === 0) {
    console.error(`FAIL: 0 .obj files found under ${scanTarget}`);
    process.exit(1);
  }

  const extManifest = loadExternalManifest(opts.manifest);
  const manifestIndex = indexManifestAssets(extManifest);
  const declaredClasses = discoverDeclaredClasses(scanTarget);

  const violations = [];
  const warnings = [];
  const records = [];
  const fpBuckets = new Map();
  const topoBuckets = new Map();

  for (const fullPath of objFiles) {
    const relPath = opts.scanDir
      ? relative(opts.scanDir, fullPath).replace(/\\/g, "/")
      : relative(rootDir, fullPath).replace(/\\/g, "/");
    const lowerRel = relPath.toLowerCase();
    const fnLower = basename(lowerRel);

    // G5 PAR-12 fastener exclusion check
    if (lowerRel.includes("par-12") || lowerRel.includes("par12")) {
      violations.push({
        rule: "G5-PAR12-BAN",
        path: relPath,
        detail: "PAR-12 fastener .obj mesh is banned under G5/LOD 0-3 policy",
      });
    }

    const stats = parseObjFile(fullPath);
    const lod = classifyLod(relPath, stats.headerMeta);
    const assetClass = classifyAsset(relPath, stats, fullPath, declaredClasses);
    const floor = FLOORS[assetClass] || FLOORS.equipment;
    const typeKey = normalizeAssetTypeKey(relPath);
    const mEntry =
      manifestIndex.get(fnLower) ||
      manifestIndex.get(basename(fnLower, ".obj")) ||
      null;

    // 1. Bare 8v/6f cube check (always fails closed across all LODs)
    const isBareCube = stats.vertexCount === 8 && stats.faceCount <= 12;
    if (isBareCube) {
      violations.push({
        rule: "STUB-CUBE-BAN",
        path: relPath,
        assetClass,
        v: stats.vertexCount,
        f: stats.faceCount,
        g: stats.groupCount,
        bytes: stats.bytes,
        detail: `Bare primitive cube/box (${stats.vertexCount}v/${stats.faceCount}f/${stats.groupCount}g, ${stats.bytes}B)`,
      });
    }

    // 2. Category quantitative floor check (scaled modestly for LOD 2/3 only)
    const lodScale = lod >= 3 ? 0.35 : lod === 2 ? 0.55 : 1.0;
    const minV = Math.max(24, Math.floor(floor.minV * lodScale));
    const minF = Math.max(20, Math.floor(floor.minF * lodScale));
    const minG = lod >= 2 ? Math.max(1, floor.minG - 1) : floor.minG;
    const minBytes = Math.max(1000, Math.floor(floor.minBytes * lodScale));

    const belowFloorReasons = [];
    if (stats.vertexCount < minV) belowFloorReasons.push(`v=${stats.vertexCount}<${minV}`);
    if (stats.faceCount < minF) belowFloorReasons.push(`f=${stats.faceCount}<${minF}`);
    if (stats.groupCount < minG) belowFloorReasons.push(`g=${stats.groupCount}<${minG}`);
    if (stats.bytes < minBytes) belowFloorReasons.push(`bytes=${stats.bytes}<${minBytes}`);

    if (belowFloorReasons.length > 0 && !isBareCube) {
      violations.push({
        rule: "DETAIL-FLOOR",
        path: relPath,
        assetClass,
        lod,
        detail: `Below ${assetClass} LOD${lod} floor: ${belowFloorReasons.join(", ")}`,
      });
    }

    // 3. Explicit basis metadata check
    const rawBasisLine = (
      stats.headerMeta.basis ||
      (mEntry && mEntry.basis) ||
      ""
    ).toLowerCase();
    const rawBasis = rawBasisLine.split(/[|,;\s]+/)[0].trim();
    if (!rawBasis) {
      warnings.push({
        rule: "MISSING-BASIS-META",
        path: relPath,
        detail: "No explicit basis tag (e.g. basis: \"proxy\") found in OBJ header or manifest",
      });
    } else if (!VALID_BASIS_VALUES.has(rawBasis)) {
      violations.push({
        rule: "INVALID-BASIS-META",
        path: relPath,
        detail: `Unrecognized basis metadata value: "${rawBasis}"`,
      });
    }

    // 4. Vehicle-specific contract checks (mtvr >= 6 wheels, trailer cab-mismatch)
    if (fnLower.includes("mtvr")) {
      const wheelGroups = stats.groups.filter((g) => /wheel|tire|axle/i.test(g));
      const declaredWheels = Number(
        stats.headerMeta.wheel_count || (mEntry && mEntry.wheel_count) || 0
      );
      if (wheelGroups.length > 0 && wheelGroups.length < 6 && declaredWheels < 6) {
        violations.push({
          rule: "MTVR-WHEEL-COUNT",
          path: relPath,
          detail: `MTVR has only ${wheelGroups.length} wheel groups (expected >= 6 for 6x6 chassis)`,
        });
      }
    }
    if (fnLower.includes("trailer") || fnLower.includes("m1102")) {
      const cabGroups = stats.groups.filter((g) => /\bcab\b|\bhood\b|\bgrille\b/i.test(g));
      if (cabGroups.length > 0) {
        violations.push({
          rule: "TRAILER-CAB-MISMATCH",
          path: relPath,
          detail: `Trailer asset contains cab-only group(s): ${cabGroups.join(", ")}`,
        });
      }
    }

    // 5. Record fingerprint for RP-258 anti-template check
    const fp = stats.fingerprint;
    if (!fpBuckets.has(fp)) fpBuckets.set(fp, []);
    fpBuckets.get(fp).push({ path: relPath, typeKey, assetClass, v: stats.vertexCount, f: stats.faceCount, g: stats.groupCount });
    const topoSig = `${stats.vertexCount}v:${stats.faceCount}f:${stats.groupCount}g`;
    if (!topoBuckets.has(topoSig)) topoBuckets.set(topoSig, []);
    topoBuckets.get(topoSig).push({ path: relPath, typeKey, assetClass, v: stats.vertexCount, f: stats.faceCount, g: stats.groupCount });

    records.push({
      path: relPath,
      assetClass,
      lod,
      v: stats.vertexCount,
      f: stats.faceCount,
      g: stats.groupCount,
      bytes: stats.bytes,
      bbox: stats.bbox,
      ratios: stats.ratios,
      fingerprint: fp,
      basis: rawBasis || null,
      sha256: stats.sha256.slice(0, 12),
    });
  }

  // RP-258 Anti-template / topology-uniqueness check
  const templateCollapses = [];
  for (const [fp, items] of fpBuckets.entries()) {
    if (items.length < 2) continue;
    const distinctTypes = Array.from(new Set(items.map((x) => x.typeKey)));
    if (distinctTypes.length > 1) {
      templateCollapses.push({
        fingerprint: fp,
        count: items.length,
        distinctTypeCount: distinctTypes.length,
        distinctTypes: distinctTypes.slice(0, 12),
        samplePaths: items.slice(0, 8).map((x) => x.path),
      });
      violations.push({
        rule: "RP-258-TEMPLATE-COLLAPSE",
        fingerprint: fp,
        count: items.length,
        distinctTypeCount: distinctTypes.length,
        detail: `${items.length} assets across ${distinctTypes.length} distinct types share identical normalized topology ${fp}: ${distinctTypes.slice(0, 6).join(", ")}`,
        samples: items.slice(0, 6).map((x) => x.path),
      });
    }
  }

  // RP-258 pure topology signature check (catches same (v,f,g) template across different sizes)
  const topoCollapses = [];
  for (const [sig, items] of topoBuckets.entries()) {
    if (items.length < 2) continue;
    const distinctTypes = Array.from(new Set(items.map((x) => x.typeKey)));
    if (distinctTypes.length > 1) {
      topoCollapses.push({
        topology: sig,
        count: items.length,
        distinctTypeCount: distinctTypes.length,
        distinctTypes: distinctTypes.slice(0, 12),
        samplePaths: items.slice(0, 8).map((x) => x.path),
      });
      violations.push({
        rule: "RP-258-TOPO-COLLAPSE",
        topology: sig,
        count: items.length,
        distinctTypeCount: distinctTypes.length,
        detail: `${items.length} assets across ${distinctTypes.length} distinct types share identical vertex/face/group topology ${sig}: ${distinctTypes.slice(0, 6).join(", ")}`,
        samples: items.slice(0, 6).map((x) => x.path),
      });
    }
  }

  // 6. Byte-for-byte mirror check when dist-hosted/packs exists and we're scanning repo root
  const mirrorMismatches = [];
  if (!opts.scanDir) {
    const distPacks = join(rootDir, "dist-hosted", "packs");
    if (existsSync(distPacks)) {
      for (const rec of records) {
        const sub = rec.path.replace(/^packs\//, "");
        const mirrorPath = join(distPacks, sub);
        if (!existsSync(mirrorPath)) {
          mirrorMismatches.push({ path: rec.path, reason: "missing_in_dist_hosted" });
          violations.push({
            rule: "MIRROR-MISMATCH",
            path: rec.path,
            detail: "Missing byte-for-byte mirror in dist-hosted/packs/",
          });
        } else {
          const mHash = sha256File(mirrorPath).slice(0, 12);
          if (mHash !== rec.sha256) {
            mirrorMismatches.push({ path: rec.path, reason: "sha256_mismatch" });
            violations.push({
              rule: "MIRROR-MISMATCH",
              path: rec.path,
              detail: `Mirror SHA-256 mismatch: packs=${rec.sha256} vs dist-hosted=${mHash}`,
            });
          }
        }
      }
    }
  }

  const ruleCounts = {};
  for (const v of violations) {
    ruleCounts[v.rule] = (ruleCounts[v.rule] || 0) + 1;
  }

  const summary = {
    scanner: "asset-detail-gate.mjs",
    root: rootDir,
    scanTarget,
    packsDiscovered: packs.map((p) => p.id),
    totalObjScanned: objFiles.length,
    uniqueFingerprints: fpBuckets.size,
    templateCollapseClusters: templateCollapses.length,
    topoCollapseClusters: topoCollapses.length,
    violationCount: violations.length,
    warningCount: warnings.length,
    mirrorMismatchCount: mirrorMismatches.length,
    ruleCounts,
    pass: violations.length === 0,
    templateCollapses,
    topoCollapses,
    violations,
    warnings,
  };

  if (opts.jsonOut) {
    writeFileSync(opts.jsonOut, JSON.stringify(summary, null, 2), "utf8");
  }

  console.log(`asset-detail-gate.mjs: ${summary.pass ? "PASS" : "FAIL"}`);
  console.log(`  scanned=${summary.totalObjScanned} unique_fingerprints=${summary.uniqueFingerprints} template_clusters=${summary.templateCollapseClusters} violations=${summary.violationCount} warnings=${summary.warningCount}`);
  if (Object.keys(ruleCounts).length > 0) {
    console.log("  rule_counts:", JSON.stringify(ruleCounts));
  }
  if (topoCollapses.length > 0) {
    console.log("  top_topo_collapses:");
    for (const tc of topoCollapses.sort((a, b) => b.count - a.count).slice(0, 6)) {
      console.log(`    ${tc.topology}: ${tc.count} files, ${tc.distinctTypeCount} distinct types (${tc.distinctTypes.slice(0, 4).join(", ")})`);
    }
  }
  if (templateCollapses.length > 0) {
    console.log("  top_template_collapses:");
    for (const tc of templateCollapses.sort((a, b) => b.count - a.count).slice(0, 5)) {
      console.log(`    ${tc.fingerprint}: ${tc.count} files, ${tc.distinctTypeCount} distinct types (${tc.distinctTypes.slice(0, 4).join(", ")})`);
    }
  }

  process.exit(summary.pass ? 0 : 1);
}

main();
