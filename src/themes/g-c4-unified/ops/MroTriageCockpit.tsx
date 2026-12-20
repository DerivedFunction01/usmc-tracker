/** Branch C — Pinned Split-Pane MRO Triage & Pick-Path Speedrunner (G-C4 v2.1).
 * Features:
 *   - j/k triage navigation + Space instant peek (zero modal chains)
 *   - Single-screen Issue / Turn-In flow with 6px calibration due/overdue dots
 *   - Directed pick-path numbering (1→2→3→4) for grouped pre-maintenance kit loadout
 *   - Inline NAVSUP P-485 BEFORE / AFTER / DISPOSITION diff drawer (blind-mode toggle) */
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Eye, EyeOff, FileDiff, Route, ScanBarcode } from "lucide-react";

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

const INITIAL_QUEUE: MroQueueItem[] = [
  {
    id: "ITM-01200",
    etchedId: "EAF-01200",
    name: "Digital Multimeter (Grey N-S Shelf)",
    zone: "tool",
    zoneLabel: "Tool Room",
    pickOrder: 1,
    status: "cal_hold",
    calibration: "overdue",
    calNote: "Cal overdue 14d · verify sticker",
    p485Before: "LOC: UNLOCATED · STAT: UNKNOWN",
    p485After: "LOC: TOOL-GREY-S2 · STAT: CAL HOLD",
    p485Disposition: "Tag out / route to calibration lab",
    lastHolder: "Tool Crib",
  },
  {
    id: "ITM-01058",
    etchedId: "EAF-01058",
    name: "Ratchet Wrench 3/4 in Drive",
    zone: "tool",
    zoneLabel: "Tool Room",
    pickOrder: 2,
    status: "issued",
    calibration: "ok",
    calNote: "Serviceable · etched verified",
    p485Before: "LOC: TOOL-CAB-A · STAT: IN CRIB",
    p485After: "LOC: BAY-M31-1 · STAT: ISSUED",
    p485Disposition: "Active hand-receipt checkout",
    lastHolder: "Maint. Team A",
  },
  {
    id: "ITM-00989",
    etchedId: "EAF-00989",
    name: "Socket 3/4 in Drive 1-7/8 in 12pt",
    zone: "cptl",
    zoneLabel: "CPTL Trio",
    pickOrder: 3,
    status: "missing",
    calibration: "due",
    calNote: "Due inspection in 5d · shadow ghost",
    p485Before: "LOC: CPTL-BOX-2 · STAT: PRESENT",
    p485After: "LOC: CPTL-BOX-2 · STAT: MISSING",
    p485Disposition: "FOD sweep + missing-tool report",
    lastHolder: "Unassigned",
  },
  {
    id: "ITM-01484",
    etchedId: "PN:FADH6B",
    name: "Red 6 in Adjustable Wrench (GM-1)",
    zone: "m31_1",
    zoneLabel: "M-31 #1",
    pickOrder: 4,
    status: "in_crib",
    calibration: "ok",
    calNote: "Pre-maint kit ready",
    p485Before: "LOC: GM-1-DRW3 · STAT: PRESENT",
    p485After: "LOC: GM-1-DRW3 · STAT: VERIFIED",
    p485Disposition: "No discrepancy — retain on shelf",
    lastHolder: "Tool Crib",
  },
  {
    id: "ITM-00612",
    etchedId: "YARD-F95",
    name: "F95 Banded Matting Panel Spec",
    zone: "yard06",
    zoneLabel: "YARD-06",
    pickOrder: 4,
    status: "in_crib",
    calibration: "due",
    calNote: "Dimension check pending drill visit",
    p485Before: "LOC: YARD-06 · STAT: UNVERIFIED",
    p485After: "LOC: YARD-06 · STAT: BANDED",
    p485Disposition: "Verify panel width on next drill",
    lastHolder: "Yard Ops",
  },
];

const STATUS_LABEL: Record<TriageItemStatus, string> = {
  in_crib: "In Crib",
  issued: "Issued",
  missing: "Missing",
  cal_hold: "Cal Hold",
};

export interface MroTriageCockpitProps {
  onFocusPickZone: (zone: PickZoneId) => void;
  showPickPathOverlay: boolean;
  onTogglePickPathOverlay: () => void;
  onInspectM31?: () => void;
}

export function MroTriageCockpit({
  onFocusPickZone,
  showPickPathOverlay,
  onTogglePickPathOverlay,
  onInspectM31,
}: MroTriageCockpitProps) {
  const [items, setItems] = useState<MroQueueItem[]>(INITIAL_QUEUE);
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
              p485After: `LOC: ${it.zoneLabel.toUpperCase()} · STAT: ${STATUS_LABEL[nextStatus].toUpperCase()}`,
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
            <input
              type="text"
              className="mro-scan-input"
              data-testid="mro-scan-input"
              value={scanCode}
              onChange={(e) => setScanCode(e.target.value)}
              placeholder="Scan / ID (ITM-01058)"
              aria-label="Barcode or etched ID quick scan"
              onKeyDown={(e) => {
                if (e.key === "Enter") handleScanSubmit();
              }}
            />
          </div>
          <button
            type="button"
            className={`amv-mini-btn${showPickPathOverlay ? " active" : ""}`}
            data-testid="mro-pick-path-toggle"
            aria-pressed={showPickPathOverlay}
            onClick={onTogglePickPathOverlay}
          >
            <Route size={12} aria-hidden="true" /> Pick-Path 1&rarr;2&rarr;3&rarr;4
          </button>
          <button
            type="button"
            className={`amv-mini-btn${statusFilter === "action" ? " active" : ""}`}
            onClick={() => setStatusFilter((v) => (v === "all" ? "action" : "all"))}
          >
            {statusFilter === "action" ? "Action Only" : "All Rows"}
          </button>
          <button
            type="button"
            className={`amv-mini-btn${p485Open ? " active" : ""}`}
            data-testid="mro-p485-toggle"
            aria-expanded={p485Open}
            onClick={() => setP485Open((v) => !v)}
          >
            <FileDiff size={12} aria-hidden="true" /> P-485 Diff
          </button>
        </div>
      </div>

      {/* Directed walking-order pick-path bar */}
      <div className="mro-pick-strip" data-testid="mro-pick-path-strip" role="group" aria-label="Directed pick-path sequence">
        <span className="mro-pick-label">KIT LOADOUT:</span>
        {([
          { step: 1, zone: "tool" as PickZoneId, text: "Tool Room" },
          { step: 2, zone: "cptl" as PickZoneId, text: "CPTL Trio" },
          { step: 3, zone: "m31_1" as PickZoneId, text: "M-31 #1" },
          { step: 4, zone: "yard06" as PickZoneId, text: "YARD-06" },
        ]).map((stop, idx) => (
          <span key={stop.step} className="mro-pick-stop-wrap">
            {idx > 0 && <ArrowRight size={11} className="mro-pick-arrow" aria-hidden="true" />}
            <button
              type="button"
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
            </button>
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
                    {item.etchedId} &middot; {item.zoneLabel} &middot; {STATUS_LABEL[item.status]}
                  </div>
                </div>
                <div className="mro-row-actions">
                  <button
                    type="button"
                    className="cad-eye-btn"
                    data-testid={`mro-issue-${idx}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      updateStatus(item.id, item.status === "issued" ? "in_crib" : "issued");
                    }}
                  >
                    {item.status === "issued" ? "turn-in" : "issue"}
                  </button>
                  <button
                    type="button"
                    className="cad-eye-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      updateStatus(item.id, "missing");
                    }}
                  >
                    flag
                  </button>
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
                  STOP {activeItem.pickOrder} &middot; {activeItem.zoneLabel.toUpperCase()}
                </div>
                <h4 className="mro-detail-title">{activeItem.name}</h4>
              </div>
              <button
                type="button"
                className="amv-mini-btn"
                onClick={() => setPeekOpen(false)}
                title="Collapse peek pane (Space)"
              >
                Hide
              </button>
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
              <div><dt>Status</dt><dd>{STATUS_LABEL[activeItem.status]} &middot; {activeItem.lastHolder}</dd></div>
            </dl>
            <div className="mro-detail-btns">
              <button type="button" className="amv-mini-btn active" onClick={() => updateStatus(activeItem.id, "in_crib")}>
                Turn-In
              </button>
              <button type="button" className="amv-mini-btn" onClick={() => updateStatus(activeItem.id, "issued")}>
                Issue Out
              </button>
              <button type="button" className="amv-mini-btn" onClick={() => updateStatus(activeItem.id, "missing")}>
                Flag Missing
              </button>
              <button type="button" className="amv-mini-btn" onClick={() => onFocusPickZone(activeItem.zone)}>
                Frame Zone
              </button>
              {onInspectM31 && activeItem.zone === "m31_1" && (
                <button type="button" className="amv-mini-btn" onClick={onInspectM31}>
                  Inspect 3D
                </button>
              )}
            </div>
          </aside>
        )}
      </div>

      {!peekOpen && (
        <button type="button" className="amv-mini-btn mro-reopen-peek" onClick={() => setPeekOpen(true)}>
          Show Instant Peek (Space)
        </button>
      )}

      {/* Inline NAVSUP P-485 BEFORE / AFTER / DISPOSITION diff drawer (zero modal chains) */}
      {p485Open && activeItem && (
        <div className="mro-p485-drawer" data-testid="mro-p485-drawer" role="region" aria-label="NAVSUP P-485 inline diff drawer">
          <div className="mro-p485-head">
            <span>NAVSUP P-485 &middot; <strong>{activeItem.id}</strong> ({activeItem.etchedId})</span>
            <button
              type="button"
              className={`amv-mini-btn${blindMode ? " active" : ""}`}
              data-testid="mro-p485-blind-btn"
              onClick={() => setBlindMode((v) => !v)}
            >
              {blindMode ? <EyeOff size={11} aria-hidden="true" /> : <Eye size={11} aria-hidden="true" />}
              {blindMode ? "Blind Masked" : "Blind Mode"}
            </button>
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
