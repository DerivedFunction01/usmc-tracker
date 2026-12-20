/** Corpus media_mappings Explorer (bidirectional Entity <-> Artifact navigation + derived coverage-gaps queue).
 * Strictly zero SQL and zero embedded BLOBs — SHA-256 pointers and normalized [0,1] regions only. */
import { useEffect, useMemo, useState } from "react";
import { AlertCircle, ArrowLeftRight, FileImage, Link2 } from "lucide-react";
import {
  useMediaMappings,
  type MediaRelation,
} from "../../../core/ports";

export interface MediaMappingsTabProps {
  population: string;
}

type MediaMode = "assets" | "entities" | "gaps";

export function MediaMappingsTab({ population }: MediaMappingsTabProps) {
  const port = useMediaMappings(population);
  const [mode, setMode] = useState<MediaMode>("assets");
  const [relFilter, setRelFilter] = useState<"all" | MediaRelation>("all");
  const [standInOnly, setStandInOnly] = useState(false);
  const [selectedAssetId, setSelectedAssetId] = useState<string>("");
  const [selectedEntityId, setSelectedEntityId] = useState<string>("");

  // Reset selection cleanly when switching EAF <-> MT (zero cross-pack leakage)
  useEffect(() => {
    setSelectedAssetId(port.assets[0]?.asset_id ?? "");
    setSelectedEntityId(port.uniqueEntities[0]?.entity_id ?? "");
    setRelFilter("all");
    setStandInOnly(false);
  }, [port.populationKey, port.assets, port.uniqueEntities]);

  const filteredAssets = useMemo(() => {
    return port.assets.filter((a) => {
      if (standInOnly && !a.photo_stand_in && !a.provisional_proxy) return false;
      if (relFilter !== "all") {
        return port.mappingsForAsset(a.asset_id).some((m) => m.relation === relFilter);
      }
      return true;
    });
  }, [port, standInOnly, relFilter]);

  const activeAsset = port.assetById(selectedAssetId) ?? filteredAssets[0] ?? null;
  const assetMappings = useMemo(
    () => (activeAsset ? port.mappingsForAsset(activeAsset.asset_id) : []),
    [activeAsset, port]
  );

  const entityMappings = useMemo(
    () => (selectedEntityId ? port.mappingsForEntity(selectedEntityId) : []),
    [selectedEntityId, port]
  );

  return (
    <section className="bi-card" aria-label="Corpus media mappings explorer">
      <div className="bi-card-head">
        <div>
          <h2 className="bi-card-title">
            <ArrowLeftRight size={16} /> Corpus <code>media_mappings</code> Overlay
          </h2>
          <p className="bi-card-sub">
            {port.assets.length} pointer-only assets (zero BLOBs) &middot; {port.mappings.length} many-to-many links
            (<code>depicts</code> {port.relationCounts.depicts}, <code>documents</code> {port.relationCounts.documents},{" "}
            <code>evidences</code> {port.relationCounts.evidences}) &middot; {port.standInCount} <code>photo_stand_in</code>{" "}
            &middot; {port.coverageGaps.length} coverage gaps.
          </p>
        </div>
        <div className="gc4-seg-group" role="tablist" aria-label="Media mappings views">
          {([
            ["assets", "By Asset"],
            ["entities", "By Entity"],
            ["gaps", `Coverage Gaps (${port.coverageGaps.length})`],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={mode === key}
              className={`bi-nav-btn${mode === key ? " active" : ""}`}
              onClick={() => setMode(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="gc4-filter-row">
        {(["all", "depicts", "documents", "evidences"] as const).map((r) => (
          <button
            key={r}
            type="button"
            className={`bi-nav-btn${relFilter === r ? " active" : ""}`}
            onClick={() => setRelFilter(r)}
          >
            {r === "all" ? "All relations" : r}
          </button>
        ))}
        <label className="wa-inline-check">
          <input
            type="checkbox"
            checked={standInOnly}
            onChange={(e) => setStandInOnly(e.target.checked)}
          />
          <code>photo_stand_in</code> / provisional only
        </label>
      </div>

      {mode === "assets" && (
        <div className="wa-grid-2">
          <div className="mm-list">
            {filteredAssets.map((a) => (
              <button
                key={a.asset_id}
                type="button"
                className={`mm-row${activeAsset?.asset_id === a.asset_id ? " active" : ""}`}
                onClick={() => setSelectedAssetId(a.asset_id)}
              >
                <div className="mm-row-top">
                  <strong><FileImage size={14} /> {a.asset_id}</strong>
                  <span className={`bi-badge ${a.photo_stand_in ? "warn" : a.provisional_proxy ? "violet" : "ok"}`}>
                    {a.photo_stand_in ? "photo_stand_in" : a.rendition_state}
                  </span>
                </div>
                <div className="bi-card-sub">{a.title}</div>
                <div className="mm-meta">
                  Grade: <code>{a.rendition_grade}</code> &middot; SHA-256: <code>{a.sha256.slice(0, 12)}…</code>
                </div>
              </button>
            ))}
          </div>

          <div className="mm-detail">
            {activeAsset ? (
              <>
                <h3 className="bi-card-title">{activeAsset.asset_id} — {activeAsset.title}</h3>
                <div className="wa-kv-list">
                  <div><span>SHA-256 Pointer</span><code>{activeAsset.sha256}</code></div>
                  <div><span>Rendition Grade / State</span><strong>{activeAsset.rendition_grade} / {activeAsset.rendition_state}</strong></div>
                  <div><span>Stand-In / Proxy</span><strong>{activeAsset.photo_stand_in ? "Yes (photo_stand_in)" : activeAsset.provisional_proxy ? "Provisional proxy" : "No"}</strong></div>
                  <div><span>Source Pack</span><code>{activeAsset.source_pack}</code></div>
                  <div><span>BLOBs Embedded</span><strong>false (pointer-only)</strong></div>
                </div>

                <div className="mm-region-box" aria-label="Normalized 0..1 region overlay preview">
                  <svg viewBox="0 0 100 60" width="100%" height="170" role="img" aria-label="Normalized region frame">
                    <rect x="0.5" y="0.5" width="99" height="59" rx="2" fill="var(--bi-surface-alt)" stroke="var(--bi-border-strong)" strokeWidth="0.6" />
                    {[20, 40, 60, 80].map((gx) => (
                      <line key={`gx-${gx}`} x1={gx} y1="0" x2={gx} y2="60" stroke="var(--bi-grid)" strokeWidth="0.3" strokeDasharray="1.5 1.5" />
                    ))}
                    {[15, 30, 45].map((gy) => (
                      <line key={`gy-${gy}`} x1="0" y1={gy} x2="100" y2={gy} stroke="var(--bi-grid)" strokeWidth="0.3" strokeDasharray="1.5 1.5" />
                    ))}
                    {assetMappings.map((m, idx) => {
                      const reg = m.region ?? { x: 0.05, y: 0.05, w: 0.9, h: 0.9 };
                      const rx = reg.x * 100;
                      const ry = reg.y * 60;
                      const rw = Math.max(8, reg.w * 100);
                      const rh = Math.max(8, reg.h * 60);
                      const label = `${m.relation}:${m.entity_id}`;
                      const pillW = Math.min(92, Math.max(22, label.length * 1.9 + 3));
                      const lx = Math.min(rx + 1, 98 - pillW);
                      const ly = Math.min(ry + 1 + (idx % 3) * 0.2, 52);
                      return (
                        <g key={m.mapping_id}>
                          <rect
                            x={rx}
                            y={ry}
                            width={rw}
                            height={rh}
                            fill="var(--bi-accent-soft)"
                            fillOpacity="0.65"
                            stroke="var(--bi-accent)"
                            strokeWidth="0.55"
                          />
                          <rect
                            x={lx}
                            y={ly}
                            width={pillW}
                            height="5.2"
                            rx="1"
                            fill="var(--bi-surface)"
                            stroke="var(--bi-border-strong)"
                            strokeWidth="0.25"
                          />
                          <text
                            x={lx + 1.4}
                            y={ly + 3.6}
                            fontSize="2.7"
                            fontWeight="700"
                            fill="var(--bi-ink)"
                          >
                            {label}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                <h4>Linked Entities ({assetMappings.length})</h4>
                <ul className="mm-link-list">
                  {assetMappings.map((m) => (
                    <li key={m.mapping_id}>
                      <button
                        type="button"
                        className="bi-nav-btn"
                        onClick={() => {
                          setSelectedEntityId(m.entity_id);
                          setMode("entities");
                        }}
                      >
                        <Link2 size={13} /> <strong>{m.relation}</strong> &rarr; {m.entity_kind}:<code>{m.entity_id}</code>
                      </button>
                      <span className="bi-card-sub">
                        {m.region ? ` [${m.region.x}, ${m.region.y}, ${m.region.w}, ${m.region.h}]` : ""}
                        {m.photo_stand_in ? " · photo_stand_in" : ""}
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="bi-card-sub">Select an asset to inspect pointer metadata and normalized [0,1] links.</p>
            )}
          </div>
        </div>
      )}

      {mode === "entities" && (
        <div className="wa-grid-2">
          <div className="mm-list">
            {port.uniqueEntities.map((ent) => (
              <button
                key={`${ent.entity_kind}:${ent.entity_id}`}
                type="button"
                className={`mm-row${selectedEntityId === ent.entity_id ? " active" : ""}`}
                onClick={() => setSelectedEntityId(ent.entity_id)}
              >
                <div className="mm-row-top">
                  <strong>{ent.entity_kind}: <code>{ent.entity_id}</code></strong>
                  <span className="bi-badge ok">{ent.count} link{ent.count === 1 ? "" : "s"}</span>
                </div>
                <div className="bi-card-sub">{ent.relations.join(" · ")}</div>
              </button>
            ))}
          </div>
          <div className="mm-detail">
            <h3 className="bi-card-title">Artifacts Linked to <code>{selectedEntityId || "—"}</code></h3>
            {entityMappings.length === 0 ? (
              <p className="bi-card-sub">No media artifacts linked to this entity.</p>
            ) : (
              <ul className="mm-link-list">
                {entityMappings.map((m) => {
                  const asset = port.assetById(m.asset_id);
                  return (
                    <li key={m.mapping_id}>
                      <button
                        type="button"
                        className="bi-nav-btn"
                        onClick={() => {
                          setSelectedAssetId(m.asset_id);
                          setMode("assets");
                        }}
                      >
                        <FileImage size={13} /> {m.relation} &larr; <code>{m.asset_id}</code>
                      </button>
                      <span className="bi-card-sub">
                        {asset ? ` ${asset.title} (${asset.rendition_grade})` : ""}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      )}

      {mode === "gaps" && (
        <div className="mm-gaps">
          <p className="bi-card-sub">
            <AlertCircle size={14} /> Derived live from active pack records without authoritative media mappings:
          </p>
          <table className="bi-table">
            <thead>
              <tr>
                <th>Kind</th>
                <th>Entity ID</th>
                <th>Label</th>
                <th>Gap Reason</th>
              </tr>
            </thead>
            <tbody>
              {port.coverageGaps.map((g) => (
                <tr key={`${g.entity_kind}:${g.entity_id}`}>
                  <td>{g.entity_kind}</td>
                  <td><code>{g.entity_id}</code></td>
                  <td>{g.label}</td>
                  <td>
                    <span className="bi-badge warn">{g.gap_reason}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
