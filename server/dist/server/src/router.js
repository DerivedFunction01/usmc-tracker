"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VERSION = void 0;
exports.handleApiRequest = handleApiRequest;
const node_crypto_1 = require("node:crypto");
const mmpSchema_1 = require("../../src/core/domain/plan/mmpSchema");
const workPackageRollup_1 = require("../../src/core/domain/plan/workPackageRollup");
const workPackageSchema_1 = require("../../src/core/domain/plan/workPackageSchema");
const xlsxWriter_1 = require("../../src/core/domain/xlsx/xlsxWriter");
const packRegistry_1 = require("./packRegistry");
const carriage_1 = require("./carriage");
const store_1 = require("./store");
exports.VERSION = "3.35.0-cp046-rc1";
const DEFAULT_REF_DATE = "2026-12-20";
const JSON_SOFT_CAP_BYTES = Math.floor(1.5 * 1024 * 1024); // 1.5 MB soft cap (413)
const VALID_HOLD_TYPES = [
    "NMCM",
    "NMCS",
    "CAL_OVERDUE",
    "SL3_SHORTAGE",
    "SAFETY_LOCKOUT",
    "MLSR_REVIEW",
];
const VALID_SEVERITIES = [
    "P1_CRIT",
    "P2_HIGH",
    "P3_NORM",
];
const VALID_TRIAGE_STATUSES = [
    "OPEN",
    "IN_REVIEW",
    "WAIVED",
    "CLOSED",
];
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
class PayloadTooLargeError extends Error {
    constructor() {
        super("Payload exceeds 1.5 MB JSON soft cap");
        this.name = "PayloadTooLargeError";
    }
}
class BadRequestError extends Error {
    statusCode = 400;
    constructor(message) {
        super(message);
        this.name = "BadRequestError";
    }
}
function sendJson(res, status, body, extraHeaders) {
    const payload = JSON.stringify(body);
    res.statusCode = status;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    if (extraHeaders) {
        for (const [k, v] of Object.entries(extraHeaders))
            res.setHeader(k, v);
    }
    res.end(payload);
}
function sendBytes(res, status, bytes, contentType, filename) {
    res.statusCode = status;
    res.setHeader("Content-Type", contentType);
    res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
    res.setHeader("Content-Length", String(bytes.byteLength));
    res.end(bytes);
}
function readJsonBody(req) {
    return new Promise((resolve, reject) => {
        const chunks = [];
        let total = 0;
        let aborted = false;
        req.on("data", (chunk) => {
            if (aborted)
                return;
            total += chunk.byteLength;
            if (total > JSON_SOFT_CAP_BYTES) {
                aborted = true;
                reject(new PayloadTooLargeError());
                return;
            }
            chunks.push(chunk);
        });
        req.on("end", () => {
            if (aborted)
                return;
            if (total === 0) {
                resolve({});
                return;
            }
            const merged = new Uint8Array(total);
            let offset = 0;
            for (const c of chunks) {
                merged.set(c, offset);
                offset += c.byteLength;
            }
            try {
                const text = new TextDecoder().decode(merged);
                const parsed = JSON.parse(text);
                if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
                    reject(new BadRequestError("JSON body must be an object"));
                    return;
                }
                resolve(parsed);
            }
            catch {
                reject(new BadRequestError("Invalid JSON body"));
            }
        });
        req.on("error", reject);
    });
}
function headerStr(req, name) {
    const val = req.headers[name.toLowerCase()];
    if (Array.isArray(val))
        return val[0] ?? "";
    return val ?? "";
}
function normalizeIfMatchToHash(ifMatchHeader) {
    const stripped = ifMatchHeader.replace(/^W\//i, "").trim().replace(/^"|"$/g, "");
    if (!stripped)
        return "";
    return stripped.startsWith("sha256:") ? stripped : `sha256:${stripped}`;
}
function validateEnum(raw, fallback, allowed, fieldName) {
    if (raw === undefined || raw === null || raw === "") {
        return fallback;
    }
    if (typeof raw !== "string") {
        throw new BadRequestError(`Invalid ${fieldName}: expected string`);
    }
    const found = allowed.find((v) => v === raw);
    if (!found) {
        throw new BadRequestError(`Invalid ${fieldName}: "${raw}". Allowed: ${allowed.join(", ")}`);
    }
    return found;
}
function safeTokenMatch(provided, expected) {
    if (!expected || !provided)
        return false;
    const a = Buffer.from(provided, "utf-8");
    const b = Buffer.from(expected, "utf-8");
    if (a.length !== b.length)
        return false;
    return (0, node_crypto_1.timingSafeEqual)(a, b);
}
function extractBearer(req) {
    const auth = headerStr(req, "authorization").trim();
    if (!auth.toLowerCase().startsWith("bearer "))
        return "";
    return auth.slice(7).trim();
}
function isDemoReadOnly() {
    const raw = process.env.DEMO_READ_ONLY;
    if (raw === "true")
        return true;
    if (raw === "false")
        return false;
    // Default true in production, false only if explicitly unset in non-prod tests
    return process.env.NODE_ENV === "production";
}
function applyCors(req, res) {
    const reqOrigin = headerStr(req, "origin").trim();
    const allowListRaw = (process.env.ALLOWED_ORIGINS || process.env.ALLOWED_ORIGIN || "").trim();
    const allowList = allowListRaw
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    const previewAllowed = process.env.VERCEL_PREVIEW_ALLOWED === "true";
    const isProd = process.env.NODE_ENV === "production";
    if (reqOrigin && allowList.includes(reqOrigin)) {
        res.setHeader("Access-Control-Allow-Origin", reqOrigin);
        res.setHeader("Vary", "Origin");
    }
    else if (reqOrigin && previewAllowed && /^https:\/\/ops-tracker-[a-z0-9-]+\.vercel\.app$/i.test(reqOrigin)) {
        res.setHeader("Access-Control-Allow-Origin", reqOrigin);
        res.setHeader("Vary", "Origin");
    }
    else if (!isProd && reqOrigin && /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(reqOrigin)) {
        res.setHeader("Access-Control-Allow-Origin", reqOrigin);
        res.setHeader("Vary", "Origin");
    }
    res.setHeader("Access-Control-Allow-Methods", "GET,PUT,POST,OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization,If-Match,X-MOS-ID,X-Pack-ID,X-BYOK-Key");
    res.setHeader("Access-Control-Expose-Headers", "ETag,X-State-Version,X-Pack-ID,Content-Disposition");
}
function buildDiff(serverState, clientState) {
    const keys = new Set([...Object.keys(serverState), ...Object.keys(clientState)]);
    const entries = [];
    for (const key of [...keys].sort()) {
        if (JSON.stringify(serverState[key]) !== JSON.stringify(clientState[key])) {
            entries.push({
                key,
                field: key,
                before: serverState[key] ?? null,
                after: clientState[key] ?? null,
                action: "REVIEW",
            });
        }
    }
    return entries;
}
async function handleApiRequest(req, res, store) {
    const method = (req.method ?? "GET").toUpperCase();
    const rawUrl = req.url ?? "/";
    const parsed = new URL(rawUrl, "http://127.0.0.1");
    const pathname = parsed.pathname.replace(/\/+$/, "") || "/";
    applyCors(req, res);
    if (method === "OPTIONS") {
        res.statusCode = 204;
        res.end();
        return;
    }
    try {
        const rawPackId = parsed.searchParams.get("pack_id") || headerStr(req, "x-pack-id");
        const rawMosId = parsed.searchParams.get("mos_id") || headerStr(req, "x-mos-id");
        const packId = (0, packRegistry_1.resolvePackId)(rawPackId, rawMosId);
        const pack = (0, packRegistry_1.getPackBundle)(packId);
        const stateKey = parsed.searchParams.get("key") || "default";
        res.setHeader("X-Pack-ID", packId);
        // 1. Health & pack list
        if (method === "GET" && pathname === "/api/health") {
            const current = await store.getState(packId, stateKey);
            sendJson(res, 200, {
                status: "ok",
                version: exports.VERSION,
                pack_id: packId,
                mos_id: pack.summary.mos_id,
                register_ver: pack.summary.register_ver,
                assets_ver: pack.summary.assets_ver,
                records_base_hash: current.base_hash,
                state_version: current.version,
                store_backend: store.backendName,
                demo_read_only: isDemoReadOnly(),
                byok_ai_enabled: process.env.ENABLE_BYOK_AI === "true",
            });
            return;
        }
        if (method === "GET" && pathname === "/api/packs") {
            sendJson(res, 200, {
                schema: "ops-packs-list-v1",
                default_pack_id: (0, packRegistry_1.getDefaultPackId)(),
                packs: (0, packRegistry_1.listPackSummaries)(),
            });
            return;
        }
        // 1b. Carriage index: the pack's payload carriage in the
        // content-addressed form (payload carriage design D-2).
        // Metadata rides the API; payload bytes ride their object
        // URLs. A pack outside the deployment's carriage scope has
        // no index: the absence is stated, never substituted.
        if (method === "GET" && pathname === "/api/carriage") {
            const index = (0, carriage_1.getCarriageIndex)(packId);
            if (!index) {
                sendJson(res, 404, {
                    error: `Pack is outside the carriage scope: ${packId}`,
                    code: "CARRIAGE_NOT_IN_SCOPE",
                });
                return;
            }
            sendJson(res, 200, index);
            return;
        }
        // 2. State read / atomic optimistic-concurrency write
        if (method === "GET" && pathname === "/api/state") {
            const current = await store.getState(packId, stateKey);
            sendJson(res, 200, current, {
                ETag: current.etag,
                "X-State-Version": String(current.version),
            });
            return;
        }
        if (method === "PUT" && pathname === "/api/state") {
            if (isDemoReadOnly()) {
                const expected = process.env.DEMO_WRITE_TOKEN ?? "";
                if (!safeTokenMatch(extractBearer(req), expected)) {
                    sendJson(res, 403, { error: "Demo is read-only", code: "DEMO_READ_ONLY" });
                    return;
                }
            }
            const body = await readJsonBody(req);
            const targetPack = (0, packRegistry_1.resolvePackId)(typeof body.pack_id === "string" ? body.pack_id : rawPackId, typeof body.mos_id === "string" ? body.mos_id : rawMosId);
            const bodyKey = typeof body.key === "string" ? body.key : stateKey;
            const clientHash = typeof body.base_hash === "string" ? body.base_hash.trim() : "";
            const clientVersion = typeof body.version === "number" && Number.isInteger(body.version) && body.version >= 1
                ? body.version
                : undefined;
            const ifMatchHash = normalizeIfMatchToHash(headerStr(req, "if-match"));
            const incomingState = body.state && typeof body.state === "object" && !Array.isArray(body.state)
                ? body.state
                : null;
            if (!incomingState) {
                sendJson(res, 400, { error: "Missing state object" });
                return;
            }
            // Mandatory OCC precondition (no unconditional last-write-wins overwrite)
            if (!ifMatchHash && !clientHash && clientVersion === undefined) {
                sendJson(res, 428, {
                    error: "Missing required OCC precondition (If-Match header, base_hash, or version)",
                    code: "PRECONDITION_REQUIRED",
                });
                return;
            }
            if (ifMatchHash && clientHash && ifMatchHash !== clientHash) {
                sendJson(res, 409, {
                    error: "409 Conflict: If-Match header disagrees with body.base_hash",
                    code: "PRECONDITION_MISMATCH",
                });
                return;
            }
            const expectedHash = ifMatchHash || clientHash || undefined;
            const cas = await store.putStateIfMatch(targetPack, bodyKey, incomingState, {
                expectedHash,
                expectedVersion: clientVersion,
                actor: typeof body.actor === "string" ? body.actor : "api-write",
                source: "hosted-web",
            });
            if (!cas.ok) {
                const proposedHash = (0, store_1.computeStateHash)(incomingState);
                sendJson(res, 409, {
                    error: "409 Conflict: ETag, base_hash, or version mismatch",
                    base_hash: cas.current.base_hash,
                    etag: cas.current.etag,
                    version: cas.current.version,
                    staging_diff: {
                        schema: "tracker-staging-diff-v1",
                        mosId: cas.current.mos_id,
                        packId: targetPack,
                        baseHash: cas.current.base_hash,
                        proposedHash,
                        generatedAt: new Date().toISOString(),
                        source: "hosted-web",
                        entries: buildDiff(cas.current.state, incomingState),
                    },
                }, { ETag: cas.current.etag, "X-State-Version": String(cas.current.version) });
                return;
            }
            sendJson(res, 200, cas.record, {
                ETag: cas.record.etag,
                "X-State-Version": String(cas.record.version),
            });
            return;
        }
        // 3. Guarded Demo Reset
        if (method === "POST" && pathname === "/api/demo/reset") {
            const resetToken = process.env.DEMO_RESET_TOKEN ?? "";
            if (!safeTokenMatch(extractBearer(req), resetToken)) {
                sendJson(res, 403, { error: "Invalid or missing DEMO_RESET_TOKEN", code: "RESET_FORBIDDEN" });
                return;
            }
            const initialState = {
                pack_id: packId,
                mos_id: pack.summary.mos_id,
                register_ver: pack.summary.register_ver,
                assets_ver: pack.summary.assets_ver,
                items: [],
            };
            const resetRecord = await store.resetPackDemo(packId, initialState, "demo-reset");
            sendJson(res, 200, { status: "reset", pack_id: packId, record: resetRecord }, {
                ETag: resetRecord.etag,
                "X-State-Version": String(resetRecord.version),
            });
            return;
        }
        // 4. Audit log
        if (method === "GET" && pathname === "/api/audit") {
            const limit = Number(parsed.searchParams.get("limit") || "50");
            const entries = await store.listAudit(packId, Number.isFinite(limit) ? limit : 50);
            sendJson(res, 200, { pack_id: packId, count: entries.length, entries });
            return;
        }
        // 5. Inventory list (supports exception-first filtering for GAP-6)
        if (method === "GET" && pathname === "/api/inventory") {
            const filter = (parsed.searchParams.get("filter") || "all").toLowerCase();
            const zone = (parsed.searchParams.get("zone") || "").trim();
            let rows = pack.inventory_rows;
            if (zone)
                rows = rows.filter((r) => r.location_zone === zone);
            if (filter === "exceptions") {
                rows = rows.filter((r) => ["NMCM", "NMCS", "HOLD", "MISSING"].includes(r.status));
            }
            sendJson(res, 200, {
                pack_id: packId,
                mos_id: pack.summary.mos_id,
                total_rows: pack.inventory_rows.length,
                filtered_count: rows.length,
                rows,
            });
            return;
        }
        // 5b. Vehicle state: the pack's served derivation, computed by
        // the pack's own build and served ready; null where the pack
        // declares none. Read-only: derived state is never written here.
        if (method === "GET" && pathname === "/api/vehicle-state") {
            sendJson(res, 200, { pack_id: packId, vehicle_state: pack.vehicle_state });
            return;
        }
        // 6. Triage holds (never resurrect deleted seed holds when live.length === 0)
        if (method === "GET" && pathname === "/api/triage") {
            const live = await store.listTriageHolds(packId);
            sendJson(res, 200, { pack_id: packId, count: live.length, holds: live });
            return;
        }
        if (method === "POST" && pathname === "/api/triage") {
            if (isDemoReadOnly()) {
                const expected = process.env.DEMO_WRITE_TOKEN ?? "";
                if (!safeTokenMatch(extractBearer(req), expected)) {
                    sendJson(res, 403, { error: "Demo is read-only", code: "DEMO_READ_ONLY" });
                    return;
                }
            }
            const body = await readJsonBody(req);
            if (typeof body.summary !== "string" || !body.summary.trim()) {
                sendJson(res, 400, { error: "Missing triage summary" });
                return;
            }
            const holdType = validateEnum(body.hold_type, "NMCM", VALID_HOLD_TYPES, "hold_type");
            const severity = validateEnum(body.severity, "P2_HIGH", VALID_SEVERITIES, "severity");
            const status = validateEnum(body.status, "OPEN", VALID_TRIAGE_STATUSES, "status");
            let partsEta = null;
            if (body.parts_eta !== undefined && body.parts_eta !== null && body.parts_eta !== "") {
                if (typeof body.parts_eta !== "string" || !ISO_DATE_RE.test(body.parts_eta)) {
                    sendJson(res, 400, { error: "Invalid parts_eta: expected YYYY-MM-DD" });
                    return;
                }
                partsEta = body.parts_eta;
            }
            const defaultOwnerRole = "MAINT_CHIEF";
            const hold = await store.createTriageHold(packId, {
                asset_uid: typeof body.asset_uid === "string" ? body.asset_uid : null,
                hold_type: holdType,
                severity,
                status,
                ero_sr: typeof body.ero_sr === "string" ? body.ero_sr : null,
                parts_eta: partsEta,
                owner_role: typeof body.owner_role === "string" && body.owner_role.trim()
                    ? body.owner_role.trim()
                    : defaultOwnerRole,
                summary: body.summary.trim(),
                evidence_note: typeof body.evidence_note === "string" ? body.evidence_note : "",
            });
            sendJson(res, 201, hold);
            return;
        }
        // 7. Work Packages & DAG Roll-Up (pure shared math!)
        if (method === "GET" && pathname === "/api/work-packages") {
            const dag = (0, workPackageSchema_1.validateWorkPackageDag)(pack.work_packages, pack.requirements);
            sendJson(res, 200, {
                schema: "ops-wp-v1.0",
                pack_id: packId,
                mos_id: pack.summary.mos_id,
                work_packages: pack.work_packages,
                requirements: pack.requirements,
                catalog_count: pack.catalog.length,
                dag,
            });
            return;
        }
        if (method === "POST" && pathname === "/api/work-packages/rollup") {
            const body = await readJsonBody(req);
            const defaultWp = pack.work_packages[0]?.wp_uid ?? "";
            const wpUid = typeof body.wp_uid === "string" ? body.wp_uid : defaultWp;
            const refDate = typeof body.ref_date === "string" ? body.ref_date : DEFAULT_REF_DATE;
            const scaleSites = typeof body.scale_sites === "number" && body.scale_sites >= 1 ? Math.floor(body.scale_sites) : 1;
            const current = await store.getState(packId, stateKey);
            const rawRuns = pack.work_packages.map((wp) => (0, workPackageRollup_1.evaluateWorkPackageRun)(wp, wp.target_dates[0] ?? refDate, pack.work_packages, pack.requirements, pack.catalog, {
                refDate,
                calWarnDays: 30,
                scaleSites: wp.wp_uid === wpUid ? scaleSites : undefined,
                baseHashRef: current.base_hash,
            }));
            const runs = (0, workPackageRollup_1.detectRunContentions)(rawRuns, pack.catalog);
            const selected = runs.find((r) => r.wp_uid === wpUid) ?? runs[0];
            sendJson(res, 200, {
                pack_id: packId,
                wp_uid: wpUid,
                scale_sites: scaleSites,
                base_hash: current.base_hash,
                run: selected,
                all_runs_summary: runs.map((r) => ({
                    wp_uid: r.wp_uid,
                    verdict: r.verdict,
                    ready_count: r.ready_count,
                    total_count: r.total_count,
                    contention_count: r.contention_flags.length,
                })),
            });
            return;
        }
        // 8. MMP Tasks & RFC 5545 .ics export
        if (method === "GET" && pathname === "/api/mmp/tasks") {
            sendJson(res, 200, {
                schema: "ops-mmp-tasks-v1",
                pack_id: packId,
                mos_id: pack.summary.mos_id,
                count: pack.mmp_tasks.length,
                tasks: pack.mmp_tasks,
            });
            return;
        }
        if (method === "GET" && pathname === "/api/mmp/ics") {
            const ics = (0, mmpSchema_1.buildMmpIcs)(pack.mmp_tasks);
            sendBytes(res, 200, new TextEncoder().encode(ics), "text/calendar; charset=utf-8", `${packId}-mmp-tasks.ics`);
            return;
        }
        // 9. Locked zero-VBA OOXML .xlsx export (5:2000 bounds, zero cross-pack leaks)
        if (method === "GET" && pathname === "/api/export/xlsx") {
            const mode = parsed.searchParams.get("mode") || "ca";
            const current = await store.getState(packId, stateKey);
            const exportOpts = {
                sheetName: "Inventory",
                headers: ["ASSET_ID", "PARENT_SYS", "NSN_PN", "NOMENCLATURE", "CATEGORY", "ZONE", "AUTH_QTY", "ON_HAND_QTY", "STATUS", "CAL_DUE"],
                rows: pack.inventory_rows.map((r) => [
                    r.uid,
                    r.parent_sys ?? "",
                    r.nsn || r.part_number || r.nsn_pn || "",
                    r.label,
                    r.category,
                    r.location_zone,
                    r.auth_qty,
                    r.on_hand_qty,
                    r.status === "CALIBRATED" || r.status === "IN_STOCK" || r.status === "OK" ? "FMC" : r.status,
                    r.cal_due_date ?? "",
                ]),
                meta: {
                    register_ver: pack.summary.register_ver,
                    labeling_ver: pack.summary.labeling_ver,
                    assets_ver: pack.summary.assets_ver,
                    records_base_hash: current.base_hash,
                    mos_id: pack.summary.mos_id,
                    unit_label: `${pack.summary.display_name.toUpperCase()}`,
                    export_ts: new Date().toISOString(),
                    schema_ver: "ops-xlsx-v1.0",
                    ref_date: DEFAULT_REF_DATE,
                    cal_warn_days: 30,
                    readiness_target_pct: 90,
                },
            };
            const bytes = mode === "b" ? (0, xlsxWriter_1.buildFieldCountXlsxBytes)(exportOpts) : (0, xlsxWriter_1.buildXlsxBytes)(exportOpts);
            sendBytes(res, 200, bytes, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", mode === "b" ? `${packId}-field-count.xlsx` : `${packId}-inventory-ca.xlsx`);
            return;
        }
        // 10. Off-by-default AI proxy (503 before reading body)
        if (method === "POST" && pathname === "/api/ai") {
            if (process.env.ENABLE_BYOK_AI !== "true") {
                sendJson(res, 503, {
                    error: "BYOK AI proxy disabled",
                    message: "Set ENABLE_BYOK_AI=true and supply X-BYOK-Key header to enable.",
                });
                return;
            }
            const userKey = headerStr(req, "x-byok-key").trim();
            if (!userKey) {
                sendJson(res, 400, { error: "Missing X-BYOK-Key header" });
                return;
            }
            const body = await readJsonBody(req);
            sendJson(res, 200, {
                mode: "byok-proxy",
                status: "ready",
                message: "BYOK request validated (no upstream provider key stored on server).",
                prompt_chars: typeof body.prompt === "string" ? body.prompt.length : 0,
            });
            return;
        }
        sendJson(res, 404, { error: `Not found: ${method} ${pathname}` });
    }
    catch (err) {
        if (err instanceof PayloadTooLargeError) {
            sendJson(res, 413, { error: err.message, code: "PAYLOAD_TOO_LARGE" });
            return;
        }
        if (err instanceof packRegistry_1.UnknownPackError) {
            sendJson(res, err.statusCode, { error: err.message, code: err.code });
            return;
        }
        if (err instanceof store_1.MissingPreconditionError) {
            sendJson(res, err.statusCode, { error: err.message, code: err.code });
            return;
        }
        if (err instanceof BadRequestError) {
            sendJson(res, err.statusCode, { error: err.message, code: "BAD_REQUEST" });
            return;
        }
        console.error("[api-error]", err);
        sendJson(res, 500, { error: "Internal server error", code: "INTERNAL_ERROR" });
    }
}
