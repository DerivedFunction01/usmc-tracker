import { useEffect, useMemo, useState } from "react";
import {
  Badge,
  Button,
  DataTable,
  Drawer,
  EmptyStrip,
  Field,
  FilterBar,
  Input,
  KeyValueTable,
  Kbd,
  SegmentedControl,
  SplitPane,
  type DataTableColumn,
} from "../../ui";
import {
  requisitionNextStates,
  useDecisionActs,
  useRequisitions,
  useTriageInbox,
  type DecisionActKind,
  type RequisitionPipelineState,
  type TriageQueueItem,
  type TriageStatus,
  type ViewKey,
} from "../../core/ports";
import {
  DECISION_KIND_LABELS,
  REQUISITION_STATE_LABELS,
  TRIAGE_STATUS_LABELS,
} from "../../core/ports/facades/labels";
import { MroPickPath } from "./MroPickPath";

interface Props {
  onNavigate: (view: ViewKey, param?: string | null) => void;
  /** Standing form: the destination's head carries the frame;
   * the inbox's own title line does not render. */
  bare?: boolean;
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
 * form in the Inspector, Undo in place of any confirm arm. Keyboard:
 * j/k move, b/u/d/x/s decide, z undo. */
export function Triage({ onNavigate, bare }: Props) {
  const inbox = useTriageInbox();
  const decisions = useDecisionActs();
  const requisitions = useRequisitions();
  const [filterMode, setFilterMode] = useState<"all" | "pending" | "triaged">("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState("");
  const [groundsDraft, setGroundsDraft] = useState("");
  const [docNumberDraft, setDocNumberDraft] = useState("");
  const [qtyDraft, setQtyDraft] = useState("1");
  const [decisionError, setDecisionError] = useState<string | null>(null);
  const [lastAction, setLastAction] = useState<{ label: string; itemId: string } | null>(null);
  const belowDesktop = useBelowDesktop();

  const visible = useMemo(() => {
    if (filterMode === "pending") return inbox.items.filter((i) => !i.decision);
    if (filterMode === "triaged") return inbox.items.filter((i) => Boolean(i.decision));
    return inbox.items;
  }, [inbox.items, filterMode]);

  const current: TriageQueueItem | null =
    visible.find((i) => i.itemId === selectedId) ?? visible[0] ?? null;

  // The Drawer opens on a selection alone. The first-row fallback
  // above serves the desktop split pane, which is a standing pane;
  // fed into the Drawer's open state it can never be null while the
  // queue is non-empty, so every dismissal (close, scrim, Escape)
  // lands on a state that does not move and the panel hard-locks.
  const selected: TriageQueueItem | null =
    visible.find((i) => i.itemId === selectedId) ?? null;

  useEffect(() => {
    setNoteDraft(current?.decision?.note ?? "");
  }, [current?.itemId]);

  const act = async (status: TriageStatus, locId: string | null) => {
    if (!current) return;
    await inbox.recordDecision(current, status, locId, noteDraft);
    setLastAction({ label: TRIAGE_STATUS_LABELS[status], itemId: current.itemId });
    const idx = visible.findIndex((i) => i.itemId === current.itemId);
    const next = visible[idx + 1] ?? visible[idx - 1] ?? null;
    if (next) setSelectedId(next.itemId);
  };

  const decide = async (kind: DecisionActKind) => {
    if (!current) return;
    setDecisionError(null);
    try {
      const qty = Number.parseInt(qtyDraft, 10);
      await decisions.perform(current.itemId, kind, groundsDraft, {
        transferToLocationId:
          kind === "transfer" ? (current.suggestedLocationIds[0] ?? null) : null,
        raiseRequisition:
          kind === "order" && docNumberDraft.trim()
            ? {
                documentNumber: docNumberDraft.trim(),
                quantity: Number.isFinite(qty) && qty > 0 ? qty : 1,
              }
            : undefined,
      });
      if (kind === "order" && docNumberDraft.trim()) {
        await requisitions.reload();
        setDocNumberDraft("");
      }
      setLastAction({ label: DECISION_KIND_LABELS[kind], itemId: current.itemId });
    } catch (err) {
      setDecisionError(err instanceof Error ? err.message : "The decision was refused.");
    }
  };

  const moveRequisition = async (
    requisitionId: string,
    next: RequisitionPipelineState,
  ) => {
    const rec = requisitions.requisitions.find((r) => r.requisitionId === requisitionId);
    if (!rec) return;
    setDecisionError(null);
    try {
      await requisitions.transition(rec, next);
    } catch (err) {
      setDecisionError(err instanceof Error ? err.message : "The requisition move was refused.");
    }
  };

  const undo = () => {
    void inbox.undoLast().then((id) => {
      if (id) setLastAction({ label: "Undone", itemId: id.split(":")[1] ?? id });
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

  if (!inbox.ready) return <EmptyStrip message="Import a records pack to open Triage." />;

  const pct =
    inbox.summary.totalUnlocatedFromPack > 0
      ? Math.round((inbox.summary.triagedCount / inbox.summary.totalUnlocatedFromPack) * 100)
      : 0;

  const columns: DataTableColumn<TriageQueueItem>[] = [
    { key: "name", header: "Item", priority: true, cell: (i) => i.nomenclature },
    {
      key: "status",
      header: "Status",
      priority: true,
      cell: (i) => (i.decision ? TRIAGE_STATUS_LABELS[i.decision.status] : "Pending"),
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
          ...(current.partNumber ? [{ label: "Part Number", value: current.partNumber }] : []),
          ...(current.nsn ? [{ label: "NSN", value: current.nsn }] : []),
          ...(current.systemLabel ? [{ label: "System / Kit", value: current.systemLabel }] : []),
          {
            label: "Decision",
            value: current.decision ? TRIAGE_STATUS_LABELS[current.decision.status] : "Pending",
          },
        ]}
      />
      <div>
        <h4 className="ui-section-title">Suggested sibling bays</h4>
        <div className="ui-form-row">
          {current.suggestedLocationIds.length > 0 ? (
            current.suggestedLocationIds.map((locId) => (
              <span key={locId} className="ui-form-row">
                <code>{locId}</code>
                <Button size="touch" onClick={() => void act("assigned", locId)}>
                  Assign {inbox.locationNames[locId] ?? "bay"}
                </Button>
              </span>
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
          aria-label="Triage note"
        />
      </Field>
      <div className="ui-form-row" aria-label="Decision keys">
        <span>
          <Kbd>b</Kbd> assign
        </span>
        <span>
          <Kbd>u</Kbd> unverified
        </span>
        <span>
          <Kbd>d</Kbd> damaged
        </span>
        <span>
          <Kbd>x</Kbd> duplicate
        </span>
        <span>
          <Kbd>s</Kbd> defer
        </span>
        <span>
          <Kbd>z</Kbd> undo
        </span>
      </div>
      <div className="ui-form-row">
        <Button
          size="touch"
          variant="primary"
          onClick={() => void act("assigned", current.suggestedLocationIds[0] ?? null)}
        >
          Assign Bay
        </Button>
        <Button size="touch" onClick={() => void act("unverified", null)}>
          Unverified
        </Button>
        <Button size="touch" variant="danger" onClick={() => void act("damaged", null)}>
          Damaged
        </Button>
        <Button size="touch" onClick={() => void act("duplicate", null)}>
          Duplicate
        </Button>
        <Button size="touch" onClick={() => void act("deferred", null)}>
          Defer
        </Button>
      </div>
      <div>
        <h4 className="ui-section-title">Decision act</h4>
        <Field label="Grounds">
          <Input
            value={groundsDraft}
            onChange={(e) => setGroundsDraft(e.target.value)}
            placeholder="Grounds for the disposition"
            aria-label="Decision grounds"
          />
        </Field>
        <Field label="Requisition document number">
          <Input
            value={docNumberDraft}
            onChange={(e) => setDocNumberDraft(e.target.value)}
            placeholder="Document number for an order"
            aria-label="Requisition document number"
          />
        </Field>
        <Field label="Quantity">
          <Input
            value={qtyDraft}
            onChange={(e) => setQtyDraft(e.target.value)}
            aria-label="Requisition quantity"
          />
        </Field>
        <div className="ui-form-row">
          <Button size="touch" variant="primary" onClick={() => void decide("order")}>
            Order
          </Button>
          <Button
            size="touch"
            onClick={() => void decide("transfer")}
            disabled={current.suggestedLocationIds.length === 0}
          >
            Transfer
          </Button>
          <Button size="touch" onClick={() => void decide("accept")}>
            Accept
          </Button>
        </div>
        {decisions.acts
          .filter((a) => a.matterItemId === current.itemId)
          .slice()
          .reverse()
          .map((a) => (
            <div key={a.decisionId} className="ui-form-row">
              <Badge tone="neutral">{DECISION_KIND_LABELS[a.kind] ?? a.kind}</Badge>
              <span>{a.grounds}</span>
              <span className="ui-muted">{a.author}</span>
            </div>
          ))}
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
        {!bare && <h2 className="ui-view-title">Unlocated Triage Inbox</h2>}
        {inbox.summary.totalUnlocatedFromPack > 0 && (
          <>
            <Badge tone="neutral">{inbox.summary.triagedCount.toLocaleString()} triaged</Badge>
            <Badge tone="neutral">{inbox.summary.totalUnlocatedFromPack.toLocaleString()} unlocated</Badge>
            <Badge tone="neutral">{pct}% triaged</Badge>
            <Badge tone="neutral">{inbox.summary.remainingCount.toLocaleString()} remaining</Badge>
          </>
        )}
      </div>
      {inbox.summary.totalUnlocatedFromPack === 0 && (
        <EmptyStrip message="No unlocated items stand in this pack." />
      )}
      <div className="ui-form-row">
        {inbox.summary.totalUnlocatedFromPack > 0 &&
          (Object.keys(TRIAGE_STATUS_LABELS) as TriageStatus[]).map((st) => (
            <span key={st} className="ui-form-row">
              <Badge tone="neutral">{TRIAGE_STATUS_LABELS[st]}</Badge>
              <span>{inbox.summary.countsByStatus[st]}</span>
            </span>
          ))}
        {lastAction && (
          <span className="ui-form-row">
            <Badge tone="ok">{lastAction.label}</Badge>
            <code>{lastAction.itemId}</code>
          </span>
        )}
      </div>
      <FilterBar
        actions={
          <>
            <Button size="compact" onClick={undo} aria-label="Undo last triage decision">
              Undo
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
          <Drawer open={Boolean(selected)} onClose={() => setSelectedId(null)} title="Triage Decision">
            {inspector}
          </Drawer>
        </>
      ) : current ? (
        <SplitPane primary={table} secondary={inspector} />
      ) : (
        table
      )}
      {decisionError && <EmptyStrip message={decisionError} />}
      <div>
        <h3 className="ui-section-title">Requisitions</h3>
        {requisitions.requisitions.length === 0 ? (
          <EmptyStrip message="No requisitions stand in this pack." />
        ) : (
          requisitions.requisitions.map((r) => (
            <div key={r.requisitionId} className="ui-form-row">
              <code>{r.documentNumber}</code>
              <span>{r.itemId}</span>
              <span>Qty {r.quantity}</span>
              <Badge tone="neutral">{REQUISITION_STATE_LABELS[r.state] ?? r.state}</Badge>
              <span className="ui-muted">{r.raisedBy}</span>
              {requisitionNextStates(r.state).map((next) => (
                <Button
                  key={next}
                  size="compact"
                  onClick={() => void moveRequisition(r.requisitionId, next)}
                >
                  {REQUISITION_STATE_LABELS[next] ?? next}
                </Button>
              ))}
            </div>
          ))
        )}
      </div>
      <MroPickPath population={inbox.population} onNavigate={onNavigate} />
    </div>
  );
}
