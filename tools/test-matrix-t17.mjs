/**
 * T17 Priority Matrix trace harness (rebase plan step 6,
 * wave 5, lane A5): the theme's six priced checks exercised
 * directly against both populations' re-grounded data, in
 * the loop's standing form (per population: checks with
 * pass/fail counts). The acts and standings follow the round
 * 12 lane L12.5 traced runs, as graded at C12 (CONTINUES;
 * all priced checks PASS) with divergences D1 (capability
 * computed from served scope evidence, ground carried per
 * blocked cell), D2 (rows and authored cells a fixture
 * extract over served scopes, bound stated), and D3 (work
 * priority composed as fixture where the schema shape
 * carries none, caution stated) accepted as declared and
 * carried here in their accepted forms, restated on the
 * core module's face.
 *
 * Grounding: every fixture fact the register serves
 * (identifiers, names, kit memberships, location scopes,
 * shortfall standings and classes) is asserted against the
 * registers of record — the EAF register at
 * ~/workspace/eaf-inventory-tracker/fixtures/register/
 * (overridable with EAF_REGISTER_DIR) and the Motor
 * Transport register at ~/workspace/eaf-inventory-tracker/
 * samples/motor-transport/register/ (overridable with
 * MT_REGISTER_DIR). The registers win: a disagreement fails
 * the grounding check and is reported, never forced.
 *
 * Acts are performed through the core matrix acts only, and
 * every record is persisted through the persistence
 * contract's sanctioned path (persistMatrix ->
 * saveThroughAdapter) against GC4's offline StorageAdapter,
 * then read back whole.
 *
 *   node tools/test-matrix-t17.mjs
 */
import { build } from "esbuild";
import { existsSync, mkdtempSync, readFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const outDir = mkdtempSync(join(tmpdir(), "matrix-t17-"));

async function bundle(entry, name) {
  const out = join(outDir, name);
  await build({
    entryPoints: [join(ROOT, entry)],
    bundle: true, format: "esm", platform: "neutral", outfile: out, logLevel: "silent",
  });
  return import(pathToFileURL(out).href);
}

const mx = await bundle("src/core/matrix/matrix.ts", "matrix.mjs");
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
const MT_REGISTER_DIR = process.env.MT_REGISTER_DIR
  ?? join(homedir(), "workspace/eaf-inventory-tracker/samples/motor-transport/register");

function loadRegister(pop) {
  const dir = pop === "motor_t" ? MT_REGISTER_DIR : EAF_REGISTER_DIR;
  const rd = (n) => parseCsv(readFileSync(join(dir, `${n}.csv`), "utf-8"));
  const items = rd("items"), locations = rd("locations"), shortfalls = rd("shortfalls"), brands = rd("brands");
  return { dir, items, locations, shortfalls, brands, byId: new Map(items.map((r) => [r.id, r])) };
}

/** The register's location subtree at a location id: the
 * location row plus its descendants through the parent
 * chain (parents stand as names in the register). */
function subtreeLocations(reg, rootId) {
  const name2id = new Map(reg.locations.map((l) => [l.name, l.id]));
  const children = new Map();
  for (const l of reg.locations) {
    if (!l.parent) continue;
    const pid = name2id.get(l.parent);
    if (!children.has(pid)) children.set(pid, []);
    children.get(pid).push(l.id);
  }
  const out = new Set();
  const stack = [rootId];
  while (stack.length) {
    const id = stack.pop();
    if (out.has(id)) continue;
    out.add(id);
    stack.push(...(children.get(id) ?? []));
  }
  return reg.locations.filter((l) => out.has(l.id));
}

/** A location row's register scope: items standing in its
 * subtree, plus the members of kits housed in the subtree
 * (a subtree location whose name is a kit string the
 * register carries). */
function locationScopeItems(reg, locationId) {
  const locs = subtreeLocations(reg, locationId);
  const names = new Set(locs.map((l) => l.name));
  const kitStrings = new Set(reg.items.map((i) => i.system_or_kit).filter(Boolean));
  const housed = new Set([...names].filter((n) => kitStrings.has(n)));
  const ids = new Set();
  for (const item of reg.items) {
    if (names.has(item.location) || housed.has(item.system_or_kit)) ids.add(item.id);
  }
  return ids;
}

/** The scope evidence for a row, per work type, in the
 * fixture composition's form: a kit row's evidence scope is
 * its kit membership; a location section's evidence scope
 * is the items standing in the section itself. */
function evidenceScopeItems(reg, row) {
  if (row.kind === "kit") {
    return new Set(reg.items.filter((i) => i.system_or_kit === row.kitString).map((i) => i.id));
  }
  const loc = reg.locations.find((l) => l.id === row.locationId);
  return new Set(reg.items.filter((i) => i.location === loc.name).map((i) => i.id));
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

const SHORTFALL_CLASS_PRIORITY = { shipped_zero: 1, awaiting_order: 2 };

async function runPopulation(popKey, label, expected) {
  const check = makeCheck(popKey, label);
  const fixture = mx.MATRIX_FIXTURES[popKey];
  const reg = loadRegister(popKey);
  const A = mx.SESSION_AUTHOR, D = mx.SESSION_DATE;

  // -- Grounding: the register stands whole and the fixture's
  // coverage line states it.
  check("register population stands whole and the coverage line states it",
    reg.items.length === expected.items && reg.shortfalls.length === expected.shortfalls &&
      reg.brands.length === expected.brands && reg.locations.length === expected.locations &&
      fixture.registerCounts.items === reg.items.length &&
      fixture.registerCounts.shortfalls === reg.shortfalls.length &&
      fixture.registerCounts.brands === reg.brands.length &&
      fixture.registerCounts.locations === reg.locations.length &&
      fixture.coverage.registerItems === reg.items.length &&
      fixture.coverage.shortfallRowsServed === reg.shortfalls.length,
    `${reg.items.length} items, ${reg.shortfalls.length} shortfalls, ${reg.brands.length} brands, ${reg.locations.length} locations`);

  // -- Grounding: rows and their served scopes.
  check("rows stand as the fixture extract carries them, in order",
    fixture.rows.map((r) => r.id).join(",") === expected.rowIds,
    fixture.rows.map((r) => r.id).join(", "));
  for (const row of fixture.rows) {
    const scope = row.kind === "kit"
      ? reg.items.filter((i) => i.system_or_kit === row.kitString).length
      : locationScopeItems(reg, row.locationId).size;
    check(`row ${row.id}'s scope recomputes from the register`,
      scope === row.scopeItems, `${scope} items in scope`);
  }

  // -- Priced check 1: the whole policy — every centre against
  // every work type, each cell carrying its number or Never
  // and its capability standing.
  const cellCount = fixture.rows.length * mx.WORK_TYPES.length;
  const keys = new Set(fixture.cells.map((c) => `${c.rowId}:${c.workType}`));
  const wholePolicy = fixture.cells.length === cellCount && keys.size === cellCount &&
    fixture.rows.every((r) => mx.WORK_TYPES.every((t) => keys.has(`${r.id}:${t.id}`)));
  check("check 1: the whole policy stands — every served centre against every work type, one cell each",
    wholePolicy && fixture.coverage.cellsInExtract === cellCount &&
      fixture.coverage.rowsInExtract === fixture.rows.length,
    `${fixture.rows.length} rows x ${mx.WORK_TYPES.length} work types, ${cellCount} cells`);
  const blocked = fixture.cells.filter((c) => !c.capable);
  const capableForm = fixture.cells.every((c) =>
    c.capable
      ? (c.value === null || (c.value >= 1 && c.value <= 4)) && c.author !== null && c.date !== null && c.ground === null
      : c.value === null && c.author === null && typeof c.ground === "string" && c.ground.length > 0);
  const noBlank = fixture.cells.every((c) => ["1", "2", "3", "4", "Never", "Blocked"].includes(mx.cellStandingLabel(c)));
  check("check 1: every cell carries its number or its Never standing with author and date, or stands Blocked with its ground; no blank stands as a value",
    capableForm && noBlank && blocked.length === expected.blocked,
    `blocked ${blocked.length} of ${cellCount}`);

  // -- Grounding (D1): capability and open work rest on served
  // scope evidence; the shortage column's evidence is the
  // register's own shortfall rows.
  let shortageOk = true;
  for (const row of fixture.rows) {
    const scope = evidenceScopeItems(reg, row);
    const inScope = reg.shortfalls.filter((s) => s.item_id && scope.has(s.item_id)).length;
    const cell = fixture.cells.find((c) => c.rowId === row.id && c.workType === "shortage");
    if (cell.openWork !== inScope || cell.capable !== (inScope > 0)) shortageOk = false;
  }
  check("D1 grounding: each row's shortage capability and open-work count recompute from the register's shortfall rows in its served scope",
    shortageOk, "capability from served scope evidence, ground carried per blocked cell");
  let openWorkOk = true;
  for (const cell of fixture.cells) {
    const rows = fixture.work.filter((w) => w.workType === cell.workType && w.rowId === cell.rowId);
    if (cell.openWork !== rows.length) openWorkOk = false;
  }
  check("each cell's open-work count equals the served work rows standing in its scope",
    openWorkOk, "open work per cell from the unified work list");

  // -- Grounding: the served work list against the register.
  const shortageWork = fixture.work.filter((w) => w.workType === "shortage");
  const scopeRowOf = (itemId) => {
    if (!itemId) return null;
    const item = reg.byId.get(itemId);
    if (!item) return null;
    for (const row of fixture.rows) {
      if (evidenceScopeItems(reg, row).has(itemId)) return row.id;
    }
    return null;
  };
  const shortageForm = shortageWork.length === reg.shortfalls.length &&
    shortageWork.every((w, i) => {
      const s = reg.shortfalls[i];
      return w.id === s.id && w.itemId === (s.item_id || null) && w.label === s.name_as_written &&
        w.priority === (SHORTFALL_CLASS_PRIORITY[s.class] ?? 3) && w.rowId === scopeRowOf(w.itemId);
    });
  check("the shortage work list is the register's shortfall rows whole, in order, priority composed by class (D3), each scoped to the row its item stands in or unscoped",
    shortageForm, `${shortageWork.length} rows; shipped_zero 1, awaiting_order 2, other classes 3`);
  check("every work row naming an item names a register item",
    fixture.work.every((w) => w.itemId === null || reg.byId.has(w.itemId)) &&
      fixture.coverage.workRowsInExtract === fixture.work.length,
    `${fixture.work.length} work rows`);

  // -- Priced check 5: the exception read at load.
  let s = mx.initialMatrixState(fixture);
  check("check 5: at load the AWP follow-up column stands marked Exception on this population, recomputed from served state",
    mx.markedColumns(s).join(",") === "awp" && mx.columnStanding(s, "awp") === "exception",
    `marked: ${mx.markedColumns(s).join(", ")}`);
  check("check 5: the unstaffable columns stand as the population's served state computes them",
    mx.unstaffableColumns(s).join(",") === expected.unstaffable.join(","),
    expected.unstaffable.length ? `unstaffable: ${expected.unstaffable.join(", ")}` : "none unstaffable");
  const awpWork = mx.columnWork(s, "awp");
  check("check 5 / interaction 2: the marked AWP column opens its served work in place — every row with priority, scope, and source shape standing",
    awpWork.length === expected.awpWork && awpWork.every((w) => w.priority !== null && w.shape.length > 0) &&
      awpWork.some((w) => mx.isHighPriority(w)),
    `${awpWork.length} rows; priorities ${awpWork.map((w) => w.priority).join(", ")}`);

  // -- Priced check 4: the blocked cell.
  const [bRow, bType, bGround] = expected.blockedProbe;
  const blockedAttempt = mx.changeCell(s, bRow, bType, 2, A, D);
  check("check 4: a blocked cell cannot be numbered; the attempt is refused with the served ground and the state does not move",
    blockedAttempt.refusal === bGround && blockedAttempt.state === s &&
      mx.cellStandingLabel(mx.cellOf(s, bRow, bType)) === "Blocked",
    blockedAttempt.refusal ?? "");
  const byOther = mx.changeCell(s, expected.traceRow, "counts", null, "T. Nguyen, Section Chief", D);
  check("a cell change by anyone but the session author is refused",
    byOther.refusal !== null && byOther.state === s, byOther.refusal ?? "");
  const sameValue = mx.changeCell(s, expected.traceRow, "counts", 2, A, D);
  check("a change to the standing a cell already carries is refused",
    sameValue.refusal !== null && sameValue.state === s, sameValue.refusal ?? "");

  // -- Priced check 6 (seeded half): the version record reads
  // in order as served.
  check("check 6: the seeded version record stands in order, each change with author, date, cell, and old and new values",
    s.history.length === expected.seededHistory &&
      s.history.every((h, i) => h.seq === i + 1 && h.author && h.date && h.rowId && h.workType &&
        (h.old === null || (h.old >= 1 && h.old <= 4)) && (h.new === null || (h.new >= 1 && h.new <= 4))) &&
      s.history[0].author === expected.historyFirst.author && s.history[0].date === expected.historyFirst.date &&
      s.history[0].rowId === expected.historyFirst.rowId && s.history[0].workType === expected.historyFirst.workType &&
      s.history[0].old === expected.historyFirst.old && s.history[0].new === expected.historyFirst.new,
    `${s.history.length} seeded changes`);

  // -- Priced check 3 / interaction 1: the traced cell change.
  const numberedCounts = fixture.cells.filter((c) => c.workType === "counts" && c.capable && c.value !== null);
  check("the Counts column stands authored with exactly one numbered capable centre, the traced cell",
    numberedCounts.length === 1 && numberedCounts[0].rowId === expected.traceRow && numberedCounts[0].value === 2,
    `${numberedCounts.map((c) => c.rowId).join(", ")} at ${numberedCounts[0]?.value}`);
  const change = mx.changeCell(s, expected.traceRow, "counts", null, A, D);
  s = change.state;
  const changedCell = mx.cellOf(s, expected.traceRow, "counts");
  check("check 3 / interaction 1: Counts set to Never stands Never with the session author and date on the cell",
    change.refusal === null && changedCell.value === null &&
      mx.cellStandingLabel(changedCell) === "Never" &&
      changedCell.author === A && changedCell.date === D && A === "J. Okafor, Maintenance Control" && D === "2026-12-20",
    `${changedCell.author} · ${changedCell.date}`);
  const last = s.history[s.history.length - 1];
  check("check 3 / check 6: the version record gains the change as its last row with author, date, cell, and old (2) and new (Never) values",
    s.history.length === expected.seededHistory + 1 && last.seq === s.history.length &&
      last.author === A && last.date === D && last.rowId === expected.traceRow &&
      last.workType === "counts" && last.old === 2 && last.new === null &&
      mx.standingValueLabel(last.new) === "Never",
    `seq ${last.seq}: ${last.old} -> ${mx.standingValueLabel(last.new)}`);
  check("check 3 / check 5: the exception read re-states in the same act — Counts joins AWP follow-up as marked, recomputed equal to the moved state's read",
    change.restated !== null && change.restated.marked.join(",") === "counts,awp" &&
      change.restated.standings.counts === "exception" &&
      JSON.stringify(change.restated.standings) === JSON.stringify(mx.exceptionRead(s)) &&
      mx.markedColumns(s).join(",") === "counts,awp",
    `marked: ${change.restated?.marked.join(", ")}`);

  // -- Persistence: the sanctioned write path, read back whole.
  const adapter = new storageMod.OfflineFileStorageAdapter(fixture.mosId);
  const saved = await mx.persistMatrix(adapter, s);
  const back = saved.ok ? await adapter.loadSnapshot(`matrix-${fixture.population}`) : null;
  const backCell = back?.state?.cells?.[`${expected.traceRow}:counts`];
  check("the matrix record persists through saveThroughAdapter and reads back whole — the changed cell and the appended version row stand",
    saved.ok && backCell?.value === null && backCell?.author === A &&
      back?.state?.history?.length === expected.seededHistory + 1 &&
      back?.state?.history?.[expected.seededHistory]?.new === null,
    saved.message);
  const otherAdapter = new storageMod.OfflineFileStorageAdapter(expected.otherMos);
  const cross = await mx.persistMatrix(otherAdapter, s);
  check("a snapshot from another MOS namespace is refused by the sanctioned path",
    cross.ok === false, cross.message);
  const descriptor = persist.checkRecordWrite(mx.matrixWriteDescriptor());
  check("the matrix write descriptor passes the persistence contract",
    descriptor.ok, descriptor.violations.join("; "));

  check.finish();
}

await runPopulation("eaf", "EAF", {
  items: 1727, shortfalls: 50, brands: 71, locations: 49,
  rowIds: "KIT-GM-1,KIT-GM-2,KIT-DCP-F83,KIT-VIPIR-L204,LOC-004",
  blocked: 7,
  unstaffable: [],
  awpWork: 3,
  blockedProbe: ["KIT-DCP-F83", "awp", "No AWP hold stands served with this centre as its scope."],
  traceRow: "LOC-004",
  seededHistory: 3,
  historyFirst: { author: "R. Alvarez, Maintenance Control", date: "2026-12-09", rowId: "KIT-DCP-F83", workType: "issue", old: 4, new: 3 },
  otherMos: "MOTOR-T-3521-3531",
});

await runPopulation("motor_t", "Motor Transport", {
  items: 80, shortfalls: 0, brands: 2, locations: 10,
  rowIds: "KIT-MT-BII,KIT-MT-24P,LOC-MT-002,LOC-MT-010",
  blocked: 12,
  unstaffable: ["shortage", "cannibalisation"],
  awpWork: 2,
  blockedProbe: ["KIT-MT-BII", "awp", "No AWP hold stands served with this centre as its scope."],
  traceRow: "LOC-MT-010",
  seededHistory: 2,
  historyFirst: { author: "J. Okafor, Maintenance Control", date: "2026-12-12", rowId: "LOC-MT-010", workType: "counts", old: 4, new: 2 },
  otherMos: "EAF-7011",
});

// -- Write-path and CB-SF2 control scans (priced check 2).
{
  const files = [
    "src/core/matrix/matrix.ts",
    "src/core/matrix/fixtures.ts",
    "src/core/ports/useMatrix.ts",
    "src/themes/g-c4-unified/matrix/PriorityMatrixView.tsx",
  ];
  const banned = ["waveAStore", "putTriageDecision", "putCustodyEvent", "putTurnoverSnapshot", "eaf-wave-a-v1"];
  const hits = [];
  for (const f of files) {
    if (!existsSync(join(ROOT, f))) { hits.push(`${f}: missing`); continue; }
    const text = readFileSync(join(ROOT, f), "utf-8");
    for (const b of banned) if (text.includes(b)) hits.push(`${f}: ${b}`);
  }
  const core = readFileSync(join(ROOT, "src/core/matrix/matrix.ts"), "utf-8");
  const okPath = hits.length === 0 && core.includes("saveThroughAdapter");
  console.log(`${okPath ? "PASS" : "FAIL"} no side-store write stands in the matrix code; its only write path is saveThroughAdapter${hits.length ? " — " + hits.join("; ") : ""}`);
  if (okPath) totalPass++; else totalFail++;

  const exportNames = [...core.matchAll(/export function (\w+)/g)].map((m) => m[1]);
  const controlActs = exportNames.filter((n) => /assign|dispatch|proceed|accept|waive|transfer|order/i.test(n));
  const view = readFileSync(join(ROOT, "src/themes/g-c4-unified/matrix/PriorityMatrixView.tsx"), "utf-8");
  const buttonTexts = [...view.matchAll(/<button[^>]*>([\s\S]*?)<\/button>/g)]
    .map((m) => m[1].replace(/\{[^}]*\}/g, " ").replace(/<[^>]+>/g, " "));
  const controlButtons = buttonTexts.filter((t) => /\b(assign|dispatch|proceed|accept|waive|transfer|order)\b/i.test(t));
  const okSf2 = controlActs.length === 0 && controlButtons.length === 0 &&
    /CB-SF2/.test(mx.SF2_BOUND) && /no assignment, dispatch, or decision act/i.test(mx.SF2_BOUND);
  console.log(`${okSf2 ? "PASS" : "FAIL"} check 2 / CB-SF2: no assignment, dispatch, or decision control stands among the matrix core's acts or the rendered surface's controls; the SF2 bound stands on the face${controlActs.length || controlButtons.length ? " — " + [...controlActs, ...controlButtons].join("; ") : ""}`);
  if (okSf2) totalPass++; else totalFail++;
}

console.log(`\nsummary: EAF ${results.eaf.pass}/${results.eaf.checks}, Motor Transport ${results.motor_t.pass}/${results.motor_t.checks}, source scans 2; ${totalPass} passed, ${totalFail} failed in all`);
console.log(totalFail ? `${totalFail} FAILURES` : "ALL PASS");
process.exit(totalFail ? 1 : 0);
