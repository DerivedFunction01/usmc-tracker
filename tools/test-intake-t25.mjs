/**
 * T25 Transcription Intake trace harness (rebase plan step 6,
 * lane B): the theme's priced commitments exercised directly
 * against both populations' re-grounded data, in the loop's
 * standing form (per population: checks with pass/fail counts).
 *
 * Grounding: every fixture proposal's register facts
 * (identifier, name, part number, NSN) are asserted against
 * the register of record — the Motor Transport pack's own
 * register CSVs in this tree (packs/motor_t/assets/register/)
 * and, for EAF, the register of record the step-3 re-grounding
 * verified the EAF pack against
 * (~/workspace/eaf-inventory-tracker/fixtures/register/,
 * overridable with EAF_REGISTER_DIR). Proposal values,
 * confidences, and regions are the fixture reading's own
 * record, as the round 12 lane L12.2 record states the form.
 *
 * Acts are performed through the core intake acts only, and
 * every landing is persisted through the persistence
 * contract's sanctioned path (persistIntake ->
 * saveThroughAdapter) against GC4's offline StorageAdapter,
 * then read back whole.
 *
 *   node tools/test-intake-t25.mjs
 */
import { build } from "esbuild";
import { existsSync, mkdtempSync, readFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const outDir = mkdtempSync(join(tmpdir(), "intake-t25-"));

async function bundle(entry, name) {
  const out = join(outDir, name);
  await build({
    entryPoints: [join(ROOT, entry)],
    bundle: true, format: "esm", platform: "neutral", outfile: out, logLevel: "silent",
  });
  return import(pathToFileURL(out).href);
}

const intake = await bundle("src/core/intake/intake.ts", "intake.mjs");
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
  const shortfalls = parseCsv(readFileSync(join(dir, "shortfalls.csv"), "utf-8"));
  return { dir, items, shortfalls, byId: new Map(items.map((r) => [r.id, r])) };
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
  const fixture = intake.INTAKE_FIXTURES[pop];
  const reg = loadRegister(pop);
  const QA = cfg.confirmer;

  // -- Grounding: the fixture rests on the register as served.
  check("register population stands whole", reg.items.length === cfg.registerCount,
    `${reg.items.length} items`);
  let grounded = 0, groundTotal = 0;
  for (const p of fixture.proposals) {
    if (p.kind === "merge") continue;
    groundTotal++;
    const r = reg.byId.get(p.itemId);
    if (!r) continue;
    const nameOk = (r.name_as_written || r.canonical_name) === p.itemName;
    const partOk = norm(r.part_number) === norm(p.registerPartNumber ?? "");
    const nsnOk = norm(r.nsn) === norm(p.nsn ?? "");
    if (nameOk && partOk && nsnOk) grounded++;
    else console.log(`  grounding miss ${p.itemId}: name=${nameOk} part=${partOk} nsn=${nsnOk}`);
  }
  check("every fixture proposal's register facts match the register as served",
    grounded === groundTotal, `${grounded}/${groundTotal} proposals grounded`);
  if (pop === "eaf") {
    const shf = reg.shortfalls.find((s) => s.id === "SHF-031");
    check("shortfall SHF-031 stands on ITM-00846 in the register",
      shf?.item_id === "ITM-00846" && shf?.part_number === "3595AS635-1",
      shf ? `${shf.id} on ${shf.item_id}` : "absent");
  } else {
    check("MT register carries no shortfall row and the fixture carries no merge proposal",
      reg.shortfalls.length === 0 && !fixture.proposals.some((p) => p.kind === "merge"),
      `${reg.shortfalls.length} shortfall rows`);
  }

  // -- Commitment 1 + period-first: the period record opens first.
  let s = intake.initialIntakeState(fixture);
  check("intake opens onto the declared period, period record first",
    s.periodStatus === "open" && s.period.openedBy.length > 0 &&
      s.period.reservedBlock.length > 0 && s.reconciliation === null,
    `${s.period.id}, opened by ${s.period.openedBy}`);
  check("at load every proposal stands proposed or disagreed; nothing has landed",
    s.landed.length === 0 &&
      Object.values(s.standings).every((x) => x === "proposed" || x === "disagreed"),
    `${fixture.proposals.length} proposals, 0 landed`);

  // -- Commitment 2: risk order, not sheet order.
  const queue = intake.riskOrder(fixture.proposals).map((p) => p.id);
  const recomputed = [...fixture.proposals]
    .sort((a, b) => intake.riskClass(a) - intake.riskClass(b) || a.confidence - b.confidence || a.id.localeCompare(b.id))
    .map((p) => p.id);
  check("queue stands in recomputed risk order (class, then confidence)",
    JSON.stringify(queue) === JSON.stringify(recomputed), queue.join(", "));
  const sheetOrder = fixture.proposals.filter((p) => p.sheetRow !== null)
    .sort((a, b) => a.sheetRow - b.sheetRow).map((p) => p.id);
  check("queue order is not sheet order",
    JSON.stringify(queue.slice(0, sheetOrder.length)) !== JSON.stringify(sheetOrder),
    `sheet: ${sheetOrder.join(", ")}`);

  // -- DC-1: reserved-block identifiers.
  const sheet = fixture.artifacts.find((a) => a.kind === "photographed count sheet");
  check("the sheet's form serial stands in the period's reserved block",
    intake.reservedIdentifierRefusal(fixture.period, sheet.formSerial) === null,
    sheet.formSerial);
  check("an identifier outside the reserved block is refused, not renumbered",
    intake.reservedIdentifierRefusal(fixture.period, "DT-120") !== null, "DT-120");

  // -- Segregation (OC-D2): originator and wrong side refused.
  const firstCount = fixture.proposals.find((p) => p.kind === "count");
  const byCounter = intake.confirmProposal(s, firstCount.id, fixture.period.counter, fixture.period.leg);
  check("confirmation by the period's counter (its originator) is refused",
    byCounter.refusal !== null && byCounter.state === s, byCounter.refusal ?? "");
  const wrongSide = intake.confirmProposal(s, firstCount.id, QA, fixture.period.leg === "maintenance" ? "material" : "maintenance");
  check("confirmation from the other leg's side is refused",
    wrongSide.refusal !== null && wrongSide.state === s, wrongSide.refusal ?? "");

  // -- Weighted interaction 2: verbatim rejection (EAF) / its bound (MT).
  const merge = fixture.proposals.find((p) => p.kind === "merge");
  if (merge) {
    const confirmMerge = intake.confirmProposal(s, merge.id, QA, fixture.period.leg);
    check("a merge proposal cannot be confirmed", confirmMerge.refusal !== null, confirmMerge.refusal ?? "");
    const rej = intake.rejectProposal(s, merge.id, QA, fixture.period.leg);
    s = rej.state;
    const ground = s.rejections[merge.id] ?? "";
    check("the merge proposal is rejected verbatim, its ground naming both register rows",
      s.standings[merge.id] === "rejected" &&
        ground.includes("ITM-00838") && ground.includes("ITM-00846") &&
        ground.includes("MS9513-344") && ground.includes("3595AS635-1"),
      ground);
    check("the digit-variant pair stands as two lines after the rejection, each still proposed",
      s.standings["P-EAF-1"] === "proposed" && s.standings["P-EAF-2"] === "proposed",
      "P-EAF-1, P-EAF-2 proposed");
  } else {
    const rej = intake.rejectProposal(s, firstCount.id, QA, fixture.period.leg);
    check("the verbatim rejection prices merge proposals only (no merge stands on this population)",
      rej.refusal !== null && rej.state === s, rej.refusal ?? "");
  }

  // -- Presence-only paste.
  const notes = fixture.artifacts.find((a) => a.kind === "pasted notes text");
  const notesItems = fixture.proposals.filter((p) => p.artifactId === notes.id).map((p) => p.itemId).sort();
  check("notes proposals cover the mentioned rows only (presence-only)",
    JSON.stringify(notesItems) === JSON.stringify([...notes.mentions].sort()),
    `mentions: ${notes.mentions.join(", ")}; proposals: ${notesItems.join(", ")}`);

  // -- Weighted interaction 2b: the disagreement stands.
  const dis = fixture.proposals.find((p) => p.kind === "disagreement");
  check("the disagreement stands with both readings whole",
    s.standings[dis.id] === "disagreed" && dis.value !== null && dis.secondValue !== null &&
      dis.value !== dis.secondValue,
    `${dis.itemId}: ${dis.value} and ${dis.secondValue}`);
  const confirmDis = intake.confirmProposal(s, dis.id, QA, fixture.period.leg);
  check("a disagreement cannot be confirmed out from under its disposition",
    confirmDis.refusal !== null && confirmDis.state === s, confirmDis.refusal ?? "");
  if (cfg.dispositionDisagreement) {
    const disp = intake.dispositionDisagreement(s, dis.id, "first", QA, fixture.period.leg);
    s = disp.state;
    check("the named disposition lands the named reading, carrying the disposition",
      disp.landed?.value === dis.value && disp.landed?.dispositionedReading === dis.value &&
        disp.landed?.provenance.confirmer === QA,
      `${dis.itemId} at ${disp.landed?.value}`);
  }

  // -- Weighted interaction 1: confirmations in risk order.
  for (const id of cfg.confirmOrder) {
    const r = intake.confirmProposal(s, id, QA, fixture.period.leg);
    if (r.refusal) check(`confirmation of ${id} lands`, false, r.refusal);
    s = r.state;
  }
  const byId = Object.fromEntries(fixture.proposals.map((p) => [p.id, p]));
  const landedOf = (id) => s.landed.find((e) => e.proposalId === id);
  const blank = fixture.proposals.find((p) => p.kind === "blank" && p.artifactId === sheet.id);
  check("the blank confirmed as blank lands as not counted, carrying no count",
    landedOf(blank.id)?.standing === "not-counted" && landedOf(blank.id)?.value === null,
    `${blank.itemId} not counted`);
  const ill = fixture.proposals.find((p) => p.kind === "illegible");
  check("the illegible cell confirmed as such lands as illegible, carrying no value",
    landedOf(ill.id)?.standing === "illegible" && landedOf(ill.id)?.value === null,
    `${ill.itemId} illegible`);
  check("no landed row carries a zero",
    s.landed.every((e) => e.value !== 0), `${s.landed.length} landed rows`);
  check("every landed record carries counter, artifact, reading instrument, and confirmer",
    s.landed.length > 0 && s.landed.every((e) =>
      e.provenance.counter === fixture.period.counter &&
      e.provenance.artifactId.length > 0 &&
      e.provenance.readingInstrument.length > 0 &&
      e.provenance.confirmer === QA),
    `${s.landed.length} landed rows, full chain on each`);
  if (pop === "eaf") {
    check("the pair confirms line by line on its own lines (85 and 1, unmerged)",
      landedOf("P-EAF-1")?.value === 85 && landedOf("P-EAF-2")?.value === 1 &&
        landedOf("P-EAF-1")?.itemId === "ITM-00838" && landedOf("P-EAF-2")?.itemId === "ITM-00846",
      "ITM-00838 at 85, ITM-00846 at 1");
    const twin = intake.confirmProposal(s, "P-EAF-6", QA, fixture.period.leg);
    s = twin.state;
    check("a second counted landing for a counted subject stands as a twin-record conflict (DC-2)",
      s.standings["P-EAF-6"] === "conflicted" &&
        s.landed.filter((e) => e.itemId === "ITM-00837").length === 1,
      twin.refusal ?? "");
  }

  // -- Persistence: the sanctioned write path, read back whole.
  const adapter = new storageMod.OfflineFileStorageAdapter(fixture.period.mosId);
  const saved = await intake.persistIntake(adapter, s);
  const back = saved.ok ? await adapter.loadSnapshot(`intake-${fixture.period.id}`) : null;
  check("the period record persists through saveThroughAdapter and reads back whole",
    saved.ok && back?.state?.landed?.length === s.landed.length &&
      back?.state?.standings?.[blank.id] === "confirmed",
    saved.message);
  const otherAdapter = new storageMod.OfflineFileStorageAdapter(
    pop === "eaf" ? "MOTOR-T-3521-3531" : "EAF-7011");
  const cross = await intake.persistIntake(otherAdapter, s);
  check("a snapshot from another MOS namespace is refused by the sanctioned path",
    cross.ok === false, cross.message);
  const descriptor = persist.checkRecordWrite(intake.intakeWriteDescriptor());
  check("the intake's write descriptor passes the persistence contract",
    descriptor.ok, descriptor.violations.join("; "));

  // -- Weighted interaction 3: the close.
  let counterCloseThrew = false;
  try { intake.closeIntake(s, fixture.period.counter); } catch { counterCloseThrew = true; }
  check("the period's counter cannot attest its own close (segregation)",
    counterCloseThrew, "");
  const { state: closed, reconciliation } = intake.closeIntake(s, QA);
  s = closed;
  check("the close posts the reconciliation: landed equals the landed set",
    reconciliation.landed === s.landed.length && reconciliation.attestedBy === QA,
    `${reconciliation.landed} landed`);
  check("unworked proposals stand counted and named at the close, landed nowhere",
    reconciliation.unworked.length === cfg.expectedUnworked.length &&
      cfg.expectedUnworked.every((id) => reconciliation.unworked.includes(id)) &&
      reconciliation.unworked.every((id) => !s.landed.some((e) => e.proposalId === id)),
    `unworked: ${reconciliation.unworked.join(", ")}`);
  check("nothing landed by default: every landed row traces to a worked proposal",
    s.landed.every((e) => s.standings[e.proposalId] === "confirmed" || s.standings[e.proposalId] === "dispositioned"),
    `${s.landed.length} landed rows`);
  const savedClosed = await intake.persistIntake(adapter, s);
  const backClosed = savedClosed.ok ? await adapter.loadSnapshot(`intake-${fixture.period.id}`) : null;
  check("the closed period persists whole, reconciliation standing on the record",
    savedClosed.ok && backClosed?.state?.periodStatus === "closed" &&
      backClosed?.state?.reconciliation?.landed === reconciliation.landed,
    savedClosed.message);

  results[pop] = { checks: checks.length, pass: checks.filter((c) => c.pass).length, fail: checks.filter((c) => !c.pass).length };
  console.log(`-- ${cfg.label}: ${results[pop].pass}/${results[pop].checks} PASS`);
  return byId;
}

await runPopulation("eaf", {
  label: "EAF",
  registerCount: 1727,
  confirmer: "Maintenance QA",
  dispositionDisagreement: true,
  confirmOrder: ["P-EAF-7", "P-EAF-5", "P-EAF-N1", "P-EAF-2", "P-EAF-1", "P-EAF-N2", "P-EAF-8"],
  expectedUnworked: ["P-EAF-3"],
});
await runPopulation("motor_t", {
  label: "Motor Transport",
  registerCount: 80,
  confirmer: "Motor Transport QA",
  dispositionDisagreement: false,
  confirmOrder: ["P-MT-3", "P-MT-2", "P-MT-N1"],
  expectedUnworked: ["P-MT-1", "P-MT-4", "P-MT-5", "P-MT-6"],
});

// -- Write-path source scan: no side-store write stands in the intake's code.
{
  const files = [
    "src/core/intake/intake.ts",
    "src/core/ports/useIntake.ts",
    "src/themes/g-c4-unified/intake/TranscriptionIntakeView.tsx",
  ];
  const banned = ["waveAStore", "putTriageDecision", "putCustodyEvent", "putTurnoverSnapshot", "eaf-wave-a-v1"];
  const hits = [];
  for (const f of files) {
    const text = readFileSync(join(ROOT, f), "utf-8");
    for (const b of banned) if (text.includes(b)) hits.push(`${f}: ${b}`);
    if (!existsSync(join(ROOT, f))) hits.push(`${f}: missing`);
  }
  const core = readFileSync(join(ROOT, "src/core/intake/intake.ts"), "utf-8");
  const ok = hits.length === 0 && core.includes("saveThroughAdapter");
  console.log(`${ok ? "PASS" : "FAIL"} no side-store write stands in the intake's code; its only write path is saveThroughAdapter${hits.length ? " — " + hits.join("; ") : ""}`);
  if (ok) totalPass++; else totalFail++;
}

console.log(`\nsummary: EAF ${results.eaf.pass}/${results.eaf.checks}, Motor Transport ${results.motor_t.pass}/${results.motor_t.checks}, write-path scan 1; ${totalPass} passed, ${totalFail} failed in all`);
console.log(totalFail ? `${totalFail} FAILURES` : "ALL PASS");
process.exit(totalFail ? 1 : 0);
