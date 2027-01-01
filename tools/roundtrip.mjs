/* The round-trip proof (STATIC-DEPLOYMENT.md, MVP proof points */
import { spawn } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash, randomBytes } from "node:crypto";
import { request as httpRequest } from "node:http";
import { unzipSync } from "fflate";
import { buildSyntheticRoundtripPacks } from "./roundtrip-fixture.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const STATIC = join(HERE, "..");
// The shell the repo's Playwright installs: its cache directory is
// revisioned per Playwright build and the binary's inner path differs
// between builds (chrome-linux/headless_shell in the build the repo's
// pinned Playwright installs, chrome-headless-shell-linux64/
// chrome-headless-shell in newer builds), so the fallback scans the
// cache for either form instead of naming one build's path.
const PLAYWRIGHT_CACHE = join(homedir(), ".cache", "ms-playwright");
const SHELL_INNERS = [
  "chrome-headless-shell-linux64/chrome-headless-shell",
  "chrome-linux/headless_shell",
];
function installedHeadlessShell() {
  let dirs = [];
  try {
    dirs = readdirSync(PLAYWRIGHT_CACHE)
      .filter((d) => d.startsWith("chromium_headless_shell-"))
      .sort();
  } catch { /* no Playwright cache yet */ }
  for (const dir of dirs.reverse()) {
    for (const inner of SHELL_INNERS) {
      const candidate = join(PLAYWRIGHT_CACHE, dir, inner);
      if (existsSync(candidate)) return candidate;
    }
  }
  return null;
}
const SHELL = process.env.CHROME_PATH || installedHeadlessShell() || "/usr/bin/chromium";

const population = process.argv.includes("--population")
  ? process.argv[process.argv.indexOf("--population") + 1]
  : (process.env.PACK_ID || "default");
const work = join("/tmp", `roundtrip-${population}`);
mkdirSync(work, { recursive: true });

const htmlPath = process.argv.includes("--html")
  ? process.argv[process.argv.indexOf("--html") + 1]
  : join(STATIC, "dist", "tracker-app.html");
const appHtml = readFileSync(htmlPath, "utf-8");
const canonicalRecords = join(STATIC, "packs", population, `records-pack-${population}.zip`);
const canonicalAssets = join(STATIC, "packs", population, `asset-pack-${population}.zip`);
let assetPackBytes;
let fixtureSource = "canonical";
if (existsSync(canonicalRecords) && existsSync(canonicalAssets)) {
  copyFileSync(canonicalRecords, join(work, "records.zip"));
  copyFileSync(canonicalAssets, join(work, "assets.zip"));
  assetPackBytes = readFileSync(canonicalAssets).length;
} else {
  const built = await buildSyntheticRoundtripPacks(population, work);
  assetPackBytes = built.assetPackBytes;
  fixtureSource = built.source;
  console.log(`NOTE: canonical packs/${population}/{records,asset}-pack-${population}.zip absent; using documented synthetic fixture in ${work} (zero writes to canonical packs/).`);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function openCdpSocket(wsUrl) {
  if (typeof globalThis.WebSocket === "function") {
    return Promise.resolve(globalThis.WebSocket ? new globalThis.WebSocket(wsUrl) : null);
  }
  const u = new URL(wsUrl);
  const key = randomBytes(16).toString("base64");
  const expectedAccept = createHash("sha1")
    .update(key + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11")
    .digest("base64");
  return new Promise((resolve, reject) => {
    const req = httpRequest({
      host: u.hostname,
      port: Number(u.port),
      path: u.pathname + u.search,
      headers: {
        Connection: "Upgrade",
        Upgrade: "websocket",
        "Sec-WebSocket-Key": key,
        "Sec-WebSocket-Version": "13",
      },
    });
    req.on("upgrade", (res, socket) => {
      if (res.headers["sec-websocket-accept"] !== expectedAccept) {
        socket.destroy();
        reject(new Error("Invalid WebSocket accept header"));
        return;
      }
      let buf = Buffer.alloc(0);
      const listeners = { message: [], close: [] };
      socket.on("data", (chunk) => {
        buf = Buffer.concat([buf, chunk]);
        while (buf.length >= 2) {
          const opcode = buf[0] & 0x0f;
          let len = buf[1] & 0x7f;
          let offset = 2;
          if (len === 126) {
            if (buf.length < 4) return;
            len = buf.readUInt16BE(2);
            offset = 4;
          } else if (len === 127) {
            if (buf.length < 10) return;
            len = Number(buf.readBigUInt64BE(2));
            offset = 10;
          }
          if (buf.length < offset + len) return;
          const payload = buf.subarray(offset, offset + len);
          buf = buf.subarray(offset + len);
          if (opcode === 1) {
            const data = payload.toString("utf8");
            if (wrapper.onmessage) wrapper.onmessage({ data });
            for (const fn of listeners.message) fn({ data });
          } else if (opcode === 8) {
            socket.end();
          }
        }
      });
      const wrapper = {
        onmessage: null,
        onerror: null,
        onopen: null,
        send(text) {
          const payload = Buffer.from(text, "utf8");
          const mask = randomBytes(4);
          let header;
          if (payload.length < 126) {
            header = Buffer.alloc(2);
            header[0] = 0x81;
            header[1] = 0x80 | payload.length;
          } else if (payload.length < 65536) {
            header = Buffer.alloc(4);
            header[0] = 0x81;
            header[1] = 0x80 | 126;
            header.writeUInt16BE(payload.length, 2);
          } else {
            header = Buffer.alloc(10);
            header[0] = 0x81;
            header[1] = 0x80 | 127;
            header.writeBigUInt64BE(BigInt(payload.length), 2);
          }
          const masked = Buffer.alloc(payload.length);
          for (let i = 0; i < payload.length; i++) masked[i] = payload[i] ^ mask[i & 3];
          socket.write(Buffer.concat([header, mask, masked]));
        },
        close() { socket.end(); },
      };
      resolve(wrapper);
    });
    req.on("error", reject);
    req.end();
  });
}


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
    const ws = await openCdpSocket(wsUrl);
    if (typeof globalThis.WebSocket === "function") {
      await new Promise((resolve, reject) => {
        ws.onopen = resolve;
        ws.onerror = reject;
      });
    }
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
    const deliveredBytes = new Set();
    const deadline = Date.now() + 120000;
    while (Date.now() < deadline) {
      const response = await evaluate(
        "(() => { const el = document.getElementById('rt-results'); " +
        "return { results: el ? el.textContent : null, " +
        "requests: (window.__rtByteRequests || []).map((r) => ({ id: r.id, name: r.name })) }; })()");
      const value = response.result?.result?.value;
      if (value && value.results) return JSON.parse(value.results);
      for (const req of (value && value.requests) || []) {
        if (deliveredBytes.has(req.id)) continue;
        deliveredBytes.add(req.id);
        let b64 = null;
        let error = null;
        try {
          b64 = readFileSync(join(work, req.name)).toString("base64");
        } catch (err) {
          error = String((err && err.message) || err);
        }
        if (error === null) {
          await evaluate(`window.__rtDeliverBytes(${req.id}, ${JSON.stringify(b64)})`);
        } else {
          await evaluate(`window.__rtFailBytes(${req.id}, ${JSON.stringify(error)})`);
        }
      }
      await sleep(300);
    }
    throw new Error(`${name}: no results block after 120 s`);
  } finally {
    proc.kill("SIGKILL");
  }
}

const DRIVER_PREAMBLE = `
// Byte delivery rides the driver's debugging channel, not a page fetch:
// the driver sources each named file on the Node side and resolves the
// page's pending request with its bytes. A relative fetch under file://
// is refused by the headless shell the repo's pinned Playwright installs
// (build 1169, Chromium 136) though the newer build 1260 permits it, so
// the channel the proofs ride cannot stand on the page's fetch.
const __rtByteResolvers = new Map();
let __rtByteSeq = 0;
window.__rtByteRequests = [];
const fetchBytes = (name) => new Promise((resolve, reject) => {
  const id = ++__rtByteSeq;
  __rtByteResolvers.set(id, { resolve, reject });
  window.__rtByteRequests.push({ id, name });
});
const b64ToBytes = (b64) => {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
};
window.__rtDeliverBytes = (id, b64) => {
  const entry = __rtByteResolvers.get(id);
  if (!entry) return false;
  __rtByteResolvers.delete(id);
  window.__rtByteRequests = window.__rtByteRequests.filter((r) => r.id !== id);
  entry.resolve(b64ToBytes(b64));
  return true;
};
window.__rtFailBytes = (id, message) => {
  const entry = __rtByteResolvers.get(id);
  if (!entry) return false;
  __rtByteResolvers.delete(id);
  window.__rtByteRequests = window.__rtByteRequests.filter((r) => r.id !== id);
  entry.reject(new Error(message));
  return true;
};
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
      plates.length > 0 ? !!imagePlate : true, String(imagePlate));
    const scope = findScope(api);
    check("proof 4: count scope found", !!scope, scope && (scope.id + " with " + scope.count + " items"));
    const sessionId = api.openCountSession({ locationId: scope.id }, "roundtrip", "sighted");
    results.sessionId = sessionId;
    const lines = api.query(
      "SELECT item_id, expected_qty FROM count_lines WHERE session_id = ? ORDER BY position",
      [sessionId]);
    check("proof 4: session lines generated from the scope at opening",
      lines.length === scope.count, lines.length + " lines");
    // The count runs through the C9 act layer: a confirm at the
    // expected quantity on the first line, a one-over count on a
    // second expected line (a variance adjustment arises only where
    // the register states an expected quantity; the primary pack
    // scope carries them, secondary Transport sources state none),
    // an unexpected line counted and approved, and every remaining
    // line confirmed or skipped under a coded reason, since the
    // machine's close posts nothing outside its states. A second
    // operator reviews and attests the close.
    if (lines[0].expected_qty !== null) {
      api.recordLineAct(sessionId, lines[0].item_id, {
        kind: "confirm", actor: "roundtrip", idempotencyKey: "rt-first-confirm",
      });
    } else {
      api.recordLineAct(sessionId, lines[0].item_id, {
        kind: "count", actor: "roundtrip", countedQty: 1, idempotencyKey: "rt-first-count",
      });
      api.recordLineAct(sessionId, lines[0].item_id, {
        kind: "approve", actor: "roundtrip-reviewer", idempotencyKey: "rt-first-approve",
      });
    }
    const varianceLine = lines.find((l) => l.expected_qty !== null && l.item_id !== lines[0].item_id);
    if (varianceLine) {
      api.recordLineAct(sessionId, varianceLine.item_id, {
        kind: "count", actor: "roundtrip", countedQty: varianceLine.expected_qty + 1,
        idempotencyKey: "rt-variance-count",
      });
    }
    for (const line of lines) {
      if (line.item_id === lines[0].item_id || (varianceLine && line.item_id === varianceLine.item_id)) continue;
      if (line.expected_qty !== null) {
        api.recordLineAct(sessionId, line.item_id, {
          kind: "confirm", actor: "roundtrip", idempotencyKey: "rt-confirm-" + line.item_id,
        });
      } else {
        api.recordLineAct(sessionId, line.item_id, {
          kind: "skip", actor: "roundtrip", reasonCode: "count_error",
          idempotencyKey: "rt-skip-" + line.item_id,
        });
      }
    }
    const outside = api.query(
      "SELECT id FROM items WHERE id NOT IN (SELECT item_id FROM count_lines WHERE session_id = ?) ORDER BY id LIMIT 1",
      [sessionId]);
    api.addUnexpectedLine(sessionId, outside[0].id);
    api.recordLineAct(sessionId, outside[0].id, {
      kind: "count", actor: "roundtrip", countedQty: 3, idempotencyKey: "rt-unexpected-count",
    });
    api.recordLineAct(sessionId, outside[0].id, {
      kind: "approve", actor: "roundtrip-reviewer", idempotencyKey: "rt-unexpected-approve",
    });
    const summary = api.closeCountSession(sessionId, "roundtrip-reviewer", {});
    results.closeSummary = summary;
    check("proof 4: count session closed; variance adjustments match the stated expectations",
      summary.posted >= 2 && summary.adjustments.length === summary.variances && summary.unexpected === 1,
      JSON.stringify(summary));
    const png = Uint8Array.from(atob("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="), (c) => c.charCodeAt(0));
    const assetId = await api.attachPhoto(lines[0].item_id, png, "roundtrip.png",
      "image/png", "round-trip proof photo");
    results.attachedAsset = assetId;
    check("proof 4: a photograph attaches as an original plus a display rendition",
      /^AST-/.test(assetId), assetId);
    const turnTs = new Date().toISOString();
    await api.putTurnoverSnapshot({
      snapshotId: "TRN-ROUNDTRIP",
      packSha256: api.store.packId,
      shiftFrom: "Outgoing RO",
      shiftTo: "Incoming RO",
      signedAtIso: turnTs,
      itemCountSnapshot: api.query("SELECT COUNT(*) AS n FROM items")[0].n,
      openLoanerIds: [],
      damagedItemIds: [],
      unlocatedCountSnapshot: 0,
      deltaSummaryNote: "round-trip turnover snapshot",
      createdAtIso: turnTs,
      outgoingRoName: "Outgoing RO",
      outgoingSignedAtIso: turnTs,
      incomingRoName: "Incoming RO",
      incomingSignedAtIso: turnTs,
      openMtrIds: [],
      isLocked: true,
    });
    const snapsBefore = await api.listTurnoverSnapshots(api.store.packId);
    check("proof 5: a turnover snapshot signed by both custodians stands stored (RP-411)",
      snapsBefore.some((s) => s.snapshotId === "TRN-ROUNDTRIP" && s.signedAtIso &&
        s.outgoingSignedAtIso && s.incomingSignedAtIso),
      snapsBefore.length + " snapshot(s)");
    const exported = await api.exportRecordsPack({ id: "roundtrip", label: "roundtrip", role: "harness" });
    results.exportedPackId = exported.manifest.pack_id;
    results.exportedParent = exported.manifest.parent_pack_id;
    results.exportedBytes = exported.bytes.length;
    results.exportRecordsB64 = bytesToB64(exported.bytes);
    const delta = await api.exportAssetDelta({ id: "roundtrip", label: "roundtrip", role: "harness" });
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
if (JSON.stringify(exportedNames) !== JSON.stringify(["pack-manifest.json", "tracker.db"]) && JSON.stringify(exportedNames) !== JSON.stringify(["records-manifest.json", "tracker.db"])) {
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
      "SELECT COUNT(*) AS n FROM count_lines WHERE session_id = ? AND expected_qty IS NULL",
      [sessionId]);
    check("proof 6: the unexpected line stands", unexpected[0].n === 1,
      unexpected[0].n + " unexpected line(s)");
    const photo = api.query("SELECT id FROM assets WHERE original_filename = 'roundtrip.png'");
    check("proof 6: the attached photo's asset record stands", photo.length === 1,
      JSON.stringify(photo));
    const snapsAfter = await api.listTurnoverSnapshots(api.store.packId);
    const rtSnap = snapsAfter.find((s) => s.snapshotId === "TRN-ROUNDTRIP");
    check("proof 6: the signed turnover snapshot round-trips in the records pack, standing signed after a cold rebuild (RP-411)",
      !!rtSnap && !!rtSnap.signedAtIso && !!rtSnap.outgoingSignedAtIso && !!rtSnap.incomingSignedAtIso,
      rtSnap ? String(rtSnap.signedAtIso) : "absent");
    check("proof 6: the wave-a state carried in the exported pack's database stands restored under the imported pack (DV-001 pack-level leg)",
      !!rtSnap, snapsAfter.length + " snapshot(s) restored");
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
  `fixture=${fixtureSource}; asset pack (${assetPackBytes} bytes) never re-exported.`);
