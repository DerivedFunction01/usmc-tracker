/** Headless zero-SQL port for verified spatial model integration (G-C4 v2.1).
 * Exposes read-only M-31 iter-25, Queue 2 iter-9, Queue 3A/3B/3C, and Queue 4 manifests
 * + m31.state.sync v1.0 envelope emitter. Zero SQLite mutation, zero runtime CDN. */
import { useCallback, useMemo, useState } from "react";
import modelsRawByPack from "virtual:pack-data/spatial-models-v2.1";
import { selectPackScopedData } from "../../packIsolation";

export interface DriveAnchor {
  title: string;
  drive_id: string;
}

export interface ReadOnlyStatusOverlay {
  entity_id: string;
  read_only: boolean;
  condition_code: string | null;
  condition_note: string;
  shortfall_count?: number;
  awaiting_order?: boolean;
}

export interface LayoutAssertion {
  id: string;
  label: string;
  detail: string;
  status: string;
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

export interface SpatialModelsPayload {
  schema: string;
  tracker_version: string;
  sync_protocol: {
    name: string;
    version: string;
    transport: string;
    degraded_to_2d_supported: boolean;
  };
  hygiene: {
    offline_bundle_cap_bytes: number;
    runtime_cdn_count: number;
    privacy_hits: number;
    excluded_photos: string[];
    lod_0_3_fastener_ban_respected: boolean;
    motion_off_query_supported: boolean;
    dimensional_claims_allowed: boolean;
    sqlite_mutated: boolean;
  };
  m31_hero: {
    model_id: string;
    iteration: string;
    verdict: string;
    critic_summary: string;
    parity: {
      status: string;
      groups_checked: number;
      contract_mesh_nodes: number;
      contract_scene_bindings: number;
      contract_to_obj_ratio: string;
      max_delta: number;
      tolerance: number;
    };
    pn_parity: {
      matched: number;
      total: number;
      label: string;
    };
    geometry_rule: string;
    dimensional_claim: boolean;
    held_photo_sources_count: number;
    unverified_flags: Array<{
      id: string;
      entity_id: string;
      status: string;
      note: string;
    }>;
    status_overlays: ReadOnlyStatusOverlay[];
    artifact_sha256: Record<string, string>;
    drive_anchors: Record<string, DriveAnchor>;
  };
  queue2_bay_yard: {
    model_id: string;
    iteration: string;
    verdict: string;
    critic_summary: string;
    dimensional_claim: boolean;
    basis: string;
    buildings: {
      primary_bay: {
        label: string;
        dimensions_m: string;
        dimensions_ft: string;
        in_primary_scope: boolean;
        calibration: string;
      };
      secondary_building: {
        label: string;
        dimensions_m: string;
        dimensions_ft: string;
        in_primary_scope: boolean;
        user_confirmation: string;
      };
    };
    arff_discrepancy: {
      before: string;
      after: string;
      comparison: string;
    };
    layout_assertions: LayoutAssertion[];
    open_drill_visit_items: string[];
    contract_metrics: {
      mesh_nodes: number;
      spatial_edges: number;
      scene_bindings: number;
    };
    drive_anchors: Record<string, DriveAnchor>;
  };
  graduated_queues: {
    queue3a: {
      queue_id: string;
      title: string;
      iteration: string;
      status: string;
      basis: string;
      dimensional_claim: boolean;
      folder_id: string;
      public_refs_count: number;
      entity_id_count: number;
      primary_mesh: string;
      items: Q3AItem[];
      drive_anchors: Record<string, DriveAnchor>;
    };
    queue3b: {
      queue_id: string;
      title: string;
      iteration: string;
      status: string;
      basis: string;
      dimensional_claim: boolean;
      folder_id: string;
      dcp_roster_count: number;
      entity_id_count: number;
      items: Q3BMeshItem[];
      drive_anchors: Record<string, DriveAnchor>;
    };
    queue3c: {
      queue_id: string;
      title: string;
      iteration: string;
      status: string;
      basis: string;
      dimensional_claim: boolean;
      folder_id: string;
      obj_count: number;
      ortho_svg_count: number;
      total_proxied_rows: number;
      primary_rows: number;
      secondary_rows: number;
      assets: Q3CAssetItem[];
      drive_anchors: Record<string, DriveAnchor>;
    };
    queue4: {
      queue_id: string;
      title: string;
      iteration: string;
      status: string;
      basis: string;
      dimensional_claim: boolean;
      folder_id: string;
      family_count: number;
      svg_count: number;
      obj_count: number;
      total_rows: number;
      modeled_template_rows: number;
      banned_fastener_rows: number;
      par12_obj_count: number;
      families: Q4FamilyItem[];
      drive_anchors: Record<string, DriveAnchor>;
    };
  };
}

export interface StateSyncEnvelope {
  type: "m31.state.sync";
  version: "1.0";
  origin_view: string;
  payload: {
    selectedEntityId: string;
    activeModel: string;
    degraded_to_2d: boolean;
    timestamp_iso: string;
  };
}

const MODELS_BY_PACK = (modelsRawByPack ?? {}) as unknown as Record<string, SpatialModelsPayload>;

export function useSpatialModels(activePackId?: string | null) {
  const [lastSync, setLastSync] = useState<StateSyncEnvelope | null>(null);

  const emitSync = useCallback((selectedEntityId: string, activeModel: string) => {
    const envelope: StateSyncEnvelope = {
      type: "m31.state.sync",
      version: "1.0",
      origin_view: "gc4_v2.1_spatial_models",
      payload: {
        selectedEntityId,
        activeModel,
        degraded_to_2d: true,
        timestamp_iso: new Date().toISOString(),
      },
    };
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("m31.state.sync", { detail: envelope }));
      const targetOrigin =
        window.location.origin && window.location.origin !== "null"
          ? window.location.origin
          : null;
      if (targetOrigin) {
        window.postMessage(envelope, targetOrigin);
      }
    }
    setLastSync(envelope);
    return envelope;
  }, []);

  const data = useMemo(
    () => selectPackScopedData(MODELS_BY_PACK, activePackId ?? null),
    [activePackId],
  );

  return useMemo(
    () => ({
      data,
      missing: data === null,
      lastSync,
      emitSync,
    }),
    [data, lastSync, emitSync]
  );
}
