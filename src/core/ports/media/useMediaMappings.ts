/** Headless zero-SQL port for Corpus media_mappings overlay (assets + many-to-many links).
 * Supports bidirectional entity <-> artifact navigation, derived coverage-gaps queue,
 * and additive manual-page / native PDF selectable text-layer pointers.
 * Strictly zero BLOBs - SHA-256 pointers only, normalized [0,1] regions and text spans. */
import { useMemo } from "react";
import mediaRawByPack from "virtual:pack-data/media-mappings";
import { useLazyPackData } from "../../lazyPackData";
import { getAllowedPackIds, normalizePackKey } from "../../packIsolation";
import { store } from "../../instance";
import { getItemById, getLocationById, getPlateById } from "../../queries";
import { useStoreVersion } from "../store/useStoreSubscription";
import {
  mediaAssetTitle,
  type MediaMappingRecord,
  type MediaMappingRelation as MediaRelation,
} from "../../domain/itemProjections";

export type {
  MediaEntityKind,
  MediaMappingRecord,
  MediaMappingRelation as MediaRelation,
  NormalizedRegion,
} from "../../domain/itemProjections";

export type MediaAssetKind =
  | "plate_raster"
  | "photo"
  | "diagram"
  | "manual_page"
  | "pdf";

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

const EMPTY_PAYLOADS_BY_PACK: Record<string, MediaPayload> = {};

function normalizePopulation(pop: string): string {
  const p = normalizePackKey(pop);
  return p || "unloaded";
}

function collectScopedMedia(
  populationKey: string,
  PAYLOADS_BY_PACK: Record<string, MediaPayload>,
): MediaPayload {
  const allowed = getAllowedPackIds(populationKey);
  const assets: MediaAssetRecord[] = [];
  const media_mappings: MediaMappingRecord[] = [];
  const coverage_gaps: RawCoverageGap[] = [];
  let schema = "media-mappings-v1";
  let d2_safe = true;
  let blobs_embedded = false;
  for (const id of allowed) {
    const p = PAYLOADS_BY_PACK[id];
    if (!p || !Array.isArray(p.assets)) continue;
    schema = p.schema || schema;
    d2_safe = p.d2_safe ?? d2_safe;
    blobs_embedded = p.blobs_embedded ?? blobs_embedded;
    for (const a of p.assets) {
      if (normalizePackKey(a.population) === id || allowed.includes(normalizePackKey(a.population))) {
        assets.push(a);
      }
    }
    for (const m of (p.media_mappings ?? [])) {
      if (normalizePackKey(m.population) === id || allowed.includes(normalizePackKey(m.population))) {
        media_mappings.push(m);
      }
    }
    for (const g of (p.coverage_gaps ?? [])) {
      if (normalizePackKey(g.population) === id || allowed.includes(normalizePackKey(g.population))) {
        coverage_gaps.push(g);
      }
    }
  }
  return {
    schema,
    d2_safe,
    sqlite_mutated: false,
    blobs_embedded,
    coordinate_system: "normalized-0-1",
    relations_allowed: ["depicts", "documents", "evidences"],
    assets,
    media_mappings,
    coverage_gaps,
  };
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
  /** The depicted entity's served label from the records store (an
   * item's name, a plate's title or system, a location's name); the
   * entity ID itself where no record stands under that ID. */
  labelForEntity: (entityKind: string, entityId: string) => string;
  /** A plate's held image resolved through the records store: the
   * delivery path for plate assets that carry no rendition key of
   * their own in the corpus overlay. */
  resolvePlateImageUrl: (plateId: string) => Promise<string | null>;
  /** The plate-page storage key for an asset's held page image,
   * derived from its content hash: the one derivation of the asset
   * path form, served here so no view writes it out. */
  platePageStorageKey: (sha256: string) => string;
  uniqueEntities: Array<{ entity_kind: string; entity_id: string; count: number; relations: MediaRelation[] }>;
  resolveAssetUrl: (storageKey: string, mediaType: string) => Promise<string | null>;
  resolveTextLayer: (textLayerKey: string) => Promise<{ spans: PdfTextSpan[]; fullText: string } | null>;
  loadAssetPack: (bytes: Uint8Array) => Promise<{ kind: string; detail: string }>;
}

export function useMediaMappings(population: string): MediaMappingsPort {
  const version = useStoreVersion();
  const populationKey = normalizePopulation(population);
  const db = store.db;
  // The mappings family rides the per-destination split (RP-308):
  // on the hosted face its data file is fetched on first use of
  // this port and the port re-reads when it lands; elsewhere the
  // build's standing value stands.
  const payloadsByPack = useLazyPackData(
    (mediaRawByPack ?? {}) as unknown as Record<string, MediaPayload>,
    EMPTY_PAYLOADS_BY_PACK,
  );

  return useMemo(() => {
    const PAYLOAD = collectScopedMedia(populationKey, payloadsByPack);
    // Served records carry a title whole. A payload page record in
    // the sparse citation form stands without a title field, and the
    // title is read from the record's own plate and citation data at
    // this seam (mediaAssetTitle), never left for a view to assume.
    const plateTitleCache = new Map<string, string | null>();
    const plateTitleFor = (plateId: string): string | null => {
      const cached = plateTitleCache.get(plateId);
      if (cached !== undefined) return cached;
      let title: string | null = null;
      if (db) {
        const row = getPlateById(db, plateId);
        if (row && typeof row.title === "string" && row.title.trim()) title = row.title;
      }
      plateTitleCache.set(plateId, title);
      return title;
    };
    const assets = PAYLOAD.assets.map((a) => {
      if (typeof a.title === "string" && a.title.trim()) return a;
      return {
        ...a,
        title: mediaAssetTitle(a, a.plate_id ? plateTitleFor(a.plate_id) : null),
      };
    });
    const mappings = PAYLOAD.media_mappings;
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

    const labelCache = new Map<string, string>();
    const labelForEntity = (entityKind: string, entityId: string): string => {
      const cacheKey = `${entityKind}:${entityId}`;
      const cached = labelCache.get(cacheKey);
      if (cached !== undefined) return cached;
      let label = entityId;
      if (db) {
        if (entityKind === "item") {
          const row = getItemById(db, entityId);
          if (row) label = String(row.canonical_name || row.name_as_written || entityId);
        } else if (entityKind === "plate") {
          const row = getPlateById(db, entityId);
          if (row) label = String(row.title || row.system || entityId);
        } else if (entityKind === "location") {
          const row = getLocationById(db, entityId);
          if (row) label = String(row.name || entityId);
        }
      }
      labelCache.set(cacheKey, label);
      return label;
    };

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
      labelForEntity,
      platePageStorageKey: (sha256: string) => `pages/${sha256.slice(0, 2)}/${sha256}.webp`,
      resolvePlateImageUrl: async (plateId: string) => {
        for (const img of store.plateImages(plateId)) {
          const key = String(img.rendition_key || img.storage_key);
          const type = String(img.rendition_key ? img.rendition_type : img.media_type);
          const url = await store.assetUrl(key, type);
          if (url) return url;
        }
        return null;
      },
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
  }, [populationKey, db, version, payloadsByPack]);
}
