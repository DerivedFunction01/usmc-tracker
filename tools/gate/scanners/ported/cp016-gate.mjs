#!/usr/bin/env node
// CP016+ gate scanner (port of scripts/gates/scanner/cp016_gate_scanner.py
// with release_integrity_checks.py, port-cp016-trio): 8 checks, zero
// suppressions. The six extension checks live in
// tools/gate/cp016-extensions.mjs.
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import {
  checkBackendDbSecurity,
  checkCrossPackLeakage,
  checkHarnessExitIntegrity,
  checkSchemaSqlContract,
  checkUiCopyAndRawEnums,
  checkWildcardPostmessage,
  makeFinding,
  pySplitlines,
  scanXlsxForCrossPackLeaks,
  sha256File,
} from "../../cp016-extensions.mjs";

const SCHEMA_VERSION = "tracker-cp016-static-gate-v1.1";
const DRIVE_URL_RE = new RegExp("(?:https?://)?(?:drive|docs)\\.goo" + "gle\\.com[^\\s\"'<>`)]*", "gi");

function checkOfflineArtifactNoDriveUrls(repoRoot) {
  const findings = [];
  const offlineHtml = join(repoRoot, "dist", "tracker-app.html");
  if (!existsSync(offlineHtml) || !statSync(offlineHtml).isFile()) {
    findings.push(makeFinding(
      "offline_artifact_no_drive_urls", "DV-035_OFFLINE_URL", "error",
      "dist/tracker-app.html", "Missing offline bundle dist/tracker-app.html"
    ));
    return ["FAIL", findings, { offline_bundle_present: false, drive_url_hits: 0 }];
  }
  const text = readFileSync(offlineHtml, "utf8");
  const hits = [...new Set(text.match(DRIVE_URL_RE) || [])].sort();
  for (const hit of hits) {
    findings.push(makeFinding(
      "offline_artifact_no_drive_urls", "DV-035_OFFLINE_URL", "error",
      "dist/tracker-app.html", `Prohibited ${"Goo" + "gle"} Drive/Docs URL in offline artifact: ${hit}`
    ));
  }
  const status = findings.length === 0 ? "PASS" : "FAIL";
  return [status, findings, {
    offline_bundle_present: true,
    offline_bundle_bytes: statSync(offlineHtml).size,
    drive_url_hits: hits.length,
    sample_hits: hits.slice(0, 5),
  }];
}

function checkManifestVersionMatchesRelease(repoRoot) {
  const findings = [];
  const manifestPath = join(repoRoot, "RELEASE-MANIFEST.json");
  const pkgPath = join(repoRoot, "package.json");
  const routerPath = join(repoRoot, "server", "src", "router.ts");

  if (!existsSync(manifestPath) || !statSync(manifestPath).isFile()) {
    findings.push(makeFinding(
      "manifest_version_matches_release", "DV-034_MANIFEST_PARITY", "error",
      "RELEASE-MANIFEST.json", "Missing RELEASE-MANIFEST.json"
    ));
    return ["FAIL", findings, { manifest_present: false }];
  }

  let manifest;
  try {
    manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  } catch (exc) {
    findings.push(makeFinding(
      "manifest_version_matches_release", "DV-034_MANIFEST_PARITY", "error",
      "RELEASE-MANIFEST.json", `Invalid JSON in RELEASE-MANIFEST.json: ${exc.message}`
    ));
    return ["FAIL", findings, { manifest_present: true, valid_json: false }];
  }

  const manifestVersion = String(manifest.version ?? "").trim();
  const releaseId = String(manifest.release_id ?? "").trim();
  const checkpoint = String(manifest.checkpoint ?? "").trim();

  let pkgVersion = "";
  if (existsSync(pkgPath)) {
    pkgVersion = String(JSON.parse(readFileSync(pkgPath, "utf8")).version ?? "").trim();
    if (!manifestVersion || manifestVersion !== pkgVersion) {
      findings.push(makeFinding(
        "manifest_version_matches_release", "DV-034_MANIFEST_PARITY", "error",
        "RELEASE-MANIFEST.json",
        `Manifest version '${manifestVersion}' != package.json version '${pkgVersion}'`
      ));
    }
  }

  let routerVersion = "";
  if (existsSync(routerPath)) {
    const m = /export\s+const\s+VERSION\s*=\s*"([^"]+)"/.exec(readFileSync(routerPath, "utf8"));
    if (m) {
      routerVersion = m[1];
      if (manifestVersion && manifestVersion !== routerVersion) {
        findings.push(makeFinding(
          "manifest_version_matches_release", "DV-034_MANIFEST_PARITY", "error",
          "RELEASE-MANIFEST.json",
          `Manifest version '${manifestVersion}' != server router VERSION '${routerVersion}'`
        ));
      }
    }
  }

  if (checkpoint && !releaseId.includes(checkpoint)) {
    findings.push(makeFinding(
      "manifest_version_matches_release", "DV-034_MANIFEST_PARITY", "error",
      "RELEASE-MANIFEST.json",
      `release_id '${releaseId}' does not contain checkpoint '${checkpoint}'`
    ));
  }

  const artifacts = manifest.artifacts;
  if (artifacts && typeof artifacts === "object" && !Array.isArray(artifacts)) {
    for (const [relPath, meta] of Object.entries(artifacts)) {
      if (!meta || typeof meta !== "object" || Array.isArray(meta)) continue;
      const targetFile = join(repoRoot, relPath);
      if (!existsSync(targetFile) || !statSync(targetFile).isFile()) continue;
      const expectedSha = String(meta.sha256 ?? "").trim();
      const expectedBytes = meta.bytes;
      const actualSha = sha256File(targetFile);
      const actualBytes = statSync(targetFile).size;
      if (expectedSha && expectedSha !== actualSha) {
        findings.push(makeFinding(
          "manifest_version_matches_release", "DV-034_MANIFEST_PARITY", "error",
          "RELEASE-MANIFEST.json",
          `Artifact ${relPath} sha256 mismatch: manifest=${expectedSha.slice(0, 12)}... actual=${actualSha.slice(0, 12)}...`
        ));
      }
      if (Number.isInteger(expectedBytes) && expectedBytes !== actualBytes) {
        findings.push(makeFinding(
          "manifest_version_matches_release", "DV-034_MANIFEST_PARITY", "error",
          "RELEASE-MANIFEST.json",
          `Artifact ${relPath} bytes mismatch: manifest=${expectedBytes} actual=${actualBytes}`
        ));
      }
    }
  }

  const verdict = String(manifest.status ?? manifest.blind_critic_verdict ?? "").trim();
  if (verdict === "PASS" && releaseId.toLowerCase().includes("candidate")) {
    findings.push(makeFinding(
      "manifest_version_matches_release", "DV-034_MANIFEST_PARITY", "error",
      "RELEASE-MANIFEST.json",
      "Candidate manifest must not self-grade PASS (use CANDIDATE_READY_FOR_EVAL)"
    ));
  }

  const status = findings.length === 0 ? "PASS" : "FAIL";
  return [status, findings, {
    manifest_version: manifestVersion,
    package_version: pkgVersion,
    router_version: routerVersion,
    release_id: releaseId,
    checkpoint,
  }];
}

const RUNNERS = [
  ["cross_pack_leakage", checkCrossPackLeakage],
  ["schema_sql_contract", checkSchemaSqlContract],
  ["ui_copy_raw_enum", checkUiCopyAndRawEnums],
  ["harness_exit_integrity", checkHarnessExitIntegrity],
  ["backend_db_security", checkBackendDbSecurity],
  ["security_postmessage", checkWildcardPostmessage],
  ["offline_artifact_no_drive_urls", checkOfflineArtifactNoDriveUrls],
  ["manifest_version_matches_release", checkManifestVersionMatchesRelease],
];

export function runScan(target, label = null) {
  const checks = {};
  const allFindings = [];
  for (const [cid, fn] of RUNNERS) {
    const [status, flist, metrics] = fn(target);
    const errN = flist.filter((f) => f.severity === "error").length;
    checks[cid] = { status, errors: errN, metrics };
    allFindings.push(...flist);
  }
  const totalErrors = allFindings.filter((f) => f.severity === "error").length;
  const overall = totalErrors === 0 ? "PASS" : "FAIL";
  const statuses = Object.values(checks);
  return {
    schema: SCHEMA_VERSION,
    captured_at: new Date().toISOString().replace(/\.\d+Z$/, "Z"),
    label: label || target.split("/").filter(Boolean).pop(),
    target: String(target),
    overall,
    strict_mode: true,
    suppressions_allowed: false,
    summary: {
      checks_total: statuses.length,
      checks_passed: statuses.filter((c) => c.status === "PASS").length,
      checks_failed: statuses.filter((c) => c.status === "FAIL").length,
      errors: totalErrors,
    },
    checks,
    findings: allFindings,
  };
}

// ---- Self-check (the Python form's negative fixtures, ported) ----

const CRC_TABLE = (() => {
  const table = new Int32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function writeStoredZip(path, members) {
  const chunks = [];
  const central = [];
  let offset = 0;
  for (const [name, text] of members) {
    const nameBuf = Buffer.from(name, "utf8");
    const data = Buffer.from(text, "utf8");
    const crc = crc32(data);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0, 8);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(data.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    chunks.push(local, nameBuf, data);
    const cen = Buffer.alloc(46);
    cen.writeUInt32LE(0x02014b50, 0);
    cen.writeUInt16LE(20, 4);
    cen.writeUInt16LE(20, 6);
    cen.writeUInt32LE(crc, 16);
    cen.writeUInt32LE(data.length, 20);
    cen.writeUInt32LE(data.length, 24);
    cen.writeUInt16LE(nameBuf.length, 28);
    cen.writeUInt32LE(offset, 42);
    central.push(cen, nameBuf);
    offset += 30 + nameBuf.length + data.length;
  }
  const centralSize = central.reduce((n, b) => n + b.length, 0);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(members.length, 8);
  eocd.writeUInt16LE(members.length, 10);
  eocd.writeUInt32LE(centralSize, 12);
  eocd.writeUInt32LE(offset, 16);
  writeFileSync(path, Buffer.concat([...chunks, ...central, eocd]));
}

function runSelfCheck() {
  const td = mkdtempSync(join(tmpdir(), "cp016_self_"));
  try {
    const root = td;
    const w = (rel, text) => {
      const full = join(root, rel);
      mkdirSync(dirname(full), { recursive: true });
      writeFileSync(full, text, "utf8");
    };
    w("tools/roundtrip-fixture.mjs",
      "CREATE TABLE shortfalls (id TEXT, shortfall_class TEXT);\nCREATE TABLE items (id TEXT, qty_on_hand_num REAL);\n");
    w("src/themes/demo/Bad.tsx",
      'import x from "../../../packs/alpha/assets/x.json";\n'
      + 'const q = "SELECT COALESCE(class, \'x\') FROM shortfalls";\n'
      + 'const q2 = "SELECT i.qty_required_raw FROM items i";\n'
      + 'window.postMessage({ ok: true }, "*");\n'
      + 'export const Bad = ({t}: any) => <div><span>{t.owner_role}</span><span>MECH_LEAD</span><span>Not set</span><span>DEMO-EQ-1</span></div>;\n');
    w("scripts/verify-dual-target.mjs",
      'const lintArgs = ["eslint.js", "src", "tools", "-f", "json"];\n'
      + 'try { execFileSync("python3", ["scripts/scan_pack_constraints.py"]); } catch { }\n');
    w("api/index.ts",
      'if (process.env.NODE_ENV !== "production") { s = new FileStateStore(join(tmpdir(), "a.json")); } else { s = new FileStateStore(join(tmpdir(), "a.json")); }\n');
    w("scripts/migrate.mjs", 'const sqlPath = join(ROOT, "db", "migrations", "001_init.sql");\n');
    w("db/migrations/003_namp_tcp.sql",
      "CHECK (jsonb_array_length(bunos_sernos_searched) >= 0)\nmtr_id TEXT NOT NULL REFERENCES missing_tool_reports(mtr_id)\n");
    w("server/src/pgStore.ts", "AND ($7::text IS NULL OR base_hash = $7)\n");
    w("server/src/router.ts",
      'const hold_type = x as TriageHoldRecord["hold_type"];\nsendJson(res, 500, { error: message });\n');
    w("server/src/packRegistry.ts",
      'export function resolvePackId() { return process.env.DEFAULT_PACK_ID ?? "beta"; }\n');

    const res = runScan(root, "self-check-negative");
    const caught = new Set(Object.entries(res.checks).filter(([, v]) => v.status === "FAIL").map(([c]) => c));
    const expected = new Set([
      "cross_pack_leakage", "schema_sql_contract", "ui_copy_raw_enum",
      "harness_exit_integrity", "backend_db_security", "security_postmessage",
    ]);
    const badXlsx = join(root, "bad-mt.xlsx");
    writeStoredZip(badXlsx, [["xl/worksheets/sheet1.xml", "<worksheet><t>Tool Room</t></worksheet>"]]);
    // The Python form resolves xlsx tokens from its own repo root
    // (the fixture tree carries no packs); the port does the same.
    const ownRepoRoot = resolve(dirname(new URL(import.meta.url).pathname), "..", "..", "..", "..");
    const [xStatus, xFindings] = scanXlsxForCrossPackLeaks(badXlsx, ownRepoRoot);
    const ok = caught.size === expected.size && [...caught].every((c) => expected.has(c))
      && res.overall === "FAIL" && xStatus === "FAIL";
    return {
      schema: SCHEMA_VERSION,
      mode: "self-check",
      captured_at: new Date().toISOString().replace(/\.\d+Z$/, "Z"),
      overall: ok ? "PASS" : "FAIL",
      expected_failures: [...expected].sort(),
      observed_failures: [...caught].sort(),
      xlsx_negative_test: xStatus,
      errors_caught: res.summary.errors + xFindings.length,
    };
  } finally {
    rmSync(td, { recursive: true, force: true });
  }
}

function parseArgs(argv) {
  const out = { target: null, scanXlsx: null, label: null, outJson: null, selfCheck: false };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--target" && argv[i + 1]) out.target = argv[++i];
    else if (a === "--scan-xlsx" && argv[i + 1]) out.scanXlsx = argv[++i];
    else if (a === "--label" && argv[i + 1]) out.label = argv[++i];
    else if (a === "--out-json" && argv[i + 1]) out.outJson = argv[++i];
    else if (a === "--self-check") out.selfCheck = true;
  }
  return out;
}

function findRepoRoot(start) {
  let cur = resolve(start);
  for (;;) {
    if (existsSync(join(cur, "package.json"))) return cur;
    const parent = dirname(cur);
    if (parent === cur) return resolve(start);
    cur = parent;
  }
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  let report;
  if (args.selfCheck) {
    report = runSelfCheck();
  } else if (args.scanXlsx) {
    const xpath = resolve(args.scanXlsx);
    if (!existsSync(xpath)) {
      console.error(`ERROR: xlsx not found: ${xpath}`);
      return 2;
    }
    const repoRoot = findRepoRoot(dirname(resolve(import.meta.url.replace("file://", ""))));
    const [status, flist] = scanXlsxForCrossPackLeaks(xpath, repoRoot);
    report = {
      schema: SCHEMA_VERSION,
      captured_at: new Date().toISOString().replace(/\.\d+Z$/, "Z"),
      mode: "xlsx-xml-leak-scan",
      target: xpath,
      overall: status,
      errors: flist.length,
      findings: flist,
    };
  } else if (args.target) {
    const target = resolve(args.target);
    if (!existsSync(target)) {
      console.error(`ERROR: target not found: ${target}`);
      return 2;
    }
    report = runScan(target, args.label);
  } else {
    console.error("ERROR: provide --target, --scan-xlsx, or --self-check");
    return 2;
  }

  if (args.outJson) {
    const outPath = resolve(args.outJson);
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, JSON.stringify(report, null, 2) + "\n", "utf8");
  }

  const overall = report.overall;
  if (args.selfCheck) {
    console.log(
      `[SELF-CHECK ${overall}] caught=${JSON.stringify(report.observed_failures)} `
      + `xlsx_negative_test=${report.xlsx_negative_test} errors_caught=${report.errors_caught}`
    );
    return overall === "PASS" ? 0 : 1;
  }
  if (args.scanXlsx) {
    console.log(`[${overall}] xlsx=${report.target} | errors=${report.errors}`);
    return overall === "PASS" ? 0 : 1;
  }
  const s = report.summary;
  console.log(`[${overall}] ${report.label} | checks=${s.checks_passed}/${s.checks_total} PASS | errors=${s.errors}`);
  for (const [cid, meta] of Object.entries(report.checks)) {
    console.log(`  - ${cid}: ${meta.status} (errors=${meta.errors})`);
  }
  return overall === "PASS" ? 0 : 1;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  process.exit(main());
}
