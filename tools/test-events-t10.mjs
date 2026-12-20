/**
 * T10 Task Card (Events) trace harness (rebase plan step 6,
 * lane A3): the theme's six priced checks exercised directly
 * against both populations' re-grounded data, in the loop's
 * standing form (per population: checks with pass/fail
 * counts). The acts and standings follow the round 11 lane
 * L11.1 traced runs, as graded at C11 with divergences D1
 * (the priced instance stands unscoped; the staging and
 * reconciliation legs exercised on the scoped companion
 * fixture event) and D2 (the priced bill's procedure order
 * is the shipping document's line order) accepted as
 * declared and carried here in their accepted forms, D1's
 * bound restated on the core module's face.
 *
 * Grounding: every fixture fact the register serves
 * (identifiers, names, part numbers, provenance, required
 * quantities, locations, scopes, shortfall standings) is
 * asserted against the register of record — the Motor
 * Transport pack's own register CSVs in this tree
 * (packs/motor_t/assets/register/) and, for EAF, the
 * register of record the tribunal harness uses
 * (~/workspace/eaf-inventory-tracker/fixtures/register/,
 * overridable with EAF_REGISTER_DIR). The registers win: a
 * disagreement fails the grounding check.
 *
 * Acts are performed through the core events acts only, and
 * every staging record is persisted through the persistence
 * contract's sanctioned path (persistEvents ->
 * saveThroughAdapter) against GC4's offline StorageAdapter,
 * then read back whole.
 *
 *   node tools/test-events-t10.mjs
 */
import { build } from "esbuild";
import { existsSync, mkdtempSync, readFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const outDir = mkdtempSync(join(tmpdir(), "events-t10-"));

async function bundle(entry, name) {
  const out = join(outDir, name);
  await build({
    entryPoints: [join(ROOT, entry)],
    bundle: true, format: "esm", platform: "neutral", outfile: out, logLevel: "silent",
  });
  return import(pathToFileURL(out).href);
}

const ev = await bundle("src/core/events/events.ts", "events.mjs");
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

async function runEaf() {
  const checks = [];
  const check = (name, ok, detail = "") => {
    checks.push({ name, pass: Boolean(ok), detail });
    if (ok) totalPass++; else totalFail++;
    console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? " — " + detail : ""}`);
  };
  console.log(`\n== population: EAF ==`);
  const fixture = ev.EVENTS_FIXTURES.eaf;
  const reg = loadRegister("eaf");
  const M = ev.MAINTAINER;
  const priced = fixture.events.find((e) => e.id === "EVT-FIX-EAF-1");
  const scoped = fixture.events.find((e) => e.id === "EVT-FIX-EAF-2");

  // -- Grounding: the fixture rests on the register as served.
  check("register population stands whole", reg.items.length === 1727, `${reg.items.length} items`);
  let namesOk = 0, whole = 0;
  for (const event of fixture.events) {
    for (const req of event.requirements) {
      const r = reg.byId.get(req.itemId);
      if (!r) { console.log(`  grounding miss ${req.itemId}: absent`); continue; }
      if ((r.name_as_written || r.canonical_name) === req.itemName) namesOk++;
      const partOk = (r.part_number || null) === req.registerPartNumber;
      const reqOk = (r.qty_required === "" ? null : Number(r.qty_required)) === req.required;
      const provOk = r.basis_class === req.provenance.basisClass &&
        r.verification_status === req.provenance.verificationStatus &&
        r.settled_by === req.provenance.settledBy && r.source_ref === req.provenance.sourceRef;
      const locOk = (r.location || null) === req.location;
      if (partOk && reqOk && provOk && locOk) whole++;
      else console.log(`  grounding miss ${req.itemId}: part=${partOk} req=${reqOk} prov=${provOk} loc=${locOk}`);
    }
  }
  const totalReqs = fixture.events.reduce((n, e) => n + e.requirements.length, 0);
  check("every requirement's name matches the register as served", namesOk === totalReqs, `${namesOk}/${totalReqs}`);
  check("every requirement's part number, required quantity, provenance, and location match the register",
    whole === totalReqs, `${whole}/${totalReqs}`);
  const m31Ok = priced.requirements.every((req) => {
    const r = reg.byId.get(req.itemId);
    return r.qty_required === "" && r.location === "" && !/kit/i.test(r.system_or_kit);
  });
  check("D1 ground: no priced-bill row states a quantity, stands in a kit, or holds a location in the register",
    m31Ok, "all 8 M31 cluster rows unscoped and unstated, as served");
  const shfById = new Map(reg.shortfalls.map((s) => [s.id, s]));
  const shfOk = fixture.linkItems.every((s) => {
    const r = shfById.get(s.id);
    return r && r.item_id === s.itemId && r.qty_on_hand_or_shipped === s.qtyOnHandOrShipped &&
      r.local_status === s.localStatus && r.notes === s.notes && r.settled_by === s.settledBy &&
      r.source_ref === s.sourceRef && r.basis_class === s.basisClass;
  });
  check("the three shipped-zero shortfalls stand whole as the register serves them",
    shfOk && fixture.linkItems.length === 3,
    fixture.linkItems.map((s) => `${s.id}:${s.itemId}`).join(", "));
  check("the register's own statement names the blocking consequence on each shipped-zero row",
    fixture.linkItems.every((s) => /block the M31 maintenance events/.test(s.notes)), "plan §5 statement");

  // -- Check 1: the blocked-event read.
  let s = ev.initialEventsState(fixture);
  const pCounts = ev.eventStanding(s, priced);
  check("check 1: the priced event opens with Blocked 3, Quantities not stated 5",
    pCounts.blocked === 3 && pCounts["quantities-not-stated"] === 5 &&
      priced.requirements.length === 8,
    `blocked ${pCounts.blocked}, not stated ${pCounts["quantities-not-stated"]}, bill ${priced.requirements.length} lines`);
  check("check 1: each blocked requirement names its blocking shortfall whole",
    priced.requirements.filter((r) => r.shortfall).map((r) => r.shortfall.id).join(",") === "SHF-001,SHF-002,SHF-003",
    "SHF-001/002/003 on the rows of ITM-00002/00003/00004");

  // -- Check 2: the staging leg on the scoped companion event (D1 form).
  const sCounts0 = ev.eventStanding(s, scoped);
  check("the scoped event stands at load: Staged whole 4, Staged in part 1, Not staged 1",
    sCounts0["staged-whole"] === 4 && sCounts0["staged-in-part"] === 1 && sCounts0["not-staged"] === 1,
    `whole ${sCounts0["staged-whole"]}, part ${sCounts0["staged-in-part"]}, not ${sCounts0["not-staged"]}`);
  check("procedure-order advance names ITM-00748 first (staged in part, in bill order)",
    ev.nextUnstaged(s, scoped)?.itemId === "ITM-00748", "advance 1");
  const byOther = ev.countRequirement(s, "EVT-FIX-EAF-2", "ITM-00748", 2, "Custodian");
  check("a staging act by a non-Maintainer is refused",
    byOther.refusal !== null && byOther.state === s, byOther.refusal ?? "");
  s = ev.countRequirement(s, "EVT-FIX-EAF-2", "ITM-00748", 2, M).state;
  const req748 = scoped.requirements.find((r) => r.itemId === "ITM-00748");
  const c1 = ev.eventStanding(s, scoped);
  check("check 2: counting ITM-00748 at 2 re-states the requirement Staged whole and the event (whole 5, not staged 1) in the same act",
    ev.requirementStanding(s, scoped, req748) === "staged-whole" &&
      c1["staged-whole"] === 5 && c1["not-staged"] === 1,
    `whole ${c1["staged-whole"]}, not ${c1["not-staged"]}`);
  check("advance continues in procedure order to ITM-00749 (not staged)",
    ev.nextUnstaged(s, scoped)?.itemId === "ITM-00749", "advance 2");
  s = ev.countRequirement(s, "EVT-FIX-EAF-2", "ITM-00749", 2, M).state;
  const c2 = ev.eventStanding(s, scoped);
  check("check 2: counting ITM-00749 at 2 re-states the event at Staged whole 6; no unstaged requirement stands",
    c2["staged-whole"] === 6 && ev.nextUnstaged(s, scoped) === null,
    `whole ${c2["staged-whole"]}`);
  const unscopedAct = ev.countRequirement(s, "EVT-FIX-EAF-1", "ITM-00002", 1, M);
  check("check 2: a requirement whose item is unscoped states its SF5 standing and takes no session act",
    unscopedAct.refusal !== null && /CB-SF5/.test(unscopedAct.refusal) && unscopedAct.state === s,
    unscopedAct.refusal ?? "");

  // -- Check 3: the reconciliation close form.
  const closeScoped = Object.fromEntries(ev.closeForm(scoped).map((r) => [r.itemId, r]));
  const cc = ev.closeCounts(scoped);
  check("check 3: the scoped close posts Reconciled 1, Two readings 1, Consumed short 1, Quantities not stated 3",
    cc.reconciled === 1 && cc["two-readings"] === 1 && cc["consumed-short"] === 1 && cc["quantities-not-stated"] === 3,
    `reconciled ${cc.reconciled}, two ${cc["two-readings"]}, short ${cc["consumed-short"]}, not stated ${cc["quantities-not-stated"]}`);
  check("check 3: ITM-00750 stands as two readings (consumed 2, found 1), no averaged value anywhere on the close form",
    closeScoped["ITM-00750"].standing === "two-readings" &&
      closeScoped["ITM-00750"].consumed === 2 && closeScoped["ITM-00750"].found === 1 &&
      !/average/i.test(JSON.stringify(ev.closeForm(scoped))),
    "consumed 2; found 1");
  check("check 3: ITM-00755 stands consumed short of required (consumed 3 of required 4, found 3)",
    closeScoped["ITM-00755"].standing === "consumed-short" &&
      closeScoped["ITM-00755"].consumed === 3 && closeScoped["ITM-00755"].required === 4,
    "3 of 4");
  const pc = ev.closeCounts(priced);
  check("check 3: the priced close posts Blocked 3, Quantities not stated 5, no zero on a blocked row",
    pc.blocked === 3 && pc["quantities-not-stated"] === 5 &&
      ev.closeForm(priced).filter((r) => r.standing === "blocked")
        .every((r) => r.consumed === null && r.found === null && r.required === null),
    `blocked ${pc.blocked}, not stated ${pc["quantities-not-stated"]}`);

  // -- Check 4: the Requirement Link in both directions.
  check("check 4: from ITM-00003, the event it blocks is named on its standing",
    ev.eventsNaming(fixture, "ITM-00003").map((e) => e.id).join(",") === "EVT-FIX-EAF-1" &&
      ev.itemStanding(fixture, "ITM-00003")?.shortfall?.id === "SHF-002",
    "ITM-00003 -> EVT-FIX-EAF-1 (M31 MCEAGS, M31 182-day Card 3)");
  check("check 4: from the priced event, a requirement's item standing is one act away and names its event back",
    ev.itemStanding(fixture, "ITM-00002")?.events.map((e) => e.id).join(",") === "EVT-FIX-EAF-1",
    "ITM-00002 standing carries SHF-001 whole and the event");

  // -- Check 5: decision honesty.
  check("check 5: the SF2 bound stands on the surface's face in the backlog's terms",
    /CB-SF2/.test(ev.SF2_BOUND) && /no decision act/i.test(ev.SF2_BOUND), "CB-SF2 stated");
  check("check 6 (density, data form): the priced event's whole bill stands with a standing per requirement",
    priced.requirements.every((r) => ev.requirementStanding(s, priced, r) !== undefined) &&
      priced.requirements.length === 8,
    "8 of 8 requirements standing");

  // -- Persistence: the sanctioned write path, read back whole.
  const adapter = new storageMod.OfflineFileStorageAdapter(fixture.mosId);
  const saved = await ev.persistEvents(adapter, s);
  const back = saved.ok ? await adapter.loadSnapshot(`events-${fixture.population}`) : null;
  check("the staging record persists through saveThroughAdapter and reads back whole",
    saved.ok && back?.state?.sessionLines?.["CS-FIX-EAF-T10"]?.["ITM-00748"] === 2 &&
      back?.state?.sessionLines?.["CS-FIX-EAF-T10"]?.["ITM-00749"] === 2,
    saved.message);
  const otherAdapter = new storageMod.OfflineFileStorageAdapter("MOTOR-T-3521-3531");
  const cross = await ev.persistEvents(otherAdapter, s);
  check("a snapshot from another MOS namespace is refused by the sanctioned path",
    cross.ok === false, cross.message);
  const descriptor = persist.checkRecordWrite(ev.eventsWriteDescriptor());
  check("the events write descriptor passes the persistence contract",
    descriptor.ok, descriptor.violations.join("; "));

  results.eaf = { checks: checks.length, pass: checks.filter((c) => c.pass).length, fail: checks.filter((c) => !c.pass).length };
  console.log(`-- EAF: ${results.eaf.pass}/${results.eaf.checks} PASS`);
}

function runMt() {
  const checks = [];
  const check = (name, ok, detail = "") => {
    checks.push({ name, pass: Boolean(ok), detail });
    if (ok) totalPass++; else totalFail++;
    console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? " — " + detail : ""}`);
  };
  console.log(`\n== population: Motor Transport ==`);
  const fixture = ev.EVENTS_FIXTURES.motor_t;
  const reg = loadRegister("motor_t");
  check("register population stands whole", reg.items.length === 80, `${reg.items.length} items`);
  check("the extract serves no event for this population and none is manufactured",
    fixture.events.length === 0 && typeof fixture.absence === "string" && fixture.absence.length > 0,
    "absence stated on the event set");
  check("no shipped-zero shortfall stands in this population's register (0 shortfall rows served)",
    reg.shortfalls.length === 0 && fixture.linkItems.length === 0 &&
      typeof fixture.linkAbsence === "string",
    "the link states the absence");
  check("no item standing is offered for an item the population does not serve",
    ev.itemStanding(fixture, "MT-00001") === null, "MT-00001 not served an event standing");

  results.motor_t = { checks: checks.length, pass: checks.filter((c) => c.pass).length, fail: checks.filter((c) => !c.pass).length };
  console.log(`-- Motor Transport: ${results.motor_t.pass}/${results.motor_t.checks} PASS`);
}

await runEaf();
runMt();

// -- Write-path and decision-act source scans over the lane's code.
{
  const files = [
    "src/core/events/events.ts",
    "src/core/ports/useEvents.ts",
    "src/themes/g-c4-unified/events/EventsView.tsx",
  ];
  const banned = ["waveAStore", "putTriageDecision", "putCustodyEvent", "putTurnoverSnapshot", "eaf-wave-a-v1"];
  const hits = [];
  for (const f of files) {
    if (!existsSync(join(ROOT, f))) { hits.push(`${f}: missing`); continue; }
    const text = readFileSync(join(ROOT, f), "utf-8");
    for (const b of banned) if (text.includes(b)) hits.push(`${f}: ${b}`);
  }
  const core = readFileSync(join(ROOT, "src/core/events/events.ts"), "utf-8");
  const okPath = hits.length === 0 && core.includes("saveThroughAdapter");
  console.log(`${okPath ? "PASS" : "FAIL"} no side-store write stands in the events code; its only write path is saveThroughAdapter${hits.length ? " — " + hits.join("; ") : ""}`);
  if (okPath) totalPass++; else totalFail++;

  const exportNames = [...core.matchAll(/export function (\w+)/g)].map((m) => m[1]);
  const decisionActs = exportNames.filter((n) => /proceed|accept|waive|transfer|dispatch/i.test(n));
  const okActs = decisionActs.length === 0;
  console.log(`${okActs ? "PASS" : "FAIL"} check 5: no decision act stands among the events core's acts (SF2)${decisionActs.length ? " — " + decisionActs.join(", ") : ""}`);
  if (okActs) totalPass++; else totalFail++;
}

console.log(`\nsummary: EAF ${results.eaf.pass}/${results.eaf.checks}, Motor Transport ${results.motor_t.pass}/${results.motor_t.checks}, source scans 2; ${totalPass} passed, ${totalFail} failed in all`);
console.log(totalFail ? `${totalFail} FAILURES` : "ALL PASS");
process.exit(totalFail ? 1 : 0);
