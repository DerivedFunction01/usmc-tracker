/** OH-03 served act layer: the performing ports for the act kinds whose
 * records and storage stood without one (lifecycle acts, queue
 * resolutions, location movements), and the serving ports for the
 * standing derivations (kit splits, programme exposure, per-location
 * levels). Every performed act is built through its domain contract in
 * workflowContracts.ts, so validation binds at performance; no act is
 * assembled in a component. */
import { useCallback, useEffect, useMemo, useState } from "react";
import { store } from "../../instance";
import {
  deriveContainerSealStanding,
  deriveKitSplits,
  deriveLocationLevels,
  deriveShortfallEvidence,
  getProgrammeExposureSummary,
  type ContainerSealStanding,
  listItemEvidenceAttachments,
  type EvidenceAttachment,
  type KitSplitSummary,
  type LocationLevel,
  type ShortfallEvidence,
} from "../../queries";
import {
  buildLifecycleActRecord,
  buildLocationMovementRecord,
  buildQueueResolutionAct,
} from "../../domain/governance/workflowContracts";
import type {
  LifecycleActKind,
  LifecycleActRecord,
  LocationMovementRecord,
  ProgrammeExposureSummary,
  QueueResolutionAct,
} from "../../waveA/types";
import {
  appendLocationMovement,
  getActiveOperatorId,
  listLifecycleActs,
  listLocationMovements,
  listQueueResolutions,
  putLifecycleAct,
  putQueueResolution,
} from "../../waveA/waveAStateAdapter";
import { useStoreVersion } from "../store/useStoreSubscription";

function makeActId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `${prefix}-${Date.now().toString(36).toUpperCase()}-${rand}`;
}

export interface LifecycleActsPort {
  ready: boolean;
  acts: LifecycleActRecord[];
  perform: (
    kind: LifecycleActKind,
    note: string,
    opts?: {
      targetItemId?: string | null;
      calibrationDueIso?: string | null;
      fodCount?: number | null;
      meterReading?: number | null;
    }
  ) => Promise<LifecycleActRecord>;
  reload: () => Promise<void>;
}

export function useLifecycleActs(itemId: string | null): LifecycleActsPort {
  const version = useStoreVersion();
  const packId = store.manifest?.pack_id ?? "";
  const [acts, setActs] = useState<LifecycleActRecord[]>([]);

  const reload = useCallback(async () => {
    if (!packId || !itemId) {
      setActs([]);
      return;
    }
    const all = await listLifecycleActs(packId);
    setActs(
      all
        .filter((a) => a.itemId === itemId)
        .sort((a, b) => b.recordedAtIso.localeCompare(a.recordedAtIso))
    );
  }, [packId, itemId]);

  useEffect(() => {
    void reload();
  }, [reload, version]);

  const perform = useCallback(
    async (
      kind: LifecycleActKind,
      note: string,
      opts?: {
        targetItemId?: string | null;
        calibrationDueIso?: string | null;
        fodCount?: number | null;
        meterReading?: number | null;
      }
    ) => {
      if (!packId || !itemId) {
        throw new Error("Lifecycle act failed: no pack or item stands selected.");
      }
      const rec = buildLifecycleActRecord({
        actId: makeActId("LCA"),
        packSha256: packId,
        itemId,
        kind,
        author: getActiveOperatorId(packId),
        note,
        targetItemId: opts?.targetItemId ?? null,
        calibrationDueIso: opts?.calibrationDueIso ?? null,
        fodCount: opts?.fodCount ?? null,
        meterReading: opts?.meterReading ?? null,
      });
      await putLifecycleAct(rec);
      await reload();
      return rec;
    },
    [packId, itemId, reload]
  );

  return { ready: Boolean(packId && itemId), acts, perform, reload };
}

export interface ItemMovementsPort {
  ready: boolean;
  movements: LocationMovementRecord[];
  perform: (
    fromLocationId: string | null,
    toLocationId: string,
    reason: string
  ) => Promise<LocationMovementRecord>;
  reload: () => Promise<void>;
}

export function useItemMovements(itemId: string | null): ItemMovementsPort {
  const version = useStoreVersion();
  const packId = store.manifest?.pack_id ?? "";
  const [movements, setMovements] = useState<LocationMovementRecord[]>([]);

  const reload = useCallback(async () => {
    if (!packId || !itemId) {
      setMovements([]);
      return;
    }
    const all = await listLocationMovements(packId);
    setMovements(
      all
        .filter((m) => m.itemId === itemId)
        .sort((a, b) => b.recordedAtIso.localeCompare(a.recordedAtIso))
    );
  }, [packId, itemId]);

  useEffect(() => {
    void reload();
  }, [reload, version]);

  const perform = useCallback(
    async (fromLocationId: string | null, toLocationId: string, reason: string) => {
      if (!packId || !itemId) {
        throw new Error("Movement failed: no pack or item stands selected.");
      }
      const rec = buildLocationMovementRecord({
        movementId: makeActId("MOV"),
        packSha256: packId,
        itemId,
        fromLocationId,
        toLocationId,
        author: getActiveOperatorId(packId),
        reason,
      });
      await appendLocationMovement(rec);
      await reload();
      return rec;
    },
    [packId, itemId, reload]
  );

  return { ready: Boolean(packId && itemId), movements, perform, reload };
}

export interface QueueResolutionsPort {
  ready: boolean;
  resolutions: QueueResolutionAct[];
  perform: (
    queue: QueueResolutionAct["queue"],
    itemId: string,
    settledValue: string,
    note?: string
  ) => Promise<QueueResolutionAct>;
  reload: () => Promise<void>;
}

export function useQueueResolutions(): QueueResolutionsPort {
  const version = useStoreVersion();
  const packId = store.manifest?.pack_id ?? "";
  const [resolutions, setResolutions] = useState<QueueResolutionAct[]>([]);

  const reload = useCallback(async () => {
    if (!packId) {
      setResolutions([]);
      return;
    }
    const all = await listQueueResolutions(packId);
    setResolutions(
      [...all].sort((a, b) => b.settledAtIso.localeCompare(a.settledAtIso))
    );
  }, [packId]);

  useEffect(() => {
    void reload();
  }, [reload, version]);

  const perform = useCallback(
    async (
      queue: QueueResolutionAct["queue"],
      itemId: string,
      settledValue: string,
      note = ""
    ) => {
      if (!packId) {
        throw new Error("Queue resolution failed: no pack stands loaded.");
      }
      const rec = buildQueueResolutionAct({
        resolutionId: makeActId("QRA"),
        packSha256: packId,
        itemId,
        queue,
        settledValue,
        settledBy: getActiveOperatorId(packId),
        note,
      });
      await putQueueResolution(rec);
      await reload();
      return rec;
    },
    [packId, reload]
  );

  return { ready: Boolean(packId), resolutions, perform, reload };
}

export function useKitSplits(): KitSplitSummary[] {
  const version = useStoreVersion();
  const db = store.db;
  return useMemo(() => {
    void version;
    if (!db) return [];
    return deriveKitSplits(db);
  }, [db, version]);
}

export function useProgrammeExposure(): ProgrammeExposureSummary | null {
  const version = useStoreVersion();
  const db = store.db;
  return useMemo(() => {
    void version;
    if (!db) return null;
    return getProgrammeExposureSummary(db);
  }, [db, version]);
}

export function useContainerSealStanding(locationId: string | null): ContainerSealStanding | null {
  const version = useStoreVersion();
  const db = store.db;
  return useMemo(() => {
    void version;
    if (!db || !locationId) return null;
    return deriveContainerSealStanding(db, locationId);
  }, [db, version, locationId]);
}

/** CP-23: the evidence-to-slot attachments standing on one item:
 * the evidence assets its count acts and media mappings attach to
 * the item and to the plate slot it stands in. */
export function useItemEvidence(itemId: string | null): EvidenceAttachment[] {
  const version = useStoreVersion();
  const db = store.db;
  return useMemo(() => {
    void version;
    if (!db || !itemId) return [];
    return listItemEvidenceAttachments(db, itemId);
  }, [db, version, itemId]);
}

/** CP-23: every shortfall with the slot it counts against and the
 * evidence attached to that slot. */
export function useShortfallEvidence(): ShortfallEvidence[] {
  const version = useStoreVersion();
  const db = store.db;
  return useMemo(() => {
    void version;
    if (!db) return [];
    return deriveShortfallEvidence(db);
  }, [db, version]);
}

export function useLocationLevels(): LocationLevel[] {
  const version = useStoreVersion();
  const db = store.db;
  return useMemo(() => {
    void version;
    if (!db) return [];
    return deriveLocationLevels(db);
  }, [db, version]);
}
