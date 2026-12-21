/* Verified Spatial Models Reference Panel for G-C4 v1.6. */
import { useCallback, useEffect, useRef, useState } from "react";
import { Radio, ShieldCheck, AlertTriangle, Layers, Compass, Package, Wrench } from "lucide-react";
import { AssetModelViewer } from "./AssetModelViewer";
import { HelpPopover } from "../HelpPopover";
import { GroupedFamilyAccordion } from "./GroupedFamilyAccordion";
import { MroTriageCockpit, type PickZoneId } from "./MroTriageCockpit";
import { RadialQuickMenu, type RadialActionId } from "./RadialQuickMenu";
import { computeSafePaddedViewBox } from "./viewerMath";
import type { Q5FamilyRecord } from "./zipHydrator";
import groupedRaw from "../../../core/data/grouped-families-v2.1.json";
import type { SpatialJumpDetail } from "../CommandPalette";
import { useSpatialModels } from "../../../core/ports";


function DriveAnchorRef({ driveId }: { driveId: string }) {
  if (__BUILD_TARGET__ === "hosted-web") {
    return (
      <a
        className="sm-anchor-link"
        href={`https://drive.google.com/file/d/${driveId}/view`}
        target="_blank"
        rel="noreferrer"
        title={driveId}
        data-drive-id={driveId}
      >
        Drive ref
      </a>
    );
  }
  return (
    <span className="sm-anchor-link" title={`Drive ID: ${driveId}`} data-drive-id={driveId}>
      Drive ref
    </span>
  );
}


export interface SpatialModelsPanelProps {
  population: string;
}

type BayFocusId = "yard" | "bay" | "office" | "cptl" | "tool" | "fuels" | "arff" | "m31_1" | "m31_2" | "yard06";
const BAY_FOCUS_ZONES: Record<BayFocusId, { label: string; parent: BayFocusId | null; vb: [number, number, number, number] }> = {
  yard: { label: "Yard", parent: null, vb: [0, 0, 540, 215] },
  bay: { label: "Bay (20.4×21.4 m)", parent: "yard", vb: [12, 6, 226, 206] },
  office: { label: "BAY-16 Office", parent: "bay", vb: [14, 18, 48, 82] },
  cptl: { label: "CPTL", parent: "bay", vb: [52, 18, 64, 82] },
  tool: { label: "Tool Room", parent: "bay", vb: [104, 16, 74, 86] },
  fuels: { label: "Fuels (NON-EAF)", parent: "bay", vb: [166, 18, 70, 82] },
  arff: { label: "ARFF (NOT EAF)", parent: "bay", vb: [20, 114, 54, 72] },
  m31_1: { label: "Slot #1", parent: "bay", vb: [80, 114, 60, 74] },
  m31_2: { label: "Slot #2", parent: "bay", vb: [142, 114, 60, 74] },
  yard06: { label: "YARD-06 Matting", parent: "yard", vb: [252, 142, 166, 58] },
};

function prefersReducedMotionBay(): boolean {
  if (typeof window === "undefined") return true;
  if (window.location.search.includes("motion=off")) return true;
  return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
}

const fmtMeta = (v: string): string => v.replace(/_/g, " ");

export function SpatialModelsPanel({ population }: SpatialModelsPanelProps) {
  const { data, lastSync, emitSync } = useSpatialModels();
  const [activeModelId, setActiveModelId] = useState<string>("PRIMARY-ASSET");
  const viewerRef = useRef<HTMLDivElement | null>(null);
  const familyRef = useRef<HTMLDivElement | null>(null);
  const [requestedPartName, setRequestedPartName] = useState<string | null>(null);
  const [q5Families, setQ5Families] = useState<Q5FamilyRecord[]>(() => (groupedRaw as unknown as { families: Q5FamilyRecord[] }).families);
  const [q5Hydrated, setQ5Hydrated] = useState(false);
  const [unreturnedOnly, setUnreturnedOnly] = useState(false);
  const [bayFocus, setBayFocus] = useState<BayFocusId>("yard");
  const [activeDrillIdx, setActiveDrillIdx] = useState<number | null>(null);
  const [showPickPath, setShowPickPath] = useState(false);
  const [radialLast, setRadialLast] = useState<string | null>(null);
  const [bayVb, setBayVb] = useState<[number, number, number, number]>(BAY_FOCUS_ZONES.yard.vb);
  const bayVbRef = useRef(bayVb);
  bayVbRef.current = bayVb;
  const bayAnimRef = useRef<number>(0);

  const focusBayZone = useCallback((zone: BayFocusId) => {
    setBayFocus(zone);
    const rawTarget = BAY_FOCUS_ZONES[zone].vb;
    const target = zone === "yard" ? rawTarget : computeSafePaddedViewBox(rawTarget, 0.12);
    if (bayAnimRef.current) cancelAnimationFrame(bayAnimRef.current);
    if (prefersReducedMotionBay()) {
      setBayVb(target);
      return;
    }
    const start = [...bayVbRef.current] as [number, number, number, number];
    const t0 = performance.now();
    const dur = 260;
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      setBayVb([
        start[0] + (target[0] - start[0]) * e,
        start[1] + (target[1] - start[1]) * e,
        start[2] + (target[2] - start[2]) * e,
        start[3] + (target[3] - start[3]) * e,
      ]);
      if (p < 1) bayAnimRef.current = requestAnimationFrame(step);
    };
    bayAnimRef.current = requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    return () => {
      if (bayAnimRef.current) cancelAnimationFrame(bayAnimRef.current);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT", "BUTTON"].includes(target.tagName)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "Escape") {
        const parent = BAY_FOCUS_ZONES[bayFocus].parent;
        if (parent) focusBayZone(parent);
        return;
      }
      if (e.key.toLowerCase() === "z") {
        e.preventDefault();
        const next: BayFocusId = bayFocus === "yard" ? "bay" : bayFocus === "bay" ? "tool" : "yard";
        focusBayZone(next);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [bayFocus, focusBayZone]);


  useEffect(() => {
    if (typeof window === "undefined") return;
    const onJump = (ev: Event) => {
      const detail = (ev as CustomEvent<SpatialJumpDetail>).detail;
      if (!detail) return;
      if (detail.kind === "zone") {
        const z = detail.targetId as BayFocusId;
        if (BAY_FOCUS_ZONES[z]) focusBayZone(z);
      } else if (detail.kind === "model" && detail.modelId) {
        setActiveModelId(detail.modelId);
        emitSync(detail.modelId, detail.modelId);
        viewerRef.current?.scrollIntoView({ behavior: prefersReducedMotionBay() ? "auto" : "smooth", block: "nearest" });
      } else if (detail.kind === "part" && detail.partName) {
        setActiveModelId(detail.modelId || m31.model_id);
        setRequestedPartName(detail.partName);
        emitSync(detail.partName, detail.modelId || m31.model_id);
        viewerRef.current?.scrollIntoView({ behavior: prefersReducedMotionBay() ? "auto" : "smooth", block: "nearest" });
      } else if (detail.kind === "drill" && typeof detail.drillIdx === "number") {
        setActiveDrillIdx(detail.drillIdx);
        const zoneMap: BayFocusId[] = ["cptl", "yard06", "tool", "tool"];
        focusBayZone(zoneMap[detail.drillIdx] || "yard");
      } else if (detail.kind === "family") {
        familyRef.current?.scrollIntoView({ behavior: prefersReducedMotionBay() ? "auto" : "smooth", block: "nearest" });
      }
    };
    window.addEventListener("eaf.spatial.jump", onJump);
    return () => window.removeEventListener("eaf.spatial.jump", onJump);
  }, [focusBayZone, emitSync]);

  const breadcrumbChain: BayFocusId[] = [];
  let cursor: BayFocusId | null = bayFocus;
  while (cursor) {
    breadcrumbChain.unshift(cursor);
    cursor = BAY_FOCUS_ZONES[cursor].parent;
  }

  const openModel = (modelId: string, syncEntity?: string) => {
    setActiveModelId(modelId);
    if (syncEntity) emitSync(syncEntity, modelId);
    viewerRef.current?.scrollIntoView({ behavior: prefersReducedMotionBay() ? "auto" : "smooth", block: "nearest" });
  };
  const { m31_hero: m31, queue2_bay_yard: q2, graduated_queues: gq, hygiene, sync_protocol: sync } = data;
  const isMt = population.toLowerCase().includes("motor") || population.toLowerCase() === "mt";

  if (isMt) {
    return (
      <section className="panel sm-wrap" data-testid="spatial-models-mt-empty" aria-label="Spatial Models">
        <div className="sm-head">
          <div>
            <h2 className="sm-title">Spatial Models &amp; Bay</h2>
            <div className="bi-subtitle">Active pack: {population || "Motor Transport"}</div>
          </div>
        </div>
        <div className="sm-card">
          <p className="wa-sub">
            No bay or equipment mesh contract is attached to this pack yet. EAF reference models are hidden to keep packs strictly isolated.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      className="panel sm-wrap"
      data-testid="spatial-models-v16-panel"
      data-sync-protocol={`${sync.name}:${sync.version}`}
      aria-label="Verified Spatial Models"
    >
      <div className="sm-head">
        <div>
          <div className="sm-kicker cad-status-strip" data-testid="cad-global-status-strip">
            <span className="cad-strip-item"><span className="cad-dot ok" aria-hidden="true" />{m31.model_id} {m31.iteration} {m31.verdict}</span>
            <span className="cad-strip-item"><span className="cad-dot ok" aria-hidden="true" />Q2 {q2.iteration} {q2.verdict}</span>
            <span className="cad-strip-item"><span className="cad-dot ok" aria-hidden="true" />Q3A/3B/3C &middot; Q4 {fmtMeta(gq.queue4.iteration)} &middot; Q5</span>
            <span className="cad-strip-item"><span className="cad-dot ok" aria-hidden="true" />{sync.name} v{sync.version}</span>
            <span className="cad-strip-item"><span className={`cad-dot${isMt ? " warn" : " ok"}`} aria-hidden="true" />{isMt ? "MT Reference Scope (NON-EAF Main)" : "EAF Active Scope"}</span>
          </div>
          <h2 className="sm-title">
            Spatial Models &amp; Bay <HelpPopover label="Spatial Models compliance info" testId="help-spatial-models">Nominal-only (dimensional claim: false) &middot; Offline Zero-SQL &middot; 0 runtime CDN &middot; 0 privacy hits &middot; LOD 0–3 fastener ban.</HelpPopover>
          </h2>
          <div className="bi-subtitle">
            Nominal-only &middot; LOD 0–3
          </div>
        </div>
        <button
          type="button"
          className="bi-nav-btn active sm-sync-btn"
          data-testid="emit-sync-btn"
          onClick={() => emitSync(isMt ? "MT-MAIN-BLDG" : "M31-MOBILITY-BOX_held", isMt ? "Q2_iter-9" : "M31_iter-25")}
        >
          <Radio size={14} aria-hidden="true" /> Emit Sync v{sync.version}
        </button>
      </div>

      {lastSync && (
        <div className="sm-sync-banner" role="status" data-testid="sync-status-banner">
          Sent <code>{lastSync.type}</code> v{lastSync.version} &rarr; <strong>{lastSync.payload.selectedEntityId}</strong> ({lastSync.payload.activeModel}, degraded_to_2d: {String(lastSync.payload.degraded_to_2d)})
        </div>
      )}

      <div className="sm-grid">
        {/* Card 1: Primary Hero Asset */}
        <article className="sm-card" data-testid="m31-iter25-card">
          <div className="sm-card-head">
            <h3>
              <Compass size={15} aria-hidden="true" /> {m31.model_id} Hero &mdash; {m31.iteration} ({m31.verdict})
            </h3>
            <span className="bi-badge ok">{m31.parity.contract_to_obj_ratio} parity</span>
          </div>
          <div className="sm-stat-row">
            <div className="sm-stat">
              <span className="sm-stat-label">OBJ&harr;HTML Parity</span>
              <span className="sm-stat-val">{m31.parity.contract_to_obj_ratio}</span>
              <span className="sm-stat-sub">max_delta={m31.parity.max_delta}</span>
            </div>
            <div className="sm-stat">
              <span className="sm-stat-label">PN Parity</span>
              <span className="sm-stat-val">{m31.pn_parity.matched}/{m31.pn_parity.total}</span>
              <span className="sm-stat-sub">verbatim manifest</span>
            </div>
            <div className="sm-stat">
              <span className="sm-stat-label">Geometry Rule</span>
              <span className="sm-stat-val">{m31.geometry_rule}</span>
              <span className="sm-stat-sub">{m31.held_photo_sources_count} clean photos</span>
            </div>
          </div>

          {/* Unverified P2-4 & Read-Only #35 status overlay */}
          <div className="sm-alert-stack">
            {m31.unverified_flags.map((flag) => (
              <div key={flag.id} className="sm-callout warn" data-testid="p2-4-flag">
                <AlertTriangle size={14} aria-hidden="true" />
                <div>
                  <strong>{flag.id} &middot; {flag.entity_id} ({flag.status})</strong>
                  <div className="sm-callout-text">{flag.note}</div>
                </div>
              </div>
            ))}
            {m31.status_overlays.map((ov, idx) => (
              <div key={`${ov.entity_id}-${idx}`} className="sm-callout neutral" data-testid="m31-status-overlay">
                <ShieldCheck size={14} aria-hidden="true" />
                <div>
                  <strong>Read-only status overlays &middot; {ov.entity_id}</strong>
                  <div className="sm-callout-text">{ov.condition_note}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="sm-anchors">
            <div className="sm-anchors-label">Read-only Drive anchors</div>
            <div role="list" className="sm-anchor-list">
              {Object.entries(m31.drive_anchors).map(([k, a]) => (
                <div role="listitem" key={k}>
                  <span>{fmtMeta(a.title)} </span>
                  <DriveAnchorRef driveId={a.drive_id} />
                </div>
              ))}
            </div>
          </div>
        </article>

        {/* Card 2: Queue 2 Bay & Yard iter-9 */}
        <article className="sm-card" data-testid="q2-iter9-card">
          <div className="sm-card-head">
            <h3>
              <Layers size={15} aria-hidden="true" /> Queue 2 Bay &amp; Yard &mdash; {q2.iteration} ({q2.verdict})
            </h3>
            <span className="bi-badge ok">ARFF {q2.arff_discrepancy.before} &rarr; {q2.arff_discrepancy.after}</span>
          </div>

          {/* Responsive inline SVG real-scale bay & building assignment diagram with hierarchical zoom */}
          <div className="sm-breadcrumb sm-bay-crumbs" data-testid="bay-focus-breadcrumb" aria-label="Bay focus breadcrumb">
            {breadcrumbChain.map((zid, idx) => (
              <span key={zid} className="sm-crumb-item">
                {idx > 0 && <span className="sm-crumb-sep" aria-hidden="true">&rsaquo;</span>}
                <button
                  type="button"
                  className={`sm-crumb-btn${zid === bayFocus ? " current" : ""}`}
                  onClick={() => focusBayZone(zid)}
                >
                  {BAY_FOCUS_ZONES[zid].label}
                </button>
              </span>
            ))}
            <button
              type="button"
              className="amv-mini-btn sm-crumb-back"
              data-testid="strategic-zoom-btn"
              title="Strategic zoom toggle (Z): Yard → Bay → Tool Room"
              onClick={() => focusBayZone(bayFocus === "yard" ? "bay" : bayFocus === "bay" ? "tool" : "yard")}
            >
              Zoom (Z): {bayFocus === "yard" ? "Bay" : bayFocus === "bay" ? "Tool" : "Yard"}
            </button>
            {BAY_FOCUS_ZONES[bayFocus].parent && (
              <button
                type="button"
                className="amv-mini-btn sm-crumb-back"
                data-testid="bay-zoom-back-btn"
                onClick={() => {
                  const p = BAY_FOCUS_ZONES[bayFocus].parent;
                  if (p) focusBayZone(p);
                }}
              >
                Back (Esc)
              </button>
            )}
          </div>
          <div className="sm-svg-wrap" aria-label="Real-scale EAF North Bay versus Motor T Main Building schematic">
            <svg
              viewBox={bayVb.map((n) => n.toFixed(1)).join(" ")}
              className="sm-bay-svg"
              data-testid="bay-floorplan-svg"
              data-focus-zone={bayFocus}
              data-semantic-lod={bayFocus === "yard" ? "strategic" : "detail"}
              role="img"
              aria-label="EAF North Bay 20.4 by 21.4 meters versus Motor T Others 53.0 by 22.5 meters non-EAF"
            >
              {/* Background yard_frame */}
              <rect x="4" y="4" width="532" height="207" rx="6" fill="var(--bi-surface-alt)" stroke="var(--bi-border-strong)" strokeWidth="1" />
              {/* Left: EAF North Bay 20.4 x 21.4 m */}
              <rect x="18" y="24" width="214" height="170" rx="4" fill="var(--bi-surface)" stroke="var(--bi-accent)" strokeWidth="2" />
              <text x="125" y="18" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bi-ink)">EAF North Bay · 20.4 &times; 21.4 m (67 &times; 70 ft)</text>
              {/* West Office Strip BAY-16 (0.0 px flush) */}
              <rect className="sm-bay-clickable" data-testid="bay-zone-office" x="18" y="24" width="38" height="68" fill="var(--bi-accent-soft)" stroke="var(--bi-accent)" strokeWidth="1.2" onClick={() => focusBayZone("office")} />
              <text x="37" y="46" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bi-ink)">BAY-16</text>
              <text x="37" y="56" textAnchor="middle" fontSize="10.5" fill="var(--bi-ink-muted)">D1 / D2</text>
              <line x1="21" y1="74" x2="53" y2="74" stroke="var(--bi-ink-muted)" strokeWidth="1" strokeDasharray="3 2" />
              <text x="37" y="84" textAnchor="middle" fontSize="10.5" fill="var(--bi-ink-muted)">~3rd?</text>
              {/* CPTL north trio flush zero-gap (P2-3 breathing-room polish) */}
              <rect className="sm-bay-clickable" data-testid="bay-zone-cptl" x="56" y="24" width="54" height="68" fill="var(--bi-surface-alt)" stroke="var(--bi-border-strong)" strokeWidth="1" onClick={() => focusBayZone("cptl")} />
              <rect x="61" y="26" width="12" height="8" fill="var(--bi-border-strong)" />
              <rect x="73" y="26" width="18" height="9" fill="var(--bi-accent)" />
              <rect x="91" y="26" width="14" height="8" fill="var(--bi-warn)" />
              <text x="83" y="50" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bi-ink)">CPTL</text>
              <text x="83" y="64" textAnchor="middle" fontSize="10.5" fill="var(--bi-ink-muted)">0-gap trio</text>
              <text x="83" y="76" textAnchor="middle" fontSize="10.5" fill="var(--bi-ink-muted)">3.52 / 5.60m</text>
              {/* Tool room + Grey 6.75m shelf N-S */}
              <rect className="sm-bay-clickable" data-testid="bay-zone-tool" x="110" y="24" width="60" height="68" fill="var(--bi-surface-alt)" stroke="var(--bi-border-strong)" strokeWidth="1" onClick={() => focusBayZone("tool")} />
              <text x="140" y="42" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bi-ink)">Tool</text>
              <rect x="158" y="30" width="9" height="54" fill="var(--bi-ink-muted)" />
              <text x="128" y="51" textAnchor="middle" fontSize="10.5" fill="var(--bi-ink-muted)">Grey N–S</text>
              <text x="128" y="59" textAnchor="middle" fontSize="10.5" fill="var(--bi-ink-muted)" data-testid="tool-dim-label">6.75m/8m</text>
              <line x1="143" y1="57" x2="158" y2="57" stroke="var(--bi-ink-muted)" strokeWidth="0.6" strokeDasharray="2 1" />
              {/* Fuels (NOT EAF) */}
              <rect className="sm-bay-clickable" data-testid="bay-zone-fuels" x="170" y="24" width="62" height="68" fill="var(--bi-warn-soft)" stroke="var(--bi-warn)" strokeWidth="1" onClick={() => focusBayZone("fuels")} />
              <text x="201" y="56" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bi-warn)">Fuels</text>
              <text x="201" y="66" textAnchor="middle" fontSize="10.5" fill="var(--bi-warn)">NON-EAF</text>
              {/* Open BAY-18 corridor */}
              <text x="48" y="106" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bi-ok)">BAY-18 open</text>
              {/* SW ARFF + twin primary asset slots */}
              <rect className="sm-bay-clickable" data-testid="bay-zone-arff" x="24" y="122" width="44" height="58" rx="2" fill="var(--bi-warn-soft)" stroke="var(--bi-warn)" strokeWidth="1" strokeDasharray="3 2" onClick={() => focusBayZone("arff")} />
              <text x="46" y="149" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bi-warn)">ARFF</text>
              <text x="46" y="159" textAnchor="middle" fontSize="10.5" fill="var(--bi-warn)">NOT EAF</text>
              <g className="sm-bay-clickable" role="button" tabIndex={0} aria-label="Open primary asset slot 1 in interactive 3D/2D viewer" data-testid="bay-click-m31-1" onClick={() => { focusBayZone("m31_1"); openModel(m31.model_id, "UNIT-1"); }} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openModel(m31.model_id, "UNIT-1"); } }}>
                <rect x="86" y="120" width="48" height="60" rx="2" fill="var(--bi-ok-soft)" stroke="var(--bi-ok)" strokeWidth="1.4" />
                <text x="110" y="148" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bi-ok)">Slot #1</text>
                <text x="110" y="158" textAnchor="middle" fontSize="10.5" fill="var(--bi-ok)">iter-25</text>
              </g>
              <g className="sm-bay-clickable" role="button" tabIndex={0} aria-label="Open primary asset slot 2 in interactive 3D/2D viewer" data-testid="bay-click-m31-2" onClick={() => { focusBayZone("m31_2"); openModel(m31.model_id, "UNIT-2"); }} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openModel(m31.model_id, "UNIT-2"); } }}>
                <rect x="148" y="120" width="48" height="60" rx="2" fill="var(--bi-ok-soft)" stroke="var(--bi-ok)" strokeWidth="1.4" />
                <text x="172" y="148" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bi-ok)">Slot #2</text>
                <text x="172" y="158" textAnchor="middle" fontSize="10.5" fill="var(--bi-ok)">iter-25</text>
              </g>
              {/* South doors 60% */}
              <line x1="60" y1="194" x2="104" y2="194" stroke="var(--bi-ink)" strokeWidth="3.5" />
              <line x1="146" y1="194" x2="190" y2="194" stroke="var(--bi-ink)" strokeWidth="3.5" />
              <text x="125" y="206" textAnchor="middle" fontSize="10.5" fill="var(--bi-ink-muted)">South Doors 12.2 m (60%) · 4.1 m clear/side</text>

              {/* Right: Motor T / Others (NON-EAF) + YARD-06 */}
              <rect x="260" y="24" width="260" height="112" rx="4" fill="var(--bi-surface)" stroke="var(--bi-border-strong)" strokeWidth="1.5" strokeDasharray="5 3" />
              <text x="390" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--bi-ink)">Motor T / Others</text>
              <text x="390" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bi-warn)">NON-EAF · 53.0 &times; 22.5 m (174 &times; 74 ft)</text>
              <text x="390" y="104" textAnchor="middle" fontSize="10.5" fill="var(--bi-ink-muted)">Aerial ISO proxy · 0.1232 m/px (n=7)</text>

              {/* YARD-06 Matting */}
              <rect className="sm-bay-clickable" data-testid="bay-zone-yard06" x="260" y="150" width="150" height="44" rx="4" fill="var(--bi-accent-soft)" stroke="var(--bi-accent)" strokeWidth="1.2" onClick={() => focusBayZone("yard06")} />
              <text x="342" y="170" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bi-ink)">YARD-06 · EAF Matting</text>
              <text x="335" y="182" textAnchor="middle" fontSize="10.5" fill="var(--bi-ink-muted)">Banded Matting Packs · 0 privacy hits</text>

              {/* 20ft ISO Ref (P2-2: text-anchor=end with x<=viewBoxWidth-12, hidden in zoomed bay views) */}
              {(bayFocus === "yard" || bayFocus === "yard06") && (
                <g data-testid="bay-iso-ref-group">
                  <rect x="424" y="150" width="96" height="44" rx="4" fill="var(--bi-surface)" stroke="var(--bi-border-strong)" strokeWidth="1" />
                  <text x="508" y="170" textAnchor="end" fontSize="10.5" fontWeight="700" fill="var(--bi-ink)">20 ft ISO Ref</text>
                  <text x="508" y="182" textAnchor="end" fontSize="10.5" fill="var(--bi-ink-muted)">Scale proxy only</text>
                </g>
              )}
              {/* Branch B semantic glyph badge swapped at wide yard zoom threshold */}
              {bayFocus === "yard" && (
                <g data-testid="semantic-yard-glyph" aria-hidden="true">
                  <rect x="24" y="30" width="12" height="10" rx="1" fill="var(--bi-accent)" />
                  <text x="30" y="37" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bi-active-ink)">EAF</text>
                </g>
              )}
              {/* Branch C directed pick-path polyline overlay (1->2->3->4) */}
              {showPickPath && (
                <g data-testid="bay-pick-path-overlay" pointerEvents="none">
                  <polyline
                    points="138,72 66,48 110,134 274,172"
                    fill="none"
                    stroke="var(--bi-accent)"
                    strokeWidth="1.6"
                    strokeDasharray="4 2"
                  />
                  {[
                    { n: "1", x: 138, y: 72 },
                    { n: "2", x: 66, y: 48 },
                    { n: "3", x: 110, y: 134 },
                    { n: "4", x: 274, y: 172 },
                  ].map((pt) => (
                    <g key={`pk-${pt.n}`}>
                      <circle cx={pt.x} cy={pt.y} r="6.2" fill="var(--bi-accent)" stroke="var(--bi-surface)" strokeWidth="1" />
                      <text x={pt.x} y={pt.y + 2.1} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bi-active-ink)">{pt.n}</text>
                    </g>
                  ))}
                </g>
              )}
              {/* 4 clickable spatial pins for open drill-visit items (suppressed when pick-path active to prevent overlap) */}
              {!showPickPath && (
                <g data-testid="bay-base-drill-pins">
                  <g className="sm-bay-clickable" data-testid="drill-pin-0" role="button" tabIndex={0} aria-label="Drill item 1: Red 950 and black cabinet photos" onClick={() => { setActiveDrillIdx(0); focusBayZone("cptl"); }}>
                    <circle cx="65" cy="43" r="5.2" fill="var(--bi-warn)" stroke="var(--bi-surface)" strokeWidth="1" />
                    <text x="65" y="45.1" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bi-active-ink)">1</text>
                  </g>
                  <g className="sm-bay-clickable" data-testid="drill-pin-1" role="button" tabIndex={0} aria-label="Drill item 2: F95 matting panel width" onClick={() => { setActiveDrillIdx(1); focusBayZone("yard06"); }}>
                    <circle cx="272" cy="160" r="5.2" fill="var(--bi-warn)" stroke="var(--bi-surface)" strokeWidth="1" />
                    <text x="272" y="162.1" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bi-active-ink)">2</text>
                  </g>
                  <g className="sm-bay-clickable" data-testid="drill-pin-2" role="button" tabIndex={0} aria-label="Drill item 3: XX-Large calibrated case length" onClick={() => { setActiveDrillIdx(2); focusBayZone("tool"); }}>
                    <circle cx="122" cy="34" r="5.2" fill="var(--bi-warn)" stroke="var(--bi-surface)" strokeWidth="1" />
                    <text x="122" y="36.1" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bi-active-ink)">3</text>
                  </g>
                  <g className="sm-bay-clickable" data-testid="drill-pin-3" role="button" tabIndex={0} aria-label="Drill item 4: Grey Shelf multimeter ITM-01200" onClick={() => { setActiveDrillIdx(3); focusBayZone("tool"); }}>
                    <circle cx="148" cy="79" r="5.2" fill="var(--bi-warn)" stroke="var(--bi-surface)" strokeWidth="1" />
                    <text x="148" y="81.1" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bi-active-ink)">4</text>
                  </g>
                </g>
              )}
            </svg>
          </div>

          <div role="list" className="sm-assert-list">
            {q2.layout_assertions.map((a) => (
              <div role="listitem" key={a.id}>
                <span className="bi-badge ok">{a.status}</span>
                <span><strong>{a.label}:</strong> {fmtMeta(a.detail)}</span>
              </div>
            ))}
          </div>

          <div className="sm-drill-box" data-testid="q2-open-drill-items">
            <div className="sm-anchors-label">Drill-Visit Items (4)</div>
            <ol className="sm-drill-list">
              {q2.open_drill_visit_items.map((item, idx) => (
                <div role="listitem" key={idx} className={activeDrillIdx === idx ? "sm-drill-active" : undefined} data-testid={`drill-item-${idx}`}>{item}</div>
              ))}
            </ol>
          </div>

          <div className="sm-anchors">
            <div className="sm-anchors-label">Read-only Drive anchors</div>
            <div role="list" className="sm-anchor-list">
              {Object.entries(q2.drive_anchors).map(([k, a]) => (
                <div role="listitem" key={k}>
                  <span>{fmtMeta(a.title)} </span>
                  <DriveAnchorRef driveId={a.drive_id} />
                </div>
              ))}
            </div>
          </div>
        </article>
      </div>


      {/* Branch C: Pinned Split-Pane MRO Triage & Pick-Path Speedrunner */}
      <MroTriageCockpit
        onFocusPickZone={(z: PickZoneId) => focusBayZone(z)}
        showPickPathOverlay={showPickPath}
        onTogglePickPathOverlay={() => setShowPickPath((v) => !v)}
        onInspectM31={() => openModel(m31.model_id, "UNIT-1")}
      />

      {/* Real Offline Interactive 3D / 2D Asset Viewer (29 real OBJs embedded) */}
      <div ref={viewerRef}>
        <AssetModelViewer
          selectedModelId={activeModelId}
          onSelectModel={(id) => {
            setActiveModelId(id);
            emitSync(id, id);
          }}
          requestedPartName={requestedPartName}
          onClearRequestedPart={() => setRequestedPartName(null)}
          onQ5FamiliesLoaded={(fams) => {
            setQ5Families(fams);
            setQ5Hydrated(true);
          }}
        />
      </div>

      {/* Graduated Support & Parametric Queues (3A · 3B · 3C · 4) */}
      <div className="sm-q-section" data-testid="graduated-queues-section">
        <div className="sm-q-head">
          <h3>
            <Package size={15} aria-hidden="true" /> Graduated Queues &mdash; 3A, 3B, 3C &amp; 4 (Proxy Reference Coverage)
          </h3>
          <span className="bi-badge neutral">
            basis: &quot;proxy&quot; &middot; dimensional claim: false
          </span>
        </div>

        <div className="sm-q-grid">
          {/* Queue 3A */}
          <article className="sm-card" data-testid="q3a-card">
            <div className="sm-card-head">
              <h3>{fmtMeta(gq.queue3a.title)}</h3>
              <span className="bi-badge ok">{fmtMeta(gq.queue3a.iteration)} &middot; {fmtMeta(gq.queue3a.status)}</span>
            </div>
            <div className="sm-q-meta">
              <span>basis: <code>{fmtMeta(gq.queue3a.basis)}</code> </span>
              <span>dimensional claim: <code>{String(gq.queue3a.dimensional_claim)}</code> </span>
              <button type="button" className="amv-inline-btn" data-testid="open-q3a-hmmwv" onClick={() => openModel("MT-M998", "MT-M998")}>View 3D/2D</button>
            </div>
            <div role="list" className="sm-q-list">
              {gq.queue3a.items.map((it) => (
                <div role="listitem" key={it.entity_id}>
                  <strong>{fmtMeta(it.label)}</strong> (<code>{it.entity_id}</code>) &mdash; {it.rows} rows &middot; {fmtMeta(it.detail)}
                </div>
              ))}
            </div>
            <div className="sm-anchors">
              <div className="sm-anchors-label">Read-only Drive anchors ({gq.queue3a.folder_id})</div>
              <div role="list" className="sm-anchor-list">
                {Object.entries(gq.queue3a.drive_anchors).map(([k, a]) => (
                  <div role="listitem" key={k}>
                    <span>{fmtMeta(a.title)} </span>
                    <DriveAnchorRef driveId={a.drive_id} />
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* Queue 3B */}
          <article className="sm-card" data-testid="q3b-card">
            <div className="sm-card-head">
              <h3>{fmtMeta(gq.queue3b.title)}</h3>
              <span className="bi-badge ok">{fmtMeta(gq.queue3b.iteration)} &middot; {fmtMeta(gq.queue3b.status)}</span>
            </div>
            <div className="sm-q-meta">
              <span>basis: <code>{fmtMeta(gq.queue3b.basis)}</code> </span>
              <span>dimensional claim: <code>{String(gq.queue3b.dimensional_claim)}</code> </span>
              <span>{gq.queue3b.dcp_roster_count}/51 DCP roster &middot; {gq.queue3b.entity_id_count} IDs</span>
            </div>
            <div role="list" className="sm-q-list">
              {gq.queue3b.items.map((m) => (
                <div role="listitem" key={m.file}>
                  <strong>{fmtMeta(m.system)}</strong> &mdash; {m.verts.toLocaleString()}v / {m.faces.toLocaleString()}f / {m.groups}g (<code>{fmtMeta(m.basis)}</code>) <button type="button" className="amv-inline-btn" onClick={() => openModel(m.file.includes("geoprobe") ? "MAJ-02-GEOPROBE" : "MAJ-01-DCP-F83", m.file.includes("geoprobe") ? "MAJ-02-GEOPROBE" : "MAJ-01-DCP-F83")}>3D/2D</button>
                </div>
              ))}
            </div>
            <div className="sm-anchors">
              <div className="sm-anchors-label">Read-only Drive anchors ({gq.queue3b.folder_id})</div>
              <div role="list" className="sm-anchor-list">
                {Object.entries(gq.queue3b.drive_anchors).map(([k, a]) => (
                  <div role="listitem" key={k}>
                    <span>{fmtMeta(a.title)} </span>
                    <DriveAnchorRef driveId={a.drive_id} />
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* Queue 3C */}
          <article className="sm-card" data-testid="q3c-card">
            <div className="sm-card-head">
              <h3>{fmtMeta(gq.queue3c.title)}</h3>
              <span className="bi-badge ok">{fmtMeta(gq.queue3c.iteration)} &middot; {gq.queue3c.total_proxied_rows} rows</span>
            </div>
            <div className="sm-q-meta">
              <span>basis: <code>{fmtMeta(gq.queue3c.basis)}</code> </span>
              <span>dimensional claim: <code>{String(gq.queue3c.dimensional_claim)}</code> </span>
              <span>{gq.queue3c.obj_count} OBJs &middot; {gq.queue3c.ortho_svg_count} SVGs ({gq.queue3c.eaf_rows} EAF / {gq.queue3c.mt_rows} MT)</span>
            </div>
            <div className="sm-q-table-wrap">
              <table className="sm-q-table" aria-label="Queue 3C 10 proxy asset meshes">
                <thead>
                  <tr>
                    <th>Asset ID</th>
                    <th>Rows</th>
                    <th>Mesh</th>
                  </tr>
                </thead>
                <tbody>
                  {gq.queue3c.assets.map((a) => (
                    <tr key={a.entity_id}>
                      <td><button type="button" className="amv-link-btn" onClick={() => openModel(a.entity_id, a.entity_id)}><code>{a.entity_id}</code></button></td>
                      <td>{a.rows}</td>
                      <td>{a.verts}v/{a.faces}f/{a.groups}g</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="sm-anchors">
              <div className="sm-anchors-label">Read-only Drive anchors ({gq.queue3c.folder_id})</div>
              <div role="list" className="sm-anchor-list">
                {Object.entries(gq.queue3c.drive_anchors).map(([k, a]) => (
                  <div role="listitem" key={k}>
                    <span>{fmtMeta(a.title)} </span>
                    <DriveAnchorRef driveId={a.drive_id} />
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>

        {/* Queue 4 Full-Width Parametric Families Card */}
        <article className="sm-card sm-q4-card" data-testid="q4-card">
          <div className="sm-card-head">
            <h3>
              <Wrench size={15} aria-hidden="true" /> {fmtMeta(gq.queue4.title)} &mdash; {fmtMeta(gq.queue4.iteration)} ({fmtMeta(gq.queue4.status)})
            </h3>
            <span className="bi-badge ok">
              {gq.queue4.family_count} families &middot; {gq.queue4.svg_count} SVGs &middot; {gq.queue4.obj_count} OBJs &middot; {gq.queue4.total_rows.toLocaleString()} rows
            </span>
          </div>
          <div className="sm-q-meta">
            <span>basis: <code>{fmtMeta(gq.queue4.basis)}</code> </span>
            <span>dimensional claim: <code>{String(gq.queue4.dimensional_claim)}</code> </span>
            <span>modeled: <strong>{gq.queue4.modeled_template_rows}</strong> rows</span>
            <span className="bi-badge warn">
              PAR-12 LOD 0–3 BAN: {gq.queue4.banned_fastener_rows} rows &middot; {gq.queue4.par12_obj_count} OBJs
            </span>
          </div>
          <div ref={familyRef}>
            <GroupedFamilyAccordion
              families={q5Families}
              hydratedFromZip={q5Hydrated}
              onSelectArchetypeModel={(modelId) => openModel(modelId, modelId)}
              unreturnedOnly={unreturnedOnly}
              onToggleUnreturnedOnly={() => setUnreturnedOnly((v) => !v)}
            />
          </div>
          <div className="sm-par-grid">
            {gq.queue4.families.map((fam) => (
              <div
                key={fam.entity_id}
                className={`sm-par-chip${fam.discrete_mesh_allowed ? " clickable" : " banned"}`}
                onClick={() => { if (fam.discrete_mesh_allowed) openModel(fam.entity_id, fam.entity_id); }}
                role={fam.discrete_mesh_allowed ? "button" : undefined}
                tabIndex={fam.discrete_mesh_allowed ? 0 : undefined}
                onKeyDown={(e) => { if (fam.discrete_mesh_allowed && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openModel(fam.entity_id, fam.entity_id); } }}
                data-testid={`par-chip-${fam.entity_id}`}
              >
                <div className="sm-par-top">
                  <code>{fam.entity_id}</code>
                  <span className="sm-par-rows">{fam.rows}</span>
                </div>
                <div className="sm-par-name">{fam.short_name}</div>
                <div className="sm-par-sub">
                  {fam.discrete_mesh_allowed ? `${fam.variants} var · ${fam.basis}` : "BANNED · 0 OBJs"}
                </div>
              </div>
            ))}
          </div>
          <div className="sm-anchors">
            <div className="sm-anchors-label">Read-only Drive anchors ({gq.queue4.folder_id})</div>
            <div role="list" className="sm-anchor-list sm-anchor-grid">
              {Object.entries(gq.queue4.drive_anchors).map(([k, a]) => (
                <div role="listitem" key={k}>
                  <span>{fmtMeta(a.title)} </span>
                  <DriveAnchorRef driveId={a.drive_id} />
                </div>
              ))}
            </div>
          </div>
        </article>
      </div>

      {/* Branch B: 390px-only 5-wedge radial quick-action menu */}
      <RadialQuickMenu
        lastActionLabel={radialLast}
        onAction={(act: RadialActionId) => {
          if (act === "inspect") openModel(m31.model_id, "UNIT-1");
          else if (act === "pin") focusBayZone("tool");
          setRadialLast(`Action: ${act.replace("_", " ")}`);
        }}
      />

      <div className="sm-hygiene-bar" data-testid="hygiene-bar">
        <span><strong>Privacy exclusions:</strong> {hygiene.excluded_photos.join(", ")}</span>
        <span><strong>Runtime CDN:</strong> {hygiene.runtime_cdn_count}</span>
        <span><strong>Privacy hits:</strong> {hygiene.privacy_hits}</span>
        <span><strong>LOD 0–3 fastener ban:</strong> {hygiene.lod_0_3_fastener_ban_respected ? "PASS" : "FAIL"}</span>
      </div>
    </section>
  );
}
