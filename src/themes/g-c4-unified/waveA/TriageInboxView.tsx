/** A1: Guided Unlocated Triage Inbox (#/triage).
 * Keyboard-enabled (j/k/b/u/d/x/s/z) queue over unlocated pack items.
 * Unified StorageAdapter scoped strictly by pack_id; zero SQLite mutation. */
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, CheckCircle2, Undo2 } from "lucide-react";
import { Button, Input } from "../../../ui";
import {
  useTriageInbox,
  type TriageQueueItem,
  type TriageStatus,
  type ViewKey,
} from "../../../core/ports";

interface Props {
  onNavigate: (view: ViewKey, param?: string | null) => void;
}

const STATUS_LABEL: Record<TriageStatus, string> = {
  assigned: "Bay Assigned",
  unverified: "Unverified",
  duplicate: "Duplicate",
  deferred: "Deferred",
  damaged: "Damaged",
};

export function TriageInboxView({ onNavigate }: Props) {
  const inbox = useTriageInbox();
  const [cursor, setCursor] = useState(0);
  const [filterMode, setFilterMode] = useState<"all" | "pending" | "triaged">("all");
  const [noteDraft, setNoteDraft] = useState("");
  const [lastAction, setLastAction] = useState<string>("");

  const visible = useMemo(() => {
    if (filterMode === "pending") return inbox.items.filter((i) => !i.decision);
    if (filterMode === "triaged") return inbox.items.filter((i) => Boolean(i.decision));
    return inbox.items;
  }, [inbox.items, filterMode]);

  const clampedCursor = visible.length === 0 ? 0 : Math.min(cursor, visible.length - 1);
  const current: TriageQueueItem | null = visible[clampedCursor] ?? null;

  useEffect(() => {
    setCursor(0);
    setNoteDraft("");
    setLastAction("");
  }, [inbox.packId]);

  useEffect(() => {
    setNoteDraft(current?.decision?.note ?? "");
  }, [current?.itemId, current?.decision?.note]);

  const act = async (status: TriageStatus, locId: string | null) => {
    if (!current) return;
    await inbox.recordDecision(current, status, locId, noteDraft);
    const label = STATUS_LABEL[status];
    setLastAction(`${current.itemId} → ${label}${locId ? ` (${locId})` : ""}`);
    if (clampedCursor < visible.length - 1) {
      setCursor(clampedCursor + 1);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT")) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === "j") {
        e.preventDefault();
        setCursor((c) => Math.min(Math.max(0, visible.length - 1), c + 1));
      } else if (k === "k") {
        e.preventDefault();
        setCursor((c) => Math.max(0, c - 1));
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
        void inbox.undoLast().then((id) => {
          if (id) setLastAction(`Undid ${id.split(":")[1] ?? id}`);
        });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!inbox.ready) {
    return (
      <section className="gc2-card">
        <p>Import a records pack to open the Unlocated Triage Inbox.</p>
      </section>
    );
  }

  const pct =
    inbox.summary.totalUnlocatedFromPack > 0
      ? Math.round((inbox.summary.triagedCount / inbox.summary.totalUnlocatedFromPack) * 100)
      : 0;

  return (
    <div className="wa-stack">
      <div className="wa-header-bar">
        <Button size="touch" className="gc2-btn wa-touch" onClick={() => onNavigate("place")}>
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Place</span>
        </Button>
        <div>
          <h1 className="wa-title">Unlocated Triage Inbox</h1>
          <div className="wa-sub">
            {inbox.summary.triagedCount.toLocaleString()} of{" "}
            {inbox.summary.totalUnlocatedFromPack.toLocaleString()} triaged,{" "}
            {inbox.summary.remainingCount.toLocaleString()} remaining, staged in{" "}
            <span className="gc2-mono">StorageAdapter</span> (zero SQLite mutation)
          </div>
        </div>
        <Button
          size="touch"
          className="gc2-btn wa-touch"
          onClick={() => void inbox.undoLast().then((id) => id && setLastAction(`Undid ${id.split(":")[1] ?? id}`))}
          aria-label="Undo last triage decision"
        >
          <Undo2 size={16} aria-hidden="true" />
          <span>Undo (z)</span>
        </Button>
      </div>

      <section className="gc2-card wa-burndown">
        <div className="wa-burndown-top">
          <span className="gc2-mono" data-testid="triage-burndown">
            {inbox.summary.triagedCount} of {inbox.summary.totalUnlocatedFromPack.toLocaleString()} triaged ({pct}%)
          </span>
          <div className="wa-chip-row" role="group" aria-label="Queue filter">
            {(["all", "pending", "triaged"] as const).map((m) => (
              <Button
                key={m}
                size="compact"
                variant={filterMode === m ? "primary" : "default"}
                className={`gc2-btn ${filterMode === m ? "wa-btn-active" : ""}`}
                onClick={() => {
                  setFilterMode(m);
                  setCursor(0);
                }}
              >
                {m === "all" ? "All" : m === "pending" ? "Pending" : "Triaged"}
              </Button>
            ))}
          </div>
        </div>
        <div className="wa-progress-track" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
          <div className="wa-progress-fill" style={{ width: `${pct}%` }} />
        </div>
        <div className="wa-status-strip">
          {(Object.keys(STATUS_LABEL) as TriageStatus[]).map((st) => (
            <span key={st} className="gc2-chip gc2-mono">
              {STATUS_LABEL[st]}: {inbox.summary.countsByStatus[st]}
            </span>
          ))}
          {lastAction ? (
            <span className="wa-toast gc2-mono">
              <CheckCircle2 size={13} aria-hidden="true" /> {lastAction}
            </span>
          ) : null}
        </div>
      </section>

      <div className="wa-triage-grid">
        <section className="gc2-card wa-queue-panel" aria-label="Unlocated item queue">
          <div className="wa-list-meta gc2-mono">
            Queue ({visible.length} rows). Keys: j/k move, b assign, u unverified, d damaged, x dup, s skip, z undo.
          </div>
          <div role="list" className="wa-queue-list">
            {visible.slice(Math.max(0, clampedCursor - 3), Math.max(0, clampedCursor - 3) + 18).map((item) => {
              const isActive = current?.itemId === item.itemId;
              const realIdx = visible.indexOf(item);
              return (
                <div role="listitem" key={item.itemId}>
                  <Button
                    variant="ghost"
                    className={`wa-queue-row ${isActive ? "active" : ""}`}
                    onClick={() => setCursor(realIdx)}
                  >
                    <div className="wa-row-main">
                      <code className="gc2-mono">{item.itemId}</code>
                      <span className="wa-row-name">{item.nomenclature}</span>
                    </div>
                    <span className="gc2-chip">
                      {item.decision ? STATUS_LABEL[item.decision.status] : "Pending"}
                    </span>
                  </Button>
                </div>
              );
            })}
          </div>
        </section>

        <aside className="gc2-card wa-context-rail" aria-label="Selected unlocated item details">
          {current ? (
            <div key={current.itemId} className="wa-triage-enter">
              <div className="wa-rail-head">
                <code className="gc2-mono wa-item-id">{current.itemId}</code>
                <span className="gc2-chip">
                  {current.decision ? STATUS_LABEL[current.decision.status] : "Pending"}
                </span>
              </div>
              <h2 className="wa-item-title">{current.nomenclature}</h2>
              <dl className="wa-kv">
                <div><dt>Part Number</dt><dd className="gc2-mono">{current.partNumber ?? "-"}</dd></div>
                <div><dt>NSN</dt><dd className="gc2-mono">{current.nsn ?? "-"}</dd></div>
                <div><dt>System / Kit</dt><dd>{current.systemLabel ?? "-"}</dd></div>
              </dl>

              <div className="wa-suggest-box">
                <div className="wa-sub-label">Suggested Sibling Bays</div>
                <div className="wa-chip-row">
                  {current.suggestedLocationIds.length > 0 ? (
                    current.suggestedLocationIds.map((locId) => (
                      <Button
                        key={locId}
                        size="touch"
                        className="gc2-btn wa-touch"
                        onClick={() => void act("assigned", locId)}
                      >
                        Assign {locId}: {inbox.locationNames[locId] ?? locId}
                      </Button>
                    ))
                  ) : (
                    <span className="wa-sub">No sibling bays recorded.</span>
                  )}
                </div>
              </div>

              <label className="wa-note-field">
                <span className="wa-sub-label">Triage Note</span>
                <Input
                  type="text"
                  className="gc2-input"
                  placeholder="Optional inspection or location observation..."
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                />
              </label>

              <div className="wa-action-grid">
                <Button
                  size="touch"
                  variant="primary"
                  className="gc2-btn wa-touch wa-btn-active"
                  onClick={() => void act("assigned", current.suggestedLocationIds[0] ?? null)}
                >
                  Assign Bay (b)
                </Button>
                <Button size="touch" className="gc2-btn wa-touch" onClick={() => void act("unverified", null)}>
                  Unverified (u)
                </Button>
                <Button size="touch" variant="danger" className="gc2-btn wa-touch wa-btn-warn" onClick={() => void act("damaged", null)}>
                  Damaged (d)
                </Button>
                <Button size="touch" className="gc2-btn wa-touch" onClick={() => void act("duplicate", null)}>
                  Duplicate (x)
                </Button>
                <Button size="touch" className="gc2-btn wa-touch" onClick={() => void act("deferred", null)}>
                  Skip / Defer (s)
                </Button>
              </div>
            </div>
          ) : (
            <p className="wa-sub">No items in this filter view.</p>
          )}
        </aside>
      </div>
    </div>
  );
}
