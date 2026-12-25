/** Record projections of the domain model (DV-038: the one model home):
 * the ports' and shell's projections of the inventory record, defined once
 * here in src/core/domain, re-exported by the ports and shell modules that
 * formerly minted them. No record shape is minted in a port, theme, or view. */

export interface AnalyticsItemRow {
  id: string;
  label: string;
  partNumber: string;
  nsn: string;
  fscGroup: string;
  systemOrKit: string;
  locationId: string | null;
  locationName: string;
  rootBayId: string;
  rootBayName: string;
  unlocated: boolean;
  shortfallClass: string | null;
  status: string | null;
  conditionCode: string;
  conditionNote: string;
  qtyRequiredRaw: string;
  qtyOnHandRaw: string;
  qtyRequiredNum: number | null;
  qtyOnHandNum: number | null;
  qtyShortRaw: string;
  plateId: string | null;
  calloutNo: string | null;
  verificationStatus: string;
  sourceRef: string;
}

/** The fields of an item record the register search reads: the
 * identity fields a row stands by, each read as standing text. A
 * row with no system stated carries an empty system field here;
 * the search reads the row's standing fields whole, so a
 * system-less row is reachable by each of them in its own right. */
export interface ItemSearchSource {
  id?: unknown;
  canonical_name?: unknown;
  name_as_written?: unknown;
  part_number?: unknown;
  nsn?: unknown;
  system_or_kit?: unknown;
  location_id?: unknown;
}

const ITEM_SEARCH_FIELDS = [
  "id",
  "canonical_name",
  "name_as_written",
  "part_number",
  "nsn",
  "system_or_kit",
  "location_id",
] as const;

/** The register search's one predicate, owned here so every
 * surface that filters the register population reads a row the
 * same way: the query, trimmed and lowered, must stand in the
 * row's search text. An empty query matches every row. No field
 * gates the match, so a row stands reachable under the whole
 * population reading and by every field it carries. */
export function itemMatchesSearch(item: ItemSearchSource, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const hay = ITEM_SEARCH_FIELDS.map((f) => String(item[f] ?? "").toLowerCase()).join(" ");
  return hay.includes(q);
}

export interface ShadowBoardItem {
  id: string;
  nomenclature: string;
  partNumber: string | null;
  nsn: string | null;
  qtyRequired: string | null;
  qrSvg: string;
}

/** The media-mapping relation set (the mapping record's own union;
 * mediaHotspot's MediaRelation is the wider substrate contract). */
export type MediaMappingRelation = "depicts" | "documents" | "evidences";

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

export interface MediaMappingRecord {
  mapping_id: string;
  population: string;
  asset_id: string;
  entity_kind: MediaEntityKind;
  entity_id: string;
  relation: MediaMappingRelation;
  region: NormalizedRegion | null;
  page_num?: number | null;
  figure_ref?: string | null;
  photo_stand_in: boolean;
  provisional_proxy: boolean;
  rendition_grade: string;
  confidence: string;
  note: string;
}

/** The fields of a media asset record a served title reads from. A
 * payload record in the sparse page form (a manual page carried by
 * its citation alone) stands without a title field of its own; the
 * media port serves every record with the title this derivation
 * reads from the record's own standing data, so no consumer of a
 * served record meets a title that is not there. */
export interface MediaAssetTitleSource {
  asset_id: string;
  title?: unknown;
  plate_id?: string | null;
  manual?: {
    doc_title?: unknown;
    figure_ref?: unknown;
  } | null;
}

function standingText(value: unknown): string {
  return typeof value === "string" ? value : "";
}

/** A media asset's served title. The record's own title stands where
 * it carries one. A title-less page record is its plate's source
 * page, so the plate's title (resolved by the caller from the records
 * store) names it; where no plate title stands, the record's manual
 * citation names the page; the asset id is the last resort. */
export function mediaAssetTitle(
  asset: MediaAssetTitleSource,
  plateTitle?: string | null,
): string {
  const own = standingText(asset.title);
  if (own.trim()) return own;
  const plate = standingText(plateTitle);
  if (plate.trim()) return plate;
  const doc = standingText(asset.manual?.doc_title).trim();
  const figure = standingText(asset.manual?.figure_ref).trim();
  const citation = doc && figure ? `${doc} ${figure}` : doc || figure;
  if (citation) return citation;
  return asset.asset_id;
}

export interface Q3AItem {
  entity_id: string;
  label: string;
  rows: number;
  detail: string;
  basis: string;
}

export interface Q3BMeshItem {
  file: string;
  system: string;
  verts: number;
  faces: number;
  groups: number;
  basis: string;
  dimensional_claim: boolean;
}

export interface Q3CAssetItem {
  entity_id: string;
  rows: number;
  verts: number;
  faces: number;
  groups: number;
  basis: string;
  dimensional_claim: boolean;
}

export interface Q4FamilyItem {
  entity_id: string;
  short_name: string;
  name: string;
  rows: number;
  variants: number;
  basis: string;
  discrete_mesh_allowed: boolean;
}

export type TriageItemStatus = "in_crib" | "issued" | "missing" | "cal_hold";
export type CalibrationState = "ok" | "due" | "overdue";
export type PickZoneId = "cptl" | "tool" | "yard06" | "m31_1";

export interface MroQueueItem {
  id: string;
  etchedId: string;
  name: string;
  zone: PickZoneId;
  zoneLabel: string;
  pickOrder: number;
  status: TriageItemStatus;
  calibration: CalibrationState;
  calNote: string;
  p485Before: string;
  p485After: string;
  p485Disposition: string;
  lastHolder: string;
}

export interface Q5InstanceRow {
  id: string;
  n: string;
  k: string;
  e: string;
  s: string;
  st: string;
  l: string;
}

export interface Q5FamilyRecord {
  family_id: string;
  code: string;
  name: string;
  short_name: string;
  obj_archetype: string;
  svg_archetype: string;
  mesh_stats: { vertices: number; faces: number; triangles: number };
  instance_count: number;
  kit_breakdown: Record<string, number>;
  instances: Q5InstanceRow[];
}
