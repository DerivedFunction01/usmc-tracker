/**
 * T11 Audit Programme trace harness (rebase plan step 6,
 * lane B3): the theme's six priced checks exercised directly
 * against both populations' re-grounded data, in the loop's
 * standing form (per population: checks with pass/fail
 * counts). The standings follow the round 11 lane L11.2
 * traced runs, as graded at C11 with the per-programme
 * partition standing in its amended form under CB-SF11 (the
 * register exposure whole on PROG-AUDIT-1031; the Figure
 * 10.31-2 programmes as named members without individual
 * counts), carried here in that accepted form.
 *
 * This surface is not GC4's audit packet generator: it
 * records nothing, and the harness's no-entry census is the
 * measure of that standing.
 *
 * Grounding: every standing is recomputed from the register
 * of record — the Motor Transport pack's own register CSVs
 * in this tree (packs/motor_t/assets/register/) and, for
 * EAF, the register of record the tribunal harness uses
 * (~/workspace/eaf-inventory-tracker/fixtures/register/,
 * overridable with EAF_REGISTER_DIR) — and asserted equal
 * to the build's computed standings and its record
 * projection. The registers win.
 *
 *   node tools/test-audit-t11.mjs
 */
import { build } from "esbuild";
import { existsSync, mkdtempSync, readFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const outDir = mkdtempSync(join(tmpdir(), "audit-t11-"));

async function bundle(entry, name) {
  const out = join(outDir, name);
  await build({
    entryPoints: [join(ROOT, entry)],
    bundle: true, format: "esm", platform: "neutral", outfile: out, logLevel: "silent",
  });
  return import(pathToFileURL(out).href);
}

const audit = await bundle("src/core/audit/audit.ts", "audit.mjs");
const recordsMod = await bundle("src/core/audit/auditRecords.ts", "auditRecords.mjs");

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
  return { dir, items, shortfalls };
}

const proj = (r) => ({
  id: r.id,
  name: r.name_as_written || r.canonical_name,
  basisClass: r.basis_class,
  sourceRef: r.source_ref,
  verificationStatus: r.verification_status,
  settledBy: r.settled_by,
  systemOrKit: r.system_or_kit,
});

let totalPass = 0, totalFail = 0;
const results = {};

function runPopulation(pop, cfg) {
  const checks = [];
  const check = (name, ok, detail = "") => {
    checks.push({ name, pass: Boolean(ok), detail });
    if (ok) totalPass++; else totalFail++;
    console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? " — " + detail : ""}`);
  };
  console.log(`\n== population: ${cfg.label} ==`);
  const fixture = audit.AUDIT_FIXTURES[pop];
  const records = recordsMod.AUDIT_RECORDS[pop];
  const reg = loadRegister(pop);

  check("register population stands whole", reg.items.length === cfg.registerCount,
    `${reg.items.length} items`);
  const regProj = reg.items.map(proj);
  check("the record projection equals the register whole, field for field, no row cut or coerced",
    JSON.stringify(records) === JSON.stringify(regProj),
    `${records.length} records projected`);

  // -- Check 1: the programme exposure read.
  const standings = audit.exposureStandings(records);
  const basisStanding = Object.fromEntries(
    standings.filter((s) => s.field === "items.basis_class").map((s) => [s.label, s.value]));
  const basisOk = Object.entries(cfg.basisCounts).every(([cls, n]) =>
    basisStanding[`Basis class ${cls}`] === `${n} of ${cfg.registerCount} rows`);
  check("check 1: the exposure standings recompute equal from items.basis_class",
    basisOk, Object.entries(cfg.basisCounts).map(([k, v]) => `${k} ${v}`).join(", "));
  const verStanding = standings.find((s) => s.field === "items.verification_status");
  check("check 1: the all-provisional verification standing stands whole on the face, never smoothed",
    verStanding?.value === `provisional ${cfg.registerCount} of ${cfg.registerCount} rows`,
    verStanding?.value ?? "");
  check("check 1: the served programmes stand with their governing references",
    JSON.stringify(fixture.programmes.map((p) => p.id)) === JSON.stringify(cfg.programmeIds),
    fixture.programmes.map((p) => `${p.id} (${p.governingReference})`).join("; "));
  if (cfg.figureMembers) {
    const carrier = fixture.programmes.find((p) => p.carriesRegisterExposure);
    check("CB-SF11 amended form: the Figure 10.31-2 programmes stand as named members of the audit programme, without individual counts",
      carrier?.id === "PROG-AUDIT-1031" &&
        JSON.stringify(carrier.namedMembers) === JSON.stringify(cfg.figureMembers) &&
        /CB-SF11/.test(audit.SF11_BOUND),
      carrier?.namedMembers.join(", ") ?? "");
  }

  // -- Check 2: the proxy-basis finding as one class.
  const proxy = audit.proxyClass(records);
  const regProxy = regProj.filter((r) => r.basisClass === "proxy");
  check("check 2: the proxy-basis class drills to exactly the register's proxy rows, provenance whole",
    proxy.records.length === cfg.proxyCount &&
      JSON.stringify(proxy.records) === JSON.stringify(regProxy) &&
      proxy.records.every((r) => r.basisClass && r.sourceRef && r.verificationStatus && r.settledBy),
    `${proxy.records.length} records`);
  if (cfg.proxyFamilies) {
    const fams = cfg.proxyFamilies.map(([marker, n]) =>
      proxy.records.filter((r) => r.systemOrKit.includes(marker)).length === n);
    check("check 2: the proxy rows stand under their own served family names",
      fams.every(Boolean),
      cfg.proxyFamilies.map(([m, n]) => `${m} ${n}`).join(", "));
  }

  // -- Check 5: the uncomputable standings.
  const unc = audit.uncomputableStandings(fixture);
  const needPopulated = reg.shortfalls.filter((s) => s.need_date !== "").length;
  check("check 5: the shortage need-date standing recomputes from the register (need_date populated on 0 rows)",
    fixture.shortfalls.rows === reg.shortfalls.length &&
      fixture.shortfalls.needDatePopulated === needPopulated && needPopulated === 0 &&
      unc.find((s) => s.field === "shortfalls.need_date")?.value.startsWith("not computable"),
    `${reg.shortfalls.length} shortfall rows, need_date populated ${needPopulated}`);
  check("check 5: the calibration standing stands as not computable, the empty table named, no figure in its place",
    fixture.calibrationAbsenceRows === 0 &&
      unc.find((s) => s.field === "calibration_absences")?.value.startsWith("not computable") &&
      unc.every((s) => !/\b\d+\s*(day|due|overdue|ageing)/i.test(s.value)),
    unc.map((s) => s.label).join("; "));

  // -- Check 4: hand-off equality on the drilled proxy set.
  const carrier = fixture.programmes.find((p) => p.carriesRegisterExposure) ?? fixture.programmes[0];
  const exp = audit.buildHandoff(fixture, carrier.id, proxy);
  const drilledIds = new Set(proxy.records.map((r) => r.id));
  const exportIds = new Set(exp.records.map((r) => r.id));
  check("check 4: the hand-off export's contents equal the drilled set, no record added or dropped",
    exp.pack_kind === "records-export" && exp.recordCount === proxy.records.length &&
      drilledIds.size === exportIds.size && [...drilledIds].every((id) => exportIds.has(id)) &&
      JSON.stringify(exp.records) === JSON.stringify(regProxy),
    `${exp.recordCount} records, programme ${exp.programme}, class ${exp.exposureClass}`);

  // -- Check 6: traceability.
  check("check 6: every standing names the served field it is computed from",
    [...standings, ...unc].every((s) => typeof s.field === "string" && s.field.length > 0) &&
      audit.exposureClasses(records).every((c) => c.field.length > 0),
    [...standings, ...unc].map((s) => `${s.label} <- ${s.field}`).join("; "));

  results[pop] = { checks: checks.length, pass: checks.filter((c) => c.pass).length, fail: checks.filter((c) => !c.pass).length };
  console.log(`-- ${cfg.label}: ${results[pop].pass}/${results[pop].checks} PASS`);
}

runPopulation("eaf", {
  label: "EAF",
  registerCount: 1727,
  basisCounts: { held: 1691, documented: 18, proxy: 18 },
  programmeIds: ["PROG-AUDIT-1031", "PROG-MMP", "PROG-INDOCTRINATION"],
  figureMembers: ["1000 QA", "1200 FOD", "1300 Tool Control", "2000 METCAL", "2600 TD Compliance", "3700 Material Control"],
  proxyCount: 18,
  proxyFamilies: [["Geoprobe", 11], ["ANALOGUE", 7]],
});

runPopulation("motor_t", {
  label: "Motor Transport",
  registerCount: 80,
  basisCounts: { documented: 78, proxy: 2 },
  programmeIds: ["PROG-MT-PM", "PROG-MT-DISPATCH"],
  figureMembers: null,
  proxyCount: 2,
  proxyFamilies: null,
});

// -- Check 3: the no-entry census over the lane's rendered code.
{
  const files = [
    "src/core/audit/audit.ts",
    "src/core/ports/useAudit.ts",
    "src/themes/g-c4-unified/audit-programme/AuditProgrammeView.tsx",
  ];
  const entryHits = [];
  const storeHits = [];
  const banned = ["waveAStore", "putTriageDecision", "putCustodyEvent", "putTurnoverSnapshot", "eaf-wave-a-v1", "saveThroughAdapter"];
  for (const f of files) {
    if (!existsSync(join(ROOT, f))) { entryHits.push(`${f}: missing`); continue; }
    const text = readFileSync(join(ROOT, f), "utf-8");
    for (const pat of ["<input", "<textarea", "<select", "contentEditable"]) {
      if (text.includes(pat)) entryHits.push(`${f}: ${pat}`);
    }
    for (const b of banned) if (text.includes(b)) storeHits.push(`${f}: ${b}`);
  }
  const view = readFileSync(join(ROOT, files[2]), "utf-8");
  const okEntry = entryHits.length === 0 && !/onSubmit|type="submit"/.test(view);
  console.log(`${okEntry ? "PASS" : "FAIL"} check 3: no entry control stands anywhere on the audit build (no form, input, textarea, select, or contenteditable element)${entryHits.length ? " — " + entryHits.join("; ") : ""}`);
  if (okEntry) totalPass++; else totalFail++;
  const okStore = storeHits.length === 0;
  console.log(`${okStore ? "PASS" : "FAIL"} the audit records nothing: no write path of any kind stands in its code, sanctioned or side-store${storeHits.length ? " — " + storeHits.join("; ") : ""}`);
  if (okStore) totalPass++; else totalFail++;
}

console.log(`\nsummary: EAF ${results.eaf.pass}/${results.eaf.checks}, Motor Transport ${results.motor_t.pass}/${results.motor_t.checks}, census scans 2; ${totalPass} passed, ${totalFail} failed in all`);
console.log(totalFail ? `${totalFail} FAILURES` : "ALL PASS");
process.exit(totalFail ? 1 : 0);
