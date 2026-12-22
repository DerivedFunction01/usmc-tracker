/* Build-time Ports & Adapters static app build (G-C4 v3.2.0). */
import { build } from "esbuild";
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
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
      const rel = args.path === "virtual:embedded-meshes-mt"
        ? join(HERE, "packs", "motor-t", "embedded-meshes-mt.json")
        : join(HERE, "packs", "eaf", "assets", "packs", "embedded-meshes-v2.1.json");
      return { contents: readFileSync(rel, "utf8"), loader: "json" };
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
  plugins: [inlineCssImportsPlugin, virtualEmbeddedMeshesPlugin],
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
<title>EAF Inventory Tracker</title>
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
  // Copy static domain packs (eaf & motor-t) into dist-hosted/packs/ for Vercel Edge CDN serving.
  // offline-file target NEVER includes these meshes/JSONs.
  for (const packName of ["eaf", "motor-t"]) {
    const srcPack = join(HERE, "packs", packName);
    if (existsSync(srcPack)) {
      cpSync(srcPack, join(OUT_DIR, "packs", packName), { recursive: true, force: true });
    }
  }
}
console.log(`artifact [${TARGET}]: ${OUT} (${html.length} bytes)`);
