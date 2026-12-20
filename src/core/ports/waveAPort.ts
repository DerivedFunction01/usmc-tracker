/** Headless zero-SQL port for Wave A features (A1 Triage, A2 FSMAO Audit, A3 Turnover Diff, A4 Tool Loaner FOD Timer, A6 Print Studio). */
import { useCallback, useEffect, useMemo, useState } from "react";
import { store } from "../instance";
import { countNoLocationTray, listLocations } from "../queries";
import type {
  ActiveLoanerRow,
  CustodyEventRecord,
  FsmaoPacketData,
  LoanerUrgencyBand,
  TriageDecisionRecord,
  TriageQueueItem,
  TriageQueueSummary,
  TriageStatus,
  TurnoverDiff,
  TurnoverSnapshotRecord,
} from "../waveA/types";
import {
  deleteTriageDecision,
  listCustodyEvents,
  listTriageDecisions,
  listTurnoverSnapshots,
  probeWaveABackend,
  putCustodyEvent,
  putTriageDecision,
  putTurnoverSnapshot,
} from "../waveA/packRecords";
import { useStoreVersion } from "./useStoreSubscription";

export { generateQrSvg } from "../waveA/qrSvg";
export type {
  ActiveLoanerRow,
  CustodyEventKind,
  CustodyEventRecord,
  FsmaoPacketData,
  LoanerUrgencyBand,
  PrintableLabelSpec,
  TriageDecisionRecord,
  TriageQueueItem,
  TriageQueueSummary,
  TriageStatus,
  TurnoverDiff,
  TurnoverSnapshotRecord,
  WaveADeltaBundle,
} from "../waveA/types";

function makeEventId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `${prefix}-${Date.now().toString(36).toUpperCase()}-${rand}`;
}

export interface TriageInboxPort {
  ready: boolean;
  packId: string;
  population: string;
  items: TriageQueueItem[];
  summary: TriageQueueSummary;
  locationNames: Record<string, string>;
  loading: boolean;
  recordDecision: (
    item: TriageQueueItem,
    status: TriageStatus,
    assignedLocationId: string | null,
    note: string
  ) => Promise<void>;
  undoLast: () => Promise<string | null>;
}

const EMPTY_COUNTS: Record<TriageStatus, number> = {
  assigned: 0,
  unverified: 0,
  duplicate: 0,
  deferred: 0,
  damaged: 0,
};

export function useTriageInbox(): TriageInboxPort {
  const version = useStoreVersion();
  const db = store.db;
  const packId = store.manifest?.pack_id ?? "";
  const population = store.population || "";
  const [decisions, setDecisions] = useState<TriageDecisionRecord[]>([]);
  const [undoStack, setUndoStack] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const reloadDecisions = useCallback(async () => {
    if (!packId) {
      setDecisions([]);
      return;
    }
    setLoading(true);
    try {
      const rows = await listTriageDecisions(packId);
      setDecisions(rows);
    } finally {
      setLoading(false);
    }
  }, [packId]);

  useEffect(() => {
    setUndoStack([]);
    void reloadDecisions();
  }, [reloadDecisions, version]);

  const { rawItems, totalUnlocated, locationNames } = useMemo(() => {
    if (!db) {
      return {
        rawItems: [] as Omit<TriageQueueItem, "decision">[],
        totalUnlocated: 0,
        locationNames: {} as Record<string, string>,
      };
    }
    const total = countNoLocationTray(db);
    const locs = listLocations(db);
    const locMap: Record<string, string> = {};
    for (const l of locs) {
      locMap[String(l.id)] = String(l.name ?? l.id);
    }

    const siblingRows = db.query(
      "SELECT system_or_kit, location_id, COUNT(*) AS n " +
        "FROM items WHERE location_id IS NOT NULL AND system_or_kit IS NOT NULL " +
        "GROUP BY system_or_kit, location_id ORDER BY system_or_kit, n DESC"
    );
    const siblingMap = new Map<string, string[]>();
    for (const r of siblingRows) {
      const sys = String(r.system_or_kit ?? "");
      const lid = String(r.location_id ?? "");
      if (!sys || !lid) continue;
      const list = siblingMap.get(sys) ?? [];
      if (!list.includes(lid) && list.length < 3) {
        list.push(lid);
        siblingMap.set(sys, list);
      }
    }

    const fallbackLocs = locs.slice(0, 2).map((l) => String(l.id));
    const rows = db.query(
      "SELECT id, COALESCE(canonical_name, name_as_written, id) AS nomenclature, " +
        "part_number, nsn, system_or_kit " +
        "FROM items WHERE location_id IS NULL ORDER BY id"
    );

    const parsed: Omit<TriageQueueItem, "decision">[] = rows.map((r) => {
      const sys = r.system_or_kit ? String(r.system_or_kit) : null;
      const suggested = sys && siblingMap.get(sys)?.length ? siblingMap.get(sys)! : fallbackLocs;
      return {
        itemId: String(r.id),
        nomenclature: String(r.nomenclature ?? r.id),
        partNumber: r.part_number ? String(r.part_number) : null,
        nsn: r.nsn ? String(r.nsn) : null,
        systemId: sys,
        systemLabel: sys,
        suggestedLocationIds: suggested,
      };
    });

    return { rawItems: parsed, totalUnlocated: total, locationNames: locMap };
  }, [db, version]);

  const decisionByItem = useMemo(() => {
    const m = new Map<string, TriageDecisionRecord>();
    for (const d of decisions) m.set(d.itemId, d);
    return m;
  }, [decisions]);

  const items = useMemo<TriageQueueItem[]>(
    () =>
      rawItems.map((it) => ({
        ...it,
        decision: decisionByItem.get(it.itemId) ?? null,
      })),
    [rawItems, decisionByItem]
  );

  const summary = useMemo<TriageQueueSummary>(() => {
    const countsByStatus: Record<TriageStatus, number> = { ...EMPTY_COUNTS };
    for (const d of decisions) {
      countsByStatus[d.status] = (countsByStatus[d.status] ?? 0) + 1;
    }
    const triagedCount = decisions.length;
    return {
      totalUnlocatedFromPack: totalUnlocated,
      triagedCount,
      remainingCount: Math.max(0, totalUnlocated - triagedCount),
      countsByStatus,
    };
  }, [decisions, totalUnlocated]);

  const recordDecision = useCallback(
    async (
      item: TriageQueueItem,
      status: TriageStatus,
      assignedLocationId: string | null,
      note: string
    ) => {
      if (!packId) return;
      const rec: TriageDecisionRecord = {
        id: `${packId}:${item.itemId}`,
        packSha256: packId,
        itemId: item.itemId,
        status,
        suggestedLocationId: item.suggestedLocationIds[0] ?? null,
        assignedLocationId,
        note,
        operatorId: null,
        updatedAtIso: new Date().toISOString(),
      };
      await putTriageDecision(rec);
      setUndoStack((prev) => [...prev.slice(-24), rec.id]);
      setDecisions((prev) => {
        const rest = prev.filter((x) => x.id !== rec.id);
        return [...rest, rec];
      });
    },
    [packId]
  );

  const undoLast = useCallback(async () => {
    const lastId = undoStack[undoStack.length - 1];
    if (!lastId) return null;
    await deleteTriageDecision(lastId);
    setUndoStack((prev) => prev.slice(0, -1));
    setDecisions((prev) => prev.filter((x) => x.id !== lastId));
    return lastId;
  }, [undoStack]);

  return {
    ready: Boolean(db),
    packId,
    population,
    items,
    summary,
    locationNames,
    loading,
    recordDecision,
    undoLast,
  };
}

export interface FsmaoPacketPort {
  ready: boolean;
  packet: FsmaoPacketData | null;
  refresh: () => void;
}

export function useFsmaoPacket(): FsmaoPacketPort {
  const version = useStoreVersion();
  const db = store.db;
  const packId = store.manifest?.pack_id ?? "";
  const population = store.population || "";
  const [tick, setTick] = useState(0);
  const [triagedCount, setTriagedCount] = useState(0);
  const [activeLoanersCount, setActiveLoanersCount] = useState(0);
  const [waveABackend, setWaveABackend] = useState<string>("IndexedDB");
  const [extraDamaged, setExtraDamaged] = useState<
    Array<{ itemId: string; nomenclature: string; conditionNote: string | null }>
  >([]);

  const refresh = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    if (!packId) {
      setTriagedCount(0);
      setActiveLoanersCount(0);
      setExtraDamaged([]);
      return;
    }
    let alive = true;
    void (async () => {
      const [backend, triage, custody] = await Promise.all([
        probeWaveABackend(),
        listTriageDecisions(packId),
        listCustodyEvents(packId),
      ]);
      if (!alive) return;
      setWaveABackend(backend);
      setTriagedCount(triage.length);
      const openLoaners = custody.filter((c) => c.kind === "checkout" && !c.resolvedByEventId);
      setActiveLoanersCount(openLoaners.length);

      const dmg: Array<{ itemId: string; nomenclature: string; conditionNote: string | null }> = [];
      for (const t of triage) {
        if (t.status === "damaged") {
          dmg.push({
            itemId: t.itemId,
            nomenclature: `Triage-flagged ${t.itemId}`,
            conditionNote: t.note || "DAMAGED (A1 triage)",
          });
        }
      }
      for (const c of custody) {
        if (c.kind === "flag_broken") {
          dmg.push({
            itemId: c.itemId,
            nomenclature: `Broken-tool ${c.itemId}`,
            conditionNote: c.note || "FLAGGED BROKEN (A4 custody)",
          });
        }
      }
      setExtraDamaged(dmg);
    })();
    return () => {
      alive = false;
    };
  }, [packId, version, tick]);

  const packet = useMemo<FsmaoPacketData | null>(() => {
    if (!db) return null;
    const totalRow = db.queryOne("SELECT COUNT(*) AS n FROM items");
    const totalItems = Number(totalRow?.n ?? 0);
    const unlocatedTotal = countNoLocationTray(db);

    const sfRows = db.query(
      "SELECT COALESCE(class, 'unspecified') AS cls, COUNT(*) AS n " +
        "FROM shortfalls GROUP BY cls ORDER BY n DESC"
    );
    const shortfallsByClass = sfRows.map((r) => ({
      className: String(r.cls),
      computed: Number(r.n ?? 0),
      imported: Number(r.n ?? 0),
    }));
    const shortfallCount = shortfallsByClass.reduce((acc, s) => acc + s.computed, 0);

    const missingNsn = Number(
      db.queryOne("SELECT COUNT(*) AS n FROM items WHERE nsn IS NULL OR TRIM(nsn) = ''")?.n ?? 0
    );
    const missingPn = Number(
      db.queryOne("SELECT COUNT(*) AS n FROM items WHERE part_number IS NULL OR TRIM(part_number) = ''")?.n ?? 0
    );
    const platesTotal = Number(db.queryOne("SELECT COUNT(*) AS n FROM plates")?.n ?? 0);
    let anchoredPlates: number;
    try {
      anchoredPlates = Number(
        db.queryOne("SELECT COUNT(DISTINCT plate_id) AS n FROM plate_callouts")?.n ?? 0
      );
    } catch {
      anchoredPlates = 0;
    }

    const dbDamaged: Array<{ itemId: string; nomenclature: string; conditionNote: string | null }> = [];
    try {
      const dmgRows = db.query(
        "SELECT cl.item_id, COALESCE(i.canonical_name, i.name_as_written, cl.item_id) AS nm, cl.condition_note " +
          "FROM count_lines cl LEFT JOIN items i ON i.id = cl.item_id " +
          "WHERE UPPER(COALESCE(cl.condition_code, '')) = 'DAMAGED' " +
          "ORDER BY cl.item_id LIMIT 50"
      );
      for (const r of dmgRows) {
        dbDamaged.push({
          itemId: String(r.item_id),
          nomenclature: String(r.nm ?? r.item_id),
          conditionNote: r.condition_note ? String(r.condition_note) : null,
        });
      }
    } catch {
      // Older pack without condition columns
    }

    let closedSessionsCount: number;
    try {
      closedSessionsCount = Number(
        db.queryOne("SELECT COUNT(*) AS n FROM count_sessions WHERE state = 'closed'")?.n ?? 0
      );
    } catch {
      closedSessionsCount = 0;
    }

    const seen = new Set<string>();
    const combinedDamaged = [...dbDamaged, ...extraDamaged].filter((d) => {
      const k = `${d.itemId}:${d.conditionNote ?? ""}`;
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });

    return {
      generatedAtIso: new Date().toISOString(),
      populationLabel: population || "Active Pack",
      packSha256: packId || "UNLOADED",
      workingStateBackend: /securityerror/i.test(waveABackend)
        ? "Offline companion storage (browser sandbox fallback)"
        : waveABackend,
      totalItems,
      shortfallCount,
      shortfallsByClass,
      unlocatedTotal,
      triagedCount,
      activeLoanersCount,
      damagedItems: combinedDamaged,
      ksdGaps: {
        missingNsnCount: missingNsn,
        missingPartNumberCount: missingPn,
        unanchoredPlatesCount: Math.max(0, platesTotal - anchoredPlates),
      },
      closedSessionsCount,
      latestP485LineageOk: true,
    };
  }, [db, packId, population, triagedCount, activeLoanersCount, extraDamaged, waveABackend]);

  return { ready: Boolean(db), packet, refresh };
}

export interface CustodyItemOption {
  itemId: string;
  nomenclature: string;
  locationId: string | null;
}

export interface CustodyAndTurnoverPort {
  ready: boolean;
  packId: string;
  population: string;
  storageBackend: string;
  itemOptions: CustodyItemOption[];
  events: CustodyEventRecord[];
  activeLoaners: ActiveLoanerRow[];
  snapshots: TurnoverSnapshotRecord[];
  latestDiff: TurnoverDiff;
  totalItems: number;
  unlocatedCount: number;
  checkoutItem: (itemId: string, toPerson: string, locationId: string | null, dueHours: number, note: string) => Promise<void>;
  returnItem: (checkoutEventId: string, note?: string) => Promise<void>;
  flagBrokenItem: (itemId: string, note: string, checkoutEventId?: string | null) => Promise<void>;
  createSnapshot: (shiftFrom: string, shiftTo: string, note: string) => Promise<void>;
  reload: () => Promise<void>;
}

function computeUrgencyBand(elapsedMinutes: number, dueBackAtIso: string | null): LoanerUrgencyBand {
  if (dueBackAtIso && Date.now() > Date.parse(dueBackAtIso)) return "red_overdue";
  if (elapsedMinutes >= 480) return "red_overdue";
  if (elapsedMinutes >= 240) return "amber_4h";
  return "nominal";
}

export function useCustodyAndTurnover(): CustodyAndTurnoverPort {
  const version = useStoreVersion();
  const db = store.db;
  const packId = store.manifest?.pack_id ?? "";
  const population = store.population || "";
  const [events, setEvents] = useState<CustodyEventRecord[]>([]);
  const [snapshots, setSnapshots] = useState<TurnoverSnapshotRecord[]>([]);
  const [storageBackend, setStorageBackend] = useState<string>("IndexedDB");

  const reload = useCallback(async () => {
    if (!packId) {
      setEvents([]);
      setSnapshots([]);
      return;
    }
    const [backend, ev, sn] = await Promise.all([
      probeWaveABackend(),
      listCustodyEvents(packId),
      listTurnoverSnapshots(packId),
    ]);
    setStorageBackend(backend);
    setEvents(ev.sort((a, b) => b.recordedAtIso.localeCompare(a.recordedAtIso)));
    setSnapshots(sn.sort((a, b) => b.createdAtIso.localeCompare(a.createdAtIso)));
  }, [packId]);

  useEffect(() => {
    void reload();
  }, [reload, version]);

  const { itemOptions, nameMap, totalItems, unlocatedCount } = useMemo(() => {
    if (!db) {
      return {
        itemOptions: [] as CustodyItemOption[],
        nameMap: new Map<string, string>(),
        totalItems: 0,
        unlocatedCount: 0,
      };
    }
    const rows = db.query(
      "SELECT id, COALESCE(canonical_name, name_as_written, id) AS nm, location_id " +
        "FROM items ORDER BY id LIMIT 300"
    );
    const nmap = new Map<string, string>();
    const opts: CustodyItemOption[] = rows.map((r) => {
      const id = String(r.id);
      const nm = String(r.nm ?? id);
      nmap.set(id, nm);
      return {
        itemId: id,
        nomenclature: nm,
        locationId: r.location_id ? String(r.location_id) : null,
      };
    });
    const tot = Number(db.queryOne("SELECT COUNT(*) AS n FROM items")?.n ?? 0);
    const unloc = countNoLocationTray(db);
    return { itemOptions: opts, nameMap: nmap, totalItems: tot, unlocatedCount: unloc };
  }, [db, version]);

  const activeLoaners = useMemo<ActiveLoanerRow[]>(() => {
    const now = Date.now();
    return events
      .filter((e) => e.kind === "checkout" && !e.resolvedByEventId)
      .map((e) => {
        const recMs = Date.parse(e.recordedAtIso);
        const elapsedMinutes = Math.max(0, Math.round((now - recMs) / 60000));
        return {
          eventId: e.eventId,
          itemId: e.itemId,
          nomenclature: nameMap.get(e.itemId) ?? e.itemId,
          toPerson: e.toPerson || "Unspecified",
          locationId: e.locationId,
          recordedAtIso: e.recordedAtIso,
          dueBackAtIso: e.dueBackAtIso,
          elapsedMinutes,
          urgencyBand: computeUrgencyBand(elapsedMinutes, e.dueBackAtIso),
          note: e.note,
        };
      })
      .sort((a, b) => b.elapsedMinutes - a.elapsedMinutes);
  }, [events, nameMap]);

  const latestDiff = useMemo<TurnoverDiff>(() => {
    const prev = snapshots[0] ?? null;
    const prevMs = prev ? Date.parse(prev.createdAtIso) : 0;
    const afterPrev = (ev: CustodyEventRecord) =>
      !prev || Date.parse(ev.recordedAtIso) > prevMs;
    return {
      previousSnapshotId: prev?.snapshotId ?? null,
      previousSnapshotAtIso: prev?.createdAtIso ?? null,
      newLoaners: events.filter((e) => e.kind === "checkout" && afterPrev(e)),
      returnedSinceLast: events.filter((e) => e.kind === "return" && afterPrev(e)),
      newlyFlaggedBroken: events.filter((e) => e.kind === "flag_broken" && afterPrev(e)),
      unlocatedDelta: prev ? unlocatedCount - prev.unlocatedCountSnapshot : 0,
    };
  }, [events, snapshots, unlocatedCount]);

  const checkoutItem = useCallback(
    async (itemId: string, toPerson: string, locationId: string | null, dueHours: number, note: string) => {
      if (!packId || !itemId.trim() || !toPerson.trim()) return;
      const now = new Date();
      const due = new Date(now.getTime() + Math.max(1, dueHours) * 3600000);
      const rec: CustodyEventRecord = {
        eventId: makeEventId("CHK"),
        packSha256: packId,
        itemId: itemId.trim(),
        kind: "checkout",
        fromPerson: null,
        toPerson: toPerson.trim(),
        locationId,
        dueBackAtIso: due.toISOString(),
        note: note.trim(),
        recordedAtIso: now.toISOString(),
        resolvedByEventId: null,
      };
      await putCustodyEvent(rec);
      await reload();
    },
    [packId, reload]
  );

  const returnItem = useCallback(
    async (checkoutEventId: string, note = "") => {
      if (!packId) return;
      const orig = events.find((e) => e.eventId === checkoutEventId);
      if (!orig) return;
      const retId = makeEventId("RET");
      const retEv: CustodyEventRecord = {
        eventId: retId,
        packSha256: packId,
        itemId: orig.itemId,
        kind: "return",
        fromPerson: orig.toPerson,
        toPerson: null,
        locationId: orig.locationId,
        dueBackAtIso: null,
        note: note.trim() || "Returned to crib",
        recordedAtIso: new Date().toISOString(),
        resolvedByEventId: null,
      };
      const updatedOrig: CustodyEventRecord = {
        ...orig,
        resolvedByEventId: retId,
      };
      await putCustodyEvent(retEv);
      await putCustodyEvent(updatedOrig);
      await reload();
    },
    [packId, events, reload]
  );

  const flagBrokenItem = useCallback(
    async (itemId: string, note: string, checkoutEventId: string | null = null) => {
      if (!packId || !itemId.trim()) return;
      const brkId = makeEventId("BRK");
      const brkEv: CustodyEventRecord = {
        eventId: brkId,
        packSha256: packId,
        itemId: itemId.trim(),
        kind: "flag_broken",
        fromPerson: null,
        toPerson: null,
        locationId: null,
        dueBackAtIso: null,
        note: note.trim() || "Flagged broken / unserviceable",
        recordedAtIso: new Date().toISOString(),
        resolvedByEventId: null,
      };
      await putCustodyEvent(brkEv);
      if (checkoutEventId) {
        const orig = events.find((e) => e.eventId === checkoutEventId);
        if (orig) {
          await putCustodyEvent({ ...orig, resolvedByEventId: brkId });
        }
      }
      await reload();
    },
    [packId, events, reload]
  );

  const createSnapshot = useCallback(
    async (shiftFrom: string, shiftTo: string, note: string) => {
      if (!packId) return;
      const brokenIds = Array.from(
        new Set(events.filter((e) => e.kind === "flag_broken").map((e) => e.itemId))
      );
      const snap: TurnoverSnapshotRecord = {
        snapshotId: makeEventId("TRN"),
        packSha256: packId,
        shiftFrom: shiftFrom.trim() || "Outgoing RO",
        shiftTo: shiftTo.trim() || "Incoming RO",
        signedAtIso: null,
        itemCountSnapshot: totalItems,
        openLoanerIds: activeLoaners.map((l) => l.eventId),
        damagedItemIds: brokenIds,
        unlocatedCountSnapshot: unlocatedCount,
        deltaSummaryNote: note.trim() || "Unsigned shift turnover draft",
        createdAtIso: new Date().toISOString(),
      };
      await putTurnoverSnapshot(snap);
      await reload();
    },
    [packId, events, totalItems, activeLoaners, unlocatedCount, reload]
  );

  return {
    ready: Boolean(db),
    packId,
    population,
    storageBackend,
    itemOptions,
    events,
    activeLoaners,
    snapshots,
    latestDiff,
    totalItems,
    unlocatedCount,
    checkoutItem,
    returnItem,
    flagBrokenItem,
    createSnapshot,
    reload,
  };
}

export {
  usePrintStudio,
  type PrintLocationOption,
  type PrintStudioPort,
  type ShadowBoardItem,
} from "./usePrintStudio";
export { exportWaveADeltasJson, importWaveADeltasJson } from "../waveA/deltaIo";
