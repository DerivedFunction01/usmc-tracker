"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FileStateStore = exports.MissingPreconditionError = void 0;
exports.computeStateHash = computeStateHash;
exports.makeEtag = makeEtag;
const node_crypto_1 = require("node:crypto");
const node_fs_1 = require("node:fs");
const node_path_1 = require("node:path");
const packRegistry_1 = require("./packRegistry");
class MissingPreconditionError extends Error {
    statusCode = 428;
    code = "PRECONDITION_REQUIRED";
    constructor(message = "OCC precondition required (If-Match, base_hash, or version)") {
        super(message);
        this.name = "MissingPreconditionError";
    }
}
exports.MissingPreconditionError = MissingPreconditionError;
function canonicalizeValue(value) {
    if (Array.isArray(value)) {
        return value.map((item) => canonicalizeValue(item));
    }
    if (value !== null && typeof value === "object") {
        const sorted = {};
        for (const key of Object.keys(value).sort()) {
            sorted[key] = canonicalizeValue(value[key]);
        }
        return sorted;
    }
    return value;
}
function computeStateHash(state) {
    const canonical = JSON.stringify(canonicalizeValue(state));
    const hex = (0, node_crypto_1.createHash)("sha256").update(canonical).digest("hex");
    return `sha256:${hex.slice(0, 16)}`;
}
function makeEtag(baseHash) {
    return `"${baseHash.replace(/^sha256:/, "")}"`;
}
function normalizePackKey(id) {
    const lower = (id || "").trim().toLowerCase();
    return lower.replace(/[^a-z0-9_-]/g, "") || "default";
}
class FileStateStore {
    backendName = "json-file-store";
    filePath;
    data = { states: {}, audit: [], triage: [], nextAuditId: 1 };
    constructor(filePath) {
        this.filePath = filePath ?? (0, node_path_1.join)(process.cwd(), "server", "data", "state-store.json");
        this.load();
    }
    compositeKey(packId, key) {
        return `${normalizePackKey(packId)}:${key}`;
    }
    load() {
        if (!(0, node_fs_1.existsSync)(this.filePath))
            return;
        const raw = (0, node_fs_1.readFileSync)(this.filePath, "utf-8");
        let parsed;
        try {
            parsed = JSON.parse(raw);
        }
        catch (err) {
            const detail = err instanceof Error ? err.message : String(err);
            throw new Error(`Corrupt FileStateStore JSON at ${this.filePath}; refusing to silently wipe state (${detail})`);
        }
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
            throw new Error(`Invalid FileStateStore payload at ${this.filePath}: expected JSON object`);
        }
        if (parsed.states && typeof parsed.states === "object" && !Array.isArray(parsed.states)) {
            this.data = {
                states: parsed.states,
                audit: Array.isArray(parsed.audit) ? parsed.audit : [],
                triage: Array.isArray(parsed.triage) ? parsed.triage : [],
                nextAuditId: typeof parsed.nextAuditId === "number" ? parsed.nextAuditId : 1,
            };
        }
        else {
            throw new Error(`Invalid FileStateStore schema at ${this.filePath}: missing 'states' object; refusing to silently wipe state`);
        }
    }
    persist() {
        (0, node_fs_1.mkdirSync)((0, node_path_1.dirname)(this.filePath), { recursive: true });
        const suffix = `${process.pid}.${(0, node_crypto_1.randomBytes)(6).toString("hex")}`;
        const tmp = `${this.filePath}.tmp.${suffix}`;
        try {
            (0, node_fs_1.writeFileSync)(tmp, JSON.stringify(this.data, null, 2), "utf-8");
            (0, node_fs_1.renameSync)(tmp, this.filePath);
        }
        catch (err) {
            try {
                if ((0, node_fs_1.existsSync)(tmp))
                    (0, node_fs_1.unlinkSync)(tmp);
            }
            catch {
                // best-effort cleanup of orphaned temp file
            }
            throw err;
        }
    }
    async getState(packId, key = "default") {
        const pid = normalizePackKey(packId);
        const ck = this.compositeKey(pid, key);
        const existing = this.data.states[ck];
        if (existing)
            return existing;
        const summary = (0, packRegistry_1.getPackSummaryIfExists)(pid);
        const mosId = summary?.mos_id ?? (pid ? pid.toUpperCase() : "UNSET");
        const initialState = {
            pack_id: pid,
            mos_id: mosId,
            register_ver: summary?.register_ver ?? "reg-unversioned",
            assets_ver: summary?.assets_ver ?? "assets-unversioned",
            items: [],
        };
        const baseHash = computeStateHash(initialState);
        const record = {
            pack_id: pid,
            mos_id: mosId,
            key,
            version: 1,
            base_hash: baseHash,
            etag: makeEtag(baseHash),
            updated_at: new Date().toISOString(),
            updated_by: "seed",
            state: initialState,
        };
        this.data.states[ck] = record;
        this.persist();
        return record;
    }
    async putState(packId, key, state, actor = "anonymous") {
        const current = await this.getState(packId, key);
        const res = await this.putStateIfMatch(packId, key, state, {
            expectedHash: current.base_hash,
            expectedVersion: current.version,
            actor,
            source: "hosted-web",
        });
        if (!res.ok) {
            throw new Error(`CAS conflict during putState for ${packId}:${key}`);
        }
        return res.record;
    }
    async putStateIfMatch(packId, key, incomingState, opts = {}) {
        const hasHash = typeof opts.expectedHash === "string" && opts.expectedHash.trim().length > 0;
        const hasVersion = typeof opts.expectedVersion === "number" && Number.isInteger(opts.expectedVersion) && opts.expectedVersion >= 1;
        if (!hasHash && !hasVersion) {
            throw new MissingPreconditionError();
        }
        const pid = normalizePackKey(packId);
        const current = await this.getState(pid, key);
        const hashMismatch = hasHash && opts.expectedHash !== current.base_hash;
        const versionMismatch = hasVersion && opts.expectedVersion !== current.version;
        if (hashMismatch || versionMismatch) {
            return { ok: false, current };
        }
        const newHash = computeStateHash(incomingState);
        const newVersion = current.version + 1;
        const now = new Date().toISOString();
        const record = {
            pack_id: pid,
            mos_id: current.mos_id,
            key,
            version: newVersion,
            base_hash: newHash,
            etag: makeEtag(newHash),
            updated_at: now,
            updated_by: opts.actor ?? "anonymous",
            state: incomingState,
        };
        this.data.states[this.compositeKey(pid, key)] = record;
        this.data.audit.unshift({
            audit_id: this.data.nextAuditId++,
            pack_id: pid,
            state_key: key,
            prev_version: current.version,
            new_version: newVersion,
            prev_hash: current.base_hash,
            new_hash: newHash,
            actor: opts.actor ?? "anonymous",
            source: opts.source ?? "hosted-web",
            summary: opts.summary ?? `State updated to v${newVersion}`,
            diff_json: opts.diffJson ?? [],
            created_at: now,
        });
        this.persist();
        return { ok: true, record };
    }
    async listAudit(packId, limit = 50) {
        const pid = normalizePackKey(packId);
        return this.data.audit.filter((a) => a.pack_id === pid).slice(0, Math.max(1, Math.min(200, limit)));
    }
    async listTriageHolds(packId) {
        const pid = normalizePackKey(packId);
        return this.data.triage.filter((t) => t.pack_id === pid);
    }
    async createTriageHold(packId, hold) {
        const pid = normalizePackKey(packId);
        const created = {
            hold_id: hold.hold_id ?? `HOLD-${pid.toUpperCase()}-${Date.now()}`,
            pack_id: pid,
            asset_uid: hold.asset_uid,
            hold_type: hold.hold_type,
            severity: hold.severity,
            status: hold.status,
            ero_sr: hold.ero_sr,
            parts_eta: hold.parts_eta,
            owner_role: hold.owner_role,
            summary: hold.summary,
            evidence_note: hold.evidence_note,
            version: 1,
            created_at: new Date().toISOString(),
            resolved_at: null,
        };
        this.data.triage.unshift(created);
        this.persist();
        return created;
    }
    async resetPackDemo(packId, initialState, actor = "demo-reset") {
        const pid = normalizePackKey(packId);
        const current = await this.getState(pid, "default");
        const newHash = computeStateHash(initialState);
        const now = new Date().toISOString();
        const record = {
            pack_id: pid,
            mos_id: (0, packRegistry_1.getPackSummaryIfExists)(pid)?.mos_id ?? (pid ? pid.toUpperCase() : "UNSET"),
            key: "default",
            version: 1,
            base_hash: newHash,
            etag: makeEtag(newHash),
            updated_at: now,
            updated_by: actor,
            state: initialState,
        };
        this.data.states[this.compositeKey(pid, "default")] = record;
        this.data.triage = this.data.triage.filter((t) => t.pack_id !== pid);
        this.data.audit.unshift({
            audit_id: this.data.nextAuditId++,
            pack_id: pid,
            state_key: "default",
            prev_version: current.version,
            new_version: 1,
            prev_hash: current.base_hash,
            new_hash: newHash,
            actor,
            source: "demo-reset",
            summary: `Demo state reset for pack ${pid}`,
            diff_json: [],
            created_at: now,
        });
        this.persist();
        return record;
    }
}
exports.FileStateStore = FileStateStore;
