/**
 * Domain governance helpers for append-only custody overrides (CAND-FR-04)
 * and non-destructive reopen/amendment of closed records (CAND-FR-05).
 * Enforces recursive deep immutability, full audit attribution fields, and
 * deterministic tamper-evident hash-chain links with zero external dependencies.
 */

import { isValidIsoTimestamp } from "../../utils/dates";
import { canonicalJson, sha256HexSync } from "../../hash";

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

/**
 * Chain hash over the owner's canonical form (src/core/hash.ts):
 * sha256HexSync of prevHash, a newline, and the payload's canonicalJson.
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
