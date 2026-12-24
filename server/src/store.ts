import { createHash, randomBytes } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, renameSync, unlinkSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { getPackSummaryIfExists } from "./packRegistry";

export type AuditSource = "hosted-web" | "demo-reset" | "seed" | "api-import";

export interface StoredStateRecord {
  pack_id: string;
  mos_id: string;
  key: string;
  version: number;
  base_hash: string;
  etag: string;
  updated_at: string;
  updated_by?: string;
  state: Record<string, unknown>;
}

export interface AuditLogEntry {
  audit_id: number;
  pack_id: string;
  state_key: string;
  prev_version: number | null;
  new_version: number;
  prev_hash: string | null;
  new_hash: string;
  actor: string;
  source: AuditSource;
  summary: string;
  diff_json: unknown[];
  created_at: string;
}

export interface TriageHoldRecord {
  hold_id: string;
  pack_id: string;
  asset_uid: string | null;
  hold_type: "NMCM" | "NMCS" | "CAL_OVERDUE" | "SL3_SHORTAGE" | "SAFETY_LOCKOUT" | "MLSR_REVIEW";
  severity: "P1_CRIT" | "P2_HIGH" | "P3_NORM";
  status: "OPEN" | "IN_REVIEW" | "WAIVED" | "CLOSED";
  ero_sr: string | null;
  parts_eta: string | null;
  owner_role: string;
  summary: string;
  evidence_note: string;
  version: number;
  created_at: string;
  resolved_at: string | null;
}

export interface CasPutOptions {
  expectedHash?: string;
  expectedVersion?: number;
  actor?: string;
  source?: AuditSource;
  summary?: string;
  diffJson?: unknown[];
}

export type CasPutResult = { ok: true; record: StoredStateRecord } | { ok: false; current: StoredStateRecord };

export class MissingPreconditionError extends Error {
  readonly statusCode: 428 = 428;
  readonly code = "PRECONDITION_REQUIRED";

  constructor(message = "OCC precondition required (If-Match, base_hash, or version)") {
    super(message);
    this.name = "MissingPreconditionError";
  }
}

/**
 * Storage adapter interface for the Node / Vercel Serverless backend.
 * Swap FileStateStore for PostgresStateStore without changing router logic.
 */
export interface StateStore {
  readonly backendName: string;
  getState(packId: string, key?: string): Promise<StoredStateRecord>;
  putState(packId: string, key: string, state: Record<string, unknown>, actor?: string): Promise<StoredStateRecord>;
  putStateIfMatch(
    packId: string,
    key: string,
    incomingState: Record<string, unknown>,
    opts: CasPutOptions,
  ): Promise<CasPutResult>;
  listAudit(packId: string, limit?: number): Promise<AuditLogEntry[]>;
  listTriageHolds(packId: string): Promise<TriageHoldRecord[]>;
  createTriageHold(
    packId: string,
    hold: Omit<TriageHoldRecord, "hold_id" | "pack_id" | "version" | "created_at" | "resolved_at"> & { hold_id?: string },
  ): Promise<TriageHoldRecord>;
  resetPackDemo(
    packId: string,
    initialState: Record<string, unknown>,
    actor?: string,
  ): Promise<StoredStateRecord>;
}

/* The canonical JSON form, restated to the semantics owned by
 * src/core/hash.ts (canonicalJson): object keys sorted recursively,
 * undefined-valued object entries dropped, arrays in order, Date
 * values as their ISO string, primitives in their JSON.stringify
 * form. The server cannot import the client module, so the form
 * stands here as a string serializer (never a sorted object, whose
 * key order JavaScript would not preserve for integer-like keys) and
 * is pinned to the owner's form by the fixture-parity suite
 * (tests/unit/suites/canonical-hash.test.mjs). */
function canonicalJsonString(value: unknown): string {
  if (value === null || typeof value !== "object") {
    return JSON.stringify(value) ?? "null";
  }
  if (value instanceof Date) {
    return JSON.stringify(value.toISOString());
  }
  if (Array.isArray(value)) {
    return "[" + value.map((item) => canonicalJsonString(item)).join(",") + "]";
  }
  const record = value as Record<string, unknown>;
  const keys = Object.keys(record)
    .filter((k) => record[k] !== undefined)
    .sort();
  return "{" + keys.map((k) => JSON.stringify(k) + ":" + canonicalJsonString(record[k])).join(",") + "}";
}

export function computeStateHash(state: Record<string, unknown>): string {
  const canonical = canonicalJsonString(state);
  const hex = createHash("sha256").update(canonical).digest("hex");
  return `sha256:${hex.slice(0, 16)}`;
}

export function makeEtag(baseHash: string): string {
  return `"${baseHash.replace(/^sha256:/, "")}"`;
}

/** The pack-key rule, restated to the client's governing form
 * (src/core/packIsolation.ts normalizePackKey): trim, lowercase,
 * underscores fold to hyphens, every other character stands, and
 * the empty key stays empty. The server cannot import the client
 * module, so the rule stands here as a second pinned
 * implementation: the unit suite's parity leg
 * (tests/unit/suites/pack.test.mjs) holds both implementations to
 * one fixture set. The empty key's "default" pack is a call-site
 * decision, stated at each call site below, not part of the rule. */
export function normalizePackKey(id: string | null | undefined): string {
  return String(id ?? "").trim().toLowerCase().replace(/_/g, "-");
}

interface FileStorePayload {
  states: Record<string, StoredStateRecord>;
  audit: AuditLogEntry[];
  triage: TriageHoldRecord[];
  nextAuditId: number;
}

export class FileStateStore implements StateStore {
  readonly backendName = "json-file-store";
  private readonly filePath: string;
  private data: FileStorePayload = { states: {}, audit: [], triage: [], nextAuditId: 1 };

  constructor(filePath?: string) {
    this.filePath = filePath ?? join(process.cwd(), "server", "data", "state-store.json");
    this.load();
  }

  private compositeKey(packId: string, key: string): string {
    return `${normalizePackKey(packId) || "default"}:${key}`;
  }

  private load(): void {
    if (!existsSync(this.filePath)) return;
    const raw = readFileSync(this.filePath, "utf-8");
    let parsed: Partial<FileStorePayload> & Record<string, unknown>;
    try {
      parsed = JSON.parse(raw) as Partial<FileStorePayload> & Record<string, unknown>;
    } catch (err) {
      const detail = err instanceof Error ? err.message : String(err);
      throw new Error(
        `Corrupt FileStateStore JSON at ${this.filePath}; refusing to silently wipe state (${detail})`,
      );
    }
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error(`Invalid FileStateStore payload at ${this.filePath}: expected JSON object`);
    }
    if (parsed.states && typeof parsed.states === "object" && !Array.isArray(parsed.states)) {
      this.data = {
        states: parsed.states as Record<string, StoredStateRecord>,
        audit: Array.isArray(parsed.audit) ? parsed.audit : [],
        triage: Array.isArray(parsed.triage) ? parsed.triage : [],
        nextAuditId: typeof parsed.nextAuditId === "number" ? parsed.nextAuditId : 1,
      };
    } else {
      throw new Error(
        `Invalid FileStateStore schema at ${this.filePath}: missing 'states' object; refusing to silently wipe state`,
      );
    }
  }

  private persist(): void {
    mkdirSync(dirname(this.filePath), { recursive: true });
    const suffix = `${process.pid}.${randomBytes(6).toString("hex")}`;
    const tmp = `${this.filePath}.tmp.${suffix}`;
    try {
      writeFileSync(tmp, JSON.stringify(this.data, null, 2), "utf-8");
      renameSync(tmp, this.filePath);
    } catch (err) {
      try {
        if (existsSync(tmp)) unlinkSync(tmp);
      } catch {
        // best-effort cleanup of orphaned temp file
      }
      throw err;
    }
  }

  async getState(packId: string, key = "default"): Promise<StoredStateRecord> {
    const pid = normalizePackKey(packId) || "default";
    const ck = this.compositeKey(pid, key);
    const existing = this.data.states[ck];
    if (existing) return existing;
    const summary = getPackSummaryIfExists(pid);
    const mosId = summary?.mos_id ?? (pid ? pid.toUpperCase() : "UNSET");
    const initialState: Record<string, unknown> = {
      pack_id: pid,
      mos_id: mosId,
      register_ver: summary?.register_ver ?? "reg-unversioned",
      assets_ver: summary?.assets_ver ?? "assets-unversioned",
      items: [],
    };
    const baseHash = computeStateHash(initialState);
    const record: StoredStateRecord = {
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

  async putState(
    packId: string,
    key: string,
    state: Record<string, unknown>,
    actor = "anonymous",
  ): Promise<StoredStateRecord> {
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

  async putStateIfMatch(
    packId: string,
    key: string,
    incomingState: Record<string, unknown>,
    opts: CasPutOptions = {},
  ): Promise<CasPutResult> {
    const hasHash = typeof opts.expectedHash === "string" && opts.expectedHash.trim().length > 0;
    const hasVersion =
      typeof opts.expectedVersion === "number" && Number.isInteger(opts.expectedVersion) && opts.expectedVersion >= 1;
    if (!hasHash && !hasVersion) {
      throw new MissingPreconditionError();
    }

    const pid = normalizePackKey(packId) || "default";
    const current = await this.getState(pid, key);
    const hashMismatch = hasHash && opts.expectedHash !== current.base_hash;
    const versionMismatch = hasVersion && opts.expectedVersion !== current.version;
    if (hashMismatch || versionMismatch) {
      return { ok: false, current };
    }
    const newHash = computeStateHash(incomingState);
    const newVersion = current.version + 1;
    const now = new Date().toISOString();
    const record: StoredStateRecord = {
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

  async listAudit(packId: string, limit = 50): Promise<AuditLogEntry[]> {
    const pid = normalizePackKey(packId) || "default";
    return this.data.audit.filter((a) => a.pack_id === pid).slice(0, Math.max(1, Math.min(200, limit)));
  }

  async listTriageHolds(packId: string): Promise<TriageHoldRecord[]> {
    const pid = normalizePackKey(packId) || "default";
    return this.data.triage.filter((t) => t.pack_id === pid);
  }

  async createTriageHold(
    packId: string,
    hold: Omit<TriageHoldRecord, "hold_id" | "pack_id" | "version" | "created_at" | "resolved_at"> & { hold_id?: string },
  ): Promise<TriageHoldRecord> {
    const pid = normalizePackKey(packId) || "default";
    const created: TriageHoldRecord = {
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

  async resetPackDemo(
    packId: string,
    initialState: Record<string, unknown>,
    actor = "demo-reset",
  ): Promise<StoredStateRecord> {
    const pid = normalizePackKey(packId) || "default";
    const current = await this.getState(pid, "default");
    const newHash = computeStateHash(initialState);
    const now = new Date().toISOString();
    const record: StoredStateRecord = {
      pack_id: pid,
      mos_id: getPackSummaryIfExists(pid)?.mos_id ?? (pid ? pid.toUpperCase() : "UNSET"),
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
