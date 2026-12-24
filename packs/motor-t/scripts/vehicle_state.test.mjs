/* MTD-06 vehicle state derivation: seeded proofs over synthetic
 * inputs (each rule of vehicle_state.mjs exercised in isolation)
 * and the census over the pack's standing build inputs, closing
 * with the regeneration-consistency proof that the emitted
 * vehicle_state.json is the derivation's own output.
 * Run: node packs/motor-t/scripts/vehicle_state.test.mjs */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildVehicleState, parseRegisterCsv, registerEndItems } from "./vehicle_state.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const PACK = join(HERE, "..");
let failures = 0;
function check(name, cond, detail = "") {
  if (cond) console.log(`ok - ${name}`);
  else { failures++; console.error(`FAIL - ${name} ${detail}`); }
}
const stable = (v) => Array.isArray(v)
  ? `[${v.map(stable).join(",")}]`
  : v && typeof v === "object"
    ? `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${stable(v[k])}`).join(",")}}`
    : JSON.stringify(v);
const eq = (a, b) => stable(a) === stable(b);

// ---------- seeded proofs ----------
const arch = [
  { archetype_uid: "ARCH-HMMWV-CARGO", label: "HMMWV Cargo" },
  { archetype_uid: "ARCH-JLTV", label: "JLTV" },
  { archetype_uid: "ARCH-TRAILER", label: "Trailer" },
];
const vRow = (over) => ({
  uid: "V-1", archetype_uid: "ARCH-HMMWV-CARGO", item_kind: "vehicle",
  label: "Vehicle 1", model: "M1152A1", location_zone: "MT-LOT-READY",
  status: "FMC", cal_due_date: "2027-01-15", meter_type: "miles",
  meter_current: 100, meter_due: 500, ero_sr: null, nmcs_eta: null,
  sl3_waiver: null, ...over,
});
const seeded = buildVehicleState({
  rows: [
    vRow({}),
    vRow({ uid: "V-2", status: "NMCS", ero_sr: "ERO-9", nmcs_eta: "2027-02-01" }),
    vRow({ uid: "V-3", status: "NMCM", ero_sr: "ERO-10", meter_current: 600 }),
    vRow({ uid: "V-4", status: "NMCM", ero_sr: "ERO-11" }),
    vRow({ uid: "V-5", item_kind: "trailer", archetype_uid: "ARCH-TRAILER", cal_due_date: null }),
    vRow({ uid: "V-6", archetype_uid: "ARCH-JLTV" }),
    vRow({ uid: "P-1", item_kind: "part", ero_sr: "ERO-9", label: "Ordered part", part_number: "PN-1", nsn: "1234-01-000-0001" }),
  ],
  tasks: [
    { task_uid: "T-OPEN", asset_uid: "V-1", title: "Open job", category: "PMCS", status: "BACKLOG", priority: "P2_HIGH", due_date: "2027-01-20", owner_role: "R" },
    { task_uid: "T-DONE", asset_uid: "V-1", title: "Done job", category: "SAFETY", status: "DONE_VERIFIED", due_date: "2026-12-10", owner_role: "R" },
  ],
  wpFile: {
    work_packages: [{ wp_uid: "WP-1", name: "Package One" }],
    requirements: [
      { req_uid: "RQ-1", wp_uid: "WP-1", kind: "equipment", ref_uid: "V-2", criticality: "go_no_go" },
      { req_uid: "RQ-2", wp_uid: "WP-1", kind: "pool_archetype", ref_uid: "ARCH-HMMWV-CARGO", criticality: "degraded" },
    ],
  },
  holds: [
    { hold_id: "HOLD-V-2", asset_uid: "V-2", hold_type: "NMCS", status: "OPEN", severity: "P1_CRIT", owner_role: "MT_SUPPLY_REP", ero_sr: "ERO-9", parts_eta: "2027-02-01", summary: "V-2 NMCS - ERO-9", evidence_note: "Logged.", basis: "proxy" },
    { hold_id: "HOLD-V-3", asset_uid: "V-3", hold_type: "NMCM", status: "OPEN", severity: "P2_HIGH", owner_role: "MT_MAINT_CHIEF", ero_sr: "ERO-10", parts_eta: null, summary: "V-3 NMCM - ERO-10", evidence_note: "Logged.", basis: "proxy" },
  ],
  archetypes: arch,
  endItems: [{ id: "MT-00001", canonical_name: "TRUCK M998", system_or_kit: "HMMWV (end item)", record_kind: "system" }],
  registerVer: "reg-test",
  asOf: "2026-12-20",
});
const byUid = new Map(seeded.vehicles.map((v) => [v.uid, v]));
check("FMC vehicle carries no deadline reason and no on-order", byUid.get("V-1").deadlined === false && byUid.get("V-1").deadline_reason === null && byUid.get("V-1").on_order === null);
check("NMCS reason class is awaiting_parts with the hold carried", byUid.get("V-2").deadline_reason.reason_class === "awaiting_parts" && byUid.get("V-2").deadline_reason.hold_id === "HOLD-V-2");
check("NMCS on-order stands with expected date and the ordered line named", byUid.get("V-2").on_order.state === "on_order" && byUid.get("V-2").on_order.expected_date === "2027-02-01" && eq(byUid.get("V-2").on_order.ordered_lines.map((l) => l.uid), ["P-1"]));
check("NMCM reason class is corrective_maintenance; ERO without ETA determines no on-order and is named absent", byUid.get("V-3").deadline_reason.reason_class === "corrective_maintenance" && byUid.get("V-3").on_order === null && eq(seeded.absences.on_order, ["V-3", "V-4"]));
check("service_due stands when current reaches due", byUid.get("V-3").meter.service_due === true && byUid.get("V-1").meter.service_due === false);
check("deadlined vehicle with no hold stands reasonless and named absent, never a default", byUid.get("V-4").deadline_reason === null && eq(seeded.absences.deadline_reason, ["V-4"]));
check("trailer calibration absence is carried and named", byUid.get("V-5").calibration_due === null && eq(seeded.absences.calibration, ["V-5"]));
check("open task stands as open work; completed task stands as a service record with meter and next due", eq(byUid.get("V-1").open_work.map((t) => t.task_uid), ["T-OPEN"]) && seeded.service_records.length === 1 && seeded.service_records[0].task_uid === "T-DONE" && seeded.service_records[0].meter_reading === 100 && seeded.service_records[0].next_service_due === 500);
check("work packages key by equipment and by pool archetype, keying named", eq(byUid.get("V-2").work_packages.map((w) => w.keyed_by), ["equipment", "pool_archetype"]) && eq(byUid.get("V-1").work_packages.map((w) => w.keyed_by), ["pool_archetype"]));
check("register join joins the mapped archetype and names the unjoined with its exception", seeded.register_join[0].vehicle_count === 4 && eq(seeded.unjoined_archetypes.map((u) => u.archetype_uid), ["ARCH-JLTV", "ARCH-TRAILER"]) && seeded.unjoined_archetypes[0].exception === "EX-2");
check("CSV reader carries quoted commas and the end-item filter reads record_kind", (() => {
  const rows = parseRegisterCsv('id,canonical_name,record_kind\nMT-00001,"TRUCK, UTILITY",system\nMT-00003,"SCREW,CAP",\n');
  return rows[0].canonical_name === "TRUCK, UTILITY" && registerEndItems('id,canonical_name,record_kind\nMT-00001,"TRUCK, UTILITY",system\nMT-00003,"SCREW,CAP",\n').length === 1;
})());

// ---------- census over the standing build inputs ----------
const readJson = (p) => JSON.parse(readFileSync(join(PACK, p), "utf8"));
const seedRows = readJson("inventory_seed.json").rows;
const tasks = readJson("mmp_tasks.json").tasks;
const wpFile = readJson("work_packages.json");
const holds = readJson("triage_holds.json").holds;
const archetypes = readJson("archetypes.json");
const endItems = registerEndItems(readFileSync(join(PACK, "register", "items.csv"), "utf8"));
const lock = readJson("register.lock.json");
const census = buildVehicleState({
  rows: seedRows, tasks, wpFile, holds, archetypes, endItems,
  registerVer: lock.current_snapshot.register_ver, asOf: "2026-12-20",
});
check("census: 60 vehicle and trailer records carry state", census.vehicles.length === 60, `got ${census.vehicles.length}`);
check("census: readiness counts read FMC 51, NMCM 5, NMCS 2, HOLD 2", eq(census.pool.readiness_counts, { FMC: 51, HOLD: 2, NMCM: 5, NMCS: 2 }), JSON.stringify(census.pool.readiness_counts));
check("census: every vehicle record carries state (readiness, meter, provenance)", census.vehicles.every((v) => v.readiness && v.meter && v.provenance.derived_from.length > 0));
check("census: deadline reason stands on every deadlined record (9 of 9)", census.pool.deadline_line.length === 9 && census.vehicles.filter((v) => v.deadlined).every((v) => v.deadline_reason !== null) && census.absences.deadline_reason.length === 0);
check("census: deadline reason classes read corrective_maintenance 5, awaiting_parts 2, sl3_shortage 2", eq((() => { const c = {}; for (const v of census.vehicles) if (v.deadline_reason) c[v.deadline_reason.reason_class] = (c[v.deadline_reason.reason_class] ?? 0) + 1; return c; })(), { corrective_maintenance: 5, awaiting_parts: 2, sl3_shortage: 2 }));
check("census: open work keyed per vehicle (4 open tasks on vehicles)", census.vehicles.reduce((n, v) => n + v.open_work.length, 0) === 4);
check("census: the completed service stands as one service record (MT-MMP-005 on MT-WK-001, meter 4510, next due 6000)", census.service_records.length === 1 && census.service_records[0].task_uid === "MT-MMP-005" && census.service_records[0].vehicle_uid === "MT-WK-001" && census.service_records[0].meter_reading === 4510 && census.service_records[0].next_service_due === 6000);
check("census: calibration absences are exactly the 6 trailers", eq(census.absences.calibration, ["MT-TR-001", "MT-TR-002", "MT-TR-003", "MT-TR-004", "MT-TR-005", "MT-TR-006"]));
check("census: meter absences none; on-order undetermined names the 7 deadlined without an ETA", census.absences.meter.length === 0 && census.absences.on_order.length === 7, JSON.stringify(census.absences.on_order));
check("census: on-order stands on both NMCS vehicles with their expected dates", eq(census.vehicles.filter((v) => v.on_order).map((v) => [v.uid, v.on_order.expected_date]), [["MT-HV-C-014", "2027-01-08"], ["MT-MV-015", "2027-01-12"]]));
check("census: the ERO-2102 ordered line (CL9-SPARE-03) is named on MT-HV-C-014", eq(census.vehicles.find((v) => v.uid === "MT-HV-C-014").on_order.ordered_lines.map((l) => l.uid), ["CL9-SPARE-03"]));
check("census: convoy counts sum to the pool (60 total, 51 FMC) and the service-due line is the 5 NMCM", census.pool.convoy_counts.reduce((n, c) => n + c.total, 0) === 60 && census.pool.convoy_counts.reduce((n, c) => n + c.fmc, 0) === 51 && census.pool.service_due_line.length === 5 && census.pool.service_due_line.every((s) => s.uid && s.meter_current >= s.meter_due));
check("census: register join stands MT-00001 over 28 HMMWV vehicles, MT-00002 over 18 MTVR-family vehicles", eq(census.register_join.map((j) => [j.register_id, j.vehicle_count]), [["MT-00001", 28], ["MT-00002", 18]]), JSON.stringify(census.register_join.map((j) => [j.register_id, j.vehicle_count])));
check("census: unjoined archetypes are JLTV (EX-2) and TRAILER, 8 and 6 vehicles", eq(census.unjoined_archetypes.map((u) => [u.archetype_uid, u.vehicle_count, u.exception]), [["ARCH-JLTV", 8, "EX-2"], ["ARCH-TRAILER", 6, null]]));

// ---------- regeneration consistency ----------
const emitted = readJson("vehicle_state.json");
check("the emitted vehicle_state.json is the derivation's own output over the standing inputs", eq(emitted, census));

if (failures) { console.error(`${failures} check(s) failed`); process.exit(1); }
console.log("vehicle_state: all checks passed");
