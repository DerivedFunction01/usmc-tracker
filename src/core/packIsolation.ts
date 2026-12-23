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

/** Selects data strictly for `activePackId` (or an explicitly declared `extends`/`mounts`
 * dependency). Never falls back to another peer pack or first entry in the map. */
export function selectPackScopedData<T>(
  byPack: Record<string, T> | null | undefined,
  activePackId: string | null | undefined
): T | null {
  if (!byPack || typeof byPack !== "object") return null;
  const allowed = getAllowedPackIds(activePackId);
  if (allowed.length === 0) return null;
  for (const id of allowed) {
    if (Object.prototype.hasOwnProperty.call(byPack, id) && byPack[id] != null) {
      return byPack[id];
    }
  }
  return null;
}

/** Builds a strictly `pack_id`-scoped storage key so persisted UI state
 * (drill board / MMP tasks, bookmarks, filters, working state) never bleeds across packs. */
export function packStorageKey(packId: string | null | undefined, suffix: string): string {
  const norm = normalizePackKey(packId) || "unloaded";
  return `tracker-pack:${norm}:${suffix}`;
}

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
