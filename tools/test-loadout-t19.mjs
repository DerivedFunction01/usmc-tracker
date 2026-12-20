/**
 * T19 Loadout Solver trace harness (round 14, lane L14.1):
 * the theme's six priced checks exercised directly against
 * both populations' re-grounded data, in the step-6 lane form
 * (per population: checks with pass/fail counts).
 *
 * Grounding: every fixture fact the register serves
 * (identifiers, names, part numbers, required quantities,
 * locations, on-hand counts) is asserted against the register
 * of record — the Motor Transport pack's own register CSVs in
 * this tree (packs/motor_t/assets/register/) and, for EAF, the
 * register of record the events harness uses
 * (~/workspace/eaf-inventory-tracker/fixtures/register/,
 * overridable with EAF_REGISTER_DIR). The registers win: a
 * disagreement fails the grounding check. Least-broken gaps
 * and whole-set trade costs are recomputed from the register
 * in this harness, not read off the solver's own arithmetic.
 *
 * Acts are performed through the core solver acts only, and
 * the decision record is persisted through the persistence
 * contract's sanctioned path (persistSolver ->
 * saveThroughAdapter) against GC4's offline StorageAdapter,
 * then read back whole.
 *
 *   node tools/test-loadout-t19.mjs
 */
import { build } from "esbuild";
import { mkdtempSync, readFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const outDir = mkdtempSync(join(tmpdir(), "loadout-t19-"));

async function bundle(entry, name) {
  const out = join(outDir, name);
  await build({
    entryPoints: [join(ROOT, entry)],
    bundle: true, format: "esm", platform: "neutral", outfile: out, logLevel: "silent",
  });
  return import(pathToFileURL(out).href);
}

const sv = await bundle("src/core/solver/solver.ts", "solver.mjs");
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
  const summary = () => {
    results[popLabel] = {
      checks: checks.length,
      pass: checks.filter((c) => c.pass).length,
      fail: checks.filter((c) => !c.pass).length,
    };
    console.log(`-- ${popLabel}: ${results[popLabel].pass}/${results[popLabel].checks} PASS`);
  };
  return { check, summary };
}

function groundFixture(check, fixture, reg) {
  let whole = 0, ok = 0;
  for (const line of fixture.goal.lines) {
    for (const s of line.sources) {
      whole++;
      const r = reg.byId.get(s.sourceId);
      if (!r) { console.log(`  grounding miss ${s.sourceId}: absent`); continue; }
      const nameOk = (r.name_as_written || r.canonical_name) === s.itemName;
      const partOk = (r.part_number || null) === s.partNumber;
      const ohOk = (r.qty_on_hand === "" ? null : Number(r.qty_on_hand)) === s.onHand;
      // The holder stands as the register states it: the row's
      // location where one stands (EAF), else its system_or_kit
      // (Motor Transport rows state no location).
      const locOk = r.location === s.holder || r.system_or_kit === s.holder;
      if (nameOk && partOk && ohOk && locOk) ok++;
      else console.log(`  grounding miss ${s.sourceId}: name=${nameOk} part=${partOk} onHand=${ohOk} holder=${locOk}`);
    }
  }
  check("every fixture source is grounded in the register (name, part, on-hand, holder)",
    ok === whole, `${ok}/${whole} sources`);
}

async function runEaf() {
  console.log(`\n== population: EAF ==`);
  const { check, summary } = makeCheck("EAF");
  const fixture = sv.SOLVER_FIXTURES.eaf;
  const goal = fixture.goal;
  const reg = loadRegister("eaf");

  check("register population stands whole", reg.items.length === 1727, `${reg.items.length} items`);
  groundFixture(check, fixture, reg);

  // Goal lines whose required quantity the register states:
  // the KIT-DCP-F83 rows state them, and the fixture agrees.
  const reqGrounded = { L1: "ITM-00747", L2: "ITM-00748", L3: "ITM-00755", L4: "ITM-00751" };
  let reqOk = 0;
  for (const [lineId, itemId] of Object.entries(reqGrounded)) {
    const line = goal.lines.find((l) => l.lineId === lineId);
    if (Number(reg.byId.get(itemId).qty_required) === line.required) reqOk++;
  }
  check("the goal's stated quantities agree with the register where the register states them",
    reqOk === 4, `${reqOk}/4 lines`);

  const base = sv.solve(goal, sv.EMPTY_CONSTRAINTS);

  // Priced check 1: whole sets only.
  check("check 1: every proposal is a whole set (all goal lines, drawn as one set)",
    base.length > 0 && base.every((c) => c.lines.length === goal.lines.length),
    `${base.length} candidate sets`);
  check("check 1: a complete kit stands at the head of the ranking",
    base[0]?.complete === true && base[0].totals.unitsMissing === 0,
    base[0] ? `${base[0].id} units ${base[0].totals.unitsDrawn}/${base[0].totals.unitsRequired}` : "none");

  // Priced check 2: the unverifiable list.
  const unver = sv.unverifiableList(goal);
  check("check 2: the unverifiable list stands with its ground (count not stated)",
    unver.length === 4 && unver.every((u) => reg.byId.get(u.sourceId).qty_on_hand === "" && /count not stated/.test(u.ground)),
    unver.map((u) => u.sourceId).join(", "));
  const unverIds = new Set(unver.map((u) => u.sourceId));
  check("check 2: no proposal contains an unverifiable item",
    base.every((c) => c.lines.every((l) => l.draws.every((d) => !unverIds.has(d.sourceId)))));

  // Priced check 4: the whole trade, recomputed from the register.
  let tradeOk = 0, tradeWhole = 0;
  for (const c of base) {
    const drawnBy = new Map();
    for (const l of c.lines) for (const d of l.draws) drawnBy.set(d.sourceId, (drawnBy.get(d.sourceId) ?? 0) + d.qty);
    for (const t of c.trades) {
      tradeWhole++;
      const kit = goal.otherKits.find((k) => k.kitId === t.kitId);
      const kl = kit.lines.find((x) => x.partNumber === t.partNumber);
      const held = kl.sourceIds.reduce((n, id) => n + Number(reg.byId.get(id).qty_on_hand), 0);
      const drawn = kl.sourceIds.reduce((n, id) => n + (drawnBy.get(id) ?? 0), 0);
      const before = Math.max(0, kl.required - held);
      const after = Math.max(0, kl.required - (held - drawn));
      if (t.missingBefore === before && t.missingAfter === after && t.drawn === drawn) tradeOk++;
      else console.log(`  trade miss ${c.id} ${t.kitId} ${t.partNumber}: solver ${t.missingBefore}->${t.missingAfter} vs register ${before}->${after}`);
    }
  }
  check("check 4: every candidate drawing from another kit names the cost on that kit, recomputed from the register",
    tradeWhole > 0 && tradeOk === tradeWhole, `${tradeOk}/${tradeWhole} trade lines`);

  // Priced check 3: regeneration under lock and exclude steering.
  let s = sv.initialSolverState(fixture);
  const lockedRes = sv.lockHolder(s, "L1", "ITM-01654", sv.SUPERVISOR);
  check("check 3: locking a holder is the Supervisor's act (a non-Supervisor is refused)",
    !lockedRes.refusal && Boolean(sv.lockHolder(s, "L1", "ITM-01654", "Maintainer").refusal));
  s = lockedRes.state;
  const afterLock = sv.solve(goal, s.constraints);
  check("check 3: locking regenerates the candidate space in the same act, answering the lock",
    afterLock.length > 0 && afterLock.every((c) => {
      const l1 = c.lines.find((l) => l.lineId === "L1");
      return l1.draws.length === 1 && l1.draws[0].sourceId === "ITM-01654";
    }), `${afterLock.length} sets, all drawing L1 from ITM-01654 only`);
  check("check 3: locking an unverifiable source is refused (it cannot stand as a holder)",
    Boolean(sv.lockHolder(s, "L1", "ITM-00747", sv.SUPERVISOR).refusal));

  const exclRes = sv.setHolderExcluded(sv.initialSolverState(fixture), "DCP kit case 5103", true, sv.SUPERVISOR);
  const afterExcl = sv.solve(goal, exclRes.state.constraints);
  check("check 3: excluding a holder regenerates with no draw from that holder",
    afterExcl.length > 0 && afterExcl.every((c) => c.lines.every((l) => l.draws.every((d) => d.holder !== "DCP kit case 5103"))));

  // Priced check 5: the least-broken set under the exclusion,
  // gaps recomputed from the register.
  const recomputed = goal.lines.map((line) => {
    const eligible = line.sources.filter((x) => x.onHand !== null && x.holder !== "DCP kit case 5103");
    const total = eligible.reduce((n, x) => n + x.onHand, 0);
    return { lineId: line.lineId, missing: Math.max(0, line.required - total) };
  }).filter((g) => g.missing > 0);
  const lb = afterExcl[0];
  check("check 5: where no complete kit exists under the constraints, one least-broken set stands",
    afterExcl.length === 1 && lb && lb.complete === false,
    lb ? `gaps ${lb.gaps.map((g) => `${g.lineId}:${g.missing}`).join(", ")}` : "none");
  check("check 5: the least-broken set's gaps are the exact lines and quantities the served standings cannot supply (recomputed)",
    lb && lb.gaps.length === recomputed.length &&
      lb.gaps.every((g) => recomputed.find((r) => r.lineId === g.lineId)?.missing === g.missing),
    `recomputed ${recomputed.map((g) => `${g.lineId}:${g.missing}`).join(", ")}`);

  // Priced check 6: decision, not movement.
  const beforeApply = JSON.stringify(sv.solve(goal, sv.EMPTY_CONSTRAINTS));
  let st = sv.initialSolverState(fixture);
  const applied = sv.applyCandidate(st, "SET-1", sv.MAINTENANCE_CONTROL, "2026-12-20");
  check("check 6: applying a set records Maintenance Control's dated, authored decision",
    !applied.refusal && applied.state.decisions.length === 1 &&
      applied.state.decisions[0].author === sv.MAINTENANCE_CONTROL &&
      applied.state.decisions[0].date === "2026-12-20" &&
      applied.state.decisions[0].candidateId === "SET-1",
    applied.refusal ?? applied.state.decisions[0]?.id ?? "");
  check("check 6: the decision record carries the whole-set trade on its face",
    applied.state.decisions[0]?.trades.length > 0);
  check("check 6: applying the set moves no stock (the candidate space is unchanged)",
    JSON.stringify(sv.solve(goal, sv.EMPTY_CONSTRAINTS)) === beforeApply);
  check("check 6: a decision by any other author is refused, and an undated one is refused",
    Boolean(sv.applyCandidate(st, "SET-1", sv.SUPERVISOR, "2026-12-20").refusal) &&
    Boolean(sv.applyCandidate(st, "SET-1", sv.MAINTENANCE_CONTROL, "").refusal));

  st = applied.state;
  const adapter = new storageMod.OfflineFileStorageAdapter(fixture.mosId);
  const saved = await sv.persistSolver(adapter, st);
  const back = saved.ok ? await adapter.loadSnapshot(`solver-${fixture.population}`) : null;
  check("the decision record persists through saveThroughAdapter and reads back whole",
    saved.ok && back?.state?.decisions?.length === 1 && back.state.decisions[0].id === st.decisions[0].id,
    saved.message);
  const otherAdapter = new storageMod.OfflineFileStorageAdapter("MOTOR-T-3521-3531");
  const cross = await sv.persistSolver(otherAdapter, st);
  check("a snapshot from another MOS namespace is refused by the sanctioned path",
    cross.ok === false, cross.message);
  const descriptor = persist.checkRecordWrite(sv.solverWriteDescriptor());
  check("the solver write descriptor passes the persistence contract",
    descriptor.ok, descriptor.violations.join("; "));

  // No side store, no movement act anywhere in the lane's files.
  const laneFiles = [
    "src/core/solver/solver.ts",
    "src/core/ports/useSolver.ts",
    "src/themes/g-c4-unified/loadout/LoadoutSolverView.tsx",
  ];
  const blob = laneFiles.map((f) => readFileSync(join(ROOT, f), "utf-8")).join("\n");
  check("check 6: a scan finds no side-store write and no custody or session act on the build",
    !/putTriageDecision|putCustodyEvent|putTurnoverSnapshot|waveAStore|eaf-wave-a-v1/.test(blob) &&
    !/export function (checkout|issue|returnItem|openSession|countItem)/.test(blob));

  summary();
}

async function runMt() {
  console.log(`\n== population: Motor Transport ==`);
  const { check, summary } = makeCheck("Motor Transport");
  const fixture = sv.SOLVER_FIXTURES.motor_t;
  const goal = fixture.goal;
  const reg = loadRegister("motor_t");

  check("register population stands whole (the step-3 pack register in the tree)",
    reg.items.length === 80, `${reg.items.length} items`);
  check("the Motor Transport register states no on-hand count for any row",
    reg.items.every((r) => r.qty_on_hand === ""),
    `${reg.items.filter((r) => r.qty_on_hand === "").length}/80 rows blank`);
  groundFixture(check, fixture, reg);
  let reqOk = 0;
  for (const line of goal.lines) {
    const src = line.sources[0];
    if (Number(reg.byId.get(src.sourceId).qty_required) === line.required) reqOk++;
  }
  check("the goal's stated quantities agree with the pack register",
    reqOk === goal.lines.length, `${reqOk}/${goal.lines.length} lines`);

  const sets = sv.solve(goal, sv.EMPTY_CONSTRAINTS);
  const unver = sv.unverifiableList(goal);
  check("check 2: every Motor Transport source stands unverifiable, with its ground",
    unver.length === 3 && unver.every((u) => /count not stated/.test(u.ground)),
    unver.map((u) => u.sourceId).join(", "));
  check("check 1/2: no candidate draws on this population (whole sets only, none manufactured)",
    sets.every((c) => c.lines.every((l) => l.draws.length === 0)));

  // Priced check 5, recomputed from the pack register: with no
  // stated on-hand anywhere, every line's gap is its full
  // required quantity.
  const recomputed = goal.lines.map((line) => ({ lineId: line.lineId, missing: line.required }));
  const lb = sets[0];
  check("check 5: the least-broken set stands with its full gaps named, recomputed from the register",
    sets.length === 1 && lb.complete === false &&
      lb.gaps.length === recomputed.length &&
      lb.gaps.every((g) => recomputed.find((r) => r.lineId === g.lineId)?.missing === g.missing),
    lb ? lb.gaps.map((g) => `${g.lineId}:${g.missing}`).join(", ") : "none");
  check("check 4: no trade stands on this population (no other kit is drawn on, none invented)",
    sets.every((c) => c.trades.length === 0) && goal.otherKits.length === 0);

  let st = sv.initialSolverState(fixture);
  const applied = sv.applyCandidate(st, "SET-1", sv.MAINTENANCE_CONTROL, "2026-12-20");
  check("check 6: applying the least-broken set records the dated, authored decision with its gaps on the record",
    !applied.refusal && applied.state.decisions.length === 1 &&
      applied.state.decisions[0].gaps.length === 3,
    applied.refusal ?? "");
  st = applied.state;
  const adapter = new storageMod.OfflineFileStorageAdapter(fixture.mosId);
  const saved = await sv.persistSolver(adapter, st);
  const back = saved.ok ? await adapter.loadSnapshot(`solver-${fixture.population}`) : null;
  check("the decision record persists through saveThroughAdapter and reads back whole",
    saved.ok && back?.state?.decisions?.length === 1, saved.message);
  const otherAdapter = new storageMod.OfflineFileStorageAdapter("EAF-7011");
  const cross = await sv.persistSolver(otherAdapter, st);
  check("a snapshot from another MOS namespace is refused by the sanctioned path",
    cross.ok === false, cross.message);

  summary();
}

await runEaf();
await runMt();

console.log(`\n== T19 Loadout Solver trace: ${totalPass} pass, ${totalFail} fail ==`);
for (const [pop, r] of Object.entries(results)) console.log(`${pop}: ${r.pass}/${r.checks}`);
if (totalFail > 0) process.exit(1);
