/**
 * T24 Logic Form trace harness (round 14, lane L14.4): the
 * theme's six priced checks exercised directly against both
 * populations' re-grounded data, in the loop's standing form
 * (per population: checks with pass/fail counts).
 *
 * The priced form is one container enumeration whose shortage
 * sections spawn per missing line, its logic standing as
 * authored, dated data (FORM_LOGIC) beside the form. The
 * checks: (1) the generated path recomputed from the form's
 * logic, a question that never stood storing nothing; (2) the
 * relevance fork in both arms; (3) derived fields computed,
 * never typed, non-computable with absent inputs, never zero;
 * (4) entry refusal of an out-of-pattern answer with the
 * authored message, its value nowhere on the record; (5) the
 * submission gate refusing a forbidden record with the
 * offending questions named, then accepting the corrected
 * record as submitted, distinct from draft; (6) every
 * submission stating which sections stood.
 *
 * Grounding: every fixture line is asserted against the
 * register of record — the Motor Transport pack's own
 * register CSVs in this tree (packs/motor_t/assets/register/)
 * and, for EAF, the register of record the tribunal harness
 * uses (~/workspace/eaf-inventory-tracker/fixtures/register/,
 * overridable with EAF_REGISTER_DIR). The registers win.
 *
 * Acts are performed through the core logic-form acts only,
 * and every record is persisted through the persistence
 * contract's sanctioned path (persistLogicForm ->
 * saveThroughAdapter) against GC4's offline StorageAdapter,
 * then read back whole.
 *
 *   node tools/test-logic-form-t24.mjs
 */
import { build } from "esbuild";
import { existsSync, mkdtempSync, readFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const outDir = mkdtempSync(join(tmpdir(), "logic-form-t24-"));

async function bundle(entry, name) {
  const out = join(outDir, name);
  await build({
    entryPoints: [join(ROOT, entry)],
    bundle: true, format: "esm", platform: "neutral", outfile: out, logLevel: "silent",
  });
  return import(pathToFileURL(out).href);
}

const lf = await bundle("src/core/logic-form/logicForm.ts", "logicForm.mjs");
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

async function runPopulation(pop, cfg) {
  const checks = [];
  const check = (name, ok, detail = "") => {
    checks.push({ name, pass: Boolean(ok), detail });
    if (ok) totalPass++; else totalFail++;
    console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? " — " + detail : ""}`);
  };
  console.log(`\n== population: ${cfg.label} ==`);
  const fixture = lf.LOGIC_FIXTURES[pop];
  const reg = loadRegister(pop);
  const M = lf.MAINTAINER;
  const A = cfg.lineA, B = cfg.lineB;
  const reqA = fixture.lines.find((l) => l.itemId === A).required;
  const reqB = fixture.lines.find((l) => l.itemId === B).required;
  const instA = lf.instanceQuestionId(A);
  const instB = lf.instanceQuestionId(B);
  const fresh = () => lf.initialLogicState(fixture);
  const ans = (s, q, v) => lf.answerQuestion(s, q, v, M);

  // -- Grounding: the priced container rests on the register.
  check("register population stands whole", reg.items.length === cfg.registerCount,
    `${reg.items.length} items`);
  let whole = 0;
  for (const line of fixture.lines) {
    const r = reg.byId.get(line.itemId);
    if (!r) { console.log(`  grounding miss ${line.itemId}: absent`); continue; }
    const ok = (r.name_as_written || r.canonical_name) === line.itemName &&
      (r.part_number || null) === line.registerPartNumber &&
      (r.qty_required === "" ? null : Number(r.qty_required)) === line.required &&
      (r.location || null) === line.location &&
      r.basis_class === line.basisClass &&
      r.verification_status === line.verificationStatus &&
      r.settled_by === line.settledBy && r.source_ref === line.sourceRef;
    if (ok) whole++; else console.log(`  grounding miss ${line.itemId}`);
  }
  check("every container line matches the register as served (name, part, required, location, provenance)",
    whole === fixture.lines.length, `${whole}/${fixture.lines.length} lines`);
  check("the form's logic stands as authored, dated data beside the form",
    lf.FORM_LOGIC.formId === "FORM-T24-CONTAINER-ENUM" &&
      lf.FORM_LOGIC.authoredDate === "2026-12-20" &&
      fixture.lines.length === cfg.lineCount,
    `${lf.FORM_LOGIC.formId}, authored ${lf.FORM_LOGIC.authoredDate}, ${fixture.lines.length} lines`);

  // -- Check 1: the generated path, recomputed from the logic.
  {
    let s = fresh();
    const expected = lf.FORM_LOGIC.questions
      .filter((q) => {
        const rule = lf.FORM_LOGIC.relevance.find((r) => r.governs === q.id);
        return !rule || s.record.answers[rule.standsWhen.question] === rule.standsWhen.equals;
      })
      .map((q) => q.id);
    check("check 1: at the first question, the standing questions recompute from FORM_LOGIC's relevance rules",
      JSON.stringify(lf.standingQuestions(s)) === JSON.stringify(expected) &&
        JSON.stringify(lf.standingQuestions(s)) === JSON.stringify(["container-standing", "any-shortages"]),
      lf.standingQuestions(s).join(", "));
    check("check 1: the session opens onto the form's first question, and nothing else is one act away",
      lf.currentQuestion(s) === "container-standing", "container-standing");
    const jump = ans(s, "any-shortages", "no");
    check("check 1: random access is refused — answering a question that is not the standing one stores nothing",
      jump.refusal !== null && jump.state === s && Object.keys(s.record.answers).length === 0,
      jump.refusal ?? "");
    s = ans(s, "container-standing", "yes").state;
    s = ans(s, "any-shortages", "yes").state;
    check("check 1: after the fork's yes, exactly the authored questions plus the line-set stand, in authored order",
      JSON.stringify(lf.standingQuestions(s)) ===
        JSON.stringify(["container-standing", "any-shortages", "missing-lines"]),
      lf.standingQuestions(s).join(", "));
  }

  // -- Check 3 (first half): derived before any answer.
  {
    const s = fresh();
    check("check 3: the derived shortage count stands non-computable before the fork is answered, never zero",
      lf.shortageCount(s) === null, "shortage-count non-computable");
    const typed = ans(s, "qty-short", "5");
    check("check 3: a derived field accepts no typed value",
      typed.refusal !== null && /derived field/.test(typed.refusal) && typed.state === s,
      typed.refusal ?? "");
  }

  // -- Check 2, no arm; check 6, sections on that submission.
  {
    let s = fresh();
    s = ans(s, "container-standing", "yes").state;
    s = ans(s, "any-shortages", "no").state;
    check("check 2 (no arm): no completes the enumeration with no shortage section standing",
      JSON.stringify(lf.standingQuestions(s)) === JSON.stringify(["container-standing", "any-shortages"]) &&
        lf.currentQuestion(s) === null &&
        JSON.stringify(lf.sectionsStanding(s)) === JSON.stringify(["enumeration"]),
      "sections: enumeration");
    check("check 2 (no arm): the unspawned arm stores nothing — no line-set answer, no instance, on the record",
      !("missing-lines" in s.record.answers) &&
        Object.keys(s.record.instances).length === 0 &&
        lf.shortageCount(s) === 0,
      "record carries no shortage data");
    const gate = lf.submitRecord(s, M);
    check("check 6 (no arm): the submission states which sections stood — enumeration only",
      gate.refusal === null && gate.state.record.standing === "submitted" &&
        JSON.stringify(gate.state.record.sectionsStood) === JSON.stringify(["enumeration"]),
      gate.state.record.sectionsStood.join(", "));
    check("check 5 (no arm): the submitted standing is distinct from the draft standing it replaces",
      s.record.standing === "draft" && gate.state.record.standing === "submitted" &&
        gate.state.record.submittedBy === M,
      `draft -> submitted by ${M}`);
  }

  // -- Checks 2 (yes arm), repeat group, 3, 4, 5, 6.
  {
    let s = fresh();
    s = ans(s, "container-standing", "yes").state;
    s = ans(s, "any-shortages", "yes").state;
    const badName = ans(s, "missing-lines", "NO-SUCH-LINE");
    check("check 4: naming a line the register does not serve is refused at entry with the authored message; the value stands nowhere",
      badName.refusal === lf.questionOf("missing-lines").constraintMessage &&
        badName.state === s && !("missing-lines" in s.record.answers),
      badName.refusal ?? "");
    s = ans(s, "missing-lines", `${A},${B}`).state;
    const standing = lf.standingQuestions(s);
    check("check 2 (yes arm): yes spawns exactly one sub-form per missing line named — two lines, two instances, authored order",
      JSON.stringify(standing) ===
        JSON.stringify(["container-standing", "any-shortages", "missing-lines", instA, instB]),
      standing.join(", "));
    check("repeat group: the second shortage sub-form spawns inside the same record — the form multiplies, not the record",
      lf.currentQuestion(s) === instA && s.record.formId === lf.FORM_LOGIC.formId &&
        Object.keys(s.record.instances).length === 0,
      `one record, instances pending for ${A} and ${B}`);
    check("check 3: an instance's quantity short stands non-computable while its found answer is absent, never zero",
      lf.qtyShort(s, A) === null, "qty-short non-computable");
    const before = s;
    const over = ans(s, instA, String(reqA + 5));
    check("check 4: a found count beyond the line's required quantity is refused at entry with the form's authored message",
      over.refusal === lf.FORM_LOGIC.repeat.constraintMessage && over.state === before,
      over.refusal ?? "");
    check("check 4: the refused value stands nowhere on the record",
      !(A in s.record.instances) &&
        !Object.values(s.record.instances).includes(reqA + 5) &&
        !Object.values(s.record.answers).some((v) => v === String(reqA + 5)),
      "no trace of the refused count");
    s = ans(s, instA, String(reqA - 1)).state;
    check("check 3: quantity short recomputes from its served and answered inputs (required minus found)",
      lf.qtyShort(s, A) === 1 && lf.shortageCount(s) === 2,
      `required ${reqA}, found ${reqA - 1}, short 1`);
    const gate1 = lf.submitRecord(s, M);
    check("check 5: the gate refuses a record whose second instance stands unanswered, naming the offending question",
      gate1.refusal !== null && JSON.stringify(gate1.offending) === JSON.stringify([instB]) &&
        gate1.state === s && s.record.standing === "draft",
      gate1.refusal ?? "");
    s = ans(s, instB, "0").state;
    check("repeat group: both instances now stand inside the one record",
      Object.keys(s.record.instances).sort().join(",") === [A, B].sort().join(",") &&
        lf.qtyShort(s, B) === reqB,
      `instances ${Object.keys(s.record.instances).join(", ")}`);
    const gate2 = lf.submitRecord(s, M);
    check("check 5: the corrected record submits and stands as submitted, distinct from draft",
      gate2.refusal === null && gate2.state.record.standing === "submitted",
      "submitted");
    check("check 6 (yes arm): the submission states which sections stood — enumeration and shortages",
      JSON.stringify(gate2.state.record.sectionsStood) === JSON.stringify(["enumeration", "shortages"]),
      gate2.state.record.sectionsStood.join(", "));
    const late = lf.answerQuestion(gate2.state, "any-shortages", "no", M);
    check("check 5: a submitted record takes no further answers",
      late.refusal !== null && late.state === gate2.state, late.refusal ?? "");

    // Persistence of the submitted record, read back whole.
    const adapter = new storageMod.OfflineFileStorageAdapter(fixture.mosId);
    const saved = await lf.persistLogicForm(adapter, gate2.state);
    const back = saved.ok ? await adapter.loadSnapshot(`logic-form-${fixture.population}`) : null;
    check("the submitted record persists through saveThroughAdapter under the surface's own namespace and reads back whole",
      saved.ok && back?.state?.record?.standing === "submitted" &&
        JSON.stringify(back.state.record.sectionsStood) === JSON.stringify(["enumeration", "shortages"]) &&
        back.state.record.instances[A] === reqA - 1 && back.state.record.instances[B] === 0,
      saved.message);
    const otherAdapter = new storageMod.OfflineFileStorageAdapter(
      pop === "eaf" ? "MOTOR-T-3521-3531" : "EAF-7011");
    const cross = await lf.persistLogicForm(otherAdapter, gate2.state);
    check("a snapshot from another MOS namespace is refused by the sanctioned path",
      cross.ok === false, cross.message);
  }

  // -- The gate on the container question; the vanishing arm.
  {
    let s = fresh();
    s = ans(s, "container-standing", "no").state;
    s = ans(s, "any-shortages", "no").state;
    const gate = lf.submitRecord(s, M);
    check("check 5: a record whose container does not stand is refused at the gate, the offending question named",
      gate.refusal !== null && JSON.stringify(gate.offending) === JSON.stringify(["container-standing"]) &&
        gate.state.record.standing === "draft",
      gate.refusal ?? "");
    s = ans(gate.state, "container-standing", "yes").state;
    const gate2 = lf.submitRecord(s, M);
    check("check 5: returned to the named question and corrected, the record submits",
      gate2.refusal === null && gate2.state.record.standing === "submitted", "submitted after correction");
  }
  {
    let s = fresh();
    s = ans(s, "container-standing", "yes").state;
    s = ans(s, "any-shortages", "yes").state;
    s = ans(s, "missing-lines", A).state;
    s = ans(s, instA, "0").state;
    check("the yes arm stands with its instance answered before the fork is re-answered",
      lf.qtyShort(s, A) === reqA && Object.keys(s.record.instances).length === 1, "instance standing");
    s = ans(s, "any-shortages", "no").state;
    check("check 1: when the fork's answer vanishes the shortage section, its data is not stored — the record carries none of it",
      !("missing-lines" in s.record.answers) && Object.keys(s.record.instances).length === 0 &&
        JSON.stringify(lf.sectionsStanding(s)) === JSON.stringify(["enumeration"]),
      "shortage data dropped in the same act");
  }

  // -- Bounds on the face.
  check("CB-SF2 stands on the build's face in the backlog's terms; no decision act is offered",
    /CB-SF2/.test(lf.SF2_BOUND) && /no decision act/i.test(lf.SF2_BOUND), "CB-SF2 stated");
  check("CB-SF5 stands on the build's face; the enumeration opens no count session",
    /CB-SF5/.test(lf.SF5_BOUND), "CB-SF5 stated");
  const descriptor = persist.checkRecordWrite(lf.logicFormWriteDescriptor());
  check("the logic-form write descriptor passes the persistence contract",
    descriptor.ok, descriptor.violations.join("; "));

  results[pop] = { checks: checks.length, pass: checks.filter((c) => c.pass).length, fail: checks.filter((c) => !c.pass).length };
  console.log(`-- ${cfg.label}: ${results[pop].pass}/${results[pop].checks} PASS`);
}

await runPopulation("eaf", {
  label: "EAF",
  registerCount: 1727,
  lineCount: 6,
  lineA: "ITM-00750",
  lineB: "ITM-00755",
});
await runPopulation("motor_t", {
  label: "Motor Transport",
  registerCount: 80,
  lineCount: 20,
  lineA: "MT-00049",
  lineB: "MT-00053",
});

// -- Write-path source scan over the lane's code.
{
  const files = [
    "src/core/logic-form/logicForm.ts",
    "src/core/ports/useLogicForm.ts",
    "src/themes/g-c4-unified/logic-form/LogicFormView.tsx",
  ];
  const banned = ["waveAStore", "putTriageDecision", "putCustodyEvent", "putTurnoverSnapshot", "eaf-wave-a-v1"];
  const hits = [];
  for (const f of files) {
    if (!existsSync(join(ROOT, f))) { hits.push(`${f}: missing`); continue; }
    const text = readFileSync(join(ROOT, f), "utf-8");
    for (const b of banned) if (text.includes(b)) hits.push(`${f}: ${b}`);
  }
  const core = readFileSync(join(ROOT, "src/core/logic-form/logicForm.ts"), "utf-8");
  const okPath = hits.length === 0 && core.includes("saveThroughAdapter") && core.includes("checkRecordWrite");
  console.log(`${okPath ? "PASS" : "FAIL"} no side-store write stands in the logic-form code; its only write path is checkRecordWrite, then saveThroughAdapter${hits.length ? " — " + hits.join("; ") : ""}`);
  if (okPath) totalPass++; else totalFail++;
}

console.log(`\nsummary: EAF ${results.eaf.pass}/${results.eaf.checks}, Motor Transport ${results.motor_t.pass}/${results.motor_t.checks}, source scans 1; ${totalPass} passed, ${totalFail} failed in all`);
console.log(totalFail ? `${totalFail} FAILURES` : "ALL PASS");
process.exit(totalFail ? 1 : 0);
