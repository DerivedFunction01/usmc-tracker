/** Zero-CDN Interactive 3D/2D Mesh & Orthographic SVG Viewer (G-C4 v2.1).
 * Branch A Precision CAD: 64x64 hairline ViewCube + Lock Orbit, reversible Isolate (I / Esc),
 * bidirectional hover-to-highlight BOM <-> 3D geometry sync, and non-destructive Shift+X slice. */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Box, Eye, Focus, Layers, RotateCcw, Compass, ScanEye, Scissors } from "lucide-react";
const EMPTY_EMBEDDED_PACK: EmbeddedMeshPack = { version: "2.1", model_count: 0, par12_obj_count: 0, models: {} } as unknown as EmbeddedMeshPack;
import { CadOutliner } from "./CadOutliner";
import { ViewCube } from "./ViewCube";
import { HelpPopover, Kbd } from "../HelpPopover";
import { hydrateSpatialZip, type Q5FamilyRecord } from "./zipHydrator";
import {
  buildOrthoSvgPaths, computeExplodeVectors, computeGroupBounds,
  type EmbeddedMesh, type EmbeddedMeshPack, getThemePalette, isMobileHiddenGroup,
  prefersReducedMotion, PRESET_ANGLES, PRESET_ORDER, type Preset,
  readDomTheme, shadeHex, type ViewMode,
} from "./viewerMath";

export type { EmbeddedMesh };

const MESH_PACK = EMPTY_EMBEDDED_PACK;
export const EMBEDDED_MODEL_LIST: EmbeddedMesh[] = Object.values(MESH_PACK.models);
export const EMBEDDED_MODEL_COUNT: number = MESH_PACK.model_count;

export interface AssetModelViewerProps {
  selectedModelId: string;
  onSelectModel: (id: string) => void;
  requestedPartName?: string | null;
  onClearRequestedPart?: () => void;
  onQ5FamiliesLoaded?: (families: Q5FamilyRecord[]) => void;
  polarity?: "light" | "dark" | "nvg";
}

export function AssetModelViewer({
  selectedModelId, onSelectModel, requestedPartName, onClearRequestedPart, onQ5FamiliesLoaded, polarity,
}: AssetModelViewerProps) {
  const [hydratedModels, setHydratedModels] = useState<Record<string, EmbeddedMesh>>({});
  const allModelsMap = useMemo(() => ({ ...MESH_PACK.models, ...hydratedModels }), [hydratedModels]);
  const allModelList = useMemo(() => Object.values(allModelsMap), [allModelsMap]);
  const mesh: EmbeddedMesh = allModelsMap[selectedModelId] || allModelList[0] || {
    id: "PRIMARY", label: "No Model Loaded", queue: "", basis: "nominal",
    dimensional_claim: false, vert_count: 0, face_count: 0, group_count: 0,
    groups: [], center: [0, 0, 0], span: 1, bbox: [0, 0, 0, 0, 0, 0], v: [], f: [],
  };

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const draggingRef = useRef<{ active: boolean; x: number; y: number }>({ active: false, x: 0, y: 0 });
  const groupCentroidsRef = useRef<Array<{ gid: number; sx: number; sy: number }>>([]);
  const focusAnimRef = useRef<number>(0);

  const [viewMode, setViewMode] = useState<ViewMode>("3d");
  const [preset, setPreset] = useState<Preset>("iso");
  const [yaw, setYaw] = useState(PRESET_ANGLES.iso.yaw);
  const [pitch, setPitch] = useState(PRESET_ANGLES.iso.pitch);
  const [zoom, setZoom] = useState(1.0);
  const [explodePct, setExplodePct] = useState(0);
  const [wireframe, setWireframe] = useState(false);
  const [xray, setXray] = useState(false);
  const [sliceOn, setSliceOn] = useState(false);
  const [slicePct, setSlicePct] = useState(55);
  const [sliceAxis, setSliceAxis] = useState<"y" | "z">("y");
  const [isolated, setIsolated] = useState(false);
  const [lockOrbit, setLockOrbit] = useState(false);
  const [showHud, setShowHud] = useState(true);
  const [showParts, setShowParts] = useState(false);
  const [activeGroupIdx, setActiveGroupIdx] = useState<number | null>(null);
  const [hoveredGroupIdx, setHoveredGroupIdx] = useState<number | null>(null);
  const [hiddenGroups, setHiddenGroups] = useState<Record<number, boolean>>({});
  const [m31Config, setM31Config] = useState<"MOBILE" | "STATIONARY">("MOBILE");
  const [domTheme, setDomTheme] = useState<string>(() => readDomTheme(polarity));
  const [packStatus, setPackStatus] = useState<string>(EMBEDDED_MODEL_COUNT > 0 ? `embedded (${EMBEDDED_MODEL_COUNT} OBJs)` : "No models embedded");
  const packInputRef = useRef<HTMLInputElement | null>(null);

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
    setActiveGroupIdx(null); setHoveredGroupIdx(null); setIsolated(false); setHiddenGroups({}); setExplodePct(0);
    animateFocusTo({ cx: mesh.center[0], cy: mesh.center[1], cz: mesh.center[2], span: mesh.span });
  }, [mesh.id, mesh.center, mesh.span, animateFocusTo]);

  useEffect(() => {
    if (!requestedPartName) return;
    const idx = mesh.groups.findIndex((g) => g.toLowerCase() === requestedPartName.toLowerCase());
    if (idx >= 0) { setViewMode("3d"); setShowParts(true); setActiveGroupIdx(idx); onClearRequestedPart?.(); }
  }, [requestedPartName, mesh.groups, onClearRequestedPart]);

  useEffect(() => {
    if (activeGroupIdx === null) { animateFocusTo({ cx: mesh.center[0], cy: mesh.center[1], cz: mesh.center[2], span: mesh.span }); return; }
    const b = computeGroupBounds(mesh, activeGroupIdx);
    animateFocusTo({ cx: b.center[0], cy: b.center[1], cz: b.center[2], span: b.span * 1.15 });
  }, [activeGroupIdx, mesh, animateFocusTo]);

  const applyPreset = useCallback((p: Preset) => { setPreset(p); setYaw(PRESET_ANGLES[p].yaw); setPitch(PRESET_ANGLES[p].pitch); }, []);
  const frameSelected = useCallback(() => {
    setZoom(1.0);
    if (activeGroupIdx === null) animateFocusTo({ cx: mesh.center[0], cy: mesh.center[1], cz: mesh.center[2], span: mesh.span });
    else { const b = computeGroupBounds(mesh, activeGroupIdx); animateFocusTo({ cx: b.center[0], cy: b.center[1], cz: b.center[2], span: b.span * 1.15 }); }
  }, [activeGroupIdx, mesh, animateFocusTo]);

  const resetAll = useCallback(() => {
    setActiveGroupIdx(null); setHoveredGroupIdx(null); setIsolated(false); setSliceOn(false); setExplodePct(0);
    applyPreset("iso"); setZoom(1.0);
    animateFocusTo({ cx: mesh.center[0], cy: mesh.center[1], cz: mesh.center[2], span: mesh.span });
  }, [applyPreset, mesh, animateFocusTo]);

  const toggleIsolate = useCallback(() => {
    setIsolated((prev) => {
      if (prev) return false;
      if (activeGroupIdx === null && hoveredGroupIdx !== null) setActiveGroupIdx(hoveredGroupIdx);
      else if (activeGroupIdx === null && mesh.groups.length > 0) setActiveGroupIdx(0);
      return true;
    });
  }, [activeGroupIdx, hoveredGroupIdx, mesh.groups.length]);

  useEffect(() => {
    setDomTheme(readDomTheme(polarity));
    if (typeof document === "undefined" || typeof MutationObserver === "undefined") return;
    const mo = new MutationObserver(() => setDomTheme(readDomTheme()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, [polarity]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName) || t.isContentEditable)) return;
      const k = e.key.toLowerCase();
      if (k === "1" || k === "2" || k === "3" || k === "4" || k === "5") applyPreset(PRESET_ORDER[parseInt(k, 10) - 1]);
      else if (k === "f") frameSelected();
      else if (k === "x" && e.shiftKey) { e.preventDefault(); setSliceOn((prev) => !prev); }
      else if (k === "x") setXray((prev) => !prev);
      else if (k === "i") { e.preventDefault(); toggleIsolate(); }
      else if (k === "h") setShowHud((prev) => !prev);
      else if (k === "escape" && (isolated || activeGroupIdx !== null || sliceOn)) { setIsolated(false); setActiveGroupIdx(null); setSliceOn(false); }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [applyPreset, frameSelected, toggleIsolate, activeGroupIdx, isolated, sliceOn]);

  useEffect(() => {
    if (viewMode !== "3d") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = typeof window !== "undefined" ? Math.min(2, window.devicePixelRatio || 1) : 1;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(240, Math.round(rect.width || 760));
    const h = Math.max(220, Math.round(rect.height || 320));
    const targetW = Math.round(w * dpr);
    const targetH = Math.round(h * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const pal = getThemePalette(domTheme);
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    for (let x = 40; x < w; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 40; y < h; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

    const { v, f, groups, bbox } = mesh;
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    const explodeScale = explodePct / 100;
    const effSpan = camFocus.span * (1 + explodeScale * 0.45);
    const scale = (Math.min(w, h) * 0.72 * zoom) / Math.max(effSpan, 0.01);
    const cxScreen = w * 0.5, cyScreen = h * 0.53;
    const sliceThresh = sliceAxis === "y"
      ? bbox[1] + (bbox[4] - bbox[1]) * (slicePct / 100)
      : bbox[2] + (bbox[5] - bbox[2]) * (slicePct / 100);
    const focusGid = hoveredGroupIdx !== null ? hoveredGroupIdx : activeGroupIdx;
    const drawList: Array<{ z: number; gid: number; pts: Array<[number, number]>; shade: number; clipped: boolean }> = [];
    const gAcc = new Map<number, { sx: number; sy: number; n: number }>();

    for (let i = 0; i < f.length; i++) {
      const face = f[i], gid = face[0];
      if (hiddenGroups[gid]) continue;
      if (isMobileHiddenGroup(groups[gid] || "", m31Config)) continue;
      const ev = explodeVecs[gid] || [0, 0, 0];
      const ex = ev[0] * explodeScale, ey = ev[1] * explodeScale, ez = ev[2] * explodeScale;
      const pts: Array<[number, number]> = [], pzArr: number[] = [];
      let zsum = 0, coordSum = 0;
      for (let k = 1; k < face.length; k++) {
        const vi = face[k] * 3;
        const wx = v[vi] + ex, wy = v[vi + 1] + ey, wz = v[vi + 2] + ez;
        coordSum += sliceAxis === "y" ? wy : wz;
        const dx = wx - camFocus.cx, dy = wy - camFocus.cy, dz = wz - camFocus.cz;
        const rx = dx * cy - dz * sy, rz0 = dx * sy + dz * cy;
        const ry = dy * cp - rz0 * sp, rz = dy * sp + rz0 * cp;
        pts.push([cxScreen + rx * scale, cyScreen - ry * scale]);
        pzArr.push(rz); zsum += rz;
      }
      if (pts.length < 3) continue;
      const clipped = sliceOn && (coordSum / pts.length) > sliceThresh;
      const acc = gAcc.get(gid) || { sx: 0, sy: 0, n: 0 };
      acc.sx += pts[0][0]; acc.sy += pts[0][1]; acc.n += 1;
      gAcc.set(gid, acc);
      const ax = pts[1][0] - pts[0][0], ay = pts[1][1] - pts[0][1], az = pzArr[1] - pzArr[0];
      const bx = pts[2][0] - pts[0][0], by = pts[2][1] - pts[0][1], bz = pzArr[2] - pzArr[0];
      const nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx;
      const len = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
      const shade = 0.58 + 0.52 * Math.abs((nx * 0.35 + ny * -0.55 + nz * 0.75) / len);
      drawList.push({ z: zsum / pts.length, gid, pts, shade, clipped });
    }
    groupCentroidsRef.current = Array.from(gAcc.entries()).map(([gid, a]) => ({ gid, sx: a.sx / a.n, sy: a.sy / a.n }));
    drawList.sort((a, b) => a.z - b.z);

    for (let i = 0; i < drawList.length; i++) {
      const item = drawList[i];
      if (item.clipped && !xray) continue;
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
        if (!wireframe && !isolated) { ctx.fillStyle = shadeHex(pal.fills[item.gid % pal.fills.length], item.shade); ctx.fill(); }
        ctx.lineWidth = 0.35; ctx.strokeStyle = pal.wire; ctx.stroke();
      } else if (xray) {
        ctx.globalAlpha = 0.22;
        if (!wireframe) { ctx.fillStyle = shadeHex(pal.fills[item.gid % pal.fills.length], item.shade); ctx.fill(); }
        ctx.globalAlpha = 0.65; ctx.lineWidth = 0.65; ctx.strokeStyle = pal.wire; ctx.stroke();
      } else {
        ctx.globalAlpha = 1; ctx.lineWidth = wireframe ? 0.95 : 0.45;
        if (!wireframe) { ctx.fillStyle = shadeHex(pal.fills[item.gid % pal.fills.length], item.shade); ctx.fill(); }
        ctx.strokeStyle = wireframe ? pal.wire : pal.stroke; ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;

    // HUD text rendered as crisp HTML overlay inside .amv-stage (0 horizontal stretch)
  }, [mesh, viewMode, yaw, pitch, zoom, explodePct, explodeVecs, wireframe, xray, sliceOn, slicePct, sliceAxis, isolated, showHud, activeGroupIdx, hoveredGroupIdx, hiddenGroups, camFocus, m31Config, domTheme]);

  const hitTestGroup = (clientX: number, clientY: number): number | null => {
    const canvas = canvasRef.current;
    if (!canvas || groupCentroidsRef.current.length === 0) return null;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    let best: number | null = null, bestD = 34;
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

  return (
    <section
      className="amv-wrap" data-testid="interactive-3d-2d-viewer" data-active-model={mesh.id}
      data-model-count={String(allModelList.length)} data-xray={xray ? "on" : "off"}
      data-isolate={isolated ? "on" : "off"} data-slice={sliceOn ? "on" : "off"}
      data-explode-pct={String(explodePct)} data-hovered-part={hoveredGroupIdx !== null ? mesh.groups[hoveredGroupIdx] : "none"}
      data-focused-part={activeGroupIdx !== null ? mesh.groups[activeGroupIdx] : "all"}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => { e.preventDefault(); void handleLoadSpatialZip(e.dataTransfer.files?.[0] || null); }}
      aria-label="Interactive offline 3D and 2D orthographic model viewer"
    >
      <div className="amv-head">
        <div>
          <div className="amv-title-row">
            <h3><Box size={15} aria-hidden="true" /> Asset Viewer <HelpPopover label="Asset Viewer shortcuts" testId="help-asset-viewer"><Kbd>1–5</Kbd> views &middot; <Kbd>I</Kbd> isolate &middot; <Kbd>Shift+X</Kbd> slice &middot; <Kbd>F</Kbd> frame &middot; <Kbd>Esc</Kbd> restore. Zero-CDN Canvas2D + local .zip hydrator.</HelpPopover></h3>
            <span className="cad-status-inline" data-testid="viewer-pack-status"><span className={`cad-dot ${allModelList.length > 0 ? "ok" : "muted"}`} aria-hidden="true" />{packStatus}</span>
            <input ref={packInputRef} type="file" accept=".zip" hidden data-testid="spatial-zip-input" onChange={(e) => { void handleLoadSpatialZip(e.target.files?.[0] || null); e.currentTarget.value = ""; }} />
            <button type="button" className="amv-mini-btn" data-testid="load-spatial-zip-btn" title="Load local asset .zip" onClick={() => packInputRef.current?.click()}>Load Asset .zip</button>
          </div>
          <div className="amv-sub">
            Canvas2D &middot; {allModelList.length > 0 ? `PAR-12: ${MESH_PACK.par12_obj_count ?? 0}` : "No models embedded"}
          </div>
        </div>
        <div className="amv-controls-top">
          <label className="amv-select-label">
            <span className="amv-select-text">Select 3D Model</span>
            <select className="amv-select" data-testid="viewer-model-select" value={mesh.id} onChange={(e) => onSelectModel(e.target.value)}>
              {allModelList.map((m) => (
                <option key={m.id} value={m.id}>[{m.queue}] {m.label} ({m.vert_count}v/{m.face_count}f)</option>
              ))}
            </select>
          </label>
          <div className="amv-seg" role="group" aria-label="Viewer mode">
            <button type="button" className={`bi-nav-btn${viewMode === "3d" ? " active" : ""}`} data-testid="viewer-mode-3d" onClick={() => setViewMode("3d")}>
              <Compass size={13} aria-hidden="true" /> 3D Orbit
            </button>
            <button type="button" className={`bi-nav-btn${viewMode === "2d" ? " active" : ""}`} data-testid="viewer-mode-2d" onClick={() => setViewMode("2d")}>
              <Layers size={13} aria-hidden="true" /> 2D 5-View SVG
            </button>
          </div>
        </div>
      </div>

      {viewMode === "3d" && (
        <div className="sm-breadcrumb" data-testid="viewer-breadcrumb" aria-label="Model focus breadcrumb">
          <button type="button" className={`sm-crumb-btn${activeGroupIdx === null ? " current" : ""}`} onClick={() => { setActiveGroupIdx(null); setIsolated(false); }}>{mesh.id}</button>
          {activeGroupIdx !== null && (
            <>
              <span className="sm-crumb-sep" aria-hidden="true">&rsaquo;</span>
              <span className="sm-crumb-current">{mesh.groups[activeGroupIdx]}{isolated ? " (isolated)" : ""}</span>
              <button type="button" className="amv-mini-btn sm-crumb-back" data-testid="viewer-zoom-back-btn" onClick={() => { setIsolated(false); setActiveGroupIdx(null); }}>Restore (Esc)</button>
            </>
          )}
        </div>
      )}

      <div className="amv-toolbar">
        {viewMode === "3d" && (
          <>
            <div className="amv-seg" role="group" aria-label="Camera presets">
              {PRESET_ORDER.map((p, idx) => (
                <button key={p} type="button" className={`amv-mini-btn${preset === p ? " active" : ""}`} title={`Snap to ${p.toUpperCase()} (hotkey ${idx + 1})`} onClick={() => applyPreset(p)}>
                  {p.toUpperCase()}
                </button>
              ))}
            </div>
            <button type="button" className={`amv-mini-btn${wireframe ? " active" : ""}`} data-testid="viewer-wireframe-btn" onClick={() => setWireframe((w) => !w)}>
              <Eye size={12} aria-hidden="true" /> {wireframe ? "Wireframe" : "Shaded"}
            </button>
            <button type="button" className={`amv-mini-btn${xray ? " active" : ""}`} data-testid="viewer-xray-btn" title="Toggle X-ray (hotkey X)" onClick={() => setXray((p) => !p)}>
              <ScanEye size={12} aria-hidden="true" /> X-Ray
            </button>
            <button type="button" className={`amv-mini-btn${isolated ? " active" : ""}`} data-testid="viewer-isolate-btn" title="Isolate / Ghost others (hotkey I, Esc restores)" onClick={toggleIsolate}>
              <Focus size={12} aria-hidden="true" /> Isolate (I)
            </button>
            <button type="button" className={`amv-mini-btn${sliceOn ? " active" : ""}`} data-testid="viewer-slice-btn" title="Non-destructive clipping slice (hotkey Shift+X)" onClick={() => setSliceOn((p) => !p)}>
              <Scissors size={12} aria-hidden="true" /> Slice
            </button>
            <button type="button" className={`amv-mini-btn${showHud ? " active" : ""}`} data-testid="viewer-hud-btn" onClick={() => setShowHud((p) => !p)}>HUD</button>
            <button type="button" className={`amv-mini-btn${showParts ? " active" : ""}`} data-testid="viewer-parts-toggle" onClick={() => setShowParts((p) => !p)}>
              Outliner ({mesh.group_count})
            </button>
            <label className="amv-zoom-label">Zoom <input type="range" min={0.5} max={2.4} step={0.1} value={zoom} onChange={(e) => setZoom(parseFloat(e.target.value))} aria-label="Model zoom" /></label>
            <label className="amv-zoom-label">Explode {explodePct}% <input type="range" min={0} max={100} step={5} value={explodePct} data-testid="viewer-explode-slider" onChange={(e) => setExplodePct(parseInt(e.target.value, 10))} aria-label="Exploded assembly separation" /></label>
            <button type="button" className="amv-mini-btn" title="Reset framing (hotkey F frames selected)" onClick={resetAll}><RotateCcw size={12} aria-hidden="true" /> Reset</button>
          </>
        )}
        {mesh.id !== "PRIMARY" && (
          <div className="amv-seg" role="group" aria-label="Asset configuration">
            <button type="button" className={`amv-mini-btn${m31Config === "MOBILE" ? " active" : ""}`} data-testid="viewer-m31-mobile" onClick={() => setM31Config("MOBILE")}>MOBILE</button>
            <button type="button" className={`amv-mini-btn${m31Config === "STATIONARY" ? " active" : ""}`} data-testid="viewer-m31-stationary" onClick={() => setM31Config("STATIONARY")}>STATIONARY</button>
          </div>
        )}
      </div>

      {viewMode === "3d" && sliceOn && (
        <div className="amv-slice-bar" data-testid="viewer-slice-bar" aria-label="Non-destructive section slice controls">
          <span className="amv-slice-tag">SECTION SLICE ({sliceAxis.toUpperCase()})</span>
          <button type="button" className={`amv-mini-btn${sliceAxis === "y" ? " active" : ""}`} onClick={() => setSliceAxis("y")}>Y-Axis</button>
          <button type="button" className={`amv-mini-btn${sliceAxis === "z" ? " active" : ""}`} onClick={() => setSliceAxis("z")}>Z-Axis</button>
          <input type="range" min={10} max={98} step={2} value={slicePct} data-testid="viewer-slice-slider" onChange={(e) => setSlicePct(parseInt(e.target.value, 10))} aria-label="Section slice plane position" />
          <span className="amv-slice-val">{slicePct}%</span>
          <button type="button" className="amv-mini-btn" onClick={() => setSliceOn(false)}>Off</button>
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
        <div className="amv-stage">
          <canvas
            ref={canvasRef} width={760} height={320}
            className={`amv-canvas${lockOrbit ? " orbit-locked" : ""}`}
            data-testid="viewer-3d-canvas"
            onPointerDown={(e) => {
              if (lockOrbit) {
                const hit = hitTestGroup(e.clientX, e.clientY);
                if (hit !== null) setActiveGroupIdx(hit);
                return;
              }
              draggingRef.current = { active: true, x: e.clientX, y: e.clientY };
              (e.target as HTMLElement).setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (!draggingRef.current.active) {
                const hit = hitTestGroup(e.clientX, e.clientY);
                if (hit !== hoveredGroupIdx) setHoveredGroupIdx(hit);
                return;
              }
              const dx = e.clientX - draggingRef.current.x, dy = e.clientY - draggingRef.current.y;
              draggingRef.current.x = e.clientX; draggingRef.current.y = e.clientY;
              setYaw((prev) => prev + dx * 0.012);
              setPitch((prev) => Math.max(-1.52, Math.min(1.52, prev + dy * 0.01)));
            }}
            onPointerUp={() => { draggingRef.current.active = false; }}
            onPointerCancel={() => { draggingRef.current.active = false; }}
            onPointerLeave={() => { draggingRef.current.active = false; setHoveredGroupIdx(null); }}
          />
          {showHud && (
            <>
              <div className="amv-hud-top" data-testid="viewer-hud-top">
                {mesh.id} &middot; {mesh.vert_count.toLocaleString()}v / {mesh.face_count.toLocaleString()}f / {mesh.group_count}g
                {(hoveredGroupIdx !== null || activeGroupIdx !== null) ? ` · focus: ${mesh.groups[hoveredGroupIdx ?? activeGroupIdx ?? 0]}` : ""}
                {isolated ? " · ISOLATED" : ""}
                {sliceOn ? ` · slice ${sliceAxis.toUpperCase()}:${slicePct}%` : ""}
                {explodePct > 0 ? ` · explode: ${explodePct}%` : ""}
              </div>
              <div className="amv-hud-bottom" data-testid="viewer-hud-bottom">
                basis: {mesh.basis} · [1-5] [I] [F]
              </div>
            </>
          )}
          <ViewCube activePreset={preset} lockOrbit={lockOrbit} onSnapPreset={applyPreset} onFit={frameSelected} onToggleLockOrbit={() => setLockOrbit((v) => !v)} />
        </div>
      ) : (
        <div className="amv-ortho-grid" data-testid="viewer-2d-ortho-grid">
          {orthoViews.map((ov) => (
            <figure key={ov.key} className="amv-ortho-card">
              <figcaption>{ov.title}</figcaption>
              <svg viewBox="0 0 120 96" className="amv-ortho-svg" role="img" aria-label={`${mesh.label} ${ov.title} orthographic projection`}>
                <path d={ov.d} fill="none" stroke="var(--bi-ink)" strokeWidth="0.6" strokeLinejoin="round" />
              </svg>
            </figure>
          ))}
        </div>
      )}

      <dl className="cad-inspector" data-testid="cad-property-inspector" aria-label="Active model property inspector">
        <div><dt>Asset</dt><dd>{mesh.id}</dd></div>
        <div><dt>Queue</dt><dd>{mesh.queue}</dd></div>
        <div><dt>Topology</dt><dd>{mesh.vert_count.toLocaleString()}v / {mesh.face_count.toLocaleString()}f / {mesh.group_count}g</dd></div>
        <div><dt>Models</dt><dd>{allModelList.length} loaded</dd></div>
        <div><dt>State / PAR-12</dt><dd>{isolated ? "ISO" : sliceOn ? `SLICE ${slicePct}%` : `${explodePct}%`} &middot; {allModelList.length > 0 ? `${MESH_PACK.par12_obj_count ?? 0} OBJs` : "No models"}</dd></div>
      </dl>
    </section>
  );
}
