/**
 * Build-time Ports & Adapters static app build (G-C4 v2.5).
 *
 * Targets:
 *   node build.mjs                         -> dist/tracker-app.html (offline-file)
 *   node build.mjs --target=offline-file   -> dist/tracker-app.html (tree-shakes hosted-web)
 *   node build.mjs --target=hosted-web     -> dist-hosted/tracker-app.html & index.html
 *
 * Optional env / flag for hosted builds:
 *   API_BASE_URL=/api   (default relative /api for Vercel serverless)
 */
import { build } from "esbuild";
import { writeFileSync, mkdirSync } from "node:fs";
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

const result = await build({
  entryPoints: [join(HERE, "src", "main.tsx")],
  bundle: true,
  format: "iife",
  platform: "browser",
  target: ["es2022"],
  minify: true,
  treeShaking: true,
  define: {
    "process.env.NODE_ENV": '"production"',
    __BUILD_TARGET__: JSON.stringify(TARGET),
    __API_BASE_URL__: JSON.stringify(API_BASE_URL),
  },
  loader: { ".wasm": "binary", ".css": "text" },
  // sql.js's inline build (imported in src/core/db.ts) is the
  // universal Emscripten build: its Node-only legs require
  // node:fs / node:crypto behind environment detection that is
  // false in the browser targets this build produces. Marking
  // the two builtins external lets esbuild drop those legs
  // instead of failing to resolve them for platform=browser.
  external: ["node:fs", "node:crypto"],
  write: false,
  logLevel: "info",
});

let js = new TextDecoder().decode(result.outputFiles[0].contents);
// Escape literal closing script tags so inline HTML remains valid.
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
}
console.log(`artifact [${TARGET}]: ${OUT} (${html.length} bytes)`);
