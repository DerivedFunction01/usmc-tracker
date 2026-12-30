/** Custody, loaner FOD timer, and shift-turnover port (split from waveAPort.ts). */
import { useCallback, useEffect, useMemo, useState } from "react";
import { store } from "../../instance";
import { countNoLocationTray } from "../../queries";
import type {
  ActiveLoanerRow,
  CustodyEventKind,
  CustodyEventRecord,
  JobRefKind,
  LoanerUrgencyBand,
  TurnoverDiff,
  TurnoverSnapshotRecord,
} from "../../waveA/types";
import {
  listCustodyEvents,
  listTurnoverSnapshots,
  probeWaveABackend,
  putCustodyEvent,
  putTurnoverSnapshot,
} from "../../waveA/waveAStateAdapter";
import {
  buildCustodyEventRecord,
  signTurnoverSnapshot,
} from "../../domain/governance/workflowContracts";
import {
  buildHorizonTimeline,
  type HorizonEntry,
} from "../../domain/horizonTimeline";
import { useStoreVersion } from "../store/useStoreSubscription";

function makeEventId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `${prefix}-${Date.now().toString(36).toUpperCase()}-${rand}`;
}

export interface CustodyItemOption {
  itemId: string;
  nomenclature: string;
  locationId: string | null;
  calDueDate: string | null;
}

export interface ItemCustodyEventsPort {
  ready: boolean;
  events: CustodyEventRecord[];
  reload: () => Promise<void>;
}

/** The custody events standing on one item, in the per-item serving
 * form useItemMovements sets for movements: every custody act
 * performed on the record (checkout, return, transfer, loan,
 * subcustody, flag_broken, replacement_issue) reads through here. */
export function useItemCustodyEvents(itemId: string | null): ItemCustodyEventsPort {
  const version = useStoreVersion();
  const packId = store.manifest?.pack_id ?? "";
  const [events, setEvents] = useState<CustodyEventRecord[]>([]);

  const reload = useCallback(async () => {
    if (!packId || !itemId) {
      setEvents([]);
      return;
    }
    const all = await listCustodyEvents(packId);
    setEvents(
      all
        .filter((e) => e.itemId === itemId)
        .sort((a, b) => b.recordedAtIso.localeCompare(a.recordedAtIso))
    );
  }, [packId, itemId]);

  useEffect(() => {
    void reload();
  }, [reload, version]);

  return { ready: Boolean(packId && itemId), events, reload };
}

/** CP-20 / IO-34: one holder's read standing in the External
 * Custody Holder shell's read form: the items standing out to that
 * holder, each with its kind, its due-back, and its urgency. The
 * read form carries no write act; the write form rides the custody
 * kinds on the loaners standing. */
export interface HolderStanding {
  holder: string;
  holdings: ActiveLoanerRow[];
  overdueCount: number;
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
  checkoutItem: (
    itemId: string,
    toPerson: string,
    locationId: string | null,
    dueHours: number,
    note: string,
    meta?: {
      directingAuthority?: string | null;
      recordsTravel?: boolean;
      jobRef?: string | null;
      jobRefKind?: JobRefKind | null;
      containerId?: string | null;
      drawerItemNum?: string | null;
      calDueSnapshot?: string | null;
      calOverrideRef?: string | null;
    }
  ) => Promise<void>;
  recordCustodyAct: (
    kind: Extract<CustodyEventKind, "transfer" | "loan" | "subcustody">,
    itemId: string,
    fromPerson: string | null,
    toPerson: string,
    locationId: string | null,
    note: string,
    meta?: { directingAuthority?: string | null; recordsTravel?: boolean; dueHours?: number }
  ) => Promise<void>;
  returnItem: (checkoutEventId: string, note?: string) => Promise<void>;
  flagBrokenItem: (itemId: string, note: string, checkoutEventId?: string | null) => Promise<void>;
  createSnapshot: (shiftFrom: string, shiftTo: string, note: string) => Promise<void>;
  /** RP-411 / IO-10: sign a turnover snapshot on one side. The
   * snapshot stands signed (and locked) only when both the
   * outgoing and the incoming custodian have signed; a one-sided
   * signature never reads as a completed turnover. The signed
   * record is a stored served record: it stands in the wave-a
   * state the records pack carries on export. */
  signSnapshot: (
    snapshotId: string,
    role: "outgoing" | "incoming",
    signerName: string
  ) => Promise<void>;
  /** CP-20 / IO-34: the holder shell's read standings. */
  holderStandings: HolderStanding[];
  /** IO-29: the readiness horizon timeline, served ready-made. */
  horizonTimeline: HorizonEntry[];
  /** IO-30: bulk forms of the standing custody acts. Each writes the
   * same act records as its single-record form, through the same
   * port acts; no second write path stands. */
  checkoutItems: (
    itemIds: string[],
    toPerson: string,
    dueHours: number,
    note: string
  ) => Promise<void>;
  returnItems: (checkoutEventIds: string[], note?: string) => Promise<void>;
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
  const [storageBackend, setStorageBackend] = useState<string>("StorageAdapter");

  const reload = useCallback(async () => {
    if (!packId) {
      setEvents([]);
      setSnapshots([]);
      return;
    }
    const [backend, ev, sn] = await Promise.all([
      probeWaveABackend(packId),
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
    const cols = db.query("PRAGMA table_info(items)").map((c) => String(c.name));
    const calExpr = cols.includes("cal_due_date") ? "cal_due_date" : "NULL";
    const rows = db.query(
      `SELECT id, COALESCE(canonical_name, name_as_written, id) AS nm, location_id, ${calExpr} AS cal_due_date ` +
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
        calDueDate: r.cal_due_date ? String(r.cal_due_date) : null,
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
    async (
      itemId: string,
      toPerson: string,
      locationId: string | null,
      dueHours: number,
      note: string,
      meta?: {
      directingAuthority?: string | null;
      recordsTravel?: boolean;
      jobRef?: string | null;
      jobRefKind?: JobRefKind | null;
      containerId?: string | null;
      drawerItemNum?: string | null;
      calDueSnapshot?: string | null;
      calOverrideRef?: string | null;
    }
    ) => {
      if (!packId || !itemId.trim() || !toPerson.trim()) return;
      const now = new Date();
      const due = new Date(now.getTime() + Math.max(1, dueHours) * 3600000);
      const rec: CustodyEventRecord = {
        ...buildCustodyEventRecord({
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
          directingAuthority: meta?.directingAuthority ?? null,
          recordsTravel: meta?.recordsTravel ?? false,
        }),
        jobRef: meta?.jobRef ?? null,
        jobRefKind: meta?.jobRefKind ?? null,
        containerId: meta?.containerId ?? null,
        drawerItemNum: meta?.drawerItemNum ?? null,
        calDueSnapshot: meta?.calDueSnapshot ?? null,
        calOverrideRef: meta?.calOverrideRef ?? null,
      };
      await putCustodyEvent(rec);
      await reload();
    },
    [packId, reload]
  );

  const recordCustodyAct = useCallback(
    async (
      kind: Extract<CustodyEventKind, "transfer" | "loan" | "subcustody">,
      itemId: string,
      fromPerson: string | null,
      toPerson: string,
      locationId: string | null,
      note: string,
      meta?: { directingAuthority?: string | null; recordsTravel?: boolean; dueHours?: number; jobRef?: string | null; jobRefKind?: JobRefKind | null; containerId?: string | null; drawerItemNum?: string | null; calDueSnapshot?: string | null; calOverrideRef?: string | null }
    ) => {
      if (!packId || !itemId.trim() || !toPerson.trim()) return;
      const now = new Date();
      const due =
        meta?.dueHours && meta.dueHours > 0
          ? new Date(now.getTime() + meta.dueHours * 3600000).toISOString()
          : null;
      const prefix = kind === "transfer" ? "TRF" : kind === "loan" ? "LON" : "SUB";
      const rec: CustodyEventRecord = {
        ...buildCustodyEventRecord({
          eventId: makeEventId(prefix),
          packSha256: packId,
          itemId: itemId.trim(),
          kind,
          fromPerson: fromPerson?.trim() || null,
          toPerson: toPerson.trim(),
          locationId,
          dueBackAtIso: due,
          note: note.trim(),
          recordedAtIso: now.toISOString(),
          directingAuthority: meta?.directingAuthority ?? null,
          recordsTravel: meta?.recordsTravel ?? false,
        }),
        jobRef: meta?.jobRef ?? null,
        jobRefKind: meta?.jobRefKind ?? null,
        containerId: meta?.containerId ?? null,
        drawerItemNum: meta?.drawerItemNum ?? null,
        calDueSnapshot: meta?.calDueSnapshot ?? null,
        calOverrideRef: meta?.calOverrideRef ?? null,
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
        ...buildCustodyEventRecord({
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
        }),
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
        ...buildCustodyEventRecord({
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
        }),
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

  const signSnapshot = useCallback(
    async (snapshotId: string, role: "outgoing" | "incoming", signerName: string) => {
      if (!packId) return;
      const snap = snapshots.find((s) => s.snapshotId === snapshotId);
      if (!snap) throw new Error(`Turnover signing failed: snapshot ${snapshotId} does not stand.`);
      const signed = signTurnoverSnapshot(snap, role, signerName);
      await putTurnoverSnapshot(signed);
      await reload();
    },
    [packId, snapshots, reload]
  );

  const holderStandings = useMemo<HolderStanding[]>(() => {
    const now = Date.now();
    const byHolder = new Map<string, ActiveLoanerRow[]>();
    for (const e of events) {
      if (e.resolvedByEventId) continue;
      if (e.kind !== "checkout" && e.kind !== "transfer" && e.kind !== "loan" && e.kind !== "subcustody") continue;
      if (!e.toPerson) continue;
      const recMs = Date.parse(e.recordedAtIso);
      const elapsedMinutes = Math.max(0, Math.round((now - recMs) / 60000));
      const row: ActiveLoanerRow = {
        eventId: e.eventId,
        itemId: e.itemId,
        nomenclature: nameMap.get(e.itemId) ?? e.itemId,
        toPerson: e.toPerson,
        locationId: e.locationId,
        recordedAtIso: e.recordedAtIso,
        dueBackAtIso: e.dueBackAtIso,
        elapsedMinutes,
        urgencyBand: computeUrgencyBand(elapsedMinutes, e.dueBackAtIso),
        note: e.note,
      };
      const list = byHolder.get(e.toPerson) ?? [];
      list.push(row);
      byHolder.set(e.toPerson, list);
    }
    return [...byHolder.entries()]
      .map(([holder, holdings]) => ({
        holder,
        holdings: holdings.sort((a, b) => b.elapsedMinutes - a.elapsedMinutes),
        overdueCount: holdings.filter((h) => h.urgencyBand === "red_overdue").length,
      }))
      .sort((a, b) => b.holdings.length - a.holdings.length || a.holder.localeCompare(b.holder));
  }, [events, nameMap]);

  const checkoutItems = useCallback(
    async (itemIds: string[], toPerson: string, dueHours: number, note: string) => {
      for (const itemId of itemIds) {
        await checkoutItem(itemId, toPerson, null, dueHours, note);
      }
    },
    [checkoutItem]
  );

  const returnItems = useCallback(
    async (checkoutEventIds: string[], note = "") => {
      for (const eventId of checkoutEventIds) {
        await returnItem(eventId, note);
      }
    },
    [returnItem]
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
    recordCustodyAct,
    returnItem,
    flagBrokenItem,
    createSnapshot,
    signSnapshot,
    holderStandings,
    horizonTimeline: buildHorizonTimeline(
      events,
      itemOptions.map((o) => ({ itemId: o.itemId, calDueDate: o.calDueDate })),
      new Date().toISOString()
    ),
    checkoutItems,
    returnItems,
    reload,
  };
}
