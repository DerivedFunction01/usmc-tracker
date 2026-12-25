/* Unit suite: work-package rollup engine and MMP schema.
 * Covers src/core/domain/plan/workPackageRollup.ts,
 * plan/workPackageSchema.ts, plan/mmpSchema.ts, and
 * plan/vehicleState.ts over fictional fixtures.
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { loadCore } from "../harness.mjs";

const { workPackageRollup, workPackageSchema, mmpSchema, vehicleState } = await loadCore();

function catalogItem(overrides) {
  return {
    uid: "CAT-1",
    kind: "equipment",
    label: "Fixture Item",
    status: "FMC",
    on_hand: 4,
    location: "BAY-1",
    ...overrides,
  };
}

function requirement(overrides) {
  return {
    req_uid: "REQ-1",
    wp_uid: "WP-1",
    kind: "equipment",
    ref_uid: "CAT-1",
    qty_req: 2,
    min_status: "FMC",
    criticality: "go_no_go",
    ...overrides,
  };
}

function workPackage(overrides) {
  return {
    wp_uid: "WP-1",
    name: "Fixture Package",
    type: "standing",
    cadence: "DRILL",
    lead_time_days: 7,
    owner_role: "Chief",
    target_dates: ["2026-07-10"],
    ...overrides,
  };
}

test("rollup: applyRoundMode floors, ceils, and keeps exact hundredths", () => {
  assert.equal(workPackageRollup.applyRoundMode(2.9, "floor"), 2);
  assert.equal(workPackageRollup.applyRoundMode(2.1, "ceil"), 3);
  assert.equal(workPackageRollup.applyRoundMode(2.125, "exact"), 2.13);
  assert.equal(workPackageRollup.applyRoundMode(2.124, "exact"), 2.12);
});

test("rollup: computeScaledQty returns the base quantity without a rule", () => {
  assert.equal(workPackageRollup.computeScaledQty(5, undefined, { sites: 3 }), 5);
});

test("rollup: computeScaledQty scales per site with attrition, spares, and the floor", () => {
  const rule = {
    scale_basis: "per_site",
    multiplier: 2,
    min_qty: 1,
    round_mode: "ceil",
    attrition_pct: 10,
    spare_qty: 1,
  };
  // base 3 over 2 sites at multiplier 2 reads 12, ceiled 12,
  // attrition 10 percent reads ceil(13.2) = 14, plus 1 spare = 15.
  assert.equal(workPackageRollup.computeScaledQty(3, rule, { sites: 2 }), 15);
});

test("rollup: computeScaledQty honors fixed basis and the minimum quantity", () => {
  const fixed = { scale_basis: "fixed", multiplier: 9, min_qty: 4, round_mode: "floor" };
  assert.equal(workPackageRollup.computeScaledQty(2, fixed, { sites: 5 }), 4);
  const perDay = { scale_basis: "per_day", multiplier: 1, min_qty: 1, round_mode: "floor" };
  assert.equal(workPackageRollup.computeScaledQty(3, perDay, {}), 3);
});

test("rollup: selectFromPool filters to ready stock and assigns alphabetically", () => {
  const catalog = [
    catalogItem({ uid: "POOL-B", archetype_uid: "ARCH-1", meter_current: 10 }),
    catalogItem({ uid: "POOL-A", archetype_uid: "ARCH-1", meter_current: 90 }),
    catalogItem({ uid: "POOL-C", archetype_uid: "ARCH-1", status: "NMCM" }),
    catalogItem({ uid: "POOL-D", archetype_uid: "ARCH-2" }),
    catalogItem({ uid: "POOL-E", archetype_uid: "ARCH-1", on_hand: 0 }),
  ];
  const { eligible, assigned } = workPackageRollup.selectFromPool("ARCH-1", 1, "alphabetical", catalog);
  assert.deepEqual(eligible.map((c) => c.uid), ["POOL-A", "POOL-B"]);
  assert.deepEqual(assigned.map((c) => c.uid), ["POOL-A"]);
});

test("rollup: selectFromPool prefers lowest usage under the standing policy", () => {
  const catalog = [
    catalogItem({ uid: "POOL-A", archetype_uid: "ARCH-1", meter_current: 90, meter_due: 100 }),
    catalogItem({ uid: "POOL-B", archetype_uid: "ARCH-1", meter_current: 10, meter_due: 100 }),
  ];
  const { assigned } = workPackageRollup.selectFromPool(
    "ARCH-1",
    1,
    "lowest_usage_furthest_pm",
    catalog
  );
  assert.deepEqual(assigned.map((c) => c.uid), ["POOL-B"]);
});

test("rollup: flattenRequirements expands sub-packages and is cycle-safe", () => {
  const parent = workPackage({ wp_uid: "WP-PARENT" });
  const child = workPackage({ wp_uid: "WP-CHILD" });
  const reqs = [
    requirement({ req_uid: "REQ-SUB", wp_uid: "WP-PARENT", kind: "sub_package", ref_uid: "WP-CHILD" }),
    requirement({ req_uid: "REQ-LEAF", wp_uid: "WP-CHILD", ref_uid: "CAT-1" }),
    requirement({ req_uid: "REQ-OWN", wp_uid: "WP-PARENT", ref_uid: "CAT-2" }),
  ];
  const flat = workPackageRollup.flattenRequirements(parent, [parent, child], reqs);
  assert.deepEqual(
    flat.map((f) => f.req.req_uid).sort(),
    ["REQ-LEAF", "REQ-OWN"]
  );
  assert.equal(flat.find((f) => f.req.req_uid === "REQ-LEAF").sourceWpUid, "WP-CHILD");
  const cyclic = workPackage({ wp_uid: "WP-LOOP" });
  const loopReqs = [
    requirement({ req_uid: "REQ-LOOP", wp_uid: "WP-LOOP", kind: "sub_package", ref_uid: "WP-LOOP" }),
  ];
  // A self-referencing sub-package expands to nothing: the visited
  // set stops the recursion instead of looping or duplicating rows.
  assert.deepEqual(workPackageRollup.flattenRequirements(cyclic, [cyclic], loopReqs), []);
});

test("schema: resolveDirectRequirements inherits parent rows and applies overrides", () => {
  const parent = workPackage({ wp_uid: "WP-BASE" });
  const variant = workPackage({
    wp_uid: "WP-VAR",
    parent_wp_uid: "WP-BASE",
    variant_overrides: [
      { op: "remove", target_req_uid: "REQ-DROP" },
      { op: "replace", target_req_uid: "REQ-KEEP", patch: { qty_req: 9 } },
    ],
  });
  const reqs = [
    requirement({ req_uid: "REQ-KEEP", wp_uid: "WP-BASE", qty_req: 2 }),
    requirement({ req_uid: "REQ-DROP", wp_uid: "WP-BASE" }),
    requirement({ req_uid: "REQ-OWN", wp_uid: "WP-VAR", qty_req: 1 }),
  ];
  const resolved = workPackageSchema.resolveDirectRequirements(variant, [parent, variant], reqs);
  assert.deepEqual(resolved.map((r) => r.req_uid).sort(), ["REQ-KEEP", "REQ-OWN"]);
  assert.equal(resolved.find((r) => r.req_uid === "REQ-KEEP").qty_req, 9);
  assert.equal(resolved.find((r) => r.req_uid === "REQ-KEEP").wp_uid, "WP-VAR");
});

test("schema: validateWorkPackageDag accepts a shallow composition", () => {
  const parent = workPackage({ wp_uid: "WP-PARENT" });
  const child = workPackage({ wp_uid: "WP-CHILD" });
  const reqs = [
    requirement({ req_uid: "REQ-SUB", wp_uid: "WP-PARENT", kind: "sub_package", ref_uid: "WP-CHILD" }),
  ];
  const result = workPackageSchema.validateWorkPackageDag([parent, child], reqs);
  assert.equal(result.ok, true);
});

test("schema: validateWorkPackageDag convicts cycles and orphan references", () => {
  const a = workPackage({ wp_uid: "WP-A" });
  const b = workPackage({ wp_uid: "WP-B" });
  const cycleReqs = [
    requirement({ req_uid: "REQ-A", wp_uid: "WP-A", kind: "sub_package", ref_uid: "WP-B" }),
    requirement({ req_uid: "REQ-B", wp_uid: "WP-B", kind: "sub_package", ref_uid: "WP-A" }),
  ];
  const cyclic = workPackageSchema.validateWorkPackageDag([a, b], cycleReqs);
  assert.equal(cyclic.ok, false);
  assert.equal(cyclic.errorCode, "CYCLE_DETECTED");
  const parent = workPackage({ wp_uid: "WP-PARENT" });
  const reqs = [
    requirement({ req_uid: "REQ-SUB", wp_uid: "WP-PARENT", kind: "sub_package", ref_uid: "WP-GHOST" }),
  ];
  const orphan = workPackageSchema.validateWorkPackageDag([parent], reqs);
  assert.equal(orphan.ok, false);
  assert.equal(orphan.errorCode, "ORPHAN_WP_REF");
});

test("rollup: evaluateWorkPackageRun passes a stocked requirement and shorts a missing one", () => {
  const wp = workPackage({});
  const catalog = [catalogItem({ uid: "CAT-1", on_hand: 4 })];
  const stocked = workPackageRollup.evaluateWorkPackageRun(
    wp,
    "2026-07-10",
    [wp],
    [requirement({ qty_req: 2 })],
    catalog,
    { refDate: "2026-07-01" }
  );
  assert.equal(stocked.items_snapshot.length, 1);
  assert.equal(stocked.items_snapshot[0].passed, true);
  assert.equal(stocked.items_snapshot[0].short_qty, 0);
  assert.equal(stocked.ready_count, 1);
  assert.equal(stocked.total_count, 1);
  const short = workPackageRollup.evaluateWorkPackageRun(
    wp,
    "2026-07-10",
    [wp],
    [requirement({ qty_req: 9 })],
    catalog,
    { refDate: "2026-07-01" }
  );
  assert.equal(short.items_snapshot[0].passed, false);
  assert.equal(short.items_snapshot[0].short_qty, 5);
  assert.equal(short.items_snapshot[0].reason_code, "PART_SHORT");
  assert.equal(short.ready_count, 0);
});

test("rollup: evaluateWorkPackageRun reads an unlinked requirement as an orphan", () => {
  const wp = workPackage({});
  const run = workPackageRollup.evaluateWorkPackageRun(
    wp,
    "2026-07-10",
    [wp],
    [requirement({ ref_uid: "CAT-GHOST" })],
    [],
    { refDate: "2026-07-01" }
  );
  assert.equal(run.items_snapshot[0].actual_status, "ORPHAN");
  assert.equal(run.items_snapshot[0].reason_code, "ORPHAN_LINK");
  assert.equal(run.items_snapshot[0].passed, false);
});

function mmpTask(overrides) {
  return {
    task_uid: "TASK-1",
    title: "Fixture Task",
    category: "PMCS",
    cadence: "DRILL",
    due_date: "2026-07-10",
    owner_role: "Chief",
    status: "BACKLOG",
    linked_asset_or_loc_uid: "",
    linked_item_uid: "",
    priority: "P3_NORM",
    notes: "",
    ...overrides,
  };
}

test("mmp: isTaskOverdue keys on status and the reference date", () => {
  assert.equal(mmpSchema.isTaskOverdue(mmpTask({ due_date: "2026-07-01" }), "2026-07-02"), true);
  assert.equal(mmpSchema.isTaskOverdue(mmpTask({ due_date: "2026-07-10" }), "2026-07-02"), false);
  assert.equal(
    mmpSchema.isTaskOverdue(mmpTask({ due_date: "2026-07-01", status: "DONE_VERIFIED" }), "2026-07-02"),
    false
  );
  assert.equal(mmpSchema.isTaskOverdue(mmpTask({ due_date: "not-a-date" }), "2026-07-02"), false);
});

test("mmp: mmpDotTone ranks done, critical, hold, and the rest", () => {
  assert.equal(mmpSchema.mmpDotTone(mmpTask({ status: "DONE_VERIFIED" }), "2026-07-02"), "ok");
  assert.equal(mmpSchema.mmpDotTone(mmpTask({ priority: "P1_CRIT" }), "2026-07-02"), "crit");
  assert.equal(mmpSchema.mmpDotTone(mmpTask({ due_date: "2026-07-01" }), "2026-07-02"), "crit");
  assert.equal(mmpSchema.mmpDotTone(mmpTask({ status: "HOLD_PARTS" }), "2026-07-02"), "warn");
  assert.equal(mmpSchema.mmpDotTone(mmpTask({ priority: "P2_HIGH" }), "2026-07-02"), "warn");
  assert.equal(mmpSchema.mmpDotTone(mmpTask({}), "2026-07-02"), "muted");
});

const MMP_HEADER =
  "task_uid,title,category,cadence,due_date,owner_role,status,linked_asset_or_loc_uid,linked_item_uid,priority,notes";

test("mmp: parseMmpDelimited reads a canonical csv and normalizes case", () => {
  const raw = [
    MMP_HEADER,
    "TASK-1,Check the fixture,pmcs,drill,2026-07-10,Chief,backlog,LOC-1,,p3_norm,note",
  ].join("\n");
  const parsed = mmpSchema.parseMmpDelimited(raw);
  assert.equal(parsed.ok, true);
  assert.equal(parsed.tasks.length, 1);
  assert.equal(parsed.tasks[0].category, "PMCS");
  assert.equal(parsed.tasks[0].status, "BACKLOG");
  assert.equal(parsed.tasks[0].linked_asset_or_loc_uid, "LOC-1");
});

test("mmp: parseMmpDelimited fails fast on schema breaks", () => {
  assert.equal(mmpSchema.parseMmpDelimited("").errorCode, "SCHEMA_MISMATCH");
  assert.equal(mmpSchema.parseMmpDelimited("task_uid,title\nTASK-1,X").errorCode, "SCHEMA_MISMATCH");
  const badDate = [MMP_HEADER, "TASK-1,X,PMCS,DRILL,2026-15-10,Chief,BACKLOG,,,P3_NORM,"].join("\n");
  assert.equal(mmpSchema.parseMmpDelimited(badDate).errorCode, "INVALID_DATE");
  const dup = [
    MMP_HEADER,
    "TASK-1,X,PMCS,DRILL,2026-07-10,Chief,BACKLOG,,,P3_NORM,",
    "TASK-1,Y,PMCS,DRILL,2026-07-10,Chief,BACKLOG,,,P3_NORM,",
  ].join("\n");
  assert.equal(mmpSchema.parseMmpDelimited(dup).errorCode, "SCHEMA_MISMATCH");
});

test("mmp: serialize and parse round-trip a task set", () => {
  const tasks = [
    mmpTask({ task_uid: "TASK-1", title: "First, with comma" }),
    mmpTask({ task_uid: "TASK-2", title: "Second", status: "IN_PROGRESS", priority: "P2_HIGH" }),
  ];
  const parsed = mmpSchema.parseMmpDelimited(mmpSchema.serializeMmpDelimited(tasks, "csv"));
  assert.equal(parsed.ok, true);
  assert.deepEqual(parsed.tasks, tasks);
  const parsedTsv = mmpSchema.parseMmpDelimited(mmpSchema.serializeMmpDelimited(tasks, "tsv"));
  assert.equal(parsedTsv.ok, true);
  assert.deepEqual(parsedTsv.tasks, tasks);
});

test("mmp: buildMmpIcs emits one event per task with the deterministic stamp", () => {
  const ics = mmpSchema.buildMmpIcs([mmpTask({ task_uid: "TASK-1", due_date: "2026-07-10" })]);
  assert.ok(ics.includes("BEGIN:VCALENDAR"));
  assert.ok(ics.includes("UID:TASK-1"));
  assert.ok(ics.includes("DTSTAMP:20261220T150000Z"));
  assert.ok(ics.includes("DTSTART;VALUE=DATE:20260710"));
});

test("mmp: buildNodeExceptionMap counts overdue and holds per linked node", () => {
  const tasks = [
    mmpTask({ task_uid: "T-1", due_date: "2026-07-01", linked_asset_or_loc_uid: "LOC-1" }),
    mmpTask({ task_uid: "T-2", status: "HOLD_PARTS", linked_asset_or_loc_uid: "LOC-1", linked_item_uid: "ITM-1" }),
    mmpTask({ task_uid: "T-3", status: "DONE_VERIFIED", due_date: "2026-07-01", linked_asset_or_loc_uid: "LOC-1" }),
    mmpTask({ task_uid: "T-4", due_date: "2026-08-01" }),
  ];
  const map = mmpSchema.buildNodeExceptionMap(tasks, "2026-07-02");
  assert.deepEqual(map.get("LOC-1"), { overdue: 1, hold: 1 });
  assert.deepEqual(map.get("ITM-1"), { overdue: 0, hold: 1 });
  assert.equal(map.size, 2);
});

test("vehicleState: composition counts the standing categories in canonical order", () => {
  const payload = {
    schema: "eaf-vehicle-state-v1",
    vehicles: [
      { uid: "V-1", readiness: "FMC", deadlined: false },
      { uid: "V-2", readiness: "NMCS", deadlined: true },
      { uid: "V-3", readiness: "FMC", deadlined: false },
      { uid: "V-4", readiness: "HOLD", deadlined: false },
      { uid: "V-5", readiness: "NMCM", deadlined: true },
      { uid: "V-6", readiness: "NMCM", deadlined: true },
    ],
  };
  const comp = vehicleState.vehicleReadinessComposition(payload);
  assert.equal(comp.total, 6);
  assert.equal(comp.deadlined, 3);
  assert.deepEqual(
    comp.categories.map((c) => [c.value, c.label, c.count]),
    [
      ["FMC", "FMC", 2],
      ["NMCM", "NMCM", 2],
      ["NMCS", "NMCS", 1],
      ["HOLD", "HOLD", 1],
    ]
  );
});

test("vehicleState: no vehicle population stands as null", () => {
  assert.equal(vehicleState.vehicleReadinessComposition(null), null);
  assert.equal(vehicleState.vehicleReadinessComposition({}), null);
  assert.equal(vehicleState.vehicleReadinessComposition({ vehicles: [] }), null);
  assert.equal(vehicleState.vehicleReadinessComposition({ vehicles: "nope" }), null);
});

test("vehicleState: a further standing value reads after the canonical four", () => {
  const comp = vehicleState.vehicleReadinessComposition({
    vehicles: [
      { uid: "V-1", readiness: "PMC", deadlined: false },
      { uid: "V-2", readiness: "FMC", deadlined: false },
    ],
  });
  assert.deepEqual(comp.categories.map((c) => c.value), ["FMC", "PMC"]);
  assert.equal(comp.total, 2);
});
