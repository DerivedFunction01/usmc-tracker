interface RegisteredStarterPack {
  pack_id: string;
  mos_id: string;
  display_name: string;
  pack_namespace: string;
  sync_mode: string;
  counts?: Record<string, number>;
}
declare const __BUILD_TARGET__: "offline-file" | "hosted-web";
declare const __API_BASE_URL__: string;
declare const __PACK_REGISTRY__: RegisteredStarterPack[];
