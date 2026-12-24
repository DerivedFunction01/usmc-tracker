// OH-06 (C7): the spatial and placement system's domain contract.
// Layer: models (leaf package, zero runtime imports beyond the domain's
// own governance helpers and the shared date helpers). Structures are typed objects from the
// generic vocabulary (the structure catalog's families); a placement
// is the act that stands one at a location, in three states.
import type { StructureCatalog, StructureFamily } from "../structureFamily";
import type { PlacementRecord, PlacementState, SavedViewRecord } from "../waveATypes";
import { deepFreeze } from "../governance/recordGovernance";
import { isValidIsoTimestamp } from "../../utils/dates";

function requireText(value: string | null | undefined, fieldName: string): string {
  const trimmed = typeof value === "string" ? value.trim() : "";
  if (!trimmed) {
    throw new Error(`Placement validation failed: ${fieldName} is required.`);
  }
  return trimmed;
}

function requireIso(value: string | undefined, fieldName: string): string {
  const raw = (value ?? new Date().toISOString()).trim();
  if (!raw || !isValidIsoTimestamp(raw)) {
    throw new Error(`Placement validation failed: ${fieldName} must be a valid ISO-8601 string.`);
  }
  return raw;
}

export const PLACEMENT_STATES: readonly PlacementState[] = ["plan_mark", "ghost", "placed"];

/** The count each placement state contributes: a plan mark is an
 * annotation with no asset and no count; a ghost is typed and
 * configured but unverified, so zero; a placed structure is verified
 * and counted. */
export function placementCountContribution(state: PlacementState): number {
  return state === "placed" ? 1 : 0;
}

export interface SnapTarget {
  id: string;
  label: string;
}

/** The enumerated, labelled snap targets per snap class. A placement
 * binds one target from its family's class set, or stands unsnapped;
 * the set is toggled per placement, never free text. */
export const SNAP_TARGETS_BY_CLASS: Readonly<Record<string, readonly SnapTarget[]>> = {
  floor_grid: [
    { id: "grid-origin", label: "Grid origin" },
    { id: "grid-north", label: "Grid line, north" },
    { id: "grid-east", label: "Grid line, east" },
    { id: "grid-south", label: "Grid line, south" },
    { id: "grid-west", label: "Grid line, west" },
  ],
  wall_back: [
    { id: "wall-left", label: "Wall run, left" },
    { id: "wall-centre", label: "Wall run, centre" },
    { id: "wall-right", label: "Wall run, right" },
  ],
  surface_top: [
    { id: "surface-front", label: "Surface, front" },
    { id: "surface-centre", label: "Surface, centre" },
    { id: "surface-rear", label: "Surface, rear" },
  ],
  bay_envelope: [
    { id: "bay-threshold", label: "Bay threshold" },
    { id: "bay-centre", label: "Bay centre" },
    { id: "bay-rear", label: "Bay rear wall" },
  ],
  free_mobile: [{ id: "free-standing", label: "Free standing" }],
};

export function snapTargetsForFamily(family: StructureFamily): readonly SnapTarget[] {
  return SNAP_TARGETS_BY_CLASS[family.snap_class] ?? [];
}

export interface PlaceLayer {
  id: string;
  label: string;
  question: string;
}

/** Layers are one question each, auto-coupled to the active tool. */
export const PLACE_LAYERS: readonly PlaceLayer[] = [
  { id: "locatedness", label: "Located-ness", question: "What stands located here?" },
  { id: "fullness", label: "Fullness", question: "How much stands here, on hand?" },
  { id: "last_verified_age", label: "Last verified", question: "When was this place last verified?" },
  { id: "shortfall_presence", label: "Shortfall presence", question: "Does a shortfall stand here?" },
  { id: "count_state", label: "Count state", question: "What here is counted, ghost, or only marked?" },
];

export function isPlaceLayerId(value: string): boolean {
  return PLACE_LAYERS.some((l) => l.id === value);
}

export function familyById(catalog: StructureCatalog, familyId: string): StructureFamily | null {
  return catalog.families.find((f) => f.family_id === familyId) ?? null;
}

/** Families that can stand as placed structures: the tracked kinds and
 * the context kinds. A new_missing family is a vocabulary entry whose
 * asset does not stand yet; it cannot be placed. */
export function isPlaceableFamily(family: StructureFamily): boolean {
  return family.status === "tracked_oh06" || family.status === "context_only";
}

export interface PlacementDraft {
  readonly placementId: string;
  readonly packSha256: string;
  readonly familyId: string;
  readonly state: PlacementState;
  readonly locationId: string;
  readonly snapTargetId?: string | null;
  readonly positionLabel?: string;
  readonly assetRef?: string | null;
  readonly verifiedBy?: string | null;
  readonly author: string;
  readonly recordedAtIso?: string;
  readonly note?: string;
  readonly sourcePlacementId?: string | null;
}

/**
 * Build a placement record under the C7 contract: the family stands in
 * the catalog and is placeable; a plan mark carries no asset and no
 * verifier; a ghost carries no verifier (it awaits verification); a
 * placed placement carries its verifier; a snap target, where bound,
 * stands in the family's enumerated set.
 */
export function buildPlacementRecord(
  draft: PlacementDraft,
  catalog: StructureCatalog
): Readonly<PlacementRecord> {
  const placementId = requireText(draft.placementId, "placementId");
  const packSha256 = requireText(draft.packSha256, "packSha256");
  const familyId = requireText(draft.familyId, "familyId");
  const locationId = requireText(draft.locationId, "locationId");
  const author = requireText(draft.author, "author");
  const recordedAtIso = requireIso(draft.recordedAtIso, "recordedAtIso");

  const family = familyById(catalog, familyId);
  if (!family) {
    throw new Error(`Placement validation failed: family ${familyId} does not stand in the structure catalog.`);
  }
  if (!isPlaceableFamily(family)) {
    throw new Error(
      `Placement validation failed: family ${familyId} is not built yet (catalog status ${family.status}).`
    );
  }
  if (!PLACEMENT_STATES.includes(draft.state)) {
    throw new Error(`Placement validation failed: state ${String(draft.state)} is not a placement state.`);
  }

  const assetRef = draft.assetRef?.trim() || null;
  const verifiedBy = draft.verifiedBy?.trim() || null;
  if (draft.state === "plan_mark" && assetRef) {
    throw new Error("Placement validation failed: a plan mark carries no asset.");
  }
  if (draft.state === "plan_mark" && verifiedBy) {
    throw new Error("Placement validation failed: a plan mark carries no verifier.");
  }
  if (draft.state === "ghost" && verifiedBy) {
    throw new Error("Placement validation failed: a ghost awaits verification and carries no verifier.");
  }
  if (draft.state === "placed" && !verifiedBy) {
    throw new Error("Placement validation failed: a placed placement carries its verifier.");
  }

  const snapTargetId = draft.snapTargetId?.trim() || null;
  if (snapTargetId) {
    const targets = snapTargetsForFamily(family);
    if (!targets.some((t) => t.id === snapTargetId)) {
      throw new Error(
        `Placement validation failed: snap target ${snapTargetId} does not stand in the ${family.snap_class} set for ${familyId}.`
      );
    }
  }

  const record: PlacementRecord = {
    placementId,
    packSha256,
    familyId,
    state: draft.state,
    locationId,
    snapTargetId,
    positionLabel: (draft.positionLabel ?? "").trim(),
    assetRef,
    verifiedBy,
    author,
    recordedAtIso,
    note: (draft.note ?? "").trim(),
    sourcePlacementId: draft.sourcePlacementId?.trim() || null,
  };
  return deepFreeze(record);
}

export type PlacementValidityState = "valid" | "invalid" | "unverified";

export interface PlacementValidity {
  state: PlacementValidityState;
  /** The named disqualifiers; empty where the state is valid. An
   * unverified reading names what verification is owed. */
  disqualifiers: string[];
}

export interface PlacementValidityContext {
  catalog: StructureCatalog;
  locationIds: ReadonlySet<string>;
}

/** Tri-state validity with the disqualifier named: invalid where a
 * binding does not stand, unverified where the placement's own state
 * awaits verification, valid where a placed placement's bindings all
 * stand. */
export function placementValidity(
  record: PlacementRecord,
  ctx: PlacementValidityContext
): PlacementValidity {
  const disqualifiers: string[] = [];
  const family = familyById(ctx.catalog, record.familyId);
  if (!family) disqualifiers.push(`family ${record.familyId} does not stand in the catalog`);
  else if (!isPlaceableFamily(family)) disqualifiers.push(`family ${record.familyId} is not built yet`);
  if (!ctx.locationIds.has(record.locationId)) {
    disqualifiers.push(`location ${record.locationId} does not stand`);
  }
  if (family && record.snapTargetId) {
    if (!snapTargetsForFamily(family).some((t) => t.id === record.snapTargetId)) {
      disqualifiers.push(`snap target ${record.snapTargetId} does not stand in the ${family.snap_class} set`);
    }
  }
  if (record.state === "placed" && !record.verifiedBy) {
    disqualifiers.push("placed without a verifier");
  }
  if (disqualifiers.length > 0) return { state: "invalid", disqualifiers };
  if (record.state === "ghost") {
    return { state: "unverified", disqualifiers: ["awaiting verification"] };
  }
  if (record.state === "plan_mark") {
    return { state: "unverified", disqualifiers: ["a plan mark carries no asset to verify"] };
  }
  return { state: "valid", disqualifiers: [] };
}

export interface PipetteDraft {
  readonly placementId: string;
  readonly author: string;
  readonly recordedAtIso?: string;
  readonly locationId?: string;
  readonly note?: string;
}

/** The pipette gesture: identify a standing placement and arm a copy of
 * it. A placed (counted) source arms an exact copy carrying the
 * source's verification; an uncounted source (ghost or plan mark) arms
 * a ghost, never a counted copy. */
export function pipettePlacement(
  source: PlacementRecord,
  draft: PipetteDraft,
  catalog: StructureCatalog
): Readonly<PlacementRecord> {
  const counted = source.state === "placed";
  return buildPlacementRecord(
    {
      placementId: draft.placementId,
      packSha256: source.packSha256,
      familyId: source.familyId,
      state: counted ? "placed" : "ghost",
      locationId: draft.locationId?.trim() || source.locationId,
      snapTargetId: source.snapTargetId,
      positionLabel: source.positionLabel,
      assetRef: source.assetRef,
      verifiedBy: counted ? source.verifiedBy : null,
      author: draft.author,
      recordedAtIso: draft.recordedAtIso,
      note: draft.note ?? "",
      sourcePlacementId: source.placementId,
    },
    catalog
  );
}

export interface SavedViewDraft {
  readonly viewId: string;
  readonly packSha256: string;
  readonly name: string;
  readonly locationId?: string | null;
  readonly layer?: string | null;
  readonly followFamilyId?: string | null;
  readonly author: string;
  readonly recordedAtIso?: string;
}

/** A bookmark is set from the current view in one act: a name, the
 * extent it stands on, and the layer state it carries. */
export function buildSavedViewRecord(
  draft: SavedViewDraft,
  catalog: StructureCatalog
): Readonly<SavedViewRecord> {
  const viewId = requireText(draft.viewId, "viewId");
  const packSha256 = requireText(draft.packSha256, "packSha256");
  const name = requireText(draft.name, "name");
  const author = requireText(draft.author, "author");
  const recordedAtIso = requireIso(draft.recordedAtIso, "recordedAtIso");
  const layer = draft.layer?.trim() || null;
  if (layer && !isPlaceLayerId(layer)) {
    throw new Error(`Placement validation failed: layer ${layer} is not a place layer.`);
  }
  const followFamilyId = draft.followFamilyId?.trim() || null;
  if (followFamilyId && !familyById(catalog, followFamilyId)) {
    throw new Error(`Placement validation failed: family ${followFamilyId} does not stand in the catalog.`);
  }
  const record: SavedViewRecord = {
    viewId,
    packSha256,
    name,
    locationId: draft.locationId?.trim() || null,
    layer,
    followFamilyId,
    author,
    recordedAtIso,
  };
  return deepFreeze(record);
}

export interface StructureObject {
  placementId: string;
  familyId: string;
  familyLabel: string;
  containmentClass: string;
  state: PlacementState;
  locationId: string;
  positionLabel: string;
  itemCount: number;
  onHandTotal: number;
  countContribution: number;
}

/** A structure as a typed object: the placement's family gives its
 * kind and containment; the contents are the items standing at its
 * location, counted in the open. The furniture bound (containment
 * none) carries no contents and no count of contents. */
export function structureForPlacement(
  record: PlacementRecord,
  family: StructureFamily,
  contents: { itemCount: number; onHandTotal: number }
): StructureObject {
  const carriesContents = family.containment_class !== "none";
  return {
    placementId: record.placementId,
    familyId: family.family_id,
    familyLabel: family.label,
    containmentClass: family.containment_class,
    state: record.state,
    locationId: record.locationId,
    positionLabel: record.positionLabel,
    itemCount: carriesContents ? contents.itemCount : 0,
    onHandTotal: carriesContents ? contents.onHandTotal : 0,
    countContribution: placementCountContribution(record.state),
  };
}

export interface PlaceLayerItem {
  locationId: string | null;
  qtyOnHand: number;
  shortfall: boolean;
}

export interface LocationLayerReading {
  locationId: string;
  locatedItemCount: number;
  onHandTotal: number;
  lastVerifiedAtIso: string | null;
  shortfallPresent: boolean;
  placedCount: number;
  ghostCount: number;
  planMarkCount: number;
}

/** The five layer questions answered per location from standing data:
 * located-ness and fullness from the items standing there, last
 * verified from the newest placed placement's record, shortfall
 * presence from the items' shortfall standing, count state from the
 * placements' states. */
export function deriveLocationLayerReadings(input: {
  locationIds: readonly string[];
  items: readonly PlaceLayerItem[];
  placements: readonly PlacementRecord[];
}): LocationLayerReading[] {
  const byLocation = new Map<string, LocationLayerReading>();
  for (const id of input.locationIds) {
    byLocation.set(id, {
      locationId: id,
      locatedItemCount: 0,
      onHandTotal: 0,
      lastVerifiedAtIso: null,
      shortfallPresent: false,
      placedCount: 0,
      ghostCount: 0,
      planMarkCount: 0,
    });
  }
  for (const item of input.items) {
    if (!item.locationId) continue;
    const reading = byLocation.get(item.locationId);
    if (!reading) continue;
    reading.locatedItemCount += 1;
    reading.onHandTotal += item.qtyOnHand;
    if (item.shortfall) reading.shortfallPresent = true;
  }
  for (const p of input.placements) {
    const reading = byLocation.get(p.locationId);
    if (!reading) continue;
    if (p.state === "placed") {
      reading.placedCount += 1;
      if (!reading.lastVerifiedAtIso || p.recordedAtIso > reading.lastVerifiedAtIso) {
        reading.lastVerifiedAtIso = p.recordedAtIso;
      }
    } else if (p.state === "ghost") reading.ghostCount += 1;
    else reading.planMarkCount += 1;
  }
  return [...byLocation.values()];
}
