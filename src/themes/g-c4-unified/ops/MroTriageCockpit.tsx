/* Branch C - Pinned Split-Pane MRO Triage & Pick-Path Speedrunner (G-C4 v2.1). */
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Eye, EyeOff, FileDiff, Route, ScanBarcode } from "lucide-react";
import { Button, Input } from "../../../ui";

export type TriageItemStatus = "in_crib" | "issued" | "missing" | "cal_hold";
export type CalibrationState = "ok" | "due" | "overdue";
export type PickZoneId = "cptl" | "tool" | "yard06" | "m31_1";

export interface MroQueueItem {
  id: string;
  etchedId: string;
  name: string;
  zone: PickZoneId;
  zoneLabel: string;
  pickOrder: number;
  status: TriageItemStatus;
  calibration: CalibrationState;
  calNote: string;
  p485Before: string;
  p485After: string;
  p485Disposition: string;
  lastHolder: string;
}

const EMPTY_QUEUE: MroQueueItem[] = [];

const STATUS_LABEL: Record<TriageItemStatus, string> = {
  in_crib: "In Crib",
  issued: "Issued",
  missing: "Missing",
  cal_hold: "Cal Hold",
};

export interface MroTriageCockpitProps {
  packId?: string | null;
  initialItems?: MroQueueItem[];
  onFocusPickZone: (zone: PickZoneId) => void;
  showPickPathOverlay: boolean;
  onTogglePickPathOverlay: () => void;
  onInspectM31?: () => void;
}

export function MroTriageCockpit({
  packId,
  initialItems,
  onFocusPickZone,
  showPickPathOverlay,
  onTogglePickPathOverlay,
  onInspectM31,
}: MroTriageCockpitProps) {
  const [items, setItems] = useState<MroQueueItem[]>(() => initialItems ?? EMPTY_QUEUE);

  useEffect(() => {
    setItems(initialItems ?? EMPTY_QUEUE);
    setCursor(0);
  }, [packId, initialItems]);
  const [cursor, setCursor] = useState(0);
  const [peekOpen, setPeekOpen] = useState(true);
  const [p485Open, setP485Open] = useState(false);
  const [blindMode, setBlindMode] = useState(false);
  const [scanCode, setScanCode] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "action">("all");
  const [lastMsg, setLastMsg] = useState("Ready [j/k] [Space]");
  const containerRef = useRef<HTMLDivElement | null>(null);

  const visibleItems = useMemo(() => {
    if (statusFilter === "action") {
      return items.filter((it) => it.status !== "in_crib" || it.calibration !== "ok");
    }
    return items;
  }, [items, statusFilter]);

  const safeCursor = visibleItems.length === 0 ? 0 : Math.min(cursor, visibleItems.length - 1);
  const activeItem = visibleItems[safeCursor] ?? null;

  const calCounts = useMemo(() => {
    let overdue = 0;
    let due = 0;
    let missing = 0;
    for (const it of items) {
      if (it.calibration === "overdue") overdue++;
      else if (it.calibration === "due") due++;
      if (it.status === "missing") missing++;
    }
    return { overdue, due, missing };
  }, [items]);

  const updateStatus = (id: string, nextStatus: TriageItemStatus) => {
    setItems((prev) =>
      prev.map((it) =>
        it.id === id
          ? {
              ...it,
              status: nextStatus,
              p485After: `LOC: ${it.zoneLabel.toUpperCase()}, STAT: ${STATUS_LABEL[nextStatus].toUpperCase()}`,
            }
          : it,
      ),
    );
    setLastMsg(`${id} → ${STATUS_LABEL[nextStatus]}`);
  };

  const handleScanSubmit = () => {
    const q = scanCode.trim().toLowerCase();
    if (!q) return;
    const idx = visibleItems.findIndex(
      (it) => it.id.toLowerCase() === q || it.etchedId.toLowerCase() === q || it.name.toLowerCase().includes(q),
    );
    if (idx >= 0) {
      const target = visibleItems[idx];
      setCursor(idx);
      const next: TriageItemStatus = target.status === "issued" ? "in_crib" : "issued";
      updateStatus(target.id, next);
      onFocusPickZone(target.zone);
      setScanCode("");
    } else {
      setLastMsg(`No match for "${scanCode.trim()}"`);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === "j") {
        e.preventDefault();
        setCursor((c) => {
          const next = Math.min(Math.max(0, visibleItems.length - 1), c + 1);
          const item = visibleItems[next];
          if (item) onFocusPickZone(item.zone);
          return next;
        });
      } else if (k === "k") {
        e.preventDefault();
        setCursor((c) => {
          const next = Math.max(0, c - 1);
          const item = visibleItems[next];
          if (item) onFocusPickZone(item.zone);
          return next;
        });
      } else if (k === " " && containerRef.current?.contains(document.activeElement)) {
        e.preventDefault();
        setPeekOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visibleItems, onFocusPickZone]);

  return (
    <section
      ref={containerRef}
      className="mro-wrap"
      data-testid="mro-triage-cockpit"
      aria-label="MRO Triage and Pick-Path Speedrunner"
    >
      <div className="mro-head">
        <div className="mro-title-row">
          <h3>MRO Triage &amp; Pick-Path Cockpit</h3>
          <span className="cad-status-inline">
            <span className={`cad-dot ${calCounts.overdue > 0 ? "bad" : "ok"}`} aria-hidden="true" />
            {calCounts.overdue} cal overdue
          </span>
          <span className="cad-status-inline">
            <span className={`cad-dot ${calCounts.due > 0 ? "warn" : "ok"}`} aria-hidden="true" />
            {calCounts.due} due soon
          </span>
          <span className="cad-status-inline">
            <span className={`cad-dot ${calCounts.missing > 0 ? "bad" : "ok"}`} aria-hidden="true" />
            {calCounts.missing} missing
          </span>
        </div>

        <div className="mro-controls">
          <div className="mro-scan-box">
            <ScanBarcode size={13} aria-hidden="true" />
            <Input
              type="text"
              className="mro-scan-input"
              data-testid="mro-scan-input"
              value={scanCode}
              onChange={(e) => setScanCode(e.target.value)}
              placeholder="Scan / ID"
              aria-label="Barcode or etched ID quick scan"
              onKeyDown={(e) => {
                if (e.key === "Enter") handleScanSubmit();
              }}
            />
          </div>
          <Button
            size="compact"
            variant={showPickPathOverlay ? "primary" : "default"}
            className={`amv-mini-btn${showPickPathOverlay ? " active" : ""}`}
            data-testid="mro-pick-path-toggle"
            aria-pressed={showPickPathOverlay}
            onClick={onTogglePickPathOverlay}
          >
            <Route size={12} aria-hidden="true" /> Pick-Path 1&rarr;2&rarr;3&rarr;4
          </Button>
          <Button
            size="compact"
            variant={statusFilter === "action" ? "primary" : "default"}
            className={`amv-mini-btn${statusFilter === "action" ? " active" : ""}`}
            onClick={() => setStatusFilter((v) => (v === "all" ? "action" : "all"))}
          >
            {statusFilter === "action" ? "Action Only" : "All Rows"}
          </Button>
          <Button
            size="compact"
            variant={p485Open ? "primary" : "default"}
            className={`amv-mini-btn${p485Open ? " active" : ""}`}
            data-testid="mro-p485-toggle"
            aria-expanded={p485Open}
            onClick={() => setP485Open((v) => !v)}
          >
            <FileDiff size={12} aria-hidden="true" /> P-485 Diff
          </Button>
        </div>
      </div>

      {/* Directed walking-order pick-path bar */}
      <div className="mro-pick-strip" data-testid="mro-pick-path-strip" role="group" aria-label="Directed pick-path sequence">
        <span className="mro-pick-label">KIT LOADOUT:</span>
        {([
          { step: 1, zone: "tool" as PickZoneId, text: "Tool Room" },
          { step: 2, zone: "cptl" as PickZoneId, text: "CPTL Trio" },
          { step: 3, zone: "m31_1" as PickZoneId, text: "Bay 1" },
          { step: 4, zone: "yard06" as PickZoneId, text: "YARD-06" },
        ]).map((stop, idx) => (
          <span key={stop.step} className="mro-pick-stop-wrap">
            {idx > 0 && <ArrowRight size={11} className="mro-pick-arrow" aria-hidden="true" />}
            <Button
              size="compact"
              className="mro-pick-step-btn"
              data-testid={`pick-step-${stop.step}`}
              onClick={() => {
                onFocusPickZone(stop.zone);
                if (!showPickPathOverlay) onTogglePickPathOverlay();
                setLastMsg(`Framed pick stop ${stop.step}: ${stop.text}`);
              }}
            >
              <span className="mro-step-num">{stop.step}</span>
              <span>{stop.text}</span>
            </Button>
          </span>
        ))}
        <span className="mro-status-msg" data-testid="mro-status-msg">{lastMsg}</span>
      </div>

      {/* Pinned split-pane master-detail view */}
      <div className={`mro-split${peekOpen ? "" : " collapsed"}`}>
        <div className="mro-master" role="listbox" aria-label="MRO triage queue" data-testid="mro-master-list">
          {visibleItems.map((item, idx) => {
            const selected = idx === safeCursor;
            const calClass = item.calibration === "overdue" ? "bad" : item.calibration === "due" ? "warn" : "ok";
            return (
              <div
                key={item.id}
                role="option"
                tabIndex={selected ? 0 : -1}
                aria-selected={selected}
                data-testid={`mro-row-${idx}`}
                className={`mro-row${selected ? " selected" : ""}`}
                onClick={() => {
                  setCursor(idx);
                  onFocusPickZone(item.zone);
                }}
              >
                <span className="mro-step-num small">{item.pickOrder}</span>
                <span
                  className={`mro-cal-dot ${calClass}`}
                  title={`Calibration: ${item.calibration}`}
                  aria-label={`Calibration ${item.calibration}`}
                />
                <div className="mro-row-main">
                  <div className="mro-row-title">
                    <code>{item.id}</code> <span>{item.name}</span>
                  </div>
                  <div className="mro-row-sub">
                    {item.etchedId}, {item.zoneLabel} ({STATUS_LABEL[item.status]})
                  </div>
                </div>
                <div className="mro-row-actions">
                  <Button
                    size="compact"
                    className="cad-eye-btn"
                    data-testid={`mro-issue-${idx}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      updateStatus(item.id, item.status === "issued" ? "in_crib" : "issued");
                    }}
                  >
                    {item.status === "issued" ? "turn-in" : "issue"}
                  </Button>
                  <Button
                    size="compact"
                    className="cad-eye-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      updateStatus(item.id, "missing");
                    }}
                  >
                    flag
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {peekOpen && activeItem && (
          <aside className="mro-detail" data-testid="mro-instant-peek" aria-label="Selected item instant peek">
            <div className="mro-detail-head">
              <div>
                <div className="mro-detail-kicker">
                  STOP {activeItem.pickOrder}: {activeItem.zoneLabel.toUpperCase()}
                </div>
                <h4 className="mro-detail-title">{activeItem.name}</h4>
              </div>
              <Button
                size="compact"
                className="amv-mini-btn"
                onClick={() => setPeekOpen(false)}
                title="Collapse peek pane (Space)"
              >
                Hide
              </Button>
            </div>
            <dl className="mro-kv">
              <div><dt>Item / Etched</dt><dd><code>{activeItem.id}</code> / <code>{activeItem.etchedId}</code></dd></div>
              <div>
                <dt>Calibration</dt>
                <dd>
                  <span className="cad-status-inline">
                    <span className={`mro-cal-dot ${activeItem.calibration === "overdue" ? "bad" : activeItem.calibration === "due" ? "warn" : "ok"}`} />
                    {activeItem.calNote}
                  </span>
                </dd>
              </div>
              <div><dt>Status</dt><dd>{STATUS_LABEL[activeItem.status]} ({activeItem.lastHolder})</dd></div>
            </dl>
            <div className="mro-detail-btns">
              <Button size="compact" variant="primary" className="amv-mini-btn active" onClick={() => updateStatus(activeItem.id, "in_crib")}>
                Turn-In
              </Button>
              <Button size="compact" className="amv-mini-btn" onClick={() => updateStatus(activeItem.id, "issued")}>
                Issue Out
              </Button>
              <Button size="compact" className="amv-mini-btn" onClick={() => updateStatus(activeItem.id, "missing")}>
                Flag Missing
              </Button>
              <Button size="compact" className="amv-mini-btn" onClick={() => onFocusPickZone(activeItem.zone)}>
                Frame Zone
              </Button>
              {onInspectM31 && activeItem.zone === "m31_1" && (
                <Button size="compact" className="amv-mini-btn" onClick={onInspectM31}>
                  Inspect 3D
                </Button>
              )}
            </div>
          </aside>
        )}
      </div>

      {!peekOpen && (
        <Button size="compact" className="amv-mini-btn mro-reopen-peek" onClick={() => setPeekOpen(true)}>
          Show Instant Peek (Space)
        </Button>
      )}

      {/* Inline NAVSUP P-485 BEFORE / AFTER / DISPOSITION diff drawer (zero modal chains) */}
      {p485Open && activeItem && (
        <div className="mro-p485-drawer" data-testid="mro-p485-drawer" role="region" aria-label="NAVSUP P-485 inline diff drawer">
          <div className="mro-p485-head">
            <span>NAVSUP P-485: <strong>{activeItem.id}</strong> ({activeItem.etchedId})</span>
            <Button
              size="compact"
              variant={blindMode ? "primary" : "default"}
              className={`amv-mini-btn${blindMode ? " active" : ""}`}
              data-testid="mro-p485-blind-btn"
              onClick={() => setBlindMode((v) => !v)}
            >
              {blindMode ? <EyeOff size={11} aria-hidden="true" /> : <Eye size={11} aria-hidden="true" />}
              {blindMode ? "Blind Masked" : "Blind Mode"}
            </Button>
          </div>
          <div className="mro-p485-grid">
            <div className="mro-p485-col">
              <div className="mro-p485-label">BEFORE</div>
              <div className="mro-p485-val">{blindMode ? "MASKED (blind count active)" : activeItem.p485Before}</div>
            </div>
            <div className="mro-p485-col">
              <div className="mro-p485-label">AFTER</div>
              <div className="mro-p485-val">{activeItem.p485After}</div>
            </div>
            <div className="mro-p485-col">
              <div className="mro-p485-label">DISPOSITION</div>
              <div className="mro-p485-val">{activeItem.p485Disposition}</div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
