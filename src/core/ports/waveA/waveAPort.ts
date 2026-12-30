/** Headless zero-SQL port for Wave A features (A1 Triage, A2 FSMAO Audit, A3 Turnover Diff, A4 Tool Loaner FOD Timer, A6 Print Studio). */
import { useCallback, useEffect, useMemo, useState } from "react";
import { store } from "../../instance";
import { countNoLocationTray, guardedExpr, listLocations } from "../../queries";
import { formatDisplayDateTimeWithZone } from "../../utils/dates";
import { getPackDescriptor } from "../../packIsolation";

/** RP-181: shortfall class labels are served display-ready from this
 * layer; no surface maps a class name to its label. */
const SHORTFALL_CLASS_LABELS: Record<string, string> = {
  nominal: "Nominal",
  missing_status: "Missing Status",
  awaiting_order: "Awaiting Order",
  count_vs_design: "Count vs Design",
  shipped_zero: "Shipped Zero",
};

function shortfallClassLabel(cls: string): string {
  return SHORTFALL_CLASS_LABELS[cls] ?? cls.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}
import type {
  FsmaoPacketData,
  RequisitionState,
  TriageDecisionAct,
  TriageDecisionRecord,
  TriageQueueItem,
  TriageQueueSummary,
  TriageStatus,
} from "../../waveA/types";
import {
  appendLocationMovement,
  deleteTriageDecision,
  getActiveOperatorId,
  listCustodyEvents,
  listTriageDecisions,
  probeWaveABackend,
  putQueueResolution,
  putTriageDecision,
} from "../../waveA/waveAStateAdapter";
import {
  buildLocationMovementRecord,
  buildQueueResolutionAct,
} from "../../domain/governance/workflowContracts";
import { useStoreVersion } from "../store/useStoreSubscription";

export { generateQrSvg } from "../../waveA/qrSvg";
export type {
  ActiveLoanerRow,
  CustodyEventKind,
  CustodyEventRecord,
  DowntimeBackfitProposal,
  DowntimeClosingStanding,
  DowntimePeriodRecord,
  DowntimeRegisterLine,
  DowntimeReservedRange,
  DowntimeSeverity,
  FsmaoPacketData,
  LoanerUrgencyBand,
  TurnoverDiff,
  TurnoverSnapshotRecord,
  LifecycleActKind,
  LifecycleActRecord,
  LocationMovementRecord,
  PrintableLabelSpec,
  ProgrammeExposureSummary,
  ProgrammeLinkageStatus,
  QueueResolutionAct,
  DecisionActKind,
  DecisionActRecord,
  RequisitionPipelineState,
  RequisitionRecord,
  RequisitionState,
  TriageDecisionAct,
  TriageDecisionRecord,
  TriageQueueItem,
  TriageQueueSummary,
  TriageStatus,
  WaveADeltaBundle,
  WaveAState,
} from "../../waveA/types";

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
    note: string,
    meta?: {
      operatorId?: string;
      decisionAct?: TriageDecisionAct;
      requisitionId?: string | null;
      requisitionState?: RequisitionState | null;
    }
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

    const itemCols = new Set<string>();
    const infoRows = db.query("PRAGMA table_info(items)");
    for (const r of infoRows) {
      if (r.name) itemCols.add(String(r.name));
    }
    const hasSys = itemCols.has("system_or_kit");

    const siblingMap = new Map<string, string[]>();
    if (hasSys) {
      const siblingRows = db.query(
        "SELECT system_or_kit, location_id, COUNT(*) AS n " +
          "FROM items WHERE location_id IS NOT NULL AND system_or_kit IS NOT NULL " +
          "GROUP BY system_or_kit, location_id ORDER BY system_or_kit, n DESC"
      );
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
    }

    const fallbackLocs = locs.slice(0, 2).map((l) => String(l.id));
    const pnExpr = guardedExpr(itemCols, "", "part_number");
    const nsnExpr = guardedExpr(itemCols, "", "nsn");
    const sysExpr = guardedExpr(itemCols, "", "system_or_kit");
    const rows = db.query(
      `SELECT id, COALESCE(canonical_name, name_as_written, id) AS nomenclature, ` +
        `${pnExpr}, ${nsnExpr}, ${sysExpr} ` +
        `FROM items WHERE location_id IS NULL ORDER BY id`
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
      note: string,
      meta?: {
        operatorId?: string;
        decisionAct?: TriageDecisionAct;
        requisitionId?: string | null;
        requisitionState?: RequisitionState | null;
      }
    ) => {
      if (!packId) return;
      const resolvedOperator = meta?.operatorId?.trim() || getActiveOperatorId(packId);
      const defaultAct: TriageDecisionAct =
        status === "assigned"
          ? "accept"
          : status === "damaged"
            ? "flag_damaged"
            : status === "duplicate"
              ? "mark_duplicate"
              : status === "deferred"
                ? "defer"
                : "mark_unverified";
      const rec: TriageDecisionRecord = {
        id: `${packId}:${item.itemId}`,
        packSha256: packId,
        itemId: item.itemId,
        status,
        suggestedLocationId: item.suggestedLocationIds[0] ?? null,
        assignedLocationId,
        note,
        operatorId: resolvedOperator,
        updatedAtIso: new Date().toISOString(),
        decisionAct: meta?.decisionAct ?? defaultAct,
        requisitionId: meta?.requisitionId ?? null,
        requisitionState: meta?.requisitionState ?? null,
        servedBy: resolvedOperator,
      };
      await putTriageDecision(rec);
      // OH-03 (CB-SF7 / CB-SF10): a decision that assigns a location is
      // the standing location-changing act; it settles the location
      // queue and writes the append-only movement record in the same
      // performance, each built through its domain contract.
      if (status === "assigned" && assignedLocationId) {
        const stamp = Date.now().toString(36).toUpperCase();
        const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
        await putQueueResolution(
          buildQueueResolutionAct({
            resolutionId: `QRA-${stamp}-${rand}`,
            packSha256: packId,
            itemId: item.itemId,
            queue: "location",
            settledValue: assignedLocationId,
            settledBy: resolvedOperator,
            note,
          })
        );
        await appendLocationMovement(
          buildLocationMovementRecord({
            movementId: `MOV-${stamp}-${rand}`,
            packSha256: packId,
            itemId: item.itemId,
            fromLocationId: null,
            toLocationId: assignedLocationId,
            author: resolvedOperator,
            reason: "Triage assignment",
          })
        );
      }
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
    if (!lastId || !packId) return null;
    await deleteTriageDecision(packId, lastId);
    setUndoStack((prev) => prev.slice(0, -1));
    setDecisions((prev) => prev.filter((x) => x.id !== lastId));
    return lastId;
  }, [packId, undoStack]);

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
  const [waveABackend, setWaveABackend] = useState<string>("StorageAdapter");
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
        probeWaveABackend(packId),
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

    const tables = new Set<string>(
      db.query("SELECT name FROM sqlite_master WHERE type = 'table'").map((r) => String(r.name ?? ""))
    );
    const colsOf = (tableName: string): Set<string> => {
      if (!tables.has(tableName)) return new Set<string>();
      const set = new Set<string>();
      for (const r of db.query(`PRAGMA table_info(${tableName})`)) {
        if (r.name) set.add(String(r.name));
      }
      return set;
    };

    const itemCols = colsOf("items");
    const sfCols = colsOf("shortfalls");
    const sfCol = sfCols.has("shortfall_class")
      ? "shortfall_class"
      : sfCols.has("class")
        ? "class"
        : null;
    const sfRows = tables.has("shortfalls")
      ? sfCol
        ? db.query(
            `SELECT COALESCE(${sfCol}, 'unspecified') AS cls, COUNT(*) AS n ` +
              `FROM shortfalls GROUP BY cls ORDER BY n DESC`
          )
        : db.query("SELECT 'unspecified' AS cls, COUNT(*) AS n FROM shortfalls")
      : [];
    const shortfallsByClass = sfRows
      .filter((r) => Number(r.n ?? 0) > 0)
      .map((r) => ({
        className: String(r.cls),
        label: shortfallClassLabel(String(r.cls)),
        computed: Number(r.n ?? 0),
        imported: Number(r.n ?? 0),
      }));
    const shortfallCount = shortfallsByClass.reduce((acc, s) => acc + s.computed, 0);

    const missingNsn = itemCols.has("nsn")
      ? Number(db.queryOne("SELECT COUNT(*) AS n FROM items WHERE nsn IS NULL OR TRIM(nsn) = ''")?.n ?? 0)
      : totalItems;
    const missingPn = itemCols.has("part_number")
      ? Number(db.queryOne("SELECT COUNT(*) AS n FROM items WHERE part_number IS NULL OR TRIM(part_number) = ''")?.n ?? 0)
      : totalItems;
    const platesTotal = tables.has("plates")
      ? Number(db.queryOne("SELECT COUNT(*) AS n FROM plates")?.n ?? 0)
      : 0;
    const anchoredPlates = tables.has("plate_callouts")
      ? Number(db.queryOne("SELECT COUNT(DISTINCT plate_id) AS n FROM plate_callouts")?.n ?? 0)
      : 0;

    const dbDamaged: Array<{ itemId: string; nomenclature: string; conditionNote: string | null }> = [];
    const clCols = colsOf("count_lines");
    if (tables.has("count_lines") && clCols.has("condition_code")) {
      const noteExpr = guardedExpr(clCols, "cl", "condition_note");
      const dmgRows = db.query(
        `SELECT cl.item_id, COALESCE(i.canonical_name, i.name_as_written, cl.item_id) AS nm, ${noteExpr} ` +
          `FROM count_lines cl LEFT JOIN items i ON i.id = cl.item_id ` +
          `WHERE UPPER(COALESCE(cl.condition_code, '')) = 'DAMAGED' ` +
          `ORDER BY cl.item_id LIMIT 50`
      );
      for (const r of dmgRows) {
        dbDamaged.push({
          itemId: String(r.item_id),
          nomenclature: String(r.nm ?? r.item_id),
          conditionNote: r.condition_note ? String(r.condition_note) : null,
        });
      }
    }

    const csCols = colsOf("count_sessions");
    const closedSessionsCount =
      tables.has("count_sessions") && csCols.has("state")
        ? Number(db.queryOne("SELECT COUNT(*) AS n FROM count_sessions WHERE state = 'closed'")?.n ?? 0)
        : 0;

    const seen = new Set<string>();
    const combinedDamaged = [...dbDamaged, ...extraDamaged].filter((d) => {
      const k = `${d.itemId}:${d.conditionNote ?? ""}`;
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });

    const generatedAtIso = new Date().toISOString();
    return {
      generatedAtIso,
      generatedAtLabel: formatDisplayDateTimeWithZone(generatedAtIso),
      // The packet names its population by its display name, never
      // the raw pack key (RP-373).
      populationLabel:
        store.manifest?.display_name ||
        getPackDescriptor(population)?.display_name ||
        population ||
        "Active Pack",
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


export {
  useCustodyAndTurnover,
  useItemCustodyEvents,
  type CustodyAndTurnoverPort,
  type CustodyItemOption,
  type ItemCustodyEventsPort,
} from "./useCustodyAndTurnover";

export {
  useContainerSealStanding,
  useItemEvidence,
  useItemMovements,
  useKitSplits,
  useLifecycleActs,
  useLocationLevels,
  useProgrammeExposure,
  useQueueResolutions,
  useShortfallEvidence,
  type ItemMovementsPort,
  type LifecycleActsPort,
  type QueueResolutionsPort,
} from "./useActLayer";

export {
  useDecisionActs,
  useRequisitions,
  requisitionNextStates,
  type DecisionActsPort,
  type RequisitionsPort,
} from "./useDecisionRequisition";

export {
  usePrintStudio,
  type PrintLocationOption,
  type PrintStudioPort,
  type ShadowBoardItem,
} from "./usePrintStudio";

export {
  useChecklistExecutions,
  useChecklistTemplates,
  type ChecklistExecutionsPort,
  type ChecklistTemplateStanding,
} from "./useChecklists";
export { useDowntime, DOWNTIME_SEVERITY_LABELS, type DowntimePort } from "./useDowntime";
export { exportWaveADeltasJson, importWaveADeltasJson } from "../../waveA/deltaIo";
