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
import groupedRawByPack from "virtual:pack-data/grouped-families-v2.1";
import { selectPackScopedData } from "../../../core/packIsolation";
import type { SpatialJumpDetail } from "../CommandPalette";
import { useSpatialModels } from "../../../core/ports";
import { Badge, Button, StatusBanner, DataTable } from "../../../ui";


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
        Source
      </a>
    );
  }
  return null;
}


export interface SpatialModelsPanelProps {
  population: string;
}

type BayFocusId = "yard" | "bay" | "office" | "cptl" | "tool" | "fuels" | "arff" | "m31_1" | "m31_2" | "yard06";
const BAY_FOCUS_ZONES: Record<BayFocusId, { label: string; parent: BayFocusId | null; vb: [number, number, number, number] }> = {
  yard: { label: "Yard", parent: null, vb: [0, 0, 740, 340] },
  bay: { label: "Bay (20.4×21.4 m)", parent: "yard", vb: [10, 6, 368, 326] },
  office: { label: "BAY-16 Office", parent: "bay", vb: [14, 30, 88, 108] },
  cptl: { label: "CPTL", parent: "bay", vb: [100, 30, 96, 108] },
  tool: { label: "Tool Room", parent: "bay", vb: [194, 30, 96, 108] },
  fuels: { label: "Fuels (Out of Scope)", parent: "bay", vb: [288, 30, 88, 108] },
  arff: { label: "ARFF (Out of Scope)", parent: "bay", vb: [24, 162, 92, 98] },
  m31_1: { label: "Slot #1", parent: "bay", vb: [130, 162, 96, 98] },
  m31_2: { label: "Slot #2", parent: "bay", vb: [240, 162, 96, 98] },
  yard06: { label: "YARD-06 Matting", parent: "yard", vb: [396, 186, 200, 92] },
};

function prefersReducedMotionBay(): boolean {
  if (typeof window === "undefined") return true;
  if (window.location.search.includes("motion=off")) return true;
  return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
}

const fmtMeta = (v: string): string => v.replace(/_/g, " ");

export function SpatialModelsPanel({ population }: SpatialModelsPanelProps) {
  const { data, lastSync, emitSync } = useSpatialModels(population);
  const [activeModelId, setActiveModelId] = useState<string>("PRIMARY-ASSET");
  const viewerRef = useRef<HTMLDivElement | null>(null);
  const familyRef = useRef<HTMLDivElement | null>(null);
  const [requestedPartName, setRequestedPartName] = useState<string | null>(null);
  const [q5Families, setQ5Families] = useState<Q5FamilyRecord[]>(() => {
    const scoped = selectPackScopedData(groupedRawByPack as unknown as Record<string, { families?: Q5FamilyRecord[] }>, population);
    return Array.isArray(scoped?.families) ? scoped.families : [];
  });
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
        const fallbackModelId = data?.m31_hero?.model_id || "PRIMARY-ASSET";
        setActiveModelId(detail.modelId || fallbackModelId);
        setRequestedPartName(detail.partName);
        emitSync(detail.partName, detail.modelId || fallbackModelId);
        viewerRef.current?.scrollIntoView({ behavior: prefersReducedMotionBay() ? "auto" : "smooth", block: "nearest" });
      } else if (detail.kind === "drill" && typeof detail.drillIdx === "number") {
        setActiveDrillIdx(detail.drillIdx);
        const zoneMap: BayFocusId[] = ["cptl", "yard06", "tool", "tool"];
        focusBayZone(zoneMap[detail.drillIdx] || "yard");
      } else if (detail.kind === "family") {
        familyRef.current?.scrollIntoView({ behavior: prefersReducedMotionBay() ? "auto" : "smooth", block: "nearest" });
      }
    };
    window.addEventListener("tracker.spatial.jump", onJump);
    return () => window.removeEventListener("tracker.spatial.jump", onJump);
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
  const isMt = population.toLowerCase().includes("motor") || population.toLowerCase() === "mt";

  if (isMt) {
    const mtArchetypes = [
      { id: "ARCH-HMMWV-CARGO", label: "HMMWV M1152A1 Cargo", family: "HMMWV", dims: "4.93 x 2.31 x 1.91 m" },
      { id: "ARCH-HMMWV-ARM", label: "HMMWV M1151A1 Armament", family: "HMMWV", dims: "4.93 x 2.31 x 1.99 m" },
      { id: "ARCH-HMMWV-CMD", label: "HMMWV M1165A1 Command", family: "HMMWV", dims: "4.93 x 2.21 x 1.91 m" },
      { id: "ARCH-MTVR", label: "MTVR MK23 Cargo", family: "MTVR", dims: "7.99 x 2.49 x 3.59 m" },
      { id: "ARCH-JLTV", label: "JLTV M1279 Utility", family: "JLTV", dims: "6.20 x 2.50 x 2.60 m" },
      { id: "ARCH-TRAILER", label: "M1102 Light Tactical Trailer", family: "Trailer", dims: "3.35 x 2.13 x 1.40 m" },
      { id: "ARCH-WRECKER", label: "MTVR MK36 Wrecker", family: "MTVR", dims: "8.84 x 2.49 x 3.59 m" },
    ];
    return (
      <section className="panel sm-wrap" data-testid="spatial-models-mt-panel" aria-label="Vehicle Fleet Spatial Models">
        <div className="sm-head">
          <div>
            <h2 className="sm-title">Spatial Models &amp; Fleet Archetypes</h2>
            <div className="bi-subtitle">Active pack: {population || "Vehicle Fleet"}. 7 embedded vehicle archetypes, nominal only.</div>
          </div>
        </div>
        <div ref={viewerRef}>
          <AssetModelViewer
            population={population}
            selectedModelId={activeModelId.startsWith("ARCH-") ? activeModelId : "ARCH-HMMWV-CARGO"}
            onSelectModel={(id) => {
              setActiveModelId(id);
              emitSync(id, id);
            }}
          />
        </div>
        <div className="amv-mt-arch-grid" aria-label="Vehicle fleet archetypes">
          {mtArchetypes.map((a) => (
            <Button
              key={a.id}
              variant="ghost"
              className={`amv-mt-arch-card${activeModelId === a.id ? " active" : ""}`}
              onClick={() => setActiveModelId(a.id)}
            >
              <span className="amv-mt-arch-title">{a.label}</span>
              <span className="amv-mt-arch-meta">{a.family}, {a.dims}</span>
            </Button>
          ))}
        </div>
      </section>
    );
  }

  if (!data) {
    return (
      <section className="panel sm-wrap" data-testid="missing-spatial-surface" aria-label="Spatial models unavailable">
        <div className="sm-head">
          <div>
            <h2 className="sm-title">Spatial Models</h2>
            <div className="bi-subtitle">
              No spatial models layer declared for active pack <code>{population || "none"}</code>. Cross-pack fallback is disabled.
            </div>
          </div>
        </div>
      </section>
    );
  }

  const { m31_hero: m31, queue2_bay_yard: q2, graduated_queues: gq, hygiene, sync_protocol: sync } = data;

  return (
    <section
      className="panel sm-wrap"
      data-testid="spatial-models-v16-panel"
      data-sync-protocol={`${sync.name}:${sync.version}`}
      aria-label="Verified Spatial Models"
    >
      <div className="sm-head">
        <div>
          <h2 className="sm-title">
            Spatial Models &amp; Bay <HelpPopover label="Spatial Models info" testId="help-spatial-models">Nominal reference models for offline inspection (not dimensional drawings).</HelpPopover>
          </h2>
          <div className="bi-subtitle">
            Active Pack Scope: nominal reference models (offline)
          </div>
        </div>
        <Button
          className="bi-nav-btn sm-sync-btn"
          data-testid="emit-sync-btn"
          onClick={() => emitSync("M31-MOBILITY-BOX_held", m31.model_id)}
        >
          <Radio size={14} aria-hidden="true" /> Sync Selection
        </Button>
      </div>

      {/* Elevated Interactive 3D / 2D Asset Viewer (29 embedded OBJs, above fold) */}
      <div ref={viewerRef}>
        <AssetModelViewer
          population={population}
          selectedModelId={activeModelId === "PRIMARY-ASSET" ? m31.model_id : activeModelId}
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

      {lastSync && (
        <StatusBanner tone="ok" compact className="sm-sync-banner" testId="sync-status-banner">
          Synced <strong>{lastSync.payload.selectedEntityId}</strong> ({lastSync.payload.activeModel}, {lastSync.payload.degraded_to_2d ? "2D fallback" : "3D active"})
        </StatusBanner>
      )}

      <div className="sm-grid">
        {/* Card 1: Primary Hero Asset */}
        <article className="sm-card" data-testid="m31-iter25-card">
          <div className="sm-card-head">
            <h3>
              <Compass size={15} aria-hidden="true" /> {m31.model_id === "PRIMARY-ASSET" ? "Primary Asset Hero Overview" : `${m31.model_id} Hero Overview`}
            </h3>
            <Badge tone="ok" className="bi-badge ok">{m31.parity.contract_to_obj_ratio} parity</Badge>
          </div>
          <div className="sm-stat-row">
            <div className="sm-stat">
              <span className="sm-stat-label">Model Parity</span>
              <span className="sm-stat-val">{m31.parity.contract_to_obj_ratio}</span>
              <span className="sm-stat-sub">max delta {m31.parity.max_delta}</span>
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
                  <strong>{flag.id}: {flag.entity_id.replace(/^M31-/, "").replace(/_held$/, "").replace(/-/g, " ").toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())} ({flag.status === "unverified" ? "held, unverified" : flag.status})</strong>
                  <div className="sm-callout-text">{flag.note}</div>
                </div>
              </div>
            ))}
            {m31.status_overlays.map((ov, idx) => (
              <div key={`${ov.entity_id}-${idx}`} className="sm-callout neutral" data-testid="m31-status-overlay">
                <ShieldCheck size={14} aria-hidden="true" />
                <div>
                  <strong>Read-only status overlays: {ov.entity_id}</strong>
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
        <article className="sm-card sm-bay-card-full" data-testid="q2-iter9-card">
          <div className="sm-card-head">
            <h3>
              <Layers size={15} aria-hidden="true" /> Queue 2 Bay &amp; Yard
            </h3>
            <span className="bi-badge ok">ARFF {q2.arff_discrepancy.before} &rarr; {q2.arff_discrepancy.after}</span>
          </div>

          {/* Responsive inline SVG real-scale bay & building assignment diagram with hierarchical zoom */}
          <div className="sm-breadcrumb sm-bay-crumbs" data-testid="bay-focus-breadcrumb" aria-label="Bay focus breadcrumb">
            {breadcrumbChain.map((zid, idx) => (
              <span key={zid} className="sm-crumb-item">
                {idx > 0 && <span className="sm-crumb-sep" aria-hidden="true">&rsaquo;</span>}
                <Button
                  size="compact"
                  variant={zid === bayFocus ? "primary" : "ghost"}
                  className={`sm-crumb-btn${zid === bayFocus ? " current" : ""}`}
                  onClick={() => focusBayZone(zid)}
                >
                  {BAY_FOCUS_ZONES[zid].label}
                </Button>
              </span>
            ))}
            <Button
              size="compact"
              className="amv-mini-btn sm-crumb-back"
              data-testid="strategic-zoom-btn"
              title="Strategic zoom toggle (Z): Yard → Bay → Tool Room"
              onClick={() => focusBayZone(bayFocus === "yard" ? "bay" : bayFocus === "bay" ? "tool" : "yard")}
            >
              Zoom (Z): {bayFocus === "yard" ? "Bay" : bayFocus === "bay" ? "Tool" : "Yard"}
            </Button>
            {BAY_FOCUS_ZONES[bayFocus].parent && (
              <Button
                size="compact"
                className="amv-mini-btn sm-crumb-back"
                data-testid="bay-zoom-back-btn"
                onClick={() => {
                  const p = BAY_FOCUS_ZONES[bayFocus].parent;
                  if (p) focusBayZone(p);
                }}
              >
                Back (Esc)
              </Button>
            )}
          </div>
          <div className="sm-svg-scroll-cue" aria-hidden="true">Swipe horizontally to inspect full floorplan &rarr;</div>
          <div className="sm-svg-scroll-shell">
          <div className="sm-svg-wrap" aria-label="Real-scale Primary Bay versus Adjacent Building schematic">
            <svg
              viewBox={bayVb.map((n) => n.toFixed(1)).join(" ")}
              className="sm-bay-svg"
              data-testid="bay-floorplan-svg"
              data-focus-zone={bayFocus}
              data-semantic-lod={bayFocus === "yard" ? "strategic" : "detail"}
              role="img"
              aria-label="Primary Bay 20.4 by 21.4 meters versus Adjacent Building 53.0 by 22.5 meters out of scope"
            >
              {/* Background yard_frame */}
              <rect x="4" y="4" width="732" height="332" rx="6" fill="var(--bi-surface-alt)" stroke="var(--bi-border-strong)" strokeWidth="1" />
              {/* Left: Primary North Bay 20.4 x 21.4 m */}
              <rect x="18" y="34" width="356" height="270" rx="4" fill="var(--bi-surface)" stroke="var(--bi-accent)" strokeWidth="2" />
              <text x="196" y="23" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--bi-ink)">Primary Bay: 20.4 &times; 21.4 m (67 &times; 70 ft)</text>
              {/* West Office Strip BAY-16 (0.0 px flush) */}
              <rect className="sm-bay-clickable" data-testid="bay-zone-office" x="24" y="44" width="80" height="90" fill="var(--bi-accent-soft)" stroke="var(--bi-accent)" strokeWidth="1.2" onClick={() => focusBayZone("office")} />
              <text x="64" y="79" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bi-ink)">BAY-16</text>
              <text x="64" y="96" textAnchor="middle" fontSize="10.5" fill="var(--bi-ink-muted)">D1/D2</text>
              <line x1="34" y1="104" x2="94" y2="104" stroke="var(--bi-ink-muted)" strokeWidth="1" strokeDasharray="3 2" />
              <text x="64" y="121" textAnchor="middle" fontSize="10.5" fill="var(--bi-ink-muted)">~3rd?</text>
              {/* CPTL north trio flush zero-gap */}
              <rect className="sm-bay-clickable" data-testid="bay-zone-cptl" x="108" y="44" width="86" height="90" fill="var(--bi-surface-alt)" stroke="var(--bi-border-strong)" strokeWidth="1" onClick={() => focusBayZone("cptl")} />
              <rect x="118" y="49" width="18" height="9" fill="var(--bi-border-strong)" />
              <rect x="139" y="49" width="24" height="10" fill="var(--bi-accent)" />
              <rect x="166" y="49" width="18" height="9" fill="var(--bi-warn)" />
              <text x="151" y="79" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bi-ink)">CPTL</text>
              <text x="151" y="98" textAnchor="middle" fontSize="10.5" fill="var(--bi-ink-muted)">0-gap</text>
              <text x="151" y="117" textAnchor="middle" fontSize="10.5" fill="var(--bi-ink-muted)">3.5/5.6m</text>
              {/* Tool room + Grey 6.75m shelf N-S */}
              <rect className="sm-bay-clickable" data-testid="bay-zone-tool" x="198" y="44" width="86" height="90" fill="var(--bi-surface-alt)" stroke="var(--bi-border-strong)" strokeWidth="1" onClick={() => focusBayZone("tool")} />
              <text x="236" y="66" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bi-ink)">Tool</text>
              <rect x="271" y="54" width="9" height="68" fill="var(--bi-ink-muted)" />
              <text x="236" y="83" textAnchor="middle" fontSize="10.5" fill="var(--bi-ink-muted)">Grey N-S</text>
              <text x="236" y="100" textAnchor="middle" fontSize="10.5" fill="var(--bi-ink-muted)" data-testid="tool-dim-label">6.75/8m</text>
              <line x1="258" y1="80" x2="271" y2="80" stroke="var(--bi-ink-muted)" strokeWidth="0.6" strokeDasharray="2 1" />
              {/* Fuels (adjacent scope) */}
              <rect className="sm-bay-clickable" data-testid="bay-zone-fuels" x="288" y="44" width="80" height="90" fill="var(--bi-warn-soft)" stroke="var(--bi-warn)" strokeWidth="1" onClick={() => focusBayZone("fuels")} />
              <text x="328" y="80" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bi-warn)">Fuels</text>
              <text x="328" y="102" textAnchor="middle" fontSize="10.5" fill="var(--bi-warn)">OUT OF SCOPE</text>
              {/* Open BAY-18 corridor */}
              <text x="196" y="158" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bi-ok)">BAY-18 open corridor</text>
              {/* SW ARFF + twin primary asset slots */}
              <rect className="sm-bay-clickable" data-testid="bay-zone-arff" x="28" y="176" width="84" height="78" rx="2" fill="var(--bi-warn-soft)" stroke="var(--bi-warn)" strokeWidth="1" strokeDasharray="3 2" onClick={() => focusBayZone("arff")} />
              <text x="70" y="207" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bi-warn)">ARFF</text>
              <text x="70" y="229" textAnchor="middle" fontSize="10.5" fill="var(--bi-warn)">OUT OF SCOPE</text>
              <g className="sm-bay-clickable" role="button" tabIndex={0} aria-label="Open primary asset slot 1 in interactive 3D/2D viewer" data-testid="bay-click-m31-1" onClick={() => { focusBayZone("m31_1"); openModel(m31.model_id, "UNIT-1"); }} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openModel(m31.model_id, "UNIT-1"); } }}>
                <rect x="136" y="176" width="88" height="78" rx="2" fill="var(--bi-ok-soft)" stroke="var(--bi-ok)" strokeWidth="1.4" />
                <text x="180" y="207" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bi-ok)">Slot #1</text>
                <text x="180" y="229" textAnchor="middle" fontSize="10.5" fill="var(--bi-ok)">verified</text>
              </g>
              <g className="sm-bay-clickable" role="button" tabIndex={0} aria-label="Open primary asset slot 2 in interactive 3D/2D viewer" data-testid="bay-click-m31-2" onClick={() => { focusBayZone("m31_2"); openModel(m31.model_id, "UNIT-2"); }} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openModel(m31.model_id, "UNIT-2"); } }}>
                <rect x="248" y="176" width="88" height="78" rx="2" fill="var(--bi-ok-soft)" stroke="var(--bi-ok)" strokeWidth="1.4" />
                <text x="292" y="207" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bi-ok)">Slot #2</text>
                <text x="292" y="229" textAnchor="middle" fontSize="10.5" fill="var(--bi-ok)">verified</text>
              </g>
              {/* South doors 60% */}
              <line x1="78" y1="304" x2="150" y2="304" stroke="var(--bi-ink)" strokeWidth="3.5" />
              <line x1="242" y1="304" x2="314" y2="304" stroke="var(--bi-ink)" strokeWidth="3.5" />
              <text x="196" y="324" textAnchor="middle" fontSize="10.5" fill="var(--bi-ink-muted)">South Doors 12.2 m (60%), 4.1 m clear/side</text>

              {/* Right: Secondary / Others + YARD-06 */}
              <rect x="404" y="34" width="318" height="136" rx="4" fill="var(--bi-surface)" stroke="var(--bi-border-strong)" strokeWidth="1.5" strokeDasharray="5 3" />
              <text x="563" y="79" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--bi-ink)">Adjacent Building</text>
              <text x="563" y="106" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bi-warn)">ADJACENT: 53.0 &times; 22.5 m (174 &times; 74 ft)</text>
              <text x="563" y="131" textAnchor="middle" fontSize="10.5" fill="var(--bi-ink-muted)">Aerial ISO proxy, 0.1232 m/px (n=7)</text>

              {/* YARD-06 Matting */}
              <rect className="sm-bay-clickable" data-testid="bay-zone-yard06" x="404" y="196" width="186" height="84" rx="4" fill="var(--bi-accent-soft)" stroke="var(--bi-accent)" strokeWidth="1.2" onClick={() => focusBayZone("yard06")} />
              <text x="497" y="230" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--bi-ink)">YARD-06 Matting</text>
              <text x="497" y="255" textAnchor="middle" fontSize="10.5" fill="var(--bi-ink-muted)">Banded Packs (clean)</text>

              {/* 20ft ISO Ref */}
              {(bayFocus === "yard" || bayFocus === "yard06") && (
                <g data-testid="bay-iso-ref-group">
                  <rect x="606" y="196" width="116" height="84" rx="4" fill="var(--bi-surface)" stroke="var(--bi-border-strong)" strokeWidth="1" />
                  <text x="664" y="230" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--bi-ink)">20 ft ISO</text>
                  <text x="664" y="255" textAnchor="middle" fontSize="10.5" fill="var(--bi-ink-muted)">Scale ref</text>
                </g>
              )}
              {/* Branch B semantic glyph badge swapped at wide yard zoom threshold */}
              {bayFocus === "yard" && (
                <g data-testid="semantic-yard-glyph" aria-hidden="true">
                  <rect x="28" y="48" width="32" height="16" rx="2" fill="var(--bi-accent)" />
                  <text x="44" y="60" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bi-active-ink)">BAY</text>
                </g>
              )}
              {/* Branch C directed pick-path polyline overlay (1->2->3->4) */}
              {showPickPath && (
                <g data-testid="bay-pick-path-overlay" pointerEvents="none">
                  <polyline
                    points="209,57 120,61 148,188 418,210"
                    fill="none"
                    stroke="var(--bi-accent)"
                    strokeWidth="1.6"
                    strokeDasharray="4 2"
                  />
                  {[
                    { n: "1", x: 209, y: 57 },
                    { n: "2", x: 120, y: 61 },
                    { n: "3", x: 148, y: 188 },
                    { n: "4", x: 418, y: 210 },
                  ].map((pt) => (
                    <g key={`pk-${pt.n}`}>
                      <circle cx={pt.x} cy={pt.y} r="8" fill="var(--bi-accent)" stroke="var(--bi-surface)" strokeWidth="1" />
                      <text x={pt.x} y={pt.y + 3.5} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bi-active-ink)">{pt.n}</text>
                    </g>
                  ))}
                </g>
              )}
              {/* 4 clickable spatial pins placed in clear corners so ZERO text collisions */}
              {!showPickPath && (
                <g data-testid="bay-base-drill-pins">
                  <g className="sm-bay-pin" data-testid="drill-pin-0" aria-hidden="true" onClick={() => { setActiveDrillIdx(0); focusBayZone("cptl"); }}>
                    <circle cx="118" cy="123" r="7.5" fill="var(--bi-warn)" stroke="var(--bi-surface)" strokeWidth="1" />
                    <text x="118" y="126.5" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bi-active-ink)">1</text>
                  </g>
                  <g className="sm-bay-pin" data-testid="drill-pin-1" aria-hidden="true" onClick={() => { setActiveDrillIdx(1); focusBayZone("yard06"); }}>
                    <circle cx="418" cy="210" r="7.5" fill="var(--bi-warn)" stroke="var(--bi-surface)" strokeWidth="1" />
                    <text x="418" y="213.5" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bi-active-ink)">2</text>
                  </g>
                  <g className="sm-bay-pin" data-testid="drill-pin-2" aria-hidden="true" onClick={() => { setActiveDrillIdx(2); focusBayZone("tool"); }}>
                    <circle cx="211" cy="56" r="7.5" fill="var(--bi-warn)" stroke="var(--bi-surface)" strokeWidth="1" />
                    <text x="211" y="59.5" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bi-active-ink)">3</text>
                  </g>
                  <g className="sm-bay-pin" data-testid="drill-pin-3" aria-hidden="true" onClick={() => { setActiveDrillIdx(3); focusBayZone("tool"); }}>
                    <circle cx="236" cy="122" r="7.5" fill="var(--bi-warn)" stroke="var(--bi-surface)" strokeWidth="1" />
                    <text x="236" y="125.5" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bi-active-ink)">4</text>
                  </g>
                </g>
              )}
            </svg>
          </div>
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
                <div role="listitem" key={idx} className={activeDrillIdx === idx ? "sm-drill-active" : undefined} data-testid={`drill-item-${idx}`}><Button variant="ghost" className="sm-drill-btn" onClick={() => { setActiveDrillIdx(idx); focusBayZone((["cptl", "yard06", "tool", "tool"] as BayFocusId[])[idx] || "bay"); }}>{item}</Button></div>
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



      {/* Graduated Support & Parametric Queues (3A, 3B, 3C, 4) */}
      <div className="sm-q-section" data-testid="graduated-queues-section">
        <div className="sm-q-head">
          <h3>
            <Package size={15} aria-hidden="true" /> Graduated Queues - 3A, 3B, 3C &amp; 4 (Proxy Reference Coverage)
          </h3>
          <span className="bi-badge neutral">
            basis: &quot;proxy&quot;, dimensional claim: false
          </span>
        </div>

        <div className="sm-q-grid">
          {/* Queue 3A */}
          <article className="sm-card" data-testid="q3a-card">
            <div className="sm-card-head">
              <h3>{fmtMeta(gq.queue3a.title)}</h3>
              <span className="bi-badge ok">{fmtMeta(gq.queue3a.iteration)} ({fmtMeta(gq.queue3a.status)})</span>
            </div>
            <div className="sm-q-meta">
              <span>basis: <code>{fmtMeta(gq.queue3a.basis)}</code> </span>
              <span>dimensional claim: <code>{String(gq.queue3a.dimensional_claim)}</code> </span>
              <Button size="compact" className="amv-inline-btn" data-testid="open-q3a-hmmwv" onClick={() => openModel("MT-M998", "MT-M998")}>View 3D/2D</Button>
            </div>
            <div role="list" className="sm-q-list">
              {gq.queue3a.items.map((it) => (
                <div role="listitem" key={it.entity_id}>
                  <strong>{fmtMeta(it.label)}</strong> (<code>{it.entity_id}</code>) - {it.rows} rows, {fmtMeta(it.detail)}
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
              <span className="bi-badge ok">{fmtMeta(gq.queue3b.iteration)} ({fmtMeta(gq.queue3b.status)})</span>
            </div>
            <div className="sm-q-meta">
              <span>basis: <code>{fmtMeta(gq.queue3b.basis)}</code> </span>
              <span>dimensional claim: <code>{String(gq.queue3b.dimensional_claim)}</code> </span>
              <span>{gq.queue3b.dcp_roster_count}/51 DCP roster, {gq.queue3b.entity_id_count} IDs</span>
            </div>
            <div role="list" className="sm-q-list">
              {gq.queue3b.items.map((m) => (
                <div role="listitem" key={m.file}>
                  <strong>{fmtMeta(m.system)}</strong> - {m.verts.toLocaleString()}v / {m.faces.toLocaleString()}f / {m.groups}g (<code>{fmtMeta(m.basis)}</code>) <Button size="compact" className="amv-inline-btn" onClick={() => openModel(m.file.includes("geoprobe") ? "MAJ-02-GEOPROBE" : "MAJ-01-DCP-F83", m.file.includes("geoprobe") ? "MAJ-02-GEOPROBE" : "MAJ-01-DCP-F83")}>3D/2D</Button>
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
              <span className="bi-badge ok">{gq.queue3c.total_proxied_rows} rows</span>
            </div>
            <div className="sm-q-meta">
              <span>basis: <code>{fmtMeta(gq.queue3c.basis)}</code> </span>
              <span>dimensional claim: <code>{String(gq.queue3c.dimensional_claim)}</code> </span>
              <span>{gq.queue3c.obj_count} models, {gq.queue3c.ortho_svg_count} plans ({gq.queue3c.primary_rows} Primary / {gq.queue3c.secondary_rows} Secondary)</span>
            </div>
            <div className="sm-q-table-wrap">
              <DataTable className="sm-q-table" scroll={false} ariaLabel="Queue 3C proxy asset models">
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
                      <td><Button size="compact" variant="ghost" className="amv-link-btn" onClick={() => openModel(a.entity_id, a.entity_id)}><code>{a.entity_id}</code></Button></td>
                      <td>{a.rows}</td>
                      <td>{a.verts}v/{a.faces}f/{a.groups}g</td>
                    </tr>
                  ))}
                </tbody>
              </DataTable>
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
              <Wrench size={15} aria-hidden="true" /> {fmtMeta(gq.queue4.title)}
            </h3>
            <span className="bi-badge ok">
              {gq.queue4.family_count} families, {gq.queue4.svg_count} plans, {gq.queue4.obj_count} models, {gq.queue4.total_rows.toLocaleString()} rows
            </span>
          </div>
          <div className="sm-q-meta">
            <span>basis: <code>{fmtMeta(gq.queue4.basis)}</code> </span>
            <span>dimensional claim: <code>{String(gq.queue4.dimensional_claim)}</code> </span>
            <span>modeled: <strong>{gq.queue4.modeled_template_rows}</strong> rows</span>
            <span className="bi-badge warn">
              Fasteners excluded: {gq.queue4.banned_fastener_rows} rows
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
                  {fam.discrete_mesh_allowed ? `${fam.variants} var, ${fam.basis}` : "Excluded (no mesh)"}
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
        <span><strong>LOD 0-3 fastener ban:</strong> {hygiene.lod_0_3_fastener_ban_respected ? "PASS" : "FAIL"}</span>
      </div>
    </section>
  );
}
