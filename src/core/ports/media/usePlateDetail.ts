/** Headless port for Plates (Index + Plate Detail) view.
 * Keeps all React hooks unconditionally above any early return (E1). */
import { useEffect, useState } from "react";
import { store } from "../../instance";
import type { Row } from "../../db";
import {
  getPlateById,
  listPlateCallouts,
  listPlateCalloutIndex,
  listPlateCalloutRows,
  listPlateIdsWithImages,
  listPlateParts,
  listPlateRecordStage,
  listPlateRecordStageIndex,
  listPlatesWithCalloutCounts,
  naturalCompare,
} from "../../queries";
import {
  anchoredItemsByAsset,
  plateRenditionLabel,
  plateStage,
} from "../../domain/itemProjections";
import { useMediaMappings, type MediaAssetRecord } from "./useMediaMappings";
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

const NO_CALLOUTS: ReadonlySet<string> = new Set();

export function usePlateDetail(plateId: string | null): PlateDetailPort {
  const version = useStoreVersion();
  const media = useMediaMappings(store.population);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const manifestPackId = store.manifest?.pack_id ?? null;

  const db = store.db;
  const calloutRows = db && plateId ? listPlateCalloutRows(db, plateId) : [];
  const calloutItemIds = new Set<string>();
  for (const r of calloutRows) {
    if (r.item_id) calloutItemIds.add(String(r.item_id));
  }

  // The plate's corpus assets in their standing order: the first is
  // the source page the citation opens; the stage is the asset the
  // plate's anchored callouts are mapped on, so the drawing the face
  // renders and the markers standing on it are one rendition.
  const anchoredByAsset = anchoredItemsByAsset(media.mappings);
  const assetsByPlate = new Map<string, MediaAssetRecord[]>();
  for (const a of media.assets) {
    if (!a.plate_id) continue;
    const list = assetsByPlate.get(a.plate_id) ?? [];
    list.push(a);
    assetsByPlate.set(a.plate_id, list);
  }
  const pageAsset = plateId ? assetsByPlate.get(plateId)?.[0] ?? null : null;
  const stage = plateId
    ? plateStage(assetsByPlate.get(plateId) ?? [], anchoredByAsset, calloutItemIds)
    : { asset: null, anchoredCallouts: 0 };
  // Where the corpus overlay carries no stage for this plate (the
  // single-file form sheds the corpus payload), the records store
  // carries the same stage state: its depicts asset and the item
  // regions standing on it. The detail resolves its rendition
  // claim and its markers off that stage, the same state the
  // folder form reads from the corpus (RP-339).
  const recordStage =
    db && plateId && !stage.asset ? listPlateRecordStage(db, plateId) : null;
  const stageAsset = stage.asset;
  const stageViewKey = stageAsset?.view_key ?? null;
  const stageMime = stageAsset?.mime_type ?? "image/svg+xml";

  useEffect(() => {
    let live = true;
    setImageUrl(null);
    if (!store.db || !plateId) return;
    (async () => {
      // Both delivery legs ride the media port: the stage asset's
      // rendition key first, then the plate's held records image.
      if (stageViewKey) {
        const url = await media.resolveAssetUrl(stageViewKey, stageMime);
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
  }, [plateId, manifestPackId, version, stageViewKey, stageMime, media]);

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

  // Every served plate row carries the rendition line its stage
  // supports: the form of the rendition that stands for the plate,
  // anchored only where its callouts stand on that rendition.
  const calloutIndex = listPlateCalloutIndex(db);
  const recordStageIndex = media.assets.length === 0 ? listPlateRecordStageIndex(db) : null;
  const plates = listPlatesWithCalloutCounts(db)
    .sort((a, b) => naturalCompare(String(a.id), String(b.id)))
    .map((p): Row => {
      const corpusStage = plateStage(
        assetsByPlate.get(String(p.id)) ?? [],
        anchoredByAsset,
        calloutIndex.get(String(p.id)) ?? NO_CALLOUTS,
      );
      if (corpusStage.asset || !recordStageIndex) {
        return { ...p, rendition_grade: plateRenditionLabel(corpusStage) };
      }
      const rec = recordStageIndex.get(String(p.id));
      return {
        ...p,
        rendition_grade: rec
          ? plateRenditionLabel({
              asset: { asset_id: String(p.id), mime_type: rec.mediaType },
              anchoredCallouts: rec.anchoredCallouts,
            })
          : "No rendition held",
      };
    });
  const imagePlateIds = listPlateIdsWithImages(db).sort(naturalCompare);
  const defaultPlateId =
    imagePlateIds[0] ?? (plates.length > 0 ? String(plates[0].id) : null);

  const calloutNoByItem = new Map<string, string>();
  for (const r of calloutRows) {
    if (r.item_id) calloutNoByItem.set(String(r.item_id), String(r.callout_no ?? ""));
  }
  const stageAssetId = stageAsset?.asset_id ?? null;
  const corpusHotspots: PlateHotspot[] = stageAssetId
    ? media
        .mappingsForAsset(stageAssetId)
        .filter(
          (m) => m.entity_kind === "item" && m.region && calloutNoByItem.has(m.entity_id),
        )
        .map((m) => ({
          itemId: m.entity_id,
          calloutNo: calloutNoByItem.get(m.entity_id) ?? "",
          x: m.region!.x,
          y: m.region!.y,
          w: m.region!.w,
          h: m.region!.h,
        }))
    : [];
  const hotspots: PlateHotspot[] =
    corpusHotspots.length > 0 || !recordStage
      ? corpusHotspots
      : recordStage.regions
          .filter((r) => calloutNoByItem.has(r.itemId))
          .map((r) => ({
            itemId: r.itemId,
            calloutNo: calloutNoByItem.get(r.itemId) ?? "",
            x: r.x,
            y: r.y,
            w: r.w,
            h: r.h,
          }));

  const plateRow = plateId ? getPlateById(db, plateId) : null;
  // The detail's rendition line claims only what stands on its
  // stage: gated on the resolved image, so the records-only state
  // (no payload loaded for the stage asset) reads the absence form
  // over the face's no-image statement, never the anchored claim.
  const plate = plateRow
    ? {
        ...plateRow,
        rendition_grade: plateRenditionLabel(
          stage.asset
            ? stage
            : recordStage
              ? {
                  asset: { asset_id: recordStage.assetId, mime_type: recordStage.mediaType },
                  anchoredCallouts: hotspots.length,
                }
              : stage,
          Boolean(imageUrl),
        ),
      }
    : null;

  return {
    ready: true,
    plates,
    plate,
    parts: plateId ? listPlateParts(db, plateId) : [],
    callouts: plateId ? listPlateCallouts(db, plateId) : [],
    calloutRows,
    hotspots,
    imageUrl,
    imagePlateIds,
    defaultPlateId,
    sourceAssetId: pageAsset?.asset_id ?? null,
    sourceFigureRef: pageAsset?.manual?.figure_ref ?? null,
    sourcePageNum: pageAsset?.manual?.page_num ?? null,
  };
}
