/* Work-package, requirements, catalog, and MMP task builder for the
 * Motor T pack. Split from generate-motor-t-pack.mjs along the
 * packages seam. */
export function buildWorkPackages(invRows, archetypes) {
  const workPackages = [
    {
      wp_uid: "WP-MT-CONVOY-SEMIANNUAL",
      name: "Convoy Readiness & Semi-Annual PMCS Service",
      wp_type: "annual_exercise", cadence: "SEMIANNUAL", lead_time_days: 21,
      owner_role: "MT_OPS_CHIEF", target_dates: ["2027-01-18"],
      default_scale: { sites: 1, lanes: 2, teams: 2, days: 4 },
      notes: "Root Motor T convoy package (max depth 2, 0 cycles). Op A (2027-01-18) collides intentionally with Op B (2027-01-20) on ARCH-HMMWV-CARGO pool, MT-WK-001 wrecker, MT-BAY-05 Stertil-Koni lift, and TOOL-TW-050 Snap-on torque wrench.",
    },
    {
      wp_uid: "WP-MT-CONVOY-BRAVO",
      name: "Field Support Bravo Convoy (Contention Demo)",
      wp_type: "training_mission", cadence: "ONCE", lead_time_days: 14,
      owner_role: "MT_OPS_CHIEF", target_dates: ["2027-01-20"],
      default_scale: { sites: 1, lanes: 1, teams: 1, days: 2 },
      notes: "Concurrent Op B intentionally colliding with WP-MT-CONVOY-SEMIANNUAL.",
    },
    {
      wp_uid: "WP-MT-PMCS-BEFORE-ANNUAL",
      name: "TM 9-2320-387-10 Before/During/After + Semi-Annual PMCS",
      wp_type: "monthly_pmcs", cadence: "SEMIANNUAL", lead_time_days: 10,
      owner_role: "MT_MAINT_CHIEF",
      target_dates: ["2027-01-18"],
      default_scale: { sites: 1, lanes: 1, teams: 1, days: 2 },
      notes: "GAP-B honest-absence note: exact GCSS-MC ECOD/LD hold definitions require live policy lookup.",
    },
    {
      wp_uid: "WP-MT-FLUID-FILTER-SVC",
      name: "6.5L Oil/Fuel/Air/Trans Filter & DOT 5 Brake Check",
      wp_type: "monthly_pmcs", cadence: "SEMIANNUAL", lead_time_days: 5,
      owner_role: "MT_MAINT_CHIEF",
      target_dates: ["2027-01-18"],
      default_scale: { sites: 1, lanes: 1, teams: 1, days: 1 },
      notes: "WIX 51060 / Baldwin B1428 / ACDelco PF1218 / Shell Rotella T4 15W-40 (550045148). GAP-C: confirm exact quart fill volumes in TM LO.",
    },
    {
      wp_uid: "WP-MT-TMDE-CAL-GATE",
      name: "MCO 4733.1 TMDE Calibration Gate",
      wp_type: "monthly_pmcs", cadence: "MONTHLY", lead_time_days: 3,
      owner_role: "MT_TOOL_ROOM",
      target_dates: ["2027-01-18"],
      default_scale: { sites: 1, lanes: 1, teams: 1, days: 1 },
      notes: "Blocks GO if Snap-on ATECH3FR250B / Fluke 88V / Nexiq USB-Link 3 is >15 days overdue per MCO 4733.1.",
    },
    {
      wp_uid: "WP-MT-SL3-HMMWV",
      name: "BII / COEI / Pioneer Rack Layout (HMMWV)",
      wp_type: "pack_out", cadence: "SEMIANNUAL", lead_time_days: 7,
      owner_role: "MT_VEH_CDR",
      target_dates: ["2027-01-18"],
      default_scale: { sites: 1, lanes: 1, teams: 1, days: 1 },
      notes: "GAP-A: verify individual BII NSNs from TM 9-2320-387-10-HR table B-1.",
    },
    {
      wp_uid: "WP-MT-SL3-MTVR",
      name: "BII / Winch & Heavy Tow Layout (MTVR)",
      wp_type: "pack_out", cadence: "SEMIANNUAL", lead_time_days: 7,
      owner_role: "MT_VEH_CDR", parent_wp_uid: "WP-MT-SL3-HMMWV",
      target_dates: ["2027-01-18"],
      default_scale: { sites: 1, lanes: 1, teams: 1, days: 1 },
      variant_overrides: [
        { action: "remove", ref_uid: "ARCH-HMMWV-CARGO" },
        { action: "add", ref_uid: "ARCH-MTVR", qty_req: 4 },
      ],
      notes: "Delta-only clone of WP-MT-SL3-HMMWV swapped to ARCH-MTVR.",
    },
    {
      wp_uid: "WP-MT-RECOV-MOD",
      name: "Recovery & Tow Readiness (MK36 Wrecker)",
      wp_type: "pack_out", cadence: "SEMIANNUAL", lead_time_days: 10,
      owner_role: "MT_RECOV_LEAD",
      target_dates: ["2027-01-18"],
      default_scale: { sites: 1, lanes: 1, teams: 1, days: 1 },
      notes: "Serializes MT-WK-001 (FMC); MT-WK-002 is NMCM on ERO-2302.",
    },
    {
      wp_uid: "WP-MT-LOAD-SAFETY",
      name: "Convoy Weight / Tow-Limit & Deadline Safety Check",
      wp_type: "training_mission", cadence: "SEMIANNUAL", lead_time_days: 5,
      owner_role: "MT_MMO_REP",
      target_dates: ["2027-01-18"],
      default_scale: { sites: 1, lanes: 1, teams: 1, days: 1 },
      notes: "Validates trailer <= 4,200 lb tow limit for HMMWV & zero unwaived >24h deadline holds.",
    },
  ];

  const requirements = [
    { req_uid: "MTR-001", wp_uid: "WP-MT-CONVOY-SEMIANNUAL", kind: "sub_package", ref_uid: "WP-MT-PMCS-BEFORE-ANNUAL", qty_req: 1, min_status: "FMC", criticality: "go_no_go", notes: "Semi-annual PMCS tree" },
    { req_uid: "MTR-002", wp_uid: "WP-MT-CONVOY-SEMIANNUAL", kind: "sub_package", ref_uid: "WP-MT-SL3-HMMWV", qty_req: 1, min_status: "FMC", criticality: "go_no_go", notes: "HMMWV BII layout" },
    { req_uid: "MTR-003", wp_uid: "WP-MT-CONVOY-SEMIANNUAL", kind: "sub_package", ref_uid: "WP-MT-RECOV-MOD", qty_req: 1, min_status: "FMC", criticality: "go_no_go", notes: "MK36 recovery readiness" },
    { req_uid: "MTR-004", wp_uid: "WP-MT-CONVOY-SEMIANNUAL", kind: "sub_package", ref_uid: "WP-MT-LOAD-SAFETY", qty_req: 1, min_status: "FMC", criticality: "go_no_go", notes: "Tow/payload & deadline check" },
    { req_uid: "MTR-005", wp_uid: "WP-MT-CONVOY-SEMIANNUAL", kind: "pool_archetype", ref_uid: "ARCH-HMMWV-CARGO", qty_req: 8, min_status: "FMC", criticality: "go_no_go", selection_policy: "lowest_usage_furthest_pm", meter_type: "miles", notes: "Op A requests 8 of 12 FMC AM General M1152A1" },
    { req_uid: "MTR-006", wp_uid: "WP-MT-CONVOY-SEMIANNUAL", kind: "pool_archetype", ref_uid: "ARCH-MTVR", qty_req: 4, min_status: "FMC", criticality: "go_no_go", selection_policy: "lowest_usage_furthest_pm", meter_type: "miles", notes: "Oshkosh MTVR bulk cargo haulers" },
    { req_uid: "MTR-007", wp_uid: "WP-MT-CONVOY-BRAVO", kind: "pool_archetype", ref_uid: "ARCH-HMMWV-CARGO", qty_req: 6, min_status: "FMC", criticality: "go_no_go", selection_policy: "lowest_usage_furthest_pm", meter_type: "miles", notes: "8+6=14 > 12 FMC -> intentional contention" },
    { req_uid: "MTR-008", wp_uid: "WP-MT-CONVOY-BRAVO", kind: "equipment", ref_uid: "MT-WK-001", qty_req: 1, min_status: "FMC", criticality: "go_no_go", notes: "Double-booked MK36 wrecker" },
    { req_uid: "MTR-009", wp_uid: "WP-MT-CONVOY-BRAVO", kind: "tool_family", ref_uid: "TOOL-TW-050", qty_req: 1, min_status: "CALIBRATED", criticality: "go_no_go", notes: "Shared Snap-on ATECH3FR250B (overdue cal!)" },
    { req_uid: "MTR-010", wp_uid: "WP-MT-PMCS-BEFORE-ANNUAL", kind: "sub_package", ref_uid: "WP-MT-FLUID-FILTER-SVC", qty_req: 1, min_status: "IN_STOCK", criticality: "go_no_go", notes: "Depth 2 fluid/filter svc" },
    { req_uid: "MTR-011", wp_uid: "WP-MT-PMCS-BEFORE-ANNUAL", kind: "sub_package", ref_uid: "WP-MT-TMDE-CAL-GATE", qty_req: 1, min_status: "CALIBRATED", criticality: "go_no_go", notes: "Depth 2 MCO 4733.1 cal gate" },
    { req_uid: "MTR-012", wp_uid: "WP-MT-FLUID-FILTER-SVC", kind: "part", ref_uid: "CL9-OIL-FLT", qty_req: 12, min_status: "IN_STOCK", criticality: "go_no_go", scale_rule: { scale_basis: "per_site", multiplier: 12, min_qty: 12, round_mode: "ceil" }, notes: "NSN 4330-01-398-8484 (WIX 51060 / Baldwin B1428)" },
    { req_uid: "MTR-013", wp_uid: "WP-MT-FLUID-FILTER-SVC", kind: "part", ref_uid: "CL9-FUEL-PRI", qty_req: 12, min_status: "IN_STOCK", criticality: "go_no_go", notes: "NSN 4330-01-190-3579" },
    { req_uid: "MTR-014", wp_uid: "WP-MT-FLUID-FILTER-SVC", kind: "part", ref_uid: "CL9-AIR-FLT", qty_req: 8, min_status: "IN_STOCK", criticality: "degraded", notes: "NSN 2940-01-188-3776" },
    { req_uid: "MTR-015", wp_uid: "WP-MT-FLUID-FILTER-SVC", kind: "consumable", ref_uid: "POL-15W40-01", qty_req: 12, min_status: "IN_STOCK", criticality: "go_no_go", notes: "Shell Rotella T4 15W-40 (550045148)" },
    { req_uid: "MTR-016", wp_uid: "WP-MT-FLUID-FILTER-SVC", kind: "consumable", ref_uid: "POL-DOT5-04", qty_req: 6, min_status: "IN_STOCK", criticality: "degraded", notes: "DOT 5 silicone brake fluid" },
    { req_uid: "MTR-017", wp_uid: "WP-MT-TMDE-CAL-GATE", kind: "tool_family", ref_uid: "TOOL-TW-050", qty_req: 1, min_status: "CALIBRATED", criticality: "go_no_go", notes: "Snap-on ATECH3FR250B overdue cal blocks GO" },
    { req_uid: "MTR-018", wp_uid: "WP-MT-TMDE-CAL-GATE", kind: "tool_family", ref_uid: "TOOL-GMTK-01", qty_req: 1, min_status: "FMC", criticality: "go_no_go", notes: "NSN 5180-01-548-7634" },
    { req_uid: "MTR-019", wp_uid: "WP-MT-SL3-HMMWV", kind: "pool_archetype", ref_uid: "ARCH-HMMWV-ARM", qty_req: 4, min_status: "FMC", criticality: "degraded", selection_policy: "lowest_usage_furthest_pm", notes: "AM General M1151A1 BII" },
    { req_uid: "MTR-020", wp_uid: "WP-MT-RECOV-MOD", kind: "equipment", ref_uid: "MT-WK-001", qty_req: 1, min_status: "FMC", criticality: "go_no_go", notes: "Primary Oshkosh MK36 wrecker" },
    { req_uid: "MTR-021", wp_uid: "WP-MT-RECOV-MOD", kind: "equipment", ref_uid: "MT-BAY-05", qty_req: 1, min_status: "FMC", criticality: "degraded", notes: "Stertil-Koni ST 1075 heavy lift bay" },
    { req_uid: "MTR-022", wp_uid: "WP-MT-LOAD-SAFETY", kind: "pool_archetype", ref_uid: "ARCH-TRAILER", qty_req: 4, min_status: "FMC", criticality: "degraded", selection_policy: "alphabetical", notes: "M1102 trailers <= 4,200 lb limit" },
  ];

  const catalog = [];
  for (const r of invRows) {
    if (["vehicle", "trailer", "part", "tool_family", "consumable"].includes(r.item_kind)) {
      const mappedKind = ["vehicle", "trailer"].includes(r.item_kind) ? "equipment" : r.item_kind;
      const mappedStatus = ["FMC", "CALIBRATED", "IN_STOCK", "OK"].includes(r.status) ? "FMC" : (
        r.status === "NMCM" ? "NMCM" : (r.status === "NMCS" ? "NMCS" : "Out")
      );
      catalog.push({
        uid: r.uid, kind: mappedKind, label: r.label,
        status: mappedStatus, on_hand: r.on_hand_qty !== null && r.on_hand_qty !== undefined ? r.on_hand_qty : 0,
        location: r.location_zone, archetype_uid: r.archetype_uid,
        cal_due_date: r.cal_due_date, meter_type: r.meter_type,
        meter_current: r.meter_current, meter_due: r.meter_due,
        ero_sr: r.ero_sr, nmcs_eta: r.nmcs_eta, sl3_waiver: r.sl3_waiver,
      });
    }
  }
  catalog.push({
    uid: "MT-BAY-05", kind: "equipment", label: "Stertil-Koni ST 1075 Lift Bay 05 (Proxy)",
    status: "FMC", on_hand: 1, location: "MT-BAY-05", meter_type: "none",
  });

  const mmpTasks = [
    { task_uid: "MT-MMP-001", title: "Semi-annual PMCS & 500-mi post-fording portal hub inspection", category: "PMCS", cadence: "SEMIANNUAL", status: "THIS_DRILL", priority: "P1_CRIT", owner_role: "MT_MAINT_CHIEF", due_date: "2027-01-12", asset_uid: "MT-HV-C-013", location_zone: "MT-BAY-03", dedupe_key: "mt-pmcs-semiannual-2027q1" },
    { task_uid: "MT-MMP-002", title: "MCO 4733.1 Snap-on ATECH3FR250B / Fluke 88V cal evacuation (<=15d past due)", category: "CAL", cadence: "MONTHLY", status: "THIS_DRILL", priority: "P1_CRIT", owner_role: "MT_TOOL_ROOM", due_date: "2026-12-22", asset_uid: "TOOL-TW-050", location_zone: "MT-BAY-08", dedupe_key: "mt-cal-evac-tw050" },
    { task_uid: "MT-MMP-003", title: "NMCS Class IX parts backorder reconciliation & ETA update", category: "INVENTORY", cadence: "WEEKLY", status: "HOLD_PARTS", priority: "P2_HIGH", owner_role: "MT_SUPPLY_REP", due_date: "2027-01-08", asset_uid: "MT-HV-C-014", location_zone: "MT-BAY-07", dedupe_key: "mt-nmcs-reconcile-202701" },
    { task_uid: "MT-MMP-004", title: "Full SL-3 / BII / fire-extinguisher layout & MLSR waiver review", category: "FSMAO", cadence: "QUARTERLY", status: "BACKLOG", priority: "P2_HIGH", owner_role: "MT_VEH_CDR", due_date: "2027-01-25", asset_uid: "MT-HV-A-008", location_zone: "MT-LOT-DEADLINE", dedupe_key: "mt-sl3-layout-2027q1" },
    { task_uid: "MT-MMP-005", title: "Oshkosh MK36 Wrecker annual boom load-test verification", category: "SAFETY", cadence: "ANNUAL", status: "DONE_VERIFIED", priority: "P1_CRIT", owner_role: "MT_RECOV_LEAD", due_date: "2026-12-10", asset_uid: "MT-WK-001", location_zone: "MT-BAY-07", dedupe_key: "mt-mk36-boomtest-2026" },
    { task_uid: "MT-MMP-006", title: "Administrative Deadline monthly visual / quarterly exercise log", category: "FACILITY", cadence: "MONTHLY", status: "BACKLOG", priority: "P3_NORM", owner_role: "MT_MMO_REP", due_date: "2027-01-31", asset_uid: "MT-MV-016", location_zone: "MT-LOT-DEADLINE", dedupe_key: "mt-admin-dl-202701" },
  ];
  return [{ schema: "eaf-wp-v1.0", pack_id: "motor-t", mos_id: "MOTOR-T", work_packages: workPackages, requirements, archetypes, catalog }, mmpTasks];
}
