/** Grouped Parametric Family Accordion (G-C4 v2.1).
 * Branch B Shadow-Board Blueprint Ghost Silhouettes: missing/unreturned drawer tools
 * render as crisp dashed hairline ghost outlines (`stroke-dasharray="3 2"`). Zero PAR-12 OBJs. */
import { useMemo, useState } from "react";
import { ChevronDown, ChevronRight, Box, RotateCcw } from "lucide-react";
import type { Q5FamilyRecord } from "./zipHydrator";

export interface GroupedFamilyAccordionProps {
  families: Q5FamilyRecord[];
  hydratedFromZip: boolean;
  onSelectArchetypeModel: (modelId: string) => void;
  unreturnedOnly: boolean;
  onToggleUnreturnedOnly: () => void;
}

const MAX_INLINE_ROWS = 40;

export function GroupedFamilyAccordion({
  families,
  hydratedFromZip,
  onSelectArchetypeModel,
  unreturnedOnly,
  onToggleUnreturnedOnly,
}: GroupedFamilyAccordionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [familyFilter, setFamilyFilter] = useState("");

  const isUnreturned = useMemo(() => {
    return (rowId: string, status: string): boolean => {
      if (checkedIds[rowId]) return false;
      const s = status.toLowerCase();
      return s.includes("missing") || s.includes("short") || s.includes("out") || s.includes("unret");
    };
  }, [checkedIds]);

  const totals = useMemo(() => {
    let totalRows = 0;
    let totalUnreturned = 0;
    let totalReturned = 0;
    for (const fam of families) {
      totalRows += fam.instance_count;
      for (const r of fam.instances) {
        if (isUnreturned(r.id, r.st)) totalUnreturned++;
        else totalReturned++;
      }
    }
    return { totalRows, totalUnreturned, totalReturned };
  }, [families, isUnreturned]);

  const visibleFamilies = useMemo(() => {
    const q = familyFilter.trim().toLowerCase();
    return families.filter((fam) => {
      const famUnret = fam.instances.filter((r) => isUnreturned(r.id, r.st)).length;
      if (unreturnedOnly && famUnret === 0) return false;
      if (!q) return true;
      if (`${fam.family_id} ${fam.short_name} ${fam.name} ${fam.code}`.toLowerCase().includes(q)) return true;
      return fam.instances.some((r) => `${r.id} ${r.n} ${r.e} ${r.s}`.toLowerCase().includes(q));
    });
  }, [families, familyFilter, unreturnedOnly, isUnreturned]);

  const toggleCheckOff = (rowId: string) => {
    setCheckedIds((prev) => ({ ...prev, [rowId]: !prev[rowId] }));
  };

  return (
    <div className="gfa-wrap" data-testid="grouped-family-accordion">
      <div className="gfa-toolbar">
        <div className="gfa-summary">
          <span className="cad-status-inline">
            <span className="cad-dot ok" aria-hidden="true" />
            {families.length} families &rarr; {totals.totalRows} items
          </span>
          <span className="cad-status-inline" data-testid="gfa-delta-counts">
            <span className={`cad-dot${totals.totalUnreturned > 0 ? " warn" : " ok"}`} aria-hidden="true" />
            {totals.totalUnreturned} unreturned &middot; {totals.totalReturned} returned
          </span>
          {hydratedFromZip && (
            <span className="cad-status-inline">
              <span className="cad-dot ok" aria-hidden="true" />
              Q5 .zip live
            </span>
          )}
        </div>
        <div className="gfa-controls">
          <input
            type="search"
            className="gfa-search"
            value={familyFilter}
            onChange={(e) => setFamilyFilter(e.target.value)}
            placeholder="Filter family / ID / size..."
            aria-label="Filter grouped tool families"
            data-testid="gfa-filter-input"
          />
          <button
            type="button"
            className={`amv-mini-btn${unreturnedOnly ? " active" : ""}`}
            data-testid="gfa-unreturned-toggle"
            aria-pressed={unreturnedOnly}
            onClick={onToggleUnreturnedOnly}
          >
            Unreturned Only ({totals.totalUnreturned})
          </button>
        </div>
      </div>

      <div className="gfa-list" role="region" aria-label="Grouped parametric tool families">
        {visibleFamilies.length === 0 ? (
          <div className="gfa-empty" data-testid="gfa-empty-state">
            {unreturnedOnly
              ? "All shadow-board items accounted for (0 unreturned)."
              : "No tool families match your filter."}
          </div>
        ) : (
          visibleFamilies.map((fam) => {
            const isOpen = expandedId === fam.family_id;
            const unretCount = fam.instances.filter((r) => isUnreturned(r.id, r.st)).length;
            const q = familyFilter.trim().toLowerCase();
            const filteredRows = fam.instances
              .filter((r) => {
                if (unreturnedOnly && !isUnreturned(r.id, r.st)) return false;
                if (!q || `${fam.family_id} ${fam.short_name} ${fam.code}`.toLowerCase().includes(q)) return true;
                return `${r.id} ${r.n} ${r.e} ${r.s}`.toLowerCase().includes(q);
              })
              .sort((a, b) => {
                const au = isUnreturned(a.id, a.st) ? 0 : 1;
                const bu = isUnreturned(b.id, b.st) ? 0 : 1;
                return au - bu;
              });
            const shownRows = filteredRows.slice(0, MAX_INLINE_ROWS);
            const ghostSlots = shownRows.slice(0, 12);
            const kitText = Object.entries(fam.kit_breakdown)
              .map(([k, v]) => `${k === "etched_tool_set" ? "Etched" : k}: ${v}`)
              .join(" · ");

            return (
              <div
                key={fam.family_id}
                className={`gfa-family${isOpen ? " open" : ""}`}
                data-testid={`gfa-row-${fam.family_id}`}
              >
                <button
                  type="button"
                  className="gfa-row-btn"
                  aria-expanded={isOpen}
                  data-testid={`gfa-toggle-${fam.family_id}`}
                  onClick={() => setExpandedId(isOpen ? null : fam.family_id)}
                >
                  <span className="gfa-chevron" aria-hidden="true">
                    {isOpen ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                  </span>
                  <code className="gfa-fid">{fam.family_id}</code>
                  <span className="gfa-fname">{fam.short_name}</span>
                  <span className="gfa-kits">{kitText}</span>
                  <span className="gfa-count">
                    {fam.instance_count} items
                    {unretCount > 0 ? ` · ${unretCount} delta` : ""}
                  </span>
                </button>

                {isOpen && (
                  <div className="gfa-panel" data-testid={`gfa-panel-${fam.family_id}`}>
                    <div className="gfa-panel-head">
                      <span>
                        {fam.name} &middot; {fam.mesh_stats.vertices}v / {fam.mesh_stats.faces}f &middot; 0 PAR-12 OBJs
                      </span>
                      <button
                        type="button"
                        className="amv-mini-btn"
                        data-testid={`gfa-view3d-${fam.family_id}`}
                        onClick={() => onSelectArchetypeModel(fam.family_id)}
                      >
                        <Box size={11} aria-hidden="true" /> Inspect Archetype
                      </button>
                    </div>

                    {/* Branch B: Shadow-board dashed blueprint ghost silhouette strip */}
                    <div className="gfa-ghost-strip" data-testid={`gfa-ghost-board-${fam.family_id}`} aria-label="Shadow-board slot silhouette preview">
                      <span className="gfa-ghost-label">SHADOW BOARD (dashed = missing/ghost)</span>
                      <svg viewBox={`0 0 ${Math.max(240, ghostSlots.length * 32)} 28`} className="gfa-ghost-svg" role="img" aria-label="Drawer slot silhouette map">
                        {ghostSlots.map((slot, sIdx) => {
                          const ghost = isUnreturned(slot.id, slot.st);
                          const sx = sIdx * 32 + 2;
                          return (
                            <g key={`slot-${slot.id}`} data-ghost={ghost ? "true" : "false"}>
                              <rect
                                x={sx}
                                y={3}
                                width={26}
                                height={22}
                                rx={2}
                                fill={ghost ? "none" : "var(--bi-accent-soft)"}
                                stroke={ghost ? "var(--bi-warn)" : "var(--bi-border-strong)"}
                                strokeWidth={ghost ? 1.2 : 0.9}
                                strokeDasharray={ghost ? "3 2" : undefined}
                              />
                              <text
                                x={sx + 13}
                                y={16.5}
                                textAnchor="middle"
                                fontSize="6"
                                fontFamily="ui-monospace, monospace"
                                fill={ghost ? "var(--bi-warn)" : "var(--bi-ink-muted)"}
                              >
                                {slot.id.slice(-3)}
                              </text>
                            </g>
                          );
                        })}
                      </svg>
                    </div>

                    <div className="gfa-matrix-wrap">
                      <table className="sm-q-table gfa-matrix" aria-label={`${fam.short_name} size and ID matrix`}>
                        <thead>
                          <tr>
                            <th>ID</th>
                            <th>Size / Spec</th>
                            <th>Kit</th>
                            <th>Etched / Ctrl</th>
                            <th>Status</th>
                            <th>Check</th>
                          </tr>
                        </thead>
                        <tbody>
                          {shownRows.map((row) => {
                            const unret = isUnreturned(row.id, row.st);
                            const isChecked = Boolean(checkedIds[row.id]);
                            return (
                              <tr key={row.id} className={unret ? "gfa-row-unreturned" : undefined}>
                                <td><code>{row.id}</code></td>
                                <td className="gfa-spec-cell">{row.s || row.n}</td>
                                <td>{row.k === "etched_tool_set" ? "Etched" : row.k}</td>
                                <td><code>{row.e || "—"}</code></td>
                                <td>
                                  <span className="cad-status-inline">
                                    <span className={`cad-dot${unret ? " warn" : " ok"}`} aria-hidden="true" />
                                    {isChecked ? "returned" : row.st}
                                  </span>
                                </td>
                                <td>
                                  <button
                                    type="button"
                                    className="cad-eye-btn"
                                    data-testid={`gfa-check-${row.id}`}
                                    onClick={() => toggleCheckOff(row.id)}
                                  >
                                    {isChecked ? "undo" : (
                                      <><RotateCcw size={9} aria-hidden="true" /> {unret ? "return" : "verify"}</>
                                    )}
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                      {filteredRows.length > MAX_INLINE_ROWS && (
                        <div className="gfa-more-note">
                          Showing {MAX_INLINE_ROWS} of {filteredRows.length} rows — use Omni-Finder (<code>/</code> or <code>&#8984;K</code>) or filter box to jump straight to any ID.
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
