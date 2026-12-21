/** G-C4 v1.3 Unified Ops Workspace Shell (Full Wave A A1-A4+A6 + media_mappings + spatial-overlay).
 * Strictly zero SQL — all data flows through src/core/ports/. */
import { useEffect, useRef, useState } from "react";
import { Kbd } from "./HelpPopover";
import {
  ArrowLeftRight,
  ArrowUpDown,
  BarChart3,
  BookOpen,
  Calendar,
  CalendarDays,
  ChevronDown,
  ClipboardCheck,
  ClipboardList,
  Crosshair,
  FileCheck2,
  Images,
  Inbox,
  Layers,
  LayoutGrid,
  ListTree,
  MapPin,
  KanbanSquare,
  Menu,
  PackageOpen,
  PenLine,
  Scale,
  ScanLine,
  ScrollText,
  Settings,
  ShieldCheck,
  Boxes,
  Printer,
  Search,
  Wrench,
} from "lucide-react";
import {
  useAnalytics,
  useHashRoute,
  useInitStore,
  useNavCounts,
  usePacks,
  populationDisplayName,
  type NavExceptionCounts,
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

/** The grouped destination model (home-defect register,
 * Lane B, Class N cure): destinations grouped by the
 * operator's work (the personas' loops: find, record,
 * decide, plan, hand off, audit), one icon per destination
 * and no icon serving two, each row carrying the served
 * count or exception badge its surface serves (Steam P1,
 * P3, P4). A badge renders only while its standing is
 * positive. Audit Packet and Audit Programme are distinct
 * destinations and carry their acts' own names: the packet
 * is one audit's record set; the programme is the standing
 * audit schedule over the register. */
interface NavDest {
  key: ViewKey;
  label: string;
  icon: React.ReactNode;
  count?: number;
  badge?: number;
  badgeNoun?: string;
}

interface NavGroup {
  label: string | null;
  items: NavDest[];
}

interface NavStandings {
  packReady: boolean;
  itemCount: number;
  shortfalls: number;
  unlocated: number;
  exceptions: NavExceptionCounts;
  mmpExceptions: number;
}

function buildNavGroups(s: NavStandings): NavGroup[] {
  return [
    {
      label: null,
      items: [
        { key: "home", label: "Home", icon: <BarChart3 size={15} />, badge: s.packReady ? s.shortfalls : 0, badgeNoun: "shortfalls standing" },
      ],
    },
    {
      label: "Find",
      items: [
        { key: "register", label: "Register", icon: <BookOpen size={15} />, count: s.packReady ? s.itemCount : undefined },
        { key: "place", label: "Place", icon: <MapPin size={15} />, badge: s.packReady ? s.unlocated : 0, badgeNoun: "items unlocated" },
        { key: "plates", label: "Plates", icon: <Layers size={15} /> },
        { key: "identify", label: "Identify", icon: <Search size={15} /> },
        { key: "media", label: "Media", icon: <Images size={15} /> },
      ],
    },
    {
      label: "Record",
      items: [
        { key: "sessions", label: "Sessions", icon: <ClipboardList size={15} /> },
        { key: "events", label: "Events", icon: <CalendarDays size={15} />, badge: s.exceptions.events, badgeNoun: "requirements blocked" },
        { key: "scan", label: "Scan", icon: <ScanLine size={15} />, badge: s.exceptions.scan, badgeNoun: "found-item captures standing" },
        { key: "intake", label: "Intake", icon: <PenLine size={15} />, badge: s.exceptions.intake, badgeNoun: "proposals undecided" },
      ],
    },
    {
      label: "Decide",
      items: [
        { key: "tribunal", label: "Tribunal", icon: <Scale size={15} />, badge: s.exceptions.tribunal, badgeNoun: "counted lines undispositioned" },
        { key: "closeout", label: "Closeout", icon: <ClipboardCheck size={15} />, badge: s.exceptions.closeout, badgeNoun: "closeouts blocked" },
        { key: "targets", label: "Targets", icon: <Crosshair size={15} /> },
      ],
    },
    {
      label: "Plan",
      items: [
        { key: "priority-matrix", label: "Priority Matrix", icon: <LayoutGrid size={15} /> },
        { key: "loadout", label: "Loadout", icon: <PackageOpen size={15} /> },
        { key: "guardrails", label: "Guardrails", icon: <ShieldCheck size={15} />, badge: s.exceptions.guardrails, badgeNoun: "entries standing open" },
        { key: "logic-form", label: "Logic Form", icon: <ListTree size={15} /> },
        { key: "mmp", label: "MMP", icon: <KanbanSquare size={15} />, badge: s.mmpExceptions, badgeNoun: "exception links standing" },
        { key: "wp", label: "Work Pkgs", icon: <Boxes size={15} /> },
      ],
    },
    {
      label: "Hand Off",
      items: [
        { key: "custody", label: "Custody", icon: <ArrowLeftRight size={15} /> },
        { key: "bench", label: "Bench", icon: <Wrench size={15} /> },
        { key: "triage", label: "Triage", icon: <Inbox size={15} /> },
        { key: "print-studio", label: "Print", icon: <Printer size={15} /> },
        { key: "io", label: "I/O", icon: <ArrowUpDown size={15} /> },
      ],
    },
    {
      label: "Audit",
      items: [
        { key: "audit", label: "Audit Packet", icon: <FileCheck2 size={15} /> },
        { key: "audit-programme", label: "Audit Programme", icon: <ScrollText size={15} /> },
      ],
    },
  ];
}

const POLARITY_ORDER: ThemePolarity[] = ["light", "dark", "nvg"];
const POLARITY_LABEL: Record<ThemePolarity, string> = { light: "DAY", dark: "DUSK", nvg: "NVG" };

/** The grouped destination model rendered as a list
 * (home-defect register, Lane E, N6): the rail on desktop
 * and the phone drawer's list are this one component, so
 * the model has one form at every width. Groups stand
 * open with their headings on the face; each destination
 * is a list row carrying its icon, its served count, and
 * its exception badge as text on the row; the selected
 * destination is stated by the row's state. At no width
 * does the model render as a chip strip, scrolling or
 * wrapped. */
function NavList({ groups, view, onGo }: {
  groups: NavGroup[];
  view: ViewKey;
  onGo: (entry: NavDest) => void;
}) {
  return (
    <>
      {groups.map((group) => (
        <div
          key={group.label ?? "overview"}
          className="gc4-rail-group"
          role="group"
          aria-label={group.label ?? undefined}
        >
          {group.label && <div className="gc4-rail-group-label">{group.label}</div>}
          <ul className="gc4-rail-items">
            {group.items.map((entry) => (
              <li key={entry.key}>
                <button
                  type="button"
                  className={view === entry.key ? "gc4-rail-row active" : "gc4-rail-row"}
                  onClick={() => onGo(entry)}
                  aria-current={view === entry.key ? "page" : undefined}
                >
                  <span className="gc4-rail-icon">{entry.icon}</span>
                  <span className="gc4-rail-label">{entry.label}</span>
                  {entry.count !== undefined && (
                    <span className="gc4-rail-count">{entry.count.toLocaleString()}</span>
                  )}
                  {entry.badge !== undefined && entry.badge > 0 && (
                    <span
                      className="gc4-rail-badge"
                      aria-label={`${entry.badge} ${entry.badgeNoun ?? "standing exceptions"}`}
                    >
                      {entry.badge}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}

/** The search control's shortcut hint is served only where the platform
 * has the key it names: Mac serves ⌘K, Windows serves Ctrl+K, touch and
 * other platforms serve no hint. */
function searchShortcutHint(): string | null {
  if (typeof navigator === "undefined") return null;
  const platform = `${navigator.platform || ""} ${navigator.userAgent || ""}`;
  if (/Mac|iPhone|iPad/.test(platform)) return "⌘K";
  if (/Win/.test(platform)) return "Ctrl+K";
  return null;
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
  // Motion is governed by the OS preference (and the ?motion=off driver
  // parameter); there is no shell toggle. The stylesheet's own
  // prefers-reduced-motion block applies the same standing.
  const [motionEnabled] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    if (new URLSearchParams(window.location.search).get("motion") === "off") return false;
    return !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  });
  const [packsOpen, setPacksOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [drillOptions, setDrillOptions] = useState<RegisterOptions | null>(null);
  const [drillItemId, setDrillItemId] = useState<string | null>(null);
  const [chordPending, setChordPending] = useState(false);
  const [mmpTasks, setMmpTasks] = useState<MmpTask[]>(INITIAL_MMP_TASKS);
  const [mmpSubView, setMmpSubView] = useState<"kanban" | "calendar">("kanban");
  const mmpRefDate = "2026-12-20";
  const mmpExceptions = buildNodeExceptionMap(mmpTasks, mmpRefDate);
  const navPopulation = packs.population === "motor-transport" ? "motor_t" : "eaf";
  const navExceptions = useNavCounts(navPopulation, view);
  const navGroups = buildNavGroups({
    packReady: packs.ready,
    itemCount: packs.itemCount,
    shortfalls: analytics.baseline.shortfalls,
    unlocated: analytics.baseline.unlocated,
    exceptions: navExceptions,
    mmpExceptions: Array.from(mmpExceptions.values()).reduce((a, b) => a + b.overdue + b.hold, 0),
  });
  const chordTimerRef = useRef<number>(0);

  // The identity line is served from the loaded pack's
  // identity in the pack's own terms (home-defect register,
  // the identity line): the population's name ahead of the
  // application's name. No pack stands: the neutral
  // application name alone, naming no population.
  const appTitle = packs.ready && packs.population
    ? `${populationDisplayName(packs.population)} Inventory Tracker`
    : "Inventory Tracker";
  const currentDest = navGroups.flatMap((g) => g.items).find((e) => e.key === view);

  useEffect(() => {
    document.title = appTitle;
  }, [appTitle]);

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

  const handleDrillToRegister = (opts: RegisterOptions, itemId: string | null = null) => {
    setDrillOptions(opts);
    setDrillItemId(itemId);
    navigate("register");
  };

  const handleDrillToPlate = (plateId: string) => {
    navigate("plates", plateId);
  };

  const goDest = (entry: NavDest) => {
    if (entry.key !== "register") setDrillItemId(null);
    setNavOpen(false);
    navigate(entry.key);
  };

  const togglePacks = () => {
    setSettingsOpen(false);
    setPacksOpen((v) => !v);
  };

  const toggleSettings = () => {
    setPacksOpen(false);
    setSettingsOpen((v) => !v);
  };

  return (
    <div className="bi-app" data-theme={polarity} data-motion={motionEnabled ? "on" : "off"}>
      <header className="bi-header wa-no-print">
        <div className="bi-header-top">
          <div className="bi-brand">
            <div>
              <h1 className="bi-title">{appTitle}</h1>
              {chordPending && <span className="gc4-chord-indicator" data-testid="chord-indicator" title="G chord: I Inventory, V Viewer, C Custody, T Triage, A Audit, O I/O">G → <Kbd>I</Kbd><Kbd>V</Kbd><Kbd>C</Kbd><Kbd>T</Kbd><Kbd>A</Kbd><Kbd>O</Kbd></span>}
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
              <Search size={15} /> Search{searchShortcutHint() ? ` (${searchShortcutHint()})` : ""}
            </button>
            <button
              type="button"
              onClick={togglePacks}
              aria-expanded={showPacks}
              className="bi-nav-btn"
            >
              <PackageOpen size={15} /> Packs
            </button>
            <button
              type="button"
              onClick={toggleSettings}
              aria-expanded={settingsOpen}
              aria-label="Settings"
              className="bi-nav-btn"
            >
              <Settings size={15} /> Settings
            </button>
          </div>
        </div>

        <div className="gc4-nav-bar">
          <button
            type="button"
            className="gc4-nav-bar-btn"
            onClick={() => setNavOpen((v) => !v)}
            aria-expanded={navOpen}
            aria-label={`Navigation: ${currentDest?.label ?? ""}. Activate to open the destination list.`}
          >
            <Menu size={15} />
            <span className="gc4-nav-bar-current">{currentDest?.icon} {currentDest?.label}</span>
            <ChevronDown size={15} />
          </button>
        </div>
      </header>

      {showPacks && (
        <div className="bi-drawer wa-no-print">
          <PacksPanel operator={operator} onOperator={setOperator} />
        </div>
      )}

      {settingsOpen && (
        <div className="bi-drawer wa-no-print">
          <div className="gc4-settings">
            <span className="gc4-settings-label" id="gc4-polarity-label">Polarity</span>
            <div className="gc4-settings-seg" role="radiogroup" aria-labelledby="gc4-polarity-label">
              {POLARITY_ORDER.map((p) => (
                <button
                  key={p}
                  type="button"
                  role="radio"
                  aria-checked={polarity === p}
                  data-polarity={p}
                  data-polarity-label={POLARITY_LABEL[p]}
                  className={polarity === p ? "gc4-settings-seg-btn active" : "gc4-settings-seg-btn"}
                  onClick={() => setPolarity(p)}
                >
                  {POLARITY_LABEL[p]}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="gc4-shell-frame">
        <nav className="gc4-rail wa-no-print" aria-label="Primary routes">
          <NavList groups={navGroups} view={view} onGo={goDest} />
        </nav>
        {navOpen && (
          <nav className="gc4-nav-drawer wa-no-print" aria-label="Primary routes">
            <NavList groups={navGroups} view={view} onGo={goDest} />
          </nav>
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
      </div>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        packId={analytics.packId}
        onRoute={(r) => navigate(r)}
        onOpsTab={setOpsTab}
        onFilterClass={(cls) => setDrillOptions({ shortfallClass: cls })}
        onTogglePacks={togglePacks}
      />
    </div>
  );
}
