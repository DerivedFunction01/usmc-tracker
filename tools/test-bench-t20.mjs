/**
 * T20 Bench trace harness (rebase plan step 6, wave 4,
 * lane A4): the theme's six priced checks exercised directly
 * against both populations' re-grounded data, in the loop's
 * standing form (per population: checks with pass/fail
 * counts). The acts and standings follow the round 12 lane
 * L12.3 traced runs, as graded CONTINUE at C12 (keeps
 * K12.3a–f; all priced checks PASS) with divergences D1 (the
 * served-custody leg stands in the fixture extract, not in
 * served rows) and D2 (the bench exit is recorded in the
 * surface's persisted record, not written to a served
 * lifecycle table) accepted as declared and carried here in
 * their accepted forms, restated on the core module's face.
 *
 * Grounding: every fixture fact the register serves
 * (identifiers, names, part numbers, provenance, locations,
 * required quantities, kit memberships) is asserted against
 * the register of record — the Motor Transport pack's own
 * register CSVs in this tree (packs/motor_t/assets/register/)
 * and, for EAF, the register of record the events harness
 * uses (~/workspace/eaf-inventory-tracker/fixtures/register/,
 * overridable with EAF_REGISTER_DIR). The registers win: a
 * disagreement fails the grounding check.
 *
 * Acts are performed through the core bench acts only, and
 * every bench record is persisted through the persistence
 * contract's sanctioned path (persistBench ->
 * saveThroughAdapter) against GC4's offline StorageAdapter,
 * then read back whole.
 *
 *   node tools/test-bench-t20.mjs
 */
import { build } from "esbuild";
import { existsSync, mkdtempSync, readFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const outDir = mkdtempSync(join(tmpdir(), "bench-t20-"));

async function bundle(entry, name) {
  const out = join(outDir, name);
  await build({
    entryPoints: [join(ROOT, entry)],
    bundle: true, format: "esm", platform: "neutral", outfile: out, logLevel: "silent",
  });
  return import(pathToFileURL(out).href);
}

const bn = await bundle("src/core/bench/bench.ts", "bench.mjs");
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

function loadRegister(pop) {
  const dir = pop === "motor_t"
    ? join(ROOT, "packs/motor_t/assets/register")
    : EAF_REGISTER_DIR;
  const items = parseCsv(readFileSync(join(dir, "items.csv"), "utf-8"));
  return { dir, items, byId: new Map(items.map((r) => [r.id, r])) };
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

const groupIds = (state, basis) =>
  bn.benchGroups(state).find((g) => g.basis === basis).entries.map((e) => `${e.itemId}:${e.dwell}`).join(",");

async function runPop({ pop, label, regCount, benchAtLoad, extractAtLoad, kitAtLoad, kitAdjustedAtLoad,
  outItem, outRowId, damagedItem, damagedCondition, serviceableItem, exitItem, exitClosed,
  proposalItem, proposalName }) {
  console.log(`\n== population: ${label} ==`);
  const { check, done } = makeCheck(label);
  const fixture = bn.BENCH_FIXTURES[pop];
  const reg = loadRegister(pop);
  const C = bn.CUSTODIAN;

  // -- Grounding: the fixture rests on the register as served.
  check("register population stands whole", reg.items.length === regCount, `${reg.items.length} items`);
  check("served zeros stand: no custody, calibration absence, or AWP hold rows are served by the register",
    !existsSync(join(reg.dir, "custody.csv")) && !existsSync(join(reg.dir, "calibration_absences.csv")) &&
      !existsSync(join(reg.dir, "awp_holds.csv")),
    "the whole bench leg stands in the fixture extract (D1)");
  let namesOk = 0, whole = 0;
  for (const item of fixture.items) {
    const r = reg.byId.get(item.itemId);
    if (!r) { console.log(`  grounding miss ${item.itemId}: absent`); continue; }
    if ((r.name_as_written || r.canonical_name) === item.itemName) namesOk++;
    const partOk = (r.part_number || null) === item.registerPartNumber;
    const reqOk = (r.qty_required === "" ? null : Number(r.qty_required)) === item.required;
    const provOk = r.basis_class === item.provenance.basisClass &&
      r.verification_status === item.provenance.verificationStatus &&
      r.settled_by === item.provenance.settledBy && r.source_ref === item.provenance.sourceRef;
    const locOk = (r.location || null) === item.location;
    if (partOk && reqOk && provOk && locOk) whole++;
    else console.log(`  grounding miss ${item.itemId}: part=${partOk} req=${reqOk} prov=${provOk} loc=${locOk}`);
  }
  check("every extract item's name matches the register as served (canonical_name where name_as_written is empty)",
    namesOk === fixture.items.length, `${namesOk}/${fixture.items.length}`);
  check("every extract item's part number, required quantity, provenance, and location match the register",
    whole === fixture.items.length, `${whole}/${fixture.items.length}`);
  const kitFromRegister = reg.items.filter((r) => r.system_or_kit === fixture.kit.systemOrKit).map((r) => r.id);
  check("the priced kit's members are exactly the register rows whose system_or_kit names the kit",
    kitFromRegister.join(",") === [...fixture.kit.memberIds].join(","),
    `${fixture.kit.id}: ${kitFromRegister.length} members`);

  // -- Check 6 (fixture honesty) and the bench at load.
  let s = bn.initialBenchState(fixture);
  check("check 6: the extract composition and the served zeros stand on the home face",
    fixture.items.length === (pop === "eaf" ? 26 : 20) && /zero custody rows/.test(bn.SERVED_ZEROS) &&
      /D1/.test(bn.D1_BOUND) && fixture.composition.includes(fixture.asOf),
    `${fixture.items.length} extract items, as of ${fixture.asOf}`);
  check("the bench at load stands whole, grouped by recovery basis in dwell order",
    bn.benchCount(s) === benchAtLoad.total &&
      groupIds(s, "damaged-on-return") === benchAtLoad.damaged &&
      groupIds(s, "due-calibration") === benchAtLoad.calibration &&
      groupIds(s, "awaiting-parts") === benchAtLoad.awp &&
      groupIds(s, "not-stated") === benchAtLoad.notStated,
    `bench ${bn.benchCount(s)} items`);
  check("check 6: no bench standing is claimed for an item neither custody nor the extract states",
    fixture.items.every((i) => {
      const e = bn.benchEntryOf(s, i.itemId);
      if (!e) return true;
      return fixture.custody.some((c) => c.itemId === i.itemId) ||
        fixture.calibrationAbsences.some((a) => a.itemId === i.itemId) ||
        fixture.awpHolds.some((h) => h.itemId === i.itemId);
    }), "every bench entry traces to a custody row, a calibration absence, or an AWP hold");

  // -- Check 1: three states distinct.
  const counts = bn.extractCounts(s);
  check("check 1: three-state counts at load over the extract stand as priced",
    counts["present-available"] === extractAtLoad.present && counts.absent === extractAtLoad.absent &&
      counts.benched === extractAtLoad.benched && counts["basis-not-stated"] === extractAtLoad.notStated,
    `Present, available ${counts["present-available"]} · Absent ${counts.absent} · Benched ${counts.benched} · Basis not stated ${counts["basis-not-stated"]}`);
  check("check 1: a benched item never renders as on-hand, zero, or missing on either axis",
    fixture.items.every((i) => {
      const e = bn.benchEntryOf(s, i.itemId);
      if (!e) return true;
      const standing = bn.standingOf(s, i.itemId);
      return standing === "benched" || standing === "basis-not-stated";
    }) && bn.benchGroups(s).every((g) => g.entries.every((e) => e.dwell >= 0 && bn.BASIS_LABEL[e.basis] !== "")),
    "every benched item's counted standing is Benched or Basis not stated");

  // -- Check 2: basis and dwell on every benched item.
  check("check 2: basis and dwell stand on every benched item; basis-not-stated is its own standing",
    bn.benchGroups(s).flatMap((g) => g.entries).every((e) =>
      bn.dwellDays(e.since, fixture.asOf) === e.dwell && e.since <= fixture.asOf) &&
      bn.benchGroups(s).find((g) => g.basis === "not-stated").entries.length === 1,
    "dwell recomputed against the extract's as-of date on every entry");

  // -- Check 3: the two kit reads at load.
  const un0 = bn.unadjustedKitRead(s);
  const ad0 = bn.adjustedKitRead(s);
  check("check 3: the kit's unadjusted read at load stands as priced (presence only)",
    un0.available === kitAtLoad.available && un0.absent === kitAtLoad.absent && un0.benched === 0 && un0.notStated === 0,
    `Available ${un0.available} · Absent ${un0.absent}`);
  check("check 3: the bench-adjusted read at load stands as priced, inputs named on the face",
    ad0.available === kitAdjustedAtLoad.available && ad0.absent === kitAdjustedAtLoad.absent &&
      ad0.benched === kitAdjustedAtLoad.benched && ad0.notStated === kitAdjustedAtLoad.notStated &&
      /bench entries/.test(bn.ADJUSTMENT_INPUTS),
    `Available ${ad0.available} · Absent ${ad0.absent} · Benched ${ad0.benched} · Not stated ${ad0.notStated}`);
  const diff0 = bn.kitDifferenceLines(s);
  check("check 3: the adjusted read differs from the unadjusted exactly on the bench-standing lines",
    diff0.length === kitAdjustedAtLoad.benched + kitAdjustedAtLoad.notStated &&
      diff0.every((id) => bn.benchEntryOf(s, id) !== null) &&
      un0.available - ad0.available === diff0.length && un0.absent === ad0.absent,
    `difference lines: ${diff0.join(", ")}`);
  check("check 2: the basis-not-stated kit line reads Not stated in the adjusted read, never available",
    ad0.notStated === 1 && bn.standingOf(s, fixture.kit.memberIds.find((id) => bn.benchEntryOf(s, id)?.basis === "not-stated")) === "basis-not-stated",
    "one Not stated line");

  // -- Weighted interaction 1: the custody return.
  check("the out item stands absent on its custody row before the return",
    bn.presenceOf(s, outItem) === "absent" &&
      fixture.custody.find((c) => c.itemId === outItem)?.id === outRowId,
    `${outItem} on ${outRowId}`);
  const byOther = bn.returnItem(s, outItem, damagedCondition, "Maintainer");
  check("a custody return by a non-Custodian is refused",
    byOther.refusal !== null && byOther.state === s, byOther.refusal ?? "");
  s = bn.returnItem(s, outItem, damagedCondition, C).state;
  const landed = bn.benchEntryOf(s, outItem);
  check("check 1: the damaged return lands the item on the bench in the same act — presence line present-available, bench line Benched (Damaged on return, since the act date, dwell 0), neither overwriting the other",
    bn.presenceOf(s, outItem) === "present-available" && bn.standingOf(s, outItem) === "benched" &&
      landed?.basis === "damaged-on-return" && landed?.since === fixture.asOf && landed?.dwell === 0,
    `${outItem}: presence present-available, bench since ${landed?.since} dwell ${landed?.dwell}`);
  check("the bench gains the returned item in the damaged group",
    bn.benchGroups(s).find((g) => g.basis === "damaged-on-return").entries.some((e) => e.itemId === outItem) &&
      bn.benchCount(s) === benchAtLoad.total + 1,
    `bench ${bn.benchCount(s)} items`);
  const un1 = bn.unadjustedKitRead(s);
  const ad1 = bn.adjustedKitRead(s);
  check("check 3: after the return the unadjusted read moves the line Absent to Available while the adjusted read recomputes (Benched +1), the two reads standing together",
    un1.available === kitAtLoad.available + 1 && un1.absent === kitAtLoad.absent - 1 &&
      ad1.available === kitAdjustedAtLoad.available && ad1.absent === kitAdjustedAtLoad.absent - 1 &&
      ad1.benched === kitAdjustedAtLoad.benched + 1 && ad1.notStated === kitAdjustedAtLoad.notStated,
    `unadjusted Available ${un1.available} · Absent ${un1.absent}; adjusted Available ${ad1.available} · Absent ${ad1.absent} · Benched ${ad1.benched} · Not stated ${ad1.notStated}`);
  if (serviceableItem) {
    let s2 = bn.initialBenchState(fixture);
    s2 = bn.returnItem(s2, serviceableItem.itemId, "Serviceable", C).state;
    check("a serviceable return restores present-available and stands in no bench entry",
      bn.presenceOf(s2, serviceableItem.itemId) === "present-available" &&
        bn.benchEntryOf(s2, serviceableItem.itemId) === null &&
        bn.standingOf(s2, serviceableItem.itemId) === "present-available",
      `${serviceableItem.itemId} returned serviceable`);
  }
  if (damagedItem) {
    check("the fixture's own serviceable return stands present-available at load (the extract's standing form)",
      bn.presenceOf(bn.initialBenchState(fixture), damagedItem) === "present-available" &&
        bn.benchEntryOf(bn.initialBenchState(fixture), damagedItem) === null,
      `${damagedItem} returned serviceable in the extract`);
  }

  // -- Weighted interaction 3: the bench exit.
  const exitByOther = bn.exitBench(s, exitItem, "Recovered", "Maintainer");
  check("a bench exit by a non-Custodian is refused",
    exitByOther.refusal !== null && exitByOther.state === s, exitByOther.refusal ?? "");
  s = bn.exitBench(s, exitItem, "Recovered", C).state;
  const closed = s.exits[exitItem];
  check("check 4: the exit closes dwell into the item's history — since date, exit date, dwell closed, act and author named",
    bn.benchEntryOf(s, exitItem) === null && closed?.dwellClosed === exitClosed &&
      closed?.exitBasis === "Recovered" && closed?.author === C && closed?.exitDate === fixture.asOf &&
      bn.historyOf(s, exitItem).some((h) => h.kind === "bench-exit" && h.author === C &&
        h.text.includes(`dwell closed at ${exitClosed} days`)),
    `${exitItem}: dwell closed at ${closed?.dwellClosed} days by ${closed?.author}`);
  const ad2 = bn.adjustedKitRead(s);
  check("check 3: after the exit the bench and both kit reads recompute",
    bn.benchCount(s) === benchAtLoad.total &&
      ad2.benched === kitAdjustedAtLoad.benched && ad2.available === kitAdjustedAtLoad.available + 1 &&
      bn.unadjustedKitRead(s).available === kitAtLoad.available + 1,
    `adjusted Available ${ad2.available} · Benched ${ad2.benched}; bench ${bn.benchCount(s)} items`);

  // -- Check 5: the disposition proposal.
  if (proposalItem) {
    const standingBefore = bn.standingOf(s, proposalItem);
    const benchBefore = bn.benchCount(s);
    s = bn.proposeDisposition(s, proposalItem, proposalName, C).state;
    check("check 5: the disposition proposal records a decision in the item's history and performs no lifecycle act — standings unmoved, CB-SF6 stated on the proposal's face",
      bn.historyOf(s, proposalItem).some((h) => h.kind === "disposition-proposal" &&
        h.text.includes(proposalName) && /CB-SF6/.test(h.text)) &&
        bn.standingOf(s, proposalItem) === standingBefore && bn.benchCount(s) === benchBefore &&
        s.proposals[proposalItem]?.[0]?.disposition === proposalName,
      `${proposalItem}: proposal "${proposalName}" recorded by ${C}`);
  }
  check("check 5: the SF6 and SF2 bounds stand on the surface's face in the backlog's terms",
    /CB-SF6/.test(bn.SF6_BOUND) && /turn-ins/.test(bn.SF6_BOUND) && /CB-SF2/.test(bn.SF2_BOUND) &&
      /no decision act/i.test(bn.SF2_BOUND) && /D2/.test(bn.D2_BOUND),
    "CB-SF6 and CB-SF2 stated; D2 carried");

  // -- Check 4: persistence, read back whole, no silent reset.
  const adapter = new storageMod.OfflineFileStorageAdapter(fixture.mosId);
  const saved = await bn.persistBench(adapter, s);
  const back = saved.ok ? await adapter.loadSnapshot(`bench-${fixture.population}`) : null;
  const restored = back ? bn.benchStateFromSnapshot(fixture, back.state) : null;
  check("check 4: the bench record persists through saveThroughAdapter under bench-<population> and reads back whole — standings persist with no silent reset",
    saved.ok && restored !== null &&
      bn.benchCount(restored) === bn.benchCount(s) &&
      bn.extractCounts(restored)["present-available"] === bn.extractCounts(s)["present-available"] &&
      bn.adjustedKitRead(restored).benched === bn.adjustedKitRead(s).benched &&
      restored.exits[exitItem]?.dwellClosed === exitClosed &&
      restored.returns[outItem]?.condition === damagedCondition &&
      (!proposalItem || restored.proposals[proposalItem]?.[0]?.disposition === proposalName),
    saved.message);
  const otherAdapter = new storageMod.OfflineFileStorageAdapter(pop === "eaf" ? "MOTOR-T-3521-3531" : "EAF-7011");
  const cross = await bn.persistBench(otherAdapter, s);
  check("a snapshot from another MOS namespace is refused by the sanctioned path",
    cross.ok === false, cross.message);
  const descriptor = persist.checkRecordWrite(bn.benchWriteDescriptor());
  check("the bench write descriptor passes the persistence contract",
    descriptor.ok, descriptor.violations.join("; "));

  results[pop] = done();
}

await runPop({
  pop: "eaf", label: "EAF", regCount: 1727,
  benchAtLoad: {
    total: 9,
    damaged: "ITM-00799:49,ITM-00772:36,ITM-00755:16",
    calibration: "ITM-00771:45,ITM-00750:28,ITM-01456:10",
    awp: "ITM-00792:23,ITM-00791:7",
    notStated: "ITM-00751:13",
  },
  extractAtLoad: { present: 15, absent: 2, benched: 8, notStated: 1 },
  kitAtLoad: { available: 18, absent: 2 },
  kitAdjustedAtLoad: { available: 15, absent: 2, benched: 2, notStated: 1 },
  outItem: "ITM-00748", outRowId: "CU-FIX-EAF-T20-6",
  damagedCondition: "Damaged — shaft bent",
  serviceableItem: null, damagedItem: "ITM-00747",
  exitItem: "ITM-00755", exitClosed: 16,
  proposalItem: "ITM-00799", proposalName: "Turn-in",
});

await runPop({
  pop: "motor_t", label: "Motor Transport", regCount: 80,
  benchAtLoad: {
    total: 4,
    damaged: "MT-00060:32",
    calibration: "MT-00053:21",
    awp: "MT-00058:14",
    notStated: "MT-00054:8",
  },
  extractAtLoad: { present: 15, absent: 1, benched: 3, notStated: 1 },
  kitAtLoad: { available: 19, absent: 1 },
  kitAdjustedAtLoad: { available: 15, absent: 1, benched: 3, notStated: 1 },
  outItem: "MT-00057", outRowId: "CU-FIX-MT-T20-3",
  damagedCondition: "Damaged — thread stripped",
  serviceableItem: { itemId: "MT-00057" }, damagedItem: null,
  exitItem: "MT-00060", exitClosed: 32,
  proposalItem: null, proposalName: null,
});

// -- Write-path and decision-act source scans over the lane's code.
{
  const files = [
    "src/core/bench/bench.ts",
    "src/core/ports/useBench.ts",
    "src/themes/g-c4-unified/bench/BenchView.tsx",
  ];
  const banned = ["waveAStore", "putTriageDecision", "putCustodyEvent", "putTurnoverSnapshot", "eaf-wave-a-v1"];
  const hits = [];
  for (const f of files) {
    if (!existsSync(join(ROOT, f))) { hits.push(`${f}: missing`); continue; }
    const text = readFileSync(join(ROOT, f), "utf-8");
    for (const b of banned) if (text.includes(b)) hits.push(`${f}: ${b}`);
  }
  const core = readFileSync(join(ROOT, "src/core/bench/bench.ts"), "utf-8");
  const okPath = hits.length === 0 && core.includes("saveThroughAdapter");
  console.log(`${okPath ? "PASS" : "FAIL"} no side-store write stands in the bench code; its only write path is saveThroughAdapter${hits.length ? " — " + hits.join("; ") : ""}`);
  if (okPath) totalPass++; else totalFail++;

  const exportNames = [...core.matchAll(/export function (\w+)/g)].map((m) => m[1]);
  const lifecycleActs = exportNames.filter((n) => /turnIn|cannibali|install|order|transfer|accept|proceed|waive|dispatch/i.test(n));
  const okActs = lifecycleActs.length === 0;
  console.log(`${okActs ? "PASS" : "FAIL"} check 5: no turn-in, cannibalisation, or decision act stands among the bench core's acts (CB-SF6, CB-SF2)${lifecycleActs.length ? " — " + lifecycleActs.join(", ") : ""}`);
  if (okActs) totalPass++; else totalFail++;
}

console.log(`\nsummary: EAF ${results.eaf.pass}/${results.eaf.checks}, Motor Transport ${results.motor_t.pass}/${results.motor_t.checks}, source scans 2; ${totalPass} passed, ${totalFail} failed in all`);
console.log(totalFail ? `${totalFail} FAILURES` : "ALL PASS");
process.exit(totalFail ? 1 : 0);
