import { humanLabel } from "../../../core/ports/facades/labels";
/** Pure HTML/SVG Offline MMP Calendar, Drill-Weekend Agenda & .ics / CSV / TSV Round-Trip (G-C4 v2.3).
 * Zero external calendar libraries, zero network calls, @media print walkdown stylesheet ready. */
import { useEffect, useMemo, useRef, useState } from "react";
import { Calendar, ChevronLeft, ChevronRight, Download, ListChecks, Printer, Upload } from "lucide-react";
import { HelpPopover } from "../../../ui";
import { Button, Checkbox, FileTrigger } from "../../../ui";
import {
  buildMmpIcs,
  isTaskOverdue,
  mmpDotTone,
  parseMmpDelimited,
  serializeMmpDelimited,
  triggerBlobDownload,
  type MmpCategory,
  type MmpTask,
} from "../../../core/ports/facades/mmp";

export interface MmpCalendarViewProps {
  tasks: MmpTask[];
  refDate: string;
  onImportTasks: (tasks: MmpTask[]) => void;
  onZoomToNode: (nodeId: string, itemId?: string) => void;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
] as const;

type CalLayer = "PMCS" | "CAL" | "INVENTORY" | "TURN-IN";

function layerMatches(cat: MmpCategory, active: Record<CalLayer, boolean>): boolean {
  if (cat === "PMCS") return active.PMCS;
  if (cat === "CAL") return active.CAL;
  if (cat.replace(/_/g, "-") === "TURN-IN") return active["TURN-IN"];
  return active.INVENTORY;
}

export function MmpCalendarView({
  tasks,
  refDate,
  onImportTasks,
  onZoomToNode,
}: MmpCalendarViewProps) {
  const [subMode, setSubMode] = useState<"month" | "agenda">(() => (typeof window !== "undefined" && window.innerWidth < 640 ? "agenda" : "month"));
  const [year, setYear] = useState<number>(() => Number(refDate.slice(0, 4)) || 2026);
  const [month, setMonth] = useState<number>(() => (Number(refDate.slice(5, 7)) || 12) - 1);
  const [layers, setLayers] = useState<Record<CalLayer, boolean>>({
    PMCS: true,
    CAL: true,
    INVENTORY: true,
    "TURN-IN": true,
  });
  const [statusMsg, setStatusMsg] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string>("");

  const filteredTasks = useMemo(
    () => tasks.filter((t) => layerMatches(t.category, layers)),
    [tasks, layers],
  );

  const stepMonth = (delta: number) => {
    const dt = new Date(Date.UTC(year, month + delta, 1));
    setYear(dt.getUTCFullYear());
    setMonth(dt.getUTCMonth());
  };

  const calKeyRef = useRef<(e: KeyboardEvent) => void>(() => {});
  calKeyRef.current = (e: KeyboardEvent) => {
    const target = e.target as HTMLElement | null;
    if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT")) return;
    if (e.key === "[") { e.preventDefault(); stepMonth(-1); }
    else if (e.key === "]") { e.preventDefault(); stepMonth(1); }
  };
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => calKeyRef.current(e);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const cells = useMemo(() => {
    const firstDay = new Date(Date.UTC(year, month, 1)).getUTCDay();
    const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
    const out: Array<{ iso: string | null; day: number | null }> = [];
    for (let i = 0; i < firstDay; i++) out.push({ iso: null, day: null });
    for (let d = 1; d <= daysInMonth; d++) {
      const mm = String(month + 1).padStart(2, "0");
      const dd = String(d).padStart(2, "0");
      out.push({ iso: `${year}-${mm}-${dd}`, day: d });
    }
    while (out.length % 7 !== 0) out.push({ iso: null, day: null });
    return out;
  }, [year, month]);

  const byDate = useMemo(() => {
    const map = new Map<string, MmpTask[]>();
    for (const t of filteredTasks) {
      const arr = map.get(t.due_date) ?? [];
      arr.push(t);
      map.set(t.due_date, arr);
    }
    return map;
  }, [filteredTasks]);

  const agendaGroups = useMemo(() => {
    const sorted = [...filteredTasks].sort((a, b) => a.due_date.localeCompare(b.due_date) || a.task_uid.localeCompare(b.task_uid));
    const map = new Map<string, MmpTask[]>();
    for (const t of sorted) {
      const arr = map.get(t.due_date) ?? [];
      arr.push(t);
      map.set(t.due_date, arr);
    }
    return Array.from(map.entries());
  }, [filteredTasks]);

  const handleExportIcs = () => {
    const ics = buildMmpIcs(filteredTasks, `${refDate}T15:00:00Z`);
    const fname = `ops-mmp-calendar-${refDate}.ics`;
    triggerBlobDownload(fname, ics, "text/calendar;charset=utf-8");
    setErrorMsg("");
    setStatusMsg(`Exported ${fname} (${filteredTasks.length} events).`);
  };

  const handleExportDelimited = (fmt: "csv" | "tsv") => {
    const data = serializeMmpDelimited(tasks, fmt);
    const fname = `ops-mmp-tasks-v1-${refDate}.${fmt}`;
    triggerBlobDownload(fname, data, fmt === "csv" ? "text/csv;charset=utf-8" : "text/tab-separated-values;charset=utf-8");
    setErrorMsg("");
    setStatusMsg(`Exported ${fname} (${tasks.length} tasks).`);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const text = await file.text();
    const res = parseMmpDelimited(text);
    if (!res.ok) {
      setStatusMsg("");
      setErrorMsg(`${res.errorCode}: ${res.errorMessage}`);
      return;
    }
    setErrorMsg("");
    onImportTasks(res.tasks);
    setStatusMsg(`Imported ${res.tasks.length} tasks (${file.name}).`);
  };

  return (
    <div className="mmp-cal-wrap" data-testid="mmp-calendar-view">
      <div className="mmp-cal-toolbar wa-no-print">
        <div className="mmp-cal-nav">
          <Button size="compact" className="amv-mini-btn" onClick={() => stepMonth(-1)} aria-label="Previous month">
            <ChevronLeft size={13} aria-hidden="true" />
          </Button>
          <span className="mmp-cal-title" data-testid="mmp-month-label">{MONTH_NAMES[month]} {year}</span>
          <Button size="compact" className="amv-mini-btn" onClick={() => stepMonth(1)} aria-label="Next month">
            <ChevronRight size={13} aria-hidden="true" />
          </Button>
          <HelpPopover label="Calendar help" testId="help-mmp-calendar">
            Pure HTML/SVG offline calendar with R3-04 FEFO dots, Drill-Weekend Agenda print sheet, RFC 5545 .ics export, and strict 11-column CSV/TSV import.
          </HelpPopover>
        </div>

        <div className="mmp-cal-modes">
          <Button
            size="compact"
            variant={subMode === "month" ? "primary" : "default"}
            className={`bi-nav-btn${subMode === "month" ? " active" : ""}`}
            data-testid="mmp-cal-mode-month"
            onClick={() => setSubMode("month")}
          >
            <Calendar size={12} aria-hidden="true" /> Month
          </Button>
          <Button
            size="compact"
            variant={subMode === "agenda" ? "primary" : "default"}
            className={`bi-nav-btn${subMode === "agenda" ? " active" : ""}`}
            data-testid="mmp-cal-mode-agenda"
            onClick={() => setSubMode("agenda")}
          >
            <ListChecks size={12} aria-hidden="true" /> Drill Agenda
          </Button>
        </div>

        <div className="mmp-cal-actions">
          <Button variant="primary" data-testid="mmp-export-ics-btn" onClick={handleExportIcs}>
            <Download size={12} aria-hidden="true" /> .ics
          </Button>
          <Button size="compact" className="amv-mini-btn" data-testid="mmp-export-csv-btn" onClick={() => handleExportDelimited("csv")}>
            .csv
          </Button>
          <Button size="compact" className="amv-mini-btn" data-testid="mmp-export-tsv-btn" onClick={() => handleExportDelimited("tsv")}>
            .tsv
          </Button>
          <FileTrigger
            size="compact"
            buttonClassName="amv-mini-btn mmp-file-label"
            accept=".csv,.tsv,text/csv,text/tab-separated-values"
            onChange={(e) => void handleImportFile(e)}
          >
            <Upload size={12} aria-hidden="true" /> Import
          </FileTrigger>
          <Button size="compact" className="amv-mini-btn" onClick={() => window.print()}>
            <Printer size={12} aria-hidden="true" /> Print
          </Button>
        </div>
      </div>

      <div className="mmp-layer-row wa-no-print" role="group" aria-label="Calendar layers">
        {([
          ["PMCS", "PMCS"],
          ["CAL", "CAL / FEFO"],
          ["INVENTORY", "Inv / FSMAO / Safe"],
          ["TURN-IN", "Turn-In"],
        ] as const).map(([key, label]) => (
          <Checkbox
            key={key}
            className="mmp-layer-chk"
            label={label}
            checked={layers[key]}
            onChange={(checked) => setLayers((prev) => ({ ...prev, [key]: checked }))}
          />
        ))}
      </div>

      {statusMsg && <div className="io-status-bar ok wa-no-print" role="status" data-testid="mmp-cal-status">{statusMsg}</div>}
      {errorMsg && <div className="io-status-bar err wa-no-print" role="alert" data-testid="mmp-cal-error">{errorMsg}</div>}

      {subMode === "month" ? (
        <div className="mmp-month-grid" data-testid="mmp-month-grid">
          {WEEKDAYS.map((w) => (
            <div key={w} className="mmp-weekday">{w}</div>
          ))}
          {cells.map((cell, idx) => {
            const items = cell.iso ? byDate.get(cell.iso) ?? [] : [];
            const isToday = cell.iso === refDate;
            const visible = items.slice(0, 4);
            const overflow = Math.max(0, items.length - 4);
            return (
              <div
                key={idx}
                className={`mmp-day-cell${cell.iso ? "" : " empty"}${isToday ? " today" : ""}`}
              >
                {cell.day !== null && (
                  <>
                    <div className="mmp-day-num">{cell.day}</div>
                    <div className="mmp-day-dots">
                      {visible.map((t) => {
                        const tone = mmpDotTone(t, refDate);
                        return (
                          <Button
                            key={t.task_uid}
                            variant="ghost"
                            size="compact"
                            className={`mmp-cal-event mmp-accent-${tone}`}
                            title={`${t.task_uid}: ${t.title} (${t.due_date})`}
                            aria-label={`${t.task_uid}: ${t.title}`}
                            onClick={() => t.linked_asset_or_loc_uid && onZoomToNode(t.linked_asset_or_loc_uid, t.linked_item_uid || undefined)}
                          >
                            <span className={`cad-dot mmp-dot-${tone}`} aria-hidden="true" />
                            <span className="mmp-cal-ev-text">{t.category}: {t.title}</span>
                          </Button>
                        );
                      })}
                      {overflow > 0 && <span className="mmp-cal-more">+{overflow}</span>}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="mmp-agenda-wrap" data-testid="mmp-agenda-view">
          {agendaGroups.map(([date, list]) => (
            <div key={date} className="mmp-agenda-day">
              <div className="mmp-agenda-date">{date}{date === refDate ? " (TODAY)" : ""}</div>
              <div className="table-scroll"><table className="ui-data-table sm-q-table mmp-agenda-table">
                <thead>
                  <tr>
                    <th>UID</th>
                    <th>Task</th>
                    <th>Cat</th>
                    <th>Role</th>
                    <th>Node</th>
                    <th>Sign-Off</th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((t) => {
                    const overdue = isTaskOverdue(t, refDate);
                    return (
                      <tr key={t.task_uid} className="mmp-agenda-row">
                        <td className="mmp-mono">{overdue ? `! ${t.task_uid}` : t.task_uid}</td>
                        <td>{t.title}</td>
                        <td className="mmp-mono">{t.category}</td>
                        <td>{humanLabel(t.owner_role)}</td>
                        <td>{t.linked_asset_or_loc_uid || "-"}</td>
                        <td className="mmp-mono">[ ] _________</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
