/** Headless port for G-T25 Power BI Readiness Analytics Dashboard.
 * Aggregates items, shortfalls, locations, FSC groups, and persistent
 * condition_code/condition_note records, and carries the mounted
 * pack's served vehicle-state readiness composition, so src/shell/
 * stays 100% zero-SQL. */
import { useMemo } from "react";
import vehicleStateRawByPack from "virtual:pack-vehicle-state";
import { useLazyPackData } from "../../lazyPackData";
import { store } from "../../instance";
import { normalizePackKey } from "../../packIsolation";
import {
  listAllItems,
  listAllShortfalls,
  listLocations,
  naturalCompare,
} from "../../queries";
import { fscOfNsn } from "../../domain/identifiers";
import { useStoreVersion } from "../store/useStoreSubscription";
import type { AnalyticsItemRow } from "../../domain/itemProjections";
import {
  vehicleReadinessComposition,
  type VehicleReadinessComposition,
} from "../../domain/plan/vehicleState";

export type { AnalyticsItemRow } from "../../domain/itemProjections";
export type { VehicleReadinessComposition } from "../../domain/plan/vehicleState";

const EMPTY_VEHICLE_STATE_BY_PACK: Record<string, unknown> = {};


export interface AnalyticsShortfallRow {
  id: string;
  itemId: string | null;
  nameAsWritten: string;
  partNumber: string;
  systemOrKit: string;
  shortfallClass: string;
  locationId: string | null;
  locationName: string;
  fscGroup: string;
  conditionCode: string;
  qtyRequiredRaw: string;
  qtyOnHandOrShippedRaw: string;
  qtyShortRaw: string;
  localStatus: string;
  plateId: string | null;
}

export interface AnalyticsFacetOption {
  value: string;
  label: string;
  count: number;
}

export interface AnalyticsPort {
  ready: boolean;
  population: string;
  items: AnalyticsItemRow[];
  shortfalls: AnalyticsShortfallRow[];
  shortfallClasses: AnalyticsFacetOption[];
  fscGroups: AnalyticsFacetOption[];
  locationBays: AnalyticsFacetOption[];
  conditionStatuses: AnalyticsFacetOption[];
  vehicleReadiness: VehicleReadinessComposition | null;
  baseline: {
    totalItems: number;
    unlocated: number;
    shortfalls: number;
    awaitingOrder: number;
    missingStatus: number;
    damaged: number;
    pairedQtyItems: number;
  };
  packId: string | null;
}

const DAMAGED_CODES = new Set(["D", "E", "F", "G", "H", "J", "M", "N", "P", "R", "S", "DAMAGED", "UNSERVICEABLE", "BAD"]);

export function isDamagedCondition(code: string): boolean {
  const norm = code.trim().toUpperCase();
  return norm !== "" && DAMAGED_CODES.has(norm);
}

function toFiniteNumber(val: unknown): number | null {
  if (val === null || val === undefined || val === "") return null;
  const n = Number(val);
  return Number.isFinite(n) ? n : null;
}

export function useAnalytics(): AnalyticsPort {
  useStoreVersion();
  // RP-407 part 3: keyed on the database identity (population plus
  // store lineage) and its content epoch, not the version counter.
  const projectionKey = store.projectionKey;
  const vehicleStateByPack = useLazyPackData(
    (vehicleStateRawByPack ?? {}) as Record<string, unknown>,
    EMPTY_VEHICLE_STATE_BY_PACK,
  );

  return useMemo(() => {
    void projectionKey;
    const db = store.db;
    if (!db) {
      return {
        ready: false,
        population: "",
        items: [],
        shortfalls: [],
        shortfallClasses: [],
        fscGroups: [],
        locationBays: [],
        conditionStatuses: [],
        vehicleReadiness: null,
        baseline: {
          totalItems: 0,
          unlocated: 0,
          shortfalls: 0,
          awaitingOrder: 0,
          missingStatus: 0,
          damaged: 0,
          pairedQtyItems: 0,
        },
        packId: null,
      };
    }

    const locRows = listLocations(db);
    const locMap = new Map<string, { id: string; name: string; parentId: string | null; level: string }>();
    for (const r of locRows) {
      locMap.set(String(r.id), {
        id: String(r.id),
        name: String(r.name),
        parentId: r.parent_id ? String(r.parent_id) : null,
        level: String(r.level ?? ""),
      });
    }

    const resolveBay = (locId: string | null): { id: string; name: string } => {
      if (!locId) return { id: "__unlocated__", name: "No location assigned" };
      const node = locMap.get(locId);
      if (!node) return { id: locId, name: locId };
      // If node's parent is the top-level site node, use this node as the bay/container.
      // Otherwise walk up until parent is null or site.
      let cur = node;
      let guard = 0;
      while (cur.parentId && guard < 12) {
        const parent = locMap.get(cur.parentId);
        if (!parent || parent.level === "site" || !parent.parentId) break;
        cur = parent;
        guard += 1;
      }
      return { id: cur.id, name: cur.name };
    };

    const rawItems = listAllItems(db);
    const rawShortfalls = listAllShortfalls(db);

    // Map primary shortfall class per item_id (items can have 0..N shortfall records)
    const sfByItem = new Map<string, { className: string; qtyShortRaw: string }>();
    for (const sf of rawShortfalls) {
      const iid = sf.item_id ? String(sf.item_id) : null;
      if (iid && !sfByItem.has(iid)) {
        sfByItem.set(iid, {
          className: String(sf.class ?? "unknown"),
          qtyShortRaw: String(sf.qty_short_raw ?? ""),
        });
      }
    }

    const items: AnalyticsItemRow[] = rawItems.map((row) => {
      const id = String(row.id);
      const locId = row.location_id ? String(row.location_id) : null;
      const locName = locId ? (locMap.get(locId)?.name ?? locId) : "Unlocated";
      const bay = resolveBay(locId);
      const sfHit = sfByItem.get(id);
      const status = row.status ? String(row.status) : null;
      const conditionCode = String(row.condition_code ?? "").trim().toUpperCase();
      const conditionNote = String(row.condition_note ?? "").trim();
      return {
        id,
        label: String(row.canonical_name || row.name_as_written || id),
        partNumber: String(row.part_number ?? ""),
        nsn: String(row.nsn ?? ""),
        fscGroup: fscOfNsn(row.nsn),
        systemOrKit: String(row.system_or_kit || "(No system stated)"),
        locationId: locId,
        locationName: locName,
        rootBayId: bay.id,
        rootBayName: bay.name,
        unlocated: locId === null,
        shortfallClass: sfHit?.className ?? null,
        status,
        conditionCode,
        conditionNote,
        qtyRequiredRaw: String(row.qty_required_raw ?? ""),
        qtyOnHandRaw: String(row.qty_on_hand_raw ?? ""),
        qtyRequiredNum: toFiniteNumber(row.qty_required_num),
        qtyOnHandNum: toFiniteNumber(row.qty_on_hand_num),
        qtyShortRaw: sfHit?.qtyShortRaw ?? "",
        plateId: row.plate_id ? String(row.plate_id) : null,
        calloutNo: row.callout_no ? String(row.callout_no) : null,
        verificationStatus: String(row.verification_status ?? ""),
        sourceRef: String(row.source_ref ?? ""),
      };
    });

    const itemById = new Map<string, AnalyticsItemRow>();
    for (const it of items) itemById.set(it.id, it);

    const shortfalls: AnalyticsShortfallRow[] = rawShortfalls.map((sf) => {
      const itemId = sf.item_id ? String(sf.item_id) : null;
      const linked = itemId ? itemById.get(itemId) : undefined;
      return {
        id: String(sf.id),
        itemId,
        nameAsWritten: String(sf.name_as_written ?? ""),
        partNumber: String(sf.part_number ?? ""),
        systemOrKit: String(sf.system_or_kit || linked?.systemOrKit || "(No system stated)"),
        shortfallClass: String(sf.class ?? sf.shortfall_class ?? "unknown"),
        locationId: linked?.locationId ?? null,
        locationName: linked?.rootBayName ?? "No location assigned",
        fscGroup: linked?.fscGroup ?? "Unassigned",
        conditionCode: linked?.conditionCode ?? "",
        qtyRequiredRaw: String(sf.qty_required_raw ?? ""),
        qtyOnHandOrShippedRaw: String(sf.qty_on_hand_or_shipped_raw ?? ""),
        qtyShortRaw: String(sf.qty_short_raw ?? ""),
        localStatus: String(sf.local_status ?? ""),
        plateId: linked?.plateId ?? null,
      };
    });

    const sfClassCounts = new Map<string, number>();
    for (const sf of shortfalls) {
      sfClassCounts.set(sf.shortfallClass, (sfClassCounts.get(sf.shortfallClass) ?? 0) + 1);
    }
    const shortfallClasses: AnalyticsFacetOption[] = [...sfClassCounts.entries()]
      .map(([value, count]) => ({ value, label: value.replaceAll("_", " "), count }))
      .sort((a, b) => b.count - a.count || naturalCompare(a.value, b.value));

    const fscCounts = new Map<string, number>();
    for (const it of items) {
      fscCounts.set(it.fscGroup, (fscCounts.get(it.fscGroup) ?? 0) + 1);
    }
    const fscGroups: AnalyticsFacetOption[] = [...fscCounts.entries()]
      .map(([value, count]) => ({
        value,
        label: value === "Unassigned" ? "Unassigned FSC" : `FSC ${value}`,
        count,
      }))
      .sort((a, b) => {
        if (a.value === "Unassigned") return 1;
        if (b.value === "Unassigned") return -1;
        return b.count - a.count || naturalCompare(a.value, b.value);
      });

    const bayCounts = new Map<string, { label: string; count: number }>();
    for (const it of items) {
      const cur = bayCounts.get(it.rootBayId);
      if (cur) cur.count += 1;
      else bayCounts.set(it.rootBayId, { label: it.rootBayName, count: 1 });
    }
    const locationBays: AnalyticsFacetOption[] = [...bayCounts.entries()]
      .map(([value, entry]) => ({ value, label: entry.label, count: entry.count }))
      .sort((a, b) => b.count - a.count || naturalCompare(a.label, b.label));

    const condCounts = new Map<string, number>();
    for (const it of items) {
      const key = it.conditionCode || "UNSET";
      condCounts.set(key, (condCounts.get(key) ?? 0) + 1);
    }
    const conditionStatuses: AnalyticsFacetOption[] = [...condCounts.entries()]
      .map(([value, count]) => ({
        value,
        label: value === "UNSET" ? "Not inspected / unset" : `Code ${value}`,
        count,
      }))
      .sort((a, b) => b.count - a.count || naturalCompare(a.value, b.value));

    const baseline = {
      totalItems: items.length,
      unlocated: items.filter((i) => i.unlocated).length,
      shortfalls: shortfalls.length,
      awaitingOrder: shortfalls.filter((s) => s.shortfallClass === "awaiting_order").length,
      missingStatus: shortfalls.filter((s) => s.shortfallClass === "missing_status").length,
      damaged: items.filter((i) => isDamagedCondition(i.conditionCode)).length,
      pairedQtyItems: items.filter((i) => i.qtyOnHandNum !== null && i.qtyRequiredNum !== null).length,
    };

    const packKey = normalizePackKey(store.population);
    const vehicleReadiness = vehicleReadinessComposition(
      packKey ? vehicleStateByPack[packKey] : null,
    );

    return {
      ready: true,
      population: store.population,
      items,
      shortfalls,
      shortfallClasses,
      fscGroups,
      locationBays,
      conditionStatuses,
      vehicleReadiness,
      baseline,
      packId: store.packId,
    };
  }, [projectionKey, vehicleStateByPack]);
}
