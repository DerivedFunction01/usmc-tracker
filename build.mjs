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
if (rawTarget !== "offline-file" && rawTarget !== "hosted-web" && rawTarget !== "standalone-folder") {
  console.error(`Invalid --target=${rawTarget}. Expected offline-file, hosted-web, or standalone-folder.`);
  process.exit(1);
}
const TARGET = rawTarget;
const IS_FOLDER = TARGET === "standalone-folder";
const API_BASE_URL = TARGET === "hosted-web" ? (process.env.API_BASE_URL || "/api") : "";
const OUT_DIR = join(HERE, TARGET === "hosted-web" ? "dist-hosted" : IS_FOLDER ? "dist-folder" : "dist");
const OUT = join(OUT_DIR, "tracker-app.html");

/** The folder form's data registry: while the folder build runs,
 * each virtual data module records its payload here under its key,
 * and the build writes the payloads as data chunk files beside the
 * folder's index.html (classic scripts assigning into
 * globalThis.__TRACKER_FOLDER_DATA__), which the folder's modules
 * read instead of an embedded copy. The standalone face's data
 * stands in the layout, not in the document. */
const FOLDER_DATA = new Map();

/** The hosted face's per-destination data registry (RP-308):
 * while the hosted build runs, each virtual data module records
 * its payload here under its key instead of embedding it, and the
 * build writes the payloads as served data files beside the
 * document (dist-hosted/data/<key>.json). The module the bundle
 * carries is a marker naming its key; the destination's port
 * fetches its file on first use through src/core/lazyPackData.ts,
 * so no load of the document decodes a data family before the
 * face that uses it stands. The starter records are the one
 * family not carried this way: their module is a marker too, but
 * the store fetches each pack's records zip itself from
 * dist-hosted/packs/<pack-id>/, the zip's bytes carried once,
 * never base64 inside a JSON payload again. */
const HOSTED_DATA = new Map();

/** Emit one virtual data module in the target's form. The hosted
 * and single-file targets embed (embeddedContents, the standing
 * base64 module); a data class the single-file form sheds emits its
 * empty standing form instead (shedContents), so the file a user
 * carries is the app and its starter records, not the library; the
 * folder form records the payload for its data chunk and emits a
 * read of the folder data registry with the same empty form as its
 * fallback. */
function emitDataModule(key, value, embeddedContents, fallbackSource, shedSingleFile) {
  if (TARGET === "hosted-web") {
    HOSTED_DATA.set(key, value);
    return {
      contents: `export default {__lazyPackDataKey:${JSON.stringify(key)}};`,
      loader: "js",
    };
  }
  if (IS_FOLDER) {
    FOLDER_DATA.set(key, value);
    return {
      contents: `export default (globalThis.__TRACKER_FOLDER_DATA__?.[${JSON.stringify(key)}] ?? ${fallbackSource});`,
      loader: "js",
    };
  }
  if (TARGET === "offline-file" && shedSingleFile) {
    return { contents: `export default ${fallbackSource};`, loader: "js" };
  }
  return { contents: embeddedContents, loader: "js" };
}

/** The standing embedded form of a JSON payload: a base64 module
 * that decodes to the parsed value. */
function embeddedJsonModule(jsonText) {
  const b64 = Buffer.from(jsonText, "utf8").toString("base64");
  return `const _b=atob(${JSON.stringify(b64)});const _u=new Uint8Array(_b.length);for(let i=0;i<_b.length;i++)_u[i]=_b.charCodeAt(i);export default JSON.parse(new TextDecoder().decode(_u));`;
}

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
      const key = isSecondary ? "embedded-meshes-mt" : "embedded-meshes-primary";
      return emitDataModule(key, JSON.parse(rawJson), embeddedJsonModule(rawJson), `{"models":{}}`, true);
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
      return emitDataModule(`pack-data/${name}`, byPack, embeddedJsonModule(JSON.stringify(byPack)), `{}`, true);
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
      if (TARGET === "hosted-web") {
        // The hosted module is a marker only: the store fetches
        // each pack's records zip from the served packs tree the
        // hosted tail emits, so the records stand single-encoded
        // (the zip's own bytes, fetched as bytes) and no load
        // decodes them before a records face mounts its pack.
        return {
          contents: `export default {__lazyPackDataKey:"starter-records"};`,
          loader: "js",
        };
      }
      const byPack = {};
      for (const entry of PACK_REGISTRY) {
        if (!entry.records_pack_file) continue;
        const zipPath = join(HERE, "packs", entry.pack_id, entry.records_pack_file);
        if (existsSync(zipPath)) {
          byPack[entry.pack_id] = readFileSync(zipPath).toString("base64");
        }
      }
      // The single-file form carries the starter records once, not
      // double-encoded: the base64 zips stand as the module's own
      // object, where the hosted form keeps the standing
      // base64-of-JSON module.
      const embedded = TARGET === "offline-file"
        ? `export default ${JSON.stringify(byPack)};`
        : embeddedJsonModule(JSON.stringify(byPack));
      return emitDataModule("starter-records", byPack, embedded, `{}`, false);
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
      return emitDataModule("pack-mmp-tasks", byPack, embeddedJsonModule(JSON.stringify(byPack)), `{}`, false);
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

const virtualPackDocumentsPlugin = {
  name: "virtual-pack-documents",
  setup(buildApi) {
    buildApi.onResolve({ filter: /^virtual:pack-documents$/ }, (args) => ({
      path: args.path,
      namespace: "pack-documents",
    }));
    buildApi.onLoad({ filter: /.*/, namespace: "pack-documents" }, () => {
      if (TARGET === "hosted-web") {
        // The catalogue rides the per-destination split like every
        // other data family (RP-308): it stands in the served data
        // file the marker names, and the documents port resolves it
        // on first use, then fetches the pack's texts as before.
        const byPack = collectPackDocuments();
        const lazyByPack = {};
        for (const [key, payload] of Object.entries(byPack)) {
          lazyByPack[key] = { manuals: payload.manuals, texts: {}, lazy: true };
        }
        HOSTED_DATA.set("pack-documents", lazyByPack);
        return {
          contents: `export default {__lazyPackDataKey:"pack-documents"};`,
          loader: "js",
        };
      }
      const byPack = collectPackDocuments();
      return emitDataModule("pack-documents", byPack, embeddedJsonModule(JSON.stringify(byPack)), `{}`, true);
    });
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
      return emitDataModule("pack-vehicle-state", byPack, embeddedJsonModule(JSON.stringify(byPack)), `{}`, false);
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
      return emitDataModule("pack-q5-archetypes", byPack, embeddedJsonModule(JSON.stringify(byPack)), `{}`, false);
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

const BUILD_PLUGINS = [
  inlineCssImportsPlugin,
  virtualEmbeddedMeshesPlugin,
  virtualPackDataPlugin,
  virtualStarterRecordsPlugin,
  virtualPackMmpTasksPlugin,
  virtualPackDocumentsPlugin,
  virtualPackVehicleStatePlugin,
  virtualPackQ5ArchetypesPlugin,
];

/* The icon stands as its own asset at the icon path, so the host's
 * fallback never answers an icon request with the document. */
const FAVICON_SRC = join(HERE, "assets", "favicon.ico");
if (existsSync(FAVICON_SRC)) {
  mkdirSync(OUT_DIR, { recursive: true });
  cpSync(FAVICON_SRC, join(OUT_DIR, "favicon.ico"), { force: true });
}

/** The deployment's payload-carriage scope (payload carriage
 * design, adoption refinement 1): the pack ids whose payloads
 * the hosted carriage publishes, named by the deployment's own
 * configuration (the same CARRIAGE_PACK_IDS the API reads in
 * server/src/packEnv.ts' form), never by a pack name in code.
 * Unset names no packs. */
function readCarriagePackIds() {
  return (process.env.CARRIAGE_PACK_IDS || "")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
}

/** The hash-addressed static bridge (payload carriage design
 * act M2): for each pack in the carriage scope, the build emits
 * the pack's payloads at their content-addressed object paths
 * (packs/<pack-id>/<2-hex>/<sha256>.<ext>, design D-1) from the
 * pack's asset pack, so the carriage index's object URLs
 * resolve against the deployment's static tree in exactly the
 * form the object store serves from act M3. The population is
 * the asset manifest's carried set plus every archive member
 * standing beside it, the same population the API's carriage
 * index derives. Every emitted object is hash-verified against
 * its declaration at emission; a payload whose bytes do not
 * match its declared hash, or one the archive names but does
 * not carry, fails the build closed. The pack trees themselves
 * are not copied into the deployment: their served role ended
 * with the path-addressed index (act M1), and the bridge is
 * their only payload presence. The asset pack is fetched
 * state standing in the tree as a build input, not a tracked
 * file the build may assume; where it does not stand, no
 * bridge is emitted for the pack and its payloads stand by
 * the import act alone. */
function emitCarriageBridge(outDir) {
  const scope = new Set(readCarriagePackIds());
  if (scope.size === 0) {
    console.log("carriage bridge: CARRIAGE_PACK_IDS names no packs; no payload objects emitted");
    return;
  }
  for (const entry of PACK_REGISTRY) {
    if (!scope.has(entry.pack_id)) continue;
    if (!entry.has_asset_pack || !entry.asset_pack_file) continue;
    const zipPath = join(HERE, "packs", entry.pack_id, entry.asset_pack_file);
    if (!existsSync(zipPath)) continue;
    const files = unzipSync(new Uint8Array(readFileSync(zipPath)));
    const manifestRaw = files["pack-manifest.json"] ?? files["assets-manifest.json"];
    if (!manifestRaw) continue;
    const manifest = JSON.parse(strFromU8(manifestRaw));
    const written = new Set();
    let objects = 0;
    const emit = (storageKey, bytes, declaredSha) => {
      const sha256 = createHash("sha256").update(bytes).digest("hex");
      if (declaredSha && sha256 !== declaredSha) {
        throw new Error(
          `carriage bridge [${entry.pack_id}]: payload ${storageKey} hashes to ${sha256}, not its declared ${declaredSha}`
        );
      }
      const dot = storageKey.lastIndexOf(".");
      const rawExt = dot >= 0 ? storageKey.slice(dot + 1).toLowerCase() : "";
      const ext = /^[a-z0-9]{1,8}$/.test(rawExt) ? `.${rawExt}` : "";
      const rel = `packs/${entry.pack_id}/${sha256.slice(0, 2)}/${sha256}${ext}`;
      if (written.has(rel)) return;
      written.add(rel);
      const target = join(outDir, rel);
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, bytes);
      objects += 1;
    };
    const carriedKeys = new Set();
    for (const e of Array.isArray(manifest.carried) ? manifest.carried : []) {
      const key = String(e?.storage_key || "");
      if (!key) continue;
      carriedKeys.add(key);
      const member = files[`assets/${key}`];
      if (!member) {
        throw new Error(
          `carriage bridge [${entry.pack_id}]: the asset pack names ${key} but does not carry it`
        );
      }
      emit(key, member, String(e.sha256 || ""));
    }
    for (const [name, bytes] of Object.entries(files)) {
      if (!name.startsWith("assets/")) continue;
      const key = name.slice("assets/".length);
      if (!key || carriedKeys.has(key)) continue;
      emit(key, bytes, null);
    }
    console.log(`carriage bridge [${entry.pack_id}]: ${objects} payload objects at content-addressed paths`);
  }
}


/** The served payload index for the folder form, derived per pack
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

/** The folder form's emission: the build creates the layout the
 * standalone face needs instead of a monolith. The document is a
 * thin index.html: the pack registry and the packs' data stand in
 * data chunk files beside it as classic scripts, and the code
 * stands in per-destination chunks under assets/. The packs stand
 * exploded in place under packs/<pack-id>/ in the contract's
 * layout: the pack tree whole, minus its distribution zips (a
 * transport form, never a served input), with the asset pack's
 * members exploded over it at their content-addressed member
 * paths. The served payload index is derived over the folder in
 * the standing form, so payloads resolve from the tree by relative
 * path through the same seam the hosted face uses. The folder
 * travels as a transport zip and is used exploded. */
async function buildFolderForm() {
  mkdirSync(join(OUT_DIR, "assets"), { recursive: true });
  await build({
    entryPoints: [join(HERE, "src", "main.tsx")],
    bundle: true,
    format: "esm",
    splitting: true,
    outdir: join(OUT_DIR, "assets"),
    entryNames: "[name]",
    chunkNames: "chunk-[hash]",
    platform: "browser",
    target: ["es2022"],
    minify: true,
    treeShaking: true,
    external: ["node:fs", "node:crypto", "fs", "crypto", "path"],
    define: {
      "process.env.NODE_ENV": '"production"',
      __BUILD_TARGET__: JSON.stringify("offline-file"),
      __API_BASE_URL__: JSON.stringify(""),
    },
    plugins: BUILD_PLUGINS,
    loader: { ".css": "text" },
    logLevel: "info",
  });
  mkdirSync(join(OUT_DIR, "data"), { recursive: true });
  writeFileSync(
    join(OUT_DIR, "data", "pack-registry.js"),
    `globalThis.__PACK_REGISTRY__=${JSON.stringify(PACK_REGISTRY)};\n`
  );
  const dataScripts = ["data/pack-registry.js"];
  for (const key of [...FOLDER_DATA.keys()].sort()) {
    const fileName = `${key.replace(/\//g, "__")}.js`;
    writeFileSync(
      join(OUT_DIR, "data", fileName),
      `globalThis.__TRACKER_FOLDER_DATA__=globalThis.__TRACKER_FOLDER_DATA__||{};globalThis.__TRACKER_FOLDER_DATA__[${JSON.stringify(key)}]=${JSON.stringify(FOLDER_DATA.get(key))};\n`
    );
    dataScripts.push(`data/${fileName}`);
  }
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
${dataScripts.map((s) => `<script src="${s}"></script>`).join("\n")}
<script type="module" src="assets/main.js"></script>
</body>
</html>
`;
  writeFileSync(join(OUT_DIR, "index.html"), html);
  for (const entry of PACK_REGISTRY) {
    const srcPack = join(HERE, "packs", entry.pack_id);
    if (!existsSync(srcPack)) continue;
    const destPack = join(OUT_DIR, "packs", entry.pack_id);
    cpSync(srcPack, destPack, {
      recursive: true,
      force: true,
      filter: (src) => {
        const base = src.split(sep).pop() ?? "";
        return base !== entry.asset_pack_file && base !== entry.records_pack_file;
      },
    });
    if (entry.asset_pack_file) {
      const zipPath = join(srcPack, entry.asset_pack_file);
      if (existsSync(zipPath)) {
        const files = unzipSync(new Uint8Array(readFileSync(zipPath)));
        for (const [name, bytes] of Object.entries(files)) {
          if (name.endsWith("/")) continue;
          const target = join(destPack, name);
          mkdirSync(dirname(target), { recursive: true });
          writeFileSync(target, bytes);
        }
      }
    }
  }
  writeFileSync(join(OUT_DIR, "packs", "registry.json"), JSON.stringify({ packs: PACK_REGISTRY }, null, 2) + "\n");
  deriveServedPayloadIndexes(OUT_DIR);
  // Every carried payload stands at its content-addressed member
  // path in the folder, so the index names that path for each
  // payload it serves: a payload's bytes can also stand at a
  // semantic tree path, which the derivation's first-carrier walk
  // may name first, and the folder's served identity for a payload
  // is its member path.
  for (const entry of PACK_REGISTRY) {
    const indexPath = join(OUT_DIR, "packs", entry.pack_id, "asset-payloads.json");
    if (!existsSync(indexPath)) continue;
    const index = JSON.parse(readFileSync(indexPath, "utf8"));
    for (const [key, served] of Object.entries(index.entries)) {
      if (existsSync(join(OUT_DIR, "packs", entry.pack_id, "assets", key))) {
        served.path = `packs/${entry.pack_id}/assets/${key}`;
      }
    }
    writeFileSync(indexPath, JSON.stringify(index) + "\n");
  }
  console.log(`artifact [standalone-folder]: ${join(OUT_DIR, "index.html")} (${html.length} bytes, ${PACK_REGISTRY.length} starter packs registered)`);
}

if (IS_FOLDER) {
  await buildFolderForm();
} else {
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
  plugins: BUILD_PLUGINS,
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


if (TARGET === "hosted-web") {
  writeFileSync(join(OUT_DIR, "index.html"), html);
  mkdirSync(join(OUT_DIR, "packs"), { recursive: true });
  writeFileSync(join(OUT_DIR, "packs", "registry.json"), JSON.stringify({ packs: PACK_REGISTRY }, null, 2) + "\n");
  // The per-destination split's served side (RP-308): every data
  // family the bundle's markers name stands as its own data file,
  // fetched by the destination that uses it, and every starter
  // pack's records zip stands in the packs tree as the zip itself,
  // so the store's mount fetch carries the records once, as bytes.
  mkdirSync(join(OUT_DIR, "data"), { recursive: true });
  for (const key of [...HOSTED_DATA.keys()].sort()) {
    writeFileSync(
      join(OUT_DIR, "data", `${key.replace(/\//g, "__")}.json`),
      JSON.stringify(HOSTED_DATA.get(key)) + "\n"
    );
  }
  for (const entry of PACK_REGISTRY) {
    if (!entry.records_pack_file) continue;
    const zipPath = join(HERE, "packs", entry.pack_id, entry.records_pack_file);
    if (!existsSync(zipPath)) continue;
    const destDir = join(OUT_DIR, "packs", entry.pack_id);
    mkdirSync(destDir, { recursive: true });
    cpSync(zipPath, join(destDir, entry.records_pack_file), { force: true });
  }
  emitCarriageBridge(OUT_DIR);
}
console.log(`artifact [${TARGET}]: ${OUT} (${html.length} bytes, ${PACK_REGISTRY.length} starter packs registered)`);
}
