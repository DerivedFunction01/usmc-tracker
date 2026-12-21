/** Pure geometry, theme, projection, camera padding, and explode math helpers for AssetModelViewer (G-C4 v2.1). */
export interface EmbeddedMesh {
  id: string;
  label: string;
  queue: string;
  basis: string;
  dimensional_claim: boolean;
  vert_count: number;
  face_count: number;
  group_count: number;
  groups: string[];
  center: [number, number, number];
  span: number;
  bbox: [number, number, number, number, number, number];
  v: number[];
  f: number[][];
}

export interface EmbeddedMeshPack {
  schema: string;
  zero_runtime_cdn: boolean;
  dimensional_claim: boolean;
  lod_0_3_fastener_ban_enforced: boolean;
  par12_obj_count: number;
  model_count: number;
  models: Record<string, EmbeddedMesh>;
}

export type Preset = "iso" | "top" | "side" | "front" | "rear";
export type ViewMode = "3d" | "2d";

export const PRESET_ORDER: Preset[] = ["iso", "top", "side", "front", "rear"];
export const PRESET_ANGLES: Record<Preset, { yaw: number; pitch: number }> = {
  iso: { yaw: 0.68, pitch: 0.36 },
  top: { yaw: 0.0, pitch: 1.48 },
  side: { yaw: 0.0, pitch: 0.05 },
  front: { yaw: Math.PI / 2, pitch: 0.05 },
  rear: { yaw: -Math.PI / 2, pitch: 0.05 },
};

/** Add safe-margin padding (default 12%) around an SVG viewBox so labels & pins never clip or hug edges (UX-S09 / P2-4). */
export function computeSafePaddedViewBox(
  vb: [number, number, number, number],
  paddingPct = 0.12,
  bounds: [number, number, number, number] = [0, 0, 540, 215],
): [number, number, number, number] {
  const [x, y, w, h] = vb;
  const padX = w * paddingPct;
  const padY = h * paddingPct;
  const nx = Math.max(bounds[0], x - padX);
  const ny = Math.max(bounds[1], y - padY);
  const nw = Math.min(bounds[2] - nx, w + padX * 2);
  const nh = Math.min(bounds[3] - ny, h + padY * 2);
  return [nx, ny, nw, nh];
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return true;
  if (window.location.search.includes("motion=off")) return true;
  return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
}

function readVmToken(name: string): string {
  if (typeof document !== "undefined" && typeof getComputedStyle === "function") {
    const val = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    if (val) return val;
  }
  return `var(${name})`;
}

export function getThemePalette(theme: string) {
  const mode = theme === "nvg" ? "nvg" : theme === "dark" ? "dark" : "light";
  const prefix = `--gc4-vm-${mode}`;
  return {
    bg: readVmToken(`${prefix}-bg`),
    grid: readVmToken(`${prefix}-grid`),
    stroke: readVmToken(`${prefix}-stroke`),
    text: readVmToken(`${prefix}-text`),
    subtext: readVmToken(`${prefix}-subtext`),
    fills: [0, 1, 2, 3, 4, 5].map((i) => readVmToken(`${prefix}-fill-${i}`)),
    wire: readVmToken(`${prefix}-wire`),
    highlight: readVmToken(`${prefix}-highlight`),
    highlightStroke: readVmToken(`${prefix}-highlight-stroke`),
  };
}

export function shadeHex(hex: string, factor: number): string {
  if (!hex || hex.startsWith("var(")) return hex;
  const n = parseInt(hex.replace("#", ""), 16);
  const r = Math.min(255, Math.max(0, Math.round(((n >> 16) & 255) * factor)));
  const g = Math.min(255, Math.max(0, Math.round(((n >> 8) & 255) * factor)));
  const b = Math.min(255, Math.max(0, Math.round((n & 255) * factor)));
  const h = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0"); return "#" + h(r) + h(g) + h(b);
}

export function readDomTheme(fallback?: string): string {
  if (fallback === "nvg" || fallback === "dark" || fallback === "light") return fallback;
  if (typeof document !== "undefined") {
    const dt = document.documentElement.getAttribute("data-theme");
    if (dt === "nvg" || dt === "dark" || dt === "light") return dt;
  }
  return "light";
}

export function isMobileHiddenGroup(name: string, m31Config: "MOBILE" | "STATIONARY"): boolean {
  const u = name.toUpperCase();
  if (m31Config === "STATIONARY") {
    return u.includes("WHEEL") || u.includes("TIRE") || u.includes("TOWBAR") || u.includes("HITCH") || u.includes("FENDER");
  }
  return false;
}

export function computeGroupBounds(mesh: EmbeddedMesh, gid: number): { center: [number, number, number]; span: number } {
  const { v, f } = mesh;
  let minX = Infinity, maxX = -Infinity;
  let minY = Infinity, maxY = -Infinity;
  let minZ = Infinity, maxZ = -Infinity;
  let hit = false;
  for (let i = 0; i < f.length; i++) {
    const face = f[i];
    if (face[0] !== gid) continue;
    for (let k = 1; k < face.length; k++) {
      const vi = face[k] * 3;
      const x = v[vi], y = v[vi + 1], z = v[vi + 2];
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
      if (z < minZ) minZ = z; if (z > maxZ) maxZ = z;
      hit = true;
    }
  }
  if (!hit) return { center: mesh.center, span: mesh.span };
  return {
    center: [(minX + maxX) * 0.5, (minY + maxY) * 0.5, (minZ + maxZ) * 0.5],
    span: Math.max(maxX - minX, maxY - minY, maxZ - minZ, mesh.span * 0.22),
  };
}

/** Precompute normalized radial/vertical explode vector for every group in a mesh. */
export function computeExplodeVectors(mesh: EmbeddedMesh): Array<[number, number, number]> {
  const [ox, oy, oz] = mesh.center;
  const distBase = Math.max(mesh.span * 0.36, 0.2);
  return mesh.groups.map((name, gid) => {
    const u = name.toUpperCase();
    if (u.includes("CHASSIS") || u.includes("FRAME") || u.includes("BASE")) return [0, 0, 0];
    const b = computeGroupBounds(mesh, gid);
    const dx = b.center[0] - ox;
    let dy = b.center[1] - oy;
    const dz = b.center[2] - oz;
    if (u.includes("CANOPY") || u.includes("ROOF") || u.includes("LID") || u.includes("TOP") || u.includes("EXHAUST")) {
      dy += distBase * 0.85;
    } else if (u.includes("BOX") || u.includes("PANEL") || u.includes("CONSOLE") || u.includes("DOOR")) {
      dy += distBase * 0.3;
    } else if (u.includes("WHEEL") || u.includes("TIRE") || u.includes("BRAKE") || u.includes("FENDER")) {
      dy -= distBase * 0.35;
    }
    const len = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
    return [(dx / len) * distBase, (dy / len) * distBase, (dz / len) * distBase];
  });
}

export function buildOrthoSvgPaths(
  mesh: EmbeddedMesh,
  axis: "side" | "front" | "rear" | "top" | "iso",
  m31Config: "MOBILE" | "STATIONARY",
): string {
  const { v, f, groups, center, span } = mesh;
  const scale = 72 / Math.max(span, 0.01);
  const ox = 60, oy = 48;
  const proj = (vi: number): [number, number] => {
    const x = v[vi * 3] - center[0];
    const y = v[vi * 3 + 1] - center[1];
    const z = v[vi * 3 + 2] - center[2];
    if (axis === "side") return [ox + x * scale, oy - y * scale];
    if (axis === "front") return [ox + z * scale, oy - y * scale];
    if (axis === "rear") return [ox - z * scale, oy - y * scale];
    if (axis === "top") return [ox + x * scale, oy + z * scale];
    return [ox + (x * 0.78 - z * 0.62) * scale, oy + (-y * 0.85 + (x * 0.32 + z * 0.42)) * scale];
  };
  const stride = f.length > 900 ? Math.ceil(f.length / 900) : 1;
  let d = "";
  for (let i = 0; i < f.length; i += stride) {
    const face = f[i];
    if (isMobileHiddenGroup(groups[face[0]] || "", m31Config)) continue;
    if (face.length < 4) continue;
    const p0 = proj(face[1]);
    d += `M${p0[0].toFixed(1)},${p0[1].toFixed(1)}`;
    for (let k = 2; k < face.length; k++) {
      const pk = proj(face[k]);
      d += `L${pk[0].toFixed(1)},${pk[1].toFixed(1)}`;
    }
    d += "Z";
  }
  return d;
}
