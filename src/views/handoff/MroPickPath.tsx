import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Eye, EyeOff, FileDiff, Route, ScanBarcode } from "lucide-react";
import { Button, Input, KeyValueTable, StatusDot, type StatusTone } from "../../ui";
import {
  buildMroQueue,
  mroP485Standing,
  type MroQueueItem,
  type PickZoneId,
  type TriageItemStatus,
} from "../../core/ports/facades/io";
import { MRO_STATUS_LABELS } from "../../core/ports/facades/labels";
import type { ViewKey } from "../../core/ports";

const PICK_STOPS: Array<{ step: number; zone: PickZoneId; fallbackLabel: string }> = [
  { step: 1, zone: "tool", fallbackLabel: "Tool Room" },
  { step: 2, zone: "cptl", fallbackLabel: "CPTL Trio" },
  { step: 3, zone: "m31_1", fallbackLabel: "Bay 1" },
  { step: 4, zone: "yard06", fallbackLabel: "YARD-06" },
];

function calTone(item: MroQueueItem): StatusTone {
  return item.calibration === "overdue" ? "bad" : item.calibration === "due" ? "warn" : "ok";
}

interface Props {
  population: string;
  onNavigate: (view: ViewKey, param?: string | null) => void;
}

/** MRO pick-path: the directed pick-path sequence over the queue's own
 * items in their pick order, with the instant peek, the barcode and
 * etched-ID quick scan, and the NAVSUP P-485 inline diff. Restored on
 * the Triage surface in the kit's forms (RP-318); the queue form above
 * it is untouched. Keyboard, scoped to focus inside the section: j/k
 * walk the sequence, Space toggles the peek. */
export function MroPickPath({ population, onNavigate }: Props) {
  const queue = useMemo(() => buildMroQueue(population || null), [population]);
  const [items, setItems] = useState<MroQueueItem[]>(queue);

  useEffect(() => {
    setItems(queue);
    setCursor(0);
  }, [queue]);

  const [cursor, setCursor] = useState(0);
  const [peekOpen, setPeekOpen] = useState(true);
  const [p485Open, setP485Open] = useState(false);
  const [blindMode, setBlindMode] = useState(false);
  const [pathOpen, setPathOpen] = useState(true);
  const [scanCode, setScanCode] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "action">("all");
  const [lastMsg, setLastMsg] = useState("");
  const containerRef = useRef<HTMLElement | null>(null);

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
          ? { ...it, status: nextStatus, p485After: mroP485Standing(it.zoneLabel, nextStatus) }
          : it,
      ),
    );
    setLastMsg(`${id} → ${MRO_STATUS_LABELS[nextStatus]}`);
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
      setScanCode("");
    } else {
      setLastMsg(`No match for "${scanCode.trim()}"`);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target || !containerRef.current?.contains(target)) return;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === "j") {
        e.preventDefault();
        setCursor((c) => Math.min(Math.max(0, visibleItems.length - 1), c + 1));
      } else if (k === "k") {
        e.preventDefault();
        setCursor((c) => Math.max(0, c - 1));
      } else if (k === " " && target.tagName !== "BUTTON") {
        e.preventDefault();
        setPeekOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visibleItems]);

  const stopLabel = (zone: PickZoneId, fallback: string) =>
    items.find((it) => it.zone === zone)?.zoneLabel ?? fallback;

  const frameStop = (stop: (typeof PICK_STOPS)[number]) => {
    const idx = visibleItems.findIndex((it) => it.zone === stop.zone);
    if (idx >= 0) setCursor(idx);
  };

  return (
    <section
      ref={containerRef}
      className="mro-wrap"
      data-testid="mro-triage-cockpit"
      aria-label="MRO Triage and Pick-Path Speedrunner"
    >
      <div className="mro-head">
        <div className="mro-title-row">
          <h3 className="mro-title">MRO Triage &amp; Pick-Path</h3>
          <StatusDot tone={calCounts.overdue > 0 ? "bad" : "ok"} size={8} label={`${calCounts.overdue} cal overdue`} />
          <StatusDot tone={calCounts.due > 0 ? "warn" : "ok"} size={8} label={`${calCounts.due} due soon`} />
          <StatusDot tone={calCounts.missing > 0 ? "bad" : "ok"} size={8} label={`${calCounts.missing} missing`} />
        </div>

        <div className="mro-controls">
          <div className="mro-scan-box">
            <ScanBarcode size={13} aria-hidden="true" />
            <Input
              type="text"
              className="mro-scan-field"
              data-testid="mro-scan-field"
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
            variant={pathOpen ? "primary" : "secondary"}
            data-testid="mro-pick-path-toggle"
            aria-pressed={pathOpen}
            onClick={() => setPathOpen((v) => !v)}
          >
            <Route size={12} aria-hidden="true" /> Pick-Path 1→2→3→4
          </Button>
          <Button
            size="compact"
            variant={statusFilter === "action" ? "primary" : "secondary"}
            onClick={() => setStatusFilter((v) => (v === "all" ? "action" : "all"))}
          >
            {statusFilter === "action" ? "Action Only" : "All Rows"}
          </Button>
          <Button
            size="compact"
            variant={p485Open ? "primary" : "secondary"}
            data-testid="mro-p485-toggle"
            aria-expanded={p485Open}
            onClick={() => setP485Open((v) => !v)}
          >
            <FileDiff size={12} aria-hidden="true" /> P-485 Diff
          </Button>
        </div>
      </div>

      {pathOpen && (
        <div className="mro-pick-strip" data-testid="mro-pick-path-strip" role="group" aria-label="Directed pick-path sequence">
          <span className="mro-pick-label">KIT LOADOUT:</span>
          {PICK_STOPS.map((stop, idx) => (
            <span key={stop.step} className="mro-pick-stop-wrap">
              {idx > 0 && <ArrowRight size={11} className="mro-pick-arrow" aria-hidden="true" />}
              <Button
                size="compact"
                data-testid={`pick-step-${stop.step}`}
                onClick={() => frameStop(stop)}
              >
                <span className="mro-step-num">{stop.step}</span>
                <span>{stopLabel(stop.zone, stop.fallbackLabel)}</span>
              </Button>
            </span>
          ))}
          <span className="mro-status-msg" data-testid="mro-status-msg">{lastMsg}</span>
        </div>
      )}

      {visibleItems.length === 0 ? (
        <p className="ui-muted">No pick-path items stand in this pack.</p>
      ) : (
        <div className="mro-split">
          <div className="mro-master" role="listbox" aria-label="MRO triage queue" data-testid="mro-master-list">
            {visibleItems.map((item, idx) => {
              const selected = idx === safeCursor;
              return (
                <div
                  key={item.id}
                  role="option"
                  tabIndex={selected ? 0 : -1}
                  aria-selected={selected}
                  data-testid={`mro-row-${idx}`}
                  className={`mro-row${selected ? " selected" : ""}`}
                  onClick={() => setCursor(idx)}
                >
                  <span className="mro-step-num mro-step-num-sm">{item.pickOrder}</span>
                  <span role="img" aria-label={`Calibration ${item.calibration}`} title={`Calibration: ${item.calibration}`}>
                    <StatusDot tone={calTone(item)} size={8} />
                  </span>
                  <div className="mro-row-main">
                    <div className="mro-row-title">
                      <code>{item.id}</code> <span>{item.name}</span>
                    </div>
                    <div className="mro-row-sub">
                      <span>{item.etchedId}</span>
                      <span>{item.zoneLabel}</span>
                      <StatusDot
                        tone={item.status === "in_crib" ? "ok" : item.status === "missing" ? "bad" : "warn"}
                        size={8}
                        label={MRO_STATUS_LABELS[item.status]}
                      />
                    </div>
                  </div>
                  <div className="mro-row-actions">
                    <Button
                      size="compact"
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
            <aside className="ui-inspector mro-detail" data-testid="mro-instant-peek" aria-label="Selected item instant peek">
              <div className="ui-inspector-head">
                <div>
                  <div className="mro-detail-kicker">
                    STOP {activeItem.pickOrder}: {activeItem.zoneLabel.toUpperCase()}
                  </div>
                  <h4 className="ui-inspector-title">{activeItem.name}</h4>
                </div>
                <Button size="compact" onClick={() => setPeekOpen(false)} title="Collapse peek pane (Space)">
                  Hide
                </Button>
              </div>
              <KeyValueTable
                rows={[
                  { label: "Item", value: <code>{activeItem.id}</code> },
                  { label: "Etched", value: <code>{activeItem.etchedId}</code> },
                  {
                    label: "Calibration",
                    value: (
                      <StatusDot tone={calTone(activeItem)} size={8} label={activeItem.calNote} />
                    ),
                  },
                  {
                    label: "Status",
                    value: `${MRO_STATUS_LABELS[activeItem.status]} (${activeItem.lastHolder})`,
                  },
                ]}
              />
              <div className="ui-form-row">
                <Button size="compact" variant="primary" onClick={() => updateStatus(activeItem.id, "in_crib")}>
                  Turn-In
                </Button>
                <Button size="compact" onClick={() => updateStatus(activeItem.id, "issued")}>
                  Issue Out
                </Button>
                <Button size="compact" onClick={() => updateStatus(activeItem.id, "missing")}>
                  Flag Missing
                </Button>
                <Button size="compact" onClick={() => onNavigate("place", activeItem.zoneLabel)}>
                  Frame Zone
                </Button>
              </div>
            </aside>
          )}
        </div>
      )}

      {!peekOpen && visibleItems.length > 0 && (
        <div>
          <Button size="compact" onClick={() => setPeekOpen(true)}>
            Show Peek
          </Button>
        </div>
      )}

      {p485Open && activeItem && (
        <div className="mro-p485" data-testid="mro-p485-drawer" role="region" aria-label="NAVSUP P-485 inline diff drawer">
          <div className="mro-p485-head">
            <span>
              NAVSUP P-485: <strong>{activeItem.id}</strong> ({activeItem.etchedId})
            </span>
            <Button
              size="compact"
              variant={blindMode ? "primary" : "secondary"}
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
              {blindMode ? (
                <div className="mro-p485-val">MASKED (blind count active)</div>
              ) : (
                <KeyValueTable
                  rows={[
                    { label: "Location", value: activeItem.p485Before.location },
                    { label: "Status", value: activeItem.p485Before.status },
                  ]}
                />
              )}
            </div>
            <div className="mro-p485-col">
              <div className="mro-p485-label">AFTER</div>
              <KeyValueTable
                rows={[
                  {
                    label: "Location",
                    value:
                      activeItem.p485After.location !== activeItem.p485Before.location ? (
                        <mark>{activeItem.p485After.location}</mark>
                      ) : (
                        activeItem.p485After.location
                      ),
                  },
                  {
                    label: "Status",
                    value:
                      activeItem.p485After.status !== activeItem.p485Before.status ? (
                        <mark>{activeItem.p485After.status}</mark>
                      ) : (
                        activeItem.p485After.status
                      ),
                  },
                ]}
              />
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
