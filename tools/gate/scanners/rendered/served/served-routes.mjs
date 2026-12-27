/**
 * Scanner: served-routes
 * Rule: SERVED-ROUTE-PROBE (detection-gap audit 2, cure C-5 / RP-324).
 * The standing route table stands as data
 * (tools/gate/scanners/data/served-routes.json): each route names
 * the answer it owes, document or non-document, on the ground of
 * the hosted face's own rewrite table. The probe
 * (scripts/gates/e2e/probe_served_routes.mjs) answers the table
 * against the local hosted serve and records the answers in
 * evidence/served-routes.json; this leg grades the recording: a
 * document answer where a non-document answer is owed is
 * convicted (the favicon specimen's form: a hosted rewrite
 * answering a non-document route with the whole application
 * document), and a document route not answered by the document
 * is convicted. Fails closed if the snapshot or the table is
 * missing.
 */
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { formatResult, makeFinding, readJsonSafe, runScannerCli, withTempDir, writeFile } from "../../../common.mjs";

export const META = { name: "served-routes", rule: "SERVED-ROUTE-PROBE" };
const SNAPSHOT_REL = "evidence/served-routes.json";
const DATA_REL = "tools/gate/scanners/data/served-routes.json";

export function scan(root) {
  const sp = path.join(root, SNAPSHOT_REL);
  const findings = [];
  if (!fs.existsSync(sp)) {
    findings.push(makeFinding({
      rule: META.rule,
      path: SNAPSHOT_REL,
      severity: "error",
      category: "missing-snapshot",
      detail: "Served-route probe check - FAIL_CLOSED: required probe recording missing; generate and attach evidence/served-routes.json",
    }));
    return formatResult({ name: META.name, population: { snapshot: 0, mode: "missing-snapshot" }, findings });
  }
  const parsed = readJsonSafe(sp);
  if (!parsed.ok || !parsed.data || !Array.isArray(parsed.data.readings)) {
    findings.push(makeFinding({
      rule: META.rule,
      path: SNAPSHOT_REL,
      severity: "error",
      category: "invalid-snapshot",
      detail: parsed.error || "invalid served-routes snapshot: readings[] missing",
    }));
    return formatResult({ name: META.name, population: { snapshot: 1, mode: "snapshot" }, findings });
  }
  const dataParsed = readJsonSafe(path.join(root, DATA_REL));
  if (!dataParsed.ok || !dataParsed.data || !Array.isArray(dataParsed.data.routes)) {
    findings.push(makeFinding({
      rule: META.rule,
      path: DATA_REL,
      severity: "error",
      category: "missing-route-table",
      detail: "served route table missing or invalid; the leg grades the probe recording against the table and holds nothing without it",
    }));
    return formatResult({ name: META.name, population: { snapshot: 1, routes: 0, mode: "snapshot" }, findings });
  }
  const byRoute = new Map(parsed.data.readings.map((r) => [r.route, r]));
  for (const row of dataParsed.data.routes) {
    const reading = byRoute.get(row.route);
    if (!reading) {
      findings.push(makeFinding({
        rule: META.rule,
        path: SNAPSHOT_REL,
        severity: "error",
        category: "route-unprobed",
        detail: `standing route stands unprobed by the recording: ${row.route}`,
      }));
      continue;
    }
    if (row.owed === "non-document" && reading.answered_document) {
      findings.push(makeFinding({
        rule: META.rule,
        path: SNAPSHOT_REL,
        severity: "error",
        category: "document-answer-where-non-document-owed",
        detail: `${row.route} answered the whole application document (${reading.bytes} B, status ${reading.status}) where a non-document answer is owed`,
      }));
    }
    if (row.owed === "document" && (!reading.answered_document || reading.status !== 200)) {
      findings.push(makeFinding({
        rule: META.rule,
        path: SNAPSHOT_REL,
        severity: "error",
        category: "document-route-not-served",
        detail: `${row.route} owes the application document and answered status ${reading.status} (${reading.bytes} B, ${reading.content_type || "no content type"})`,
      }));
    }
  }
  return formatResult({ name: META.name, population: { snapshot: 1, routes: dataParsed.data.routes.length, readings: parsed.data.readings.length, mode: "snapshot" }, findings });
}

const TABLE = JSON.stringify({
  routes: [
    { route: "/", owed: "document" },
    { route: "/favicon.ico", owed: "non-document" },
  ],
});
const READING = (faviconDocument) => JSON.stringify({
  schema: "tracker-rendered-evidence-v1",
  scanner: "served-routes",
  readings: [
    { route: "/", owed: "document", status: 200, content_type: "text/html; charset=utf-8", bytes: 5000, answered_document: true },
    { route: "/favicon.ico", owed: "non-document", status: faviconDocument ? 200 : 404, content_type: faviconDocument ? "text/html; charset=utf-8" : "image/x-icon", bytes: faviconDocument ? 5000 : 1150, answered_document: faviconDocument },
  ],
});

export function selfTest() {
  return withTempDir("gate_served_routes_", (dir) => {
    assert.equal(scan(dir).verdict, "FAIL");
    writeFile(dir, DATA_REL, TABLE);
    assert.equal(scan(dir).verdict, "FAIL");
    writeFile(dir, SNAPSHOT_REL, READING(false));
    assert.equal(scan(dir).verdict, "PASS");
    writeFile(dir, SNAPSHOT_REL, READING(true));
    const convicted = scan(dir);
    assert.equal(convicted.verdict, "FAIL");
    assert.ok(convicted.findings.some((f) => f.category === "document-answer-where-non-document-owed"));
    writeFile(dir, SNAPSHOT_REL, JSON.stringify({ readings: [] }));
    const unprobed = scan(dir);
    assert.equal(unprobed.verdict, "FAIL");
    assert.ok(unprobed.findings.some((f) => f.category === "route-unprobed"));
    return true;
  });
}

if (import.meta.url === `file://${process.argv[1]}`) runScannerCli(META, scan, selfTest);
