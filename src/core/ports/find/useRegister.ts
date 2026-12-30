/** Headless port for Register (Systems + Item Detail + Photo Attach + Condition) view. */
import { useCallback, useEffect, useMemo, useState } from "react";
import { store } from "../../instance";
import type { Row } from "../../db";
import {
  addKitMember,
  createRegisterItem,
  createRegisterKit,
  createRegisterLocation,
  getItemById,
  getItemCondition,
  getItemContainment,
  listAllItems,
  listAllShortfalls,
  listItemHistory,
  listItemPhotos,
  listItemsBySystem,
  listKits,
  listLocations,
  listSystems,
  naturalCompare,
  setItemCondition,
  updateRegisterItem,
} from "../../queries";
import {
  buildRegisterItemEdit,
  buildRegisterItemRecord,
  buildRegisterKitRecord,
  buildRegisterLocationRecord,
  type RegisterItemEditPatch,
} from "../../domain/governance/workflowContracts";
import { getActiveOperatorId } from "../../waveA/waveAStateAdapter";
import { attachPhoto as actAttachPhoto } from "../../sessions";
import { fscOfNsn } from "../../domain/identifiers";
import { cleanText, formatConditionNote, humanLabel } from "../../domain/labels/humanLabels";
import { itemMatchesSearch } from "../../domain/itemProjections";

export { itemMatchesSearch } from "../../domain/itemProjections";
import { useStoreVersion } from "../store/useStoreSubscription";

export interface RegisterOptions {
  shortfallClass?: string | null;
  fscGroup?: string | null;
  locationId?: string | null;
  conditionStatus?: string | null;
  unlocatedOnly?: boolean;
  search?: string | null;
}

export interface RegisterPort {
  ready: boolean;
  population: string;
  systems: Row[];
  items: Row[];
  item: Row | null;
  itemCondition: { conditionCode: string; conditionNote: string };
  containment: { locationName: string | null; kits: string[] };
  history: { adjustments: Row[]; shortfalls: Row[] };
  photos: Row[];
  /** Resolved display URLs for the item's photographs, by photo row
   * ID: the rendition each photograph renders and opens with. A photo
   * with no entry holds no resolvable rendition. */
  photoUrls: Record<string, string>;
  attachPhoto: (itemId: string, file: File, caption?: string) => Promise<string>;
  updateCondition: (itemId: string, conditionCode: string, conditionNote: string) => void;
  /** CP-09 / IO-21: the register record acts. Creation and edit land
   * through the domain contracts and the register record queries;
   * each act names its author from the active operator identity. */
  locations: Row[];
  kits: Row[];
  createItem: (draft: {
    itemId: string;
    name: string;
    locationId?: string | null;
    qtyOnHand?: number | null;
    partNumber?: string | null;
    nsn?: string | null;
    cage?: string | null;
    systemOrKit?: string | null;
  }) => Promise<void>;
  editItem: (itemId: string, patch: RegisterItemEditPatch) => Promise<void>;
  createKit: (kitId: string, name: string) => Promise<void>;
  createLocation: (locationId: string, name: string, parentId?: string | null) => Promise<void>;
  addItemToKit: (kitId: string, itemId: string) => Promise<void>;
}

/** The served display projection: every row the port hands the
 * surface carries its display-ready state label, FSC label (null
 * where no FSC stands), and system label, so the surface renders
 * served values and derives none of its own. */
function serveRow(row: Row): Row {
  return {
    ...row,
    state_label: humanLabel(row.verification_status) || "Unverified",
    fsc_label: fscOfNsn(row.nsn, "") || null,
    system_label: cleanText(row.system_or_kit) || "Unassigned",
    basis_label: humanLabel(row.basis_class) || null,
    settled_by_label: humanLabel(row.settled_by) || null,
  };
}

function hasActiveFilter(options?: RegisterOptions): boolean {
  if (!options) return false;
  return Boolean(
    options.shortfallClass ||
    options.fscGroup ||
    options.locationId ||
    options.conditionStatus ||
    options.unlocatedOnly ||
    (options.search && options.search.trim())
  );
}

export function useRegister(
  selectedSystem: { v: string | null } | null,
  selectedItemId: string | null,
  options?: RegisterOptions
): RegisterPort {
  useStoreVersion();
  // RP-407 part 3: the projection keys on the database identity
  // (population plus store lineage) and its content epoch, not on
  // the store version counter: a re-mount of the same database
  // reuses the standing projection.
  const projectionKey = store.projectionKey;

  const data = useMemo(() => {
    void projectionKey;
    const db = store.db;
    if (!db) {
      return {
        ready: false,
        population: "",
        systems: [] as Row[],
        items: [] as Row[],
        item: null as Row | null,
        itemCondition: { conditionCode: "", conditionNote: "" },
        containment: { locationName: null, kits: [] as string[] },
        history: { adjustments: [] as Row[], shortfalls: [] as Row[] },
        photos: [] as Row[],
        locations: [] as Row[],
        kits: [] as Row[],
      };
    }

    const item = selectedItemId ? getItemById(db, selectedItemId) : null;
    const rawCondition = item && selectedItemId
      ? getItemCondition(db, selectedItemId)
      : { conditionCode: "", conditionNote: "" };
    // The stored note's bare tokens read through the label map at
    // the port, so no face serves a raw storage code as text and
    // the Note input prefills the served form (RP-373).
    const itemCondition = {
      conditionCode: rawCondition.conditionCode,
      conditionNote: formatConditionNote(rawCondition.conditionNote),
    };
    const containment = item && selectedItemId
      ? getItemContainment(db, selectedItemId)
      : { locationName: null, kits: [] as string[] };
    const history = item && selectedItemId
      ? listItemHistory(db, selectedItemId)
      : { adjustments: [] as Row[], shortfalls: [] as Row[] };

    let items: Row[];
    if (hasActiveFilter(options)) {
      const base = selectedSystem ? listItemsBySystem(db, selectedSystem.v) : listAllItems(db);
      const sfByItem = new Map<string, string>();
      if (options?.shortfallClass) {
        for (const sf of listAllShortfalls(db)) {
          if (sf.item_id) sfByItem.set(String(sf.item_id), String(sf.class ?? ""));
        }
      }
      items = base.filter((row) => {
        if (options?.shortfallClass) {
          const itemClass = sfByItem.get(String(row.id)) ?? String(row.status ?? "");
          if (itemClass !== options.shortfallClass) return false;
        }
        if (options?.fscGroup && fscOfNsn(row.nsn) !== options.fscGroup) {
          return false;
        }
        if (options?.locationId) {
          if (options.locationId === "__unlocated__") {
            if (row.location_id !== null && row.location_id !== undefined && row.location_id !== "") return false;
          } else if (String(row.location_id ?? "") !== options.locationId) {
            return false;
          }
        }
        if (options?.unlocatedOnly) {
          if (row.location_id !== null && row.location_id !== undefined && row.location_id !== "") return false;
        }
        if (options?.conditionStatus) {
          const cond = String(row.condition_code ?? "").toUpperCase();
          if (options.conditionStatus === "UNSET" && cond !== "") return false;
          if (options.conditionStatus !== "UNSET" && cond !== options.conditionStatus.toUpperCase()) return false;
        }
        if (!itemMatchesSearch(row, options?.search ?? "")) return false;
        return true;
      });
    } else if (selectedSystem) {
      items = listItemsBySystem(db, selectedSystem.v);
    } else {
      items = listAllItems(db);
    }

    const systems = listSystems(db)
      .sort((a, b) => naturalCompare(String(a.system ?? ""), String(b.system ?? "")))
      .map((s) => ({ ...s, label: cleanText(s.system) || "Unassigned" }));

    return {
      ready: true,
      population: store.population,
      systems,
      items: items.map(serveRow),
      item: item ? serveRow(item) : null,
      itemCondition,
      containment,
      history,
      photos: item && selectedItemId ? listItemPhotos(db, selectedItemId) : [],
      locations: listLocations(db),
      kits: listKits(db),
    };
  }, [projectionKey, selectedSystem, selectedItemId, options]);

  const [photoUrls, setPhotoUrls] = useState<Record<string, string>>({});
  const photoKey = data.photos.map((p) => String(p.id)).join("|");
  useEffect(() => {
    let live = true;
    setPhotoUrls({});
    if (data.photos.length === 0) return;
    (async () => {
      const resolved: Record<string, string> = {};
      for (const p of data.photos) {
        const key = String(p.storage_key ?? "");
        if (!key) continue;
        const url = await store.assetUrl(key, String(p.media_type ?? "image/jpeg"));
        if (url) resolved[String(p.id)] = url;
      }
      if (live) setPhotoUrls(resolved);
    })();
    return () => {
      live = false;
    };
  }, [photoKey, projectionKey]);

  const attachPhoto = useCallback(
    async (itemId: string, file: File, caption = ""): Promise<string> => {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const id = await actAttachPhoto(store, itemId, bytes, file.name, file.type, caption);
      await store.afterMutation();
      return id;
    },
    []
  );

  const updateCondition = useCallback(
    (itemId: string, conditionCode: string, conditionNote: string): void => {
      if (!store.db) throw new Error("no records pack is open");
      setItemCondition(store.db, itemId, conditionCode, conditionNote);
      void store.afterMutation();
    },
    []
  );

  const author = useCallback((): string => {
    if (!store.db) throw new Error("no records pack is open");
    return getActiveOperatorId(store.manifest?.pack_id ?? "");
  }, []);

  const createItem: RegisterPort["createItem"] = useCallback(
    async (draft) => {
      if (!store.db) throw new Error("no records pack is open");
      const rec = buildRegisterItemRecord({ ...draft, author: author() });
      createRegisterItem(store.db, rec);
      await store.afterMutation();
    },
    [author]
  );

  const editItem: RegisterPort["editItem"] = useCallback(
    async (itemId, patch) => {
      if (!store.db) throw new Error("no records pack is open");
      const edit = buildRegisterItemEdit(itemId, patch, author());
      updateRegisterItem(store.db, edit);
      await store.afterMutation();
    },
    [author]
  );

  const createKit: RegisterPort["createKit"] = useCallback(
    async (kitId, name) => {
      if (!store.db) throw new Error("no records pack is open");
      const rec = buildRegisterKitRecord({ recordId: kitId, name, author: author() });
      createRegisterKit(store.db, rec);
      await store.afterMutation();
    },
    [author]
  );

  const createLocation: RegisterPort["createLocation"] = useCallback(
    async (locationId, name, parentId) => {
      if (!store.db) throw new Error("no records pack is open");
      const rec = buildRegisterLocationRecord({
        recordId: locationId,
        name,
        parentId: parentId ?? null,
        author: author(),
      });
      createRegisterLocation(store.db, rec);
      await store.afterMutation();
    },
    [author]
  );

  const addItemToKit: RegisterPort["addItemToKit"] = useCallback(
    async (kitId, itemId) => {
      if (!store.db) throw new Error("no records pack is open");
      addKitMember(store.db, kitId, itemId);
      await store.afterMutation();
    },
    []
  );

  return {
    ...data,
    photoUrls,
    attachPhoto,
    updateCondition,
    createItem,
    editItem,
    createKit,
    createLocation,
    addItemToKit,
  };
}
