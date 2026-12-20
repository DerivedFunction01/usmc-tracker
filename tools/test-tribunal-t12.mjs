/**
 * T12 Count Tribunal trace harness (rebase plan step 6,
 * lane B2): the theme's six priced checks exercised directly
 * against both populations' re-grounded data, in the loop's
 * standing form (per population: checks with pass/fail
 * counts). The acts and standings follow the round 12 lane
 * L12.1 traced runs, as graded at C12 with divergences D1
 * (queue ranked by variance magnitude; no unit price serves)
 * and D2 (the recount leg exercised in full on EAF; MT's
 * surviving variance dispositioned directly) accepted as
 * declared.
 *
 * Grounding: every fixture line's register facts
 * (identifier, name, part number, NSN, kit membership,
 * required quantity) are asserted against the register of
 * record — the Motor Transport pack's own register CSVs in
 * this tree (packs/motor_t/assets/register/) and, for EAF,
 * the register of record the intake harness uses
 * (~/workspace/eaf-inventory-tracker/fixtures/register/,
 * overridable with EAF_REGISTER_DIR). The registers win: a
 * disagreement fails the grounding check, it is not papered
 * over.
 *
 * Acts are performed through the core tribunal acts only,
 * and every session record is persisted through the
 * persistence contract's sanctioned path (persistTribunal ->
 * saveThroughAdapter) against GC4's offline StorageAdapter,
 * then read back whole.
 *
 *   node tools/test-tribunal-t12.mjs
 */
import { build } from "esbuild";
import { existsSync, mkdtempSync, readFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const outDir = mkdtempSync(join(tmpdir(), "tribunal-t12-"));

async function bundle(entry, name) {
  const out = join(outDir, name);
  await build({
    entryPoints: [join(ROOT, entry)],
    bundle: true, format: "esm", platform: "neutral", outfile: out, logLevel: "silent",
  });
  return import(pathToFileURL(out).href);
}

const trib = await bundle("src/core/tribunal/tribunal.ts", "tribunal.mjs");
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
  const raw = readFileSync(join(dir, "items.csv"), "utf-8");
  const header = raw.split("\n")[0];
  const items = parseCsv(raw);
  return { dir, header, items, byId: new Map(items.map((r) => [r.id, r])) };
}

/** The blindness scan over the blind face's rendered data:
 * no expected quantity, no variance, no book-derived value
 * stands in the shape at any entry standing. */
function blindScan(session, entries) {
  const face = trib.blindFaceLines(session, entries);
  const text = JSON.stringify(face);
  const keysOk = face.every((l) =>
    JSON.stringify(Object.keys(l).sort()) === JSON.stringify(["entry", "itemId", "itemName"]) &&
    JSON.stringify(Object.keys(l.entry).sort()) === JSON.stringify(["by", "standing", "value"]));
  return keysOk && !/expected|variance|frozen/i.test(text);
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
  const fixture = trib.TRIBUNAL_FIXTURES[pop];
  const session = fixture.session;
  const reg = loadRegister(pop);
  const C = trib.COUNTER, M = trib.RECOUNT_COUNTER, S = trib.ADJUDICATOR;

  // -- Grounding: the fixture rests on the register as served.
  check("register population stands whole", reg.items.length === cfg.registerCount,
    `${reg.items.length} items`);
  let grounded = 0;
  for (const line of session.lines) {
    const r = reg.byId.get(line.itemId);
    if (!r) { console.log(`  grounding miss ${line.itemId}: absent from register`); continue; }
    const nameOk = (r.name_as_written || r.canonical_name) === line.itemName;
    const partOk = norm(r.part_number) === norm(line.registerPartNumber ?? "");
    const nsnOk = norm(r.nsn) === norm(line.nsn ?? "");
    const qtyOk = (r.qty_required === "" ? null : Number(r.qty_required)) === line.frozenExpected;
    const kitOk = (r.system_or_kit ?? "").includes(cfg.kitMarker);
    if (nameOk && partOk && nsnOk && qtyOk && kitOk) grounded++;
    else console.log(`  grounding miss ${line.itemId}: name=${nameOk} part=${partOk} nsn=${nsnOk} qty=${qtyOk} (register '${r.qty_required}' vs frozen ${line.frozenExpected}) kit=${kitOk}`);
  }
  check("every fixture line's register facts and frozen quantity match the register as served",
    grounded === session.lines.length, `${grounded}/${session.lines.length} lines grounded`);
  check("the book change's at-open value equals the session's frozen quantity for its line",
    fixture.bookChanges.every((c) =>
      c.atOpen === session.lines.find((l) => l.itemId === c.itemId)?.frozenExpected),
    fixture.bookChanges.map((c) => `${c.itemId} ${c.atOpen} -> ${c.nowStated}`).join("; "));
  const un = reg.byId.get(fixture.unscoped.itemId);
  check("check 6 (SF5): the standing item is unscoped in its register (no kit membership, no location)",
    Boolean(un) && (un.location ?? "") === "" && !/kit/i.test(un.system_or_kit ?? "") &&
      !session.lines.some((l) => l.itemId === fixture.unscoped.itemId),
    `${fixture.unscoped.itemId}: system_or_kit '${un?.system_or_kit}', location '${un?.location}'`);
  check("D1 ground: the register serves no unit price for any item (no price column stands)",
    !/price/i.test(reg.header), "queue ranks by variance magnitude");

  // -- The home act: the session opens blind.
  let s = trib.initialTribunalState(fixture);
  check("the session opens with every line untouched and no variance standing",
    s.standing === "open" && Object.values(s.entries).every((e) => e.standing === "untouched"),
    `${session.id}, scope ${session.scopeRef}, counter ${session.counter}`);
  check("check 1 (blindness) at load: the blind face's data carries no expected quantity or variance",
    blindScan(session, s.entries), `${session.lines.length} lines`);

  // -- Weighted interaction 1: blind entry end to end.
  const byOther = trib.enterCount(s, cfg.entries[0].itemId, 1, M);
  check("entry by a non-counter is refused", byOther.refusal !== null && byOther.state === s,
    byOther.refusal ?? "");
  const keyedZero = trib.enterCount(s, cfg.zeroItemId, 0, C);
  check("check 2: a keyed zero takes no act; zero stands only as the deliberate act",
    keyedZero.refusal !== null && keyedZero.state === s, keyedZero.refusal ?? "");
  let blindHeld = true;
  for (const act of cfg.entryActs) {
    const r = act.kind === "zero"
      ? trib.zeroCount(s, act.itemId, C)
      : trib.enterCount(s, act.itemId, act.value, C);
    if (r.refusal) check(`entry act on ${act.itemId} lands`, false, r.refusal);
    s = r.state;
    if (!blindScan(session, s.entries)) blindHeld = false;
  }
  check("check 1 (blindness) at every entry standing, load through the last entry",
    blindHeld, "scanned after each act");
  const zeroEntry = s.entries[cfg.zeroItemId];
  check("check 2: the zero standing exists only as the deliberate act, marked with its author",
    zeroEntry.standing === "zero-counted" && zeroEntry.value === 0 && zeroEntry.by === C,
    `${cfg.zeroItemId} zero-counted by ${zeroEntry.by}`);
  const untouched = s.entries[cfg.untouchedItemId];
  check("check 2: the untouched line stands not counted, never as zero and never as counted",
    untouched.standing === "untouched" && untouched.value === null && untouched.by === null,
    `${cfg.untouchedItemId} untouched`);

  // -- Weighted interaction 2: submission and the comparison.
  const submitOther = trib.submitSession(s, S);
  check("submission by a non-counter is refused",
    submitOther.refusal !== null && submitOther.state === s, submitOther.refusal ?? "");
  s = trib.submitSession(s, C).state;
  const lateEntry = trib.enterCount(s, cfg.entries[0].itemId, 9, C);
  check("entry after submission is refused; variance exists only from submission on",
    lateEntry.refusal !== null && lateEntry.state === s, lateEntry.refusal ?? "");
  const comp = Object.fromEntries(trib.comparisonOf(s).map((c) => [c.itemId, c]));
  const classesOk = Object.entries(cfg.expectedClasses).every(([id, cls]) => comp[id]?.toleranceClass === cls);
  check("each line stands in its recomputed tolerance class at submission",
    classesOk,
    Object.entries(comp).map(([id, c]) => `${id}:${c.toleranceClass}`).join(", "));
  const variancesOk = Object.entries(cfg.expectedVariances).every(([id, v]) => comp[id]?.variance === v);
  check("variances recompute equal against the quantities frozen at open",
    variancesOk,
    Object.entries(cfg.expectedVariances).map(([id, v]) => `${id}:${v}`).join(", "));
  const fz = comp[cfg.freezeItemId];
  check("check 3 (freeze): the book change landing between open and submission moves no comparator",
    fz.frozenExpected === cfg.freezeFrozen && fz.variance === cfg.expectedVariances[cfg.freezeItemId] &&
      fz.bookChange?.nowStated === cfg.freezeNowStated,
    `${cfg.freezeItemId}: frozen ${fz.frozenExpected}, register now states ${fz.bookChange?.nowStated}, variance ${fz.variance}`);
  if (cfg.notComparableItemId) {
    const nc = comp[cfg.notComparableItemId];
    check("a line whose expected quantity the register does not state stands not comparable, never a zero variance",
      nc.toleranceClass === "not-comparable" && nc.variance === null && nc.frozenExpected === null,
      `${cfg.notComparableItemId}: counted ${nc.entry.value} against no stated quantity`);
  }

  // -- Weighted interaction 3: the adjudication queue.
  const queue = trib.adjudicationQueue(s);
  check("check 5: the queue ranks surviving variances by variance magnitude (D1 form)",
    JSON.stringify(queue.map((e) => e.itemId)) === JSON.stringify(cfg.expectedQueue),
    queue.map((e) => `${e.itemId} (${e.variance})`).join(", "));
  const dispByCounter = trib.postDisposition(s, cfg.expectedQueue[0], "accept-count", C);
  check("check 5: the counter who counted a line is offered no disposition act on it",
    dispByCounter.refusal !== null && dispByCounter.state === s, dispByCounter.refusal ?? "");
  const dispByOther = trib.postDisposition(s, cfg.expectedQueue[0], "accept-count", M);
  check("a disposition by a non-adjudicating persona is refused",
    dispByOther.refusal !== null && dispByOther.state === s, dispByOther.refusal ?? "");

  if (cfg.recount) {
    const rc = cfg.recount;
    const orderByCounter = trib.orderRecount(s, rc.itemId, C);
    check("the recount order stands for the adjudicating persona only",
      orderByCounter.refusal !== null && orderByCounter.state === s, orderByCounter.refusal ?? "");
    s = trib.orderRecount(s, rc.itemId, S).state;
    check("check 4: exactly one recount stands ordered, as a new session linked to the first",
      s.recount?.session.id === rc.sessionId && s.recount?.session.linkedFrom === session.id &&
        s.recount?.session.recountOfItemId === rc.itemId,
      `${s.recount?.session.id} linked from ${session.id}`);
    const second = trib.orderRecount(s, rc.itemId, S);
    check("check 4: no second recount act stands offered",
      second.refusal !== null && second.state === s, second.refusal ?? "");
    check("check 4: the recount's counter differs from the first count's",
      s.recount.session.counter === M && s.recount.session.counter !== session.counter,
      `first ${session.counter}, recount ${s.recount.session.counter}`);
    check("check 4: the recount face is blind",
      blindScan(s.recount.session, s.recount.entries), rc.sessionId);
    const rcByFirst = trib.recountEnterCount(s, rc.value, C);
    check("recount entry by the first count's counter is refused",
      rcByFirst.refusal !== null && rcByFirst.state === s, rcByFirst.refusal ?? "");
    s = trib.recountEnterCount(s, rc.value, M).state;
    s = trib.recountSubmit(s, M).state;
    const ev = trib.evidenceOf(s, rc.itemId);
    check("check 4: both counts stand on the adjudication face, the first marked recounted",
      ev.firstCount.value === rc.firstValue && ev.firstCount.by === C && ev.recounted &&
        ev.recountCount?.value === rc.value && ev.recountCount?.by === M &&
        ev.frozenExpected === rc.frozen && ev.variance === rc.varianceAfter,
      `first ${ev.firstCount.value} by ${ev.firstCount.by}; recount ${ev.recountCount?.value} by ${ev.recountCount?.by}; frozen ${ev.frozenExpected}`);
    const dispByRecounter = trib.postDisposition(s, rc.itemId, "accept-count", M);
    check("check 5: the recount's counter holds no disposition act on the line they recounted",
      dispByRecounter.refusal !== null && dispByRecounter.state === s, dispByRecounter.refusal ?? "");
  } else {
    check("D2 bound: this population's surviving variance is dispositioned directly; no recount stands",
      s.recount === null, `${cfg.expectedQueue[0]} to direct disposition`);
  }

  for (const d of cfg.dispositions) {
    const r = trib.postDisposition(s, d.itemId, d.kind, S);
    if (r.refusal) check(`disposition on ${d.itemId} posts`, false, r.refusal);
    s = r.state;
  }
  const dispsOk = cfg.dispositions.every((d) => {
    const rec = s.dispositions[d.itemId];
    return rec?.kind === d.kind && rec?.author === S;
  });
  check("check 5: each disposition stands as its own authored record, naming the adjudicating persona",
    dispsOk, cfg.dispositions.map((d) => `${d.itemId}:${d.kind} by ${S}`).join(", "));
  const unrewritten = cfg.dispositions.every((d) => {
    const line = session.lines.find((l) => l.itemId === d.itemId);
    const ev = trib.evidenceOf(s, d.itemId);
    return ev.frozenExpected === line.frozenExpected &&
      (ev.recountCount ?? ev.firstCount).value === (cfg.finalCounts[d.itemId]);
  });
  check("no act rewrites the counted quantity or the frozen book; the disposition stands beside both",
    unrewritten,
    cfg.dispositions.map((d) => `${d.itemId}: count ${cfg.finalCounts[d.itemId]}, frozen ${session.lines.find((l) => l.itemId === d.itemId).frozenExpected}`).join(", "));

  // -- Persistence: the sanctioned write path, read back whole.
  const adapter = new storageMod.OfflineFileStorageAdapter(session.mosId);
  const saved = await trib.persistTribunal(adapter, s);
  const back = saved.ok ? await adapter.loadSnapshot(`tribunal-${session.id}`) : null;
  check("the session record persists through saveThroughAdapter and reads back whole",
    saved.ok && back?.state?.standing === "submitted" &&
      Object.keys(back?.state?.dispositions ?? {}).length === cfg.dispositions.length &&
      back?.state?.entries?.[cfg.zeroItemId]?.standing === "zero-counted",
    saved.message);
  const otherAdapter = new storageMod.OfflineFileStorageAdapter(
    pop === "eaf" ? "MOTOR-T-3521-3531" : "EAF-7011");
  const cross = await trib.persistTribunal(otherAdapter, s);
  check("a snapshot from another MOS namespace is refused by the sanctioned path",
    cross.ok === false, cross.message);
  const descriptor = persist.checkRecordWrite(trib.tribunalWriteDescriptor());
  check("the tribunal's write descriptor passes the persistence contract",
    descriptor.ok, descriptor.violations.join("; "));

  results[pop] = { checks: checks.length, pass: checks.filter((c) => c.pass).length, fail: checks.filter((c) => !c.pass).length };
  console.log(`-- ${cfg.label}: ${results[pop].pass}/${results[pop].checks} PASS`);
}

await runPopulation("eaf", {
  label: "EAF",
  registerCount: 1727,
  kitMarker: "DCP-F83",
  entries: [{ itemId: "ITM-00747", value: 1 }],
  entryActs: [
    { itemId: "ITM-00747", kind: "count", value: 1 },
    { itemId: "ITM-00748", kind: "count", value: 1 },
    { itemId: "ITM-00749", kind: "zero" },
    { itemId: "ITM-00750", kind: "count", value: 5 },
    { itemId: "ITM-00751", kind: "count", value: 1 },
  ],
  zeroItemId: "ITM-00749",
  untouchedItemId: "ITM-00755",
  expectedClasses: {
    "ITM-00747": "agrees", "ITM-00748": "within-tolerance", "ITM-00749": "outside-tolerance",
    "ITM-00750": "outside-tolerance", "ITM-00751": "agrees", "ITM-00755": "not-counted",
  },
  expectedVariances: { "ITM-00747": 0, "ITM-00748": -1, "ITM-00749": -2, "ITM-00750": 3, "ITM-00751": 0 },
  freezeItemId: "ITM-00750", freezeFrozen: 2, freezeNowStated: 3,
  notComparableItemId: null,
  expectedQueue: ["ITM-00750", "ITM-00749"],
  recount: {
    itemId: "ITM-00750", sessionId: "CS-FIX-EAF-T12R",
    firstValue: 5, value: 4, frozen: 2, varianceAfter: 2,
  },
  dispositions: [
    { itemId: "ITM-00750", kind: "post-adjustment" },
    { itemId: "ITM-00749", kind: "accept-count" },
  ],
  finalCounts: { "ITM-00750": 4, "ITM-00749": 0 },
});

await runPopulation("motor_t", {
  label: "Motor Transport",
  registerCount: 80,
  kitMarker: "24P",
  entries: [{ itemId: "MT-00003", value: 6 }],
  entryActs: [
    { itemId: "MT-00003", kind: "count", value: 6 },
    { itemId: "MT-00004", kind: "zero" },
    { itemId: "MT-00005", kind: "count", value: 7 },
    { itemId: "MT-00044", kind: "count", value: 2 },
  ],
  zeroItemId: "MT-00004",
  untouchedItemId: "MT-00010",
  expectedClasses: {
    "MT-00003": "agrees", "MT-00004": "outside-tolerance", "MT-00005": "within-tolerance",
    "MT-00010": "not-counted", "MT-00044": "not-comparable",
  },
  expectedVariances: { "MT-00003": 0, "MT-00004": -16, "MT-00005": -1 },
  freezeItemId: "MT-00005", freezeFrozen: 8, freezeNowStated: 6,
  notComparableItemId: "MT-00044",
  expectedQueue: ["MT-00004"],
  recount: null,
  dispositions: [{ itemId: "MT-00004", kind: "accept-count" }],
  finalCounts: { "MT-00004": 0 },
});

// -- Write-path source scan: no side-store write stands in the tribunal's code.
{
  const files = [
    "src/core/tribunal/tribunal.ts",
    "src/core/ports/useTribunal.ts",
    "src/themes/g-c4-unified/tribunal/CountTribunalView.tsx",
  ];
  const banned = ["waveAStore", "putTriageDecision", "putCustodyEvent", "putTurnoverSnapshot", "eaf-wave-a-v1"];
  const hits = [];
  for (const f of files) {
    if (!existsSync(join(ROOT, f))) { hits.push(`${f}: missing`); continue; }
    const text = readFileSync(join(ROOT, f), "utf-8");
    for (const b of banned) if (text.includes(b)) hits.push(`${f}: ${b}`);
  }
  const core = readFileSync(join(ROOT, "src/core/tribunal/tribunal.ts"), "utf-8");
  const ok = hits.length === 0 && core.includes("saveThroughAdapter");
  console.log(`${ok ? "PASS" : "FAIL"} no side-store write stands in the tribunal's code; its only write path is saveThroughAdapter${hits.length ? " — " + hits.join("; ") : ""}`);
  if (ok) totalPass++; else totalFail++;
}

console.log(`\nsummary: EAF ${results.eaf.pass}/${results.eaf.checks}, Motor Transport ${results.motor_t.pass}/${results.motor_t.checks}, write-path scan 1; ${totalPass} passed, ${totalFail} failed in all`);
console.log(totalFail ? `${totalFail} FAILURES` : "ALL PASS");
process.exit(totalFail ? 1 : 0);
