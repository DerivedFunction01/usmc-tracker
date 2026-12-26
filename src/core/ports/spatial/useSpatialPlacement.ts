/** OH-06 (C7) spatial placement port: the structure catalogue served
 * through the pack-data seam (the generic-structures library pack,
 * mounted by the standing packs), the placement act performed through
 * its domain contract, saved views, and the layer readings derived in
 * the domain, never in a component. */
import { useCallback, useEffect, useMemo, useState } from "react";
import catalogRawByPack from "virtual:pack-data/structure-catalog";
import { useLazyPackData } from "../../lazyPackData";
import { store } from "../../instance";
import { selectPackScopedData } from "../../packIsolation";
import { listAllItems, listAllShortfalls, listLocations } from "../../queries";
import {
  isStructureCatalog,
  type StructureCatalog,
  type StructureFamily,
} from "../../domain/structureFamily";
import {
  buildPlacementRecord,
  buildSavedViewRecord,
  deriveLocationLayerReadings,
  familyById,
  isPlaceableFamily,
  pipettePlacement,
  placementValidity,
  structureForPlacement,
  type LocationLayerReading,
  type PlacementValidity,
  type StructureObject,
} from "../../domain/spatial/spatialPlacement";
import type { PlacementRecord, PlacementState, SavedViewRecord } from "../../domain/waveATypes";
import {
  deletePlacement,
  deleteSavedView,
  getActiveOperatorId,
  listPlacements,
  listSavedViews,
  putPlacement,
  putSavedView,
} from "../../waveA/waveAStateAdapter";
import { useStoreVersion } from "../store/useStoreSubscription";

export {
  PLACE_LAYERS,
  snapTargetsForFamily,
  type PlaceLayer,
  type SnapTarget,
} from "../../domain/spatial/spatialPlacement";

const EMPTY_CATALOG_BY_PACK: Record<string, unknown> = {};

function makeSpatialId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `${prefix}-${Date.now().toString(36).toUpperCase()}-${rand}`;
}

export interface PlacementWithValidity {
  record: PlacementRecord;
  family: StructureFamily | null;
  validity: PlacementValidity;
  structure: StructureObject | null;
}

export interface SpatialPlacementPort {
  ready: boolean;
  catalog: StructureCatalog | null;
  /** The vocabulary grouped as the catalogue stands: by catalog group
   * (area), families inside it by kind. */
  familyGroups: { group: string; families: StructureFamily[] }[];
  placeableFamilies: StructureFamily[];
  locations: { id: string; name: string }[];
  placements: PlacementWithValidity[];
  structures: StructureObject[];
  savedViews: SavedViewRecord[];
  layerReadings: LocationLayerReading[];
  /** Locations standing with no structure and no contents: the
   * coverage census's named remainder. */
  uncoveredLocationIds: string[];
  perform: (input: {
    familyId: string;
    state: PlacementState;
    locationId: string;
    snapTargetId?: string | null;
    positionLabel?: string;
    assetRef?: string | null;
    verifiedBy?: string | null;
    note?: string;
  }) => Promise<PlacementRecord>;
  pipette: (source: PlacementRecord, locationId?: string) => Promise<PlacementRecord>;
  remove: (placementId: string) => Promise<void>;
  saveView: (input: {
    name: string;
    locationId?: string | null;
    layer?: string | null;
    followFamilyId?: string | null;
  }) => Promise<SavedViewRecord>;
  removeView: (viewId: string) => Promise<void>;
  reload: () => Promise<void>;
}

export function useSpatialPlacement(activePackId?: string | null): SpatialPlacementPort {
  const version = useStoreVersion();
  const db = store.db;
  const packId = store.manifest?.pack_id ?? "";
  const [records, setRecords] = useState<PlacementRecord[]>([]);
  const [views, setViews] = useState<SavedViewRecord[]>([]);

  const catalogByPack = useLazyPackData(
    (catalogRawByPack ?? {}) as unknown as Record<string, unknown>,
    EMPTY_CATALOG_BY_PACK,
  );
  const catalog = useMemo<StructureCatalog | null>(() => {
    const scoped = selectPackScopedData(catalogByPack, activePackId ?? packId ?? null);
    return isStructureCatalog(scoped) ? scoped : null;
  }, [activePackId, packId, catalogByPack]);

  const reload = useCallback(async () => {
    if (!packId) {
      setRecords([]);
      setViews([]);
      return;
    }
    setRecords(await listPlacements(packId));
    setViews(await listSavedViews(packId));
  }, [packId]);

  useEffect(() => {
    void reload();
  }, [reload, version]);

  const locations = useMemo(() => {
    if (!db) return [];
    return listLocations(db).map((r) => ({ id: String(r.id), name: String(r.name ?? r.id) }));
  }, [db, version]);

  const contentsByLocation = useMemo(() => {
    const map = new Map<string, { itemCount: number; onHandTotal: number }>();
    if (!db) return map;
    for (const item of listAllItems(db)) {
      const loc = item.location_id ? String(item.location_id) : null;
      if (!loc) continue;
      const cur = map.get(loc) ?? { itemCount: 0, onHandTotal: 0 };
      cur.itemCount += 1;
      cur.onHandTotal += Number(item.qty_on_hand_num ?? 0) || 0;
      map.set(loc, cur);
    }
    return map;
  }, [db, version]);

  const placements = useMemo<PlacementWithValidity[]>(() => {
    if (!catalog) return [];
    const locationIds = new Set(locations.map((l) => l.id));
    return records.map((record) => {
      const family = familyById(catalog, record.familyId);
      const validity = placementValidity(record, { catalog, locationIds });
      const structure = family
        ? structureForPlacement(
            record,
            family,
            contentsByLocation.get(record.locationId) ?? { itemCount: 0, onHandTotal: 0 }
          )
        : null;
      return { record, family, validity, structure };
    });
  }, [records, catalog, locations, contentsByLocation]);

  const structures = useMemo(
    () =>
      placements
        .map((p) => p.structure)
        .filter((s): s is StructureObject => s !== null),
    [placements]
  );

  const layerReadings = useMemo<LocationLayerReading[]>(() => {
    if (!db) return [];
    const shortfallItemIds = new Set(listAllShortfalls(db).map((s) => String(s.item_id)));
    const items = listAllItems(db).map((item) => ({
      locationId: item.location_id ? String(item.location_id) : null,
      qtyOnHand: Number(item.qty_on_hand_num ?? 0) || 0,
      shortfall: shortfallItemIds.has(String(item.id)),
    }));
    return deriveLocationLayerReadings({
      locationIds: locations.map((l) => l.id),
      items,
      placements: records,
    });
  }, [db, locations, records, version]);

  const uncoveredLocationIds = useMemo(() => {
    const covered = new Set<string>();
    for (const s of structures) covered.add(s.locationId);
    for (const reading of layerReadings) {
      if (reading.locatedItemCount > 0) covered.add(reading.locationId);
    }
    return locations.filter((l) => !covered.has(l.id)).map((l) => l.id);
  }, [locations, structures, layerReadings]);

  const familyGroups = useMemo(() => {
    if (!catalog) return [];
    const groups = new Map<string, StructureFamily[]>();
    for (const family of catalog.families) {
      const list = groups.get(family.group) ?? [];
      list.push(family);
      groups.set(family.group, list);
    }
    return [...groups.entries()].map(([group, families]) => ({ group, families }));
  }, [catalog]);

  const placeableFamilies = useMemo(
    () => (catalog ? catalog.families.filter(isPlaceableFamily) : []),
    [catalog]
  );

  const perform = useCallback(
    async (input: {
      familyId: string;
      state: PlacementState;
      locationId: string;
      snapTargetId?: string | null;
      positionLabel?: string;
      assetRef?: string | null;
      verifiedBy?: string | null;
      note?: string;
    }) => {
      if (!packId) throw new Error("Placement failed: no pack stands loaded.");
      if (!catalog) throw new Error("Placement failed: the structure catalogue does not stand served.");
      const rec = buildPlacementRecord(
        {
          placementId: makeSpatialId("PLC"),
          packSha256: packId,
          familyId: input.familyId,
          state: input.state,
          locationId: input.locationId,
          snapTargetId: input.snapTargetId ?? null,
          positionLabel: input.positionLabel ?? "",
          assetRef: input.assetRef ?? null,
          verifiedBy: input.verifiedBy ?? null,
          author: getActiveOperatorId(packId),
          note: input.note ?? "",
        },
        catalog
      );
      await putPlacement(rec);
      await reload();
      return rec;
    },
    [packId, catalog, reload]
  );

  const pipette = useCallback(
    async (source: PlacementRecord, locationId?: string) => {
      if (!packId) throw new Error("Pipette failed: no pack stands loaded.");
      if (!catalog) throw new Error("Pipette failed: the structure catalogue does not stand served.");
      const rec = pipettePlacement(
        source,
        {
          placementId: makeSpatialId("PLC"),
          author: getActiveOperatorId(packId),
          locationId,
        },
        catalog
      );
      await putPlacement(rec);
      await reload();
      return rec;
    },
    [packId, catalog, reload]
  );

  const remove = useCallback(
    async (placementId: string) => {
      if (!packId) return;
      await deletePlacement(packId, placementId);
      await reload();
    },
    [packId, reload]
  );

  const saveView = useCallback(
    async (input: {
      name: string;
      locationId?: string | null;
      layer?: string | null;
      followFamilyId?: string | null;
    }) => {
      if (!packId) throw new Error("Saved view failed: no pack stands loaded.");
      if (!catalog) throw new Error("Saved view failed: the structure catalogue does not stand served.");
      const rec = buildSavedViewRecord(
        {
          viewId: makeSpatialId("VIEW"),
          packSha256: packId,
          name: input.name,
          locationId: input.locationId ?? null,
          layer: input.layer ?? null,
          followFamilyId: input.followFamilyId ?? null,
          author: getActiveOperatorId(packId),
        },
        catalog
      );
      await putSavedView(rec);
      await reload();
      return rec;
    },
    [packId, catalog, reload]
  );

  const removeView = useCallback(
    async (viewId: string) => {
      if (!packId) return;
      await deleteSavedView(packId, viewId);
      await reload();
    },
    [packId, reload]
  );

  return {
    ready: Boolean(packId && catalog),
    catalog,
    familyGroups,
    placeableFamilies,
    locations,
    placements,
    structures,
    savedViews: views,
    layerReadings,
    uncoveredLocationIds,
    perform,
    pipette,
    remove,
    saveView,
    removeView,
    reload,
  };
}
