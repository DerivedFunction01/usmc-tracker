interface RegisteredStarterPack {
  pack_id: string;
  mos_id: string;
  display_name: string;
  pack_namespace: string;
  sync_mode: string;
  counts?: Record<string, number>;
  extends?: string[];
  mounts?: string[];
  shared_layers?: string[];
  has_records_pack?: boolean;
  has_asset_pack?: boolean;
  records_pack_file?: string | null;
  asset_pack_file?: string | null;
  has_inventory_seed?: boolean;
  has_spatial_models?: boolean;
  has_grouped_families?: boolean;
  has_media_mappings?: boolean;
  has_spatial_overlay?: boolean;
  has_mmp_tasks?: boolean;
  starter_records_embedded?: boolean;
}
declare const __BUILD_TARGET__: "offline-file" | "hosted-web";
declare const __API_BASE_URL__: string;
declare const __PACK_REGISTRY__: RegisteredStarterPack[];
