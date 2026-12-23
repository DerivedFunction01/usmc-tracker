"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostgresStateStore = void 0;
const pg_1 = require("pg");
const store_1 = require("./store");
const packRegistry_1 = require("./packRegistry");
const globalForPg = globalThis;
function getSharedPool(connectionString) {
    if (!globalForPg.__trackerPgPool) {
        globalForPg.__trackerPgPool = new pg_1.Pool({
            connectionString,
            max: 1,
            idleTimeoutMillis: 10_000,
            connectionTimeoutMillis: 5_000,
            ssl: connectionString.includes("sslmode=require") ||
                connectionString.includes("ssl=true") ||
                process.env.PGSSLMODE === "require"
                ? { rejectUnauthorized: true }
                : undefined,
        });
    }
    return globalForPg.__trackerPgPool;
}
function mapStateRow(row, mosIdFallback) {
    const stateJson = (row.state_json && typeof row.state_json === "object"
        ? row.state_json
        : {});
    const packId = String(row.pack_id);
    const mosId = typeof stateJson.mos_id === "string" ? stateJson.mos_id : mosIdFallback;
    return {
        pack_id: packId,
        mos_id: mosId,
        key: String(row.state_key),
        version: Number(row.version),
        base_hash: String(row.base_hash),
        etag: String(row.etag),
        updated_at: row.updated_at instanceof Date ? row.updated_at.toISOString() : String(row.updated_at),
        updated_by: row.updated_by ? String(row.updated_by) : undefined,
        state: stateJson,
    };
}
/**
 * Pooled Postgres StateStore (Postgres 15+ pooled connection).
 * Enforces mandatory atomic OCC predicates inside a single transaction.
 */
class PostgresStateStore {
    backendName = "postgres-pooled";
    pool;
    constructor(connectionString = process.env.DATABASE_URL || "") {
        if (!connectionString) {
            throw new Error("PostgresStateStore requires DATABASE_URL");
        }
        this.pool = getSharedPool(connectionString);
    }
    async ensurePackState(client, packId, key) {
        const existing = await client.query(`SELECT pack_id, state_key, version, base_hash, etag, state_json, updated_by, updated_at
         FROM pack_states
        WHERE pack_id = $1 AND state_key = $2`, [packId, key]);
        const mosId = packId ? packId.toUpperCase() : "UNSET";
        if (existing.rowCount && existing.rowCount > 0) {
            return mapStateRow(existing.rows[0], mosId);
        }
        const summary = (0, packRegistry_1.getPackSummaryIfExists)(packId);
        const resolvedMosId = summary?.mos_id ?? mosId;
        const initialState = {
            pack_id: packId,
            mos_id: resolvedMosId,
            register_ver: summary?.register_ver ?? "reg-unversioned",
            assets_ver: summary?.assets_ver ?? "assets-unversioned",
            items: [],
        };
        const baseHash = (0, store_1.computeStateHash)(initialState);
        const etag = (0, store_1.makeEtag)(baseHash);
        await client.query(`INSERT INTO packs (pack_id, mos_id, display_name, register_ver, labeling_ver, assets_ver, asset_base_url)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       ON CONFLICT (pack_id) DO NOTHING`, [
            packId,
            resolvedMosId,
            summary?.display_name ?? `${resolvedMosId} Pack`,
            String(initialState.register_ver),
            summary?.labeling_ver ?? "lbl-unversioned",
            String(initialState.assets_ver),
            summary?.asset_base_url ?? `/packs/${packId}`,
        ]);
        const inserted = await client.query(`INSERT INTO pack_states (pack_id, state_key, version, base_hash, etag, state_json, updated_by)
       VALUES ($1, $2, 1, $3, $4, $5::jsonb, 'seed')
       ON CONFLICT (pack_id, state_key) DO UPDATE SET state_key = EXCLUDED.state_key
       RETURNING pack_id, state_key, version, base_hash, etag, state_json, updated_by, updated_at`, [packId, key, baseHash, etag, JSON.stringify(initialState)]);
        return mapStateRow(inserted.rows[0], mosId);
    }
    async getState(packId, key = "default") {
        const client = await this.pool.connect();
        try {
            return await this.ensurePackState(client, packId, key);
        }
        finally {
            client.release();
        }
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
            throw new store_1.MissingPreconditionError();
        }
        const client = await this.pool.connect();
        const mosId = packId ? packId.toUpperCase() : "UNSET";
        try {
            await client.query("BEGIN");
            const current = await this.ensurePackState(client, packId, key);
            const newHash = (0, store_1.computeStateHash)(incomingState);
            const newEtag = (0, store_1.makeEtag)(newHash);
            const actor = opts.actor ?? "anonymous";
            // Explicit non-nullable OCC WHERE clauses executed atomically inside transaction
            const predicates = ["pack_id = $1", "state_key = $2"];
            const params = [packId, key, newHash, newEtag, JSON.stringify(incomingState), actor];
            if (hasHash) {
                params.push(opts.expectedHash);
                predicates.push(`base_hash = $${params.length}`);
            }
            if (hasVersion) {
                params.push(opts.expectedVersion);
                predicates.push(`version = $${params.length}`);
            }
            const updated = await client.query(`UPDATE pack_states
            SET version    = version + 1,
                base_hash  = $3,
                etag       = $4,
                state_json = $5::jsonb,
                updated_by = $6,
                updated_at = now()
          WHERE ${predicates.join("\n            AND ")}
          RETURNING pack_id, state_key, version, base_hash, etag, state_json, updated_by, updated_at`, params);
            if (!updated.rowCount || updated.rowCount === 0) {
                const latest = await client.query(`SELECT pack_id, state_key, version, base_hash, etag, state_json, updated_by, updated_at
             FROM pack_states
            WHERE pack_id = $1 AND state_key = $2`, [packId, key]);
                await client.query("ROLLBACK");
                return { ok: false, current: mapStateRow(latest.rows[0], mosId) };
            }
            const record = mapStateRow(updated.rows[0], mosId);
            await client.query(`INSERT INTO state_audit_log
           (pack_id, state_key, prev_version, new_version, prev_hash, new_hash, actor, source, summary, diff_json)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10::jsonb)`, [
                packId,
                key,
                current.version,
                record.version,
                current.base_hash,
                record.base_hash,
                actor,
                opts.source ?? "hosted-web",
                opts.summary ?? `State updated to v${record.version}`,
                JSON.stringify(opts.diffJson ?? []),
            ]);
            await client.query("COMMIT");
            return { ok: true, record };
        }
        catch (err) {
            await client.query("ROLLBACK").catch(() => undefined);
            throw err;
        }
        finally {
            client.release();
        }
    }
    async listAudit(packId, limit = 50) {
        const safeLimit = Math.max(1, Math.min(200, limit));
        const res = await this.pool.query(`SELECT audit_id, pack_id, state_key, prev_version, new_version, prev_hash, new_hash,
              actor, source, summary, diff_json, created_at
         FROM state_audit_log
        WHERE pack_id = $1
        ORDER BY created_at DESC, audit_id DESC
        LIMIT $2`, [packId, safeLimit]);
        return res.rows.map((r) => ({
            audit_id: Number(r.audit_id),
            pack_id: String(r.pack_id),
            state_key: String(r.state_key),
            prev_version: r.prev_version === null ? null : Number(r.prev_version),
            new_version: Number(r.new_version),
            prev_hash: r.prev_hash === null ? null : String(r.prev_hash),
            new_hash: String(r.new_hash),
            actor: String(r.actor),
            source: String(r.source),
            summary: String(r.summary),
            diff_json: Array.isArray(r.diff_json) ? r.diff_json : [],
            created_at: r.created_at instanceof Date ? r.created_at.toISOString() : String(r.created_at),
        }));
    }
    async listTriageHolds(packId) {
        const res = await this.pool.query(`SELECT hold_id, pack_id, asset_uid, hold_type, severity, status, ero_sr, parts_eta,
              owner_role, summary, evidence_note, version, created_at, resolved_at
         FROM triage_holds
        WHERE pack_id = $1
        ORDER BY created_at DESC`, [packId]);
        return res.rows.map((r) => ({
            hold_id: String(r.hold_id),
            pack_id: String(r.pack_id),
            asset_uid: r.asset_uid ? String(r.asset_uid) : null,
            hold_type: String(r.hold_type),
            severity: String(r.severity),
            status: String(r.status),
            ero_sr: r.ero_sr ? String(r.ero_sr) : null,
            parts_eta: r.parts_eta ? String(r.parts_eta).slice(0, 10) : null,
            owner_role: String(r.owner_role),
            summary: String(r.summary),
            evidence_note: String(r.evidence_note ?? ""),
            version: Number(r.version),
            created_at: r.created_at instanceof Date ? r.created_at.toISOString() : String(r.created_at),
            resolved_at: r.resolved_at
                ? r.resolved_at instanceof Date
                    ? r.resolved_at.toISOString()
                    : String(r.resolved_at)
                : null,
        }));
    }
    async createTriageHold(packId, hold) {
        const holdId = hold.hold_id ?? `HOLD-${packId.toUpperCase()}-${Date.now()}`;
        const res = await this.pool.query(`INSERT INTO triage_holds
         (hold_id, pack_id, asset_uid, hold_type, severity, status, ero_sr, parts_eta, owner_role, summary, evidence_note)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       RETURNING hold_id, pack_id, asset_uid, hold_type, severity, status, ero_sr, parts_eta,
                 owner_role, summary, evidence_note, version, created_at, resolved_at`, [
            holdId,
            packId,
            hold.asset_uid,
            hold.hold_type,
            hold.severity,
            hold.status,
            hold.ero_sr,
            hold.parts_eta,
            hold.owner_role,
            hold.summary,
            hold.evidence_note,
        ]);
        const r = res.rows[0];
        return {
            hold_id: String(r.hold_id),
            pack_id: String(r.pack_id),
            asset_uid: r.asset_uid ? String(r.asset_uid) : null,
            hold_type: String(r.hold_type),
            severity: String(r.severity),
            status: String(r.status),
            ero_sr: r.ero_sr ? String(r.ero_sr) : null,
            parts_eta: r.parts_eta ? String(r.parts_eta).slice(0, 10) : null,
            owner_role: String(r.owner_role),
            summary: String(r.summary),
            evidence_note: String(r.evidence_note ?? ""),
            version: Number(r.version),
            created_at: r.created_at instanceof Date ? r.created_at.toISOString() : String(r.created_at),
            resolved_at: null,
        };
    }
    async resetPackDemo(packId, initialState, actor = "demo-reset") {
        const client = await this.pool.connect();
        const mosId = packId ? packId.toUpperCase() : "UNSET";
        try {
            await client.query("BEGIN");
            const current = await this.ensurePackState(client, packId, "default");
            const newHash = (0, store_1.computeStateHash)(initialState);
            const newEtag = (0, store_1.makeEtag)(newHash);
            const updated = await client.query(`UPDATE pack_states
            SET version    = 1,
                base_hash  = $2,
                etag       = $3,
                state_json = $4::jsonb,
                updated_by = $5,
                updated_at = now()
          WHERE pack_id    = $1
            AND state_key  = 'default'
          RETURNING pack_id, state_key, version, base_hash, etag, state_json, updated_by, updated_at`, [packId, newHash, newEtag, JSON.stringify(initialState), actor]);
            await client.query(`DELETE FROM triage_holds WHERE pack_id = $1`, [packId]);
            await client.query(`INSERT INTO state_audit_log
           (pack_id, state_key, prev_version, new_version, prev_hash, new_hash, actor, source, summary, diff_json)
         VALUES ($1, 'default', $2, 1, $3, $4, $5, 'demo-reset', $6, '[]'::jsonb)`, [packId, current.version, current.base_hash, newHash, actor, `Demo reset for pack ${packId}`]);
            await client.query("COMMIT");
            return mapStateRow(updated.rows[0], mosId);
        }
        catch (err) {
            await client.query("ROLLBACK").catch(() => undefined);
            throw err;
        }
        finally {
            client.release();
        }
    }
}
exports.PostgresStateStore = PostgresStateStore;
