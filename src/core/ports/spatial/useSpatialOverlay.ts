/** Headless port for the D2-safe open-ended spatial-overlay.json companion layer.
 * Zero SQLite mutation and zero SQL in views/themes. */
import { useMemo } from "react";
import overlayRawByPack from "virtual:pack-data/spatial-overlay";
import { useLazyPackData } from "../../lazyPackData";
import { getAllowedPackIds, normalizePackKey } from "../../packIsolation";

export interface SpatialEntity {
  population: string;
  entity_kind: string;
  entity_id: string;
  label: string;
  subtitle?: string;
}

export interface SpatialRole {
  population: string;
  entity_kind: string;
  entity_id: string;
  role_tag: string;
  grade: string;
  source_ref: string;
}

export interface SpatialEdge {
  edge_id: string;
  population: string;
  from_kind: string;
  from_id: string;
  relation: string;
  to_kind: string;
  to_id: string;
  grade: string;
  source_ref: string;
  direction_hint?: string;
  notes?: string;
}

export interface SceneBinding {
  binding_id: string;
  population: string;
  entity_kind: string;
  entity_id: string;
  media_class: string;
  coverage_kind: string;
  region_kind: string;
  region_payload: Record<string, unknown>;
  mode_role: string;
  representation_rung: number;
  provenance_grade: string;
  fallback_rank: number;
  degrade_to_binding_id: string | null;
  grade: string;
  source_ref: string;
}

interface OverlayPayload {
  schema: string;
  d2_safe: boolean;
  sqlite_mutated: boolean;
  closed_enums: boolean;
  metric_dimensions_fabricated: boolean;
  entities: SpatialEntity[];
  entity_roles: SpatialRole[];
  spatial_edges: SpatialEdge[];
  scene_bindings: SceneBinding[];
}

const EMPTY_OVERLAYS_BY_PACK: Record<string, OverlayPayload> = {};

function normalizePopulation(pop: string): string {
  const p = normalizePackKey(pop);
  return p || "unloaded";
}

function collectScopedOverlay(
  populationKey: string,
  OVERLAYS_BY_PACK: Record<string, OverlayPayload>,
): OverlayPayload {
  const allowed = getAllowedPackIds(populationKey);
  const entities: SpatialEntity[] = [];
  const entity_roles: SpatialRole[] = [];
  const spatial_edges: SpatialEdge[] = [];
  const scene_bindings: SceneBinding[] = [];
  let schema = "spatial-overlay-v1";
  let d2_safe = true;
  for (const id of allowed) {
    const ov = OVERLAYS_BY_PACK[id];
    if (!ov || !Array.isArray(ov.entities)) continue;
    schema = ov.schema || schema;
    d2_safe = ov.d2_safe ?? d2_safe;
    for (const e of ov.entities) {
      if (allowed.includes(normalizePackKey(e.population))) entities.push(e);
    }
    for (const r of (ov.entity_roles ?? [])) {
      if (allowed.includes(normalizePackKey(r.population))) entity_roles.push(r);
    }
    for (const e of (ov.spatial_edges ?? [])) {
      if (allowed.includes(normalizePackKey(e.population))) spatial_edges.push(e);
    }
    for (const b of (ov.scene_bindings ?? [])) {
      if (allowed.includes(normalizePackKey(b.population))) scene_bindings.push(b);
    }
  }
  return {
    schema,
    d2_safe,
    sqlite_mutated: false,
    closed_enums: false,
    metric_dimensions_fabricated: false,
    entities,
    entity_roles,
    spatial_edges,
    scene_bindings,
  };
}

export function entityKey(kind: string, id: string): string {
  return `${kind}:${id}`;
}

export interface SpatialOverlayPort {
  schema: string;
  populationKey: string;
  d2Safe: boolean;
  entities: SpatialEntity[];
  entityMap: Map<string, SpatialEntity>;
  roles: SpatialRole[];
  edges: SpatialEdge[];
  bindings: SceneBinding[];
  relations: string[];
  sameAsCount: number;
  placeholderEdgeCount: number;
  rolesFor: (kind: string, id: string) => SpatialRole[];
  edgesFrom: (kind: string, id: string) => SpatialEdge[];
  edgesTo: (kind: string, id: string) => SpatialEdge[];
  bindingsFor: (kind: string, id: string) => SceneBinding[];
}

export function useSpatialOverlay(population: string): SpatialOverlayPort {
  const populationKey = normalizePopulation(population);
  const overlaysByPack = useLazyPackData(
    (overlayRawByPack ?? {}) as unknown as Record<string, OverlayPayload>,
    EMPTY_OVERLAYS_BY_PACK,
  );

  return useMemo(() => {
    const OVERLAY = collectScopedOverlay(populationKey, overlaysByPack);
    const entities = OVERLAY.entities;
    const roles = OVERLAY.entity_roles;
    const edges = OVERLAY.spatial_edges;
    const bindings = OVERLAY.scene_bindings;

    const entityMap = new Map<string, SpatialEntity>();
    for (const e of entities) entityMap.set(entityKey(e.entity_kind, e.entity_id), e);

    const relations = Array.from(new Set(edges.map((e) => e.relation))).sort();
    const sameAsCount = edges.filter((e) => e.relation === "same_as").length;
    const placeholderEdgeCount = edges.filter((e) => e.grade === "unverified-placeholder").length;

    return {
      schema: OVERLAY.schema,
      populationKey,
      d2Safe: OVERLAY.d2_safe,
      entities,
      entityMap,
      roles,
      edges,
      bindings,
      relations,
      sameAsCount,
      placeholderEdgeCount,
      rolesFor: (kind: string, id: string) =>
        roles.filter((r) => r.entity_kind === kind && r.entity_id === id),
      edgesFrom: (kind: string, id: string) =>
        edges.filter((e) => e.from_kind === kind && e.from_id === id),
      edgesTo: (kind: string, id: string) =>
        edges.filter((e) => e.to_kind === kind && e.to_id === id),
      bindingsFor: (kind: string, id: string) =>
        bindings
          .filter((b) => b.entity_kind === kind && b.entity_id === id)
          .sort((a, b) => a.fallback_rank - b.fallback_rank),
    };
  }, [populationKey, overlaysByPack]);
}
