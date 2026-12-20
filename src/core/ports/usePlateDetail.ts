/** Headless port for Plates (Index + Plate Detail) view.
 * Keeps all React hooks unconditionally above any early return (E1). */
import { useEffect, useState } from "react";
import { store } from "../instance";
import type { Row } from "../db";
import {
  getPlateById,
  listPlateCallouts,
  listPlateIdsWithImages,
  listPlateParts,
  listPlatesWithCalloutCounts,
  naturalCompare,
} from "../queries";
import { useStoreVersion } from "./useStoreSubscription";

export interface PlateDetailPort {
  ready: boolean;
  plates: Row[];
  plate: Row | null;
  parts: Row[];
  callouts: Row[];
  imageUrl: string | null;
  imagePlateIds: string[];
  defaultPlateId: string | null;
}

export function usePlateDetail(plateId: string | null): PlateDetailPort {
  const version = useStoreVersion();
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const manifestPackId = store.manifest?.pack_id ?? null;

  useEffect(() => {
    let live = true;
    setImageUrl(null);
    if (!store.db || !plateId) return;
    (async () => {
      const images = store.plateImages(plateId);
      for (const img of images) {
        const key = String(img.rendition_key || img.storage_key);
        const type = String(img.rendition_key ? img.rendition_type : img.media_type);
        const url = await store.assetUrl(key, type);
        if (url) {
          if (live) setImageUrl(url);
          return;
        }
      }
    })();
    return () => {
      live = false;
    };
  }, [plateId, manifestPackId, version]);

  const db = store.db;
  if (!db) {
    return {
      ready: false,
      plates: [],
      plate: null,
      parts: [],
      callouts: [],
      imageUrl: null,
      imagePlateIds: [],
      defaultPlateId: null,
    };
  }

  const plates = listPlatesWithCalloutCounts(db).sort((a, b) =>
    naturalCompare(String(a.id), String(b.id))
  );
  const imagePlateIds = listPlateIdsWithImages(db).sort(naturalCompare);
  const defaultPlateId =
    imagePlateIds[0] ?? (plates.length > 0 ? String(plates[0].id) : null);

  return {
    ready: true,
    plates,
    plate: plateId ? getPlateById(db, plateId) : null,
    parts: plateId ? listPlateParts(db, plateId) : [],
    callouts: plateId ? listPlateCallouts(db, plateId) : [],
    imageUrl,
    imagePlateIds,
    defaultPlateId,
  };
}
