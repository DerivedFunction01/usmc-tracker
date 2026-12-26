#!/usr/bin/env node
/**
 * Dual-target verification suite for Unified Tracker.
 * Usage: npm run verify
 */
import { execFileSync, spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PACK_IDS = (() => {
  try {
    return readdirSync("packs", { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => {
        try {
          const m = JSON.parse(readFileSync(`packs/${d.name}/pack-manifest.json`, "utf8"));
          return m.pack_id || m.id || d.name;
        } catch {
          return d.name;
        }
      })
      .sort();
  } catch {
    return ["pack-a", "pack-b"];
  }
})();
const PRIMARY_PACK = PACK_IDS[0] || "pack-a";
const SECONDARY_PACK = PACK_IDS[1] || "pack-b";

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const results = [];

function record(name, ok, detail) {
  results.push({ name, ok, detail });
  console.log(`[${ok ? "PASS" : "FAIL"}] ${name}: ${detail}`);
  if (!ok) process.exitCode = 1;
}

function runCmd(name, cmd, args, extraEnv = {}) {
  try {
    execFileSync(cmd, args, {
      cwd: ROOT,
      stdio: "pipe",
      env: { ...process.env, ...extraEnv },
      encoding: "utf8",
    });
    record(name, true, "exit 0");
    return true;
  } catch (err) {
    const out = [err.stdout, err.stderr].filter(Boolean).join("\n").slice(0, 1200);
    record(name, false, `exit ${err.status ?? 1}: ${out}`);
    return false;
  }
}

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function waitForHealth(baseUrl, timeoutMs = 8000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const r = await fetch(`${baseUrl}/api/health`);
      if (r.ok) return r;
    } catch {
      // retry until ready
    }
    await sleep(150);
  }
  throw new Error(`Server did not become healthy within ${timeoutMs}ms`);
}

async function runApiSmoke() {
  const tmpDir = mkdtempSync(join(tmpdir(), "tracker-api-smoke-"));
  const storePath = join(tmpDir, "state.json");
  const port = 18787 + Math.floor(Math.random() * 500);
  const baseUrl = `http://127.0.0.1:${port}`;
  const serverEntry = join(ROOT, "server", "dist", "server", "src", "index.js");
  const WRITE_TOK = "test-write-token-32bytes-000001";
  const RESET_TOK = "test-reset-token-32bytes-000002";

  const child = spawn(process.execPath, [serverEntry], {
    cwd: ROOT,
    env: {
      ...process.env,
      PORT: String(port),
      HOST: "127.0.0.1",
      STATE_STORE_PATH: storePath,
      NODE_ENV: "production",
      ALLOWED_ORIGINS: "https://demo.example.org",
      DEMO_READ_ONLY: "true",
      DEMO_WRITE_TOKEN: WRITE_TOK,
      DEMO_RESET_TOKEN: RESET_TOK,
    },
    stdio: ["ignore", "pipe", "pipe"],
  });

  let passed = 0;
  const total = 22;
  const check = (label, cond, msg) => {
    if (!cond) throw new Error(`${label} failed: ${msg}`);
    passed += 1;
  };

  try {
    const healthRes = await waitForHealth(baseUrl);
    const health = await healthRes.json();
    check(
      "1.health_v38",
      healthRes.status === 200 && health.version === "3.9.0" && health.byok_ai_enabled === false && health.demo_read_only === true,
      JSON.stringify(health),
    );

    const corsRes = await fetch(`${baseUrl}/api/health`, { headers: { Origin: "https://evil.example.net" } });
    const corsEvil = corsRes.headers.get("access-control-allow-origin") || "";
    check("2.cors_strict_allowlist", corsEvil === "", `got ${corsEvil}`);

    const packsRes = await fetch(`${baseUrl}/api/packs`);
    const packs = await packsRes.json();
    check("3.packs_list", packsRes.status === 200 && packs.packs.length === 2, JSON.stringify(packs));

    const st1Res = await fetch(`${baseUrl}/api/state?pack_id=${PRIMARY_PACK}&key=smoke`);
    const st1 = await st1Res.json();
    check("4.get_state_primary", st1Res.status === 200 && Boolean(st1.base_hash) && Boolean(st1Res.headers.get("etag")), "missing hash/etag");

    // Anonymous write blocked by DEMO_READ_ONLY=true (403)
    const anonPut = await fetch(`${baseUrl}/api/state?pack_id=${PRIMARY_PACK}&key=smoke`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", "If-Match": st1.etag },
      body: JSON.stringify({ pack_id: PRIMARY_PACK, key: "smoke", base_hash: st1.base_hash, state: { a: 1 } }),
    });
    check("5.demo_readonly_403", anonPut.status === 403, `status ${anonPut.status}`);

    // Tokenized write succeeds with OCC precondition
    const put1Res = await fetch(`${baseUrl}/api/state?pack_id=${PRIMARY_PACK}&key=smoke`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${WRITE_TOK}`, "If-Match": st1.etag },
      body: JSON.stringify({ pack_id: PRIMARY_PACK, key: "smoke", base_hash: st1.base_hash, state: { a: { x: 1, y: 2 }, b: "ok" } }),
    });
    const put1 = await put1Res.json();
    check("6.put_state_auth", put1Res.status === 200 && put1.version === 2, `status ${put1Res.status}`);

    // Reordered keys produce identical canonical base_hash
    const put2Res = await fetch(`${baseUrl}/api/state?pack_id=${PRIMARY_PACK}&key=smoke`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${WRITE_TOK}`, "If-Match": put1.etag },
      body: JSON.stringify({ pack_id: PRIMARY_PACK, key: "smoke", base_hash: put1.base_hash, state: { b: "ok", a: { y: 2, x: 1 } } }),
    });
    const put2 = await put2Res.json();
    check("7.canonical_hash_invariant", put2Res.status === 200 && put2.base_hash === put1.base_hash, `${put1.base_hash} vs ${put2.base_hash}`);

    // Concurrent / stale PUT returns 409 Conflict with staging_diff
    const confRes = await fetch(`${baseUrl}/api/state?pack_id=${PRIMARY_PACK}&key=smoke`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${WRITE_TOK}`, "If-Match": '"stale-etag"' },
      body: JSON.stringify({ pack_id: PRIMARY_PACK, key: "smoke", state: { b: "changed" } }),
    });
    const conf = await confRes.json();
    check("8.put_409_conflict", confRes.status === 409 && conf.staging_diff?.schema === "tracker-staging-diff-v1", `status ${confRes.status}`);

    // 1.5 MB soft cap returns 413
    const huge = "x".repeat(Math.floor(1.6 * 1024 * 1024));
    const bigRes = await fetch(`${baseUrl}/api/state?pack_id=${PRIMARY_PACK}&key=smoke`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${WRITE_TOK}` },
      body: JSON.stringify({ pack_id: PRIMARY_PACK, state: { big: huge } }),
    });
    check("9.payload_413_cap", bigRes.status === 413, `status ${bigRes.status}`);

    // Secondary pack switching & isolation
    const mtWpRes = await fetch(`${baseUrl}/api/work-packages?pack_id=${SECONDARY_PACK}`);
    const mtWp = await mtWpRes.json();
    check("10.mt_work_packages", mtWpRes.status === 200 && mtWp.pack_id === SECONDARY_PACK && mtWp.dag?.ok === true && mtWp.work_packages.some((w) => w.wp_uid === "WP-MT-CONVOY-SEMIANNUAL"), JSON.stringify(mtWp.dag));

    const mtRollRes = await fetch(`${baseUrl}/api/work-packages/rollup?pack_id=${SECONDARY_PACK}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ wp_uid: "WP-MT-CONVOY-SEMIANNUAL", scale_sites: 2 }),
    });
    const mtRoll = await mtRollRes.json();
    check("11.mt_wp_rollup_contention", mtRollRes.status === 200 && mtRoll.all_runs_summary.some((r) => r.contention_count > 0), JSON.stringify(mtRoll.all_runs_summary));

    const mtInvRes = await fetch(`${baseUrl}/api/inventory?pack_id=${SECONDARY_PACK}&filter=exceptions`);
    const mtInv = await mtInvRes.json();
    check("12.mt_inventory_612_exceptions", mtInvRes.status === 200 && mtInv.total_rows === 612 && mtInv.filtered_count > 0, `total=${mtInv.total_rows} exc=${mtInv.filtered_count}`);

    // Triage create & list (no seed resurrection when empty)
    const mtTriageEmptyRes = await fetch(`${baseUrl}/api/triage?pack_id=${SECONDARY_PACK}`);
    const mtTriageEmpty = await mtTriageEmptyRes.json();
    check("13.mt_triage_empty_no_seed_resurrection", mtTriageEmptyRes.status === 200 && mtTriageEmpty.count === 0, `count=${mtTriageEmpty.count}`);

    const mmpRes = await fetch(`${baseUrl}/api/mmp/tasks?pack_id=${SECONDARY_PACK}`);
    const mmp = await mmpRes.json();
    check("14.mt_mmp_tasks", mmpRes.status === 200 && mmp.count === 6, `count=${mmp.count}`);

    const icsRes = await fetch(`${baseUrl}/api/mmp/ics?pack_id=${SECONDARY_PACK}`);
    const ics = await icsRes.text();
    check("15.mt_mmp_ics", icsRes.status === 200 && ics.includes("BEGIN:VCALENDAR"), `status ${icsRes.status}`);

    const xlsxRes = await fetch(`${baseUrl}/api/export/xlsx?mode=ca&pack_id=${SECONDARY_PACK}`);
    const xlsxBuf = new Uint8Array(await xlsxRes.arrayBuffer());
    check("16.mt_export_xlsx", xlsxRes.status === 200 && xlsxBuf[0] === 0x50 && xlsxBuf[1] === 0x4b && xlsxBuf.byteLength > 10000, `bytes=${xlsxBuf.byteLength}`);

    // Demo reset guard
    const resetBad = await fetch(`${baseUrl}/api/demo/reset?pack_id=${SECONDARY_PACK}`, { method: "POST" });
    const resetGood = await fetch(`${baseUrl}/api/demo/reset?pack_id=${SECONDARY_PACK}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${RESET_TOK}` },
    });
    check("17.demo_reset_guard", resetBad.status === 403 && resetGood.status === 200, `bad=${resetBad.status} good=${resetGood.status}`);

    const aiRes = await fetch(`${baseUrl}/api/ai`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: "test" }),
    });
    check("18.ai_disabled_503", aiRes.status === 503, `status ${aiRes.status}`);

    // Zero-trust negative tests (CP016+)
    const missingOccRes = await fetch(`${baseUrl}/api/state?pack_id=${PRIMARY_PACK}&key=smoke`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${WRITE_TOK}` },
      body: JSON.stringify({ pack_id: PRIMARY_PACK, key: "smoke", state: { overwrite: true } }),
    });
    check("19.put_missing_occ_428", missingOccRes.status === 428, `status ${missingOccRes.status}`);

    const bogusPackRes = await fetch(`${baseUrl}/api/state?pack_id=bogus-tenant-probe`);
    check("20.unknown_pack_404", bogusPackRes.status === 404, `status ${bogusPackRes.status}`);

    const badTriageRes = await fetch(`${baseUrl}/api/triage?pack_id=${SECONDARY_PACK}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${WRITE_TOK}` },
      body: JSON.stringify({ summary: "Bad enum test", hold_type: "INVALID_TYPE" }),
    });
    check("21.triage_invalid_enum_400", badTriageRes.status === 400, `status ${badTriageRes.status}`);

    const goodTriageRes = await fetch(`${baseUrl}/api/triage?pack_id=${SECONDARY_PACK}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${WRITE_TOK}` },
      body: JSON.stringify({ summary: "Smoke hold", hold_type: "NMCM", severity: "P2_HIGH", status: "OPEN" }),
    });
    await fetch(`${baseUrl}/api/demo/reset?pack_id=${SECONDARY_PACK}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${RESET_TOK}` },
    });
    const postResetTriage = await (await fetch(`${baseUrl}/api/triage?pack_id=${SECONDARY_PACK}`)).json();
    check("22.triage_reset_no_resurrection", goodTriageRes.status === 201 && postResetTriage.count === 0, `create=${goodTriageRes.status} afterReset=${postResetTriage.count}`);

    record("node-api-smoke-22", true, `${passed}/${total} checks PASS`);
  } catch (err) {
    record("node-api-smoke-22", false, `${passed}/${total} passed before error: ${err.message}`);
  } finally {
    child.kill("SIGTERM");
    await sleep(150);
    rmSync(tmpDir, { recursive: true, force: true });
  }
}

// 1. Typecheck
runCmd("typecheck", process.execPath, [join(ROOT, "node_modules/typescript/bin/tsc"), "--noEmit"]);

// 2. Lint (includes server/src and api)
try {
  const lintArgs = [join(ROOT, "node_modules/eslint/bin/eslint.js"), "src", "server/src", "api", "tools", "build.mjs", "eslint.config.mjs", "-f", "json"];
  const raw = execFileSync(process.execPath, lintArgs, { cwd: ROOT, encoding: "utf8", maxBuffer: 20 * 1024 * 1024 });
  const parsed = JSON.parse(raw);
  const errs = parsed.reduce((s, f) => s + (f.errorCount || 0), 0);
  const warns = parsed.reduce((s, f) => s + (f.warningCount || 0), 0);
  record("lint", errs === 0 && warns === 0, `${errs} errors, ${warns} warnings (${parsed.length} files)`);
} catch (err) {
  let detail = err.message;
  try {
    const parsed = JSON.parse(err.stdout || "[]");
    const errs = parsed.reduce((s, f) => s + (f.errorCount || 0), 0);
    const warns = parsed.reduce((s, f) => s + (f.warningCount || 0), 0);
    const sample = parsed.flatMap((f) => f.messages.map((m) => `${f.filePath}:${m.line} ${m.ruleId} ${m.message}`)).slice(0, 5).join("; ");
    detail = `${errs} errors, ${warns} warnings - ${sample}`;
  } catch { /* keep err.message */ }
  record("lint", false, detail);
}

// 3. Offline build
const offOk = runCmd("build:offline", process.execPath, ["build.mjs", "--target=offline-file"]);

// 4. Offline tree-shake & hygiene scan (zero hosted/Postgres/Vercel/demo-token leaks!)
if (offOk) {
  const htmlPath = join(ROOT, "dist", "tracker-app.html");
  const size = statSync(htmlPath).size;
  const html = readFileSync(htmlPath, "utf8");
  const forbidden = [
    ["hosted-web", html.includes("hosted-web")],
    ["fetch(", html.includes("fetch(")],
    ["wave-a-schema", html.includes("wave-a-v1")],
    ["sql-wasm.wasm", html.includes("sql-wasm.wasm")],
    ["__API_BASE_URL__", html.includes("__API_BASE_URL__")],
    ["ENABLE_BYOK_AI", html.includes("ENABLE_BYOK_AI")],
    ["PostgresStateStore", html.includes("PostgresStateStore")],
    ["DATABASE_URL", html.includes("DATABASE_URL")],
    ["DEMO_WRITE_TOKEN", html.includes("DEMO_WRITE_TOKEN")],
    ["DEMO_RESET_TOKEN", html.includes("DEMO_RESET_TOKEN")],
    ["navigator.serviceWorker", html.includes("navigator.serviceWorker")],
    ["Access-Control-Allow-Origin: *", html.includes("Access-Control-Allow-Origin: *")],
    ["https://cdn.", html.includes("https://cdn.")],
    ["fonts.googleapis.com", html.includes("fonts.googleapis.com")],
    ["unpkg.com", html.includes("unpkg.com")],
    ["jsdelivr.net", html.includes("jsdelivr.net")],
    ["held-photo-230200", html.includes("230200")],
    ["held-photo-230217", html.includes("230217")],
    ["held-photo-230220", html.includes("230220")],
  ];
  const hits = forbidden.filter(([, hit]) => hit).map(([k]) => k);
  const sizeOk = size < 10_485_760;
  record(
    "offline-tree-shake-scan",
    sizeOk && hits.length === 0,
    `${size} B (<10 MiB: ${sizeOk}), forbidden hits: ${hits.length ? hits.join(", ") : "0"}`
  );
  record(
    "offline-document-budget",
    size <= 5_000_000,
    `${size} B against the single-file document budget of 5,000,000 B`
  );
}

// 5. Hosted build (document and registry only; payload objects
// stand in the object store from the M7 cutover, never in the
// deployment tree)
const hostedOk = runCmd("build:hosted", process.execPath, ["build.mjs", "--target=hosted-web"]);
if (hostedOk) {
  const okFiles =
    existsSync(join(ROOT, "dist-hosted", "tracker-app.html")) &&
    existsSync(join(ROOT, "dist-hosted", "index.html")) &&
    existsSync(join(ROOT, "dist-hosted", "packs", "registry.json"));
  record("hosted-artifacts", okFiles, okFiles ? "dist-hosted/{tracker-app,index}.html + packs/registry.json present (pack trees stand in no deployment; payloads ride the object store through the carriage index)" : "missing files");
  const hostedPacks = join(ROOT, "dist-hosted", "packs");
  const packTreeFiles = existsSync(hostedPacks)
    ? readdirSync(hostedPacks, { recursive: true }).map(String)
    : [];
  // The packs tree carries the registry and each pack's records
  // zip (the records line's transport, standing by design); a
  // bridge payload object stands at a content-addressed path
  // (<pack-id>/<2-hex>/<sha256>.<ext>) and convicts this record.
  const bridgeResidue = packTreeFiles.filter((n) =>
    /(^|\/)[0-9a-f]{2}\/[0-9a-f]{64}\.[a-z0-9]+$/.test(n.replace(/\\/g, "/"))
  );
  record("hosted-bridge-retired", bridgeResidue.length === 0, bridgeResidue.length === 0 ? "no bridge payload objects stand in the deployment; payloads ride the object store through the carriage index" : `bridge payload objects still stand in the deployment: ${bridgeResidue.slice(0, 5).join(", ")}`);
}

// 5b. Folder build (the standalone face's exploded layout: a thin
// index.html at the hosted document budget, per-destination chunks,
// the packs' data in data chunks beside the document, and the packs
// exploded in place with every payload at its content-addressed
// member path; no distribution zip stands in the folder)
const folderOk = runCmd("build:folder", process.execPath, ["build.mjs", "--target=standalone-folder"]);
if (folderOk) {
  const folderRoot = join(ROOT, "dist-folder");
  const indexSize = statSync(join(folderRoot, "index.html")).size;
  const registry = JSON.parse(readFileSync(join(folderRoot, "packs", "registry.json"), "utf8"));
  const problems = [];
  if (indexSize > 2_000_000) problems.push(`index.html ${indexSize} B over the 2,000,000 B document budget`);
  const dataChunks = readdirSync(join(folderRoot, "data")).filter((n) => n.endsWith(".js"));
  if (dataChunks.length === 0) problems.push("no data chunks beside index.html");
  const walkFiles = (dir) =>
    readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
      const p = join(dir, d.name);
      return d.isDirectory() ? walkFiles(p) : [p];
    });
  const zips = walkFiles(folderRoot).filter((p) => /(asset|records)-pack-.+\.zip$/.test(p));
  if (zips.length) problems.push(`${zips.length} distribution zips stand in the folder`);
  let payloads = 0;
  for (const entry of registry.packs) {
    if (!entry.has_asset_pack) continue;
    const indexPath = join(folderRoot, "packs", entry.pack_id, "asset-payloads.json");
    if (!existsSync(indexPath)) {
      problems.push(`${entry.pack_id}: no asset-payloads.json`);
      continue;
    }
    const index = JSON.parse(readFileSync(indexPath, "utf8"));
    for (const [key, served] of Object.entries(index.entries)) {
      payloads += 1;
      if (served.path !== `packs/${entry.pack_id}/assets/${key}`) {
        problems.push(`${entry.pack_id}: ${key} served at ${served.path}, not its member path`);
      } else if (!existsSync(join(folderRoot, served.path))) {
        problems.push(`${entry.pack_id}: ${key} member path missing on disk`);
      }
    }
  }
  record(
    "folder-layout",
    problems.length === 0,
    problems.length
      ? problems.slice(0, 6).join("; ")
      : `index.html ${indexSize} B (budget 2,000,000 B), ${dataChunks.length} data chunks, ${payloads} payloads at their member paths, no distribution zips`
  );
}

// 6. Server build
const srvOk = runCmd("build:server", "npm", ["run", "build:server"]);

// 7. Node API smoke (22/22 including zero-trust negative tests)
if (srvOk) {
  await runApiSmoke();
}

// 8. Workstate & UI kit
runCmd("test:workstate", process.execPath, ["tools/test-workstate.mjs"]);
runCmd("test:db", process.execPath, ["tools/test-db-inline.mjs"]);
runCmd("verify-ui-kit", process.execPath, ["scripts/verify-ui-kit.mjs"]);

// 9. Strict XML SVG validation + OBJ count on all packs/*/
const pyCheck = `
import sys, xml.etree.ElementTree as ET
from pathlib import Path
total_ok = True
msgs = []
for name, exp_svg, exp_obj in [(p.name, 0, 0) for p in sorted(Path("packs").iterdir()) if p.is_dir()]:
    p = Path("packs") / name
    svgs = sorted(p.rglob("*.svg"))
    objs = sorted(p.rglob("*.obj"))
    par12 = [str(x) for x in objs if "par-12" in x.name.lower() or "par12" in x.name.lower()]
    bad = []
    for s in svgs:
        try: ET.parse(s)
        except Exception as e: bad.append(f"{s}: {e}")
    msgs.append(f"{name}(svgs={len(svgs)} bad={len(bad)} objs={len(objs)} par12={len(par12)})")
    if bad or par12 or len(svgs) != exp_svg or len(objs) != exp_obj:
        total_ok = False
print(" ".join(msgs))
if not total_ok:
    sys.exit(1)
`;
try {
  const out = execFileSync("python3", ["-c", pyCheck], { cwd: ROOT, encoding: "utf8" }).trim();
  record("svg-strict-xml-both-packs", true, out);
} catch (err) {
  record("svg-strict-xml-both-packs", false, (err.stdout || err.stderr || err.message).trim());
}


// 10. In-repo CB-0 constraint scanner (strict exit code - NEVER swallowed)
try {
  const tmpScan = join(tmpdir(), `tracker-scan-${Date.now()}.json`);
  let cb0ExitCode = 0;
  try {
    execFileSync("python3", ["scripts/scan_primary_constraints.py", "--target", ".", "--label", "checkpoint-017", "--out-json", tmpScan], {
      cwd: ROOT,
      encoding: "utf8",
      stdio: "pipe",
    });
  } catch (scanErr) {
    cb0ExitCode = typeof scanErr.status === "number" ? scanErr.status : 1;
  }
  const scan = JSON.parse(readFileSync(tmpScan, "utf8"));
  rmSync(tmpScan, { force: true });
  const requiredPass = [
    "zero_sql_boundary",
    "file_sw_prohibition",
    "zero_network_dist",
    "a11y_static_html",
    "security_and_literals",
    "bash_script_hygiene",
    "svg_xml_validity",
    "zero_ai_no_endpoint",
    "three_layer_bleed",
    "corpus_photo_stand_in",
    "corpus_media_mappings",
  ];
  const failedCore = requiredPass.filter((k) => scan.checks?.[k]?.status !== "PASS");
  const ok = cb0ExitCode === 0 && failedCore.length === 0;
  record(
    "cb0-constraint-scanner",
    ok,
    `exit ${cb0ExitCode}; ${scan.summary?.checks_passed ?? 0}/${scan.summary?.checks_total ?? 0} total PASS; core ${requiredPass.length - failedCore.length}/${requiredPass.length} PASS` +
      (failedCore.length ? ` (failed: ${failedCore.join(", ")})` : "")
  );
} catch (err) {
  record("cb0-constraint-scanner", false, err.message);
}

const failed = results.filter((r) => !r.ok);
console.log(`\nSummary: ${results.length - failed.length}/${results.length} gates PASS`);
if (failed.length > 0) process.exit(1);
