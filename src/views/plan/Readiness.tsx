import { useMemo, useState } from "react";
import {
  Button,
  DataTable,
  EmptyStrip,
  Field,
  Input,
  MapView,
  SectionTabs,
  Select,
  StatCard,
  type DataTableColumn,
} from "../../ui";
import {
  useAnalytics,
  useCustodyAndTurnover,
  type ActiveLoanerRow,
  type AnalyticsFacetOption,
  type HorizonEntry,
  type RegisterOptions,
  type TurnoverSnapshotRecord,
  type ViewKey,
} from "../../core/ports";
import { formatDisplayDateTime } from "../../core/ports/facades/dates";
import { READINESS_COL_LABELS } from "../../core/ports/facades/labels";
import { AuditPacket } from "../audit/AuditPacket";

interface Props {
  onNavigate: (view: ViewKey, param?: string | null, options?: RegisterOptions | null) => void;
  /** The standing armed on entry: a retired audit hash lands on
   * the Packet standing (the consolidation's landing rule). */
  initialTab?: ReadinessTab;
}

type ReadinessTab = "overview" | "pareto" | "pivot" | "horizon" | "packet";

const READINESS_TONES: Record<string, "ok" | "warn" | "crit" | "neutral"> = {
  FMC: "ok",
  NMCM: "crit",
  NMCS: "warn",
  HOLD: "warn",
};

const PIVOT_COLS = ["nominal", "missing_status", "awaiting_order", "count_vs_design", "shipped_zero"] as const;
type PivotCol = (typeof PIVOT_COLS)[number];
function shortBayLabel(raw: string): string {
  const s = raw.trim();
  if (s.length > 22) return `${s.slice(0, 20).trim()}…`;
  return s;
}

/** Readiness, its own destination in Plan: stat cards (the item
 * baseline and, when the pack serves a vehicle population, its
 * readiness composition), the Pareto and pivot as tables, bay
 * density as the map form, the horizon as tables over custody time.
 * No charts. */
export function Readiness({ onNavigate, initialTab }: Props) {
  const analytics = useAnalytics();
  const custody = useCustodyAndTurnover();
  const [tab, setTab] = useState<ReadinessTab>(initialTab ?? "overview");
  const [rowAxis, setRowAxis] = useState<"system" | "bay" | "fsc">("system");
  const [phoneCol, setPhoneCol] = useState<PivotCol>("missing_status");
  const [borrower, setBorrower] = useState("");
  const [loanItemId, setLoanItemId] = useState("");
  const b = analytics.baseline;

  const drillClass = (cls: string) => onNavigate("register", null, { shortfallClass: cls });

  const heatCells = useMemo(() => {
    const map = new Map<string, { name: string; count: number; shortfalls: number; unlocated: boolean }>();
    for (const it of analytics.items) {
      const key = it.unlocated ? "__unlocated__" : it.rootBayId;
      const cur = map.get(key) ?? {
        name: it.unlocated ? "No location assigned" : it.rootBayName,
        count: 0,
        shortfalls: 0,
        unlocated: it.unlocated,
      };
      cur.count += 1;
      if (it.shortfallClass) cur.shortfalls += 1;
      map.set(key, cur);
    }
    const maxLeaf = Math.max(1, ...[...map.values()].filter((v) => !v.unlocated).map((v) => v.count));
    return [...map.entries()]
      .map(([id, v]) => {
        const ratio = v.unlocated ? 1 : v.count / maxLeaf;
        let tier: "t0" | "t1" | "t2" | "t3" | "fault" = "t0";
        if (v.shortfalls > 0) tier = "fault";
        else if (ratio >= 0.65) tier = "t3";
        else if (ratio >= 0.3) tier = "t2";
        else if (ratio > 0) tier = "t1";
        return { id, ...v, tier };
      })
      .sort((x, y) => Number(x.unlocated) - Number(y.unlocated) || y.shortfalls - x.shortfalls || y.count - x.count);
  }, [analytics.items]);

  const matrix = useMemo(() => {
    const rowsMap = new Map<string, Record<PivotCol, number>>();
    const ensure = (key: string) => {
      let r = rowsMap.get(key);
      if (!r) {
        r = { nominal: 0, missing_status: 0, awaiting_order: 0, count_vs_design: 0, shipped_zero: 0 };
        rowsMap.set(key, r);
      }
      return r;
    };
    const pickKey = (sys: string, bay: string, fsc: string) => {
      if (rowAxis === "bay") return bay || "No location assigned";
      if (rowAxis === "fsc") return fsc === "Unassigned" ? "FSC Unassigned" : `FSC ${fsc}`;
      return sys || "Unspecified system";
    };
    const itemIdsWithShortfall = new Set<string>();
    for (const s of analytics.shortfalls) {
      if (s.itemId) itemIdsWithShortfall.add(s.itemId);
      const cls = (PIVOT_COLS as readonly string[]).includes(s.shortfallClass)
        ? (s.shortfallClass as PivotCol)
        : "missing_status";
      ensure(pickKey(s.systemOrKit, s.locationName, s.fscGroup))[cls] += 1;
    }
    for (const it of analytics.items) {
      if (itemIdsWithShortfall.has(it.id)) continue;
      if (it.shortfallClass && (PIVOT_COLS as readonly string[]).includes(it.shortfallClass)) {
        ensure(pickKey(it.systemOrKit, it.rootBayName, it.fscGroup))[it.shortfallClass as PivotCol] += 1;
      } else {
        ensure(pickKey(it.systemOrKit, it.rootBayName, it.fscGroup)).nominal += 1;
      }
    }
    const colTotals: Record<PivotCol, number> = {
      nominal: 0,
      missing_status: 0,
      awaiting_order: 0,
      count_vs_design: 0,
      shipped_zero: 0,
    };
    const entries = [...rowsMap.entries()].map(([label, counts]) => {
      let rowTotal = 0;
      for (const c of PIVOT_COLS) {
        colTotals[c] += counts[c];
        rowTotal += counts[c];
      }
      return { label, counts, rowTotal };
    });
    entries.sort((a, z) => z.rowTotal - a.rowTotal || a.label.localeCompare(z.label));
    return { entries, colTotals, grandTotal: PIVOT_COLS.reduce((sum, c) => sum + colTotals[c], 0) };
  }, [analytics, rowAxis]);

  const paretoColumns: DataTableColumn<AnalyticsFacetOption>[] = [
    { key: "class", header: "Shortfall class", priority: true, cell: (f) => f.label },
    { key: "count", header: "Count", numeric: true, priority: true, cell: (f) => f.count.toLocaleString() },
  ];
  const loanerColumns: DataTableColumn<ActiveLoanerRow>[] = [
    { key: "item", header: "Item", priority: true, cell: (r) => r.itemId },
    { key: "to", header: "Borrower", priority: true, cell: (r) => r.toPerson },
    { key: "elapsed", header: "Elapsed (min)", numeric: true, cell: (r) => r.elapsedMinutes.toLocaleString() },
    {
      key: "act",
      header: "",
      cell: (r) => (
        <Button size="compact" onClick={() => void custody.returnItem(r.eventId)}>
          Return
        </Button>
      ),
    },
  ];
  const snapshotColumns: DataTableColumn<TurnoverSnapshotRecord>[] = [
    {
      key: "at",
      header: "Taken",
      priority: true,
      cell: (s) => formatDisplayDateTime(s.createdAtIso),
    },
    { key: "items", header: "Items", numeric: true, cell: (s) => s.itemCountSnapshot.toLocaleString() },
    { key: "loaners", header: "Loaners", numeric: true, cell: (s) => String(s.openLoanerIds.length) },
    { key: "unloc", header: "Unlocated", numeric: true, cell: (s) => s.unlocatedCountSnapshot.toLocaleString() },
  ];
  const horizonColumns: DataTableColumn<HorizonEntry>[] = [
    { key: "at", header: "Due", priority: true, cell: (e) => formatDisplayDateTime(e.atIso) },
    {
      key: "kind",
      header: "Obligation",
      priority: true,
      cell: (e) => (e.kind === "loaner_due" ? "Loaner due back" : "Calibration due"),
    },
    { key: "item", header: "Item", cell: (e) => e.itemId },
    { key: "detail", header: "Detail", cell: (e) => e.detail },
    {
      key: "standing",
      header: "Standing",
      cell: (e) => (e.overdue ? "Overdue" : "Upcoming"),
    },
  ];
  const activeLoanItem = loanItemId || custody.itemOptions[0]?.itemId || "";

  return (
    <div className="ui-view">
      <div className="ui-view-head">
        <h2 className="ui-view-title">Readiness</h2>
      </div>
      <SectionTabs
        ariaLabel="Readiness sections"
        tabs={[
          { id: "overview", label: "Overview" },
          { id: "pareto", label: "Pareto" },
          { id: "pivot", label: "Pivot" },
          { id: "horizon", label: "Loaners & Turnover" },
          { id: "packet", label: "Packet" },
        ]}
        activeId={tab}
        onSelect={(id) => setTab(id as ReadinessTab)}
      />

      {tab === "overview" && (
        <>
          <div className="ui-stat-strip">
            <StatCard label="Items" value={b.totalItems.toLocaleString()} />
            <StatCard label="Unlocated" value={b.unlocated.toLocaleString()} tone={b.unlocated > 0 ? "warn" : "ok"} />
            <StatCard label="Shortfalls" value={b.shortfalls.toLocaleString()} tone={b.shortfalls > 0 ? "crit" : "ok"} />
            <StatCard label="Awaiting order" value={b.awaitingOrder.toLocaleString()} tone={b.awaitingOrder > 0 ? "warn" : "neutral"} />
            <StatCard label="Missing status" value={b.missingStatus.toLocaleString()} tone={b.missingStatus > 0 ? "warn" : "neutral"} />
            <StatCard label="Damaged" value={b.damaged.toLocaleString()} tone={b.damaged > 0 ? "crit" : "neutral"} />
          </div>
          {analytics.vehicleReadiness && (
            <section aria-label="Vehicle readiness">
              <h3 className="ui-section-title">Vehicle readiness</h3>
              <div className="ui-stat-strip">
                <StatCard label="Vehicles" value={analytics.vehicleReadiness.total.toLocaleString()} />
                {analytics.vehicleReadiness.categories.map((c) => (
                  <StatCard
                    key={c.value}
                    label={c.label}
                    value={c.count.toLocaleString()}
                    tone={READINESS_TONES[c.value] ?? "neutral"}
                  />
                ))}
                <StatCard
                  label="Deadlined"
                  value={analytics.vehicleReadiness.deadlined.toLocaleString()}
                  tone={analytics.vehicleReadiness.deadlined > 0 ? "crit" : "ok"}
                />
              </div>
            </section>
          )}
          <section aria-label="Bay density">
            <h3 className="ui-section-title">Bay density</h3>
            <MapView
              modes={["board"]}
              tiles={heatCells.map((cell) => ({
                id: cell.id,
                name: shortBayLabel(cell.name),
                count: cell.count,
                shortfalls: cell.shortfalls,
                tier: cell.tier,
              }))}
              onTileSelect={() => onNavigate("place")}
            />
            {heatCells.length === 0 && <EmptyStrip message="No located bays in this pack." />}
          </section>
        </>
      )}

      {tab === "pareto" && (
        <DataTable
          columns={paretoColumns}
          rows={[...analytics.shortfallClasses].sort((a, z) => z.count - a.count)}
          rowKey={(f) => f.value}
          onSelect={(f) => drillClass(f.value)}
          emptyMessage="No shortfall classes stand in this population."
          ariaLabel="Shortfall classes by count"
        />
      )}

      {tab === "pivot" && (
        <section aria-label="Pivot matrix">
          <div className="ui-form-row">
            <Field label="Row axis">
              <Select
                label="Pivot row axis"
                value={rowAxis}
                onChange={(v) => setRowAxis(v as "system" | "bay" | "fsc")}
                options={[
                  { value: "system", label: "System / Kit" },
                  { value: "bay", label: "Location Bay" },
                  { value: "fsc", label: "FSC Group" },
                ]}
              />
            </Field>
            <span className="ui-muted">
              {analytics.items.length.toLocaleString()} items, grand total {matrix.grandTotal.toLocaleString()}
            </span>
            <span className="pivot-phone-picker">
              <Field label="Status">
                <Select
                  label="Pivot status column"
                  value={phoneCol}
                  onChange={(v) => setPhoneCol(v as PivotCol)}
                  options={PIVOT_COLS.map((c) => ({ value: c, label: READINESS_COL_LABELS[c] }))}
                />
              </Field>
            </span>
          </div>
          <div className="ui-data-table-scroll pivot-matrix-scroll" data-phone-col={phoneCol}>
            <table className="ui-data-table" aria-label="Pivot matrix">
              <thead>
                <tr>
                  <th>{rowAxis === "system" ? "System / Kit" : rowAxis === "bay" ? "Location Bay" : "FSC Group"}</th>
                  {PIVOT_COLS.map((c) => (
                    <th key={c} className={`ui-ta-right pivot-col pivot-col-${c}`}>
                      {c === "nominal" ? (
                        READINESS_COL_LABELS[c]
                      ) : (
                        <Button variant="ghost" size="compact" onClick={() => drillClass(c)}>
                          {READINESS_COL_LABELS[c]}
                        </Button>
                      )}
                    </th>
                  ))}
                  <th className="ui-ta-right pivot-col-total">Row Total</th>
                </tr>
              </thead>
              <tbody>
                {matrix.entries.map((row) => (
                  <tr key={row.label}>
                    <td>{row.label}</td>
                    {PIVOT_COLS.map((c) => (
                      <td key={c} className={`ui-ta-right ui-tnum pivot-col pivot-col-${c}`}>
                        {row.counts[c] > 0
                          ? c === "nominal"
                            ? row.counts[c].toLocaleString()
                            : (
                                <Button variant="ghost" size="compact" onClick={() => drillClass(c)}>
                                  {row.counts[c].toLocaleString()}
                                </Button>
                              )
                          : "0"}
                      </td>
                    ))}
                    <td className="ui-ta-right ui-tnum pivot-col-total">{row.rowTotal.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td>Grand Total ({matrix.entries.length} rows)</td>
                  {PIVOT_COLS.map((c) => (
                    <td key={c} className={`ui-ta-right ui-tnum pivot-col pivot-col-${c}`}>
                      {matrix.colTotals[c].toLocaleString()}
                    </td>
                  ))}
                  <td className="ui-ta-right ui-tnum pivot-col-total">{matrix.grandTotal.toLocaleString()}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </section>
      )}

      {tab === "horizon" && (
        <>
          <section aria-label="Active loaners">
            <h3 className="ui-section-title">Active loaners: {custody.activeLoaners.length}</h3>
            <div className="ui-form-row">
              <Field label="Item">
                <Select
                  label="Select item for quick checkout"
                  value={activeLoanItem}
                  onChange={setLoanItemId}
                  options={custody.itemOptions.slice(0, 40).map((o) => ({
                    value: o.itemId,
                    label: `${o.itemId} - ${o.nomenclature}`,
                  }))}
                />
              </Field>
              <Field label="Borrower">
                <Input value={borrower} onChange={(e) => setBorrower(e.target.value)} placeholder="Borrower name" />
              </Field>
              <Button
                variant="primary"
                onClick={async () => {
                  if (!activeLoanItem || !borrower.trim()) return;
                  await custody.checkoutItem(activeLoanItem, borrower.trim(), null, 4, "Logged via Readiness horizon");
                  setBorrower("");
                }}
              >
                Log loaner
              </Button>
              <Button
                onClick={() => void custody.createSnapshot("Outgoing RO", "Incoming RO", "Readiness horizon shift snapshot")}
              >
                Save shift snapshot
              </Button>
              <Button variant="ghost" onClick={() => onNavigate("sessions")}>
                Open Sessions
              </Button>
            </div>
            <DataTable
              columns={loanerColumns}
              rows={custody.activeLoaners}
              rowKey={(r) => r.eventId}
              emptyMessage="No active loaners logged on this pack."
              ariaLabel="Active loaners"
            />
          </section>
          <section aria-label="Horizon timeline">
            <h3 className="ui-section-title">Horizon timeline: {custody.horizonTimeline.length}</h3>
            <DataTable
              columns={horizonColumns}
              rows={custody.horizonTimeline}
              rowKey={(e) => `${e.kind}:${e.itemId}:${e.atIso}`}
              onSelect={(e) => onNavigate("register", e.itemId)}
              emptyMessage="No dated obligations stand on this pack."
              ariaLabel="Readiness horizon timeline"
            />
          </section>
          <section aria-label="Turnover snapshots">
            <h3 className="ui-section-title">Turnover snapshots: {custody.snapshots.length}</h3>
            <DataTable
              columns={snapshotColumns}
              rows={custody.snapshots}
              rowKey={(s) => s.snapshotId}
              emptyMessage="No turnover snapshots recorded yet."
              ariaLabel="Turnover snapshots"
            />
          </section>
        </>
      )}

      {tab === "packet" && <AuditPacket />}
    </div>
  );
}
