/**
 * The local hosted serve: a static serve of the built hosted
 * artifact (dist-hosted) answering under the hosted face's own
 * rewrite table (vercel.json): /api/* and /packs/* and
 * /favicon.ico are excluded from the document rewrite, every
 * other path that names no standing file answers the application
 * document. Shared by the capture producer's pack-loaded drive
 * and the served-route probe, so both read the same serve form.
 */
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, join, normalize } from "node:path";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".ico": "image/x-icon",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".zip": "application/zip",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2",
};

// The rewrite exclusion set, read from vercel.json's own table:
// the SPA rewrite source /((?!api/|packs/|favicon.ico)...) names
// the three prefixes a document answer is never owed to.
export const REWRITE_EXCLUDED_RE = /^\/(api\/|packs\/|favicon\.ico($|\/))/;

export function resolveServedFile(hostedDir, urlPath) {
  const clean = normalize(decodeURIComponent(urlPath)).replace(/^(\.\.[/\\])+/, "");
  const file = join(hostedDir, clean);
  if (existsSync(file) && statSync(file).isFile()) return { kind: "file", file };
  if (REWRITE_EXCLUDED_RE.test(urlPath)) return { kind: "absent" };
  const index = join(hostedDir, "index.html");
  if (existsSync(index)) return { kind: "document", file: index };
  return { kind: "absent" };
}

export function startHostedServe(hostedDir) {
  const server = createServer((req, res) => {
    const urlPath = new URL(req.url, "http://127.0.0.1").pathname;
    const served = resolveServedFile(hostedDir, urlPath);
    if (served.kind === "absent") {
      res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
      res.end("not found");
      return;
    }
    res.writeHead(200, { "content-type": MIME[extname(served.file)] || "application/octet-stream" });
    res.end(readFileSync(served.file));
  });
  return new Promise((resolvePromise) => {
    server.listen(0, "127.0.0.1", () => {
      const port = server.address().port;
      resolvePromise({ server, port, baseUrl: `http://127.0.0.1:${port}` });
    });
  });
}
