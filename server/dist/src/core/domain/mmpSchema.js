"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.INITIAL_MMP_TASKS = exports.isValidIsoDate = exports.ALLOWED_PRIORITIES = exports.ALLOWED_STATUSES = exports.ALLOWED_CADENCES = exports.ALLOWED_CATEGORIES = exports.MMP_KANBAN_COLUMNS = exports.MMP_COLUMNS = exports.MMP_SCHEMA_VERSION = void 0;
exports.isTaskOverdue = isTaskOverdue;
exports.mmpDotTone = mmpDotTone;
exports.parseMmpDelimited = parseMmpDelimited;
exports.serializeMmpDelimited = serializeMmpDelimited;
exports.buildMmpIcs = buildMmpIcs;
exports.triggerBlobDownload = triggerBlobDownload;
exports.buildNodeExceptionMap = buildNodeExceptionMap;
const csv_1 = require("../utils/csv");
const dates_1 = require("../utils/dates");
Object.defineProperty(exports, "isValidIsoDate", { enumerable: true, get: function () { return dates_1.isValidIsoDate; } });
const download_1 = require("../utils/download");
/** Canonical MMP Tasks Schema, Parser, Recurrence, RFC 5545 .ics Builder & Roll-Up (G-C4 v2.3).
 * Strict 11-column ops-mmp-tasks-v1 contract; fail-fast SCHEMA_MISMATCH; zero PII/GPS/addresses. */
exports.MMP_SCHEMA_VERSION = "ops-mmp-tasks-v1";
exports.MMP_COLUMNS = [
    "task_uid",
    "title",
    "category",
    "cadence",
    "due_date",
    "owner_role",
    "status",
    "linked_asset_or_loc_uid",
    "linked_item_uid",
    "priority",
    "notes",
];
exports.MMP_KANBAN_COLUMNS = [
    { key: "BACKLOG", num: 1, label: "Backlog / Upcoming", shortLabel: "Backlog" },
    { key: "THIS_DRILL", num: 2, label: "This Drill", shortLabel: "Drill" },
    { key: "IN_PROGRESS", num: 3, label: "In Progress", shortLabel: "Active" },
    { key: "HOLD_PARTS", num: 4, label: "Awaiting Parts / Hold", shortLabel: "Hold" },
    { key: "DONE_VERIFIED", num: 5, label: "Done / Verified", shortLabel: "Done" },
];
exports.ALLOWED_CATEGORIES = ["PMCS", "CAL", "FSMAO", "INVENTORY", "TURN_IN", "SAFETY", "FACILITY"];
exports.ALLOWED_CADENCES = ["ONCE", "DAILY", "WEEKLY", "DRILL", "MONTHLY", "QUARTERLY", "SEMIANNUAL", "ANNUAL"];
exports.ALLOWED_STATUSES = ["BACKLOG", "THIS_DRILL", "IN_PROGRESS", "HOLD_PARTS", "DONE_VERIFIED"];
exports.ALLOWED_PRIORITIES = ["P1_CRIT", "P2_HIGH", "P3_NORM", "P4_LOW"];
function isTaskOverdue(task, refDate) {
    return task.status !== "DONE_VERIFIED" && (0, dates_1.isValidIsoDate)(task.due_date) && task.due_date < refDate;
}
function mmpDotTone(task, refDate) {
    if (task.status === "DONE_VERIFIED")
        return "ok";
    if (isTaskOverdue(task, refDate) || task.priority === "P1_CRIT")
        return "crit";
    if (task.status === "HOLD_PARTS" || task.priority === "P2_HIGH")
        return "warn";
    return "muted";
}
/** Strict fail-fast parser for canonical 11-column .csv / .tsv (ops-mmp-tasks-v1). */
function parseMmpDelimited(rawText) {
    const cleaned = rawText.replace(/^\uFEFF/, "").trim();
    if (!cleaned) {
        return { ok: false, errorCode: "SCHEMA_MISMATCH", errorMessage: "Empty input.", tasks: [] };
    }
    const lines = cleaned.split(/\r?\n/).filter((l) => l.trim().length > 0);
    const delim = lines[0].includes("\t") ? "\t" : ",";
    const headerCells = (0, csv_1.splitDelimitedLine)(lines[0], delim).map((h) => h.toLowerCase());
    const seenHeaders = new Set();
    for (const h of headerCells) {
        if (seenHeaders.has(h)) {
            return { ok: false, errorCode: "SCHEMA_MISMATCH", errorMessage: `Duplicate header "${h}".`, tasks: [] };
        }
        seenHeaders.add(h);
    }
    const colIdx = new Map();
    for (const req of exports.MMP_COLUMNS) {
        const idx = headerCells.indexOf(req);
        if (idx < 0) {
            return {
                ok: false,
                errorCode: "SCHEMA_MISMATCH",
                errorMessage: `Missing canonical column "${req}" (expected 11 headers: ${exports.MMP_COLUMNS.join(", ")}).`,
                tasks: [],
            };
        }
        colIdx.set(req, idx);
    }
    const seenUids = new Set();
    const tasks = [];
    for (let i = 1; i < lines.length; i++) {
        const cells = (0, csv_1.splitDelimitedLine)(lines[i], delim);
        const get = (k) => (cells[colIdx.get(k) ?? -1] ?? "").trim();
        const uid = get("task_uid");
        if (!uid) {
            return { ok: false, errorCode: "SCHEMA_MISMATCH", errorMessage: `Row ${i + 1}: empty task_uid.`, tasks: [] };
        }
        if (seenUids.has(uid)) {
            return { ok: false, errorCode: "SCHEMA_MISMATCH", errorMessage: `Row ${i + 1}: duplicate task_uid "${uid}".`, tasks: [] };
        }
        seenUids.add(uid);
        const title = get("title");
        if (!title) {
            return { ok: false, errorCode: "SCHEMA_MISMATCH", errorMessage: `Row ${i + 1}: empty title.`, tasks: [] };
        }
        const category = get("category").toUpperCase();
        if (!exports.ALLOWED_CATEGORIES.includes(category)) {
            return { ok: false, errorCode: "SCHEMA_MISMATCH", errorMessage: `Row ${i + 1}: invalid category "${category}".`, tasks: [] };
        }
        const cadence = get("cadence").toUpperCase();
        if (!exports.ALLOWED_CADENCES.includes(cadence)) {
            return { ok: false, errorCode: "SCHEMA_MISMATCH", errorMessage: `Row ${i + 1}: invalid cadence "${cadence}".`, tasks: [] };
        }
        const dueDate = get("due_date");
        if (!(0, dates_1.isValidIsoDate)(dueDate)) {
            return { ok: false, errorCode: "INVALID_DATE", errorMessage: `Row ${i + 1}: invalid due_date "${dueDate}" (use YYYY-MM-DD).`, tasks: [] };
        }
        const ownerRole = get("owner_role");
        if (!ownerRole) {
            return { ok: false, errorCode: "SCHEMA_MISMATCH", errorMessage: `Row ${i + 1}: empty owner_role.`, tasks: [] };
        }
        const status = get("status").toUpperCase();
        if (!exports.ALLOWED_STATUSES.includes(status)) {
            return { ok: false, errorCode: "SCHEMA_MISMATCH", errorMessage: `Row ${i + 1}: invalid status "${status}".`, tasks: [] };
        }
        const priority = get("priority").toUpperCase();
        if (!exports.ALLOWED_PRIORITIES.includes(priority)) {
            return { ok: false, errorCode: "SCHEMA_MISMATCH", errorMessage: `Row ${i + 1}: invalid priority "${priority}".`, tasks: [] };
        }
        tasks.push({
            task_uid: uid,
            title: title.slice(0, 96),
            category,
            cadence,
            due_date: dueDate,
            owner_role: ownerRole,
            status,
            linked_asset_or_loc_uid: get("linked_asset_or_loc_uid"),
            linked_item_uid: get("linked_item_uid"),
            priority,
            notes: get("notes").slice(0, 280),
        });
    }
    return { ok: true, tasks };
}
function serializeMmpDelimited(tasks, format) {
    const delim = format === "tsv" ? "\t" : ",";
    const header = exports.MMP_COLUMNS.join(delim);
    const lines = tasks.map((t) => exports.MMP_COLUMNS.map((col) => {
        const v = String(t[col] ?? "");
        if (format === "tsv") {
            const clean = v.replace(/[\t\r\n]+/g, " ");
            return /^[=+\-@\t\r]/.test(clean) ? `'${clean}` : clean;
        }
        return (0, csv_1.csvEscape)(v);
    }).join(delim));
    return (format === "csv" ? "\uFEFF" : "") + [header, ...lines].join("\n");
}
/** Deterministic RFC 5545 .ics calendar export (zero PII / street addresses / GPS). */
function buildMmpIcs(tasks, stampIso = "2026-12-20T15:00:00Z") {
    const dtStamp = (0, dates_1.formatIcsDtStamp)(stampIso);
    const lines = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Ops Tracker//MMP Offline Calendar v2.3//EN",
        "CALSCALE:GREGORIAN",
        "METHOD:PUBLISH",
    ];
    for (const t of tasks) {
        if (!(0, dates_1.isValidIsoDate)(t.due_date))
            continue;
        const start = t.due_date.replace(/-/g, "");
        const end = (0, dates_1.addDaysIso)(t.due_date, 1).replace(/-/g, "");
        const loc = t.linked_asset_or_loc_uid || "INTERNAL";
        const desc = [
            `Category: ${t.category}`,
            `Role: ${t.owner_role}`,
            `Status: ${t.status}`,
            t.linked_asset_or_loc_uid ? `Node: ${t.linked_asset_or_loc_uid}` : "",
            t.linked_item_uid ? `Item: ${t.linked_item_uid}` : "",
            t.notes ? `Note: ${t.notes}` : "",
        ]
            .filter(Boolean)
            .join("; ");
        lines.push("BEGIN:VEVENT");
        lines.push(`UID:${t.task_uid}@tracker.local`);
        lines.push(`DTSTAMP:${dtStamp}`);
        lines.push(`DTSTART;VALUE=DATE:${start}`);
        lines.push(`DTEND;VALUE=DATE:${end}`);
        lines.push(`SUMMARY:${(0, dates_1.icsEscape)(`[${t.category}] ${t.title}`)}`);
        lines.push(`LOCATION:${(0, dates_1.icsEscape)(loc)}`);
        lines.push(`DESCRIPTION:${(0, dates_1.icsEscape)(desc)}`);
        lines.push(`CATEGORIES:${(0, dates_1.icsEscape)(t.category)}`);
        if (t.priority === "P1_CRIT" || t.category === "CAL") {
            lines.push("BEGIN:VALARM");
            lines.push("ACTION:DISPLAY");
            lines.push(`DESCRIPTION:${(0, dates_1.icsEscape)(t.title)}`);
            lines.push("TRIGGER:-P1D");
            lines.push("END:VALARM");
        }
        lines.push("END:VEVENT");
    }
    lines.push("END:VCALENDAR");
    return lines.join("\r\n") + "\r\n";
}
function triggerBlobDownload(filename, content, mime) {
    (0, download_1.downloadBlob)(content, filename, mime);
}
/** Exception dot roll-up by spatial node / asset ID. */
function buildNodeExceptionMap(tasks, refDate) {
    const out = new Map();
    for (const t of tasks) {
        if (t.status === "DONE_VERIFIED")
            continue;
        const ovd = isTaskOverdue(t, refDate);
        const hold = t.status === "HOLD_PARTS";
        if (!ovd && !hold)
            continue;
        for (const key of [t.linked_asset_or_loc_uid, t.linked_item_uid]) {
            if (!key)
                continue;
            const cur = out.get(key) ?? { overdue: 0, hold: 0 };
            if (ovd)
                cur.overdue += 1;
            if (hold)
                cur.hold += 1;
            out.set(key, cur);
        }
    }
    return out;
}
exports.INITIAL_MMP_TASKS = [
    {
        task_uid: "MMP-CAL-014",
        title: "Quarterly torque wrench calibration check",
        category: "CAL",
        cadence: "QUARTERLY",
        due_date: "2026-12-18",
        owner_role: "TOOL_CUST",
        status: "THIS_DRILL",
        linked_asset_or_loc_uid: "Tool Room",
        linked_item_uid: "ITM-01200",
        priority: "P1_CRIT",
        notes: "Overdue - hold issue until TM sticker verified.",
    },
    {
        task_uid: "MMP-PMCS-002",
        title: "Primary asset #1 hydraulic line & pin visual PMCS",
        category: "PMCS",
        cadence: "DRILL",
        due_date: "2026-12-20",
        owner_role: "MECH_LEAD",
        status: "IN_PROGRESS",
        linked_asset_or_loc_uid: "Bay 1",
        linked_item_uid: "ITM-01484",
        priority: "P2_HIGH",
        notes: "Verify safety pin seating before load test.",
    },
    {
        task_uid: "MMP-INV-007",
        title: "CPTL Trio wall-to-wall socket recount",
        category: "INVENTORY",
        cadence: "MONTHLY",
        due_date: "2026-12-21",
        owner_role: "SUPPLY_CLK",
        status: "THIS_DRILL",
        linked_asset_or_loc_uid: "CPTL Trio",
        linked_item_uid: "ITM-00989",
        priority: "P2_HIGH",
        notes: "Reconcile 3/4 in drive 12pt count delta.",
    },
    {
        task_uid: "MMP-TURN-019",
        title: "Await replacement 3/4 in ratchet pawl kit",
        category: "TURN_IN",
        cadence: "ONCE",
        due_date: "2026-12-22",
        owner_role: "SUPPLY_CLK",
        status: "HOLD_PARTS",
        linked_asset_or_loc_uid: "Tool Room",
        linked_item_uid: "ITM-01058",
        priority: "P2_HIGH",
        notes: "Pending supply dock receipt voucher.",
    },
    {
        task_uid: "MMP-FSMAO-005",
        title: "P-485 closeout & signed hand-receipt sweep",
        category: "FSMAO",
        cadence: "QUARTERLY",
        due_date: "2026-12-28",
        owner_role: "PLTSGT",
        status: "BACKLOG",
        linked_asset_or_loc_uid: "Bay 1",
        linked_item_uid: "",
        priority: "P3_NORM",
        notes: "Prepare signed binder before Q1 checkpoint.",
    },
    {
        task_uid: "MMP-FAC-011",
        title: "YARD-06 matting panel banding inspection",
        category: "FACILITY",
        cadence: "MONTHLY",
        due_date: "2026-12-19",
        owner_role: "MECH_LEAD",
        status: "DONE_VERIFIED",
        linked_asset_or_loc_uid: "YARD-06",
        linked_item_uid: "ITM-00612",
        priority: "P4_LOW",
        notes: "Verified & banded 12 panels; signed off.",
    },
    {
        task_uid: "MMP-SAFE-008",
        title: "Tool Room lockout/tagout tag audit",
        category: "SAFETY",
        cadence: "SEMIANNUAL",
        due_date: "2026-12-26",
        owner_role: "TOOL_CUST",
        status: "BACKLOG",
        linked_asset_or_loc_uid: "Tool Room",
        linked_item_uid: "",
        priority: "P3_NORM",
        notes: "Replace worn red hold tags.",
    },
];
