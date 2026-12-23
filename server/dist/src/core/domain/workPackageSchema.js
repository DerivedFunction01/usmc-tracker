"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.INITIAL_WP_REQUIREMENTS = exports.INITIAL_WORK_PACKAGES = exports.INITIAL_WP_CATALOG = exports.INITIAL_ARCHETYPES = exports.WP_REQ_IMPORT_HEADERS = exports.diffDaysWpIso = exports.addDaysWpIso = exports.isValidWpIsoDate = exports.WP_MAX_DAG_DEPTH = exports.WP_SCHEMA_VERSION = void 0;
exports.resolveDirectRequirements = resolveDirectRequirements;
exports.validateWorkPackageDag = validateWorkPackageDag;
exports.parseWpRequirementsDelimited = parseWpRequirementsDelimited;
exports.buildWorkPackageIcs = buildWorkPackageIcs;
const csv_1 = require("../utils/csv");
const dates_1 = require("../utils/dates");
/** Canonical Work Packages Schema, DAG Cycle Check, Variant Resolver, CSV/TSV & .ics Builders (G-C4 v2.4).
 * Pure offline, zero-AI, zero-PII, MOS- & unit-agnostic. Supports fleet pack gaps (GAP-2/3/4/5). */
exports.WP_SCHEMA_VERSION = "wp-v1.0";
exports.WP_MAX_DAG_DEPTH = 6;
var dates_2 = require("../utils/dates");
Object.defineProperty(exports, "isValidWpIsoDate", { enumerable: true, get: function () { return dates_2.isValidIsoDate; } });
Object.defineProperty(exports, "addDaysWpIso", { enumerable: true, get: function () { return dates_2.addDaysIso; } });
Object.defineProperty(exports, "diffDaysWpIso", { enumerable: true, get: function () { return dates_2.diffDaysIso; } });
/** Resolve direct requirements for a WorkPackage, applying delta-only parent_wp_uid overrides. */
function resolveDirectRequirements(wp, allWps, allReqs, seen = new Set()) {
    if (seen.has(wp.wp_uid))
        return [];
    seen.add(wp.wp_uid);
    const own = allReqs.filter((r) => r.wp_uid === wp.wp_uid).map((r) => ({ ...r }));
    if (!wp.parent_wp_uid)
        return own;
    const parent = allWps.find((w) => w.wp_uid === wp.parent_wp_uid);
    if (!parent)
        return own;
    const base = resolveDirectRequirements(parent, allWps, allReqs, seen).map((r) => ({ ...r, wp_uid: wp.wp_uid }));
    const map = new Map();
    for (const r of base)
        map.set(r.req_uid, r);
    for (const ov of wp.variant_overrides ?? []) {
        if (ov.op === "remove" && ov.target_req_uid) {
            map.delete(ov.target_req_uid);
        }
        else if (ov.op === "replace" && ov.target_req_uid && ov.patch) {
            const prev = map.get(ov.target_req_uid);
            if (prev)
                map.set(ov.target_req_uid, { ...prev, ...ov.patch, wp_uid: wp.wp_uid });
        }
        else if (ov.op === "scale_override" && ov.target_req_uid && ov.patch?.scale_rule) {
            const prev = map.get(ov.target_req_uid);
            if (prev)
                map.set(ov.target_req_uid, { ...prev, scale_rule: ov.patch.scale_rule });
        }
        else if (ov.op === "add" && ov.patch?.req_uid && ov.patch?.ref_uid && ov.patch?.kind) {
            map.set(ov.patch.req_uid, {
                req_uid: ov.patch.req_uid,
                wp_uid: wp.wp_uid,
                kind: ov.patch.kind,
                ref_uid: ov.patch.ref_uid,
                qty_req: ov.patch.qty_req ?? 1,
                scale_rule: ov.patch.scale_rule,
                selection_policy: ov.patch.selection_policy,
                min_status: ov.patch.min_status ?? "FMC",
                criticality: ov.patch.criticality ?? "go_no_go",
                notes: ov.patch.notes,
            });
        }
    }
    for (const r of own)
        map.set(r.req_uid, r);
    return Array.from(map.values());
}
/** Deterministic DFS cycle detection (CYCLE_DETECTED) with strict max depth <= 6. */
function validateWorkPackageDag(allWps, allReqs, maxDepthCap = exports.WP_MAX_DAG_DEPTH) {
    const wpMap = new Map(allWps.map((w) => [w.wp_uid, w]));
    let maxDepth = 0;
    const visit = (uid, stack, depth) => {
        if (depth > maxDepth)
            maxDepth = depth;
        if (depth > maxDepthCap) {
            return {
                ok: false,
                errorCode: "MAX_DEPTH_EXCEEDED",
                errorMessage: `Composition depth ${depth} exceeds cap ${maxDepthCap} at ${uid}.`,
                maxDepth,
            };
        }
        const wp = wpMap.get(uid);
        if (!wp) {
            return { ok: false, errorCode: "ORPHAN_WP_REF", errorMessage: `Unknown sub-package ${uid}.`, maxDepth };
        }
        if (wp.parent_wp_uid && stack.includes(wp.parent_wp_uid)) {
            return {
                ok: false,
                errorCode: "CYCLE_DETECTED",
                errorMessage: `Variant cycle: ${[...stack, wp.parent_wp_uid].join(" -> ")}`,
                maxDepth,
                cyclePath: [...stack, wp.parent_wp_uid],
            };
        }
        const reqs = resolveDirectRequirements(wp, allWps, allReqs);
        for (const r of reqs) {
            if (r.kind !== "sub_package")
                continue;
            if (stack.includes(r.ref_uid)) {
                return {
                    ok: false,
                    errorCode: "CYCLE_DETECTED",
                    errorMessage: `CYCLE_DETECTED: ${[...stack, r.ref_uid].join(" -> ")}`,
                    maxDepth,
                    cyclePath: [...stack, r.ref_uid],
                };
            }
            const sub = visit(r.ref_uid, [...stack, r.ref_uid], depth + 1);
            if (sub)
                return sub;
        }
        return null;
    };
    for (const wp of allWps) {
        const err = visit(wp.wp_uid, [wp.wp_uid], 0);
        if (err)
            return err;
    }
    return { ok: true, maxDepth };
}
exports.WP_REQ_IMPORT_HEADERS = [
    "req_uid", "wp_uid", "kind", "ref_uid", "qty_req", "min_status", "criticality",
];
const ALLOWED_KINDS = new Set(["sub_package", "equipment", "pool_archetype", "part", "tool_family", "consumable", "task_template"]);
const ALLOWED_MIN_STATUS = new Set(["FMC", "CALIBRATED", "IN_STOCK"]);
const ALLOWED_CRIT = new Set(["go_no_go", "degraded", "nice_to_have"]);
/** Strict fail-fast TSV/CSV parser for Work Package requirements (SCHEMA_MISMATCH). */
function parseWpRequirementsDelimited(rawText, defaultWpUid) {
    const cleaned = rawText.replace(/^\uFEFF/, "").trim();
    if (!cleaned)
        return { ok: false, errorCode: "SCHEMA_MISMATCH", errorMessage: "Empty intake input.", requirements: [] };
    const lines = cleaned.split(/\r?\n/).filter((l) => l.trim().length > 0);
    const delim = lines[0].includes("\t") ? "\t" : ",";
    const headers = (0, csv_1.splitDelimitedLine)(lines[0], delim).map((h) => h.toLowerCase());
    const idxOf = (col) => headers.indexOf(col);
    for (const req of exports.WP_REQ_IMPORT_HEADERS) {
        if (idxOf(req) < 0) {
            return {
                ok: false,
                errorCode: "SCHEMA_MISMATCH",
                errorMessage: `Missing column "${req}" (expected: ${exports.WP_REQ_IMPORT_HEADERS.join(", ")}).`,
                requirements: [],
            };
        }
    }
    const seen = new Set();
    const out = [];
    for (let i = 1; i < lines.length; i++) {
        const cells = (0, csv_1.splitDelimitedLine)(lines[i], delim);
        const get = (k) => cells[idxOf(k)] ?? "";
        const reqUid = get("req_uid");
        if (!reqUid || seen.has(reqUid)) {
            return { ok: false, errorCode: "SCHEMA_MISMATCH", errorMessage: `Row ${i + 1}: invalid/dup req_uid "${reqUid}".`, requirements: [] };
        }
        seen.add(reqUid);
        const kind = get("kind");
        if (!ALLOWED_KINDS.has(kind)) {
            return { ok: false, errorCode: "SCHEMA_MISMATCH", errorMessage: `Row ${i + 1}: invalid kind "${kind}".`, requirements: [] };
        }
        const minStatus = get("min_status").toUpperCase();
        if (!ALLOWED_MIN_STATUS.has(minStatus)) {
            return { ok: false, errorCode: "SCHEMA_MISMATCH", errorMessage: `Row ${i + 1}: invalid min_status "${minStatus}".`, requirements: [] };
        }
        const crit = get("criticality");
        if (!ALLOWED_CRIT.has(crit)) {
            return { ok: false, errorCode: "SCHEMA_MISMATCH", errorMessage: `Row ${i + 1}: invalid criticality "${crit}".`, requirements: [] };
        }
        const qty = Number(get("qty_req"));
        if (!Number.isFinite(qty) || qty < 1) {
            return { ok: false, errorCode: "SCHEMA_MISMATCH", errorMessage: `Row ${i + 1}: qty_req must be >= 1.`, requirements: [] };
        }
        out.push({
            req_uid: reqUid,
            wp_uid: get("wp_uid") || defaultWpUid,
            kind,
            ref_uid: get("ref_uid"),
            qty_req: qty,
            min_status: minStatus,
            criticality: crit,
            notes: idxOf("notes") >= 0 ? get("notes").slice(0, 160) : undefined,
        });
    }
    return { ok: true, requirements: out };
}
/** Deterministic RFC 5545 .ics export for a Work Package run (Prep Gate + Execution Date, zero PII/GPS). */
function buildWorkPackageIcs(wp, run, stampIso = "2026-12-20T15:00:00Z") {
    const dtStamp = (0, dates_1.formatIcsDtStamp)(stampIso);
    const lines = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Ops Tracker//Work Packages Offline v2.4//EN",
        "CALSCALE:GREGORIAN",
        "METHOD:PUBLISH",
    ];
    const emitEvent = (suffix, dateIso, summary, desc, alarm) => {
        if (!(0, dates_1.isValidIsoDate)(dateIso))
            return;
        const start = dateIso.replace(/-/g, "");
        const end = (0, dates_1.addDaysIso)(dateIso, 1).replace(/-/g, "");
        lines.push("BEGIN:VEVENT");
        lines.push(`UID:${run.run_uid}-${suffix}@tracker.local`);
        lines.push(`DTSTAMP:${dtStamp}`);
        lines.push(`DTSTART;VALUE=DATE:${start}`);
        lines.push(`DTEND;VALUE=DATE:${end}`);
        lines.push(`SUMMARY:${(0, dates_1.icsEscape)(summary)}`);
        lines.push("LOCATION:INTERNAL");
        lines.push(`DESCRIPTION:${(0, dates_1.icsEscape)(desc)}`);
        if (alarm) {
            lines.push("BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${(0, dates_1.icsEscape)(summary)}`, "TRIGGER:-P1D", "END:VALARM");
        }
        lines.push("END:VEVENT");
    };
    emitEvent("prep", run.lead_start_date, `[WP] ${wp.name} - Prep Gate`, `Owner: ${wp.owner_role}, WP: ${wp.wp_uid}, Verdict: ${run.verdict}`, false);
    emitEvent("exec", run.target_date, `[WP] ${wp.name} - ${run.verdict}`, `Ready: ${run.ready_count}/${run.total_count}, Contention: ${run.contention_flags.length}, Hash: ${run.base_hash_ref}`, run.verdict === "NO_GO");
    lines.push("END:VCALENDAR");
    return lines.join("\r\n") + "\r\n";
}
// Pack-specific work package seeds live in packs/<pack_id>/work_packages.json.
exports.INITIAL_ARCHETYPES = [];
exports.INITIAL_WP_CATALOG = [];
exports.INITIAL_WORK_PACKAGES = [];
exports.INITIAL_WP_REQUIREMENTS = [];
