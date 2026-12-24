/** Headless port for Plates (Index + Plate Detail) view.
 * Keeps all React hooks unconditionally above any early return (E1). */
import { useEffect, useState } from "react";
import { store } from "../../instance";
import type { Row } from "../../db";
import {
  getPlateById,
  listPlateCallouts,
  listPlateCalloutRows,
  listPlateIdsWithImages,
  listPlateParts,
  listPlatesWithCalloutCounts,
  naturalCompare,
} from "../../queries";
import { useMediaMappings } from "./useMediaMappings";
import { useStoreVersion } from "../store/useStoreSubscription";

export interface PlateHotspot {
  itemId: string;
  calloutNo: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface PlateDetailPort {
  ready: boolean;
  plates: Row[];
  plate: Row | null;
  parts: Row[];
  callouts: Row[];
  calloutRows: Row[];
  hotspots: PlateHotspot[];
  imageUrl: string | null;
  imagePlateIds: string[];
  defaultPlateId: string | null;
  /** The plate's source document as a corpus asset, where one
   * stands: the citation target (asset, page, figure) the resolver
   * opens in the media viewer. */
  sourceAssetId: string | null;
  sourceFigureRef: string | null;
  sourcePageNum: number | null;
}

export function usePlateDetail(plateId: string | null): PlateDetailPort {
  const version = useStoreVersion();
  const media = useMediaMappings(store.population);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const manifestPackId = store.manifest?.pack_id ?? null;

  const plateAsset = plateId
    ? media.assets.find((a) => a.plate_id === plateId) ?? null
    : null;
  const plateAssetId = plateAsset?.asset_id ?? null;
  const plateViewKey = plateAsset?.view_key ?? null;
  const plateMime = plateAsset?.mime_type ?? "image/svg+xml";

  useEffect(() => {
    let live = true;
    setImageUrl(null);
    if (!store.db || !plateId) return;
    (async () => {
      // Both delivery legs ride the media port: the corpus asset's
      // rendition key first, then the plate's held records image.
      if (plateViewKey) {
        const url = await media.resolveAssetUrl(plateViewKey, plateMime);
        if (url) {
          if (live) setImageUrl(url);
          return;
        }
      }
      const url = await media.resolvePlateImageUrl(plateId);
      if (url && live) setImageUrl(url);
    })();
    return () => {
      live = false;
    };
  }, [plateId, manifestPackId, version, plateViewKey, plateMime, media]);

  const db = store.db;
  if (!db) {
    return {
      ready: false,
      plates: [],
      plate: null,
      parts: [],
      callouts: [],
      calloutRows: [],
      hotspots: [],
      imageUrl: null,
      imagePlateIds: [],
      defaultPlateId: null,
      sourceAssetId: null,
      sourceFigureRef: null,
      sourcePageNum: null,
    };
  }

  const plates = listPlatesWithCalloutCounts(db).sort((a, b) =>
    naturalCompare(String(a.id), String(b.id))
  );
  const imagePlateIds = listPlateIdsWithImages(db).sort(naturalCompare);
  const defaultPlateId =
    imagePlateIds[0] ?? (plates.length > 0 ? String(plates[0].id) : null);

  const calloutRows = plateId ? listPlateCalloutRows(db, plateId) : [];
  const calloutNoByItem = new Map<string, string>();
  for (const r of calloutRows) {
    if (r.item_id) calloutNoByItem.set(String(r.item_id), String(r.callout_no ?? ""));
  }
  const hotspots: PlateHotspot[] = plateAssetId
    ? media
        .mappingsForAsset(plateAssetId)
        .filter((m) => m.entity_kind === "item" && m.region)
        .map((m) => ({
          itemId: m.entity_id,
          calloutNo: calloutNoByItem.get(m.entity_id) ?? "",
          x: m.region!.x,
          y: m.region!.y,
          w: m.region!.w,
          h: m.region!.h,
        }))
    : [];

  return {
    ready: true,
    plates,
    plate: plateId ? getPlateById(db, plateId) : null,
    parts: plateId ? listPlateParts(db, plateId) : [],
    callouts: plateId ? listPlateCallouts(db, plateId) : [],
    calloutRows,
    hotspots,
    imageUrl,
    imagePlateIds,
    defaultPlateId,
    sourceAssetId: plateAssetId,
    sourceFigureRef: plateAsset?.manual?.figure_ref ?? null,
    sourcePageNum: plateAsset?.manual?.page_num ?? null,
  };
}
