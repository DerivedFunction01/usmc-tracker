import { useMemo, useState } from "react";
import { ChevronDown, ChevronRight, RotateCcw } from "lucide-react";
import {
  Button,
  DataTable,
  EmptyStrip,
  Input,
  KeyValueTable,
  SilhouettePreview,
  StatusDot,
  type DataTableColumn,
  type SilhouetteSlot,
} from "../../ui";
import type { Q5FamilyRecord, Q5InstanceRow } from "../../core/ports";

export interface GroupedFamilyAccordionProps {
  families: Q5FamilyRecord[];
  /** The family's archetype OBJ text (its own geometry), or null. */
  archetypeObjFor: (familyId: string) => string | null;
}

const MAX_INLINE_ROWS = 40;
const MAX_SLOTS = 12;

function isUnreturnedStatus(status: string): boolean {
  const s = status.toLowerCase();
  return s.includes("missing") || s.includes("short") || s.includes("out") || s.includes("unret");
}

function kitText(fam: Q5FamilyRecord): string {
  return Object.entries(fam.kit_breakdown)
    .map(([k, v]) => `${k === "etched_tool_set" ? "Etched" : k}: ${v}`)
    .join(", ");
}

/**
 * The grouped parametric tool families as an accordion: one family
 * open at a time, its panel carrying the drawer-slot silhouette
 * preview (the archetype from its own geometry, unreturned slots as
 * dashed ghosts), the size and ID matrix with etched and control
 * identification, and the per-row check acts. A check is a face act
 * for the sitting count; it is held on the face, never written.
 */
export function GroupedFamilyAccordion({ families, archetypeObjFor }: GroupedFamilyAccordionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [familyFilter, setFamilyFilter] = useState("");
  const [unreturnedOnly, setUnreturnedOnly] = useState(false);

  const isUnreturned = (row: Q5InstanceRow): boolean =>
    !checkedIds[row.id] && isUnreturnedStatus(row.st);

  const totals = useMemo(() => {
    let rows = 0;
    let unreturned = 0;
    for (const fam of families) {
      rows += fam.instances.length;
      for (const r of fam.instances) {
        if (!checkedIds[r.id] && isUnreturnedStatus(r.st)) unreturned += 1;
      }
    }
    return { rows, unreturned, returned: rows - unreturned };
  }, [families, checkedIds]);

  const visibleFamilies = useMemo(() => {
    const q = familyFilter.trim().toLowerCase();
    return families.filter((fam) => {
      if (unreturnedOnly && !fam.instances.some((r) => !checkedIds[r.id] && isUnreturnedStatus(r.st))) {
        return false;
      }
      if (!q) return true;
      if (`${fam.family_id} ${fam.short_name} ${fam.name} ${fam.code}`.toLowerCase().includes(q)) return true;
      return fam.instances.some((r) => `${r.id} ${r.n} ${r.e} ${r.s}`.toLowerCase().includes(q));
    });
  }, [families, familyFilter, unreturnedOnly, checkedIds]);

  const toggleCheck = (rowId: string) =>
    setCheckedIds((prev) => ({ ...prev, [rowId]: !prev[rowId] }));

  return (
    <div className="ui-gfa">
      <div className="ui-gfa-toolbar">
        <div className="ui-gfa-summary">
          <span className="ui-gfa-status">
            <StatusDot tone="ok" />
            {families.length} families, {totals.rows.toLocaleString()} instance rows standing
          </span>
          <span className="ui-gfa-status">
            <StatusDot tone={totals.unreturned > 0 ? "warn" : "ok"} />
            {totals.unreturned} unreturned, {totals.returned} returned
          </span>
        </div>
        <div className="ui-gfa-controls">
          <Input
            type="search"
            value={familyFilter}
            onChange={(e) => setFamilyFilter(e.target.value)}
            placeholder="Filter family, ID, or size"
            aria-label="Filter grouped tool families"
          />
          <Button
            variant={unreturnedOnly ? "primary" : "ghost"}
            aria-pressed={unreturnedOnly}
            onClick={() => setUnreturnedOnly((v) => !v)}
          >
            Unreturned only ({totals.unreturned})
          </Button>
        </div>
      </div>

      <div role="region" aria-label="Grouped parametric tool families">
        {visibleFamilies.length === 0 ? (
          <EmptyStrip
            message={
              unreturnedOnly
                ? "All shadow-board items accounted for (0 unreturned)."
                : "No tool families match the filter."
            }
          />
        ) : (
          visibleFamilies.map((fam) => {
            const isOpen = expandedId === fam.family_id;
            const unretCount = fam.instances.filter((r) => isUnreturned(r)).length;
            const q = familyFilter.trim().toLowerCase();
            const filteredRows = fam.instances
              .filter((r) => {
                if (unreturnedOnly && !isUnreturned(r)) return false;
                if (!q || `${fam.family_id} ${fam.short_name} ${fam.code}`.toLowerCase().includes(q)) return true;
                return `${r.id} ${r.n} ${r.e} ${r.s}`.toLowerCase().includes(q);
              })
              .sort((a, b) => Number(isUnreturned(b)) - Number(isUnreturned(a)) || a.id.localeCompare(b.id));
            const shownRows = filteredRows.slice(0, MAX_INLINE_ROWS);
            const slots: SilhouetteSlot[] = shownRows
              .slice(0, MAX_SLOTS)
              .map((r) => ({ id: r.id, ghost: isUnreturned(r) }));

            const columns: DataTableColumn<Q5InstanceRow>[] = [
              { key: "id", header: "ID", priority: true, cell: (r) => <span className="ui-mono">{r.id}</span> },
              { key: "spec", header: "Size / Spec", priority: true, cell: (r) => r.s || r.n },
              { key: "kit", header: "Kit", cell: (r) => (r.k === "etched_tool_set" ? "Etched" : r.k) },
              { key: "etched", header: "Etched / Ctrl", cell: (r) => <span className="ui-mono">{r.e || "-"}</span> },
              {
                key: "status",
                header: "Status",
                cell: (r) => (
                  <StatusDot
                    tone={isUnreturned(r) ? "warn" : "ok"}
                    label={checkedIds[r.id] ? "returned" : r.st}
                  />
                ),
              },
              {
                key: "check",
                header: "Check",
                cell: (r) =>
                  checkedIds[r.id] ? (
                    <Button size="compact" variant="ghost" onClick={() => toggleCheck(r.id)}>
                      Undo
                    </Button>
                  ) : (
                    <Button size="compact" onClick={() => toggleCheck(r.id)}>
                      <RotateCcw size={11} aria-hidden="true" /> {isUnreturned(r) ? "Return" : "Verify"}
                    </Button>
                  ),
              },
            ];

            return (
              <div key={fam.family_id} className={`ui-gfa-family${isOpen ? " is-open" : ""}`}>
                <Button
                  variant="ghost"
                  className="ui-gfa-row-btn"
                  aria-expanded={isOpen}
                  onClick={() => setExpandedId(isOpen ? null : fam.family_id)}
                >
                  {isOpen ? (
                    <ChevronDown size={14} aria-hidden="true" />
                  ) : (
                    <ChevronRight size={14} aria-hidden="true" />
                  )}
                  <span className="ui-mono">{fam.family_id}</span>
                  <span className="ui-gfa-name">{fam.short_name}</span>
                  <span className="ui-gfa-kits">{kitText(fam)}</span>
                  <span className="ui-gfa-count">
                    {fam.instance_count.toLocaleString()} items
                    {unretCount > 0 ? `, ${unretCount} unreturned` : ""}
                  </span>
                </Button>

                {isOpen && (
                  <div className="ui-gfa-panel">
                    <p className="ui-gfa-panel-head">
                      {fam.name}
                      {fam.mesh_stats.vertices > 0
                        ? ` (${fam.mesh_stats.vertices} vertices, ${fam.mesh_stats.faces} faces)`
                        : ""}
                    </p>
                    <p className="ui-gfa-board-label">Shadow board (dashed = missing)</p>
                    <SilhouettePreview
                      familyId={fam.family_id}
                      objText={archetypeObjFor(fam.family_id)}
                      slots={slots}
                      label={fam.short_name}
                    />
                    {fam.instances.length > 0 ? (
                      <>
                        <DataTable
                          columns={columns}
                          rows={shownRows}
                          rowKey={(r) => r.id}
                          emptyMessage="No instance rows match the filter."
                          ariaLabel={`${fam.short_name} size and ID matrix`}
                        />
                        {filteredRows.length > MAX_INLINE_ROWS && (
                          <p className="ui-muted">
                            Showing {MAX_INLINE_ROWS} of {filteredRows.length} rows; the filter
                            above narrows the family list.
                          </p>
                        )}
                      </>
                    ) : (
                      <KeyValueTable
                        rows={[
                          { label: "Items", value: fam.instance_count.toLocaleString() },
                          { label: "Kits", value: kitText(fam) },
                          {
                            label: "Instance rows",
                            value: "None stand in this population.",
                          },
                        ]}
                      />
                    )}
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
