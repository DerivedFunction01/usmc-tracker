/**
 * The round-trip proof (STATIC-DEPLOYMENT.md, MVP proof points
 * 1-6), driven in a headless Chromium from this machine.
 *
 * The harness pages open the artifact from file:// with no
 * server. The driver script fetches the pack files sitting
 * beside the page (the harness runs Chromium with file access
 * enabled for the driver's sake only; the app itself makes no
 * fetch of any kind, which the artifact content scan and the
 * standalone render check establish) and hands the bytes to the
 * app's own API, the same code paths the file pickers call.
 * Exported packs ride back inside the results block. Results are
 * collected over the DevTools protocol in real time; each phase
 * is a separate browser process, so phase 2 is a genuinely fresh
 * browser state.
 *
 *   phase 1: import the records pack and the asset pack; verify
 *   integrity against the manifests; render the served
 *   derivations; resolve a plate image from the cached assets;
 *   close a count session with one variance; attach a
 *   photograph; export the records pack and the asset-delta
 *   pack.
 *   scan: the exported records pack's entries are the database
 *   and its manifest only; the asset-delta pack carries exactly
 *   the new photo's two payloads.
 *   phase 2: a fresh browser process imports the exported
 *   records pack, the original asset pack, and the delta pack,
 *   and shows the closed session, its adjustment, and the photo
 *   record standing.
 *
 *   node tools/roundtrip.mjs --population eaf
 */
import { spawn } from "node:child_process";
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { unzipSync } from "fflate";

const HERE = dirname(fileURLToPath(import.meta.url));
const STATIC = join(HERE, "..");
const SHELL = join(homedir(),
  ".cache/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-linux64/chrome-headless-shell");

const population = process.argv.includes("--population")
  ? process.argv[process.argv.indexOf("--population") + 1]
  : "eaf";
const work = join("/tmp", `roundtrip-${population}`);
mkdirSync(work, { recursive: true });

const appHtml = readFileSync(join(STATIC, "dist", "tracker-app.html"), "utf-8");
const assetPack = readFileSync(join(STATIC, "packs", population, `asset-pack-${population}.zip`));
copyFileSync(join(STATIC, "packs", population, `records-pack-${population}.zip`), join(work, "records.zip"));
copyFileSync(join(STATIC, "packs", population, `asset-pack-${population}.zip`), join(work, "assets.zip"));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function runPhase(html, name, port) {
  const page = join(work, name);
  writeFileSync(page, html);
  const proc = spawn(SHELL, [
    "--headless", "--disable-gpu", "--no-sandbox", "--allow-file-access-from-files",
    `--remote-debugging-port=${port}`, "--remote-debugging-address=127.0.0.1",
    `file://${page}`,
  ], { stdio: "ignore" });
  try {
    let wsUrl = null;
    for (let i = 0; i < 100 && !wsUrl; i++) {
      try {
        const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
        const target = targets.find((t) => t.type === "page");
        if (target) wsUrl = target.webSocketDebuggerUrl;
      } catch { /* not up yet */ }
      if (!wsUrl) await sleep(200);
    }
    if (!wsUrl) throw new Error(`${name}: DevTools endpoint did not come up`);
    const ws = new WebSocket(wsUrl);
    await new Promise((resolve, reject) => {
      ws.onopen = resolve;
      ws.onerror = reject;
    });
    let seq = 0;
    const pending = new Map();
    ws.onmessage = (event) => {
      const message = JSON.parse(String(event.data));
      if (message.id && pending.has(message.id)) {
        pending.get(message.id)(message);
        pending.delete(message.id);
      }
    };
    const evaluate = (expression) => new Promise((resolve) => {
      const id = ++seq;
      pending.set(id, resolve);
      ws.send(JSON.stringify({
        id, method: "Runtime.evaluate",
        params: { expression, returnByValue: true },
      }));
    });
    const deadline = Date.now() + 120000;
    while (Date.now() < deadline) {
      const response = await evaluate(
        "(() => { const el = document.getElementById('rt-results'); " +
        "return el ? el.textContent : null; })()");
      const value = response.result?.result?.value;
      if (value) return JSON.parse(value);
      await sleep(300);
    }
    throw new Error(`${name}: no results block after 120 s`);
  } finally {
    proc.kill("SIGKILL");
  }
}

const DRIVER_PREAMBLE = `
const fetchBytes = async (name) => new Uint8Array(await (await fetch(name)).arrayBuffer());
const bytesToB64 = (bytes) => {
  let out = "";
  for (let i = 0; i < bytes.length; i += 0x8000) {
    out += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(out);
};
const results = { population: "${population}", checks: [] };
const check = (name, ok, detail) => {
  results.checks.push({ name, ok: !!ok, detail: String(detail ?? "") });
  if (!ok) results.failed = true;
};
const finish = () => {
  const pre = document.createElement("pre");
  pre.id = "rt-results";
  pre.textContent = JSON.stringify(results);
  document.body.appendChild(pre);
  document.title = "RT-DONE";
};
const waitForApi = async () => {
  for (let i = 0; i < 200; i++) {
    if (window.TrackerApp) return window.TrackerApp;
    await new Promise((r) => setTimeout(r, 50));
  }
  throw new Error("TrackerApp did not appear");
};
const findScope = (api) => {
  const locations = api.query("SELECT id FROM locations ORDER BY id");
  for (const loc of locations) {
    const rows = api.query(
      "WITH RECURSIVE sub(id) AS (SELECT id FROM locations WHERE id = ? " +
      "UNION ALL SELECT l.id FROM locations l JOIN sub ON l.parent_id = sub.id) " +
      "SELECT COUNT(*) AS n FROM items WHERE location_id IN (SELECT id FROM sub)",
      [loc.id]);
    if (rows[0].n >= 2 && rows[0].n <= 20) return { id: loc.id, count: rows[0].n };
  }
  return null;
};
`;

const phase1 = appHtml.replace("</body>", `<script>
${DRIVER_PREAMBLE}
(async () => {
  try {
    const api = await waitForApi();
    await api.init();
    results.storageForm = api.store.storageForm;
    check("proof 1: artifact runs from file:// with no server and no hosting", true,
      navigator.userAgent);
    const r1 = await api.loadRecordsPack(await fetchBytes("records.zip"));
    check("proof 2: records pack imports, database hash verified against its manifest",
      true, r1.detail);
    results.starterPackId = api.store.packId;
    const missingBefore = await api.missingAssets();
    results.missingBeforeAssets = missingBefore.length;
    const r2 = await api.loadAssetPack(await fetchBytes("assets.zip"));
    check("proof 2: asset pack imports, every payload hash verified", true, r2.detail);
    const missingAfter = await api.missingAssets();
    check("proof 2: every required asset held after the asset import",
      missingAfter.length === 0, missingAfter.length + " missing");
    const shortfalls = api.served("shortfalls");
    check("proof 3: served derivations readable in-browser",
      !!shortfalls && typeof shortfalls.computed_total === "number",
      "computed_total=" + (shortfalls && shortfalls.computed_total));
    const plates = api.query("SELECT id FROM plates ORDER BY id");
    let imagePlate = null;
    for (const p of plates) {
      if (await api.plateImageUrl(p.id)) { imagePlate = p.id; break; }
    }
    results.plateWithImage = imagePlate;
    check("proof 3: a plate image resolves from the cached asset set (where the population holds one)",
      "${population}" === "eaf" ? !!imagePlate : true, String(imagePlate));
    const scope = findScope(api);
    check("proof 4: count scope found", !!scope, scope && (scope.id + " with " + scope.count + " items"));
    const sessionId = api.openCountSession({ locationId: scope.id }, "roundtrip", "sighted");
    results.sessionId = sessionId;
    const lines = api.query(
      "SELECT item_id, expected_qty FROM count_lines WHERE session_id = ? ORDER BY position",
      [sessionId]);
    check("proof 4: session lines generated from the scope at opening",
      lines.length === scope.count, lines.length + " lines");
    api.setCountLine(sessionId, lines[0].item_id, lines[0].expected_qty ?? 1, "found");
    // A variance adjustment arises only where the register states
    // an expected quantity (the EAF scope carries them; the Motor
    // Transport sources state none, so its close records counted
    // quantities and the unexpected line instead).
    const varianceLine = lines.find((l) => l.expected_qty !== null && l.item_id !== lines[0].item_id);
    if (varianceLine) {
      api.setCountLine(sessionId, varianceLine.item_id, varianceLine.expected_qty + 1, "found");
    }
    const outside = api.query(
      "SELECT id FROM items WHERE id NOT IN (SELECT item_id FROM count_lines WHERE session_id = ?) ORDER BY id LIMIT 1",
      [sessionId]);
    api.addUnexpectedLine(sessionId, outside[0].id, 3);
    const summary = api.closeCountSession(sessionId, "roundtrip", "round-trip proof count");
    results.closeSummary = summary;
    check("proof 4: count session closed; variance adjustments match the stated expectations",
      summary.variances === (varianceLine ? 1 : 0) && summary.unexpected === 1,
      JSON.stringify(summary));
    const png = Uint8Array.from(atob("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="), (c) => c.charCodeAt(0));
    const assetId = await api.attachPhoto(lines[0].item_id, png, "roundtrip.png",
      "image/png", "round-trip proof photo");
    results.attachedAsset = assetId;
    check("proof 4: a photograph attaches as an original plus a display rendition",
      /^AST-/.test(assetId), assetId);
    const exported = await api.exportRecordsPack("roundtrip");
    results.exportedPackId = exported.manifest.pack_id;
    results.exportedParent = exported.manifest.parent_pack_id;
    results.exportedBytes = exported.bytes.length;
    results.exportRecordsB64 = bytesToB64(exported.bytes);
    const delta = await api.exportAssetDelta("roundtrip");
    results.deltaBytes = delta ? delta.length : 0;
    results.exportDeltaB64 = delta ? bytesToB64(delta) : "";
    check("proof 5: records pack exported; asset-delta pack produced for the new photo",
      !!delta && delta.length > 0, results.deltaBytes + " delta bytes");
    const info = api.workingStateInfo();
    results.workingState = {
      form: info.form,
      selection: info.selection,
      sentinelPack: info.sentinel && info.sentinel.packId,
      lastExport: info.sentinel && info.sentinel.lastExportPackId,
      dirty: info.sentinel && info.sentinel.dirty,
      persisted: info.report.persisted,
      usageBytes: info.report.usageBytes,
    };
    check("storage: the working-state composite records its member selection",
      !!info.selection && typeof info.selection.selected === "string" &&
        info.selection.attempts.length >= 1 &&
        info.selection.attempts.every((a) => a.ok || a.reason),
      JSON.stringify(info.selection));
    check("storage: working state written back with its sentinel; the export ledger stands",
      info.sentinel && info.sentinel.lastExportPackId === exported.manifest.pack_id &&
        info.sentinel.dirty === false,
      JSON.stringify(results.workingState));
  } catch (err) {
    results.failed = true;
    results.error = String((err && err.stack) || err);
  }
  finish();
})();
</script></body>`);

const phase1Results = await runPhase(phase1, "phase1.html", 9341);
console.log(JSON.stringify({ ...phase1Results, exportRecordsB64: undefined, exportDeltaB64: undefined }, null, 1));
if (phase1Results.failed) {
  console.error("PHASE 1 FAILED");
  process.exit(1);
}

const exportedRecords = Buffer.from(phase1Results.exportRecordsB64, "base64");
const exportedDelta = phase1Results.exportDeltaB64
  ? Buffer.from(phase1Results.exportDeltaB64, "base64") : null;
writeFileSync(join(work, "exported-records.zip"), exportedRecords);
if (exportedDelta) writeFileSync(join(work, "exported-delta.zip"), exportedDelta);

const exportedNames = Object.keys(unzipSync(new Uint8Array(exportedRecords))).sort();
console.log("exported records pack entries:", exportedNames.join(", "));
if (JSON.stringify(exportedNames) !== JSON.stringify(["records-manifest.json", "tracker.db"])) {
  console.error("RECORDS EXPORT SCAN FAILED: asset payloads or unexpected entries present");
  process.exit(1);
}
if (exportedDelta) {
  const deltaNames = Object.keys(unzipSync(new Uint8Array(exportedDelta))).sort();
  console.log("asset-delta pack entries:", deltaNames.join(", "));
  const payloadEntries = deltaNames.filter((n) => n.startsWith("assets/") && n !== "assets-manifest.json");
  if (payloadEntries.length !== 2) {
    console.error("ASSET-DELTA SCAN FAILED: expected exactly the original and its rendition");
    process.exit(1);
  }
}

const phase2 = appHtml.replace("</body>", `<script>
${DRIVER_PREAMBLE}
(async () => {
  try {
    const api = await waitForApi();
    await api.init();
    const r = await api.loadRecordsPack(await fetchBytes("exported-records.zip"));
    check("proof 6: the exported records pack imports in a fresh browser state", true, r.detail);
    results.lineage = api.store.manifest.lineage;
    check("proof 6: lineage names the starter pack as the parent",
      api.store.manifest.lineage.includes("${phase1Results.starterPackId}"),
      api.store.manifest.lineage.map((x) => x.slice(0, 12)).join(" -> "));
    const assetReport = await api.loadAssetPack(await fetchBytes("assets.zip"));
    check("proof 6: the original asset pack supplies its payloads, untouched", true,
      assetReport.detail);
    ${exportedDelta ? `const d = await api.loadAssetPack(await fetchBytes("exported-delta.zip"));
    check("proof 6: the asset-delta pack imports", true, d.detail);` : ""}
    const sessions = api.query(
      "SELECT id, state FROM count_sessions WHERE counter = 'roundtrip' AND state = 'closed'");
    check("proof 6: the closed session stands after the round trip", sessions.length === 1,
      JSON.stringify(sessions));
    const sessionId = sessions[0].id;
    results.sessionId = sessionId;
    const adjustments = api.query(
      "SELECT COUNT(*) AS n FROM count_adjustments WHERE session_id = ?", [sessionId]);
    check("proof 6: the variance adjustments stand",
      adjustments[0].n === ${phase1Results.closeSummary.variances},
      adjustments[0].n + " adjustment(s)");
    const unexpected = api.query(
      "SELECT COUNT(*) AS n FROM count_lines WHERE session_id = ? AND scan_state = 'unexpected'",
      [sessionId]);
    check("proof 6: the unexpected line stands", unexpected[0].n === 1,
      unexpected[0].n + " unexpected line(s)");
    const photo = api.query("SELECT id FROM assets WHERE original_filename = 'roundtrip.png'");
    check("proof 6: the attached photo's asset record stands", photo.length === 1,
      JSON.stringify(photo));
    const missing = await api.missingAssets();
    check("proof 6: no required payload is missing", missing.length === 0,
      missing.length + " missing");
    const info2 = api.workingStateInfo();
    check("proof 6: the sentinel in the fresh state names the exported pack",
      info2.sentinel && info2.sentinel.packId === "${phase1Results.exportedPackId}",
      info2.sentinel && info2.sentinel.packId);
  } catch (err) {
    results.failed = true;
    results.error = String((err && err.stack) || err);
  }
  finish();
})();
</script></body>`);

const phase2Results = await runPhase(phase2, "phase2.html", 9342);
console.log(JSON.stringify(phase2Results, null, 1));
if (phase2Results.failed) {
  console.error("PHASE 2 FAILED");
  process.exit(1);
}
console.log(`ROUND TRIP CLOSED for population ${population}: ` +
  `session ${phase2Results.sessionId} stands in a fresh browser state; ` +
  `the asset pack was supplied as issued (${assetPack.length} bytes) and never re-exported.`);
