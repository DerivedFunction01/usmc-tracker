/** G-C4 v3.7.0 (checkpoint-015) Unified Multi-Mode Ops Workspace Shell.
 * Strictly zero SQL — all data flows through src/core/ports/. */
import { useEffect, useRef, useState } from "react";
import { Kbd } from "./HelpPopover";
import {
  ArrowLeftRight,
  ArrowUpDown,
  BarChart3,
  BookOpen,
  Boxes,
  Calendar,
  ClipboardCheck,
  ClipboardList,
  FileCheck2,
  Inbox,
  KanbanSquare,
  Layers,
  MapPin,
  Menu,
  PackageOpen,
  Printer,
  Search,
  X,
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
import { CommandPalette, type OpsSubTab } from "./CommandPalette";
import { ReadinessOpsPanel } from "./ReadinessOpsPanel";
import { TriageInboxView } from "./waveA/TriageInboxView";
import { AuditPacketView } from "./waveA/AuditPacketView";
import { CustodyTurnoverView } from "./waveA/CustodyTurnoverView";
import { PrintStudioView } from "./waveA/PrintStudioView";
import { MediaMappingsTab } from "./ops/MediaMappingsTab";
import { IoWorkspacePanel } from "./io/IoWorkspacePanel";
import { MmpKanbanBoard } from "./mmp/MmpKanbanBoard";
import { MmpCalendarView } from "./mmp/MmpCalendarView";
import { INITIAL_MMP_TASKS, buildNodeExceptionMap, type MmpStatus, type MmpTask } from "../../core/domain/mmpSchema";
import { WorkPackagesPanel } from "./wp/WorkPackagesPanel";
import type { ThemePolarity } from "./types";

interface NavEntry {
  key: ViewKey;
  label: string;
  icon: React.ReactNode;
}

interface NavGroup {
  id: string;
  label: string;
  items: NavEntry[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    id: "overview",
    label: "Ops",
    items: [
      { key: "home", label: "Home", icon: <BarChart3 size={14} aria-hidden="true" /> },
      { key: "triage", label: "Triage", icon: <Inbox size={14} aria-hidden="true" /> },
      { key: "audit", label: "Audit", icon: <FileCheck2 size={14} aria-hidden="true" /> },
    ],
  },
  {
    id: "inventory",
    label: "Inventory",
    items: [
      { key: "register", label: "Register", icon: <BookOpen size={14} aria-hidden="true" /> },
      { key: "place", label: "Place", icon: <MapPin size={14} aria-hidden="true" /> },
      { key: "plates", label: "Plates", icon: <Layers size={14} aria-hidden="true" /> },
      { key: "identify", label: "Identify", icon: <Search size={14} aria-hidden="true" /> },
    ],
  },
  {
    id: "workflow",
    label: "Workflow",
    items: [
      { key: "sessions", label: "Sessions", icon: <ClipboardList size={14} aria-hidden="true" /> },
      { key: "custody", label: "Custody", icon: <ClipboardCheck size={14} aria-hidden="true" /> },
      { key: "mmp", label: "MMP", icon: <KanbanSquare size={14} aria-hidden="true" /> },
      { key: "wp", label: "Work Pkgs", icon: <Boxes size={14} aria-hidden="true" /> },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    items: [
      { key: "io", label: "I/O", icon: <ArrowUpDown size={14} aria-hidden="true" /> },
      { key: "media", label: "Media", icon: <ArrowLeftRight size={14} aria-hidden="true" /> },
      { key: "print-studio", label: "Print", icon: <Printer size={14} aria-hidden="true" /> },
    ],
  },
];

const NAV_ITEMS: NavEntry[] = NAV_GROUPS.flatMap((g) => g.items);

const PACK_DISPLAY_NAMES: Record<string, string> = {
  eaf: "EAF Tracker",
  "motor-t": "Motor Transport",
  motor_t: "Motor Transport",
};

function formatShellTitle(ready: boolean, population: string, displayName?: string): string {
  if (!ready) return "Inventory Tracker";
  const explicit = displayName?.trim();
  if (explicit) return explicit;
  const key = population.trim().toLowerCase();
  if (!key) return "Inventory Tracker";
  return PACK_DISPLAY_NAMES[key] ?? `${population.trim()} Tracker`;
}

export function UnifiedApp() {
  const { view, param, navigate } = useHashRoute();
  const packs = usePacks();
  const analytics = useAnalytics();

  const [operator, setOperator] = useState("");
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
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [drillOptions, setDrillOptions] = useState<RegisterOptions | null>(null);
  const [drillItemId, setDrillItemId] = useState<string | null>(null);
  const [chordPending, setChordPending] = useState(false);
  const [mmpTasks, setMmpTasks] = useState<MmpTask[]>(INITIAL_MMP_TASKS);
  const [mmpSubView, setMmpSubView] = useState<"kanban" | "calendar">("kanban");
  const mmpRefDate = "2026-12-20";
  const mmpExceptions = buildNodeExceptionMap(mmpTasks, mmpRefDate);
  const chordTimerRef = useRef<number>(0);

  const shellTitle = formatShellTitle(packs.ready, packs.population, packs.manifest?.display_name);
  const activeNav = NAV_ITEMS.find((n) => n.key === view) ?? NAV_ITEMS[0];

  useEffect(() => {
    useInitStore();
  }, []);

  useEffect(() => {
    const htmlPolarity = polarity === "light" ? "day" : polarity === "dark" ? "dusk" : "nvg";
    document.documentElement.setAttribute("data-theme", polarity);
    document.documentElement.setAttribute("data-polarity", htmlPolarity);
    document.documentElement.style.colorScheme = polarity === "light" ? "light" : "dark";
  }, [polarity]);

  useEffect(() => {
    document.documentElement.setAttribute("data-motion", motionEnabled ? "on" : "off");
  }, [motionEnabled]);

  // Clear drill filter on pack switch to guarantee zero cross-pack leakage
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
        else if (k === "v" || k === "m") { e.preventDefault(); setOpsTab("spatial"); navigate("home"); }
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

  const handleSelectRoute = (key: ViewKey) => {
    if (key !== "register") setDrillItemId(null);
    setMobileNavOpen(false);
    navigate(key);
  };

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
            <h1 className="bi-title" data-testid="shell-title">{shellTitle}</h1>
            {chordPending && (
              <span
                className="gc4-chord-indicator"
                data-testid="chord-indicator"
                title="G chord: I Inventory, V Viewer, C Custody, T Triage, A Audit, O I/O"
              >
                G &rarr; <Kbd>I</Kbd><Kbd>V</Kbd><Kbd>C</Kbd><Kbd>T</Kbd><Kbd>A</Kbd><Kbd>O</Kbd>
              </span>
            )}
          </div>

          <div className="bi-controls">
            <span className="cad-strip-item cad-pop-flat" data-testid="pack-status-pill">
              {packs.ready
                ? `${packs.population} · ${packs.itemCount.toLocaleString()} items`
                : "No pack loaded"}
            </span>
            <button
              type="button"
              className="gc4-util-btn"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
            >
              &#8984;K / Search
            </button>
            <button
              type="button"
              onClick={() => setPacksOpen((v) => !v)}
              aria-expanded={showPacks}
              className={showPacks ? "gc4-util-btn active" : "gc4-util-btn"}
            >
              <PackageOpen size={14} aria-hidden="true" /> Packs
            </button>
            <button
              type="button"
              className="gc4-mobile-nav-toggle"
              data-testid="mobile-nav-toggle"
              aria-expanded={mobileNavOpen}
              aria-controls="gc4-grouped-nav"
              onClick={() => setMobileNavOpen((v) => !v)}
            >
              {mobileNavOpen ? <X size={15} aria-hidden="true" /> : <Menu size={15} aria-hidden="true" />}
              <span>{activeNav.label}</span>
            </button>
          </div>
        </div>

        <nav
          id="gc4-grouped-nav"
          className={`gc4-nav-rail${mobileNavOpen ? " is-open" : ""}`}
          aria-label="Primary routes"
        >
          {NAV_GROUPS.map((group) => (
            <div key={group.id} className="gc4-nav-group" role="group" aria-label={group.label}>
              <span className="gc4-nav-group-label" aria-hidden="true">{group.label}</span>
              <div className="gc4-nav-group-items">
                {group.items.map((entry) => (
                  <button
                    key={entry.key}
                    type="button"
                    className={view === entry.key ? "gc4-nav-item active" : "gc4-nav-item"}
                    onClick={() => handleSelectRoute(entry.key)}
                    aria-current={view === entry.key ? "page" : undefined}
                  >
                    {entry.icon} <span>{entry.label}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </header>

      {showPacks && (
        <div className="bi-drawer wa-no-print">
          <PacksPanel operator={operator} onOperator={setOperator} />
          <div className="gc4-drawer-settings" data-testid="drawer-settings">
            <span data-testid="app-version">G-C4 v3.7.0 (checkpoint-015)</span>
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
              className={motionEnabled ? "gc4-util-btn active" : "gc4-util-btn"}
              title="Toggle motion"
            >
              Motion: {motionEnabled ? "On" : "Off"}
            </button>
          </div>
        </div>
      )}

      <main className="bi-main">
        <div key={view} className="gc4-panel-enter">
        {view === "home" && (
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
        )}
        {view === "register" && (
          <Register
            initialOptions={drillOptions}
            initialItemId={drillItemId}
            autoSelectFirst={false}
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
        onMode={(m) => { if (m === "desk") navigate("register"); else navigate("home"); }}
        onRoute={(r) => navigate(r)}
        onOpsTab={setOpsTab}
        onFilterClass={(cls) => setDrillOptions({ shortfallClass: cls })}
        onTogglePacks={() => setPacksOpen((v) => !v)}
      />
    </div>
  );
}
