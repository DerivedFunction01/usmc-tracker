import { useEffect, useMemo, useState } from "react";
import {
  Badge,
  Button,
  DataTable,
  Drawer,
  Field,
  FilterBar,
  Input,
  KeyValueTable,
  SegmentedControl,
  SplitPane,
  type DataTableColumn,
} from "../../ui";
import {
  useTriageInbox,
  type TriageQueueItem,
  type TriageStatus,
  type ViewKey,
} from "../../core/ports";

const STATUS_LABEL: Record<TriageStatus, string> = {
  assigned: "Bay Assigned",
  unverified: "Unverified",
  duplicate: "Duplicate",
  deferred: "Deferred",
  damaged: "Damaged",
};

interface Props {
  onNavigate: (view: ViewKey, param?: string | null) => void;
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

/** Triage: the unlocated queue as the one DataTable, the decision
 * form in the Inspector, Undo standing in place of any confirm arm.
 * The keyboard model (j/k move, b/u/d/x/s decide, z undo) is the
 * surface's own. */
export function Triage({ onNavigate }: Props) {
  const inbox = useTriageInbox();
  const [filterMode, setFilterMode] = useState<"all" | "pending" | "triaged">("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState("");
  const [lastAction, setLastAction] = useState("");
  const belowDesktop = useBelowDesktop();

  const visible = useMemo(() => {
    if (filterMode === "pending") return inbox.items.filter((i) => !i.decision);
    if (filterMode === "triaged") return inbox.items.filter((i) => Boolean(i.decision));
    return inbox.items;
  }, [inbox.items, filterMode]);

  const current: TriageQueueItem | null =
    visible.find((i) => i.itemId === selectedId) ?? visible[0] ?? null;

  useEffect(() => {
    setNoteDraft(current?.decision?.note ?? "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current?.itemId]);

  const act = async (status: TriageStatus, locId: string | null) => {
    if (!current) return;
    await inbox.recordDecision(current, status, locId, noteDraft);
    setLastAction(`${current.itemId} to ${STATUS_LABEL[status]}${locId ? ` (${locId})` : ""}`);
    const idx = visible.findIndex((i) => i.itemId === current.itemId);
    const next = visible[idx + 1] ?? visible[idx - 1] ?? null;
    if (next) setSelectedId(next.itemId);
  };

  const undo = () => {
    void inbox.undoLast().then((id) => {
      if (id) setLastAction(`Undid ${id.split(":")[1] ?? id}`);
    });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT")) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      const idx = current ? visible.findIndex((i) => i.itemId === current.itemId) : -1;
      if (k === "j") {
        e.preventDefault();
        const next = visible[Math.min(visible.length - 1, idx + 1)];
        if (next) setSelectedId(next.itemId);
      } else if (k === "k") {
        e.preventDefault();
        const prev = visible[Math.max(0, idx - 1)];
        if (prev) setSelectedId(prev.itemId);
      } else if (k === "b" && current) {
        e.preventDefault();
        void act("assigned", current.suggestedLocationIds[0] ?? null);
      } else if (k === "u" && current) {
        e.preventDefault();
        void act("unverified", null);
      } else if (k === "d" && current) {
        e.preventDefault();
        void act("damaged", null);
      } else if (k === "x" && current) {
        e.preventDefault();
        void act("duplicate", null);
      } else if (k === "s" && current) {
        e.preventDefault();
        void act("deferred", null);
      } else if (k === "z") {
        e.preventDefault();
        undo();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!inbox.ready) return <p>Import a records pack to open the Unlocated Triage Inbox.</p>;

  const pct =
    inbox.summary.totalUnlocatedFromPack > 0
      ? Math.round((inbox.summary.triagedCount / inbox.summary.totalUnlocatedFromPack) * 100)
      : 0;

  const columns: DataTableColumn<TriageQueueItem>[] = [
    { key: "id", header: "Item", priority: true, cell: (i) => <span className="ui-mono">{i.itemId}</span> },
    { key: "name", header: "Nomenclature", priority: true, cell: (i) => i.nomenclature },
    {
      key: "status",
      header: "Status",
      priority: true,
      cell: (i) => (i.decision ? STATUS_LABEL[i.decision.status] : "Pending"),
    },
  ];

  const inspector = current && (
    <div className="ui-inspector" aria-label="Triage decision">
      <div className="ui-inspector-head">
        <h3 className="ui-inspector-title">{current.nomenclature}</h3>
        <Badge tone="neutral" mono>
          {current.itemId}
        </Badge>
      </div>
      <KeyValueTable
        rows={[
          { label: "Part Number", value: current.partNumber ?? "-" },
          { label: "NSN", value: current.nsn ?? "-" },
          { label: "System / Kit", value: current.systemLabel ?? "-" },
          {
            label: "Decision",
            value: current.decision ? STATUS_LABEL[current.decision.status] : "Pending",
          },
        ]}
      />
      <div>
        <h4 className="ui-section-title">Suggested sibling bays</h4>
        <div className="ui-form-row">
          {current.suggestedLocationIds.length > 0 ? (
            current.suggestedLocationIds.map((locId) => (
              <Button key={locId} size="touch" onClick={() => void act("assigned", locId)}>
                Assign {locId}: {inbox.locationNames[locId] ?? locId}
              </Button>
            ))
          ) : (
            <span className="ui-muted">No sibling bays recorded.</span>
          )}
        </div>
      </div>
      <Field label="Triage note">
        <Input
          value={noteDraft}
          onChange={(e) => setNoteDraft(e.target.value)}
          placeholder="Optional inspection or location observation"
        />
      </Field>
      <div className="ui-form-row">
        <Button
          size="touch"
          variant="primary"
          onClick={() => void act("assigned", current.suggestedLocationIds[0] ?? null)}
        >
          Assign Bay (b)
        </Button>
        <Button size="touch" onClick={() => void act("unverified", null)}>
          Unverified (u)
        </Button>
        <Button size="touch" variant="danger" onClick={() => void act("damaged", null)}>
          Damaged (d)
        </Button>
        <Button size="touch" onClick={() => void act("duplicate", null)}>
          Duplicate (x)
        </Button>
        <Button size="touch" onClick={() => void act("deferred", null)}>
          Skip / Defer (s)
        </Button>
      </div>
    </div>
  );

  const table = (
    <DataTable
      columns={columns}
      rows={visible}
      rowKey={(i) => i.itemId}
      selectedKey={current?.itemId ?? null}
      onSelect={(i) => setSelectedId(i.itemId)}
      emptyMessage="No items in this filter view."
      ariaLabel="Unlocated item queue"
    />
  );

  return (
    <div className="ui-view">
      <div className="ui-view-head">
        <h2 className="ui-view-title">Unlocated Triage Inbox</h2>
        <span className="ui-view-sub">
          {inbox.summary.triagedCount.toLocaleString()} of{" "}
          {inbox.summary.totalUnlocatedFromPack.toLocaleString()} triaged ({pct}%),{" "}
          {inbox.summary.remainingCount.toLocaleString()} remaining
        </span>
      </div>
      <div className="ui-form-row">
        {(Object.keys(STATUS_LABEL) as TriageStatus[]).map((st) => (
          <Badge key={st} tone="neutral">
            {STATUS_LABEL[st]}: {inbox.summary.countsByStatus[st]}
          </Badge>
        ))}
        {lastAction && <Badge tone="ok">{lastAction}</Badge>}
      </div>
      <FilterBar
        actions={
          <>
            <Button size="compact" onClick={undo} aria-label="Undo last triage decision">
              Undo (z)
            </Button>
            <Button size="compact" variant="ghost" onClick={() => onNavigate("place")}>
              Place
            </Button>
          </>
        }
      >
        <SegmentedControl
          ariaLabel="Queue filter"
          options={[
            { value: "all", label: "All" },
            { value: "pending", label: "Pending" },
            { value: "triaged", label: "Triaged" },
          ]}
          value={filterMode}
          onChange={(v) => {
            setFilterMode(v as "all" | "pending" | "triaged");
            setSelectedId(null);
          }}
        />
      </FilterBar>
      {belowDesktop ? (
        <>
          {table}
          <Drawer open={Boolean(current)} onClose={() => setSelectedId(null)} title="Triage Decision">
            {inspector}
          </Drawer>
        </>
      ) : current ? (
        <SplitPane primary={table} secondary={inspector} />
      ) : (
        table
      )}
    </div>
  );
}
