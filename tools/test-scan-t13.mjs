/**
 * T13 Scan-to-Run trace harness (rebase plan step 6, wave 5,
 * lane B5): the theme's six priced checks exercised directly
 * against both populations' re-grounded data, in the loop's
 * standing form (per population: checks with pass/fail
 * counts). The acts and standings follow the round 12 lane
 * L12.6 traced runs, as graded CONTINUE at C12 (keeps
 * K12.6a–e; all priced checks PASS) with divergences D1 (the
 * fork's attach arm is a working-state attachment, not a
 * served register act; at this re-land it stands as persisted
 * capture through the sanctioned path) and D2 (the Motor
 * Transport etched control number equals its register key)
 * accepted as declared and carried here in their accepted
 * forms, restated on the core module's face.
 *
 * Grounding: every fixture fact the register serves
 * (identifiers, names, part numbers, NSNs, provenance,
 * places through the register's locations table, required
 * quantities, and the etched control numbers the register's
 * identity layer assigns) is asserted against the registers
 * of record — the EAF register at
 * ~/workspace/eaf-inventory-tracker/fixtures/register/
 * (overridable with EAF_REGISTER_DIR) and the Motor
 * Transport register at
 * ~/workspace/eaf-inventory-tracker/samples/motor-transport/register/.
 * The registers win: a disagreement fails the grounding
 * check.
 *
 * Acts are performed through the core scan acts only, and
 * every scan record is persisted through the persistence
 * contract's sanctioned path (persistScan ->
 * saveThroughAdapter) against GC4's offline StorageAdapter,
 * then read back whole; the closed work read back at the
 * item's next opening reads the restored record, not session
 * memory.
 *
 *   node tools/test-scan-t13.mjs
 */
import { build } from "esbuild";
import { existsSync, mkdtempSync, readFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const outDir = mkdtempSync(join(tmpdir(), "scan-t13-"));

async function bundle(entry, name) {
  const out = join(outDir, name);
  await build({
    entryPoints: [join(ROOT, entry)],
    bundle: true, format: "esm", platform: "neutral", outfile: out, logLevel: "silent",
  });
  return import(pathToFileURL(out).href);
}

const sc = await bundle("src/core/scan/scan.ts", "scan.mjs");
const persist = await bundle("src/core/contracts/persistence.ts", "persistence.mjs");
const storageMod = await bundle("src/adapters/offline-file/storage.ts", "storage.mjs");

function parseCsv(text) {
  const rows = [];
  let row = [], field = "", inQ = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQ) {
      if (ch === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; } else inQ = false;
      } else field += ch;
    } else if (ch === '"') inQ = true;
    else if (ch === ",") { row.push(field); field = ""; }
    else if (ch === "\n") { row.push(field); rows.push(row); row = []; field = ""; }
    else if (ch !== "\r") field += ch;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  const head = rows[0];
  return rows.slice(1).filter((r) => r.length > 1 || r[0] !== "").map((r) => {
    const o = {};
    head.forEach((h, i) => { o[h] = r[i] ?? ""; });
    return o;
  });
}

const EAF_REGISTER_DIR = process.env.EAF_REGISTER_DIR
  ?? join(homedir(), "workspace/eaf-inventory-tracker/fixtures/register");
const MT_REGISTER_DIR = join(homedir(), "workspace/eaf-inventory-tracker/samples/motor-transport/register");
const MT_SETTINGS = join(homedir(), "workspace/eaf-inventory-tracker/samples/motor-transport/fixtures/settings.csv");

function loadRegister(pop) {
  const dir = pop === "motor_t" ? MT_REGISTER_DIR : EAF_REGISTER_DIR;
  const items = parseCsv(readFileSync(join(dir, "items.csv"), "utf-8"));
  const locations = parseCsv(readFileSync(join(dir, "locations.csv"), "utf-8"));
  const settingsPath = pop === "motor_t" ? MT_SETTINGS : join(dir, "..", "settings.csv");
  const settings = parseCsv(readFileSync(settingsPath, "utf-8"));
  const prefix = settings.find((r) => r.key === "local_number_prefix")?.value ?? "";
  return {
    dir,
    items,
    byId: new Map(items.map((r) => [r.id, r])),
    locIdByName: new Map(locations.map((r) => [r.name, r.id])),
    prefix,
  };
}

/** The etched control number the register's identity layer
 * assigns a row: layer 3 (neither part number nor NSN) takes
 * the register namespace's prefix plus the register key's
 * digits; any other row carries none. */
function etchedOf(reg, row) {
  if (row.part_number || row.nsn) return null;
  const digits = row.id.replace(/\D/g, "");
  return digits ? reg.prefix + digits : reg.prefix + row.id;
}

let totalPass = 0, totalFail = 0;
const results = {};

function makeCheck(popLabel) {
  const checks = [];
  const check = (name, ok, detail = "") => {
    checks.push({ name, pass: Boolean(ok), detail });
    if (ok) totalPass++; else totalFail++;
    console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? " — " + detail : ""}`);
  };
  const done = () => {
    console.log(`-- ${popLabel}: ${checks.filter((c) => c.pass).length}/${checks.length} PASS`);
    return { checks: checks.length, pass: checks.filter((c) => c.pass).length, fail: checks.filter((c) => !c.pass).length };
  };
  return { check, done };
}

async function runPop({ pop, label, regCount, etchedWeight }) {
  console.log(`\n== population: ${label} ==`);
  const { check, done } = makeCheck(label);
  const fixture = sc.SCAN_FIXTURES[pop];
  const reg = loadRegister(pop);
  const M = sc.MAINTAINER;
  const main = sc.itemOf(fixture, fixture.mainItemId);
  const partItem = sc.itemOf(fixture, fixture.partItemId);
  const target = sc.itemOf(fixture, fixture.attachTargetId);
  const consumed = sc.itemOf(fixture, fixture.consumedPartId);

  // -- Grounding: the fixture rests on the register as served.
  check("register population stands whole", reg.items.length === regCount, `${reg.items.length} items`);
  check("served zeros stand: no custody, AWP hold, count session, maintenance event, or maintenance requirement rows are served by the register",
    ["custody.csv", "awp_holds.csv", "count_sessions.csv", "maintenance_events.csv", "maintenance_requirements.csv"]
      .every((f) => !existsSync(join(reg.dir, f))),
    "custody stands not stated and served open work stands none on every item face");
  let whole = 0;
  for (const item of fixture.items) {
    const r = reg.byId.get(item.itemId);
    if (!r) { console.log(`  grounding miss ${item.itemId}: absent`); continue; }
    const ok =
      (r.name_as_written || r.canonical_name) === item.itemName &&
      (r.part_number || null) === item.registerPartNumber &&
      (r.nsn || null) === item.nsn &&
      (r.qty_required === "" ? null : Number(r.qty_required)) === item.required &&
      (r.status || null) === item.standing &&
      r.basis_class === item.provenance.basisClass &&
      r.verification_status === item.provenance.verificationStatus &&
      r.settled_by === item.provenance.settledBy && r.source_ref === item.provenance.sourceRef;
    if (ok) whole++;
    else console.log(`  grounding miss ${item.itemId}`);
  }
  check("every extract item's name, part number, NSN, required quantity, standing, and provenance match the register",
    whole === fixture.items.length, `${whole}/${fixture.items.length}`);
  let places = 0;
  for (const item of fixture.items) {
    const r = reg.byId.get(item.itemId);
    if (r && (r.location || null) === item.locationName && reg.locIdByName.get(r.location) === item.locationId) places++;
  }
  check("every extract item's place id resolves through the register's locations table from its served location text",
    places === fixture.items.length, `${places}/${fixture.items.length}`);
  let etched = 0;
  for (const item of fixture.items) {
    const r = reg.byId.get(item.itemId);
    if (r && etchedOf(reg, r) === item.etchedControlNumber) etched++;
  }
  check("every extract item's etched control number recomputes from the register's identity rule (layer-3 assigned local number; none where a part number or NSN stands)",
    etched === fixture.items.length, `${etched}/${fixture.items.length}; main item etched ${main.etchedControlNumber}`);
  const partCount = reg.items.filter((r) => r.part_number && r.part_number === partItem.registerPartNumber).length;
  const unpairedHeld = reg.items.some((r) =>
    r.id === fixture.unpairedCode || r.part_number === fixture.unpairedCode ||
    etchedOf(reg, r) === fixture.unpairedCode);
  check("the part-number item's part number is unique in the register, and the unpaired code is held by no register row under any code kind",
    partCount === 1 && !unpairedHeld && !sc.registerHoldsCode(fixture, fixture.unpairedCode),
    `part ${partItem.registerPartNumber} on ${partCount} row; ${fixture.unpairedCode} unheld`);

  // -- Check 1: resolution in 1 act by each code kind.
  let s = sc.initialScanState(fixture);
  const byKey = sc.resolveCode(s, main.itemId);
  check("check 1: the register key opens its item whole in 1 act — identity is the register key, the etched number standing as a code beside it, place and provenance as served",
    byKey.kind === "item" && byKey.item.itemId === main.itemId && byKey.via === "register key" &&
      byKey.item.etchedControlNumber === main.etchedControlNumber &&
      byKey.item.locationId === main.locationId && byKey.item.provenance.sourceRef === main.provenance.sourceRef,
    `${main.itemId} via register key`);
  const byEtched = sc.resolveCode(s, main.etchedControlNumber);
  check("check 1: the etched control number opens its item in 1 act, as a code, never as identity",
    byEtched.kind === "item" && byEtched.item.itemId === main.itemId &&
      (byEtched.via === "etched control number" ||
        (main.etchedControlNumber === main.itemId && byEtched.via === "register key")),
    `${main.etchedControlNumber} via ${byEtched.via}; ${etchedWeight}`);
  const byPart = sc.resolveCode(s, partItem.registerPartNumber);
  check("check 1: the unique part number opens its item in 1 act",
    byPart.kind === "item" && byPart.item.itemId === partItem.itemId && byPart.via === "part number",
    `${partItem.registerPartNumber} to ${partItem.itemId}`);
  check("check 1: resolution performs no act and writes no record — the surface state stands untouched by opening an item",
    Object.keys(s.attachments).length === 0 && s.captures.length === 0 &&
      Object.keys(s.work).length === 0 && s.closed.length === 0,
    "no attachment, capture, work, or closed record stands after three resolutions");

  // -- Check 2: the unpaired-code fork in both arms.
  const fork = sc.resolveCode(s, fixture.unpairedCode);
  check("check 2: an unheld code stands at the fork, and the fork offers exactly its two arms",
    fork.kind === "fork" && fork.code === fixture.unpairedCode && sc.FORK_ARMS.length === 2 &&
      /Attach/.test(sc.FORK_ARMS[0]) && /proposal/.test(sc.FORK_ARMS[1]),
    sc.FORK_ARMS.join(" | "));
  const badCapture = sc.captureFoundItem(s, fixture.unpairedCode, "Unmarked gear, found at the gear", "", M);
  check("check 2: a found-item capture with no place as written is refused",
    badCapture.refusal !== null && badCapture.state === s, badCapture.refusal ?? "");
  s = sc.captureFoundItem(s, fixture.unpairedCode, "Unmarked gear, found at the gear", "Container yard, as written", M).state;
  check("check 2: the found-item capture stands as a proposal against the register — name and place as written, no register record minted (IO-21)",
    s.captures.length === 1 && s.captures[0].code === fixture.unpairedCode &&
      s.captures[0].name === "Unmarked gear, found at the gear" &&
      s.captures[0].place === "Container yard, as written" &&
      reg.items.length === regCount && fixture.items.length === 4,
    `capture on ${fixture.unpairedCode}; register census ${reg.items.length}, none added`);
  const named = sc.duplicateNamed(s, target.registerPartNumber);
  check("check 2: the attach arm names the duplicate it defends against, whole, before its act",
    named !== null && named.itemId === target.itemId &&
      named.registerPartNumber === target.registerPartNumber &&
      named.locationId === target.locationId && named.locationName === target.locationName,
    `${target.itemId}, part ${target.registerPartNumber}, place ${target.locationId}`);
  const attachByOther = sc.attachCode(s, fixture.unpairedCode, target.registerPartNumber, "Custodian");
  check("check 2: the attach act by a non-Maintainer is refused",
    attachByOther.refusal !== null && attachByOther.state === s, attachByOther.refusal ?? "");
  s = sc.attachCode(s, fixture.unpairedCode, target.registerPartNumber, M).state;
  const afterAttach = sc.resolveCode(s, fixture.unpairedCode);
  check("check 2: the attach act opens the existing item at the code's next entry, the attachment standing on the item's face as persisted capture (D1) — no register record created or altered",
    afterAttach.kind === "item" && afterAttach.item.itemId === target.itemId && afterAttach.via === "attached code" &&
      sc.attachmentOn(s, target.itemId)?.code === fixture.unpairedCode &&
      /D1/.test(sc.historyOf(s, target.itemId).find((h) => h.kind === "code-attachment")?.text ?? "") &&
      reg.items.length === regCount,
    `${fixture.unpairedCode} resolves to ${target.itemId}; register census ${reg.items.length}, none added`);
  check("check 2: neither arm stands for a held code — attaching or capturing a register-held code is refused",
    sc.attachCode(s, main.itemId, target.registerPartNumber, M).refusal !== null &&
      sc.captureFoundItem(s, main.itemId, "x", "y", M).refusal !== null,
    `${main.itemId} stands held under its register key`);

  // -- Checks 3 to 5: the gated procedure on the main item.
  const openByOther = sc.openWork(s, fixture.mainItemId, "Custodian");
  check("work opens at the gear for the Maintainer only; a non-Maintainer opening is refused",
    openByOther.refusal !== null && openByOther.state === s, openByOther.refusal ?? "");
  check("no work opens on an item the fixture procedure does not stand over",
    sc.openWork(s, fixture.partItemId, M).refusal !== null,
    `the procedure stands over ${fixture.mainItemId} only`);
  s = sc.openWork(s, fixture.mainItemId, M).state;
  const opened = s.work[fixture.mainItemId];
  check("check 3: work opened on the item stands pre-identified (item, place, procedure) and Not started before its first step act",
    opened !== undefined && opened.procedureId === "PROC-FIX-T13" &&
      opened.itemId === fixture.mainItemId && main.locationId !== null &&
      sc.workStanding(opened) === "not-started" &&
      !opened.inspectionActed && opened.consumption === null && opened.finalCount === null,
    `${opened?.id} on ${fixture.mainItemId} at ${main.locationId}: Not started`);
  s = sc.actInspection(s, fixture.mainItemId, M).state;
  check("check 3: the inspection act flips the work to In progress in the same act — standing derives from the record's own step acts",
    sc.workStanding(s.work[fixture.mainItemId]) === "in-progress",
    "In progress after step 1");
  s = sc.consumePartInline(s, fixture.mainItemId, 2, M).state;
  const consumption = s.work[fixture.mainItemId].consumption;
  check("check 5: the part step consumes the part inline at quantity 2, its place taken from the consumed part item's own register row",
    consumption !== null && consumption.partItemId === consumed.itemId &&
      consumption.quantity === 2 && consumption.placeId === consumed.locationId &&
      consumption.placeName === consumed.locationName,
    `${consumed.itemId} at quantity 2, from ${consumed.locationId}`);
  const refusedCompletion = sc.completeWork(s, fixture.mainItemId, M);
  check("check 4: completion with the required field empty is refused, the refusal naming the field, and the work stands open In progress",
    refusedCompletion.refusal === `Completion refused: ${sc.REQUIRED_FIELD} stands empty.` &&
      refusedCompletion.state === s &&
      sc.workStanding(s.work[fixture.mainItemId]) === "in-progress" && s.closed.length === 0,
    refusedCompletion.refusal ?? "");
  s = sc.recordFinalCount(s, fixture.mainItemId, 5, M).state;
  s = sc.completeWork(s, fixture.mainItemId, M).state;
  check("check 4: with the field standing, the same work completes — standing Closed, the closed entry carrying the field and the inline consumption",
    sc.workStanding(s.work[fixture.mainItemId]) === "closed" && s.closed.length === 1 &&
      s.closed[0].finalCount === 5 && s.closed[0].consumption?.quantity === 2 &&
      s.closed[0].author === M,
    `closed by ${M} with ${sc.REQUIRED_FIELD} 5`);
  check("acts on closed work are refused — no step act and no second completion stands",
    sc.actInspection(s, fixture.mainItemId, M).refusal !== null &&
      sc.completeWork(s, fixture.mainItemId, M).refusal !== null,
    "the closed record stands as closed");

  // -- Persistence: read back whole; the closed work reads at
  // the next opening from the persisted record.
  const adapter = new storageMod.OfflineFileStorageAdapter(fixture.mosId);
  const saved = await sc.persistScan(adapter, s);
  const back = saved.ok ? await adapter.loadSnapshot(`scan-${fixture.population}`) : null;
  const restored = back ? sc.scanStateFromSnapshot(fixture, back.state) : null;
  const reopened = restored ? sc.resolveCode(restored, main.itemId) : null;
  const readBack = restored ? sc.closedWorkOf(restored, fixture.mainItemId) : [];
  check("check 5: the scan record persists through saveThroughAdapter under scan-<population> and the closed work reads back at the item's next opening from the persisted record — consumed part standing with its place and quantity",
    saved.ok && restored !== null && reopened?.kind === "item" && readBack.length === 1 &&
      readBack[0].consumption?.partItemId === consumed.itemId &&
      readBack[0].consumption?.placeId === consumed.locationId &&
      readBack[0].consumption?.quantity === 2 && readBack[0].finalCount === 5,
    saved.message);
  check("check 2: the attachment and the found-item capture stand in the persisted record after read-back (D1, persisted capture)",
    restored !== null &&
      sc.resolveCode(restored, fixture.unpairedCode).kind === "item" &&
      sc.resolveCode(restored, fixture.unpairedCode).item?.itemId === target.itemId &&
      restored.captures.length === 1 && restored.captures[0].code === fixture.unpairedCode,
    "attachment and capture survive the save/read-back whole");
  const otherAdapter = new storageMod.OfflineFileStorageAdapter(pop === "eaf" ? "MOTOR-T-3521-3531" : "EAF-7011");
  const cross = await sc.persistScan(otherAdapter, s);
  check("a snapshot from another MOS namespace is refused by the sanctioned path",
    cross.ok === false, cross.message);
  const descriptor = persist.checkRecordWrite(sc.scanWriteDescriptor());
  check("the scan write descriptor passes the persistence contract",
    descriptor.ok, descriptor.violations.join("; "));

  results[pop] = done();
}

await runPop({
  pop: "eaf", label: "EAF", regCount: 1727,
  etchedWeight: "the distinct-value etched form (EAF-00606 against ITM-00606)",
});
await runPop({
  pop: "motor_t", label: "Motor Transport", regCount: 80,
  etchedWeight: "D2: the etched value equals the register key in this register, priced at that weight",
});

// -- Source scans over the lane's code: write path, decision
// controls (CB-SF2), no status control (check 3), and no
// detour chrome (check 6).
{
  const files = [
    "src/core/scan/scan.ts",
    "src/core/ports/useScan.ts",
    "src/themes/g-c4-unified/scan/ScanView.tsx",
  ];
  const banned = ["waveAStore", "putTriageDecision", "putCustodyEvent", "putTurnoverSnapshot", "eaf-wave-a-v1"];
  const hits = [];
  for (const f of files) {
    if (!existsSync(join(ROOT, f))) { hits.push(`${f}: missing`); continue; }
    const text = readFileSync(join(ROOT, f), "utf-8");
    for (const b of banned) if (text.includes(b)) hits.push(`${f}: ${b}`);
  }
  const core = readFileSync(join(ROOT, "src/core/scan/scan.ts"), "utf-8");
  const okPath = hits.length === 0 && core.includes("saveThroughAdapter");
  console.log(`${okPath ? "PASS" : "FAIL"} no side-store write stands in the scan code; its only write path is saveThroughAdapter${hits.length ? " — " + hits.join("; ") : ""}`);
  if (okPath) totalPass++; else totalFail++;

  const exportNames = [...core.matchAll(/export function (\w+)/g)].map((m) => m[1]);
  const decisionActs = exportNames.filter((n) => /proceed|accept|waive|order|transfer|dispatch/i.test(n));
  const statusControls = exportNames.filter((n) => /^set[A-Z].*(status|standing)/i.test(n));
  const view = readFileSync(join(ROOT, "src/themes/g-c4-unified/scan/ScanView.tsx"), "utf-8");
  const uiStrings = [
    ...[...view.matchAll(/>([^<>{}]+)</g)].map((m) => m[1]),
    ...[...view.matchAll(/(?:aria-label|placeholder)="([^"]+)"/g)].map((m) => m[1]),
  ].join("\n");
  const decisionLabels = uiStrings.split("\n").filter((t) =>
    /\b(proceed|accept|waive|order|transfer|dispatch)\b/i.test(t));
  const okActs = decisionActs.length === 0 && decisionLabels.length === 0;
  console.log(`${okActs ? "PASS" : "FAIL"} check 6 / CB-SF2: no proceed, accept, waive, order, transfer, or dispatch control stands among the scan core's acts or the view's labels${decisionActs.length || decisionLabels.length ? " — " + [...decisionActs, ...decisionLabels].join(", ") : ""}`);
  if (okActs) totalPass++; else totalFail++;

  const okStatus = statusControls.length === 0 && exportNames.includes("workStanding");
  console.log(`${okStatus ? "PASS" : "FAIL"} check 3: no status-setting act stands in the scan core; standing is the derived workStanding read${statusControls.length ? " — " + statusControls.join(", ") : ""}`);
  if (okStatus) totalPass++; else totalFail++;

  const detourLabels = uiStrings.split("\n").filter((t) =>
    /\b(home|index|queue|search)\b/i.test(t));
  const okDetour = detourLabels.length === 0;
  console.log(`${okDetour ? "PASS" : "FAIL"} check 6: no home, index, queue, or search surface or wording stands on the scan view; the session opens onto the code entry alone${detourLabels.length ? " — " + detourLabels.join(", ") : ""}`);
  if (okDetour) totalPass++; else totalFail++;
}

console.log(`\nsummary: EAF ${results.eaf.pass}/${results.eaf.checks}, Motor Transport ${results.motor_t.pass}/${results.motor_t.checks}, source scans 4; ${totalPass} passed, ${totalFail} failed in all`);
console.log(totalFail ? `${totalFail} FAILURES` : "ALL PASS");
process.exit(totalFail ? 1 : 0);
