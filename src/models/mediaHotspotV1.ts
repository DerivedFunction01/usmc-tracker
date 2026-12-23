// OH-01 Bound Substrate Interface: MediaHotspotV1 (media_manifest_v1.json)
// Layer: models (leaf package, zero runtime imports)

export type MediaGeometryGrade =
  | "measured"
  | "plate_verified"
  | "templated_placeholder"
  | "citation_only";

export type MediaRelation =
  | "depicts"
  | "documents"
  | "evidences"
  | "calls_out"
  | "references";

export type MediaTargetType =
  | "location"
  | "asset"
  | "item"
  | "kit"
  | "plate"
  | "structure"
  | "document";

export type NormalizedBBox = readonly [number, number, number, number];

export interface MediaHotspotV1 {
  hotspot_id: string;
  asset_id: string;
  bbox: NormalizedBBox;
  target_entity_id: string;
  target_type: MediaTargetType;
  zoom_view: string;
  nav_route: string;
  geometry_grade: MediaGeometryGrade;
  relation: MediaRelation;
  label?: string;
  callout_number?: number;
  leader_anchor?: readonly [number, number];
}

export interface MediaRenditionPairV1 {
  rendition_asset_id: string;
  rendition_bytes: number;
  zip_path: string;
  original_asset_id: string;
  original_format: string;
  original_bytes: number;
  source_origin: string;
  target_plate_asset_id: string;
  target_plate_id: string;
  target_kit_id?: string;
  caption_present: boolean;
  caption: string | null;
  rendition_state: string;
}

export interface MediaManifestV1 {
  schema: "tracker-media-manifest-v1";
  schema_ref: "tracker://schemas/media-hotspot/v1.json";
  title: string;
  source_spec: string;
  baseline_checkpoint: string;
  summary: {
    carried_rendition_jpegs: number;
    carried_rendition_bytes: number;
    uncarried_originals: number;
    uncarried_original_bytes: number;
    live_plate_assets: number;
    citation_only_assets: number;
    existing_media_mappings: number;
    existing_unique_rect_templates: number;
    coverage_gaps: {
      primary_location: number;
      primary_item: number;
      secondary_item: number;
      secondary_location: number;
      total: number;
    };
    geometry_policy: string;
  };
  carried_rendition_pairs: MediaRenditionPairV1[];
  seed_hotspots: MediaHotspotV1[];
}

export function isNormalizedBBox(value: unknown): value is NormalizedBBox {
  if (!Array.isArray(value) || value.length !== 4) return false;
  return value.every(
    (n) => typeof n === "number" && Number.isFinite(n) && n >= 0.0 && n <= 1.0,
  );
}

export function isMediaHotspotV1(value: unknown): value is MediaHotspotV1 {
  if (!value || typeof value !== "object") return false;
  const r = value as Record<string, unknown>;
  return (
    typeof r.hotspot_id === "string" &&
    r.hotspot_id.length > 0 &&
    typeof r.asset_id === "string" &&
    r.asset_id.length > 0 &&
    isNormalizedBBox(r.bbox) &&
    typeof r.target_entity_id === "string" &&
    r.target_entity_id.length > 0 &&
    typeof r.target_type === "string" &&
    typeof r.zoom_view === "string" &&
    typeof r.nav_route === "string" &&
    typeof r.geometry_grade === "string" &&
    typeof r.relation === "string"
  );
}
