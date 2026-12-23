// OH-01 Bound Routing Interface: #/locate/... canonical deep-link contract
// Layer: models (leaf package, zero DOM/theme imports)

export type LocatePackId = string;

export type LocateTargetKind =
  | "location"
  | "asset"
  | "item"
  | "kit"
  | "plate"
  | "hotspot"
  | "structure";

export interface LocateRouteV1 {
  pack: LocatePackId;
  kind: LocateTargetKind;
  entityId: string;
  hotspotId?: string;
  zoomView?: string;
  highlight?: boolean;
}

const VALID_KINDS = new Set<string>([
  "location",
  "asset",
  "item",
  "kit",
  "plate",
  "hotspot",
  "structure",
]);

export function buildLocateRoute(route: LocateRouteV1): string {
  const base = `#/locate/${encodeURIComponent(route.pack)}/${encodeURIComponent(route.kind)}/${encodeURIComponent(route.entityId)}`;
  const params = new URLSearchParams();
  if (route.hotspotId) params.set("hotspot", route.hotspotId);
  if (route.zoomView) params.set("zoom", route.zoomView);
  if (route.highlight) params.set("highlight", "1");
  const qs = params.toString();
  return qs ? `${base}?${qs}` : base;
}

export function parseLocateRoute(hash: string): LocateRouteV1 | null {
  if (!hash || !hash.startsWith("#/locate/")) return null;
  const withoutPrefix = hash.slice("#/locate/".length);
  const [pathPart, queryPart] = withoutPrefix.split("?", 2);
  const segments = pathPart.split("/").filter(Boolean);
  if (segments.length < 3) return null;
  const [rawPack, rawKind, ...rawRest] = segments;
  const kind = decodeURIComponent(rawKind);
  if (!VALID_KINDS.has(kind)) return null;
  const entityId = decodeURIComponent(rawRest.join("/"));
  if (!entityId) return null;

  const params = new URLSearchParams(queryPart ?? "");
  const route: LocateRouteV1 = {
    pack: decodeURIComponent(rawPack),
    kind: kind as LocateTargetKind,
    entityId,
  };
  const hotspotId = params.get("hotspot");
  const zoomView = params.get("zoom");
  if (hotspotId) route.hotspotId = hotspotId;
  if (zoomView) route.zoomView = zoomView;
  if (params.get("highlight") === "1") route.highlight = true;
  return route;
}
