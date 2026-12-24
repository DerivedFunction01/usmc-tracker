/* Vehicle state derivation for the Motor T pack (MTD-06 of the
 * full-detail plan): the state of section 2's fourth clause built as
 * served data. This module is the single home of the derivation
 * rules; the generator emits its output as the pack's
 * vehicle_state.json in both build modes, and the server serves that
 * slice ready at /api/vehicle-state. No rule here invents a value:
 * a field the standing evidence does not determine stands in the
 * absence form (null, with the vehicle named in the document's
 * absences), never a default.
 *
 * Rules, in the order the records below apply them:
 * - The population is the seed's vehicle and trailer rows.
 * - A vehicle is deadlined when its standing status is not FMC. Its
 *   deadline reason is the triage hold standing against it, carried
 *   in the tracker's own served vocabulary (EX-4: no GCSS-MC code
 *   table is reproduced), with the hold's own basis. A deadlined
 *   vehicle with no hold stands with deadline_reason null and is
 *   named in absences.deadline_reason.
 * - Meter state is the row's standing meter fields; service_due
 *   stands when the current reading has reached the due reading.
 * - Calibration due is the row's standing cal_due_date; the rows
 *   carrying none (the trailers) stand with calibration_due null,
 *   named in absences.calibration.
 * - Open work is the MMP tasks keyed to the vehicle by asset_uid
 *   whose status is not a completed status; a completed task
 *   (DONE_VERIFIED) is not open work, it is a service record.
 * - Work packages stand against a vehicle through the requirements
 *   that name it (kind equipment) or its archetype pool (kind
 *   pool_archetype); the keying is named on each entry.
 * - On-order state stands only where an expected date is in
 *   evidence: a deadlined vehicle carrying an ERO and an NMCS ETA
 *   stands on order under that ERO, with the served rows carrying
 *   the same ERO named as its ordered lines. An ERO with no ETA
 *   determines no on-order state; the vehicle is named in
 *   absences.on_order.
 * - The register join is by the mapping table below: the register
 *   of record carries two end items (record_kind system), and each
 *   joins to the served archetypes presenting its system. An
 *   archetype no end item claims stands in unjoined_archetypes
 *   with its ground named; an end item with no mapping entry joins
 *   to nothing and is named there too.
 */

const COMPLETED_TASK_STATUSES = new Set(["DONE_VERIFIED"]);

const REASON_CLASS_BY_HOLD_TYPE = {
  NMCM: "corrective_maintenance",
  NMCS: "awaiting_parts",
  SL3_SHORTAGE: "sl3_shortage",
};

/* The register end items and the served archetypes presenting their
 * systems. MT-00001 is the M998-series end item; the three HMMWV
 * archetypes are its presented vehicles. MT-00002 is the MK23 MTVR
 * end item; ARCH-MTVR and ARCH-WRECKER (the MK36, an MTVR variant)
 * are its presented vehicles. */
const END_ITEM_ARCHETYPES = {
  "MT-00001": ["ARCH-HMMWV-CARGO", "ARCH-HMMWV-ARM", "ARCH-HMMWV-CMD"],
  "MT-00002": ["ARCH-MTVR", "ARCH-WRECKER"],
};

/* Plan exceptions standing behind an unjoined archetype, where one
 * stands; the join absence itself is the register carrying no end
 * item for the archetype. */
const EXCEPTION_BY_ARCHETYPE = {
  "ARCH-JLTV": "EX-2",
  "ARCH-MTVR": "EX-1",
  "ARCH-WRECKER": "EX-1",
};

/* Minimal CSV reader for the register build input (quoted fields,
 * embedded commas and quotes, CRLF tolerant). Returns row objects
 * keyed by the header row. */
export function parseRegisterCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  const pushField = () => { row.push(field); field = ""; };
  const pushRow = () => { rows.push(row); row = []; };
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; }
        else quoted = false;
      } else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") pushField();
    else if (ch === "\n") { pushField(); pushRow(); }
    else if (ch !== "\r") field += ch;
  }
  if (field !== "" || row.length) { pushField(); pushRow(); }
  const [header, ...body] = rows.filter((r) => r.length > 1 || (r.length === 1 && r[0] !== ""));
  return body.map((r) => Object.fromEntries(header.map((h, i) => [h, r[i] ?? ""])));
}

/* The register's end items: its record_kind system rows. */
export function registerEndItems(csvText) {
  return parseRegisterCsv(csvText).filter((r) => r.record_kind === "system");
}

function countBy(values) {
  const out = {};
  for (const v of values) out[v] = (out[v] ?? 0) + 1;
  return out;
}

export function buildVehicleState({ rows, tasks, wpFile, holds, archetypes, endItems, registerVer, asOf }) {
  const vehicles = rows.filter((r) => r.item_kind === "vehicle" || r.item_kind === "trailer");
  const holdByAsset = new Map();
  for (const h of holds) if (h.asset_uid) holdByAsset.set(h.asset_uid, h);
  const tasksByAsset = new Map();
  for (const t of tasks) {
    if (!tasksByAsset.has(t.asset_uid)) tasksByAsset.set(t.asset_uid, []);
    tasksByAsset.get(t.asset_uid).push(t);
  }
  const archLabel = new Map(archetypes.map((a) => [a.archetype_uid, a.label]));

  const absences = { deadline_reason: [], meter: [], calibration: [], on_order: [] };
  const records = [];
  const serviceRecords = [];

  for (const row of vehicles) {
    const deadlined = row.status !== "FMC";
    const sources = ["inventory_seed row"];
    let deadlineReason = null;
    if (deadlined) {
      const hold = holdByAsset.get(row.uid);
      if (hold) {
        sources.push(`triage_holds ${hold.hold_id}`);
        deadlineReason = {
          reason_class: REASON_CLASS_BY_HOLD_TYPE[hold.hold_type] ?? hold.hold_type.toLowerCase(),
          hold_id: hold.hold_id,
          hold_type: hold.hold_type,
          hold_status: hold.status,
          severity: hold.severity,
          owner_role: hold.owner_role,
          ero_sr: hold.ero_sr,
          parts_eta: hold.parts_eta,
          waiver: row.sl3_waiver ?? null,
          summary: hold.summary,
          evidence_note: hold.evidence_note,
          basis: hold.basis,
        };
      } else {
        absences.deadline_reason.push(row.uid);
      }
    }

    let meter = null;
    if (row.meter_current !== null && row.meter_current !== undefined && row.meter_due !== null && row.meter_due !== undefined) {
      meter = {
        type: row.meter_type,
        current: row.meter_current,
        due: row.meter_due,
        remaining: row.meter_due - row.meter_current,
        service_due: row.meter_current >= row.meter_due,
      };
    } else {
      absences.meter.push(row.uid);
    }

    if (row.cal_due_date === null || row.cal_due_date === undefined) absences.calibration.push(row.uid);

    const openWork = [];
    for (const t of tasksByAsset.get(row.uid) ?? []) {
      sources.push(`mmp_tasks ${t.task_uid}`);
      if (COMPLETED_TASK_STATUSES.has(t.status)) {
        serviceRecords.push({
          task_uid: t.task_uid,
          title: t.title,
          category: t.category,
          vehicle_uid: row.uid,
          vehicle_label: row.label,
          status: t.status,
          date: t.due_date,
          owner_role: t.owner_role,
          meter_reading: row.meter_current,
          meter_type: row.meter_type,
          next_service_due: row.meter_due,
          provenance: {
            derived_from: [`mmp_tasks ${t.task_uid}`, "inventory_seed row"],
            basis: "proxy",
          },
        });
      } else {
        openWork.push({
          task_uid: t.task_uid,
          title: t.title,
          category: t.category,
          status: t.status,
          priority: t.priority,
          due_date: t.due_date,
          owner_role: t.owner_role,
        });
      }
    }

    const workPackages = [];
    for (const req of wpFile.requirements) {
      const keyedBy = req.kind === "equipment" && req.ref_uid === row.uid
        ? "equipment"
        : req.kind === "pool_archetype" && req.ref_uid === row.archetype_uid
          ? "pool_archetype"
          : null;
      if (!keyedBy) continue;
      const wp = wpFile.work_packages.find((w) => w.wp_uid === req.wp_uid);
      workPackages.push({
        wp_uid: req.wp_uid,
        name: wp ? wp.name : req.wp_uid,
        keyed_by: keyedBy,
        req_uid: req.req_uid,
        criticality: req.criticality,
      });
    }
    if (workPackages.length) sources.push("work_packages requirements");

    let onOrder = null;
    if (deadlined && row.ero_sr && row.nmcs_eta) {
      const orderedLines = rows
        .filter((r) => r.uid !== row.uid && r.ero_sr === row.ero_sr)
        .map((r) => ({ uid: r.uid, label: r.label, part_number: r.part_number, nsn: r.nsn }));
      onOrder = {
        state: "on_order",
        ero_sr: row.ero_sr,
        expected_date: row.nmcs_eta,
        ordered_lines: orderedLines,
      };
      sources.push(`ero ${row.ero_sr}`);
    } else if (deadlined && row.ero_sr) {
      absences.on_order.push(row.uid);
    }

    records.push({
      uid: row.uid,
      archetype_uid: row.archetype_uid,
      item_kind: row.item_kind,
      label: row.label,
      model: row.model,
      location_zone: row.location_zone,
      readiness: row.status,
      deadlined,
      deadline_reason: deadlineReason,
      meter,
      calibration_due: row.cal_due_date ?? null,
      open_work: openWork,
      work_packages: workPackages,
      on_order: onOrder,
      provenance: { derived_from: sources, basis: "proxy" },
    });
  }

  const byUid = new Map(records.map((r) => [r.uid, r]));
  const convoyCounts = archetypes
    .map((a) => {
      const members = records.filter((r) => r.archetype_uid === a.archetype_uid);
      return {
        archetype_uid: a.archetype_uid,
        label: a.label,
        total: members.length,
        fmc: members.filter((r) => !r.deadlined).length,
        deadlined: members.filter((r) => r.deadlined).length,
      };
    })
    .filter((c) => c.total > 0);

  const pool = {
    readiness_counts: countBy(records.map((r) => r.readiness)),
    vehicle_count: records.length,
    convoy_counts: convoyCounts,
    deadline_line: records
      .filter((r) => r.deadlined)
      .map((r) => ({
        uid: r.uid,
        label: r.label,
        status: r.readiness,
        ero_sr: r.deadline_reason ? r.deadline_reason.ero_sr : null,
        reason_class: r.deadline_reason ? r.deadline_reason.reason_class : null,
        parts_eta: r.deadline_reason ? r.deadline_reason.parts_eta : null,
      })),
    service_due_line: records
      .filter((r) => r.meter && r.meter.service_due)
      .map((r) => ({ uid: r.uid, label: r.label, meter_current: r.meter.current, meter_due: r.meter.due })),
  };

  const registerJoin = [];
  const joinedArchetypes = new Set();
  for (const item of endItems) {
    const archs = END_ITEM_ARCHETYPES[item.id] ?? [];
    for (const a of archs) joinedArchetypes.add(a);
    const members = records.filter((r) => archs.includes(r.archetype_uid));
    registerJoin.push({
      register_id: item.id,
      canonical_name: item.canonical_name,
      system_or_kit: item.system_or_kit,
      archetypes: archs,
      vehicle_uids: members.map((r) => r.uid),
      vehicle_count: members.length,
      state_counts: countBy(members.map((r) => r.readiness)),
    });
    if (!archs.length) {
      registerJoin[registerJoin.length - 1].join_absence = "no archetype mapping stands for this end item";
    }
  }
  const unjoinedArchetypes = convoyCounts
    .filter((c) => !joinedArchetypes.has(c.archetype_uid))
    .map((c) => ({
      archetype_uid: c.archetype_uid,
      label: archLabel.get(c.archetype_uid),
      vehicle_count: c.total,
      ground: "no register end item stands for this archetype",
      exception: EXCEPTION_BY_ARCHETYPE[c.archetype_uid] ?? null,
    }));

  return {
    schema: "eaf-vehicle-state-v1",
    pack_id: "motor-t",
    mos_id: "MOTOR-T",
    as_of: asOf,
    register_ver: registerVer,
    vehicles: records,
    service_records: serviceRecords,
    pool,
    register_join: registerJoin,
    unjoined_archetypes: unjoinedArchetypes,
    absences,
  };
}
