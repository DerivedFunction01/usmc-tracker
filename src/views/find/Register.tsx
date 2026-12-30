import { useEffect, useMemo, useRef, useState } from "react";
import {
  Badge,
  Button,
  DataTable,
  DestinationNav,
  Drawer,
  EmptyStrip,
  Field,
  FilterBar,
  Input,
  SectionTabs,
  Select,
  SplitPane,
  StatCard,
  StatusDot,
  type DataTableColumn,
  type DestinationGroup,
} from "../../ui";
import {
  itemMatchesSearch,
  useAnalytics,
  useCountSession,
  useRegister,
  type RegisterFoldSeed,
  type RegisterOptions,
  type Row,
  type ViewKey,
} from "../../core/ports";
import { cleanText, humanLabel } from "../../core/ports/facades/labels";
import { label, nsnDisplay, partDisplay, qtyOhDisplay, qtyReqDisplay, statusTone } from "./registerDisplay";
import { RegisterInspector, type DetailSegment } from "./RegisterInspector";
import { Plates } from "./Plates";
import { Media } from "../record/Media";

export type RegisterStanding = "items" | "plates" | "media";

export interface RegisterFold extends RegisterFoldSeed {
  plateParam?: string | null;
  assetId?: string | null;
  nonce: number;
}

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
  /** A fold seed from the shell: the standing, segment, plate, or
   * asset an outside act or a retired hash named. Applied on its
   * nonce, never as standing state. */
  fold?: RegisterFold | null;
  onClearExternalFilter?: () => void;
  onNavigate?: (view: ViewKey, param?: string | null) => void;
  /** The destination-model index standing on the landing: the
   * same served groups the rail reads, with the shell's
   * destination navigation. Absent leaves the index unrendered. */
  destinationGroups?: readonly DestinationGroup[];
  destinationActiveKey?: string;
  onDestinationNavigate?: (key: string) => void;
  /** The filter bar's Scan act: Identify's lookup, standing as the
   * shell's sheet over this destination. */
  onScan?: () => void;
  /** A depicted entity's act out of the Media corpus standing. */
  onOpenEntity?: (entityKind: string, entityId: string, plateItemId?: string) => void;
  operator?: string;
  polarity?: "light" | "dark" | "nvg";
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

/** Register: the item destination. Its standings are the item
 * table (FilterBar over the one DataTable, the Inspector beside it
 * on desktop and over it as a drawer below desktop width) and the
 * two corpus standings, the plates corpus table and the media
 * corpus apparatus, indexes over the same items. The Inspector is
 * the only detail form: the singular record stands in it with its
 * material standings (Record, Plates, Model, Place, History)
 * arming per material that stands. Identify's lookup stands as
 * the filter bar's Scan act. */
export function Register({ initialOptions, initialItemId, fold, onClearExternalFilter, onNavigate, destinationGroups, destinationActiveKey, onDestinationNavigate, onScan, onOpenEntity, operator, polarity = "light" }: Props) {
  const analytics = useAnalytics();
  const counts = useCountSession(null);
  const belowDesktop = useBelowDesktop();
  const [system, setSystem] = useState<{ v: string | null } | null>(null);
  const [localSearch, setLocalSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [inspectedId, setInspectedId] = useState<string | null>(initialItemId ?? null);
  const [segment, setSegment] = useState<DetailSegment>("record");
  const [standing, setStanding] = useState<RegisterStanding>("items");
  const [createOpen, setCreateOpen] = useState(false);
  const [createKind, setCreateKind] = useState<"item" | "kit" | "location">("item");
  const [newId, setNewId] = useState("");
  const [newName, setNewName] = useState("");
  const [newLocationId, setNewLocationId] = useState("");
  const [newParentId, setNewParentId] = useState("");
  const [newPart, setNewPart] = useState("");
  const [newNsn, setNewNsn] = useState("");
  const [newQty, setNewQty] = useState("");
  const [createMsg, setCreateMsg] = useState("");
  const [corpusPlateParam, setCorpusPlateParam] = useState<string | null>(null);
  const [corpusAssetId, setCorpusAssetId] = useState<string | null>(null);
  const restoredForRef = useRef<string | null>(null);
  const appliedFoldRef = useRef<number>(0);

  useEffect(() => {
    if (initialItemId) setInspectedId(initialItemId);
  }, [initialItemId]);

  // A fold seed applies once, on its nonce: the standing and
  // segment it names stand, and the plate or asset it carries
  // stands selected in its corpus standing.
  useEffect(() => {
    if (!fold || fold.nonce === appliedFoldRef.current) return;
    appliedFoldRef.current = fold.nonce;
    setStanding(fold.standing);
    if (fold.segment !== "record") setSegment(fold.segment as DetailSegment);
    if (fold.plateParam !== undefined) setCorpusPlateParam(fold.plateParam);
    if (fold.assetId !== undefined) setCorpusAssetId(fold.assetId);
  }, [fold]);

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
      header: "Part",
      cellClassName: "ui-cell-nowrap",
      cell: (r) => <span className="ui-mono">{partDisplay(r)}</span>,
    },
    {
      key: "nsn",
      header: "NSN",
      cellClassName: "ui-cell-nowrap",
      cell: (r) => <span className="ui-mono">{nsnDisplay(r)}</span>,
    },
    {
      key: "system",
      header: "System",
      cell: (r) => String(r.system_label ?? "Unassigned"),
    },
    {
      key: "fsc",
      header: "FSC",
      cellClassName: "ui-cell-nowrap",
      cell: (r) => cleanText(r.fsc_label) || "Not recorded",
    },
    {
      key: "status",
      header: "Status",
      priority: true,
      cellClassName: "ui-cell-nowrap",
      // The badge stands only where it discriminates: a row on the
      // population's declared default state (unverified) carries no
      // per-row badge; the status filter's counted option carries
      // that state (RP-423).
      cell: (r) => {
        const st = String(r.verification_status ?? "").trim().toLowerCase();
        if (!st || st === "unverified") return null;
        return (
          <StatusDot tone={statusTone(r.verification_status)} label={String(r.state_label ?? "Unverified")} />
        );
      },
    },
    { key: "qtyOh", header: "Qty OH", numeric: true, cell: (r) => qtyOhDisplay(r) },
    { key: "qtyReq", header: "Qty REQ", numeric: true, cell: (r) => qtyReqDisplay(r) },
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
      polarity={polarity}
      onInspectItem={(id) => {
        setInspectedId(id);
        setSegment("record");
      }}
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
      {destinationGroups && onDestinationNavigate && (
        <DestinationNav
          variant="index"
          groups={destinationGroups}
          activeKey={destinationActiveKey ?? "register"}
          onNavigate={onDestinationNavigate}
          ariaLabel="Destinations"
        />
      )}
      <div className="ui-view-head">
        <h2 className="ui-view-title">Register</h2>
        <span className="ui-view-sub">
          {filteredItems.length.toLocaleString()} item{filteredItems.length === 1 ? "" : "s"} across{" "}
          {reg.systems.length} system{reg.systems.length === 1 ? "" : "s"}
        </span>
      </div>

      <SectionTabs
        ariaLabel="Register standings"
        tabs={[
          { id: "items", label: "Items" },
          { id: "plates", label: "Plates" },
          { id: "media", label: "Media" },
        ]}
        activeId={standing}
        onSelect={(id) => setStanding(id as RegisterStanding)}
      />

      {standing === "items" && hasExtFilter && (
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

      {standing === "items" && (
      <FilterBar
        activeFilterLabels={activeFilterLabels}
        search={{
          value: localSearch,
          onChange: setLocalSearch,
          placeholder: "Search name, ID, part number, or NSN",
          label: "Search register",
        }}
        actions={
          <>
            {onScan && (
              <Button variant="secondary" size="compact" onClick={onScan}>
                Scan
              </Button>
            )}
            <Button
              variant="secondary"
              size="compact"
              onClick={() => {
                setCreateMsg("");
                setCreateOpen((v) => !v);
              }}
            >
              New record
            </Button>
            {hasLocalFilter && (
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
            )}
          </>
        }
      >
        <Select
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
          label="Status"
          value={statusFilter}
          onChange={(val) => setStatusFilter(val)}
          options={[
            { value: "", label: "All statuses" },
            ...statusOptions.map((o) => ({ value: o.value, label: `${o.label} (${o.count})` })),
          ]}
        />
      </FilterBar>
      )}

      {standing === "items" && createOpen && (
        <section aria-label="Create register record">
          <h3 className="ui-section-title">New register record</h3>
          <div className="ui-form-grid">
            <Field label="Kind">
              <Select
                label="Record kind"
                compact
                value={createKind}
                onChange={(v) => setCreateKind(v as "item" | "kit" | "location")}
                options={[
                  { value: "item", label: "Item" },
                  { value: "kit", label: "Kit" },
                  { value: "location", label: "Location" },
                ]}
              />
            </Field>
            <Field label="ID">
              <Input value={newId} onChange={(e) => setNewId(e.target.value)} placeholder="Record ID (required)" />
            </Field>
            <Field label="Name">
              <Input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Record name (required)" />
            </Field>
            {createKind === "item" && (
              <>
                <Field label="Location">
                  <Select
                    label="Location"
                    compact
                    value={newLocationId}
                    onChange={setNewLocationId}
                    options={[
                      { value: "", label: "Unlocated" },
                      ...reg.locations.map((l) => ({
                        value: String(l.id),
                        label: `${String(l.name ?? l.id)} (${String(l.id)})`,
                      })),
                    ]}
                  />
                </Field>
                <Field label="Part number">
                  <Input value={newPart} onChange={(e) => setNewPart(e.target.value)} placeholder="Part number" />
                </Field>
                <Field label="NSN">
                  <Input value={newNsn} onChange={(e) => setNewNsn(e.target.value)} placeholder="NSN" />
                </Field>
                <Field label="Qty on hand">
                  <Input value={newQty} onChange={(e) => setNewQty(e.target.value)} placeholder="Quantity on hand" />
                </Field>
              </>
            )}
            {createKind === "location" && (
              <Field label="Parent location">
                <Select
                  label="Parent location"
                  compact
                  value={newParentId}
                  onChange={setNewParentId}
                  options={[
                    { value: "", label: "No parent" },
                    ...reg.locations.map((l) => ({
                      value: String(l.id),
                      label: `${String(l.name ?? l.id)} (${String(l.id)})`,
                    })),
                  ]}
                />
              </Field>
            )}
            <div>
              <Button
                size="compact"
                variant="primary"
                onClick={async () => {
                  try {
                    if (createKind === "item") {
                      await reg.createItem({
                        itemId: newId.trim(),
                        name: newName.trim(),
                        locationId: newLocationId || null,
                        partNumber: newPart.trim() || null,
                        nsn: newNsn.trim() || null,
                        qtyOnHand: newQty.trim() ? Number(newQty) : null,
                      });
                      setInspectedId(newId.trim());
                      setSegment("record");
                    } else if (createKind === "kit") {
                      await reg.createKit(newId.trim(), newName.trim());
                    } else {
                      await reg.createLocation(newId.trim(), newName.trim(), newParentId || null);
                    }
                    setCreateMsg(`Record ${newId.trim()} created.`);
                    setNewId("");
                    setNewName("");
                    setNewPart("");
                    setNewNsn("");
                    setNewQty("");
                  } catch (err) {
                    setCreateMsg(`Create refused: ${err instanceof Error ? err.message : String(err)}`);
                  }
                }}
              >
                Create record
              </Button>
            </div>
            {createMsg && <p className="ui-muted">{createMsg}</p>}
          </div>
        </section>
      )}

      {standing === "items" &&
        (belowDesktop ? (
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
        ))}

      {standing === "plates" && (
        <Plates
          selectedPlateId={corpusPlateParam}
          onSelectPlate={setCorpusPlateParam}
          onOpenSource={(assetId) => {
            setCorpusAssetId(assetId);
            setStanding("media");
          }}
          operator={operator}
          onOpenSession={(id) => onNavigate?.("sessions", id)}
        />
      )}

      {standing === "media" && (
        <Media population={reg.population} initialAssetId={corpusAssetId} onOpenEntity={onOpenEntity} />
      )}
    </section>
  );
}
