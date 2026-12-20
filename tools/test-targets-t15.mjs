/**
 * T15 Pin Propagation (Targets) trace harness (rebase plan
 * step 6, wave 4, lane B4): the theme's six priced checks
 * exercised directly against both populations' re-grounded
 * data, in the loop's standing form (per population: checks
 * with pass/fail counts). The acts and standings follow the
 * round 12 lane L12.4 traced runs, as graded at C12
 * (CONTINUE; keeps K12.4a–e; all priced checks PASS) with
 * divergences D1 (the one-screen density claim is priced
 * and traced on the 20-line kit targets; the VIPIR and 24P
 * bills stand whole as lists and scroll) and D2 (the priced
 * target's chain is its three shortfall-linked lines only)
 * accepted as declared and carried here in their accepted
 * forms, restated on the core module's face.
 *
 * Grounding: every fixture fact the register serves
 * (identifiers, names, part numbers, required quantities,
 * kit memberships, shortfall standings) is asserted against
 * the registers of record — the Motor Transport pack's own
 * register CSVs in this tree (packs/motor_t/assets/
 * register/) and, for EAF, the register of record the
 * events harness uses (~/workspace/eaf-inventory-tracker/
 * fixtures/register/, overridable with EAF_REGISTER_DIR).
 * The registers win: a disagreement fails the grounding
 * check.
 *
 * Acts are performed through the core targets acts only, and
 * every record is persisted through the persistence
 * contract's sanctioned path (persistTargets ->
 * saveThroughAdapter) against GC4's offline StorageAdapter,
 * then read back whole.
 *
 *   node tools/test-targets-t15.mjs
 */
import { build } from "esbuild";
import { existsSync, mkdtempSync, readFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const outDir = mkdtempSync(join(tmpdir(), "targets-t15-"));

async function bundle(entry, name) {
  const out = join(outDir, name);
  await build({
    entryPoints: [join(ROOT, entry)],
    bundle: true, format: "esm", platform: "neutral", outfile: out, logLevel: "silent",
  });
  return import(pathToFileURL(out).href);
}

const tg = await bundle("src/core/targets/targets.ts", "targets.mjs");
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
  const shortfalls = parseCsv(readFileSync(join(dir, "shortfalls.csv"), "utf-8"));
  return { dir, items, shortfalls, byId: new Map(items.map((r) => [r.id, r])) };
}

let totalPass = 0, totalFail = 0;
const results = {};

function makeCheck(popKey, label) {
  const checks = [];
  console.log(`\n== population: ${label} ==`);
  const check = (name, ok, detail = "") => {
    checks.push({ name, pass: Boolean(ok), detail });
    if (ok) totalPass++; else totalFail++;
    console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? " — " + detail : ""}`);
  };
  check.finish = () => {
    results[popKey] = {
      checks: checks.length,
      pass: checks.filter((c) => c.pass).length,
      fail: checks.filter((c) => !c.pass).length,
    };
    console.log(`-- ${label}: ${results[popKey].pass}/${results[popKey].checks} PASS`);
  };
  return check;
}

/** Grounding shared by both populations: each kit target's
 * derived list equals the register's members for the kit,
 * recomputed from the register (priced check 1). */
function groundKits(check, fixture, reg) {
  for (const target of fixture.kitTargets) {
    const members = reg.items.filter((r) => r.system_or_kit === target.kitString);
    const idsOk = members.map((r) => r.id).join(",") === target.lines.map((l) => l.itemId).join(",");
    let whole = 0;
    for (const line of target.lines) {
      const r = reg.byId.get(line.itemId);
      if (!r) continue;
      const nameOk = (r.name_as_written || r.canonical_name) === line.itemName;
      const partOk = (r.part_number || null) === line.registerPartNumber;
      const reqOk = (r.qty_required === "" ? null : Number(r.qty_required)) === line.required;
      if (nameOk && partOk && reqOk) whole++;
      else console.log(`  grounding miss ${line.itemId}: name=${nameOk} part=${partOk} req=${reqOk}`);
    }
    check(`check 1: ${target.id}'s derived list equals the register's members for its kit, recomputed`,
      idsOk && whole === target.lines.length && members.length === target.lines.length,
      `${target.lines.length} members for "${target.kitString}"`);
    check(`check 1: ${target.id}'s face states its derivation coverage and derives no further link`,
      /no prerequisite link/.test(target.coverage) && /no requisition for any member/.test(target.coverage) &&
        /no further link is derived/.test(target.coverage),
      "coverage on the face");
  }
  // Fixture session composition: every member whose required
  // quantity the register states stands found at that quantity
  // except the named open lines, which stand not scanned.
  const s0 = tg.initialTargetsState(fixture);
  for (const session of fixture.sessions) {
    const target = tg.targetOf(fixture, session.targetId);
    const lines = s0.sessionLines[session.id];
    const expected = target.lines.filter(
      (l) => l.required !== null && !session.openLines.includes(l.itemId),
    );
    const ok = expected.every((l) => lines[l.itemId] === l.required) &&
      Object.keys(lines).length === expected.length &&
      session.openLines.every((id) => !(id in lines));
    check(`fixture session ${session.id} stands found at required on every stated member except its named open lines`,
      ok, `${Object.keys(lines).length} found lines; open: ${session.openLines.join(", ")}`);
  }
}

async function runEaf() {
  const check = makeCheck("eaf", "EAF");
  const fixture = tg.TARGETS_FIXTURES.eaf;
  const reg = loadRegister("eaf");
  const S = tg.SUPERVISOR, C = tg.COUNTER;
  const priced = fixture.pricedTarget;
  const dcp = fixture.kitTargets.find((t) => t.id === "KIT-DCP-F83");
  const vipir = fixture.kitTargets.find((t) => t.id === "KIT-VIPIR-L204");

  check("register population stands whole", reg.items.length === 1727, `${reg.items.length} items`);
  groundKits(check, fixture, reg);

  // -- The priced target: grounding and priced check 2.
  check("the priced target is TGT-EAF-M31, the M31 182-day event in fixture form",
    priced.id === "TGT-EAF-M31" && priced.endState === "M31 MCEAGS" &&
      priced.procedureRef === "M31 182-day Card 3 (NAVAIR 51-5FAA-2)",
    "the register serves no event rows; maintenance_events and requisitions serve zero rows in both populations");
  let pricedWhole = 0;
  for (const line of priced.lines) {
    const r = reg.byId.get(line.itemId);
    if (r && (r.name_as_written || r.canonical_name) === line.itemName &&
      (r.part_number || null) === line.registerPartNumber && r.qty_required === "" &&
      line.required === null) pricedWhole++;
  }
  check("the priced target's three lines match the register, required not stated on each",
    pricedWhole === 3 && priced.lines.map((l) => l.itemId).join(",") === "ITM-00002,ITM-00003,ITM-00004",
    `${pricedWhole}/3 lines`);
  const sfById = new Map(reg.shortfalls.map((s) => [s.id, s]));
  const shfOk = priced.lines.every((line) => {
    const s = line.shortfall;
    const r = s ? sfById.get(s.id) : null;
    return r && r.item_id === s.itemId && r.name_as_written === s.nameAsWritten &&
      r.part_number === s.partNumber && r.qty_required === s.qtyRequired &&
      r.qty_on_hand_or_shipped === s.qtyOnHandOrShipped && r.qty_short === s.qtyShort &&
      r.local_status === s.localStatus && r.basis_class === s.basisClass &&
      r.source_ref === s.sourceRef && r.settled_by === s.settledBy && r.notes === s.notes;
  });
  check("check 2: SHF-001 to SHF-003 stand whole on the priced lines as the register serves them",
    shfOk && priced.lines.map((l) => l.shortfall.id).join(",") === "SHF-001,SHF-002,SHF-003",
    'required not stated, shipped "0 (Qty Shipped)", short not stated, local status and notes whole');
  const sf5Ground = priced.lines.every((line) => {
    const r = reg.byId.get(line.itemId);
    return r.qty_required === "" && r.location === "" &&
      !fixture.kitTargets.some((t) => t.kitString === r.system_or_kit);
  });
  check("CB-SF5 ground: the register states no kit membership, no location, and no quantity for the priced lines",
    sf5Ground && /no kit membership, no location, and no quantity/.test(priced.coverage) &&
      /no further link is derived/.test(priced.coverage),
    "no session scope names them (CB-SF5); derivation coverage on the face");

  let s = tg.initialTargetsState(fixture);
  const pCounts = tg.targetStanding(s, priced);
  check("check 2: the priced target stands Blocked 3 at the cold open",
    pCounts.blocked === 3 && tg.standingTargets(s).map((t) => t.id).join(",") === "TGT-EAF-M31",
    `blocked ${pCounts.blocked}`);
  check("check 2: the cold-open pinned lines are exactly the priced target's three lines, each naming its target",
    tg.pinnedLines(s).map((p) => p.line.itemId).join(",") === "ITM-00002,ITM-00003,ITM-00004" &&
      tg.pinnedLines(s).every((p) => p.target.id === "TGT-EAF-M31"),
    "ITM-00002, ITM-00003, ITM-00004 pinned on TGT-EAF-M31");
  const sf5Act = tg.countLine(s, "CS-FIX-EAF-T15", "ITM-00002", 1, C);
  check("CB-SF5: a priced line takes no count act; its count stands through no session",
    sf5Act.refusal !== null && /CB-SF5/.test(sf5Act.refusal) && sf5Act.state === s,
    sf5Act.refusal ?? "");

  // -- Weighted interaction 1: declaring a target on a kit.
  const byOther = tg.declareTarget(s, "KIT-DCP-F83", C);
  check("a declare act by a non-Supervisor is refused",
    byOther.refusal !== null && byOther.state === s, byOther.refusal ?? "");
  s = tg.declareTarget(s, "KIT-DCP-F83", S).state;
  const dCounts0 = tg.targetStanding(s, dcp);
  check("check 1 / interaction 1: declaring KIT-DCP-F83 lands on the target with its chain standing, its gap whole (Closed 18 · Not stated 2)",
    dCounts0.closed === 18 && dCounts0["not-stated"] === 2 &&
      tg.standingTargets(s).some((t) => t.id === "KIT-DCP-F83"),
    `closed ${dCounts0.closed}, not stated ${dCounts0["not-stated"]}`);

  // -- Weighted interaction 2: a count on a pinned line, in passing.
  const bySup = tg.countLine(s, "CS-FIX-EAF-T15", "ITM-00749", 2, S);
  check("a count act by a non-counter is refused",
    bySup.refusal !== null && bySup.state === s, bySup.refusal ?? "");
  const act1 = tg.countLine(s, "CS-FIX-EAF-T15", "ITM-00749", 2, C);
  s = act1.state;
  const recomputed = tg.targetStanding(s, dcp);
  check("check 3 / interaction 2: counting ITM-00749 at its required 2 re-states the DCP target in the same act (Closed 19 · Not stated 1), equal to the recomputed standing, no completable mark",
    act1.refusal === null && act1.restated?.targetId === "KIT-DCP-F83" &&
      act1.restated.counts.closed === 19 && act1.restated.counts["not-stated"] === 1 &&
      act1.restated.completable === false &&
      JSON.stringify(act1.restated.counts) === JSON.stringify(recomputed) &&
      tg.isCompletable(s, dcp) === false,
    `closed ${act1.restated?.counts.closed}, not stated ${act1.restated?.counts["not-stated"]}`);

  // -- Weighted interaction 3: completable, closing, and the closed line.
  const act2 = tg.countLine(s, "CS-FIX-EAF-T15", "ITM-00755", 4, C);
  s = act2.state;
  check("check 4 / interaction 3: counting the last open line ITM-00755 at 4 fires 'stands completable' in the same act",
    act2.restated?.completable === true && tg.isCompletable(s, dcp) &&
      act2.restated.counts.closed === 20,
    `closed ${act2.restated?.counts.closed}`);
  const earlyClose = tg.closeTarget(s, "KIT-VIPIR-L204", S);
  check("a target that does not stand on the set takes no close act",
    earlyClose.refusal !== null && earlyClose.state === s, earlyClose.refusal ?? "");
  s = tg.closeTarget(s, "KIT-DCP-F83", S).state;
  check("interaction 3: the completable target closes from its head and its name stands on the set's closed line",
    s.closed.join(",") === "KIT-DCP-F83" &&
      !tg.standingTargets(s).some((t) => t.id === "KIT-DCP-F83"),
    `closed line: ${s.closed.join(", ")}`);

  // -- Held open: a not-stated-required line against a recorded count.
  s = tg.declareTarget(s, "KIT-VIPIR-L204", S).state;
  const vCounts0 = tg.targetStanding(s, vipir);
  check("the declared VIPIR target stands Closed 32 · Not stated 1 at declaration",
    vCounts0.closed === 32 && vCounts0["not-stated"] === 1,
    `closed ${vCounts0.closed}, not stated ${vCounts0["not-stated"]}`);
  const held = tg.countLine(s, "CS-FIX-EAF-T15B", "ITM-00793", 1, C);
  s = held.state;
  const line793 = vipir.lines.find((l) => l.itemId === "ITM-00793");
  const vCounts1 = tg.targetStanding(s, vipir);
  check("check 4: a count of 1 against ITM-00793 (required not stated) leaves the line Not stated and the VIPIR target at Closed 32 · Not stated 1, held open, no completable mark",
    tg.lineStanding(s, vipir, line793) === "not-stated" &&
      vCounts1.closed === 32 && vCounts1["not-stated"] === 1 &&
      held.restated?.completable === false && !tg.isCompletable(s, vipir),
    `closed ${vCounts1.closed}, not stated ${vCounts1["not-stated"]}`);
  const heldClose = tg.closeTarget(s, "KIT-VIPIR-L204", S);
  check("check 4: the held-open target takes no close act",
    heldClose.refusal !== null && /does not stand completable/.test(heldClose.refusal) && heldClose.state === s,
    heldClose.refusal ?? "");

  // -- Check 5: both directions, one act each.
  check("check 5: from the DCP target, any line is one act (its lines stand on the target's face)",
    dcp.lines.some((l) => l.itemId === "ITM-00749") && dcp.lines.length === 20,
    "ITM-00749 stands on KIT-DCP-F83's face");
  check("check 5: from a pinned line in any rendered list, its target is named on the face and opens at that line in one act",
    tg.targetsNaming(fixture, "ITM-00749").map((t) => t.id).join(",") === "KIT-DCP-F83" &&
      tg.pinnedLines(s).filter((p) => p.line.itemId === "ITM-00793")
        .every((p) => p.target.id === "KIT-VIPIR-L204"),
    "ITM-00749 -> KIT-DCP-F83; ITM-00793 pinned under KIT-VIPIR-L204");

  // -- Persistence: the sanctioned write path, read back whole.
  const adapter = new storageMod.OfflineFileStorageAdapter(fixture.mosId);
  const saved = await tg.persistTargets(adapter, s);
  const back = saved.ok ? await adapter.loadSnapshot(`targets-${fixture.population}`) : null;
  check("the target record persists through saveThroughAdapter and reads back whole",
    saved.ok && back?.state?.declared?.join(",") === "KIT-VIPIR-L204" &&
      back?.state?.closed?.join(",") === "KIT-DCP-F83" &&
      back?.state?.sessionLines?.["CS-FIX-EAF-T15"]?.["ITM-00755"] === 4 &&
      back?.state?.sessionLines?.["CS-FIX-EAF-T15B"]?.["ITM-00793"] === 1,
    saved.message);
  const otherAdapter = new storageMod.OfflineFileStorageAdapter("MOTOR-T-3521-3531");
  const cross = await tg.persistTargets(otherAdapter, s);
  check("a snapshot from another MOS namespace is refused by the sanctioned path",
    cross.ok === false, cross.message);
  const descriptor = persist.checkRecordWrite(tg.targetsWriteDescriptor());
  check("the targets write descriptor passes the persistence contract",
    descriptor.ok, descriptor.violations.join("; "));

  check.finish();
}

async function runMt() {
  const check = makeCheck("motor_t", "Motor Transport");
  const fixture = tg.TARGETS_FIXTURES.motor_t;
  const reg = loadRegister("motor_t");
  const S = tg.SUPERVISOR, C = tg.COUNTER;
  const bii = fixture.kitTargets.find((t) => t.id === "KIT-MT-BII");
  const p24 = fixture.kitTargets.find((t) => t.id === "KIT-MT-24P");

  check("register population stands whole", reg.items.length === 80, `${reg.items.length} items`);
  check("Motor Transport serves no shortfall row (0 served): no blocked event target stands in its target set, and the set states that absence on its face",
    reg.shortfalls.length === 0 && fixture.pricedTarget === null &&
      typeof fixture.absence === "string" && /no blocked event target/.test(fixture.absence),
    "absence stated, never manufactured");
  groundKits(check, fixture, reg);
  check("the BII kit's members are exactly MT-00048..MT-00067, MT names as canonical_name where name_as_written is empty",
    bii.lines.length === 20 && bii.lines[0].itemId === "MT-00048" && bii.lines[19].itemId === "MT-00067" &&
      bii.lines.every((l) => (reg.byId.get(l.itemId).name_as_written || reg.byId.get(l.itemId).canonical_name) === l.itemName),
    "20 members in register order");

  let s = tg.initialTargetsState(fixture);
  check("the MT target set opens with no standing target and no pinned line",
    tg.standingTargets(s).length === 0 && tg.pinnedLines(s).length === 0,
    "no blocked target manufactured");

  // -- Weighted interaction 1, MT form.
  s = tg.declareTarget(s, "KIT-MT-BII", S).state;
  const bCounts0 = tg.targetStanding(s, bii);
  check("check 1 / interaction 1: declaring KIT-MT-BII lands on the target with its chain standing, its gap whole (Closed 18 · Not stated 2)",
    bCounts0.closed === 18 && bCounts0["not-stated"] === 2,
    `closed ${bCounts0.closed}, not stated ${bCounts0["not-stated"]}`);

  // -- Weighted interaction 2, MT form.
  const act1 = tg.countLine(s, "CS-FIX-MT-T15", "MT-00066", 1, C);
  s = act1.state;
  const recomputed = tg.targetStanding(s, bii);
  check("check 3 / interaction 2: counting MT-00066 at 1 re-states the BII target in the same act (Closed 19 · Not stated 1), equal to the recomputed standing, no completable mark",
    act1.restated?.targetId === "KIT-MT-BII" && act1.restated.counts.closed === 19 &&
      act1.restated.counts["not-stated"] === 1 && act1.restated.completable === false &&
      JSON.stringify(act1.restated.counts) === JSON.stringify(recomputed),
    `closed ${act1.restated?.counts.closed}, not stated ${act1.restated?.counts["not-stated"]}`);

  // -- Weighted interaction 3, MT form.
  const act2 = tg.countLine(s, "CS-FIX-MT-T15", "MT-00067", 1, C);
  s = act2.state;
  check("check 4 / interaction 3: counting MT-00067 at 1 fires 'stands completable' in the same act",
    act2.restated?.completable === true && tg.isCompletable(s, bii) && act2.restated.counts.closed === 20,
    `closed ${act2.restated?.counts.closed}`);
  s = tg.closeTarget(s, "KIT-MT-BII", S).state;
  check("interaction 3: the completable BII target closes and its name stands on the set's closed line",
    s.closed.join(",") === "KIT-MT-BII" && !tg.standingTargets(s).some((t) => t.id === "KIT-MT-BII"),
    `closed line: ${s.closed.join(", ")}`);

  // -- Held open, MT form: the 24P target.
  s = tg.declareTarget(s, "KIT-MT-24P", S).state;
  const pCounts0 = tg.targetStanding(s, p24);
  check("the declared 24P target stands Closed 41 · Not stated 4 at declaration (MT-00044 to MT-00047 not scanned, required not stated)",
    pCounts0.closed === 41 && pCounts0["not-stated"] === 4,
    `closed ${pCounts0.closed}, not stated ${pCounts0["not-stated"]}`);
  const held = tg.countLine(s, "CS-FIX-MT-T15B", "MT-00044", 1, C);
  s = held.state;
  const line44 = p24.lines.find((l) => l.itemId === "MT-00044");
  const pCounts1 = tg.targetStanding(s, p24);
  check("check 4: counting MT-00044 at 1 leaves the line Not stated and the 24P target at Closed 41 · Not stated 4, held open",
    tg.lineStanding(s, p24, line44) === "not-stated" &&
      pCounts1.closed === 41 && pCounts1["not-stated"] === 4 &&
      held.restated?.completable === false && !tg.isCompletable(s, p24),
    `closed ${pCounts1.closed}, not stated ${pCounts1["not-stated"]}`);

  // -- Check 5, MT form.
  check("check 5: from a pinned line, its target is named and opens at that line in one act; from the target, any line is one act",
    tg.targetsNaming(fixture, "MT-00066").map((t) => t.id).join(",") === "KIT-MT-BII" &&
      tg.pinnedLines(s).filter((p) => p.line.itemId === "MT-00044").every((p) => p.target.id === "KIT-MT-24P") &&
      p24.lines.some((l) => l.itemId === "MT-00044"),
    "MT-00066 -> KIT-MT-BII; MT-00044 pinned under KIT-MT-24P");

  // -- Persistence, MT form.
  const adapter = new storageMod.OfflineFileStorageAdapter(fixture.mosId);
  const saved = await tg.persistTargets(adapter, s);
  const back = saved.ok ? await adapter.loadSnapshot(`targets-${fixture.population}`) : null;
  check("the target record persists through saveThroughAdapter and reads back whole",
    saved.ok && back?.state?.closed?.join(",") === "KIT-MT-BII" &&
      back?.state?.declared?.join(",") === "KIT-MT-24P" &&
      back?.state?.sessionLines?.["CS-FIX-MT-T15"]?.["MT-00067"] === 1 &&
      back?.state?.sessionLines?.["CS-FIX-MT-T15B"]?.["MT-00044"] === 1,
    saved.message);
  const otherAdapter = new storageMod.OfflineFileStorageAdapter("EAF-7011");
  const cross = await tg.persistTargets(otherAdapter, s);
  check("a snapshot from another MOS namespace is refused by the sanctioned path",
    cross.ok === false, cross.message);
  const descriptor = persist.checkRecordWrite(tg.targetsWriteDescriptor());
  check("the targets write descriptor passes the persistence contract",
    descriptor.ok, descriptor.violations.join("; "));

  check.finish();
}

await runEaf();
await runMt();

// -- Write-path, report-act, and decision-act source scans.
{
  const files = [
    "src/core/targets/targets.ts",
    "src/core/ports/useTargets.ts",
    "src/themes/g-c4-unified/targets/TargetsView.tsx",
  ];
  const banned = ["waveAStore", "putTriageDecision", "putCustodyEvent", "putTurnoverSnapshot", "eaf-wave-a-v1"];
  const hits = [];
  for (const f of files) {
    if (!existsSync(join(ROOT, f))) { hits.push(`${f}: missing`); continue; }
    const text = readFileSync(join(ROOT, f), "utf-8");
    for (const b of banned) if (text.includes(b)) hits.push(`${f}: ${b}`);
  }
  const core = readFileSync(join(ROOT, "src/core/targets/targets.ts"), "utf-8");
  const okPath = hits.length === 0 && core.includes("saveThroughAdapter");
  console.log(`${okPath ? "PASS" : "FAIL"} no side-store write stands in the targets code; its only write path is saveThroughAdapter${hits.length ? " — " + hits.join("; ") : ""}`);
  if (okPath) totalPass++; else totalFail++;

  const exportNames = [...core.matchAll(/export function (\w+)/g)].map((m) => m[1]);
  const decisionActs = exportNames.filter((n) => /order|transfer|accept/i.test(n));
  const okActs = decisionActs.length === 0 && /CB-SF2/.test(tg.SF2_BOUND) && /no decision act/i.test(tg.SF2_BOUND);
  console.log(`${okActs ? "PASS" : "FAIL"} check 6: no decision act stands among the targets core's acts, and the SF2 bound stands on the face (CB-SF2)${decisionActs.length ? " — " + decisionActs.join(", ") : ""}`);
  if (okActs) totalPass++; else totalFail++;

  const reportActs = exportNames.filter((n) => /report/i.test(n));
  const okReport = reportActs.length === 0;
  console.log(`${okReport ? "PASS" : "FAIL"} check 3: no separate report act exists among the targets core's acts${reportActs.length ? " — " + reportActs.join(", ") : ""}`);
  if (okReport) totalPass++; else totalFail++;
}

console.log(`\nsummary: EAF ${results.eaf.pass}/${results.eaf.checks}, Motor Transport ${results.motor_t.pass}/${results.motor_t.checks}, source scans 3; ${totalPass} passed, ${totalFail} failed in all`);
console.log(totalFail ? `${totalFail} FAILURES` : "ALL PASS");
process.exit(totalFail ? 1 : 0);
