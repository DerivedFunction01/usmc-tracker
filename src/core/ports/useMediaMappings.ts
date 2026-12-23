/** Headless zero-SQL port for Corpus media_mappings overlay (assets + many-to-many links).
 * Supports bidirectional entity <-> artifact navigation, derived coverage-gaps queue,
 * and additive manual-page / native PDF selectable text-layer pointers.
 * Strictly zero BLOBs - SHA-256 pointers only, normalized [0,1] regions and text spans. */
import { useMemo } from "react";
import mediaRaw from "virtual:pack-data/media-mappings";
import { store } from "../instance";
import { useStoreVersion } from "./useStoreSubscription";

export type MediaRelation = "depicts" | "documents" | "evidences";

export type MediaAssetKind =
  | "plate_raster"
  | "photo"
  | "diagram"
  | "manual_page"
  | "pdf";

export type MediaEntityKind =
  | "item"
  | "location"
  | "plate"
  | "system"
  | "archetype"
  | "work_package_step"
  | "nsn"
  | string;

export interface NormalizedRegion {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface PdfTextSpan {
  str: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface PdfTextLayer {
  schema?: string;
  doc_id?: string;
  page_num: number;
  width_pt?: number;
  height_pt?: number;
  has_text_layer: boolean;
  full_text: string;
  spans: PdfTextSpan[];
}

export interface ManualPageMeta {
  doc_id: string;
  doc_title?: string;
  page_num: number;
  page_count: number;
  figure_ref?: string;
  section_ref?: string;
  dpi?: number;
  has_text_layer?: boolean;
  text_layer_key?: string;
  pdf_key?: string | null;
}

export interface MediaAssetExt {
  mime_type?: "application/pdf" | "image/webp" | "image/png" | "image/jpeg";
  width_px?: number;
  height_px?: number;
  byte_size?: number;
  thumb_key?: string;
  view_key?: string;
  pdf_key?: string;
  text_layer_key?: string;
  doc_style?: "scan" | "photo";
  manual?: ManualPageMeta;
}

export interface MediaAssetRecord extends MediaAssetExt {
  asset_id: string;
  population: string;
  title: string;
  asset_kind: MediaAssetKind | string;
  source_grade: string | null;
  rendition_grade: string;
  rendition_state: string;
  photo_stand_in: boolean;
  provisional_proxy: boolean;
  sha256: string;
  source_pack: string;
  plate_id: string | null;
  system: string | null;
  end_item_ref: string | null;
  verification_status: string | null;
  notes: string;
}

export interface MediaMappingRecord {
  mapping_id: string;
  population: string;
  asset_id: string;
  entity_kind: MediaEntityKind;
  entity_id: string;
  relation: MediaRelation;
  region: NormalizedRegion | null;
  page_num?: number | null;
  figure_ref?: string | null;
  photo_stand_in: boolean;
  provisional_proxy: boolean;
  rendition_grade: string;
  confidence: string;
  note: string;
}

export interface RawCoverageGap {
  population: string;
  entity_kind: string;
  entity_id: string;
  label: string;
  gap_reason: string;
}

export interface CoverageGapRow {
  entity_kind: string;
  entity_id: string;
  label: string;
  gap_reason: "no_mapping" | "photo_stand_in_only" | "provisional_proxy_only";
}

interface MediaPayload {
  schema: string;
  d2_safe: boolean;
  sqlite_mutated: boolean;
  blobs_embedded: boolean;
  coordinate_system: string;
  relations_allowed: MediaRelation[];
  assets: MediaAssetRecord[];
  media_mappings: MediaMappingRecord[];
  coverage_gaps?: RawCoverageGap[];
}

const PAYLOAD = mediaRaw as unknown as MediaPayload;

function normalizePopulation(pop: string): string {
  const p = pop.trim().toLowerCase();
  if (!p) return "unloaded";
  return p.split("-")[0] || p;
}

export interface MediaMappingsPort {
  schema: string;
  populationKey: string;
  d2Safe: boolean;
  blobsEmbedded: boolean;
  assets: MediaAssetRecord[];
  mappings: MediaMappingRecord[];
  coverageGaps: CoverageGapRow[];
  standInCount: number;
  provisionalCount: number;
  entityCountWithMedia: number;
  relationCounts: Record<MediaRelation, number>;
  assetById: (assetId: string) => MediaAssetRecord | undefined;
  mappingsForAsset: (assetId: string) => MediaMappingRecord[];
  mappingsForEntity: (entityId: string) => MediaMappingRecord[];
  uniqueEntities: Array<{ entity_kind: string; entity_id: string; count: number; relations: MediaRelation[] }>;
  resolveAssetUrl: (storageKey: string, mediaType: string) => Promise<string | null>;
  resolveTextLayer: (textLayerKey: string) => Promise<{ spans: PdfTextSpan[]; fullText: string } | null>;
  loadAssetPack: (bytes: Uint8Array) => Promise<{ kind: string; detail: string }>;
}

export function useMediaMappings(population: string): MediaMappingsPort {
  const version = useStoreVersion();
  const populationKey = normalizePopulation(population);
  const db = store.db;

  return useMemo(() => {
    const assets = PAYLOAD.assets.filter((a) => a.population === populationKey);
    const mappings = PAYLOAD.media_mappings.filter((m) => m.population === populationKey);
    const assetMap = new Map<string, MediaAssetRecord>();
    for (const a of assets) assetMap.set(a.asset_id, a);

    const byAsset = new Map<string, MediaMappingRecord[]>();
    const byEntity = new Map<string, MediaMappingRecord[]>();
    const relationCounts: Record<MediaRelation, number> = {
      depicts: 0,
      documents: 0,
      evidences: 0,
    };

    for (const m of mappings) {
      relationCounts[m.relation] = (relationCounts[m.relation] ?? 0) + 1;
      const aList = byAsset.get(m.asset_id) ?? [];
      aList.push(m);
      byAsset.set(m.asset_id, aList);

      const eList = byEntity.get(m.entity_id) ?? [];
      eList.push(m);
      byEntity.set(m.entity_id, eList);
    }

    const uniqueEntities = Array.from(byEntity.entries())
      .map(([entity_id, list]) => ({
        entity_kind: list[0]?.entity_kind ?? "entity",
        entity_id,
        count: list.length,
        relations: Array.from(new Set(list.map((r) => r.relation))),
      }))
      .sort((a, b) => a.entity_kind.localeCompare(b.entity_kind) || a.entity_id.localeCompare(b.entity_id));

    const coverageGaps: CoverageGapRow[] = (PAYLOAD.coverage_gaps ?? [])
      .filter((g) => g.population === populationKey)
      .map((g) => ({
        entity_kind: g.entity_kind,
        entity_id: g.entity_id,
        label: g.label,
        gap_reason:
          g.gap_reason === "photo_stand_in_only" || g.gap_reason === "provisional_proxy_only"
            ? g.gap_reason
            : "no_mapping",
      }));

    const standInCount = assets.filter((a) => a.photo_stand_in).length;
    const provisionalCount = assets.filter((a) => a.provisional_proxy).length;

    return {
      schema: PAYLOAD.schema,
      populationKey,
      d2Safe: PAYLOAD.d2_safe,
      blobsEmbedded: PAYLOAD.blobs_embedded,
      assets,
      mappings,
      coverageGaps,
      standInCount,
      provisionalCount,
      entityCountWithMedia: byEntity.size,
      relationCounts,
      assetById: (id) => assetMap.get(id),
      mappingsForAsset: (id) => byAsset.get(id) ?? [],
      mappingsForEntity: (id) => byEntity.get(id) ?? [],
      uniqueEntities,
      resolveAssetUrl: (storageKey: string, mediaType: string) => store.assetUrl(storageKey, mediaType),
      resolveTextLayer: async (textLayerKey: string) => {
        const bytes = await store.payloadFor(textLayerKey);
        if (!bytes) return null;
        try {
          const parsed = JSON.parse(new TextDecoder().decode(bytes)) as PdfTextLayer;
          return {
            spans: Array.isArray(parsed.spans) ? parsed.spans : [],
            fullText: typeof parsed.full_text === "string" ? parsed.full_text : "",
          };
        } catch {
          return null;
        }
      },
      loadAssetPack: (bytes: Uint8Array) => store.loadAssetPack(bytes),
    };
  }, [populationKey, db, version]);
}
