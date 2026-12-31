/** Zero-CDN Interactive 3D/2D Mesh & Orthographic SVG Viewer (G-C4 v3.28.0-cp037-rc1).
 * Embedded pack meshes render on first load with wheel zoom, drag orbit,
 * Shift-drag / 2-finger pan, pinch zoom, simplified chrome, and landscape-first fullscreen mode. */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Box, Eye, Focus, Layers, List, RotateCcw, Compass, ScanEye, Scissors, SlidersHorizontal, Upload } from "lucide-react";
import primaryMeshesRaw from "virtual:embedded-meshes-primary";
import mtMeshesRaw from "virtual:embedded-meshes-mt";
import { useLazyPackData } from "../../core/ports/facades/lazyPackData";
import { CadOutliner } from "./CadOutliner";
import { ViewCube } from "./ViewCube";
import { HelpPopover } from "../overlays/Overlay";
import { Kbd } from "../primitives/Kbd";
import { Button, FileTrigger, Icon, Input, SegmentedControl, Select, ToolbarButton } from "../index";
import { ExpandButton, ZoomCluster, clampViewerZoom } from "./ViewerChrome";
import { hydrateSpatialZip, type Q5FamilyRecord } from "./viewer/zipHydrator";
import {
  buildOrthoSvgPaths, computeExplodeVectors, computeGroupBounds,
  type EmbeddedMesh, type EmbeddedMeshPack, getThemePalette, isMobileHiddenGroup,
  prefersReducedMotion, PRESET_ANGLES, type Preset,
  readDomTheme, shadeHex, type ViewMode,
} from "./viewerMath";

export type { EmbeddedMesh };

const EMPTY_MESH_PACK: EmbeddedMeshPack = {
  schema: "",
  zero_runtime_cdn: false,
  dimensional_claim: false,
  lod_0_3_fastener_ban_enforced: false,
  par12_obj_count: 0,
  model_count: 0,
  models: {},
};

/** The embedded mesh packs, resolved by carriage form: embedded
 * in the standalone builds, and on the hosted face fetched as the
 * split's data files on first use of a viewer surface (RP-308),
 * the packs standing empty until the files land. */
export function useEmbeddedMeshes(): {
  primary: EmbeddedMeshPack;
  secondary: EmbeddedMeshPack;
  modelList: EmbeddedMesh[];
  secondaryModelList: EmbeddedMesh[];
} {
  const primary = useLazyPackData(
    primaryMeshesRaw as unknown as EmbeddedMeshPack,
    EMPTY_MESH_PACK,
  );
  const secondary = useLazyPackData(
    mtMeshesRaw as unknown as EmbeddedMeshPack,
    EMPTY_MESH_PACK,
  );
  const modelList = useMemo(() => Object.values(primary.models ?? {}), [primary]);
  const secondaryModelList = useMemo(
    () => Object.values(secondary.models ?? {}),
    [secondary],
  );
  return { primary, secondary, modelList, secondaryModelList };
}

export interface ModelViewerGroupIdentity {
  itemId: string;
  partNumber: string | null;
  nsn: string | null;
  name: string;
  locationId: string | null;
}

export interface ModelViewerProps {
  selectedModelId: string;
  onSelectModel: (id: string) => void;
  requestedPartName?: string | null;
  onClearRequestedPart?: () => void;
  onQ5FamiliesLoaded?: (families: Q5FamilyRecord[]) => void;
  polarity?: "light" | "dark" | "nvg";
  population?: string;
  /** OH-06 (MA-10): the register identity a mesh group carries, served
   * by the calling surface's port; a group the resolver does not know
   * reads as unbound on the face. */
  groupIdentity?: (groupName: string) => ModelViewerGroupIdentity | null;
  /** The record one act from a bound group's selection. */
  onGroupRecord?: (itemId: string) => void;
}

function amvToken(name: string): string {
  if (typeof document === "undefined") return "currentColor";
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || "currentColor";
}

function getSemanticVehicleFill(groupName: string, theme: string, fallback: string): string {
  const g = (groupName || "").toLowerCase();
  const isNvg = theme === "nvg";
  const isDark = theme === "dark";
  if (g.includes("tire") || (g.includes("wheel") && !g.includes("hub") && !g.includes("rim"))) {
    return amvToken(isNvg ? "--amv-tire-nvg" : isDark ? "--amv-tire-dark" : "--amv-tire-day");
  }
  if (g.includes("hub") || g.includes("rim") || g.includes("chassis") || g.includes("frame") || g.includes("bumper") || g.includes("shackle") || g.includes("bullbar") || g.includes("grille") || g.includes("winch") || g.includes("jack") || g.includes("lunette") || g.includes("outrigger")) {
    return amvToken(isNvg ? "--amv-chassis-nvg" : isDark ? "--amv-chassis-dark" : "--amv-chassis-day");
  }
  if (g.includes("glass") || g.includes("windshield")) {
    return amvToken(isNvg ? "--amv-glass-nvg" : isDark ? "--amv-glass-dark" : "--amv-glass-day");
  }
  if (g.includes("eng-") || g.includes("battery") || g.includes("cooling") || g.includes("intake") || g.includes("alt-belt")) {
    return amvToken(isNvg ? "--amv-frame-nvg" : isDark ? "--amv-frame-dark" : "--amv-frame-day");
  }
  if (g.includes("turret") || g.includes("shield") || g.includes("boom") || g.includes("gantry") || g.includes("hydraulic") || g.includes("recovery") || g.includes("bow") || g.includes("shelter") || g.includes("hvac") || g.includes("mast")) {
    return amvToken(isNvg ? "--amv-canvas-nvg" : isDark ? "--amv-canvas-dark" : "--amv-canvas-day");
  }
  if (g.includes("headlight")) {
    return amvToken(isNvg ? "--amv-light-nvg" : "--amv-light-std");
  }
  if (g.includes("hood") || g.includes("cab") || g.includes("body") || g.includes("fender") || g.includes("cargo") || g.includes("tailgate") || g.includes("bulkhead") || g.includes("spare") || g.includes("fording") || g.includes("mirror") || g.includes("armored") || g.includes("drawbar")) {
    return amvToken(isNvg ? "--amv-body-nvg" : isDark ? "--amv-body-dark" : "--amv-body-day");
  }
  return fallback;
}

export function ModelViewer({
  selectedModelId, onSelectModel, requestedPartName, onClearRequestedPart, onQ5FamiliesLoaded, polarity, population = "",
  groupIdentity, onGroupRecord,
}: ModelViewerProps) {
  const { primary: primaryMeshPack, secondary: secondaryMeshPack } = useEmbeddedMeshes();
  const isSecondaryPack = population.toLowerCase().includes("motor") || population.toLowerCase() === "mt";
  const activeMeshPack: EmbeddedMeshPack = isSecondaryPack ? secondaryMeshPack : primaryMeshPack;

  const [hydratedModels, setHydratedModels] = useState<Record<string, EmbeddedMesh>>({});
  const allModelsMap = useMemo(() => {
    const base: Record<string, EmbeddedMesh> = {};
    for (const [k, v] of Object.entries(activeMeshPack.models)) {
      base[k] = v;
    }
    return { ...base, ...hydratedModels };
  }, [activeMeshPack, hydratedModels, isSecondaryPack]);
  const allModelList = useMemo(() => Object.values(allModelsMap), [allModelsMap]);
  const mesh: EmbeddedMesh = allModelsMap[selectedModelId] || allModelList[0] || {
    id: "PRIMARY", label: "No Model Loaded", queue: "", basis: "nominal",
    dimensional_claim: false, vert_count: 0, face_count: 0, group_count: 0,
    groups: [], center: [0, 0, 0], span: 1, bbox: [0, 0, 0, 0, 0, 0], v: [], f: [],
  };

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const expandBtnRef = useRef<HTMLButtonElement | null>(null);
  const draggingRef = useRef<{ active: boolean; pan: boolean; x: number; y: number }>({ active: false, pan: false, x: 0, y: 0 });
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinchDistRef = useRef<number | null>(null);
  const groupCentroidsRef = useRef<Array<{ gid: number; sx: number; sy: number }>>([]);
  const focusAnimRef = useRef<number>(0);

  const [viewMode, setViewMode] = useState<ViewMode>("3d");
  const [preset, setPreset] = useState<Preset>("iso");
  const [yaw, setYaw] = useState(PRESET_ANGLES.iso.yaw);
  const [pitch, setPitch] = useState(PRESET_ANGLES.iso.pitch);
  const [zoom, setZoom] = useState(1.0);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [explodePct, setExplodePct] = useState(0);
  const [wireframe, setWireframe] = useState(false);
  const [xray, setXray] = useState(false);
  const [sliceOn, setSliceOn] = useState(false);
  const [slicePct, setSlicePct] = useState(55);
  const [sliceAxis, setSliceAxis] = useState<"y" | "z">("y");
  const [isolated, setIsolated] = useState(false);
  const [lockOrbit, setLockOrbit] = useState(false);
  const [showHud, setShowHud] = useState(false);
  const [showParts, setShowParts] = useState(false);
  const [showTools, setShowTools] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [hintDismissed, setHintDismissed] = useState(false);
  const [portrait, setPortrait] = useState<boolean>(
    () => typeof window !== "undefined" && window.innerHeight > window.innerWidth,
  );
  const [focusedOrthoKey, setFocusedOrthoKey] = useState<string | null>(null);
  const [orthoZoom, setOrthoZoom] = useState(1.0);
  const orthoCardRefs = useRef<Map<string, HTMLButtonElement | null>>(new Map());
  const [activeGroupIdx, setActiveGroupIdx] = useState<number | null>(null);
  const [hoveredGroupIdx, setHoveredGroupIdx] = useState<number | null>(null);
  const [hiddenGroups, setHiddenGroups] = useState<Record<number, boolean>>({});
  const [m31Config, setM31Config] = useState<"MOBILE" | "STATIONARY">("MOBILE");
  const [domTheme, setDomTheme] = useState<string>(() => readDomTheme(polarity));
  const [canvasSize, setCanvasSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const [packStatus, setPackStatus] = useState<string | null>(null);
  const packInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setHydratedModels({});
    setPackStatus(null);
    setPan({ x: 0, y: 0 });
    setZoom(1.0);
  }, [isSecondaryPack, activeMeshPack.model_count, population]);

  const handleLoadSpatialZip = async (file: File | null) => {
    if (!file) return;
    if (!file.name.toLowerCase().endsWith(".zip")) { setPackStatus(`skipped ${file.name} (expect .zip)`); return; }
    try {
      setPackStatus(`unpacking ${file.name}...`);
      const res = await hydrateSpatialZip(file);
      if (res.models.length > 0) {
        const additions: Record<string, EmbeddedMesh> = {};
        for (const m of res.models) additions[m.id] = m;
        setHydratedModels((prev) => ({ ...prev, ...additions }));
        onSelectModel(res.models[0].id);
      }
      if (res.q5Families && onQ5FamiliesLoaded) onQ5FamiliesLoaded(res.q5Families);
      setPackStatus(res.statusLine);
    } catch (err) {
      setPackStatus(`error reading ${file.name}: ${err instanceof Error ? err.message : "zip parse error"}`);
    }
  };

  const explodeVecs = useMemo(() => computeExplodeVectors(mesh), [mesh]);
  /** The configuration control exists only where the asset genuinely
   * carries two configurations: the mesh holds at least one group the
   * stationary filter would hide. On every other asset the toggle
   * would change nothing, so it does not render. */
  const hasConfigGroups = useMemo(
    () => mesh.groups.some((g) => isMobileHiddenGroup(g, "STATIONARY")),
    [mesh],
  );
  const [camFocus, setCamFocus] = useState<{ cx: number; cy: number; cz: number; span: number }>({
    cx: mesh.center[0], cy: mesh.center[1], cz: mesh.center[2], span: mesh.span,
  });
  const camFocusRef = useRef(camFocus);
  camFocusRef.current = camFocus;

  const animateFocusTo = useCallback((target: { cx: number; cy: number; cz: number; span: number }) => {
    if (focusAnimRef.current) cancelAnimationFrame(focusAnimRef.current);
    if (prefersReducedMotion()) { setCamFocus(target); return; }
    const start = { ...camFocusRef.current };
    const t0 = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / 260);
      const e = 1 - Math.pow(1 - p, 3);
      setCamFocus({
        cx: start.cx + (target.cx - start.cx) * e, cy: start.cy + (target.cy - start.cy) * e,
        cz: start.cz + (target.cz - start.cz) * e, span: start.span + (target.span - start.span) * e,
      });
      if (p < 1) focusAnimRef.current = requestAnimationFrame(step);
    };
    focusAnimRef.current = requestAnimationFrame(step);
  }, []);

  useEffect(() => () => { if (focusAnimRef.current) cancelAnimationFrame(focusAnimRef.current); }, []);

  useEffect(() => {
    setDomTheme(readDomTheme(polarity));
    if (polarity) return;
    if (typeof MutationObserver === "undefined") return;
    const obs = new MutationObserver(() => setDomTheme(readDomTheme()));
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-polarity", "class"] });
    return () => obs.disconnect();
  }, [polarity]);

  useEffect(() => {
    setActiveGroupIdx(null); setHoveredGroupIdx(null); setHiddenGroups({}); setIsolated(false);
    setPan({ x: 0, y: 0 });
    setCamFocus({ cx: mesh.center[0], cy: mesh.center[1], cz: mesh.center[2], span: mesh.span });
  }, [mesh.id]);

  useEffect(() => {
    if (!requestedPartName) return;
    const idx = mesh.groups.findIndex((g) => g.toLowerCase() === requestedPartName.toLowerCase());
    if (idx >= 0) {
      setActiveGroupIdx(idx); setShowParts(true);
      const gb = computeGroupBounds(mesh, idx);
      if (gb) animateFocusTo({ cx: gb.center[0], cy: gb.center[1], cz: gb.center[2], span: gb.span });
    }
    onClearRequestedPart?.();
  }, [requestedPartName, mesh, onClearRequestedPart, animateFocusTo]);

  const applyPreset = useCallback((p: Preset) => {
    setPreset(p); setYaw(PRESET_ANGLES[p].yaw); setPitch(PRESET_ANGLES[p].pitch);
  }, []);

  const frameSelected = useCallback(() => {
    setPan({ x: 0, y: 0 });
    if (activeGroupIdx !== null) {
      const gb = computeGroupBounds(mesh, activeGroupIdx);
      if (gb) { animateFocusTo({ cx: gb.center[0], cy: gb.center[1], cz: gb.center[2], span: gb.span }); return; }
    }
    setZoom(1.0);
    animateFocusTo({ cx: mesh.center[0], cy: mesh.center[1], cz: mesh.center[2], span: mesh.span });
  }, [activeGroupIdx, mesh, animateFocusTo]);

  const toggleIsolate = useCallback(() => {
    setIsolated((prev) => {
      if (prev) return false;
      if (activeGroupIdx === null && mesh.group_count > 0) setActiveGroupIdx(0);
      return true;
    });
  }, [activeGroupIdx, mesh.group_count]);

  const resetAll = useCallback(() => {
    setPreset("iso"); setYaw(PRESET_ANGLES.iso.yaw); setPitch(PRESET_ANGLES.iso.pitch);
    setZoom(1.0); setPan({ x: 0, y: 0 }); setExplodePct(0); setSliceOn(false); setXray(false);
    setWireframe(false); setIsolated(false); setActiveGroupIdx(null); setHiddenGroups({});
    animateFocusTo({ cx: mesh.center[0], cy: mesh.center[1], cz: mesh.center[2], span: mesh.span });
  }, [mesh, animateFocusTo]);

  // ZP-02: the axis form's first act, shared by the fullscreen
  // form and the focused projection form (ZP-03): request
  // landscape inside the gesture where the platform grants it.
  // Where it does not, the rotate state stands in the fullscreen
  // form (the portrait hint standing as a state with its own
  // continue act, not a prompt), and the constrained axis sheds
  // the ViewCube rail and stacks the ortho grid in the sheet.
  const tryLockLandscape = useCallback(() => {
    try {
      const orient = screen.orientation as unknown as { lock?: (mode: string) => Promise<void> } | undefined;
      if (orient && typeof orient.lock === "function" && window.innerWidth < window.innerHeight) {
        orient.lock("landscape").catch(() => {});
      }
    } catch {
      // Orientation lock is optional and only attempted inside user gesture
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const sync = () => setPortrait(window.innerHeight > window.innerWidth);
    sync();
    window.addEventListener("resize", sync);
    window.addEventListener("orientationchange", sync);
    return () => {
      window.removeEventListener("resize", sync);
      window.removeEventListener("orientationchange", sync);
    };
  }, []);

  const openFullscreen = useCallback(() => {
    setFullscreen(true);
    setHintDismissed(false);
    tryLockLandscape();
  }, [tryLockLandscape]);

  const openOrtho = useCallback(
    (key: string) => {
      setFocusedOrthoKey(key);
      setOrthoZoom(1.0);
      tryLockLandscape();
    },
    [tryLockLandscape],
  );

  const closeOrtho = useCallback(() => {
    const key = focusedOrthoKey;
    setFocusedOrthoKey(null);
    if (!fullscreen) {
      try {
        const orient = screen.orientation as unknown as { unlock?: () => void } | undefined;
        if (orient && typeof orient.unlock === "function") orient.unlock();
      } catch {
        // Ignore unlock failure
      }
    }
    if (key) {
      requestAnimationFrame(() => orthoCardRefs.current.get(key)?.focus({ preventScroll: true }));
    }
  }, [focusedOrthoKey, fullscreen]);

  const closeFullscreen = useCallback(() => {
    setFullscreen(false);
    try {
      const orient = screen.orientation as unknown as { unlock?: () => void } | undefined;
      if (orient && typeof orient.unlock === "function") orient.unlock();
    } catch {
      // Ignore unlock failure
    }
    requestAnimationFrame(() => expandBtnRef.current?.focus({ preventScroll: true }));
  }, []);

  // Keep canvas backing store matched to displayed CSS box on resize (prevents stretched wheels)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || viewMode !== "3d") return;
    const syncSize = () => {
      const rect = canvas.getBoundingClientRect();
      const nw = Math.round(rect.width);
      const nh = Math.round(rect.height);
      if (nw > 0 && nh > 0) {
        setCanvasSize((prev) => (prev.w === nw && prev.h === nh ? prev : { w: nw, h: nh }));
      }
    };
    syncSize();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(syncSize) : null;
    if (ro) ro.observe(canvas);
    window.addEventListener("resize", syncSize);
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener("resize", syncSize);
    };
  }, [viewMode, fullscreen, mesh.id]);

  // Non-passive wheel zoom on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || viewMode !== "3d") return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.1 : 0.9;
      setZoom((prev) => clampViewerZoom(prev * factor));
    };
    canvas.addEventListener("wheel", onWheel, { passive: false });
    return () => canvas.removeEventListener("wheel", onWheel);
  }, [viewMode, fullscreen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "Escape") {
        if (focusedOrthoKey) { closeOrtho(); return; }
        if (fullscreen) { closeFullscreen(); return; }
        if (isolated || activeGroupIdx !== null) { setIsolated(false); setActiveGroupIdx(null); frameSelected(); }
        return;
      }
      if (viewMode !== "3d") return;
      if (e.key === "1") applyPreset("iso");
      else if (e.key === "2") applyPreset("front");
      else if (e.key === "3") applyPreset("side");
      else if (e.key === "4") applyPreset("rear");
      else if (e.key === "5") applyPreset("top");
      else if (e.key === "i" || e.key === "I") toggleIsolate();
      else if (e.key === "x" && !e.shiftKey) setXray((p) => !p);
      else if (e.key === "X" && e.shiftKey) setSliceOn((p) => !p);
      else if (e.key === "f" || e.key === "F") frameSelected();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [viewMode, fullscreen, closeFullscreen, focusedOrthoKey, closeOrtho, isolated, activeGroupIdx, applyPreset, toggleIsolate, frameSelected]);

  useEffect(() => {
    if (viewMode !== "3d") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const pal = getThemePalette(domTheme);
    const rect = canvas.getBoundingClientRect();
    const targetW = Math.max(1, Math.round(rect.width || canvasSize.w || canvas.width));
    const targetH = Math.max(1, Math.round(rect.height || canvasSize.h || canvas.height));
    if (canvas.width !== targetW || canvas.height !== targetH) { canvas.width = targetW; canvas.height = targetH; }
    const W = canvas.width, H = canvas.height;
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    for (let x = 24; x < W; x += 32) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 24; y < H; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const portraitPad = W <= 440 ? 0.84 : 1.0;
    const scale = ((Math.min(W, H) * (isSecondaryPack ? 0.84 : 0.70) * portraitPad) / Math.max(0.1, camFocus.span)) * zoom;
    const cxScreen = W * (W <= 440 ? 0.46 : 0.5) + pan.x, cyScreen = H * (W <= 440 ? 0.55 : 0.50) + pan.y;
    const { v, f, groups, bbox } = mesh;
    const explodeScale = (explodePct / 100) * mesh.span * 0.55;
    const axisMin = sliceAxis === "y" ? bbox[1] : bbox[2];
    const axisMax = sliceAxis === "y" ? bbox[4] : bbox[5];
    const sliceThresh = axisMin + (axisMax - axisMin) * (slicePct / 100);
    const focusGid = hoveredGroupIdx !== null ? hoveredGroupIdx : activeGroupIdx;

    const drawList: Array<{ z: number; gid: number; pts: Array<[number, number]>; shade: number; clipped: boolean }> = [];
    const gAcc = new Map<number, { sx: number; sy: number; n: number }>();

    const pushProjectedFace = (gid: number, wpts: Array<[number, number, number]>, clipped: boolean) => {
      const pts: Array<[number, number]> = [], pzArr: number[] = [];
      let zsum = 0;
      for (let k = 0; k < wpts.length; k++) {
        const dx = wpts[k][0] - camFocus.cx, dy = wpts[k][1] - camFocus.cy, dz = wpts[k][2] - camFocus.cz;
        const rx = dx * cy - dz * sy, rz0 = dx * sy + dz * cy;
        const ry = dy * cp - rz0 * sp, rz = dy * sp + rz0 * cp;
        pts.push([cxScreen + rx * scale, cyScreen - ry * scale]);
        pzArr.push(rz); zsum += rz;
      }
      if (pts.length < 3) return;
      const acc = gAcc.get(gid) || { sx: 0, sy: 0, n: 0 };
      acc.sx += pts[0][0]; acc.sy += pts[0][1]; acc.n += 1;
      gAcc.set(gid, acc);
      const ax = pts[1][0] - pts[0][0], ay = pts[1][1] - pts[0][1], az = pzArr[1] - pzArr[0];
      const bx = pts[2][0] - pts[0][0], by = pts[2][1] - pts[0][1], bz = pzArr[2] - pzArr[0];
      const nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx;
      const len = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
      const shade = 0.58 + 0.52 * Math.abs((nx * 0.35 + ny * -0.55 + nz * 0.75) / len);
      drawList.push({ z: zsum / pts.length, gid, pts, shade, clipped });
    };

    for (let i = 0; i < f.length; i++) {
      const face = f[i], gid = face[0];
      if (hiddenGroups[gid]) continue;
      if (isMobileHiddenGroup(groups[gid] || "", m31Config)) continue;
      const ev = explodeVecs[gid] || [0, 0, 0];
      const ex = ev[0] * explodeScale, ey = ev[1] * explodeScale, ez = ev[2] * explodeScale;
      const wpts: Array<[number, number, number]> = [];
      let coordSum = 0;
      for (let k = 1; k < face.length; k++) {
        const vi = face[k] * 3;
        const wx = v[vi] + ex, wy = v[vi + 1] + ey, wz = v[vi + 2] + ez;
        wpts.push([wx, wy, wz]);
        coordSum += sliceAxis === "y" ? wy : wz;
      }
      if (wpts.length < 3) continue;
      const clipped = sliceOn && (coordSum / wpts.length) > sliceThresh;
      pushProjectedFace(gid, wpts, clipped);
    }
    groupCentroidsRef.current = Array.from(gAcc.entries()).map(([gid, a]) => ({ gid, sx: a.sx / a.n, sy: a.sy / a.n }));
    drawList.sort((a, b) => a.z - b.z);

    for (let i = 0; i < drawList.length; i++) {
      const item = drawList[i];
      if (item.clipped && !xray) continue;
      const baseFill = isSecondaryPack ? getSemanticVehicleFill(groups[item.gid] || "", domTheme, pal.fills[item.gid % pal.fills.length]) : pal.fills[item.gid % pal.fills.length];
      const isHi = focusGid !== null && item.gid === focusGid;
      const isDim = (focusGid !== null && item.gid !== focusGid) || (isolated && activeGroupIdx !== null && item.gid !== activeGroupIdx);
      ctx.beginPath();
      ctx.moveTo(item.pts[0][0], item.pts[0][1]);
      for (let k = 1; k < item.pts.length; k++) ctx.lineTo(item.pts[k][0], item.pts[k][1]);
      ctx.closePath();

      if (item.clipped) {
        ctx.globalAlpha = 0.08; ctx.lineWidth = 0.35; ctx.strokeStyle = pal.wire; ctx.stroke();
      } else if (isHi) {
        ctx.globalAlpha = 0.96; ctx.fillStyle = shadeHex(pal.highlight, item.shade); ctx.fill();
        ctx.lineWidth = 1.1; ctx.strokeStyle = pal.highlightStroke; ctx.stroke();
      } else if (isDim) {
        ctx.globalAlpha = isolated ? 0.06 : xray ? 0.08 : 0.14;
        if (!wireframe && !isolated) { ctx.fillStyle = shadeHex(baseFill, item.shade); ctx.fill(); }
        ctx.lineWidth = 0.35; ctx.strokeStyle = pal.wire; ctx.stroke();
      } else if (xray) {
        ctx.globalAlpha = 0.22;
        if (!wireframe) { ctx.fillStyle = shadeHex(baseFill, item.shade); ctx.fill(); }
        ctx.globalAlpha = 0.65; ctx.lineWidth = 0.65; ctx.strokeStyle = pal.wire; ctx.stroke();
      } else {
        ctx.globalAlpha = 1; ctx.lineWidth = wireframe ? 0.95 : 0.45;
        if (!wireframe) { ctx.fillStyle = shadeHex(baseFill, item.shade); ctx.fill(); }
        ctx.strokeStyle = wireframe ? pal.wire : pal.stroke; ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
  }, [mesh, viewMode, yaw, pitch, zoom, pan, explodePct, explodeVecs, wireframe, xray, sliceOn, slicePct, sliceAxis, isolated, showHud, activeGroupIdx, hoveredGroupIdx, hiddenGroups, camFocus, m31Config, domTheme, fullscreen, canvasSize]);

  const hitTestGroup = (clientX: number, clientY: number): number | null => {
    const canvas = canvasRef.current;
    if (!canvas || groupCentroidsRef.current.length === 0) return null;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;
    let best: number | null = null, bestD = 42;
    for (const c of groupCentroidsRef.current) {
      const d = Math.hypot(c.sx - x, c.sy - y);
      if (d < bestD) { bestD = d; best = c.gid; }
    }
    return best;
  };

  const orthoViews = useMemo(() => {
    if (viewMode !== "2d") return [];
    const axes: Array<{ key: "side" | "front" | "rear" | "top" | "iso"; title: string }> = [
      { key: "side", title: "Side" }, { key: "front", title: "Front" },
      { key: "rear", title: "Rear" }, { key: "top", title: "Top Plan" }, { key: "iso", title: "Isometric" },
    ];
    return axes.map((a) => ({ ...a, d: buildOrthoSvgPaths(mesh, a.key, m31Config) }));
  }, [mesh, viewMode, m31Config]);

  const viewerContent = (
    <section
      className="amv-wrap" data-testid="interactive-3d-2d-viewer" data-active-model={mesh.id}
      data-model-count={String(allModelList.length)} data-xray={xray ? "on" : "off"}
      data-isolate={isolated ? "on" : "off"} data-slice={sliceOn ? "on" : "off"}
      data-explode-pct={String(explodePct)} data-fullscreen={fullscreen ? "on" : "off"}
      data-hovered-part={hoveredGroupIdx !== null ? mesh.groups[hoveredGroupIdx] : "none"}
      data-focused-part={activeGroupIdx !== null ? mesh.groups[activeGroupIdx] : "all"}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => { e.preventDefault(); void handleLoadSpatialZip(e.dataTransfer.files?.[0] || null); }}
      aria-label="Interactive offline 3D and 2D orthographic model viewer"
    >
      <div className="amv-head">
        <div>
          <div className="amv-title-row">
            <h3>
              <Icon as={Box} size={16} /> Asset Viewer{" "}
              <HelpPopover label="Asset Viewer shortcuts" testId="help-asset-viewer">
                <Kbd>1-5</Kbd> views, <Kbd>I</Kbd> isolate, <Kbd>Shift+X</Kbd> slice, <Kbd>F</Kbd> frame, Wheel zoom, Shift+drag pan, <Kbd>Esc</Kbd> restore.
              </HelpPopover>
            </h3>
            {packStatus !== null && (
              <span className="cad-status-inline" data-testid="viewer-pack-status">
                {packStatus}
              </span>
            )}
          </div>
        </div>
        <div className="amv-controls-top">
          <label className="amv-select-label">
            <span className="amv-select-text">Model</span>
            <Select
              className="amv-select"
              testId="viewer-model-select"
              label="Model"
              value={mesh.id}
              onChange={(val) => onSelectModel(val)}
              options={allModelList.map((m) => ({ value: m.id, label: m.label }))}
            />
          </label>
          <SegmentedControl
            ariaLabel="Viewer mode"
            value={viewMode}
            onChange={(v) => setViewMode(v)}
            options={[
              { value: "3d", label: "3D", icon: <Icon as={Compass} size={14} />, testId: "viewer-mode-3d" },
              { value: "2d", label: "2D", icon: <Icon as={Layers} size={14} />, testId: "viewer-mode-2d" },
            ]}
          />
          <ExpandButton
            ref={expandBtnRef}
            expanded={fullscreen}
            testId="viewer-fullscreen-btn"
            onToggle={() => (fullscreen ? closeFullscreen() : openFullscreen())}
          />
        </div>
      </div>

      {fullscreen && portrait && !hintDismissed && (
        <div className="amv-portrait-hint" role="status" data-testid="viewer-rotate-state">
          <span>Rotate to landscape for a wider view.</span>
          <ToolbarButton onClick={() => setHintDismissed(true)}>Continue in portrait</ToolbarButton>
        </div>
      )}

      <div className="amv-toolbar-compact">
        {/* Camera presets unified into Onshape-style ViewCube. The
            dock carries the two standing toggles only (RP-105):
            Reset and Load .zip stand in the Tools overflow drawer,
            so at phone width the head's mode group and the dock
            read as two short rows and the canvas keeps the
            viewport. */}
        <ToolbarButton icon={List} active={showParts} data-testid="viewer-parts-toggle" onClick={() => setShowParts((p) => !p)}>
          Parts ({mesh.group_count})
        </ToolbarButton>
        <ToolbarButton icon={SlidersHorizontal} active={showTools} data-testid="viewer-tools-toggle" aria-expanded={showTools} onClick={() => setShowTools((p) => !p)}>
          Tools
        </ToolbarButton>
      </div>

      {showTools && (
        <div className="amv-tools-drawer" data-testid="viewer-tools-drawer">
          {viewMode === "3d" && (
            <>
          <ToolbarButton icon={Eye} active={wireframe} data-testid="viewer-wireframe-btn" onClick={() => setWireframe((w) => !w)}>
            {wireframe ? "Wireframe" : "Shaded"}
          </ToolbarButton>
          <ToolbarButton icon={ScanEye} active={xray} data-testid="viewer-xray-btn" onClick={() => setXray((p) => !p)}>
            X-Ray
          </ToolbarButton>
          <ToolbarButton icon={Focus} active={isolated} data-testid="viewer-isolate-btn" onClick={toggleIsolate}>
            Isolate
          </ToolbarButton>
          <ToolbarButton icon={Scissors} active={sliceOn} data-testid="viewer-slice-btn" onClick={() => setSliceOn((p) => !p)}>
            Slice
          </ToolbarButton>
          <ToolbarButton active={showHud} data-testid="viewer-hud-btn" onClick={() => setShowHud((p) => !p)}>
            HUD
          </ToolbarButton>
          <label className="amv-zoom-label">
            Explode {explodePct}% <Input type="range" min={0} max={100} step={5} value={explodePct} data-testid="viewer-explode-slider" onChange={(e) => setExplodePct(parseInt(e.target.value, 10))} aria-label="Exploded assembly separation" />
          </label>
          {hasConfigGroups && (
            <div className="amv-seg" role="group" aria-label="Asset configuration">
              <Button size="compact" variant={m31Config === "MOBILE" ? "primary" : "secondary"} data-testid="viewer-m31-mobile" onClick={() => setM31Config("MOBILE")}>MOBILE</Button>
              <Button size="compact" variant={m31Config === "STATIONARY" ? "primary" : "secondary"} data-testid="viewer-m31-stationary" onClick={() => setM31Config("STATIONARY")}>STATIONARY</Button>
            </div>
          )}
            </>
          )}
          <ToolbarButton icon={RotateCcw} title="Reset view (hotkey F frames selected)" onClick={resetAll}>
            Reset
          </ToolbarButton>
          <FileTrigger
            ref={packInputRef}
            accept=".zip"
            size="compact"
            buttonClassName="ui-toolbar-btn"
            buttonTestId="load-spatial-zip-btn"
            data-testid="spatial-zip-input"
            title="Load local asset .zip"
            onChange={(e) => { void handleLoadSpatialZip(e.target.files?.[0] || null); e.currentTarget.value = ""; }}
          >
            <Icon as={Upload} size={12} /> Load .zip
          </FileTrigger>
        </div>
      )}

      {viewMode === "3d" && sliceOn && (
        <div className="amv-slice-bar" data-testid="viewer-slice-bar" aria-label="Non-destructive section slice controls">
          <span className="amv-slice-tag">SECTION SLICE ({sliceAxis.toUpperCase()})</span>
          <ToolbarButton active={sliceAxis === "y"} onClick={() => setSliceAxis("y")}>Y-Axis</ToolbarButton>
          <ToolbarButton active={sliceAxis === "z"} onClick={() => setSliceAxis("z")}>Z-Axis</ToolbarButton>
          <Input type="range" min={10} max={98} step={2} value={slicePct} data-testid="viewer-slice-slider" onChange={(e) => setSlicePct(parseInt(e.target.value, 10))} aria-label="Section slice plane position" />
          <span className="amv-slice-val">{slicePct}%</span>
          <ToolbarButton onClick={() => setSliceOn(false)}>Off</ToolbarButton>
        </div>
      )}

      {viewMode === "3d" && showParts && (
        <CadOutliner
          modelId={mesh.id} groups={mesh.groups} activeGroupIdx={activeGroupIdx}
          hoveredGroupIdx={hoveredGroupIdx} hiddenGroups={hiddenGroups} isolated={isolated}
          onSelectGroup={setActiveGroupIdx} onHoverGroup={setHoveredGroupIdx}
          onToggleHidden={(idx) => setHiddenGroups((prev) => ({ ...prev, [idx]: !prev[idx] }))}
          onShowAll={() => { setActiveGroupIdx(null); setIsolated(false); setHiddenGroups({}); }}
        />
      )}

      {viewMode === "3d" ? (
        <div className="amv-stage-layout"><div className="amv-stage">
          <canvas
            ref={canvasRef} width={960} height={540}
            className="amv-canvas"
            data-testid="viewer-3d-canvas"
            onPointerDown={(e) => {
              pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
              if (pointersRef.current.size === 2) {
                const pts = Array.from(pointersRef.current.values());
                pinchDistRef.current = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
                return;
              }
              if (lockOrbit) {
                const hit = hitTestGroup(e.clientX, e.clientY);
                if (hit !== null) setActiveGroupIdx(hit);
                return;
              }
              draggingRef.current = { active: true, pan: e.shiftKey || e.button === 1 || e.button === 2, x: e.clientX, y: e.clientY };
              (e.target as HTMLElement).setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (pointersRef.current.has(e.pointerId)) {
                pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
              }
              if (pointersRef.current.size === 2 && pinchDistRef.current) {
                const pts = Array.from(pointersRef.current.values());
                const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
                const ratio = dist / Math.max(10, pinchDistRef.current);
                pinchDistRef.current = dist;
                setZoom((prev) => clampViewerZoom(prev * ratio));
                return;
              }
              if (!draggingRef.current.active) {
                const hit = hitTestGroup(e.clientX, e.clientY);
                if (hit !== hoveredGroupIdx) setHoveredGroupIdx(hit);
                return;
              }
              const dx = e.clientX - draggingRef.current.x, dy = e.clientY - draggingRef.current.y;
              draggingRef.current.x = e.clientX; draggingRef.current.y = e.clientY;
              if (draggingRef.current.pan) {
                setPan((prev) => ({ x: prev.x + dx, y: prev.y + dy }));
              } else {
                setYaw((prev) => prev + dx * 0.012);
                setPitch((prev) => Math.max(-1.52, Math.min(1.52, prev + dy * 0.01)));
              }
            }}
            onPointerUp={(e) => {
              pointersRef.current.delete(e.pointerId);
              if (pointersRef.current.size < 2) pinchDistRef.current = null;
              draggingRef.current.active = false;
            }}
            onPointerCancel={(e) => {
              pointersRef.current.delete(e.pointerId);
              pinchDistRef.current = null;
              draggingRef.current.active = false;
            }}
            onPointerLeave={() => { draggingRef.current.active = false; setHoveredGroupIdx(null); }}
          />
          {showHud && (
            <>
              <div className="amv-hud-top" data-testid="viewer-hud-top">
                <span>{mesh.label} ({Math.round(zoom * 100)}%)</span>
                {(hoveredGroupIdx !== null || activeGroupIdx !== null) ? `, focus: ${mesh.groups[hoveredGroupIdx ?? activeGroupIdx ?? 0]}` : ""}
                {isolated ? " (ISOLATED)" : ""}
                {(() => {
                  if (!groupIdentity || (hoveredGroupIdx === null && activeGroupIdx === null)) return null;
                  const groupName = mesh.groups[hoveredGroupIdx ?? activeGroupIdx ?? 0];
                  const identity = groupIdentity(groupName);
                  if (!identity) return <span className="amv-hud-detail">, group unbound</span>;
                  return (
                    <span className="amv-hud-detail">
                      {`, record: ${identity.partNumber ?? identity.name} (${identity.itemId})`}
                      {identity.nsn ? `, NSN ${identity.nsn}` : ""}
                      {identity.locationId ? `, at ${identity.locationId}` : ""}
                      {onGroupRecord ? (
                        <>
                          {" "}
                          <ToolbarButton onClick={() => onGroupRecord(identity.itemId)}>
                            Open record
                          </ToolbarButton>
                        </>
                      ) : null}
                    </span>
                  );
                })()}
              </div>
            </>
          )}
          {mesh.basis === "proxy" && (
            <span className="amv-proxy-badge" data-testid="viewer-basis-proxy-badge">
              Stand-in
            </span>
          )}
          <ZoomCluster
            className="amv-stage-zoom"
            testIdPrefix="viewer"
            zoom={zoom}
            onZoomChange={setZoom}
            onReset={() => { setZoom(1.0); setPan({ x: 0, y: 0 }); }}
          />
        </div>
        <aside className="amv-vc-rail" aria-label="View orientation controls">
          <ViewCube activePreset={preset} lockOrbit={lockOrbit} onSnapPreset={applyPreset} onFit={frameSelected} onToggleLockOrbit={() => setLockOrbit((v) => !v)} />
        </aside>
        </div>
      ) : (
        <div className="amv-ortho-grid" data-testid="viewer-2d-ortho-grid">
          {orthoViews.map((ov) => (
            <button
              key={ov.key}
              type="button"
              className="amv-ortho-card"
              data-testid={`viewer-ortho-open-${ov.key}`}
              aria-label={`Open the ${ov.title} projection at reading size`}
              ref={(el) => {
                orthoCardRefs.current.set(ov.key, el);
              }}
              onClick={() => openOrtho(ov.key)}
            >
              <span className="amv-ortho-caption">{ov.title}</span>
              <svg viewBox="0 0 120 96" className="amv-ortho-svg" role="img" aria-label={`${mesh.label} ${ov.title} orthographic projection`}>
                <path d={ov.d} fill="none" stroke="var(--bi-ink)" strokeWidth="0.6" strokeLinejoin="round" />
              </svg>
            </button>
          ))}
        </div>
      )}

      {activeGroupIdx !== null && mesh.groups[activeGroupIdx] && (() => {
        const identity = groupIdentity ? groupIdentity(mesh.groups[activeGroupIdx]) : null;
        return (
          <dl className="cad-inspector" data-testid="cad-property-inspector" aria-label="Selected part inspector">
            <div><dt>Part</dt><dd>{mesh.groups[activeGroupIdx]}</dd></div>
            {identity ? (
              <>
                <div><dt>Record</dt><dd>{identity.name}</dd></div>
                <div><dt>Place</dt><dd>{identity.locationId ?? "Not recorded"}</dd></div>
                <div><dt>Status</dt><dd>On record</dd></div>
              </>
            ) : (
              <div><dt>Status</dt><dd>No record bound</dd></div>
            )}
          </dl>
        );
      })()}
    </section>
  );

  // ZP-03: a projection opens focused at reading size, in the
  // media viewer's focused form: one projection, its own zoom,
  // Escape or Close returning to the grid as it stood.
  const focusedOrtho = focusedOrthoKey
    ? orthoViews.find((ov) => ov.key === focusedOrthoKey) ?? null
    : null;
  if (focusedOrtho && typeof document !== "undefined") {
    return createPortal(
      <div className="amv-fullscreen-backdrop" role="dialog" aria-modal="true" aria-label={`${mesh.label} ${focusedOrtho.title} projection`} data-testid="viewer-ortho-focused-dialog">
        <div className="amv-head">
          <h3>
            {mesh.label} {focusedOrtho.title}
          </h3>
          <ToolbarButton onClick={closeOrtho}>Close</ToolbarButton>
        </div>
        <div className="amv-ortho-focused-stage">
          <svg
            viewBox="0 0 120 96"
            className="amv-ortho-focused-svg"
            style={{ transform: `scale(${orthoZoom})` }}
            role="img"
            aria-label={`${mesh.label} ${focusedOrtho.title} orthographic projection at reading size`}
          >
            <path d={focusedOrtho.d} fill="none" stroke="var(--bi-ink)" strokeWidth="0.6" strokeLinejoin="round" />
          </svg>
        </div>
        <ZoomCluster
          testIdPrefix="ortho"
          zoom={orthoZoom}
          onZoomChange={setOrthoZoom}
          onReset={() => setOrthoZoom(1.0)}
        />
      </div>,
      document.body,
    );
  }

  if (fullscreen && typeof document !== "undefined") {
    return createPortal(
      <div className="amv-fullscreen-backdrop" role="dialog" aria-modal="true" aria-label="Fullscreen Landscape Asset Viewer" data-testid="viewer-fullscreen-dialog">
        {viewerContent}
      </div>,
      document.body,
    );
  }
  return viewerContent;
}
