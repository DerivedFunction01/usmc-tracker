/* Build-time Ports & Adapters static app build. */
import { build } from "esbuild";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { strFromU8, unzipSync } from "fflate";

const HERE = dirname(fileURLToPath(import.meta.url));
const targetArg = process.argv.find((a) => a.startsWith("--target="));
const rawTarget = targetArg ? targetArg.slice("--target=".length) : "offline-file";
if (rawTarget !== "offline-file" && rawTarget !== "hosted-web") {
  console.error(`Invalid --target=${rawTarget}. Expected offline-file or hosted-web.`);
  process.exit(1);
}
const TARGET = rawTarget;
const API_BASE_URL = TARGET === "hosted-web" ? (process.env.API_BASE_URL || "/api") : "";
const OUT_DIR = join(HERE, TARGET === "hosted-web" ? "dist-hosted" : "dist");
const OUT = join(OUT_DIR, "tracker-app.html");

function toStringArray(val) {
  if (!Array.isArray(val)) return [];
  return val.map((x) => String(x || "").trim().toLowerCase().replace(/_/g, "-")).filter(Boolean);
}

function discoverStarterPacks() {
  const packsRoot = join(HERE, "packs");
  if (!existsSync(packsRoot)) return [];
  const entries = [];
  for (const name of readdirSync(packsRoot).sort()) {
    const dir = join(packsRoot, name);
    if (!statSync(dir).isDirectory()) continue;
    const pmPath = join(dir, "pack-manifest.json");
    if (!existsSync(pmPath)) continue;
    const pm = JSON.parse(readFileSync(pmPath, "utf8"));
    const packId = String(pm.pack_id || name).trim().toLowerCase().replace(/_/g, "-");
    const recordsFile = `records-pack-${packId}.zip`;
    const assetFile = `asset-pack-${packId}.zip`;
    const hasRecordsPack = existsSync(join(dir, recordsFile));
    const hasAssetPack = existsSync(join(dir, assetFile));
    entries.push({
      pack_id: packId,
      mos_id: String(pm.mos_id || name.toUpperCase()),
      display_name: String(pm.display_name || name),
      pack_namespace: String(pm.pack_namespace || `packs/${name}/`),
      sync_mode: String(pm.sync_mode || "offline-only"),
      counts: pm.counts || {},
      extends: toStringArray(pm.extends),
      mounts: toStringArray(pm.mounts),
      shared_layers: toStringArray(pm.shared_layers),
      has_records_pack: hasRecordsPack,
      has_asset_pack: hasAssetPack,
      records_pack_file: hasRecordsPack ? recordsFile : null,
      asset_pack_file: hasAssetPack ? assetFile : null,
      has_inventory_seed: existsSync(join(dir, "inventory_seed.json")),
      has_spatial_models: existsSync(join(dir, "data", "spatial-models-v2.1.json")),
      has_grouped_families: existsSync(join(dir, "data", "grouped-families-v2.1.json")),
      has_media_mappings: existsSync(join(dir, "data", "media-mappings.json")),
      has_spatial_overlay: existsSync(join(dir, "data", "spatial-overlay.json")),
      has_mmp_tasks: existsSync(join(dir, "mmp_tasks.json")),
      starter_records_embedded: hasRecordsPack,
    });
  }
  return entries;
}

const PACK_REGISTRY = discoverStarterPacks();

function inlineCssFile(filePath, seen = new Set()) {
  if (seen.has(filePath)) return "";
  seen.add(filePath);
  const raw = readFileSync(filePath, "utf8");
  const dir = dirname(filePath);
  return raw.replace(
    /@import\s+["']([^"']+)["'](?:\s+layer\(([^)]+)\))?\s*;/g,
    (full, rel, layerName) => {
      if (/^(?:https?:|data:|\/)/.test(rel)) return full;
      const target = join(dir, rel);
      if (!existsSync(target)) {
        throw new Error(`Missing CSS @import target: ${target} (from ${filePath})`);
      }
      const inlined = inlineCssFile(target, seen);
      return layerName ? `@layer ${layerName.trim()} {\n${inlined}\n}` : inlined;
    },
  );
}

const virtualEmbeddedMeshesPlugin = {
  name: "virtual-embedded-meshes",
  setup(buildApi) {
    buildApi.onResolve({ filter: /^virtual:embedded-meshes-/ }, (args) => ({
      path: args.path,
      namespace: "embedded-meshes",
    }));
    buildApi.onLoad({ filter: /.*/, namespace: "embedded-meshes" }, (args) => {
      const packsRoot = join(HERE, "packs");
      const packDirs = existsSync(packsRoot)
        ? readdirSync(packsRoot).filter((d) => statSync(join(packsRoot, d)).isDirectory()).sort()
        : [];
      const isSecondary = args.path.endsWith("-mt");
      const candidates = [];
      if (isSecondary) {
        for (const d of packDirs) {
          candidates.push(join(packsRoot, d, "assets", "embedded", "embedded-meshes-mt.json"));
        }
      } else {
        for (const d of packDirs) {
          candidates.push(join(packsRoot, d, "assets", "packs", "embedded-meshes-v2.1.json"));
          candidates.push(join(packsRoot, d, "embedded-meshes.json"));
        }
      }
      const rel = candidates.find((c) => existsSync(c));
      let rawJson = rel ? readFileSync(rel, "utf8") : JSON.stringify({ models: {} });
      if (rel) {
        const parsed = JSON.parse(rawJson);
        if (parsed && parsed.shard_files && typeof parsed.shard_files === "object") {
          const baseDir = dirname(rel);
          const merged = { ...(parsed.models || {}) };
          for (const [mid, sPath] of Object.entries(parsed.shard_files)) {
            const full = join(baseDir, String(sPath));
            if (existsSync(full)) merged[mid] = JSON.parse(readFileSync(full, "utf8"));
          }
          parsed.models = merged;
          delete parsed.shard_files;
          delete parsed.sharded;
          rawJson = JSON.stringify(parsed);
        }
      }
      const b64 = Buffer.from(rawJson, "utf8").toString("base64");
      return {
        contents: `const _b=atob(${JSON.stringify(b64)});const _u=new Uint8Array(_b.length);for(let i=0;i<_b.length;i++)_u[i]=_b.charCodeAt(i);export default JSON.parse(new TextDecoder().decode(_u));`,
        loader: "js",
      };
    });
  },
};

/** Strictly pack-keyed data map: `{ [pack_id]: parsedJson }`.
 * Never returns only the first pack found alphabetically. */
const virtualPackDataPlugin = {
  name: "virtual-pack-data",
  setup(buildApi) {
    buildApi.onResolve({ filter: /^virtual:pack-data\// }, (args) => ({
      path: args.path,
      namespace: "pack-data",
    }));
    buildApi.onLoad({ filter: /.*/, namespace: "pack-data" }, (args) => {
      const name = args.path.slice("virtual:pack-data/".length);
      const fileName = name.endsWith(".json") ? name : `${name}.json`;
      const packsRoot = join(HERE, "packs");
      const packDirs = existsSync(packsRoot)
        ? readdirSync(packsRoot).filter((d) => statSync(join(packsRoot, d)).isDirectory()).sort()
        : [];
      const byPack = {};
      for (const d of packDirs) {
        const candidate = join(packsRoot, d, "data", fileName);
        if (existsSync(candidate)) {
          try {
            const key = d.trim().toLowerCase().replace(/_/g, "-");
            byPack[key] = JSON.parse(readFileSync(candidate, "utf8"));
          } catch (err) {
            throw new Error(`Invalid JSON in ${candidate}: ${err instanceof Error ? err.message : String(err)}`, { cause: err });
          }
        }
      }
      const b64 = Buffer.from(JSON.stringify(byPack), "utf8").toString("base64");
      return {
        contents: `const _b=atob(${JSON.stringify(b64)});const _u=new Uint8Array(_b.length);for(let i=0;i<_b.length;i++)_u[i]=_b.charCodeAt(i);export default JSON.parse(new TextDecoder().decode(_u));`,
        loader: "js",
      };
    });
  },
};

/** Pack-keyed embedded starter records zips (`{ [pack_id]: base64Zip }`) so fresh loads
 * mount real browsable records with zero manual file-picker gate. */
const virtualStarterRecordsPlugin = {
  name: "virtual-starter-records",
  setup(buildApi) {
    buildApi.onResolve({ filter: /^virtual:starter-records$/ }, (args) => ({
      path: args.path,
      namespace: "starter-records",
    }));
    buildApi.onLoad({ filter: /.*/, namespace: "starter-records" }, () => {
      const byPack = {};
      for (const entry of PACK_REGISTRY) {
        if (!entry.records_pack_file) continue;
        const zipPath = join(HERE, "packs", entry.pack_id, entry.records_pack_file);
        if (existsSync(zipPath)) {
          byPack[entry.pack_id] = readFileSync(zipPath).toString("base64");
        }
      }
      const b64 = Buffer.from(JSON.stringify(byPack), "utf8").toString("base64");
      return {
        contents: `const _b=atob(${JSON.stringify(b64)});const _u=new Uint8Array(_b.length);for(let i=0;i<_b.length;i++)_u[i]=_b.charCodeAt(i);export default JSON.parse(new TextDecoder().decode(_u));`,
        loader: "js",
      };
    });
  },
};

/** Pack-keyed starter MMP / drill board tasks (`{ [pack_id]: task[] }`). */
const virtualPackMmpTasksPlugin = {
  name: "virtual-pack-mmp-tasks",
  setup(buildApi) {
    buildApi.onResolve({ filter: /^virtual:pack-mmp-tasks$/ }, (args) => ({
      path: args.path,
      namespace: "pack-mmp-tasks",
    }));
    buildApi.onLoad({ filter: /.*/, namespace: "pack-mmp-tasks" }, () => {
      const byPack = {};
      for (const entry of PACK_REGISTRY) {
        const p = join(HERE, "packs", entry.pack_id, "mmp_tasks.json");
        if (existsSync(p)) {
          try {
            const parsed = JSON.parse(readFileSync(p, "utf8"));
            if (Array.isArray(parsed)) byPack[entry.pack_id] = parsed;
            else if (parsed && Array.isArray(parsed.tasks)) byPack[entry.pack_id] = parsed.tasks;
          } catch {
            byPack[entry.pack_id] = [];
          }
        }
      }
      const b64 = Buffer.from(JSON.stringify(byPack), "utf8").toString("base64");
      return {
        contents: `const _b=atob(${JSON.stringify(b64)});const _u=new Uint8Array(_b.length);for(let i=0;i<_b.length;i++)_u[i]=_b.charCodeAt(i);export default JSON.parse(new TextDecoder().decode(_u));`,
        loader: "js",
      };
    });
  },
};

/** Pack-keyed carried publications (`{ [pack_id]: { manuals, texts } }`):
 * each pack's source_manuals catalogue as its manifest declares it,
 * with the carried document texts keyed by their catalogue file
 * paths. The documents corpus the ports segment and search at
 * runtime; a pack whose manifest carries no catalogue contributes
 * no entry. */
function collectPackDocuments() {
  const packsRoot = join(HERE, "packs");
  const packDirs = existsSync(packsRoot)
    ? readdirSync(packsRoot).filter((d) => statSync(join(packsRoot, d)).isDirectory()).sort()
    : [];
  const byPack = {};
  for (const d of packDirs) {
    const pmPath = join(packsRoot, d, "pack-manifest.json");
    if (!existsSync(pmPath)) continue;
    let pm;
    try {
      pm = JSON.parse(readFileSync(pmPath, "utf8"));
    } catch {
      continue;
    }
    const manuals = Array.isArray(pm.source_manuals) ? pm.source_manuals : [];
    if (manuals.length === 0) continue;
    const texts = {};
    for (const entry of manuals) {
      const rel = entry && entry.file && typeof entry.file.path === "string" ? entry.file.path : null;
      if (!rel) continue;
      const full = join(packsRoot, d, rel);
      if (existsSync(full)) texts[rel] = readFileSync(full, "utf8");
    }
    const key = d.trim().toLowerCase().replace(/_/g, "-");
    byPack[key] = { manuals, texts };
  }
  return byPack;
}

/** The documents payload the bundle carries, by target. The
 * offline single-file target embeds the corpus whole, by its own
 * design. The hosted target carries the catalogue only and marks
 * each pack lazy: the texts stand as files in the pack's own
 * served tree (the hosted build copies every pack beside the
 * document), and the documents port fetches them on first use, so
 * no load of the document pays the corpus's decode and parse. */
function packDocumentsModuleSource() {
  const byPack = collectPackDocuments();
  if (TARGET === "hosted-web") {
    const lazyByPack = {};
    for (const [key, payload] of Object.entries(byPack)) {
      lazyByPack[key] = { manuals: payload.manuals, texts: {}, lazy: true };
    }
    const b64 = Buffer.from(JSON.stringify(lazyByPack), "utf8").toString("base64");
    return `const _b=atob(${JSON.stringify(b64)});const _u=new Uint8Array(_b.length);for(let i=0;i<_b.length;i++)_u[i]=_b.charCodeAt(i);export default JSON.parse(new TextDecoder().decode(_u));`;
  }
  const b64 = Buffer.from(JSON.stringify(byPack), "utf8").toString("base64");
  return `const _b=atob(${JSON.stringify(b64)});const _u=new Uint8Array(_b.length);for(let i=0;i<_b.length;i++)_u[i]=_b.charCodeAt(i);export default JSON.parse(new TextDecoder().decode(_u));`;
}

const virtualPackDocumentsPlugin = {
  name: "virtual-pack-documents",
  setup(buildApi) {
    buildApi.onResolve({ filter: /^virtual:pack-documents$/ }, (args) => ({
      path: args.path,
      namespace: "pack-documents",
    }));
    buildApi.onLoad({ filter: /.*/, namespace: "pack-documents" }, () => ({
      contents: packDocumentsModuleSource(),
      loader: "js",
    }));
  },
};

/** Pack-keyed starter vehicle state (`{ [pack_id]: parsedJson }`): each
 * pack's served vehicle-state derivation (vehicle_state.json), the same
 * payload the API serves at /api/vehicle-state. */
const virtualPackVehicleStatePlugin = {
  name: "virtual-pack-vehicle-state",
  setup(buildApi) {
    buildApi.onResolve({ filter: /^virtual:pack-vehicle-state$/ }, (args) => ({
      path: args.path,
      namespace: "pack-vehicle-state",
    }));
    buildApi.onLoad({ filter: /.*/, namespace: "pack-vehicle-state" }, () => {
      const byPack = {};
      for (const entry of PACK_REGISTRY) {
        const p = join(HERE, "packs", entry.pack_id, "vehicle_state.json");
        if (existsSync(p)) {
          try {
            byPack[entry.pack_id] = JSON.parse(readFileSync(p, "utf8"));
          } catch {
            byPack[entry.pack_id] = null;
          }
        }
      }
      const b64 = Buffer.from(JSON.stringify(byPack), "utf8").toString("base64");
      return {
        contents: `const _b=atob(${JSON.stringify(b64)});const _u=new Uint8Array(_b.length);for(let i=0;i<_b.length;i++)_u[i]=_b.charCodeAt(i);export default JSON.parse(new TextDecoder().decode(_u));`,
        loader: "js",
      };
    });
  },
};

/** Pack-keyed Q5 archetype geometry (`{ [pack_id]: { [family_id]: objText } }`):
 * each pack's grouped-family archetype OBJ files under
 * assets/tools/q5-grouped, keyed by the family id the file name
 * carries, so the grouped-families port renders each family's
 * silhouette from its own geometry. */
const virtualPackQ5ArchetypesPlugin = {
  name: "virtual-pack-q5-archetypes",
  setup(buildApi) {
    buildApi.onResolve({ filter: /^virtual:pack-q5-archetypes$/ }, (args) => ({
      path: args.path,
      namespace: "pack-q5-archetypes",
    }));
    buildApi.onLoad({ filter: /.*/, namespace: "pack-q5-archetypes" }, () => {
      const byPack = {};
      const collect = (dir, out) => {
        if (!existsSync(dir)) return;
        for (const name of readdirSync(dir).sort()) {
          const full = join(dir, name);
          if (statSync(full).isDirectory()) {
            collect(full, out);
            continue;
          }
          const m = /^q5-fam-(\d+)\.obj$/i.exec(name);
          if (m) out[`Q5-FAM-${m[1]}`] = readFileSync(full, "utf8");
        }
      };
      for (const entry of PACK_REGISTRY) {
        const out = {};
        collect(join(HERE, "packs", entry.pack_id, "assets", "tools", "q5-grouped"), out);
        if (Object.keys(out).length > 0) byPack[entry.pack_id] = out;
      }
      const b64 = Buffer.from(JSON.stringify(byPack), "utf8").toString("base64");
      return {
        contents: `const _b=atob(${JSON.stringify(b64)});const _u=new Uint8Array(_b.length);for(let i=0;i<_b.length;i++)_u[i]=_b.charCodeAt(i);export default JSON.parse(new TextDecoder().decode(_u));`,
        loader: "js",
      };
    });
  },
};

const inlineCssImportsPlugin = {
  name: "inline-css-imports",
  setup(buildApi) {
    buildApi.onLoad({ filter: /\.css$/ }, (args) => ({
      contents: inlineCssFile(args.path),
      loader: "text",
    }));
  },
};

const result = await build({
  entryPoints: [join(HERE, "src", "main.tsx")],
  bundle: true,
  format: "iife",
  platform: "browser",
  target: ["es2022"],
  minify: true,
  treeShaking: true,
  external: ["node:fs", "node:crypto", "fs", "crypto", "path"],
  define: {
    "process.env.NODE_ENV": '"production"',
    __BUILD_TARGET__: JSON.stringify(TARGET),
    __API_BASE_URL__: JSON.stringify(API_BASE_URL),
  },
  banner: {
    js: `var __PACK_REGISTRY__=(()=>{const _b=atob(${JSON.stringify(Buffer.from(JSON.stringify(PACK_REGISTRY), "utf8").toString("base64"))});const _u=new Uint8Array(_b.length);for(let i=0;i<_b.length;i++)_u[i]=_b.charCodeAt(i);return JSON.parse(new TextDecoder().decode(_u));})();`,
  },
  plugins: [
    inlineCssImportsPlugin,
    virtualEmbeddedMeshesPlugin,
    virtualPackDataPlugin,
    virtualStarterRecordsPlugin,
    virtualPackMmpTasksPlugin,
    virtualPackDocumentsPlugin,
    virtualPackVehicleStatePlugin,
    virtualPackQ5ArchetypesPlugin,
  ],
  loader: { ".css": "text" },
  write: false,
  logLevel: "info",
});

let js = new TextDecoder().decode(result.outputFiles[0].contents);
js = js.replaceAll("</script", "<\\/script");

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" href="favicon.ico">
<title>Inventory Tracker</title>
</head>
<body>
<div id="root"></div>
<script>
${js}
</script>
</body>
</html>
`;
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, html);

/* The icon stands as its own asset at the icon path, so the host's
 * fallback never answers an icon request with the document. */
const FAVICON_SRC = join(HERE, "assets", "favicon.ico");
if (existsSync(FAVICON_SRC)) {
  cpSync(FAVICON_SRC, join(OUT_DIR, "favicon.ico"), { force: true });
}

/** The served payload index for the hosted face, derived per pack
 * from its asset pack: every payload the pack's asset manifest
 * carries (and every member standing in the archive beside the
 * carried set) is indexed by storage key with the path it is served
 * at and the hash its manifest declares, so the client fetches
 * payloads per file on use and verifies the hash on use, and no
 * face ever ingests the whole archive at mount. A payload's served
 * path is the tree file its content hash names (payloads stand
 * extracted in the pack trees); a payload no tree file carries is
 * extracted from the archive into the hosted tree at its member
 * path. The asset pack itself is fetched state: it stands in the
 * tree as a build input, not as a tracked file the build may
 * assume; where it does not stand, no index is derived for the
 * pack and its payloads stand by the import act alone. */
function deriveServedPayloadIndexes(outDir) {
  const byHash = new Map();
  const hashWalk = (dir) => {
    for (const name of readdirSync(dir).sort()) {
      const p = join(dir, name);
      if (statSync(p).isDirectory()) {
        hashWalk(p);
        continue;
      }
      if (name.endsWith(".zip")) continue;
      const hash = createHash("sha256").update(readFileSync(p)).digest("hex");
      if (!byHash.has(hash)) {
        byHash.set(hash, relative(outDir, p).split(sep).join("/"));
      }
    }
  };
  for (const entry of PACK_REGISTRY) {
    const dir = join(outDir, "packs", entry.pack_id);
    if (existsSync(dir)) hashWalk(dir);
  }
  for (const entry of PACK_REGISTRY) {
    if (!entry.has_asset_pack || !entry.asset_pack_file) continue;
    const zipPath = join(HERE, "packs", entry.pack_id, entry.asset_pack_file);
    if (!existsSync(zipPath)) continue;
    const files = unzipSync(new Uint8Array(readFileSync(zipPath)));
    const manifestRaw = files["pack-manifest.json"] ?? files["assets-manifest.json"];
    if (!manifestRaw) continue;
    const manifest = JSON.parse(strFromU8(manifestRaw));
    const entries = {};
    const extractMember = (memberName) => {
      const served = `packs/${entry.pack_id}/${memberName}`;
      const target = join(outDir, served);
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, files[memberName]);
      return served;
    };
    const carried = Array.isArray(manifest.carried) ? manifest.carried : [];
    const carriedKeys = new Set();
    for (const e of carried) {
      const key = String(e?.storage_key || "");
      if (!key) continue;
      carriedKeys.add(key);
      const memberName = `assets/${key}`;
      let path = byHash.get(String(e.sha256));
      if (!path) {
        if (!files[memberName]) continue;
        path = extractMember(memberName);
      }
      entries[key] = {
        path,
        sha256: String(e.sha256),
        byte_size: Number(e.byte_size ?? files[memberName]?.length ?? 0),
        kind: String(e.kind ?? ""),
      };
    }
    for (const [name, bytes] of Object.entries(files)) {
      if (!name.startsWith("assets/")) continue;
      const key = name.slice("assets/".length);
      if (carriedKeys.has(key) || entries[key]) continue;
      const hash = createHash("sha256").update(bytes).digest("hex");
      const path = byHash.get(hash) ?? extractMember(name);
      entries[key] = {
        path,
        sha256: hash,
        byte_size: bytes.length,
        kind: key.includes(".") ? key.slice(key.lastIndexOf(".") + 1) : "",
      };
    }
    writeFileSync(
      join(outDir, "packs", entry.pack_id, "asset-payloads.json"),
      JSON.stringify({ pack_id: entry.pack_id, entries }) + "\n"
    );
    console.log(`served payload index [${entry.pack_id}]: ${Object.keys(entries).length} payloads`);
  }
}

if (TARGET === "hosted-web") {
  writeFileSync(join(OUT_DIR, "index.html"), html);
  for (const entry of PACK_REGISTRY) {
    const srcPack = join(HERE, "packs", entry.pack_id);
    if (existsSync(srcPack)) {
      cpSync(srcPack, join(OUT_DIR, "packs", entry.pack_id), { recursive: true, force: true });
    }
  }
  writeFileSync(join(OUT_DIR, "packs", "registry.json"), JSON.stringify({ packs: PACK_REGISTRY }, null, 2) + "\n");
  deriveServedPayloadIndexes(OUT_DIR);
}
console.log(`artifact [${TARGET}]: ${OUT} (${html.length} bytes, ${PACK_REGISTRY.length} starter packs registered)`);
