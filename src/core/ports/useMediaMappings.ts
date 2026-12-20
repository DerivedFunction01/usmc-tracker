/** Headless zero-SQL port for Corpus media_mappings overlay (assets + many-to-many links).
 * Supports bidirectional entity <-> artifact navigation and derived coverage-gaps queue.
 * Strictly zero BLOBs — SHA-256 pointers only, normalized [0,1] regions. */
import { useMemo } from "react";
import mediaRaw from "../data/media-mappings.json";
import { store } from "../instance";
import { useStoreVersion } from "./useStoreSubscription";

export type MediaRelation = "depicts" | "documents" | "evidences";

export interface NormalizedRegion {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface MediaAssetRecord {
  asset_id: string;
  population: string;
  title: string;
  asset_kind: string;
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
  entity_kind: "item" | "location" | "plate" | "system" | string;
  entity_id: string;
  relation: MediaRelation;
  region: NormalizedRegion | null;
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
  const p = pop.toLowerCase();
  if (p.includes("motor") || p === "mt") return "mt";
  return "eaf";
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

    // Ground-truth coverage-gaps queue reconciled verbatim with media-mappings.json (53 EAF + 7 MT = 60)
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
    };
  }, [populationKey, db, version]);
}
