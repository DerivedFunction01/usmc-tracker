/**
 * Domain governance helpers for append-only custody overrides (CAND-FR-04)
 * and non-destructive reopen/amendment of closed records (CAND-FR-05).
 * Enforces recursive deep immutability, full audit attribution fields, and
 * deterministic tamper-evident hash-chain links with zero external dependencies.
 */

import { isValidIsoTimestamp } from "../../utils/dates";

export const GENESIS_HASH = "0".repeat(64);

export type CustodyAction = "check_out" | "check_in" | "override_check_in";
export type AmendmentAction = "reopen" | "amend";

export interface ChainVerificationResult {
  readonly ok: boolean;
  readonly checkedCount: number;
  readonly brokenAtIndex?: number;
  readonly reason?: string;
}

export interface CustodyEvent {
  readonly eventId: string;
  readonly recordId: string;
  readonly action: CustodyAction;
  readonly actor: string;
  readonly actorRole: string;
  readonly timestamp: string;
  readonly prevHash: string;
  readonly entryHash: string;
  readonly holder?: string;
  readonly reasonCode?: string;
  readonly reasonNote?: string;
  readonly previousHolder?: string;
}

export interface CustodyState {
  readonly recordId: string;
  readonly status: "available" | "checked_out";
  readonly currentHolder: string | null;
  readonly events: readonly CustodyEvent[];
}

export interface CustodyOverrideInput {
  readonly actor: string;
  readonly actorRole: string;
  readonly reasonCode: string;
  readonly reasonNote: string;
  readonly timestamp?: string;
  readonly eventId?: string;
}

export interface AmendmentEntry<T> {
  readonly eventId: string;
  readonly amendmentId: string;
  readonly action: AmendmentAction;
  readonly actor: string;
  readonly actorRole: string;
  readonly timestamp: string;
  readonly reason: string;
  readonly prevHash: string;
  readonly entryHash: string;
  readonly changes: Partial<T>;
}

export interface GovernedRecord<T extends Record<string, unknown>> {
  readonly recordId: string;
  readonly status: "open" | "closed" | "reopened";
  readonly current: Readonly<T>;
  readonly originalClosedSnapshot: Readonly<T> | null;
  readonly closedAt: string | null;
  readonly amendments: readonly AmendmentEntry<T>[];
}

export interface ReopenInput {
  readonly actor: string;
  readonly actorRole: string;
  readonly reason: string;
  readonly timestamp?: string;
  readonly amendmentId?: string;
  readonly eventId?: string;
}

export interface AmendInput<T extends Record<string, unknown>> {
  readonly actor: string;
  readonly actorRole: string;
  readonly reason: string;
  readonly changes: Partial<T>;
  readonly timestamp?: string;
  readonly amendmentId?: string;
  readonly eventId?: string;
}

function requireNonEmpty(value: string, fieldName: string): string {
  const trimmed = typeof value === "string" ? value.trim() : "";
  if (!trimmed) {
    throw new Error(`Governance validation failed: ${fieldName} is required.`);
  }
  return trimmed;
}

function requireIsoTimestamp(value: string | undefined): string {
  const ts = value ?? new Date().toISOString();
  const trimmed = ts.trim();
  if (!trimmed || !isValidIsoTimestamp(trimmed)) {
    throw new Error("Governance validation failed: timestamp must be a valid ISO-8601 string.");
  }
  return trimmed;
}

function deepCloneValue<T>(value: T, seen = new WeakMap<object, unknown>()): T {
  if (value === null || typeof value !== "object") {
    return value;
  }
  if (value instanceof Date) {
    return new Date(value.getTime()) as unknown as T;
  }
  if (seen.has(value as object)) {
    return seen.get(value as object) as T;
  }
  if (Array.isArray(value)) {
    const cloned: unknown[] = [];
    seen.set(value, cloned);
    for (const item of value) {
      cloned.push(deepCloneValue(item, seen));
    }
    return cloned as unknown as T;
  }
  const cloned: Record<string, unknown> = {};
  seen.set(value as object, cloned);
  for (const key of Object.keys(value as Record<string, unknown>)) {
    cloned[key] = deepCloneValue((value as Record<string, unknown>)[key], seen);
  }
  return cloned as T;
}

/**
 * Recursively freeze an object graph so nested objects and arrays cannot be
 * mutated in place. Handles cycles safely via a WeakSet.
 */
export function deepFreeze<T>(value: T, seen = new WeakSet<object>()): T {
  if (value === null || typeof value !== "object") {
    return value;
  }
  const obj = value as unknown as object;
  if (seen.has(obj)) {
    return value;
  }
  seen.add(obj);
  for (const key of Object.getOwnPropertyNames(obj)) {
    const child = (obj as Record<string, unknown>)[key];
    if (child !== null && typeof child === "object") {
      deepFreeze(child, seen);
    }
  }
  return Object.freeze(value);
}

function cloneAndFreeze<T>(value: T): Readonly<T> {
  return deepFreeze(deepCloneValue(value));
}

function canonicalJson(value: unknown): string {
  if (value === null || typeof value !== "object") {
    return JSON.stringify(value);
  }
  if (value instanceof Date) {
    return JSON.stringify(value.toISOString());
  }
  if (Array.isArray(value)) {
    return "[" + value.map((item) => canonicalJson(item)).join(",") + "]";
  }
  const record = value as Record<string, unknown>;
  const keys = Object.keys(record)
    .filter((k) => record[k] !== undefined)
    .sort();
  return "{" + keys.map((k) => JSON.stringify(k) + ":" + canonicalJson(record[k])).join(",") + "}";
}

function toUtf8Bytes(input: string): number[] {
  const bytes: number[] = [];
  for (let i = 0; i < input.length; i += 1) {
    let code = input.charCodeAt(i);
    if (code >= 0xd800 && code <= 0xdbff && i + 1 < input.length) {
      const next = input.charCodeAt(i + 1);
      if (next >= 0xdc00 && next <= 0xdfff) {
        code = ((code - 0xd800) << 10) + (next - 0xdc00) + 0x10000;
        i += 1;
      }
    }
    if (code < 0x80) {
      bytes.push(code);
    } else if (code < 0x800) {
      bytes.push(0xc0 + (code >> 6), 0x80 + (code & 0x3f));
    } else if (code < 0x10000) {
      bytes.push(
        0xe0 + (code >> 12),
        0x80 + ((code >> 6) & 0x3f),
        0x80 + (code & 0x3f)
      );
    } else {
      bytes.push(
        0xf0 + (code >> 18),
        0x80 + ((code >> 12) & 0x3f),
        0x80 + ((code >> 6) & 0x3f),
        0x80 + (code & 0x3f)
      );
    }
  }
  return bytes;
}

const SHA256_K = [
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
];

function rotr(value: number, shift: number): number {
  return ((value >>> shift) ^ (value << (32 - shift))) >>> 0;
}

function sha256HexSync(input: string): string {
  const bytes = toUtf8Bytes(input);
  const bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) {
    bytes.push(0);
  }
  const high = Math.floor(bitLen / 0x100000000);
  const low = bitLen >>> 0;
  bytes.push(
    (high >>> 24) & 0xff, (high >>> 16) & 0xff, (high >>> 8) & 0xff, high & 0xff,
    (low >>> 24) & 0xff, (low >>> 16) & 0xff, (low >>> 8) & 0xff, low & 0xff
  );

  let h0 = 0x6a09e667;
  let h1 = 0xbb67ae85;
  let h2 = 0x3c6ef372;
  let h3 = 0xa54ff53a;
  let h4 = 0x510e527f;
  let h5 = 0x9b05688c;
  let h6 = 0x1f83d9ab;
  let h7 = 0x5be0cd19;
  const w = new Array<number>(64);

  for (let offset = 0; offset < bytes.length; offset += 64) {
    for (let i = 0; i < 16; i += 1) {
      const idx = offset + i * 4;
      w[i] =
        ((bytes[idx] * 0x1000000) +
          (bytes[idx + 1] << 16) +
          (bytes[idx + 2] << 8) +
          bytes[idx + 3]) >>> 0;
    }
    for (let i = 16; i < 64; i += 1) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }
    let a = h0;
    let b = h1;
    let c = h2;
    let d = h3;
    let e = h4;
    let f = h5;
    let g = h6;
    let h = h7;
    for (let i = 0; i < 64; i += 1) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;
      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }
    h0 = (h0 + a) >>> 0;
    h1 = (h1 + b) >>> 0;
    h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0;
    h5 = (h5 + f) >>> 0;
    h6 = (h6 + g) >>> 0;
    h7 = (h7 + h) >>> 0;
  }

  return [h0, h1, h2, h3, h4, h5, h6, h7]
    .map((word) => word.toString(16).padStart(8, "0"))
    .join("");
}

/**
 * Pure, synchronous, platform-neutral FIPS 180-4 SHA-256 chain hash (64 hex chars).
 * Deterministic across browsers, Node, offline file:// contexts, and unit tests.
 */
export function computeChainHash(prevHash: string, payload: Record<string, unknown>): string {
  return sha256HexSync(`${prevHash}\n${canonicalJson(payload)}`);
}

function custodyPayloadForHash(ev: Omit<CustodyEvent, "entryHash">): Record<string, unknown> {
  return {
    eventId: ev.eventId,
    recordId: ev.recordId,
    action: ev.action,
    actor: ev.actor,
    actorRole: ev.actorRole,
    timestamp: ev.timestamp,
    prevHash: ev.prevHash,
    holder: ev.holder,
    reasonCode: ev.reasonCode,
    reasonNote: ev.reasonNote,
    previousHolder: ev.previousHolder,
  };
}

function amendmentPayloadForHash<T>(
  entry: Omit<AmendmentEntry<T>, "entryHash">
): Record<string, unknown> {
  return {
    eventId: entry.eventId,
    amendmentId: entry.amendmentId,
    action: entry.action,
    actor: entry.actor,
    actorRole: entry.actorRole,
    timestamp: entry.timestamp,
    reason: entry.reason,
    prevHash: entry.prevHash,
    changes: entry.changes,
  };
}

export function createCustodyEvent(input: {
  readonly eventId: string;
  readonly recordId: string;
  readonly action: CustodyAction;
  readonly actor: string;
  readonly actorRole: string;
  readonly timestamp?: string;
  readonly prevHash?: string;
  readonly holder?: string;
  readonly reasonCode?: string;
  readonly reasonNote?: string;
  readonly previousHolder?: string;
}): Readonly<CustodyEvent> {
  const prevHash = requireNonEmpty(input.prevHash ?? GENESIS_HASH, "prevHash");
  const base: Omit<CustodyEvent, "entryHash"> = {
    eventId: requireNonEmpty(input.eventId, "eventId"),
    recordId: requireNonEmpty(input.recordId, "recordId"),
    action: input.action,
    actor: requireNonEmpty(input.actor, "actor"),
    actorRole: requireNonEmpty(input.actorRole, "actorRole"),
    timestamp: requireIsoTimestamp(input.timestamp),
    prevHash,
    ...(input.holder !== undefined ? { holder: input.holder } : {}),
    ...(input.reasonCode !== undefined ? { reasonCode: input.reasonCode } : {}),
    ...(input.reasonNote !== undefined ? { reasonNote: input.reasonNote } : {}),
    ...(input.previousHolder !== undefined ? { previousHolder: input.previousHolder } : {}),
  };
  const entryHash = computeChainHash(prevHash, custodyPayloadForHash(base));
  return cloneAndFreeze({ ...base, entryHash });
}

/**
 * CAND-FR-04 (FR-39): Force check-in / override an active custody lock while
 * requiring an actor, actorRole, reasonCode, and reasonNote, preserving deep-frozen
 * prior history and extending the tamper-evident hash chain.
 */
export function applyCustodyOverride(
  state: CustodyState,
  input: CustodyOverrideInput
): Readonly<CustodyState> {
  if (state.status !== "checked_out") {
    throw new Error(
      `Governance validation failed: record ${state.recordId} is not currently checked out.`
    );
  }
  const actor = requireNonEmpty(input.actor, "actor");
  const actorRole = requireNonEmpty(input.actorRole, "actorRole");
  const reasonCode = requireNonEmpty(input.reasonCode, "reasonCode");
  const reasonNote = requireNonEmpty(input.reasonNote, "reasonNote");
  const timestamp = requireIsoTimestamp(input.timestamp);
  const eventId = requireNonEmpty(
    input.eventId ?? `ov-${state.recordId}-${state.events.length + 1}`,
    "eventId"
  );
  const priorTail = state.events.length > 0 ? state.events[state.events.length - 1] : null;
  const prevHash = priorTail?.entryHash ?? GENESIS_HASH;

  const overrideEvent = createCustodyEvent({
    eventId,
    recordId: state.recordId,
    action: "override_check_in",
    actor,
    actorRole,
    timestamp,
    prevHash,
    reasonCode,
    reasonNote,
    previousHolder: state.currentHolder ?? undefined,
  });

  const priorEvents = state.events.map((ev) => cloneAndFreeze(ev));

  return deepFreeze({
    recordId: state.recordId,
    status: "available",
    currentHolder: null,
    events: [...priorEvents, overrideEvent],
  });
}

/**
 * Verify hash-chain integrity and required audit fields over a custody event log.
 */
export function verifyCustodyChain(events: readonly CustodyEvent[]): ChainVerificationResult {
  let expectedPrev = GENESIS_HASH;
  for (let i = 0; i < events.length; i += 1) {
    const ev = events[i];
    if (!ev || !ev.eventId || !ev.action || !ev.actor || !ev.actorRole || !ev.timestamp) {
      return {
        ok: false,
        checkedCount: i,
        brokenAtIndex: i,
        reason: `Missing required audit field at index ${i}.`,
      };
    }
    if (ev.prevHash !== expectedPrev) {
      return {
        ok: false,
        checkedCount: i,
        brokenAtIndex: i,
        reason: `prevHash mismatch at index ${i}: expected ${expectedPrev}, found ${ev.prevHash}.`,
      };
    }
    const recomputed = computeChainHash(ev.prevHash, custodyPayloadForHash(ev));
    if (ev.entryHash !== recomputed) {
      return {
        ok: false,
        checkedCount: i,
        brokenAtIndex: i,
        reason: `entryHash mismatch at index ${i}: record content does not match digest.`,
      };
    }
    expectedPrev = ev.entryHash;
  }
  return { ok: true, checkedCount: events.length };
}

/**
 * CAND-FR-05 (FR-40): Reopen a closed record without deleting or overwriting
 * its deep-frozen original closed snapshot, appending a hash-chained reopen event.
 */
export function reopenClosedRecord<T extends Record<string, unknown>>(
  record: GovernedRecord<T>,
  input: ReopenInput
): Readonly<GovernedRecord<T>> {
  if (record.status !== "closed") {
    throw new Error(
      `Governance validation failed: record ${record.recordId} must be closed before reopening.`
    );
  }
  const actor = requireNonEmpty(input.actor, "actor");
  const actorRole = requireNonEmpty(input.actorRole, "actorRole");
  const reason = requireNonEmpty(input.reason, "reason");
  const timestamp = requireIsoTimestamp(input.timestamp);
  const amendmentId = requireNonEmpty(
    input.amendmentId ?? `reopen-${record.recordId}-${record.amendments.length + 1}`,
    "amendmentId"
  );
  const eventId = requireNonEmpty(input.eventId ?? amendmentId, "eventId");
  const priorTail =
    record.amendments.length > 0 ? record.amendments[record.amendments.length - 1] : null;
  const prevHash = priorTail?.entryHash ?? GENESIS_HASH;

  const snapshot = cloneAndFreeze(record.originalClosedSnapshot ?? record.current);
  const frozenCurrent = cloneAndFreeze(record.current);
  const emptyChanges = cloneAndFreeze({} as Partial<T>);

  const reopenBase: Omit<AmendmentEntry<T>, "entryHash"> = {
    eventId,
    amendmentId,
    action: "reopen",
    actor,
    actorRole,
    timestamp,
    reason,
    prevHash,
    changes: emptyChanges,
  };
  const reopenEntry: Readonly<AmendmentEntry<T>> = cloneAndFreeze({
    ...reopenBase,
    entryHash: computeChainHash(prevHash, amendmentPayloadForHash(reopenBase)),
  });

  const priorAmendments = record.amendments.map((entry) => cloneAndFreeze(entry));

  return deepFreeze({
    recordId: record.recordId,
    status: "reopened",
    current: frozenCurrent,
    originalClosedSnapshot: snapshot,
    closedAt: record.closedAt,
    amendments: [...priorAmendments, reopenEntry],
  });
}

/**
 * CAND-FR-05 (FR-41): Append a corrective amendment to a reopened record while
 * keeping originalClosedSnapshot deep-frozen and extending the hash-chained audit trail.
 */
export function appendAmendment<T extends Record<string, unknown>>(
  record: GovernedRecord<T>,
  input: AmendInput<T>
): Readonly<GovernedRecord<T>> {
  if (record.status !== "reopened") {
    throw new Error(
      `Governance validation failed: record ${record.recordId} must be reopened before appending amendments.`
    );
  }
  const actor = requireNonEmpty(input.actor, "actor");
  const actorRole = requireNonEmpty(input.actorRole, "actorRole");
  const reason = requireNonEmpty(input.reason, "reason");
  if (!input.changes || Object.keys(input.changes).length === 0) {
    throw new Error("Governance validation failed: changes must not be empty.");
  }
  const timestamp = requireIsoTimestamp(input.timestamp);
  const amendmentId = requireNonEmpty(
    input.amendmentId ?? `amend-${record.recordId}-${record.amendments.length + 1}`,
    "amendmentId"
  );
  const eventId = requireNonEmpty(input.eventId ?? amendmentId, "eventId");
  const priorTail =
    record.amendments.length > 0 ? record.amendments[record.amendments.length - 1] : null;
  const prevHash = priorTail?.entryHash ?? GENESIS_HASH;

  const frozenChanges = cloneAndFreeze(input.changes);
  const nextCurrent = cloneAndFreeze({
    ...deepCloneValue(record.current),
    ...deepCloneValue(input.changes),
  } as T);
  const frozenSnapshot = record.originalClosedSnapshot
    ? cloneAndFreeze(record.originalClosedSnapshot)
    : null;

  const amendBase: Omit<AmendmentEntry<T>, "entryHash"> = {
    eventId,
    amendmentId,
    action: "amend",
    actor,
    actorRole,
    timestamp,
    reason,
    prevHash,
    changes: frozenChanges,
  };
  const entry: Readonly<AmendmentEntry<T>> = cloneAndFreeze({
    ...amendBase,
    entryHash: computeChainHash(prevHash, amendmentPayloadForHash(amendBase)),
  });

  const priorAmendments = record.amendments.map((item) => cloneAndFreeze(item));

  return deepFreeze({
    recordId: record.recordId,
    status: "reopened",
    current: nextCurrent,
    originalClosedSnapshot: frozenSnapshot,
    closedAt: record.closedAt,
    amendments: [...priorAmendments, entry],
  });
}

/**
 * Verify hash-chain integrity and required audit fields over an amendment log.
 */
export function verifyAmendmentChain<T>(
  amendments: readonly AmendmentEntry<T>[]
): ChainVerificationResult {
  let expectedPrev = GENESIS_HASH;
  for (let i = 0; i < amendments.length; i += 1) {
    const entry = amendments[i];
    if (
      !entry ||
      !entry.eventId ||
      !entry.amendmentId ||
      !entry.action ||
      !entry.actor ||
      !entry.actorRole ||
      !entry.timestamp
    ) {
      return {
        ok: false,
        checkedCount: i,
        brokenAtIndex: i,
        reason: `Missing required amendment audit field at index ${i}.`,
      };
    }
    if (entry.prevHash !== expectedPrev) {
      return {
        ok: false,
        checkedCount: i,
        brokenAtIndex: i,
        reason: `prevHash mismatch at index ${i}: expected ${expectedPrev}, found ${entry.prevHash}.`,
      };
    }
    const recomputed = computeChainHash(entry.prevHash, amendmentPayloadForHash(entry));
    if (entry.entryHash !== recomputed) {
      return {
        ok: false,
        checkedCount: i,
        brokenAtIndex: i,
        reason: `entryHash mismatch at index ${i}: amendment content does not match digest.`,
      };
    }
    expectedPrev = entry.entryHash;
  }
  return { ok: true, checkedCount: amendments.length };
}
