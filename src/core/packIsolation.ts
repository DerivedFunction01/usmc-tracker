/** Strict pack isolation and opt-in overlap resolver (pack-agnostic).
 * Every pack is an isolated peer behind the N-pack dynamic registry.
 * Cross-pack visibility defaults to OFF unless the active pack manifest
 * explicitly declares `extends` or `mounts`. */

export function normalizePackKey(raw: string | null | undefined): string {
  const s = String(raw ?? "").trim().toLowerCase().replace(/_/g, "-");
  return s;
}

export function getRegisteredPacks(): RegisteredStarterPack[] {
  if (typeof __PACK_REGISTRY__ === "undefined" || !Array.isArray(__PACK_REGISTRY__)) {
    return [];
  }
  return __PACK_REGISTRY__;
}

/** The opening default, by the server's own rule read over the
 * registry the build carries: a pack named as another pack's
 * extends/mounts target is never the default; among the standalone
 * packs with records, one carrying an inventory seed stands first,
 * then registry order. Returns null when no pack carries records. */
export function getDefaultStarterPackId(): string | null {
  const reg = getRegisteredPacks().filter((p) => Boolean(p.starter_records_embedded));
  if (reg.length === 0) return null;
  const mountTargets = new Set<string>();
  for (const p of getRegisteredPacks()) {
    for (const ref of [...(p.extends ?? []), ...(p.mounts ?? [])]) {
      const peer = getPackDescriptor(ref);
      mountTargets.add(normalizePackKey(peer ? peer.pack_id : ref));
    }
  }
  const standalone = reg.filter((p) => !mountTargets.has(normalizePackKey(p.pack_id)));
  const pool = standalone.length > 0 ? standalone : reg;
  const seeded = pool.find((p) => Boolean(p.has_inventory_seed));
  return normalizePackKey((seeded ?? pool[0]).pack_id);
}

export function getPackDescriptor(packId: string | null | undefined): RegisteredStarterPack | null {
  const norm = normalizePackKey(packId);
  if (!norm) return null;
  const reg = getRegisteredPacks();
  return (
    reg.find(
      (p) =>
        normalizePackKey(p.pack_id) === norm ||
        normalizePackKey(p.mos_id) === norm
    ) ?? null
  );
}

export function resolvePackIdFromUrl(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const sp = new URLSearchParams(window.location.search);
    const q = sp.get("pack");
    if (q && q.trim()) return normalizePackKey(q);
    const hash = window.location.hash || "";
    const qIdx = hash.indexOf("?");
    if (qIdx >= 0) {
      const hq = new URLSearchParams(hash.slice(qIdx + 1)).get("pack");
      if (hq && hq.trim()) return normalizePackKey(hq);
    }
  } catch {
    return null;
  }
  return null;
}

/** Returns `[activePackId, ...declaredExtends, ...declaredMounts]` (deduplicated).
 * Default cross-pack visibility is strictly OFF: if `activePackId` is empty or
 * unregistered, returns `[]` (or `[activePackId]` only if unregistered local import). */
export function getAllowedPackIds(activePackId: string | null | undefined): string[] {
  const norm = normalizePackKey(activePackId);
  if (!norm) return [];
  const desc = getPackDescriptor(norm);
  if (!desc) return [norm];
  const canonical = normalizePackKey(desc.pack_id);
  const out = new Set<string>([canonical]);
  const visit = (id: string, depth: number) => {
    if (depth > 4) return;
    const d = getPackDescriptor(id);
    if (!d) return;
    for (const ref of [...(d.extends ?? []), ...(d.mounts ?? [])]) {
      const refNorm = normalizePackKey(ref);
      if (!refNorm || out.has(refNorm)) continue;
      // Only include declared peer packs that actually exist in registry.
      const peer = getPackDescriptor(refNorm);
      if (peer) {
        const peerCanon = normalizePackKey(peer.pack_id);
        if (!out.has(peerCanon)) {
          out.add(peerCanon);
          visit(peerCanon, depth + 1);
        }
      }
    }
  };
  visit(canonical, 0);
  return Array.from(out);
}

const SLICE_IDENTITY_KEYS = [
  "uid",
  "family_id",
  "archetype_uid",
  "wp_uid",
  "req_uid",
  "task_uid",
  "hold_id",
  "mapping_id",
  "asset_id",
  "id",
] as const;

function sliceIdentityKey(value: unknown): string | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const rec = value as Record<string, unknown>;
  for (const key of SLICE_IDENTITY_KEYS) {
    const v = rec[key];
    if (typeof v === "string" && v.trim()) return `${key}:${v}`;
    if (typeof v === "number" && Number.isFinite(v)) return `${key}:${v}`;
  }
  return null;
}

function isPlainSliceObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

/** Union-merge of two slice values: arrays union by element identity,
 * plain objects merge key by key, scalars resolve to the active pack's
 * own value. Shared elements merge field by field under the same rule. */
function mergeSliceValues(active: unknown, mounted: unknown): unknown {
  if (active == null) return mounted;
  if (mounted == null) return active;
  if (Array.isArray(active) && Array.isArray(mounted)) {
    const out: unknown[] = [...active];
    const indexByKey = new Map<string, number>();
    out.forEach((el, i) => {
      const key = sliceIdentityKey(el);
      if (key && !indexByKey.has(key)) indexByKey.set(key, i);
    });
    for (const el of mounted) {
      const key = sliceIdentityKey(el);
      if (key && indexByKey.has(key)) {
        const i = indexByKey.get(key) as number;
        out[i] = mergeSliceValues(out[i], el);
      } else {
        if (key) indexByKey.set(key, out.length);
        out.push(el);
      }
    }
    return out;
  }
  if (isPlainSliceObject(active) && isPlainSliceObject(mounted)) {
    const out: Record<string, unknown> = { ...mounted };
    for (const [key, value] of Object.entries(active)) {
      out[key] = key in out ? mergeSliceValues(value, out[key]) : value;
    }
    return out;
  }
  return active;
}

const PACK_QUALIFIED_REF_RE = /^([a-z0-9][a-z0-9-]*):(.+)$/;

export interface PackQualifiedRef {
  packId: string;
  recordId: string;
}

/** Parses a declared pack-qualified record reference (`<pack>:<record-id>`):
 * the form a working pack's record uses to bind a mounted pack's record
 * without copying it. Returns null for any value not in that form. */

export function parsePackQualifiedRef(raw: string | null | undefined): PackQualifiedRef | null {
  if (typeof raw !== "string") return null;
  const m = PACK_QUALIFIED_REF_RE.exec(raw.trim());
  if (!m) return null;
  const packId = normalizePackKey(m[1]);
  const recordId = m[2].trim();
  if (!packId || !recordId) return null;
  return { packId, recordId };
}

/** Resolves a pack-qualified reference against the mounts closure of
 * `activePackId`. A reference into an undeclared pack never resolves. */
export function resolvePackQualifiedRef(raw: string | null | undefined, activePackId: string | null | undefined): PackQualifiedRef | null {
  const parsed = parsePackQualifiedRef(raw);
  if (!parsed) return null;
  const desc = getPackDescriptor(parsed.packId);
  const canonical = desc ? normalizePackKey(desc.pack_id) : parsed.packId;
  if (!getAllowedPackIds(activePackId).includes(canonical)) return null;
  return { packId: canonical, recordId: parsed.recordId };
}

function findRecordByIdentity(node: unknown, recordId: string, depth: number): Record<string, unknown> | null {
  if (depth > 5 || node == null || typeof node !== "object") return null;
  if (Array.isArray(node)) {
    for (const el of node) {
      const hit = findRecordByIdentity(el, recordId, depth + 1);
      if (hit) return hit;
    }
    return null;
  }
  const rec = node as Record<string, unknown>;
  for (const key of SLICE_IDENTITY_KEYS) {
    if (rec[key] === recordId) return rec;
  }
  for (const value of Object.values(rec)) {
    const hit = findRecordByIdentity(value, recordId, depth + 1);
    if (hit) return hit;
  }
  return null;
}

/** Finds the record a pack-qualified reference names, inside the
 * referenced pack's own slice of `byPack`; null when it does not stand. */
export function resolveReferencedRecord<T>(byPack: Record<string, T> | null | undefined, activePackId: string | null | undefined, rawRef: string | null | undefined): Record<string, unknown> | null {
  if (!byPack || typeof byPack !== "object") return null;
  const resolved = resolvePackQualifiedRef(rawRef, activePackId);
  if (!resolved) return null;
  const slice = (byPack as Record<string, unknown>)[resolved.packId];
  if (slice == null) return null;
  return findRecordByIdentity(slice, resolved.recordId, 0);
}

/** Fills fields a record does not carry from the record its declared
 * `*_ref` field binds. Its own fields always win; nothing is copied. */
function applyReferenceResolution(
  node: unknown,
  byPack: Record<string, unknown>,
  activePackId: string | null | undefined,
  depth: number
): unknown {
  if (depth > 6 || node == null || typeof node !== "object") return node;
  if (Array.isArray(node)) {
    return node.map((el) => applyReferenceResolution(el, byPack, activePackId, depth + 1));
  }
  const rec = node as Record<string, unknown>;
  let out: Record<string, unknown> | null = null;
  for (const [key, value] of Object.entries(rec)) {
    if (key.endsWith("_ref") && typeof value === "string") {
      const target = resolveReferencedRecord(byPack, activePackId, value);
      if (target) {
        out = out ?? { ...rec };
        for (const [tKey, tValue] of Object.entries(target)) {
          if (!(tKey in out)) out[tKey] = tValue;
        }
      }
    }
  }
  const base = out ?? rec;
  let changed = out != null;
  const next: Record<string, unknown> = { ...base };
  for (const [key, value] of Object.entries(base)) {
    const resolvedValue = applyReferenceResolution(value, byPack, activePackId, depth + 1);
    if (resolvedValue !== value) {
      next[key] = resolvedValue;
      changed = true;
    }
  }
  return changed ? next : node;
}

/** Selects data for `activePackId` composed over its declared closure:
 * slices union-merge with the active pack's values winning, declared
 * `*_ref` fields resolve, scalar slices stay with the active pack. */
export function selectPackScopedData<T>(
  byPack: Record<string, T> | null | undefined,
  activePackId: string | null | undefined
): T | null {
  if (!byPack || typeof byPack !== "object") return null;
  const allowed = getAllowedPackIds(activePackId);
  if (allowed.length === 0) return null;
  let merged: unknown = null;
  let found = false;
  for (const id of allowed) {
    if (Object.prototype.hasOwnProperty.call(byPack, id) && byPack[id] != null) {
      merged = found ? mergeSliceValues(merged, byPack[id]) : byPack[id];
      found = true;
    }
  }
  if (!found) return null;
  return applyReferenceResolution(merged, byPack as Record<string, unknown>, activePackId, 0) as T;
}

/** Builds a strictly `pack_id`-scoped storage key so persisted UI state
 * (drill board / MMP tasks, bookmarks, filters, working state) never bleeds across packs. */
export function packStorageKey(packId: string | null | undefined, suffix: string): string {
  const norm = normalizePackKey(packId) || "unloaded";
  return `tracker-pack:${norm}:${suffix}`;
}

/** The origin-global storage keys: the storage sentinel probe, the
 * deliberate-unload marker, and the operator write token. These are
 * not pack-scoped (the sentinel and the unload marker are read
 * before any pack stands, and the token belongs to the deployment,
 * not a pack), so they stand as named constants in this key home
 * beside packStorageKey rather than as literals at their call
 * sites. */
export const SENTINEL_STORAGE_KEY = "tracker-sentinel";
export const UNLOADED_STORAGE_KEY = "tracker-unloaded";
export const WRITE_TOKEN_STORAGE_KEY = "tracker-write-token";

export function isPackLoadedMatch(
  recordPopulation: string | null | undefined,
  allowedPackIds: string[]
): boolean {
  const recNorm = normalizePackKey(recordPopulation);
  if (!recNorm || allowedPackIds.length === 0) return false;
  return allowedPackIds.includes(recNorm);
}

export function decodeBase64ToBytes(b64: string): Uint8Array {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) {
    out[i] = bin.charCodeAt(i);
  }
  return out;
}
