#!/usr/bin/env node
/**
 * The served-route probe: answers the standing route table
 * (tools/gate/scanners/data/served-routes.json) against the local
 * hosted serve and records what each route actually answers.
 * The rendered/served-routes leg grades the recording; a document
 * answer where a non-document answer is owed is the conviction
 * form (the favicon specimen, RP-309's class).
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { startHostedServe } from "./hosted_serve.mjs";

const repoRoot = resolve(fileURLToPath(new URL("../../..", import.meta.url)));
export const ROUTE_TABLE_REL = "tools/gate/scanners/data/served-routes.json";

export function loadRouteTable(root = repoRoot) {
  const table = JSON.parse(readFileSync(join(root, ROUTE_TABLE_REL), "utf8"));
  return Array.isArray(table.routes) ? table.routes : [];
}

export async function probeServedRoutes({ hostedDir, root = repoRoot }) {
  const routes = loadRouteTable(root);
  const documentBodies = ["index.html", "tracker-app.html"]
    .map((name) => join(hostedDir, name))
    .filter((p) => existsSync(p))
    .map((p) => readFileSync(p));
  const { server, baseUrl } = await startHostedServe(hostedDir);
  const readings = [];
  try {
    for (const row of routes) {
      const res = await fetch(`${baseUrl}${row.route}`, { redirect: "manual" });
      const body = Buffer.from(await res.arrayBuffer());
      const answeredDocument = documentBodies.some((doc) => body.equals(doc));
      readings.push({
        route: row.route,
        owed: row.owed,
        status: res.status,
        content_type: res.headers.get("content-type") || "",
        bytes: body.length,
        answered_document: answeredDocument,
      });
    }
  } finally {
    server.close();
  }
  return readings;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const getArg = (flag, fallback) => {
    const idx = args.indexOf(flag);
    return idx >= 0 && args[idx + 1] ? args[idx + 1] : fallback;
  };
  const hostedDir = resolve(getArg("--hosted-dir", "dist-hosted"));
  const outPath = resolve(getArg("--out", "evidence/served-routes.json"));
  if (!existsSync(hostedDir)) {
    console.error(`Missing hosted artifact dir: ${hostedDir}`);
    process.exit(1);
  }
  const readings = await probeServedRoutes({ hostedDir });
  const data = {
    schema: "tracker-rendered-evidence-v1",
    scanner: "served-routes",
    captured_at: new Date().toISOString(),
    artifact: "dist-hosted (local hosted serve, vercel.json rewrite form)",
    readings,
  };
  writeFileSync(outPath, JSON.stringify(data, null, 2) + "\n");
  for (const r of readings) {
    console.log(`[PROBED] ${r.route}: status=${r.status} bytes=${r.bytes} answered_document=${r.answered_document} owed=${r.owed}`);
  }
}
