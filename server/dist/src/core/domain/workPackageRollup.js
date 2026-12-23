"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyRoundMode = applyRoundMode;
exports.computeScaledQty = computeScaledQty;
exports.selectFromPool = selectFromPool;
exports.flattenRequirements = flattenRequirements;
exports.evaluateWorkPackageRun = evaluateWorkPackageRun;
exports.detectRunContentions = detectRunContentions;
exports.spawnWpRunToMmpTasks = spawnWpRunToMmpTasks;
exports.buildWpPullSheetXlsxOptions = buildWpPullSheetXlsxOptions;
const workPackageSchema_1 = require("./workPackageSchema");
function applyRoundMode(raw, mode) {
    if (mode === "floor")
        return Math.floor(raw);
    if (mode === "exact")
        return Math.round(raw * 100) / 100;
    return Math.ceil(raw);
}
/** Pure zero-AI parametric scaling calculation per WORK-PACKAGES-SPEC §2.4. */
function computeScaledQty(baseQty, rule, scaleParams) {
    if (!rule)
        return baseQty;
    let factor = 1;
    if (rule.scale_basis === "per_site")
        factor = scaleParams.sites ?? 1;
    else if (rule.scale_basis === "per_lane")
        factor = scaleParams.lanes ?? 1;
    else if (rule.scale_basis === "per_team")
        factor = scaleParams.teams ?? 1;
    else if (rule.scale_basis === "per_day")
        factor = scaleParams.days ?? 1;
    else if (rule.scale_basis === "custom_param" && rule.custom_param_key) {
        factor = scaleParams[rule.custom_param_key] ?? 1;
    }
    const raw = rule.scale_basis === "fixed" ? baseQty : baseQty * factor * rule.multiplier;
    const rounded = applyRoundMode(raw, rule.round_mode);
    const buffered = Math.ceil(rounded * (1 + (rule.attrition_pct ?? 0) / 100)) + (rule.spare_qty ?? 0);
    return Math.max(rule.min_qty, buffered);
}
/** Deterministic pool picker for kind === 'pool_archetype' (GAP-3). */
function selectFromPool(archetypeUid, qtyNeeded, policy, catalog) {
    const eligible = catalog.filter((c) => c.archetype_uid === archetypeUid && (c.status === "FMC" || c.status === "OK") && c.on_hand > 0);
    const sorted = [...eligible].sort((a, b) => {
        if (policy === "alphabetical")
            return a.uid.localeCompare(b.uid);
        // lowest_usage_furthest_pm: lowest meter_current first, furthest meter_due / cal_due_date, then uid
        const usageA = a.meter_current ?? 0;
        const usageB = b.meter_current ?? 0;
        if (usageA !== usageB)
            return usageA - usageB;
        const pmA = (a.meter_due ?? Number.MAX_SAFE_INTEGER) - usageA;
        const pmB = (b.meter_due ?? Number.MAX_SAFE_INTEGER) - usageB;
        if (pmA !== pmB)
            return pmB - pmA;
        return a.uid.localeCompare(b.uid);
    });
    return { eligible: sorted, assigned: sorted.slice(0, Math.max(0, Math.ceil(qtyNeeded))) };
}
/** Recursively flatten composed sub_packages into leaf requirement rows (cycle-safe). */
function flattenRequirements(wp, allWps, allReqs, visited = new Set(), depth = 0) {
    if (visited.has(wp.wp_uid) || depth > 6)
        return [];
    visited.add(wp.wp_uid);
    const direct = (0, workPackageSchema_1.resolveDirectRequirements)(wp, allWps, allReqs);
    const out = [];
    for (const r of direct) {
        if (r.kind === "sub_package") {
            const child = allWps.find((w) => w.wp_uid === r.ref_uid);
            if (child) {
                out.push(...flattenRequirements(child, allWps, allReqs, new Set(visited), depth + 1));
            }
            else {
                out.push({ req: r, sourceWpUid: wp.wp_uid });
            }
        }
        else {
            out.push({ req: r, sourceWpUid: wp.wp_uid });
        }
    }
    return out;
}
/** Evaluate a single WorkPackage target occurrence into a deterministic WorkPackageRun. */
function evaluateWorkPackageRun(wp, targetDate, allWps, allReqs, catalog, opts) {
    const calWarnDays = opts.calWarnDays ?? 30;
    const scaleParams = {
        ...(wp.default_scale_params ?? { sites: 1, lanes: 1, teams: 1, days: 1 }),
        sites: opts.scaleSites ?? wp.default_scale_params?.sites ?? 1,
    };
    const catMap = new Map(catalog.map((c) => [c.uid, c]));
    const flat = flattenRequirements(wp, allWps, allReqs);
    const leadStart = (0, workPackageSchema_1.addDaysWpIso)(targetDate, -wp.lead_time_days);
    const calWarnCutoff = (0, workPackageSchema_1.addDaysWpIso)(targetDate, calWarnDays);
    const items = [];
    for (const { req, sourceWpUid } of flat) {
        const qtyReq = computeScaledQty(req.qty_req, req.scale_rule, scaleParams);
        if (req.kind === "pool_archetype") {
            const policy = req.selection_policy ?? "lowest_usage_furthest_pm";
            const { eligible, assigned } = selectFromPool(req.ref_uid, qtyReq, policy, catalog);
            const onHand = eligible.length;
            const shortQty = Math.max(0, qtyReq - onHand);
            const anyMeterOverdue = assigned.some((a) => a.meter_type && a.meter_type !== "none" && a.meter_due !== undefined && (a.meter_current ?? 0) >= a.meter_due);
            const passed = shortQty === 0 && !anyMeterOverdue;
            items.push({
                req_uid: req.req_uid,
                source_wp_uid: sourceWpUid,
                ref_uid: req.ref_uid,
                kind: req.kind,
                criticality: req.criticality,
                qty_req: qtyReq,
                on_hand: onHand,
                short_qty: shortQty,
                actual_status: shortQty > 0 ? "SHORT" : anyMeterOverdue ? "PM_DUE" : "FMC",
                location: assigned[0]?.location ?? "Pool",
                assigned_uids: assigned.map((a) => a.uid),
                cal_expiring_in_window: false,
                meter_type: assigned[0]?.meter_type,
                meter_current: assigned[0]?.meter_current,
                meter_due: assigned[0]?.meter_due,
                meter_overdue: anyMeterOverdue,
                ero_sr: req.ero_sr,
                nmcs_eta: req.nmcs_eta,
                sl3_waiver: req.sl3_waiver,
                passed,
                reason_code: shortQty > 0 ? "PART_SHORT" : anyMeterOverdue ? "METER_OVERDUE" : undefined,
            });
            continue;
        }
        const cat = catMap.get(req.ref_uid);
        if (!cat) {
            items.push({
                req_uid: req.req_uid,
                source_wp_uid: sourceWpUid,
                ref_uid: req.ref_uid,
                kind: req.kind,
                criticality: req.criticality,
                qty_req: qtyReq,
                on_hand: 0,
                short_qty: qtyReq,
                actual_status: "ORPHAN",
                location: "UNLINKED",
                assigned_uids: [],
                cal_expiring_in_window: false,
                meter_overdue: false,
                passed: false,
                reason_code: "ORPHAN_LINK",
            });
            continue;
        }
        const shortQty = Math.max(0, qtyReq - cat.on_hand);
        const down = cat.status === "NMCM" || cat.status === "NMCS" || cat.status === "Out";
        const calExpired = Boolean(cat.cal_due_date && (0, workPackageSchema_1.isValidWpIsoDate)(cat.cal_due_date) && cat.cal_due_date <= targetDate);
        const calExpiring = Boolean(cat.cal_due_date && (0, workPackageSchema_1.isValidWpIsoDate)(cat.cal_due_date) && cat.cal_due_date <= calWarnCutoff);
        const meterType = req.meter_type ?? cat.meter_type;
        const meterCur = req.meter_current ?? cat.meter_current;
        const meterDue = req.meter_due ?? cat.meter_due;
        const meterOverdue = Boolean(meterType && meterType !== "none" && meterDue !== undefined && (meterCur ?? 0) >= meterDue);
        let reasonCode;
        if (down)
            reasonCode = "DOWN_ASSET";
        else if (req.min_status === "CALIBRATED" && calExpired)
            reasonCode = "CAL_EXPIRED";
        else if (meterOverdue)
            reasonCode = "METER_OVERDUE";
        else if (shortQty > 0)
            reasonCode = "PART_SHORT";
        else if (calExpiring)
            reasonCode = "CAL_EXPIRING";
        const passed = !down && !(req.min_status === "CALIBRATED" && calExpired) && !meterOverdue && shortQty === 0;
        items.push({
            req_uid: req.req_uid,
            source_wp_uid: sourceWpUid,
            ref_uid: req.ref_uid,
            kind: req.kind,
            criticality: req.criticality,
            qty_req: qtyReq,
            on_hand: cat.on_hand,
            short_qty: shortQty,
            actual_status: reasonCode === "CAL_EXPIRED" ? "EXPIRED" : shortQty > 0 ? "SHORT" : cat.status,
            location: cat.location,
            assigned_uids: cat.kind === "equipment" ? [cat.uid] : [],
            cal_due_date: cat.cal_due_date,
            cal_expiring_in_window: calExpiring,
            meter_type: meterType,
            meter_current: meterCur,
            meter_due: meterDue,
            meter_overdue: meterOverdue,
            ero_sr: req.ero_sr ?? cat.ero_sr,
            nmcs_eta: req.nmcs_eta ?? cat.nmcs_eta,
            sl3_waiver: req.sl3_waiver ?? cat.sl3_waiver,
            passed,
            reason_code: reasonCode,
        });
    }
    const readinessLines = items.filter((i) => i.criticality !== "nice_to_have");
    const readyCount = readinessLines.filter((i) => i.passed).length;
    const totalCount = readinessLines.length;
    let verdict = "GO";
    const hasNoGo = items.some((i) => i.criticality === "go_no_go" && !i.passed);
    const hasRisk = items.some((i) => !i.passed || i.cal_expiring_in_window);
    if (hasNoGo)
        verdict = "NO_GO";
    else if (hasRisk)
        verdict = "AT_RISK";
    return {
        run_uid: `WPRUN-${wp.wp_uid}-${targetDate}`,
        wp_uid: wp.wp_uid,
        target_date: targetDate,
        lead_start_date: leadStart,
        state: opts.state ?? "PLANNED",
        verdict,
        ready_count: readyCount,
        total_count: totalCount,
        items_snapshot: items,
        contention_flags: [],
        spawned_task_uids: [],
        base_hash_ref: opts.baseHashRef ?? "sha256:gc4-local",
    };
}
function windowsOverlap(aStart, aEnd, bStart, bEnd) {
    return aStart <= bEnd && bStart <= aEnd;
}
/** Detect serialized_overlap and stock_oversubscribed contention across overlapping runs. */
function detectRunContentions(runs, catalog) {
    const catMap = new Map(catalog.map((c) => [c.uid, c]));
    const active = runs.filter((r) => r.state === "PLANNED" || r.state === "SPAWNED");
    const flagsByRun = new Map();
    for (const r of runs)
        flagsByRun.set(r.run_uid, []);
    for (let i = 0; i < active.length; i++) {
        for (let j = i + 1; j < active.length; j++) {
            const a = active[i];
            const b = active[j];
            if (!windowsOverlap(a.lead_start_date, a.target_date, b.lead_start_date, b.target_date))
                continue;
            // 1. Serialized asset overlap
            const aAssigned = new Set(a.items_snapshot.flatMap((x) => x.assigned_uids));
            const bAssigned = new Set(b.items_snapshot.flatMap((x) => x.assigned_uids));
            for (const uid of aAssigned) {
                if (!bAssigned.has(uid))
                    continue;
                const flag = {
                    ref_uid: uid,
                    kind: "serialized_overlap",
                    conflicting_run_uids: [a.run_uid, b.run_uid],
                    combined_req: 2,
                    available_qty: catMap.get(uid)?.on_hand ?? 1,
                    excess_qty: 1,
                };
                flagsByRun.get(a.run_uid)?.push(flag);
                flagsByRun.get(b.run_uid)?.push(flag);
            }
            // 2. Shared consumable / stock oversubscription
            const aStock = new Map();
            for (const x of a.items_snapshot) {
                if (x.kind === "consumable" || x.kind === "part" || x.kind === "tool_family") {
                    aStock.set(x.ref_uid, (aStock.get(x.ref_uid) ?? 0) + x.qty_req);
                }
            }
            for (const x of b.items_snapshot) {
                if (!aStock.has(x.ref_uid))
                    continue;
                const combined = (aStock.get(x.ref_uid) ?? 0) + x.qty_req;
                const avail = catMap.get(x.ref_uid)?.on_hand ?? 0;
                if (combined > avail) {
                    const flag = {
                        ref_uid: x.ref_uid,
                        kind: "stock_oversubscribed",
                        conflicting_run_uids: [a.run_uid, b.run_uid],
                        combined_req: combined,
                        available_qty: avail,
                        excess_qty: combined - avail,
                    };
                    flagsByRun.get(a.run_uid)?.push(flag);
                    flagsByRun.get(b.run_uid)?.push(flag);
                }
            }
        }
    }
    return runs.map((r) => {
        const flags = flagsByRun.get(r.run_uid) ?? [];
        if (flags.length === 0)
            return { ...r, contention_flags: [] };
        const hasSerialized = flags.some((f) => f.kind === "serialized_overlap");
        const nextVerdict = hasSerialized ? "NO_GO" : r.verdict === "GO" ? "AT_RISK" : r.verdict;
        return { ...r, contention_flags: flags, verdict: nextVerdict };
    });
}
/** 1-click idempotent Spawn to MMP Kanban cards (dedupe key <run_uid>:<req_uid>). */
function spawnWpRunToMmpTasks(wp, run, refDate, existingTasks) {
    const daysOut = (0, workPackageSchema_1.diffDaysWpIso)(run.target_date, refDate);
    const existingIds = new Set(existingTasks.map((t) => t.task_uid));
    const out = [];
    for (const item of run.items_snapshot) {
        if (item.passed && !item.cal_expiring_in_window)
            continue;
        const dedupeId = `${run.run_uid}:${item.req_uid}`;
        if (existingIds.has(dedupeId))
            continue;
        const isShort = item.reason_code === "PART_SHORT";
        const isCal = item.reason_code === "CAL_EXPIRED" || item.reason_code === "CAL_EXPIRING";
        out.push({
            task_uid: dedupeId,
            title: `[WP] ${item.ref_uid}: ${item.reason_code ?? "CHECK"} (${wp.wp_uid})`.slice(0, 96),
            category: isCal ? "CAL" : isShort ? "TURN_IN" : "PMCS",
            cadence: "ONCE",
            due_date: isCal && item.cal_due_date ? item.cal_due_date : run.lead_start_date,
            owner_role: wp.owner_role,
            status: isShort ? "HOLD_PARTS" : daysOut <= wp.lead_time_days ? "THIS_DRILL" : "BACKLOG",
            linked_asset_or_loc_uid: item.location.split(" › ")[0] || "Unassigned",
            linked_item_uid: item.ref_uid,
            priority: item.criticality === "go_no_go" ? "P1_CRIT" : "P2_HIGH",
            notes: `Spawned from ${wp.name} (${run.target_date}). REQ ${item.qty_req} / OH ${item.on_hand}.`,
            meter_type: item.meter_type,
            meter_current: item.meter_current,
            meter_due: item.meter_due,
            ero_sr: item.ero_sr,
            nmcs_eta: item.nmcs_eta,
            sl3_waiver: item.sl3_waiver,
        });
    }
    return out;
}
/** Build Seed C / Seed B .xlsx Pull Sheet options for a WorkPackageRun. */
function buildWpPullSheetXlsxOptions(wp, run, refDate) {
    const inventoryRows = run.items_snapshot.map((it) => ({
        assetId: it.req_uid,
        parentSys: it.source_wp_uid,
        nsnPn: it.ref_uid,
        nomenclature: `${it.kind} (${it.reason_code ?? "OK"})${it.assigned_uids.length ? ` [${it.assigned_uids.join(",")}]` : ""}`,
        category: it.kind === "equipment" || it.kind === "pool_archetype" ? "Gauges" : "Tools",
        zone: it.location.split(" › ")[0] || "Unassigned",
        authQty: it.qty_req,
        onHandQty: it.on_hand,
        status: it.passed ? "FMC" : it.reason_code === "DOWN_ASSET" ? "NMCM" : "MISSING",
        calDue: it.cal_due_date ?? "",
    }));
    return {
        sheetName: `Pull Sheet ${wp.wp_uid}`,
        headers: ["ASSET_ID", "PARENT_SYS", "NSN_PN", "NOMENCLATURE", "CATEGORY", "ZONE", "AUTH_QTY", "ON_HAND_QTY", "STATUS", "CAL_DUE"],
        rows: [],
        inventoryRows,
        meta: {
            unit_label: `${wp.name} (${run.verdict} ${run.ready_count}/${run.total_count})`,
            ref_date: refDate,
            records_base_hash: run.base_hash_ref,
        },
        legendRows: [
            ["Work Package", `${wp.wp_uid} - ${wp.name}`],
            ["Target / Prep Gate", `${run.target_date} / ${run.lead_start_date}`],
            ["Verdict / Contention", `${run.verdict} (${run.ready_count}/${run.total_count}), ${run.contention_flags.length} contention flags`],
            ["Engine", "Zero-dep OOXML (fflate). Guard formulas 5..2000. Zero VBA."],
        ],
    };
}
