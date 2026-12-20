/** G-C4 v1.3 Unified Multi-Mode Ops Workspace Shell (Full Wave A A1-A4+A6 + media_mappings + spatial-overlay).
 * Strictly zero SQL — all data flows through src/core/ports/. */
import { useEffect, useRef, useState } from "react";
import { HelpPopover, Kbd } from "./HelpPopover";
import {
  ArrowLeftRight,
  ArrowUpDown,
  BarChart3,
  BookOpen,
  ClipboardCheck,
  ClipboardList,
  FileCheck2,
  Inbox,
  Layers,
  MapPin,
  KanbanSquare,
  Calendar,
  PackageOpen,
  PenLine,
  Scale,
  ShieldCheck,
  Boxes,
  Printer,
  Search,
} from "lucide-react";
import {
  useAnalytics,
  useHashRoute,
  useInitStore,
  usePacks,
  type RegisterOptions,
  type ViewKey,
} from "../../core/ports";
import { Register } from "../../views/Register";
import { Place } from "../../views/Place";
import { Plates } from "../../views/Plates";
import { Sessions } from "../../views/Sessions";
import { Identify } from "../../views/Identify";
import { PacksPanel } from "../../views/PacksPanel";
import { CommandPalette, type OpsSubTab, type WorkspaceMode } from "./CommandPalette";
import { FieldOpsView } from "./FieldOpsView";
import { ReadinessOpsPanel } from "./ReadinessOpsPanel";
import { TriageInboxView } from "./waveA/TriageInboxView";
import { AuditPacketView } from "./waveA/AuditPacketView";
import { CustodyTurnoverView } from "./waveA/CustodyTurnoverView";
import { PrintStudioView } from "./waveA/PrintStudioView";
import { MediaMappingsTab } from "./ops/MediaMappingsTab";
import { IoWorkspacePanel } from "./io/IoWorkspacePanel";
import { TranscriptionIntakeView } from "./intake/TranscriptionIntakeView";
import { CountTribunalView } from "./tribunal/CountTribunalView";
import { BlockedCloseoutView } from "./closeout/BlockedCloseoutView";
import { EventsView } from "./events/EventsView";
import { BenchView } from "./bench/BenchView";
import { ScanView } from "./scan/ScanView";
import { TargetsView } from "./targets/TargetsView";
import { PriorityMatrixView } from "./matrix/PriorityMatrixView";
import { AuditProgrammeView } from "./audit-programme/AuditProgrammeView";
import { LoadoutSolverView } from "./loadout/LoadoutSolverView";
import { GuardrailsView } from "./guardrails/GuardrailsView";
import { LogicFormView } from "./logic-form/LogicFormView";
import { MmpKanbanBoard } from "./mmp/MmpKanbanBoard";
import { MmpCalendarView } from "./mmp/MmpCalendarView";
import { INITIAL_MMP_TASKS, buildNodeExceptionMap, type MmpStatus, type MmpTask } from "./mmp/mmpSchema";
import { WorkPackagesPanel } from "./wp/WorkPackagesPanel";
import type { ThemePolarity } from "./types";

const NAV_ITEMS: Array<{ key: ViewKey; label: string; icon: React.ReactNode }> = [
  { key: "home", label: "Home", icon: <BarChart3 size={15} /> },
  { key: "register", label: "Register", icon: <BookOpen size={15} /> },
  { key: "place", label: "Place", icon: <MapPin size={15} /> },
  { key: "plates", label: "Plates", icon: <Layers size={15} /> },
  { key: "sessions", label: "Sessions", icon: <ClipboardList size={15} /> },
  { key: "identify", label: "Identify", icon: <Search size={15} /> },
  { key: "triage", label: "Triage", icon: <Inbox size={15} /> },
  { key: "audit", label: "Audit", icon: <FileCheck2 size={15} /> },
  { key: "custody", label: "Custody", icon: <ClipboardCheck size={15} /> },
  { key: "print-studio", label: "Print", icon: <Printer size={15} /> },
  { key: "media", label: "Media", icon: <ArrowLeftRight size={15} /> },
  { key: "io", label: "I/O", icon: <ArrowUpDown size={15} /> },
  { key: "intake", label: "Intake", icon: <PenLine size={15} /> },
  { key: "tribunal", label: "Tribunal", icon: <Scale size={15} /> },
  { key: "closeout", label: "Closeout", icon: <ClipboardCheck size={15} /> },
  { key: "events", label: "Events", icon: <ClipboardList size={15} /> },
  { key: "targets", label: "Targets", icon: <ClipboardList size={15} /> },
  { key: "bench", label: "Bench", icon: <ClipboardList size={15} /> },
  { key: "priority-matrix", label: "Priority Matrix", icon: <ClipboardList size={15} /> },
  { key: "scan", label: "Scan", icon: <ClipboardList size={15} /> },
  { key: "audit-programme", label: "Audit Prog.", icon: <FileCheck2 size={15} /> },
  { key: "loadout", label: "Loadout", icon: <PackageOpen size={15} /> },
  { key: "guardrails", label: "Guardrails", icon: <ShieldCheck size={15} /> },
  { key: "logic-form", label: "Logic Form", icon: <PenLine size={15} /> },
  { key: "mmp", label: "MMP", icon: <KanbanSquare size={15} /> },
  { key: "wp", label: "Work Pkgs", icon: <Boxes size={15} /> },
];

export function UnifiedApp() {
  const { view, param, navigate } = useHashRoute();
  const packs = usePacks();
  const analytics = useAnalytics();

  const [operator, setOperator] = useState("");
  const [mode, setMode] = useState<WorkspaceMode>("ops");
  const [opsTab, setOpsTab] = useState<OpsSubTab>("bi");
  const [polarity, setPolarity] = useState<ThemePolarity>(() => {
    if (typeof window === "undefined") return "light";
    const sp = new URLSearchParams(window.location.search);
    const p = (sp.get("polarity") || sp.get("theme") || "").toLowerCase();
    if (p === "dusk" || p === "dark") return "dark";
    if (p === "nvg" || p === "red") return "nvg";
    return "light";
  });
  const [motionEnabled, setMotionEnabled] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    if (new URLSearchParams(window.location.search).get("motion") === "off") return false;
    return !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  });
  const [packsOpen, setPacksOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [drillOptions, setDrillOptions] = useState<RegisterOptions | null>(null);
  const [drillItemId, setDrillItemId] = useState<string | null>(null);
  const [chordPending, setChordPending] = useState(false);
  const [mmpTasks, setMmpTasks] = useState<MmpTask[]>(INITIAL_MMP_TASKS);
  const [mmpSubView, setMmpSubView] = useState<"kanban" | "calendar">("kanban");
  const mmpRefDate = "2026-12-20";
  const mmpExceptions = buildNodeExceptionMap(mmpTasks, mmpRefDate);
  const chordTimerRef = useRef<number>(0);

  useEffect(() => {
    useInitStore();
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", polarity);
  }, [polarity]);

  useEffect(() => {
    document.documentElement.setAttribute("data-motion", motionEnabled ? "on" : "off");
  }, [motionEnabled]);

  // Clear drill filter on pack switch to guarantee zero EAF -> MT leakage
  useEffect(() => {
    setDrillOptions(null);
    setDrillItemId(null);
  }, [analytics.packId]);

  // Global `/` and `⌘K` / `Ctrl+K` command palette bindings
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inInput = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT");
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
        setChordPending(false);
        return;
      }
      if (inInput || paletteOpen || e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === "/") {
        e.preventDefault();
        setPaletteOpen(true);
        setChordPending(false);
        return;
      }
      if (chordPending) {
        window.clearTimeout(chordTimerRef.current);
        setChordPending(false);
        if (k === "i") { e.preventDefault(); navigate("register"); }
        else if (k === "v" || k === "m") { e.preventDefault(); setMode("ops"); setOpsTab("spatial"); navigate("home"); }
        else if (k === "c") { e.preventDefault(); navigate("custody"); }
        else if (k === "t") { e.preventDefault(); navigate("triage"); }
        else if (k === "a") { e.preventDefault(); navigate("audit"); }
        else if (k === "o") { e.preventDefault(); navigate("io"); }
        else if (k === "p") { e.preventDefault(); navigate("mmp"); }
        else if (k === "w") { e.preventDefault(); navigate("wp"); }
        else if (k === "h") { e.preventDefault(); navigate("home"); }
        return;
      }
      if (k === "g") {
        setChordPending(true);
        window.clearTimeout(chordTimerRef.current);
        chordTimerRef.current = window.setTimeout(() => setChordPending(false), 1200);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [paletteOpen, chordPending, navigate]);

  const showPacks = packsOpen;

  const handleDrillToRegister = (opts: RegisterOptions, itemId: string | null = null) => {
    setDrillOptions(opts);
    setDrillItemId(itemId);
    navigate("register");
  };

  const handleDrillToPlate = (plateId: string) => {
    navigate("plates", plateId);
  };

  return (
    <div className="bi-app" data-theme={polarity} data-motion={motionEnabled ? "on" : "off"}>
      <header className="bi-header wa-no-print">
        <div className="bi-header-top">
          <div className="bi-brand">
            <div className="bi-brand-badge" aria-hidden="true">C4</div>
            <div>
              <h1 className="bi-title">EAF Ops <HelpPopover label="About EAF Ops" testId="help-app-about">G-C4 v2.5 · Ports & Adapters · Node TS API · Work Packages DAG · Offline Zero-SQL.</HelpPopover></h1>
              {chordPending && <span className="gc4-chord-indicator" data-testid="chord-indicator" title="G chord: I Inventory, V Viewer, C Custody, T Triage, A Audit, O I/O">G → <Kbd>I</Kbd><Kbd>V</Kbd><Kbd>C</Kbd><Kbd>T</Kbd><Kbd>A</Kbd><Kbd>O</Kbd></span>}
              <div className="bi-subtitle">
                Offline
              </div>
            </div>
          </div>

          <div className="bi-controls">
            <span className="cad-strip-item cad-pop-flat">
              {packs.ready
                ? `${packs.population} · ${packs.itemCount.toLocaleString()} items`
                : "No pack loaded"}
            </span>
            <button
              type="button"
              className="bi-nav-btn"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
            >
              &#8984;K / Search
            </button>
            <div className="bi-polarity-group" role="group" aria-label="Color polarity">
              {(["light", "dark", "nvg"] as ThemePolarity[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  data-polarity={p}
                  data-polarity-label={p === "light" ? "DAY" : p === "dark" ? "DUSK" : "NVG"}
                  className={polarity === p ? "bi-polarity-btn active" : "bi-polarity-btn"}
                  onClick={() => setPolarity(p)}
                  aria-pressed={polarity === p}
                >
                  {p === "light" ? "DAY" : p === "dark" ? "DUSK" : "NVG"}
                </button>
              ))}
            </div>
            <button
              type="button"
              data-motion-toggle
              aria-pressed={motionEnabled}
              onClick={() => setMotionEnabled((v) => !v)}
              className={motionEnabled ? "bi-nav-btn active" : "bi-nav-btn"}
              title="Toggle motion"
            >
              Motion: {motionEnabled ? "On" : "Off"}
            </button>
            <button
              type="button"
              onClick={() => setPacksOpen((v) => !v)}
              aria-expanded={showPacks}
              className="bi-nav-btn"
            >
              <PackageOpen size={15} /> Packs
            </button>
          </div>
        </div>

        <div className="gc4-toolbar-row">
          <nav className="bi-nav-row" aria-label="Primary routes">
            {NAV_ITEMS.map((entry) => (
              <button
                key={entry.key}
                type="button"
                className={view === entry.key ? "bi-nav-btn active" : "bi-nav-btn"}
                onClick={() => {
                  if (entry.key !== "register") setDrillItemId(null);
                  navigate(entry.key);
                }}
                aria-current={view === entry.key ? "page" : undefined}
              >
                {entry.icon} {entry.label}
              </button>
            ))}
          </nav>

          <div className="gc4-mode-switcher" role="group" aria-label="Workspace mode">
            {([
              ["field", "Field Ops"],
              ["desk", "Keyboard Desk"],
              ["ops", "Readiness Ops"],
            ] as const).map(([m, label]) => (
              <button
                key={m}
                type="button"
                data-mode={m}
                className={`gc4-mode-btn${mode === m ? " active" : ""}`}
                aria-pressed={mode === m}
                onClick={() => {
                  setMode(m);
                  if (m === "desk" && view === "home") navigate("register");
                  else if (m !== "desk" && view !== "home") navigate("home");
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {showPacks && (
        <div className="bi-drawer wa-no-print">
          <PacksPanel operator={operator} onOperator={setOperator} />
        </div>
      )}

      <main className="bi-main">
        <div key={`${view}:${mode}`} className="gc4-panel-enter">
        {view === "home" && (
          mode === "field" ? (
            <FieldOpsView
              analytics={analytics}
              onDrillClass={(cls) => handleDrillToRegister({ shortfallClass: cls })}
              onOpenPlace={() => navigate("place")}
              onOpenSessions={() => navigate("sessions")}
              onOpenPlates={() => navigate("plates")}
            />
          ) : (
            <ReadinessOpsPanel
              analytics={analytics}
              activeTab={opsTab}
              onTabChange={setOpsTab}
              onSetPolarity={setPolarity}
              onDrillToRegister={handleDrillToRegister}
              onDrillToPlate={handleDrillToPlate}
              onOpenPlace={() => navigate("place")}
              onOpenSessions={() => navigate("sessions")}
            />
          )
        )}
        {view === "register" && (
          <Register
            initialOptions={drillOptions}
            initialItemId={drillItemId}
            autoSelectFirst={mode === "desk"}
            onClearExternalFilter={() => {
              setDrillOptions(null);
              setDrillItemId(null);
            }}
          />
        )}
        {view === "place" && (
          <Place
            selectedNodeId={param}
            onSelectNode={(id) => navigate("place", id)}
          />
        )}
        {view === "plates" && (
          <Plates
            selectedPlateId={param}
            onSelectPlate={(id) => navigate("plates", id)}
          />
        )}
        {view === "sessions" && (
          <Sessions
            operator={operator}
            selectedSessionId={param}
            onSelectSession={(id) => navigate("sessions", id)}
          />
        )}
        {view === "identify" && <Identify />}
        {view === "triage" && <TriageInboxView onNavigate={navigate} />}
        {view === "audit" && <AuditPacketView onNavigate={navigate} />}
        {view === "custody" && <CustodyTurnoverView />}
        {view === "print-studio" && <PrintStudioView onNavigate={navigate} />}
        {view === "media" && <MediaMappingsTab population={analytics.population} />}
        {view === "io" && <IoWorkspacePanel operator={operator} />}
        {view === "intake" && <TranscriptionIntakeView />}
        {view === "tribunal" && <CountTribunalView />}
        {view === "closeout" && <BlockedCloseoutView />}
        {view === "events" && <EventsView />}
        {view === "targets" && <TargetsView />}
        {view === "bench" && <BenchView />}
        {view === "priority-matrix" && <PriorityMatrixView />}
        {view === "scan" && <ScanView />}
        {view === "audit-programme" && <AuditProgrammeView />}
        {view === "loadout" && <LoadoutSolverView />}
        {view === "guardrails" && <GuardrailsView />}
        {view === "logic-form" && <LogicFormView />}
        {view === "mmp" && (
          <section className="mmp-wrap" data-testid="mmp-workspace-panel" aria-label="MMP Tasks Kanban and Calendar">
            <div className="mmp-top-bar wa-no-print">
              <div className="cad-status-strip">
                <span className="cad-strip-item"><span className="cad-dot ok" aria-hidden="true" />{mmpTasks.length} Tasks</span>
                <span className="cad-strip-item"><span className="cad-dot mmp-dot-crit" aria-hidden="true" />{Array.from(mmpExceptions.values()).reduce((a, b) => a + b.overdue, 0)} OVD Links</span>
                <span className="cad-strip-item"><span className="cad-dot mmp-dot-warn" aria-hidden="true" />{Array.from(mmpExceptions.values()).reduce((a, b) => a + b.hold, 0)} HOLD Links</span>
              </div>
              <div className="mmp-sub-tabs" role="tablist" aria-label="MMP views">
                <button type="button" role="tab" aria-selected={mmpSubView === "kanban"} className={`bi-nav-btn${mmpSubView === "kanban" ? " active" : ""}`} data-testid="mmp-tab-kanban" onClick={() => setMmpSubView("kanban")}>
                  <KanbanSquare size={13} aria-hidden="true" /> Kanban
                </button>
                <button type="button" role="tab" aria-selected={mmpSubView === "calendar"} className={`bi-nav-btn${mmpSubView === "calendar" ? " active" : ""}`} data-testid="mmp-tab-calendar" onClick={() => setMmpSubView("calendar")}>
                  <Calendar size={13} aria-hidden="true" /> Calendar
                </button>
              </div>
            </div>
            {mmpSubView === "kanban" ? (
              <MmpKanbanBoard
                tasks={mmpTasks}
                refDate={mmpRefDate}
                onMoveTask={(uid: string, nextStatus: MmpStatus, signOffInitials?: string) => {
                  setMmpTasks((prev) =>
                    prev.map((t) =>
                      t.task_uid === uid
                        ? { ...t, status: nextStatus, notes: signOffInitials ? `${t.notes ? t.notes + " · " : ""}Verified ${signOffInitials}` : t.notes }
                        : t,
                    ),
                  );
                }}
                onAddTask={(task) => setMmpTasks((prev) => [...prev, task])}
                onZoomToNode={(nodeId) => {
                  setMode("ops");
                  setOpsTab("spatial");
                  navigate("home", nodeId);
                }}
              />
            ) : (
              <MmpCalendarView
                tasks={mmpTasks}
                refDate={mmpRefDate}
                onImportTasks={(imported) => setMmpTasks(imported)}
                onZoomToNode={(nodeId) => {
                  setMode("ops");
                  setOpsTab("spatial");
                  navigate("home", nodeId);
                }}
              />
            )}
          </section>
        )}
        {view === "wp" && (
          <WorkPackagesPanel
            refDate={mmpRefDate}
            existingMmpTasks={mmpTasks}
            onSpawnMmpTasks={(added) => setMmpTasks((prev) => [...prev, ...added])}
            onZoomToNode={(nodeId) => {
              setMode("ops");
              setOpsTab("spatial");
              navigate("home", nodeId);
            }}
          />
        )}
        </div>
      </main>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        packId={analytics.packId}
        onMode={setMode}
        onRoute={(r) => navigate(r)}
        onOpsTab={setOpsTab}
        onFilterClass={(cls) => setDrillOptions({ shortfallClass: cls })}
        onTogglePacks={() => setPacksOpen((v) => !v)}
      />
    </div>
  );
}
