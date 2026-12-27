/* Persistence machinery contracts: tombstone records for removed
 * assets (CP-27), session-supplied identity and act signatures
 * (CP-32), tombstone merge semantics for sync (CP-31), and the
 * served AI-assist standing (CP-33). Pure domain forms: every
 * derivation the surfaces consume stands here, served ready. */

/* ------------------------- Identity (CP-32) ------------------------ */

/** The session's identity, supplied once by the identity port.
 * Act signatures are built from this object alone: no call site
 * passes authorship as a free-text argument. */
export interface SessionIdentity {
  id: string;
  label: string;
  role: string;
}

export interface ActSignature {
  actorId: string;
  actorLabel: string;
  actorRole: string;
  at: string;
}

/** Stamp an act at write time from the session identity (the C2
 * stamp-at-write form). The stamp is the only authorship a record,
 * manifest, or print field carries. */
export function stampAct(identity: SessionIdentity, at: string): ActSignature {
  if (!identity.id || !identity.label) {
    throw new Error("act stamp requires a session identity with id and label");
  }
  return {
    actorId: identity.id,
    actorLabel: identity.label,
    actorRole: identity.role,
    at,
  };
}

/** The one-line authorship a manifest or print field displays,
 * derived from the stamp, never stored as separate free text. */
export function signatureLine(signature: ActSignature): string {
  return `${signature.actorLabel} (${signature.actorRole})`;
}

/* ------------------------ Tombstones (CP-27) ----------------------- */

export interface TombstoneRecord {
  schema: "tracker-tombstone-v1";
  assetId: string;
  storageKey: string;
  /** Content address of the removed payload, as it stood at
   * removal: the tombstone proves what was removed. */
  sha256: string;
  byteSize: number;
  removedAt: string;
  removedBy: ActSignature;
  reason: string;
}

export interface RemovableAsset {
  id: string;
  storageKey: string;
  sha256: string;
  byteSize: number;
}

export function createTombstone(
  asset: RemovableAsset,
  removedBy: ActSignature,
  reason: string,
): TombstoneRecord {
  if (!asset.id || !asset.sha256) {
    throw new Error("a tombstone requires the removed asset's id and content hash");
  }
  return {
    schema: "tracker-tombstone-v1",
    assetId: asset.id,
    storageKey: asset.storageKey,
    sha256: asset.sha256,
    byteSize: asset.byteSize,
    removedAt: removedBy.at,
    removedBy,
    reason,
  };
}

export function tombstonedIds(tombstones: readonly TombstoneRecord[]): Set<string> {
  return new Set(tombstones.map((t) => t.assetId));
}

/** Live assets only: a tombstoned asset stands removed on every
 * face, whatever population a pack or snapshot still carries. */
export function liveAssets<T extends { id: string }>(
  assets: readonly T[],
  tombstones: readonly TombstoneRecord[],
): T[] {
  const dead = tombstonedIds(tombstones);
  return assets.filter((a) => !dead.has(a.id));
}

/** Sync merge (CP-31): tombstones union by asset and never
 * resurrect. On a duplicate asset the later removal stands, so a
 * stale peer cannot revive a payload a fresher peer removed. */
export function mergeTombstones(
  standing: readonly TombstoneRecord[],
  incoming: readonly TombstoneRecord[],
): TombstoneRecord[] {
  const byId = new Map<string, TombstoneRecord>();
  for (const t of [...standing, ...incoming]) {
    const held = byId.get(t.assetId);
    if (!held || t.removedAt > held.removedAt) byId.set(t.assetId, t);
  }
  return [...byId.values()].sort((a, b) => a.assetId.localeCompare(b.assetId));
}

/* ----------------------- AI assist (CP-33) ------------------------- */

export interface AiAssistStanding {
  state: "off" | "ready";
  label: string;
  /** The consuming surface renders from this standing alone. */
  canRequest: boolean;
}

/** The served standing of the AI assist seam: zero-AI by default
 * (EAFG-009), ready only where the adapter stands enabled. */
export function aiAssistStanding(input: {
  enabled: boolean;
  mode: "copy-external-prompt" | "byok-proxy";
}): AiAssistStanding {
  if (!input.enabled) {
    return { state: "off", label: "AI assist off", canRequest: false };
  }
  return {
    state: "ready",
    label: input.mode === "byok-proxy" ? "AI assist ready (own key)" : "AI assist ready (copy prompt)",
    canRequest: true,
  };
}
