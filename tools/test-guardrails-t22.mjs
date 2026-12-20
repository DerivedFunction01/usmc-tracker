/**
 * T22 Guardrails trace harness (round 14, lane L14.2): the
 * theme's six priced checks exercised directly against both
 * populations' re-grounded data, in the loop's standing form
 * (per population: checks with pass/fail counts).
 *
 * Grounding: every fixture fact the register serves
 * (identifiers, names, part numbers, provenance, locations,
 * required quantities, and register-served on-hand and usage
 * standings) is asserted against the register of record —
 * the Motor Transport pack's own register CSVs in this tree
 * (packs/motor_t/assets/register/) and, for EAF, the
 * register of record the tribunal harness uses
 * (~/workspace/eaf-inventory-tracker/fixtures/register/,
 * overridable with EAF_REGISTER_DIR). The registers win: a
 * disagreement fails the grounding check. The registers also
 * price the banded leg: no EAF line serves both on-hand and
 * usage and no Motor Transport line serves either, asserted
 * below, so the priced banded leg stands in the lane's
 * fixture composition over ITM-00750 (declared in the core
 * module and on the lane record), and every register-served
 * line stands unbanded with its missing inputs named.
 *
 * Acts are performed through the core guardrails acts only,
 * and every record is persisted through the persistence
 * contract's sanctioned path (persistGuardrails and
 * persistQualityLog -> saveThroughAdapter) against GC4's
 * offline StorageAdapter, then read back whole — the
 * quality log from its own snapshot, without the operational
 * record.
 *
 *   node tools/test-guardrails-t22.mjs
 */
import { build } from "esbuild";
import { existsSync, mkdtempSync, readFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const outDir = mkdtempSync(join(tmpdir(), "guardrails-t22-"));

async function bundle(entry, name) {
  const out = join(outDir, name);
  await build({
    entryPoints: [join(ROOT, entry)],
    bundle: true, format: "esm", platform: "neutral", outfile: out, logLevel: "silent",
  });
  return import(pathToFileURL(out).href);
}

const gr = await bundle("src/core/guardrails/guardrails.ts", "guardrails.mjs");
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

const num = (v) => (v === "" || v === undefined ? null : Number(v));

let totalPass = 0, totalFail = 0;
const results = {};

function makeCheck(pop) {
  const checks = [];
  const check = (name, ok, detail = "") => {
    checks.push({ name, pass: Boolean(ok), detail });
    if (ok) totalPass++; else totalFail++;
    console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? " — " + detail : ""}`);
  };
  check.finish = () => {
    results[pop] = {
      checks: checks.length,
      pass: checks.filter((c) => c.pass).length,
      fail: checks.filter((c) => !c.pass).length,
    };
    console.log(`-- ${pop}: ${results[pop].pass}/${results[pop].checks} PASS`);
  };
  return check;
}

function grounding(check, pop, fixture) {
  const reg = loadRegister(pop);
  const expectedRows = pop === "eaf" ? 1727 : 80;
  check("register population stands whole", reg.items.length === expectedRows, `${reg.items.length} items`);
  let whole = 0;
  for (const line of fixture.lines) {
    const r = reg.byId.get(line.itemId);
    if (!r) { console.log(`  grounding miss ${line.itemId}: absent`); continue; }
    const nameOk = (r.name_as_written || r.canonical_name) === line.itemName;
    const partOk = (r.part_number || null) === line.registerPartNumber;
    const reqOk = num(r.qty_required) === line.required;
    const provOk = r.basis_class === line.provenance.basisClass &&
      r.verification_status === line.provenance.verificationStatus &&
      r.settled_by === line.provenance.settledBy && r.source_ref === line.provenance.sourceRef;
    const locOk = (r.location || null) === line.location;
    // A register-sourced standing equals the register's value;
    // a fixture-composition standing stands only where the
    // register serves none.
    const standOk = (served, raw) => served === null
      ? num(raw) === null
      : served.source === "register"
        ? served.value === num(raw)
        : num(raw) === null;
    const ohOk = standOk(line.onHand, r.qty_on_hand);
    const usageOk = standOk(line.usage, r.qty_shipped);
    if (nameOk && partOk && reqOk && provOk && locOk && ohOk && usageOk) whole++;
    else console.log(`  grounding miss ${line.itemId}: name=${nameOk} part=${partOk} req=${reqOk} prov=${provOk} loc=${locOk} oh=${ohOk} usage=${usageOk}`);
  }
  check("every library line's register facts match the register as served, and every fixture-composition standing stands only where the register serves none",
    whole === fixture.lines.length, `${whole}/${fixture.lines.length} lines`);
  return reg;
}

async function runEaf() {
  console.log(`\n== population: EAF ==`);
  const check = makeCheck("eaf");
  const fixture = gr.GUARDRAILS_FIXTURES.eaf;
  const reg = grounding(check, "eaf", fixture);
  const C = "Custodian";

  const bandedCount = reg.items.filter((r) => r.qty_on_hand !== "" && r.qty_shipped !== "").length;
  check("band honesty ground: the register serves no line with both on-hand and usage, so the priced banded leg stands in the fixture composition, declared",
    bandedCount === 0, `0 of ${reg.items.length} lines serve both inputs`);

  const line750 = gr.lineOf(fixture, "ITM-00750");
  const band750 = gr.bandOf(line750);
  check("the fixture-composition line stands banded: band high 8 (usage 3 + on-hand 5), stated ceiling 10 (required 2 + 8)",
    band750.standing === "banded" && band750.high === 8 && band750.ceiling === 10,
    `high ${band750.high}, ceiling ${band750.ceiling}`);

  // -- Check 1: derived, not entered; recomputing at every act.
  let s = gr.initialGuardrailsState(fixture);
  s = gr.selectLine(s, "ITM-00750", C).state;
  check("check 1: the quantity field is locked until the kind stands entered (fixed order)",
    gr.enterQuantity(s, 6, C).refusal !== null && s.draft.quantity === null, "order enforced");
  s = gr.enterKind(s, "issue").state;
  s = gr.enterQuantity(s, 6, C).state;
  let d = gr.derivedOf(gr.lineOf(fixture, s.draft.lineId), s.draft.kind, s.draft.quantity);
  check("check 1: an issue of 6 against on-hand 5 derives projected on-hand -1, remaining 3, shortage 3",
    d.projectedOnHand === -1 && d.remaining === 3 && d.shortage === 3,
    `projected ${d.projectedOnHand}, remaining ${d.remaining}, shortage ${d.shortage}`);
  s = gr.enterQuantity(s, 1, C).state;
  d = gr.derivedOf(gr.lineOf(fixture, s.draft.lineId), s.draft.kind, s.draft.quantity);
  check("check 1: re-entering the quantity at 1 recomputes the derived value in the same act (projected 4, remaining -2, shortage 0)",
    d.projectedOnHand === 4 && d.remaining === -2 && d.shortage === 0,
    `projected ${d.projectedOnHand}, remaining ${d.remaining}, shortage ${d.shortage}`);

  // -- Check 2: the soft tier, taken through its named, logged override.
  s = gr.enterQuantity(s, 9, C).state;
  check("check 2: a quantity of 9 over the band high 8 stands as a soft crossing, at the override field",
    s.draft.stage === "override" && gr.bandStandingOf(line750, 9) === "soft-crossing",
    "stage override");
  const blockedReview = gr.enterReview(s);
  check("check 2: the soft crossing cannot reach review without a named override reason",
    blockedReview.refusal !== null && blockedReview.state === s, blockedReview.refusal ?? "");
  const noCommit = gr.commitFromReview(s, C);
  check("check 4: no commit act exists at the override standing",
    noCommit.refusal !== null && noCommit.state === s, noCommit.refusal ?? "");
  const blankReason = gr.nameOverride(s, "  ", C);
  check("check 2: a blank reason names nothing and the crossing stays blocked",
    blankReason.refusal !== null && s.qualityLog.length === 0, blankReason.refusal ?? "");
  s = gr.nameOverride(s, "182-day card work order names 9 against this line", C).state;
  const logAfterOverride = gr.qualityLogOf(s);
  check("check 2: the reason stands in the quality log with author and entry, in the same act",
    logAfterOverride.length === 1 && logAfterOverride[0].kind === "override" &&
      logAfterOverride[0].author === C && logAfterOverride[0].lineId === "ITM-00750" &&
      logAfterOverride[0].entryKind === "issue" && logAfterOverride[0].quantity === 9 &&
      /182-day card work order/.test(logAfterOverride[0].detail),
    logAfterOverride[0]?.detail ?? "");
  s = gr.enterReview(s).state;
  check("check 4: review stands with all fields and derived values together, and the commit act exists there",
    s.draft.stage === "review" && s.draft.quantity === 9 && s.draft.overrideReason !== null,
    "review standing");
  s = gr.commitFromReview(s, C).state;
  const ops = gr.operationalRecordOf(s);
  check("check 2: the soft crossing commits from review and stands open in the operational record with its band standing",
    ops.length === 2 && ops[1].lineId === "ITM-00750" && ops[1].quantity === 9 &&
      ops[1].bandStanding === "soft-crossing" && ops[1].standing === "open",
    `${ops.length} entries standing open`);

  // -- Check 3: the hard tier, refused on its arithmetic.
  s = gr.selectLine(s, "ITM-00750", C).state;
  s = gr.enterKind(s, "receipt").state;
  const neg = gr.enterQuantity(s, -1, C);
  check("check 3: a negative quantity cannot stand at the quantity act; the refusal names its arithmetic",
    neg.refusal !== null && /negative/.test(neg.refusal) && neg.state.draft.quantity === null,
    neg.refusal ?? "");
  s = neg.state;
  const over = gr.enterQuantity(s, 11, C);
  check("check 3: a quantity of 11 over the stated ceiling 10 cannot stand; the refusal names the ceiling arithmetic",
    over.refusal !== null && /over the stated ceiling 10/.test(over.refusal) &&
      /required 2 \+ usage 3 \+ on-hand 5/.test(over.refusal) && over.state.draft.quantity === null,
    over.refusal ?? "");
  s = gr.abandonDraft(over.state).state;
  s = gr.selectLine(s, "ITM-00001", C).state;
  s = gr.enterKind(s, "receipt").state;
  const dup = gr.enterQuantity(s, 1, C);
  check("check 3: a duplicate of an open line (the receipt standing open on ITM-00001) cannot stand; the refusal names the open entry",
    dup.refusal !== null && /already stands open/.test(dup.refusal) && dup.state.draft.quantity === null,
    dup.refusal ?? "");
  s = gr.abandonDraft(dup.state).state;
  const refusals = gr.qualityLogOf(s).filter((e) => e.kind === "hard-refusal");
  check("check 3: every hard refusal lands in the quality log in the same act, with author and entry",
    refusals.length === 3 && refusals.every((e) => e.author === C) &&
      refusals.map((e) => e.quantity).join(",") === "-1,11,1",
    refusals.map((e) => `${e.lineId}:${e.quantity}`).join(", "));

  // -- Check 5: unbanded honesty on register-served lines.
  const line1256 = gr.lineOf(fixture, "ITM-01256");
  const line00001 = gr.lineOf(fixture, "ITM-00001");
  check("check 5: ITM-01256 stands unbanded with its missing input named (served usage), never as in band",
    gr.bandOf(line1256).standing === "unbanded" &&
      gr.bandOf(line1256).missing.join(";") === "served usage (items.qty_shipped)" &&
      gr.bandStandingOf(line1256, 1) === "unbanded",
    gr.bandOf(line1256).missing.join("; "));
  check("check 5: ITM-00001 stands unbanded with its missing input named (served on-hand)",
    gr.bandOf(line00001).standing === "unbanded" &&
      gr.bandOf(line00001).missing.join(";") === "served on-hand (items.qty_on_hand)",
    gr.bandOf(line00001).missing.join("; "));
  s = gr.selectLine(s, "ITM-01256", C).state;
  s = gr.enterKind(s, "count").state;
  s = gr.enterQuantity(s, 1, C).state;
  const dCount = gr.derivedOf(line1256, "count", 1);
  check("check 5: an unbanded count entry still derives from its served facts (projected 1, remaining 0, shortage 0)",
    dCount.projectedOnHand === 1 && dCount.remaining === 0 && dCount.shortage === 0,
    `projected ${dCount.projectedOnHand}`);
  s = gr.enterReview(s).state;
  s = gr.commitFromReview(s, C).state;
  const last = gr.operationalRecordOf(s).at(-1);
  check("check 5: the unbanded entry commits standing as unbanded, not as in band",
    last.lineId === "ITM-01256" && last.bandStanding === "unbanded", last.bandStanding);

  // -- Check 5 (SF2 face): the requisition kind stands gated.
  check("check 5 (CB-SF2): the SF2 bound stands on the surface's face and no requisition kind stands among the entry kinds",
    /CB-SF2/.test(gr.SF2_BOUND) && /zero requisitions/.test(gr.SF2_BOUND) &&
      !gr.ENTRY_KINDS.includes("requisition"),
    gr.ENTRY_KINDS.join(", "));

  // -- Check 6 + persistence: the log as its own stream.
  const adapter = new storageMod.OfflineFileStorageAdapter(fixture.mosId);
  const savedOps = await gr.persistGuardrails(adapter, s);
  const savedLog = await gr.persistQualityLog(adapter, s);
  const backOps = savedOps.ok ? await adapter.loadSnapshot(`guardrails-${fixture.population}`) : null;
  const backLog = savedLog.ok ? await adapter.loadSnapshot(`guardrails-quality-${fixture.population}`) : null;
  check("the operational record persists through saveThroughAdapter and reads back whole, carrying no quality log",
    savedOps.ok && backOps?.state?.entries?.length === 3 && !("qualityLog" in (backOps?.state ?? {})),
    savedOps.message);
  check("check 6: the quality log reads back from its own snapshot, without the operational record: 1 override and 3 hard refusals standing",
    savedLog.ok && backLog?.state?.qualityLog?.length === 4 &&
      backLog.state.qualityLog.filter((e) => e.kind === "override").length === 1 &&
      backLog.state.qualityLog.filter((e) => e.kind === "hard-refusal").length === 3 &&
      !("entries" in (backLog?.state ?? {})),
    savedLog.message);
  const otherAdapter = new storageMod.OfflineFileStorageAdapter("MOTOR-T-3521-3531");
  const cross = await gr.persistGuardrails(otherAdapter, s);
  check("a snapshot from another MOS namespace is refused by the sanctioned path",
    cross.ok === false, cross.message);
  const d1 = persist.checkRecordWrite(gr.guardrailsWriteDescriptor());
  const d2 = persist.checkRecordWrite(gr.qualityLogWriteDescriptor());
  check("both write descriptors pass the persistence contract",
    d1.ok && d2.ok, [...d1.violations, ...d2.violations].join("; "));

  check.finish();
}

async function runMt() {
  console.log(`\n== population: Motor Transport ==`);
  const check = makeCheck("motor_t");
  const fixture = gr.GUARDRAILS_FIXTURES.motor_t;
  const reg = grounding(check, "motor_t", fixture);
  const C = "Custodian";

  check("band honesty ground: the register serves no on-hand and no usage for any line in this population",
    reg.items.every((r) => r.qty_on_hand === "" && r.qty_shipped === ""),
    `${reg.items.length} lines, both inputs unserved on all`);

  // -- Check 5: unbanded honesty, whole population.
  const line3 = gr.lineOf(fixture, "MT-00003");
  check("check 5: every library line stands unbanded with both missing inputs named, never as in band",
    fixture.lines.every((l) => gr.bandOf(l).standing === "unbanded" && gr.bandOf(l).missing.length === 2) &&
      gr.bandStandingOf(line3, 4) === "unbanded",
    gr.bandOf(line3).missing.join("; "));

  // -- Check 1: derived from served facts; unstated stands unstated.
  let s = gr.initialGuardrailsState(fixture);
  s = gr.selectLine(s, "MT-00003", C).state;
  s = gr.enterKind(s, "count").state;
  s = gr.enterQuantity(s, 4, C).state;
  let d = gr.derivedOf(line3, "count", 4);
  check("check 1: a count of 4 against a requirement of 6 derives projected on-hand 4, remaining 2, shortage 2",
    d.projectedOnHand === 4 && d.remaining === 2 && d.shortage === 2,
    `projected ${d.projectedOnHand}, remaining ${d.remaining}, shortage ${d.shortage}`);
  const dIssue = gr.derivedOf(line3, "issue", 2);
  check("check 1: an issue's derived value does not stand where the on-hand it draws on does not serve — not stated, never zero",
    dIssue.projectedOnHand === null && dIssue.remaining === null && dIssue.shortage === null,
    "all three derived values not stated");

  // -- Check 4: review-only commit, at every other standing.
  const commitAtQuantity = gr.commitFromReview(s, C);
  check("check 4: no commit act exists at the quantity standing",
    commitAtQuantity.refusal !== null && commitAtQuantity.state === s, commitAtQuantity.refusal ?? "");
  s = gr.enterReview(s).state;
  s = gr.commitFromReview(s, C).state;
  const last = gr.operationalRecordOf(s).at(-1);
  check("check 4: the entry commits only from review, standing open and unbanded in the operational record",
    last.lineId === "MT-00003" && last.kind === "count" && last.quantity === 4 && last.bandStanding === "unbanded",
    `${last.lineId} ${last.kind} ${last.quantity}`);

  // -- Check 3: the hard tier on unbanded lines.
  s = gr.selectLine(s, "MT-00004", C).state;
  s = gr.enterKind(s, "count").state;
  const neg = gr.enterQuantity(s, -2, C);
  check("check 3: a negative quantity cannot stand even where no band stands; the refusal names its arithmetic",
    neg.refusal !== null && /negative/.test(neg.refusal) && neg.state.draft.quantity === null,
    neg.refusal ?? "");
  s = gr.abandonDraft(neg.state).state;
  s = gr.selectLine(s, "MT-00004", C).state;
  s = gr.enterKind(s, "issue").state;
  const dup = gr.enterQuantity(s, 3, C);
  check("check 3: a duplicate of an open line (the issue standing open on MT-00004) cannot stand",
    dup.refusal !== null && /already stands open/.test(dup.refusal) && dup.state.draft.quantity === null,
    dup.refusal ?? "");
  s = gr.abandonDraft(dup.state).state;

  // -- Check 2: the soft tier cannot stand here, and none is manufactured.
  check("check 2: no soft crossing can stand in this population — no line is banded, and the priced soft leg stands on the EAF fixture composition, declared",
    fixture.lines.every((l) => gr.bandOf(l).standing === "unbanded") &&
      gr.GUARDRAILS_FIXTURES.eaf.lines.some((l) => gr.bandOf(l).standing === "banded"),
    "soft leg priced on EAF only");

  // -- Check 6 + persistence.
  const adapter = new storageMod.OfflineFileStorageAdapter(fixture.mosId);
  const savedOps = await gr.persistGuardrails(adapter, s);
  const savedLog = await gr.persistQualityLog(adapter, s);
  const backLog = savedLog.ok ? await adapter.loadSnapshot(`guardrails-quality-${fixture.population}`) : null;
  const backOps = savedOps.ok ? await adapter.loadSnapshot(`guardrails-${fixture.population}`) : null;
  check("check 6: the quality log reads back from its own snapshot: the 2 hard refusals standing, separate from the operational record",
    savedLog.ok && backLog?.state?.qualityLog?.length === 2 &&
      backLog.state.qualityLog.every((e) => e.kind === "hard-refusal") &&
      !("entries" in (backLog?.state ?? {})) && backOps?.state?.entries?.length === 2,
    savedLog.message);

  check.finish();
}

await runEaf();
await runMt();

// -- Check 4 (document-wide scan) and write-path scans over
// the lane's code: the commit act exists only in the review
// state, the derived value is accepted by no field, and no
// side store stands anywhere in the lane's files.
{
  const files = [
    "src/core/guardrails/guardrails.ts",
    "src/core/ports/useGuardrails.ts",
    "src/themes/g-c4-unified/guardrails/GuardrailsView.tsx",
  ];
  const banned = ["waveAStore", "putTriageDecision", "putCustodyEvent", "putTurnoverSnapshot", "eaf-wave-a-v1"];
  const hits = [];
  for (const f of files) {
    if (!existsSync(join(ROOT, f))) { hits.push(`${f}: missing`); continue; }
    const text = readFileSync(join(ROOT, f), "utf-8");
    for (const b of banned) if (text.includes(b)) hits.push(`${f}: ${b}`);
  }
  const core = readFileSync(join(ROOT, "src/core/guardrails/guardrails.ts"), "utf-8");
  const okPath = hits.length === 0 && core.includes("saveThroughAdapter") && core.includes("checkRecordWrite");
  console.log(`${okPath ? "PASS" : "FAIL"} no side-store write stands in the guardrails code; its only write path is checkRecordWrite then saveThroughAdapter${hits.length ? " — " + hits.join("; ") : ""}`);
  if (okPath) totalPass++; else totalFail++;

  const exportNames = [...core.matchAll(/export function (\w+)/g)].map((m) => m[1]);
  const commitActs = exportNames.filter((n) => /commit/i.test(n));
  const derivedInputs = exportNames.filter((n) => /^(enter|set|name).*([Dd]erived|[Ss]hortage|[Rr]emaining)/.test(n));
  const okActs = commitActs.join(",") === "commitFromReview" && derivedInputs.length === 0;
  console.log(`${okActs ? "PASS" : "FAIL"} check 4 + check 1: the core carries exactly one commit act (commitFromReview) and no act accepts the derived value as an input${okActs ? "" : " — commits: " + commitActs.join(",") + "; derived inputs: " + derivedInputs.join(",")}`);
  if (okActs) totalPass++; else totalFail++;

  const view = readFileSync(join(ROOT, "src/themes/g-c4-unified/guardrails/GuardrailsView.tsx"), "utf-8");
  const commitSites = [...view.matchAll(/g\.commit\(\)/g)].length;
  const reviewAt = view.indexOf('aria-label="Review"');
  const commitAt = view.indexOf("g.commit()");
  const okView = commitSites === 1 && reviewAt >= 0 && commitAt > reviewAt;
  console.log(`${okView ? "PASS" : "FAIL"} check 4: a document-wide scan of the view finds exactly one commit control, standing inside the review section and nowhere else`);
  if (okView) totalPass++; else totalFail++;
}

console.log(`\nsummary: EAF ${results.eaf.pass}/${results.eaf.checks}, Motor Transport ${results.motor_t.pass}/${results.motor_t.checks}, source scans 3; ${totalPass} passed, ${totalFail} failed in all`);
console.log(totalFail ? `${totalFail} FAILURES` : "ALL PASS");
process.exit(totalFail ? 1 : 0);
