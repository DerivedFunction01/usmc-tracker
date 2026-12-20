/**
 * T23 Blocked Closeout trace harness (round 14, lane
 * L14.3): the theme's six priced checks exercised directly
 * against both populations' re-grounded data, in the loop's
 * standing form (per population: checks with pass/fail
 * counts).
 *
 * Fixture form: the close face prices over session and
 * custody data; both serve zero rows in both populations
 * on this base (the registers' record kinds carry no
 * session or custody row, asserted below). The sessions
 * and their custody lines stand as fixture extracts over
 * real register items: every line's register facts
 * (identifier, name, part number, NSN, kit membership,
 * stated quantity) are asserted against the register of
 * record, the Motor Transport pack's own register CSVs in
 * this tree (packs/motor_t/assets/register/) and, for EAF,
 * the register of record the tribunal harness uses
 * (~/workspace/eaf-inventory-tracker/fixtures/register/,
 * overridable with EAF_REGISTER_DIR). The registers win: a
 * disagreement fails the grounding check.
 *
 * Acts are performed through the core closeout acts only,
 * and every parent record is persisted through the
 * persistence contract's sanctioned path (persistCloseout
 * -> saveThroughAdapter) against GC4's offline
 * StorageAdapter, then read back whole.
 *
 *   node tools/test-closeout-t23.mjs
 */
import { build } from "esbuild";
import { existsSync, mkdtempSync, readFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const outDir = mkdtempSync(join(tmpdir(), "closeout-t23-"));

async function bundle(entry, name) {
  const out = join(outDir, name);
  await build({
    entryPoints: [join(ROOT, entry)],
    bundle: true, format: "esm", platform: "neutral", outfile: out, logLevel: "silent",
  });
  return import(pathToFileURL(out).href);
}

const co = await bundle("src/core/closeout/closeout.ts", "closeout.mjs");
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

const norm = (s) => (s ?? "").replace(/[^A-Za-z0-9]/g, "").toUpperCase();

const EAF_REGISTER_DIR = process.env.EAF_REGISTER_DIR
  ?? join(homedir(), "workspace/eaf-inventory-tracker/fixtures/register");

function loadRegister(pop) {
  const dir = pop === "motor_t"
    ? join(ROOT, "packs/motor_t/assets/register")
    : EAF_REGISTER_DIR;
  const items = parseCsv(readFileSync(join(dir, "items.csv"), "utf-8"));
  return { dir, items, byId: new Map(items.map((r) => [r.id, r])) };
}

let totalPass = 0, totalFail = 0;
const results = {};

async function runPopulation(pop, cfg) {
  const checks = [];
  const check = (name, ok, detail = "") => {
    checks.push({ name, pass: Boolean(ok), detail });
    if (ok) totalPass++; else totalFail++;
    console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? " — " + detail : ""}`);
  };
  console.log(`\n== population: ${cfg.label} ==`);
  const fixture = co.CLOSEOUT_FIXTURES[pop];
  const parent = fixture.parent;
  const [sessA, sessB] = fixture.sessions;
  const reg = loadRegister(pop);
  const R = co.RECORDER, V = co.REVIEWER;

  // -- Grounding: the fixture rests on the register as served.
  check("register population stands whole", reg.items.length === cfg.registerCount,
    `${reg.items.length} items`);
  const kinds = new Set(reg.items.map((r) => r.record_kind));
  check("fixture-form ground: the register serves no session rows and no custody rows (record kinds carry neither)",
    ![...kinds].some((k) => /session|custody/i.test(k)),
    `record kinds: ${[...kinds].join(", ")}`);
  let grounded = 0, lineCount = 0;
  for (const s of fixture.sessions) {
    for (const line of s.lines) {
      lineCount++;
      const r = reg.byId.get(line.itemId);
      if (!r) { console.log(`  grounding miss ${line.itemId}: absent from register`); continue; }
      const nameOk = (r.name_as_written || r.canonical_name) === line.itemName;
      const partOk = norm(r.part_number) === norm(line.registerPartNumber ?? "");
      const nsnOk = norm(r.nsn) === norm(line.nsn ?? "");
      const qtyOk = (r.qty_required === "" ? null : Number(r.qty_required)) === line.expectedQty;
      const scopeOk = line.inScope
        ? (r.system_or_kit ?? "").includes(cfg.kitMarker)
        : (r.location ?? "") === "" && !/kit/i.test(r.system_or_kit ?? "");
      if (nameOk && partOk && nsnOk && qtyOk && scopeOk) grounded++;
      else console.log(`  grounding miss ${line.itemId}: name=${nameOk} part=${partOk} nsn=${nsnOk} qty=${qtyOk} (register '${r.qty_required}' vs stated ${line.expectedQty}) scope=${scopeOk}`);
    }
  }
  check("every fixture line's register facts and stated quantity match the register as served",
    grounded === lineCount, `${grounded}/${lineCount} lines grounded over both sessions`);

  // -- The home act: the close face with its blockers enumerated.
  let s = co.initialCloseoutState(fixture);
  const blockersA = co.evaluateBlockers(s.sessions.find((x) => x.id === sessA.id));
  check("the priced session's close face stands its blockers enumerated, one per owed act",
    JSON.stringify(blockersA.map((b) => b.kind)) ===
      JSON.stringify(["custody-line-without-basis", "line-without-count", "duplicate-identity-unresolved"]),
    blockersA.map((b) => b.kind).join(", "));
  check("each clearable blocker names its ground and the act that would clear it",
    blockersA.every((b) => b.ground.length > 0 && b.clearingAct !== null && b.contract === null),
    blockersA.map((b) => `${b.itemId}: ${b.clearingAct?.label}`).join("; "));
  const blockersB = co.evaluateBlockers(s.sessions.find((x) => x.id === sessB.id));
  check("check 6 (wall honesty): the standing-contract blockers name their contracts (CB-SF2, CB-SF5) and offer no clearing act",
    blockersB.length === 2 &&
      blockersB.every((b) => b.clearingAct === null) &&
      blockersB.some((b) => b.contract === "CB-SF2" && b.kind === "shortage-without-disposition") &&
      blockersB.some((b) => b.contract === "CB-SF5" && b.kind === "unscoped-line-in-session") &&
      blockersB.every((b) => b.ground.includes(b.contract)),
    blockersB.map((b) => `${b.itemId}: ${b.kind} under ${b.contract}`).join("; "));
  check("check 5 (computed parent) at load: a parent with open children stands open",
    co.parentStanding(s) === "open", `${parent.id} over ${s.sessions.length} children`);

  // -- Check 1: enumerated refusal, no generic failure state.
  const refused = co.closeComplete(s, sessA.id, R);
  check("check 1: a close attempt with blockers standing is refused with every blocker named, and nothing changes",
    refused.refusal !== null && refused.state === s &&
      blockersA.every((b) => refused.refusal.includes(b.name)) &&
      !/generic|unknown error/i.test(refused.refusal),
    refused.refusal ?? "");
  const wallClear = co.recordBasis(s, sessB.id, cfg.shortageItemId, R);
  check("check 6: no clearing act stands against a wall blocker (the basis act finds no such blocker on the shortage line)",
    wallClear.refusal !== null && wallClear.state === s, wallClear.refusal ?? "");

  // -- Weighted interaction 1: blockers cleared from the close face.
  const clearByReviewer = co.recordBasis(s, sessA.id, cfg.basisItemId, V);
  check("a clearing act by a non-recorder is refused",
    clearByReviewer.refusal !== null && clearByReviewer.state === s, clearByReviewer.refusal ?? "");
  s = co.recordBasis(s, sessA.id, cfg.basisItemId, R).state;
  let now = co.evaluateBlockers(s.sessions.find((x) => x.id === sessA.id));
  check("the cleared blocker leaves the list in the same act; the list stands re-evaluated",
    now.length === 2 && !now.some((b) => b.itemId === cfg.basisItemId),
    now.map((b) => b.kind).join(", "));
  s = co.recordCount(s, sessA.id, cfg.countItemId, cfg.countValue, R).state;
  s = co.resolveDuplicate(s, sessA.id, cfg.duplicateItemId, R).state;
  now = co.evaluateBlockers(s.sessions.find((x) => x.id === sessA.id));
  check("with every blocker cleared in place, no blocker stands on the priced session",
    now.length === 0, `${sessA.id} clear`);

  // -- Check 2: the same close act completes.
  const closeByReviewer = co.closeComplete(s, sessA.id, V);
  check("the close act by a non-recorder is refused",
    closeByReviewer.refusal !== null && closeByReviewer.state === s, closeByReviewer.refusal ?? "");
  s = co.closeComplete(s, sessA.id, R).state;
  const closedA = s.sessions.find((x) => x.id === sessA.id);
  check("check 2: with all blockers cleared, the same close act completes and the closeout stands awaiting review",
    closedA.workStanding === "closed" && closedA.reviewStanding === "awaiting" &&
      co.sessionStandingLabel(closedA) === "Closed, awaiting review",
    `${sessA.id}: ${co.sessionStandingLabel(closedA)}`);
  check("check 5: the parent still stands open while a child awaits review and another stands open",
    co.parentStanding(s) === "open", "computed at this read");

  // -- Weighted interaction 3: the reviewer send-back.
  const sbByRecorder = co.reviewSendBack(s, sessA.id, "the count sheet", R);
  check("a send-back by a non-reviewer is refused",
    sbByRecorder.refusal !== null && sbByRecorder.state === s, sbByRecorder.refusal ?? "");
  const sbUnnamed = co.reviewSendBack(s, sessA.id, "  ", V);
  check("a send-back without the missing information named takes no act",
    sbUnnamed.refusal !== null && sbUnnamed.state === s, sbUnnamed.refusal ?? "");
  const sessionCountBefore = s.sessions.length;
  s = co.reviewSendBack(s, sessA.id, cfg.missingInfo, V).state;
  const sentBack = s.sessions.find((x) => x.id === sessA.id);
  check("check 4: the send-back reopens the same closeout for the same recorder, the missing information named on its face",
    sentBack.workStanding === "open" && sentBack.reviewStanding === "sent-back" &&
      sentBack.sendBack?.missingInfo === cfg.missingInfo && sentBack.sendBack?.by === V &&
      sentBack.recorder === sessA.recorder &&
      co.sessionStandingLabel(sentBack) === "Sent back, reopened",
    `${sessA.id} reopened for ${sentBack.recorder}; missing: ${sentBack.sendBack?.missingInfo}`);
  check("check 4: no new record is created by the return",
    s.sessions.length === sessionCountBefore &&
      s.sessions.filter((x) => x.id === sessA.id).length === 1,
    `${s.sessions.length} sessions stand, as before the return`);
  s = co.closeComplete(s, sessA.id, R).state;
  s = co.reviewAccept(s, sessA.id, V).state;
  const acceptedA = s.sessions.find((x) => x.id === sessA.id);
  check("the re-closed closeout stands accepted on the reviewer's act, the same record throughout",
    acceptedA.workStanding === "closed" && acceptedA.reviewStanding === "accepted",
    `${sessA.id}: ${co.sessionStandingLabel(acceptedA)}`);
  check("check 5: the parent stands open while its second child stands open",
    co.parentStanding(s) === "open", "computed at this read");

  // -- Weighted interaction 2: the incomplete close and its follow-on.
  const incNoReason = co.closeIncomplete(s, sessB.id, "", R);
  check("check 3: the incomplete close is unavailable without its mandatory reason",
    incNoReason.refusal !== null && incNoReason.state === s, incNoReason.refusal ?? "");
  const countBefore = s.sessions.length;
  s = co.closeIncomplete(s, sessB.id, cfg.incompleteReason, R).state;
  const closedB = s.sessions.find((x) => x.id === sessB.id);
  const followOn = s.sessions.find((x) => x.id === closedB.followOnId);
  check("check 3: the incomplete close stands with its reason, and never renders as closed",
    closedB.workStanding === "closed-incomplete" && closedB.incompleteReason === cfg.incompleteReason &&
      co.sessionStandingLabel(closedB) === "Closed incomplete, awaiting review",
    `${sessB.id}: ${co.sessionStandingLabel(closedB)}`);
  check("check 3: the remainder converts in the same act into a follow-on standing as a new owned session, the reason attached",
    s.sessions.length === countBefore + 1 && Boolean(followOn) &&
      followOn.spawnedFrom === sessB.id && followOn.spawnReason === cfg.incompleteReason &&
      followOn.recorder === sessB.recorder && followOn.workStanding === "open" &&
      JSON.stringify(followOn.lines.map((l) => l.itemId)) ===
        JSON.stringify(cfg.remainderItemIds),
    followOn ? `${followOn.id} owned by ${followOn.recorder}, lines ${followOn.lines.map((l) => l.itemId).join(", ")}` : "no follow-on");
  s = co.reviewAccept(s, sessB.id, V).state;
  check("check 5: the parent stands open over its open follow-on child, though both priced sessions stand accepted",
    co.parentStanding(s) === "open" &&
      s.sessions.filter((x) => x.reviewStanding === "accepted").length === 2,
    "the follow-on is a child at every read");

  // -- Check 5, the closing act: a composed single-child parent.
  const singleFixture = {
    parent: { ...parent, id: `${parent.id}-SINGLE` },
    sessions: [{
      ...sessA,
      id: `${sessA.id}-SINGLE`,
      lines: sessA.lines.slice(0, 1).map((l) => ({ ...l })),
    }],
  };
  let one = co.initialCloseoutState(singleFixture);
  const oneId = singleFixture.sessions[0].id;
  one = co.recordBasis(one, oneId, cfg.basisItemId, R).state;
  one = co.closeComplete(one, oneId, R).state;
  check("check 5: a closed child not yet accepted leaves its parent open",
    co.parentStanding(one) === "open", "acceptance is the child's closing standing");
  one = co.reviewAccept(one, oneId, V).state;
  check("check 5: closing the last child closes the parent in the same act, with no parent close act on the build",
    co.parentStanding(one) === "closed" &&
      !Object.keys(co).some((k) => /parent/i.test(k) && k !== "parentStanding"),
    `parent ${singleFixture.parent.id} stands closed from the acceptance act alone`);

  // -- Persistence: the sanctioned write path, read back whole.
  const adapter = new storageMod.OfflineFileStorageAdapter(parent.mosId);
  const saved = await co.persistCloseout(adapter, s);
  const back = saved.ok ? await adapter.loadSnapshot(`closeout-${parent.id}`) : null;
  check("the parent record persists through saveThroughAdapter and reads back whole",
    saved.ok && back?.state?.sessions?.length === s.sessions.length &&
      back?.state?.sessions?.find((x) => x.id === sessB.id)?.followOnId === closedB.followOnId &&
      back?.state?.sessions?.find((x) => x.id === sessA.id)?.reviewStanding === "accepted",
    saved.message);
  const otherAdapter = new storageMod.OfflineFileStorageAdapter(
    pop === "eaf" ? "MOTOR-T-3521-3531" : "EAF-7011");
  const cross = await co.persistCloseout(otherAdapter, s);
  check("a snapshot from another MOS namespace is refused by the sanctioned path",
    cross.ok === false, cross.message);
  const descriptor = persist.checkRecordWrite(co.closeoutWriteDescriptor());
  check("the closeout's write descriptor passes the persistence contract",
    descriptor.ok, descriptor.violations.join("; "));

  results[pop] = { checks: checks.length, pass: checks.filter((c) => c.pass).length, fail: checks.filter((c) => !c.pass).length };
  console.log(`-- ${cfg.label}: ${results[pop].pass}/${results[pop].checks} PASS`);
}

await runPopulation("eaf", {
  label: "EAF",
  registerCount: 1727,
  kitMarker: "DCP-F83",
  basisItemId: "ITM-00747",
  countItemId: "ITM-00748",
  countValue: 2,
  duplicateItemId: "ITM-00749",
  shortageItemId: "ITM-00750",
  missingInfo: "the count sheet for the Upper Rod line",
  incompleteReason: "Drive Rod shortage stands without a disposition on this base; the remainder carries to a follow-on",
  remainderItemIds: ["ITM-00750", "ITM-00001"],
});

await runPopulation("motor_t", {
  label: "Motor Transport",
  registerCount: 80,
  kitMarker: "24P",
  basisItemId: "MT-00003",
  countItemId: "MT-00004",
  countValue: 16,
  duplicateItemId: "MT-00005",
  shortageItemId: "MT-00010",
  missingInfo: "the count sheet for the self-locking nut line",
  incompleteReason: "Control arm shortage stands without a disposition on this base; the remainder carries to a follow-on",
  remainderItemIds: ["MT-00010", "MT-00001"],
});

// -- Write-path source scan: no side-store write stands in the closeout's code.
{
  const files = [
    "src/core/closeout/closeout.ts",
    "src/core/ports/useCloseout.ts",
    "src/themes/g-c4-unified/closeout/BlockedCloseoutView.tsx",
  ];
  const banned = ["waveAStore", "putTriageDecision", "putCustodyEvent", "putTurnoverSnapshot", "eaf-wave-a-v1"];
  const hits = [];
  for (const f of files) {
    if (!existsSync(join(ROOT, f))) { hits.push(`${f}: missing`); continue; }
    const text = readFileSync(join(ROOT, f), "utf-8");
    for (const b of banned) if (text.includes(b)) hits.push(`${f}: ${b}`);
  }
  const core = readFileSync(join(ROOT, "src/core/closeout/closeout.ts"), "utf-8");
  const ok = hits.length === 0 && core.includes("saveThroughAdapter");
  console.log(`${ok ? "PASS" : "FAIL"} no side-store write stands in the closeout's code; its only write path is saveThroughAdapter${hits.length ? " — " + hits.join("; ") : ""}`);
  if (ok) totalPass++; else totalFail++;
}

console.log(`\nsummary: EAF ${results.eaf.pass}/${results.eaf.checks}, Motor Transport ${results.motor_t.pass}/${results.motor_t.checks}, write-path scan 1; ${totalPass} passed, ${totalFail} failed in all`);
console.log(totalFail ? `${totalFail} FAILURES` : "ALL PASS");
process.exit(totalFail ? 1 : 0);
