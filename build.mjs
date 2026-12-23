/* Build-time Ports & Adapters static app build. */
import { build } from "esbuild";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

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
    entries.push({
      pack_id: String(pm.pack_id || name),
      mos_id: String(pm.mos_id || name.toUpperCase()),
      display_name: String(pm.display_name || name),
      pack_namespace: String(pm.pack_namespace || `packs/${name}/`),
      sync_mode: String(pm.sync_mode || "offline-only"),
      counts: pm.counts || {},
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
          candidates.push(join(packsRoot, d, "embedded-meshes-mt.json"));
        }
      } else {
        for (const d of packDirs) {
          candidates.push(join(packsRoot, d, "assets", "packs", "embedded-meshes-v2.1.json"));
          candidates.push(join(packsRoot, d, "embedded-meshes.json"));
        }
      }
      const rel = candidates.find((c) => existsSync(c));
      const rawJson = rel ? readFileSync(rel, "utf8") : JSON.stringify({ models: {} });
      const b64 = Buffer.from(rawJson, "utf8").toString("base64");
      return {
        contents: `const _b=atob(${JSON.stringify(b64)});const _u=new Uint8Array(_b.length);for(let i=0;i<_b.length;i++)_u[i]=_b.charCodeAt(i);export default JSON.parse(new TextDecoder().decode(_u));`,
        loader: "js",
      };
    });
  },
};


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
      const candidates = [];
      for (const d of packDirs) {
        const candidate = join(packsRoot, d, "data", fileName);
        if (existsSync(candidate)) candidates.push(candidate);
      }
      if (candidates.length === 1) {
        const b64 = Buffer.from(readFileSync(candidates[0], "utf8"), "utf8").toString("base64");
        return {
          contents: `const _b=atob(${JSON.stringify(b64)});const _u=new Uint8Array(_b.length);for(let i=0;i<_b.length;i++)_u[i]=_b.charCodeAt(i);export default JSON.parse(new TextDecoder().decode(_u));`,
          loader: "js",
        };
      }
      if (candidates.length > 1) {
        const merged = {};
        const mergeListKeys = new Set(["assets", "media_mappings", "coverage_gaps", "populations", "entities", "entity_roles", "spatial_edges", "spatial_frames", "spatial_transforms", "scene_bindings"]);
        for (const c of candidates) {
          const obj = JSON.parse(readFileSync(c, "utf8"));
          for (const [k, v] of Object.entries(obj)) {
            if (Array.isArray(v) && mergeListKeys.has(k)) {
              const prev = Array.isArray(merged[k]) ? merged[k] : [];
              merged[k] = prev.concat(v);
            } else if (!(k in merged)) {
              merged[k] = v;
            }
          }
        }
        const b64 = Buffer.from(JSON.stringify(merged), "utf8").toString("base64");
        return {
          contents: `const _b=atob(${JSON.stringify(b64)});const _u=new Uint8Array(_b.length);for(let i=0;i<_b.length;i++)_u[i]=_b.charCodeAt(i);export default JSON.parse(new TextDecoder().decode(_u));`,
          loader: "js",
        };
      }
      return { contents: "export default {};", loader: "js" };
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
  plugins: [inlineCssImportsPlugin, virtualEmbeddedMeshesPlugin, virtualPackDataPlugin],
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
  for (const entry of PACK_REGISTRY) {
    const srcPack = join(HERE, "packs", entry.pack_id);
    if (existsSync(srcPack)) {
      cpSync(srcPack, join(OUT_DIR, "packs", entry.pack_id), { recursive: true, force: true });
    }
  }
  writeFileSync(join(OUT_DIR, "packs", "registry.json"), JSON.stringify({ packs: PACK_REGISTRY }, null, 2) + "\n");
}
console.log(`artifact [${TARGET}]: ${OUT} (${html.length} bytes, ${PACK_REGISTRY.length} starter packs registered)`);
