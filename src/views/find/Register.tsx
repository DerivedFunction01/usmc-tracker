import { useEffect, useMemo, useRef, useState } from "react";
import {
  Badge,
  Button,
  DataTable,
  Drawer,
  EmptyStrip,
  FilterBar,
  Select,
  SplitPane,
  StatCard,
  StatusDot,
  type DataTableColumn,
} from "../../ui";
import {
  itemMatchesSearch,
  useAnalytics,
  useCountSession,
  useRegister,
  type RegisterOptions,
  type Row,
  type ViewKey,
} from "../../core/ports";
import { cleanText, humanLabel } from "../../core/ports/facades/labels";
import { label, partNsnDisplay, qtyDisplay, statusTone } from "./registerDisplay";
import { RegisterInspector, type DetailSegment } from "./RegisterInspector";

function useBelowDesktop(): boolean {
  const [below, setBelow] = useState<boolean>(
    () => typeof window !== "undefined" && window.innerWidth < 1280,
  );
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1279px)");
    const onChange = () => setBelow(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return below;
}

interface Props {
  initialOptions?: RegisterOptions | null;
  initialItemId?: string | null;
  onClearExternalFilter?: () => void;
  onNavigate?: (view: ViewKey, param?: string | null) => void;
  operator?: string;
}

interface RegisterJournal {
  search: string;
  statusFilter: string;
  system: { v: string | null } | null;
  inspectedId: string | null;
  segment: DetailSegment;
  scrollTop: number;
}

/** The surface's standing state, journaled per population: leaving
 * the surface (for the inspect route above all) and returning
 * restores it field for field. */
const journalByPopulation = new Map<string, RegisterJournal>();

/** Register: FilterBar over the one DataTable, the Inspector beside
 * it on desktop and over it as a drawer below desktop width. The
 * Inspector is the only detail form: the singular record stands in
 * it segmented (Record, Containment, Lifecycle, History). */
export function Register({ initialOptions, initialItemId, onClearExternalFilter, onNavigate, operator }: Props) {
  const analytics = useAnalytics();
  const counts = useCountSession(null);
  const belowDesktop = useBelowDesktop();
  const [system, setSystem] = useState<{ v: string | null } | null>(null);
  const [localSearch, setLocalSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [inspectedId, setInspectedId] = useState<string | null>(initialItemId ?? null);
  const [segment, setSegment] = useState<DetailSegment>("record");
  const restoredForRef = useRef<string | null>(null);

  useEffect(() => {
    if (initialItemId) setInspectedId(initialItemId);
  }, [initialItemId]);

  const activeOptions = initialOptions ?? undefined;
  const reg = useRegister(system, inspectedId, activeOptions);
  const population = reg.population;

  // Restore the journaled state for this population, once it stands.
  useEffect(() => {
    if (!reg.ready || !population || restoredForRef.current === population) return;
    restoredForRef.current = population;
    const saved = journalByPopulation.get(population);
    if (!saved) return;
    setLocalSearch(saved.search);
    setStatusFilter(saved.statusFilter);
    setSystem(saved.system);
    setSegment(saved.segment);
    if (!initialItemId) setInspectedId(saved.inspectedId);
    const main = document.querySelector(".ui-app-main");
    if (main && saved.scrollTop > 0) {
      requestAnimationFrame(() => {
        main.scrollTop = saved.scrollTop;
      });
    }
  }, [reg.ready, population, initialItemId]);

  // Journal the standing state as it changes, and at unmount.
  useEffect(() => {
    if (!population) return;
    const main = document.querySelector(".ui-app-main");
    journalByPopulation.set(population, {
      search: localSearch,
      statusFilter,
      system,
      inspectedId,
      segment,
      scrollTop: main?.scrollTop ?? journalByPopulation.get(population)?.scrollTop ?? 0,
    });
  }, [population, localSearch, statusFilter, system, inspectedId, segment]);

  useEffect(() => {
    return () => {
      if (!population) return;
      const main = document.querySelector(".ui-app-main");
      const prev = journalByPopulation.get(population);
      if (prev && main) journalByPopulation.set(population, { ...prev, scrollTop: main.scrollTop });
    };
  }, [population]);

  const statusOptions = useMemo(() => {
    const seen = new Map<string, { label: string; count: number }>();
    for (const r of reg.items) {
      const k = String(r.verification_status ?? "").trim() || "__unset__";
      const cur = seen.get(k) ?? { label: String(r.state_label ?? "Unverified"), count: 0 };
      cur.count += 1;
      seen.set(k, cur);
    }
    return [...seen.entries()]
      .map(([value, { label, count }]) => ({ value, label, count }))
      .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
  }, [reg.items]);

  const filteredItems = useMemo(() => {
    return reg.items.filter((row) => {
      if (statusFilter) {
        const st = String(row.verification_status ?? "").trim() || "__unset__";
        if (st !== statusFilter) return false;
      }
      if (!itemMatchesSearch(row, localSearch)) return false;
      return true;
    });
  }, [reg.items, localSearch, statusFilter]);

  if (!reg.ready) return <EmptyStrip message="Import a records pack to open the Register." />;

  const hasExtFilter = Boolean(
    activeOptions &&
      (activeOptions.shortfallClass ||
        activeOptions.fscGroup ||
        activeOptions.locationId ||
        activeOptions.conditionStatus ||
        activeOptions.unlocatedOnly ||
        activeOptions.search),
  );

  const hasLocalFilter = Boolean(localSearch.trim() || statusFilter || system);
  const activeFilterLabels = [
    localSearch.trim() ? `"${localSearch.trim()}"` : null,
    system
      ? (reg.systems.find((s) => ((s.system as string | null) ?? null) === system.v)?.label ??
        system.v ??
        "Unassigned")
      : null,
    statusFilter
      ? (statusOptions.find((o) => o.value === statusFilter)?.label ?? statusFilter)
      : null,
  ].filter((label): label is string => label !== null);
  const inspectedRow = inspectedId
    ? filteredItems.find((r) => String(r.id) === inspectedId) ?? reg.item
    : null;

  const columns: DataTableColumn<Row>[] = [
    { key: "id", header: "ID", priority: true, cellClassName: "ui-cell-nowrap", cell: (r) => <span className="ui-mono">{String(r.id)}</span> },
    {
      key: "name",
      header: "Name / Title",
      priority: true,
      cell: (r) => {
        const sysName = String(r.system_label ?? "Unassigned");
        const text =
          label(r).trim() !== String(r.id).trim()
            ? label(r)
            : sysName !== "Unassigned"
              ? `${sysName} item`
              : "Open item details";
        return <span>{text}</span>;
      },
    },
    {
      key: "part",
      header: "Part / NSN",
      cell: (r) => {
        const ids = partNsnDisplay(r);
        return (
          <span>
            <div>{ids.primary}</div>
            {ids.secondary && <div className="ui-muted">{ids.secondary}</div>}
          </span>
        );
      },
    },
    {
      key: "system",
      header: "System / Location",
      cell: (r) => {
        const sysName = String(r.system_label ?? "Unassigned");
        const fsc = cleanText(r.fsc_label);
        return (
          <span>
            <div>{sysName}</div>
            {fsc && <div className="ui-muted">FSC {fsc}</div>}
          </span>
        );
      },
    },
    {
      key: "status",
      header: "Status",
      priority: true,
      cellClassName: "ui-cell-nowrap",
      cell: (r) => (
        <StatusDot tone={statusTone(r.verification_status)} label={String(r.state_label ?? "Unverified")} />
      ),
    },
    { key: "qty", header: "Qty (OH / REQ)", numeric: true, cell: (r) => qtyDisplay(r) },
  ];

  const inspector = inspectedRow ? (
    <RegisterInspector
      inspectedRow={inspectedRow}
      reg={reg}
      counts={counts}
      operator={operator}
      onNavigate={onNavigate}
      segment={segment}
      onSegmentChange={setSegment}
      inspectedId={inspectedId}
    />
  ) : null;

  const table = (
    <DataTable
      phoneStack
      columns={columns}
      rows={filteredItems}
      rowKey={(r) => String(r.id)}
      selectedKey={inspectedId}
      onSelect={(r) => setInspectedId(String(r.id))}
      emptyMessage="No register items match the active search or filter criteria."
      ariaLabel="Register items"
    />
  );

  return (
    <section className="ui-view" aria-label="Operator equipment register">
      {analytics.ready && (
        <div className="ui-stat-strip" aria-label="Population standings">
          <StatCard label="Items" value={analytics.baseline.totalItems.toLocaleString()} />
          <StatCard
            label="Shortfalls"
            value={analytics.baseline.shortfalls.toLocaleString()}
            tone={analytics.baseline.shortfalls > 0 ? "crit" : "ok"}
            onClick={() => onNavigate?.("readiness")}
          />
          <StatCard
            label="Damaged"
            value={analytics.baseline.damaged.toLocaleString()}
            tone={analytics.baseline.damaged > 0 ? "crit" : "neutral"}
            onClick={() => onNavigate?.("readiness")}
          />
          <StatCard
            label="Unlocated"
            value={analytics.baseline.unlocated.toLocaleString()}
            tone={analytics.baseline.unlocated > 0 ? "warn" : "ok"}
            onClick={() => onNavigate?.("place")}
          />
          <StatCard
            label="Awaiting Order"
            value={analytics.baseline.awaitingOrder.toLocaleString()}
            tone={analytics.baseline.awaitingOrder > 0 ? "warn" : "neutral"}
            onClick={() => onNavigate?.("readiness")}
          />
        </div>
      )}
      <div className="ui-view-head">
        <h2 className="ui-view-title">Register</h2>
        <span className="ui-view-sub">
          {filteredItems.length.toLocaleString()} item{filteredItems.length === 1 ? "" : "s"} across{" "}
          {reg.systems.length} system{reg.systems.length === 1 ? "" : "s"}
        </span>
      </div>

      {hasExtFilter && (
        <div className="ui-form-row" aria-label="Drill-through filter">
          {activeOptions?.shortfallClass && (
            <Badge tone="accent">{humanLabel(activeOptions.shortfallClass)}</Badge>
          )}
          {activeOptions?.fscGroup && <Badge tone="accent">FSC {activeOptions.fscGroup}</Badge>}
          {activeOptions?.locationId && (
            <Badge tone="accent">
              Location{" "}
              {activeOptions.locationId === "__unlocated__" ? (
                "Unlocated"
              ) : (
                <span className="ui-mono">{activeOptions.locationId}</span>
              )}
            </Badge>
          )}
          {activeOptions?.conditionStatus && (
            <Badge tone="accent">{humanLabel(activeOptions.conditionStatus)}</Badge>
          )}
          {activeOptions?.unlocatedOnly && <Badge tone="accent">Unlocated only</Badge>}
          {activeOptions?.search && <Badge tone="accent">&quot;{activeOptions.search}&quot;</Badge>}
          <span className="ui-muted">
            {reg.items.length.toLocaleString()} matching row{reg.items.length === 1 ? "" : "s"}
          </span>
          {onClearExternalFilter && (
            <Button variant="ghost" size="compact" onClick={onClearExternalFilter}>
              Clear drill-through filter
            </Button>
          )}
        </div>
      )}

      <FilterBar
        activeFilterLabels={activeFilterLabels}
        search={{
          value: localSearch,
          onChange: setLocalSearch,
          placeholder: "Search name, ID, part number, or NSN",
          label: "Search register",
        }}
        actions={
          hasLocalFilter ? (
            <Button
              variant="ghost"
              size="compact"
              onClick={() => {
                setLocalSearch("");
                setStatusFilter("");
                setSystem(null);
              }}
            >
              Reset
            </Button>
          ) : undefined
        }
      >
        <Select
          compact
          label="System"
          value={system === null ? "__all__" : system.v === null ? "__unassigned__" : system.v}
          onChange={(val) => {
            if (val === "__all__") setSystem(null);
            else if (val === "__unassigned__") setSystem({ v: null });
            else setSystem({ v: val });
          }}
          options={[
            { value: "__all__", label: `All systems (${reg.systems.reduce((n, s) => n + (Number(s.n) || 0), 0).toLocaleString()})` },
            ...reg.systems.map((s) => {
              const val = (s.system as string | null) ?? null;
              return {
                value: val === null ? "__unassigned__" : val,
                label: `${String(s.label ?? "Unassigned")} (${String(s.n)})`,
              };
            }),
          ]}
        />
        <Select
          compact
          label="Status"
          value={statusFilter}
          onChange={(val) => setStatusFilter(val)}
          options={[
            { value: "", label: "All statuses" },
            ...statusOptions.map((o) => ({ value: o.value, label: `${o.label} (${o.count})` })),
          ]}
        />
      </FilterBar>

      {belowDesktop ? (
        <>
          {table}
          <Drawer
            open={Boolean(inspectedRow)}
            onClose={() => setInspectedId(null)}
            title="Item Detail"
          >
            {inspector}
          </Drawer>
        </>
      ) : inspectedRow ? (
        <SplitPane primary={table} secondary={inspector} />
      ) : (
        table
      )}
    </section>
  );
}
