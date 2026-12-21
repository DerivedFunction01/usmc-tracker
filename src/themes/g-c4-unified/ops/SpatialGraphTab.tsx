/** Spatial Graph Explorer tab for G-C4 v1.2 (R16).
 * Reads D2-safe open-ended spatial-overlay.json via useSpatialOverlay port.
 * Strictly zero SQL — zero closed enums, zero fabricated metric dimensions. */
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, GitBranch, Layers, Link2, MapPin, ShieldAlert } from "lucide-react";
import { SpatialModelsPanel } from "./SpatialModelsPanel";
import {
  entityKey,
  useSpatialOverlay,
  type SpatialEdge,
  type SpatialEntity,
} from "../../../core/ports";

export interface SpatialGraphTabProps {
  population: string;
}

const DEFAULT_FOCUS: Record<string, { kind: string; id: string }> = {
  eaf: { kind: "item", id: "ITM-01668" },
  mt: { kind: "item", id: "MT-00001" },
};

const CONTAINMENT_RELS = new Set(["contained_in", "stowed_in", "mounted_on", "part_of", "deployed_at"]);
const TOPOLOGY_RELS = new Set(["adjacent_to", "facing", "across_from", "behind", "above", "below"]);
const fmtLabel = (v: string): string => v.replace(/[_-]+/g, " ");

export function SpatialGraphTab({ population }: SpatialGraphTabProps) {
  const overlay = useSpatialOverlay(population);
  const [search, setSearch] = useState("");
  const [relationFilter, setRelationFilter] = useState<string>("all");
  const [pulseSeq, setPulseSeq] = useState<number>(0);
  const [selected, setSelected] = useState<{ kind: string; id: string }>(() => {
    const def = DEFAULT_FOCUS[overlay.populationKey];
    if (def && overlay.entityMap.has(entityKey(def.kind, def.id))) return def;
    if (overlay.entities.length > 0) {
      return { kind: overlay.entities[0].entity_kind, id: overlay.entities[0].entity_id };
    }
    return { kind: "item", id: "" };
  });

  // Reset focus and filter cleanly on pack switch (zero EAF -> MT leakage)
  useEffect(() => {
    const def = DEFAULT_FOCUS[overlay.populationKey];
    if (def && overlay.entityMap.has(entityKey(def.kind, def.id))) {
      setSelected(def);
    } else if (overlay.entities.length > 0) {
      setSelected({ kind: overlay.entities[0].entity_kind, id: overlay.entities[0].entity_id });
    }
    setSearch("");
    setRelationFilter("all");
  }, [overlay.populationKey, overlay.entities, overlay.entityMap]);

  const filteredEntities = useMemo(() => {
    const q = search.trim().toLowerCase();
    return overlay.entities.filter((e) => {
      if (relationFilter !== "all") {
        const hasRel =
          overlay.edgesFrom(e.entity_kind, e.entity_id).some((ed) => ed.relation === relationFilter) ||
          overlay.edgesTo(e.entity_kind, e.entity_id).some((ed) => ed.relation === relationFilter);
        if (!hasRel) return false;
      }
      if (!q) return true;
      const roleText = overlay.rolesFor(e.entity_kind, e.entity_id).map((r) => `${r.role_tag} ${fmtLabel(r.role_tag)}`).join(" ");
      return `${e.entity_id} ${e.entity_kind} ${e.label} ${e.subtitle ?? ""} ${roleText}`
        .toLowerCase()
        .includes(q);
    });
  }, [overlay, search, relationFilter]);

  const activeEntity: SpatialEntity | undefined = overlay.entityMap.get(
    entityKey(selected.kind, selected.id)
  );
  const activeRoles = activeEntity ? overlay.rolesFor(activeEntity.entity_kind, activeEntity.entity_id) : [];
  const outEdges = activeEntity ? overlay.edgesFrom(activeEntity.entity_kind, activeEntity.entity_id) : [];
  const inEdges = activeEntity ? overlay.edgesTo(activeEntity.entity_kind, activeEntity.entity_id) : [];
  const activeBindings = activeEntity
    ? overlay.bindingsFor(activeEntity.entity_kind, activeEntity.entity_id)
    : [];

  const sameAsEdges = [
    ...outEdges.filter((e) => e.relation === "same_as"),
    ...inEdges.filter((e) => e.relation === "same_as"),
  ];
  const parentEdges = outEdges.filter((e) => CONTAINMENT_RELS.has(e.relation));
  const childEdges = inEdges.filter((e) => CONTAINMENT_RELS.has(e.relation));
  const topologyEdges = [
    ...outEdges.filter((e) => TOPOLOGY_RELS.has(e.relation)),
    ...inEdges.filter((e) => TOPOLOGY_RELS.has(e.relation)),
  ];

  const jumpTo = (kind: string, id: string) => {
    setSelected({ kind, id });
    setPulseSeq((n) => n + 1);
  };

  const renderEdgeButton = (ed: SpatialEdge, direction: "out" | "in") => {
    const targetKind = direction === "out" ? ed.to_kind : ed.from_kind;
    const targetId = direction === "out" ? ed.to_id : ed.from_id;
    const target = overlay.entityMap.get(entityKey(targetKind, targetId));
    const isPlaceholder = ed.grade === "unverified-placeholder";
    return (
      <button
        key={`${direction}-${ed.edge_id}`}
        type="button"
        className="sg-edge-btn"
        onClick={() => jumpTo(targetKind, targetId)}
      >
        <span className="sg-edge-left">
          <span className={`bi-badge ${isPlaceholder ? "warn" : ed.relation === "same_as" ? "violet" : "ok"}`}>
            {fmtLabel(ed.relation)}
          </span>
          <ArrowRight size={12} aria-hidden="true" />
          <span className="sg-edge-target">
            <strong>{targetId}</strong> {target ? target.label : `(${targetKind})`}
          </span>
        </span>
        <span className="sg-edge-right">
          {isPlaceholder && (
            <span className="bi-badge warn" title="Un-surveyed placeholder edge; zero fabricated dimensions">
              Unverified placeholder
            </span>
          )}
          <span className="sg-edge-kind">{targetKind}</span>
        </span>
      </button>
    );
  };

  return (
    <div className="sg-wrap" data-testid="spatial-graph-tab">
      <SpatialModelsPanel population={population} />
      <div className="sg-kpi-row">
        <div className="sg-kpi">
          <span className="sg-kpi-label">Overlay Schema</span>
          <span className="sg-kpi-val">D2 Sidecar</span>
          <span className="sg-kpi-sub">Zero SQLite mutation</span>
        </div>
        <div className="sg-kpi">
          <span className="sg-kpi-label">Graph Entities</span>
          <span className="sg-kpi-val">{overlay.entities.length}</span>
          <span className="sg-kpi-sub">{overlay.roles.length} open role tags</span>
        </div>
        <div className="sg-kpi">
          <span className="sg-kpi-label">Spatial Edges</span>
          <span className="sg-kpi-val">{overlay.edges.length}</span>
          <span className="sg-kpi-sub">{overlay.sameAsCount} same-as link{overlay.sameAsCount === 1 ? "" : "s"}</span>
        </div>
        <div className="sg-kpi">
          <span className="sg-kpi-label">Unverified Topology</span>
          <span className="sg-kpi-val">{overlay.placeholderEdgeCount}</span>
          <span className="sg-kpi-sub">0 fabricated dimensions</span>
        </div>
        <div className="sg-kpi">
          <span className="sg-kpi-label">Scene Bindings</span>
          <span className="sg-kpi-val">{overlay.bindings.length}</span>
          <span className="sg-kpi-sub">photo / 2D SVG / 3D GLB / doc</span>
        </div>
      </div>

      <div className="panel sg-filter-bar">
        <input
          type="search"
          aria-label="Search spatial graph entities"
          placeholder="Search ID, name, or open role tag (e.g. ISO container, hmmwv, pelican)..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="sg-search"
        />
        <div className="sg-rel-pills" role="group" aria-label="Filter by open relation predicate">
          <button
            type="button"
            className={`bi-bookmark-btn${relationFilter === "all" ? " active" : ""}`}
            onClick={() => setRelationFilter("all")}
          >
            All relations
          </button>
          {overlay.relations.map((rel) => (
            <button
              key={rel}
              type="button"
              className={`bi-bookmark-btn${relationFilter === rel ? " active" : ""}`}
              onClick={() => setRelationFilter(rel)}
            >
              {fmtLabel(rel)}
            </button>
          ))}
        </div>
      </div>

      <div className="sg-grid">
        <section className="panel sg-list-panel" aria-label="Spatial graph entities">
          <div className="sg-panel-head">
            <h3>
              <MapPin size={15} aria-hidden="true" /> Entities ({filteredEntities.length})
            </h3>
          </div>
          <div className="sg-entity-list">
            {filteredEntities.map((ent) => {
              const isSelected =
                ent.entity_kind === selected.kind && ent.entity_id === selected.id;
              const entRoles = overlay.rolesFor(ent.entity_kind, ent.entity_id);
              const edgeCount =
                overlay.edgesFrom(ent.entity_kind, ent.entity_id).length +
                overlay.edgesTo(ent.entity_kind, ent.entity_id).length;
              return (
                <button
                  key={entityKey(ent.entity_kind, ent.entity_id)}
                  type="button"
                  className={`sg-entity-row${isSelected ? " active" : ""}`}
                  onClick={() => jumpTo(ent.entity_kind, ent.entity_id)}
                >
                  <div className="sg-entity-top">
                    <span className="sg-entity-id">{ent.entity_id}</span>
                    <span className="bi-badge neutral">{ent.entity_kind}</span>
                  </div>
                  <div className="sg-entity-label">{ent.label}</div>
                  <div className="sg-entity-meta">
                    <span>{entRoles.slice(0, 2).map((r) => fmtLabel(r.role_tag)).join(", ") || "untagged"} </span>
                    <span>{edgeCount} edge{edgeCount === 1 ? "" : "s"}</span>
                  </div>
                </button>
              );
            })}
            {filteredEntities.length === 0 && (
              <div className="bi-empty compact">No entities match the current filter.</div>
            )}
          </div>
        </section>

        <section className="panel sg-detail-panel" aria-label="Selected entity spatial inspector">
          {!activeEntity ? (
            <div className="bi-empty">Select an entity on the left to traverse its placement graph.</div>
          ) : (
            <div key={`${activeEntity.entity_kind}:${activeEntity.entity_id}:${pulseSeq}`} className="sg-detail-body sg-focus-pulse" data-pulse-seq={pulseSeq}>
              <div className="sg-detail-head">
                <div>
                  <div className="sg-detail-kicker">
                    <svg className="sg-locator-ring" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle className="sg-ring-outer" cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeWidth="1.2" /><circle cx="8" cy="8" r="2.2" fill="currentColor" /></svg>
                    <span className="bi-badge neutral">{activeEntity.entity_kind}</span>
                    <span className="sg-detail-id">{activeEntity.entity_id}</span>
                  </div>
                  <h2 className="sg-detail-title">{activeEntity.label}</h2>
                  {activeEntity.subtitle && (
                    <div className="bi-subtitle">{activeEntity.subtitle}</div>
                  )}
                </div>
              </div>

              <div className="sg-ego-wrap" aria-label="1-hop spatial ego graph">
                <svg className="sg-ego-svg" viewBox="0 0 560 150" role="img" aria-label={`1-hop graph around ${activeEntity.entity_id}`}>
                  {(() => {
                    const neighbors = [...sameAsEdges, ...parentEdges, ...childEdges, ...topologyEdges].slice(0, 6);
                    const cx = 280;
                    const cy = 75;
                    const rx = 205;
                    const ry = 52;
                    return (
                      <>
                        {neighbors.map((ed, idx) => {
                          const angle = ((idx * 360) / Math.max(1, neighbors.length) - 90) * (Math.PI / 180);
                          const nx = cx + Math.cos(angle) * rx;
                          const ny = cy + Math.sin(angle) * ry;
                          const targetId = ed.from_id === activeEntity.entity_id ? ed.to_id : ed.from_id;
                          return (
                            <g key={`ego-${ed.edge_id}-${idx}`}>
                              <line
                                x1={cx}
                                y1={cy}
                                x2={nx}
                                y2={ny}
                                stroke={ed.relation === "same_as" ? "var(--bi-violet)" : "var(--bi-accent)"}
                                strokeWidth={ed.relation === "same_as" ? "2" : "1.4"}
                                strokeDasharray={ed.grade === "unverified-placeholder" ? "4 3" : undefined}
                              />
                              <rect x={nx - 62} y={ny - 14} width="124" height="28" rx="5" fill="var(--bi-surface)" stroke="var(--bi-border-strong)" strokeWidth="1" />
                              <text x={nx} y={ny - 2} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--bi-ink)">{targetId}</text>
                              <text x={nx} y={ny + 10} textAnchor="middle" fontSize="10" fill="var(--bi-ink-muted)">{fmtLabel(ed.relation)}</text>
                            </g>
                          );
                        })}
                        <circle className="sg-ring-outer" cx={cx} cy={cy} r="28" fill="none" stroke="var(--bi-accent)" strokeWidth="2" opacity="0.65" />
                        <rect x={cx - 60} y={cy - 17} width="120" height="34" rx="7" fill="var(--bi-active-bg)" stroke="var(--bi-active-border)" strokeWidth="1.5" />
                        <text x={cx} y={cy - 1} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bi-active-ink)">{activeEntity.entity_id}</text>
                        <text x={cx} y={cy + 10} textAnchor="middle" fontSize="10" fill="var(--bi-active-ink)">{activeEntity.entity_kind}</text>
                      </>
                    );
                  })()}
                </svg>
              </div>

              <div className="sg-section">
                <div className="sg-sec-label">Open role tag labels (no closed enums)</div>
                <div className="bi-chip-row">
                  {activeRoles.length === 0 ? (
                    <span className="bi-subtitle">No role tags attached.</span>
                  ) : (
                    activeRoles.map((r, i) => (
                      <span key={`${fmtLabel(r.role_tag)}-${i}`} className="bi-chip">
                        {fmtLabel(r.role_tag)}
                      </span>
                    ))
                  )}
                </div>
              </div>

              {sameAsEdges.length > 0 && (
                <div className="sg-section" data-testid="sg-same-as-section">
                  <div className="sg-sec-label">
                    <Link2 size={13} aria-hidden="true" /> Same-As Identity Bridge
                  </div>
                  <div className="sg-edge-stack">
                    {sameAsEdges.map((ed) =>
                      renderEdgeButton(
                        ed,
                        ed.from_kind === activeEntity.entity_kind && ed.from_id === activeEntity.entity_id
                          ? "out"
                          : "in"
                      )
                    )}
                  </div>
                </div>
              )}

              <div className="sg-section">
                <div className="sg-sec-label">
                  <GitBranch size={13} aria-hidden="true" /> Recursive Containment &amp; Mounting
                </div>
                {parentEdges.length === 0 && childEdges.length === 0 ? (
                  <div className="bi-subtitle">No containment/mounting edges recorded in overlay.</div>
                ) : (
                  <div className="sg-edge-stack">
                    {parentEdges.map((ed) => renderEdgeButton(ed, "out"))}
                    {childEdges.map((ed) => renderEdgeButton(ed, "in"))}
                  </div>
                )}
              </div>

              <div className="sg-section">
                <div className="sg-sec-label">
                  <ShieldAlert size={13} aria-hidden="true" /> Relative Topology (adjacent to / facing)
                </div>
                {topologyEdges.length === 0 ? (
                  <div className="bi-subtitle">No relative topology edges for this entity.</div>
                ) : (
                  <div className="sg-edge-stack">
                    {topologyEdges.map((ed) =>
                      renderEdgeButton(
                        ed,
                        ed.from_kind === activeEntity.entity_kind && ed.from_id === activeEntity.entity_id
                          ? "out"
                          : "in"
                      )
                    )}
                  </div>
                )}
              </div>

              <div className="sg-section" data-testid="sg-bindings-section">
                <div className="sg-sec-label">
                  <Layers size={13} aria-hidden="true" /> Medium-Agnostic Scene Bindings (fallback order)
                </div>
                {activeBindings.length === 0 ? (
                  <div className="bi-subtitle">No scene bindings attached to this entity in overlay.</div>
                ) : (
                  <div className="sg-bindings-list">
                    {activeBindings.map((b) => (
                      <div key={b.binding_id} className="sg-binding-card">
                        <div className="sg-binding-top">
                          <span className="bi-badge ok">#{b.fallback_rank} {fmtLabel(b.media_class)} </span>
                          <span className="bi-badge neutral">R{b.representation_rung} · {fmtLabel(b.mode_role)}</span>
                          <span className={`bi-badge ${b.grade === "unverified-placeholder" ? "warn" : "violet"}`}>
                            {fmtLabel(b.grade)} 
                          </span>
                        </div>
                        <div className="sg-binding-meta">
                          <span><strong>{b.binding_id}</strong> · region: <code>{fmtLabel(b.region_kind)}</code> </span>
                          <span>provenance: {fmtLabel(b.provenance_grade)} </span>
                          {b.degrade_to_binding_id && (
                            <span>degrades to → <code>{b.degrade_to_binding_id}</code></span>
                          )}
                        </div>
                        <div className="sg-binding-src">{b.source_ref}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
