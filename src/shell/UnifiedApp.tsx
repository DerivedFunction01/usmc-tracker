/** G-C4 v3.28.0 (cp037-rc1) Unified Multi-Mode Ops Workspace Shell.
 * Strictly zero SQL - all data flows through src/core/ports/. */
import { Component, useEffect, useRef, useState, type ErrorInfo, type ReactNode } from "react";
import { Kbd } from "./HelpPopover";
import { AppHeader, Button, SegmentedControl, Badge, SectionTabs, ToolbarButton } from "../ui";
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
  useLocationTree,
  usePacks,
  type LocationTreeNode,
  type RegisterOptions,
  type ViewKey,
} from "../core/ports";
import { Register } from "../views/Register";
import { Place } from "../views/Place";
import { Plates } from "../views/Plates";
import { Sessions } from "../views/Sessions";
import { Identify } from "../views/Identify";
import { PacksPanel } from "../views/PacksPanel";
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
import { buildNodeExceptionMap, type MmpStatus, type MmpTask } from "../core/ports/facades/mmp";
import { WorkPackagesPanel } from "./wp/WorkPackagesPanel";
import starterMmpByPack from "virtual:pack-mmp-tasks";
import { normalizePackKey, packStorageKey, selectPackScopedData } from "../core/ports/facades/packScope";
import type { ThemePolarity } from "../core/ports/facades/theme";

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

function lookupRegisteredDisplayName(key: string): string | undefined {
  const reg = typeof __PACK_REGISTRY__ !== "undefined" && Array.isArray(__PACK_REGISTRY__) ? __PACK_REGISTRY__ : [];
  const norm = key.trim().toLowerCase().replace(/_/g, "-");
  const hit = reg.find((p) => p.pack_id.toLowerCase() === norm || p.mos_id.toLowerCase() === norm);
  return hit?.display_name;
}

function formatShellTitle(ready: boolean, population: string, displayName?: string): string {
  if (!ready) return "Inventory Tracker";
  const explicit = displayName?.trim();
  if (explicit) return explicit;
  const key = population.trim().toLowerCase();
  if (!key) return "Inventory Tracker";
  return lookupRegisteredDisplayName(key) ?? `${population.trim()} Tracker`;
}

class RouteErrorBoundary extends Component<
  { routeKey: string; children: ReactNode; onRecover: () => void },
  { error: Error | null }
> {
  state: { error: Error | null } = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    void error;
    void info;
  }

  componentDidUpdate(prevProps: { routeKey: string }) {
    if (prevProps.routeKey !== this.props.routeKey && this.state.error) {
      this.setState({ error: null });
    }
  }

  render() {
    if (this.state.error) {
      return (
        <section className="gc2-card gc4-error-boundary" role="alert" data-testid="route-error-boundary">
          <h2 className="wa-title">View could not render</h2>
          <p className="wa-sub">{this.state.error.message}</p>
          <Button
            variant="primary"
            onClick={() => {
              this.setState({ error: null });
              this.props.onRecover();
            }}
          >
            Return to Home
          </Button>
        </section>
      );
    }
    return this.props.children;
  }
}

const VALID_OPS_TABS: ReadonlySet<string> = new Set(["bi", "pivot", "heatmap", "horizon", "spatial", "media"]);

function readPersistedOpsTab(): OpsSubTab {
  if (typeof window === "undefined") return "bi";
  const st = window.history.state as { opsTab?: string } | null;
  if (st?.opsTab && VALID_OPS_TABS.has(st.opsTab)) return st.opsTab as OpsSubTab;
  const sp = new URLSearchParams(window.location.search);
  const qTab = sp.get("opsTab");
  if (qTab && VALID_OPS_TABS.has(qTab)) return qTab as OpsSubTab;
  const h = window.location.hash || "";
  const qIdx = h.indexOf("?");
  if (qIdx >= 0) {
    const hTab = new URLSearchParams(h.slice(qIdx + 1)).get("opsTab");
    if (hTab && VALID_OPS_TABS.has(hTab)) return hTab as OpsSubTab;
  }
  return "bi";
}

function readPersistedDrillOptions(): RegisterOptions | null {
  if (typeof window === "undefined") return null;
  const st = window.history.state as { drillOptions?: RegisterOptions | null } | null;
  return st?.drillOptions ?? null;
}

function flattenLocations(nodes: LocationTreeNode[]): Array<{ id: string; name: string }> {
  const out: Array<{ id: string; name: string }> = [];
  const walk = (arr: LocationTreeNode[]) => {
    for (const n of arr) {
      out.push({ id: n.id, name: n.name });
      if (n.children.length > 0) walk(n.children);
    }
  };
  walk(nodes);
  return out;
}

function readPersistedMmpTasks(packKey: string | null | undefined): MmpTask[] {
  const norm = normalizePackKey(packKey);
  if (!norm || norm === "none" || norm === "unloaded") return [];
  if (typeof window !== "undefined") {
    try {
      const raw = window.localStorage.getItem(packStorageKey(norm, "mmp-tasks-v1"));
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed as MmpTask[];
      }
    } catch {
      // ignore storage errors on restricted file:// origins
    }
  }
  const seeded = selectPackScopedData(
    (starterMmpByPack ?? {}) as Record<string, unknown[]>,
    norm
  );
  return Array.isArray(seeded) ? (seeded as MmpTask[]) : [];
}

function writePersistedMmpTasks(packKey: string | null | undefined, tasks: MmpTask[]): void {
  const norm = normalizePackKey(packKey);
  if (!norm || norm === "none" || norm === "unloaded") return;
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(packStorageKey(norm, "mmp-tasks-v1"), JSON.stringify(tasks));
  } catch {
    // ignore storage errors on restricted file:// origins
  }
}

export function UnifiedApp() {
  const { view, param, navigate } = useHashRoute();
  const packs = usePacks();
  const analytics = useAnalytics();
  const locationTree = useLocationTree(null);

  const [operator, setOperator] = useState("");
  const [opsTab, setOpsTab] = useState<OpsSubTab>(readPersistedOpsTab);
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
  const [drillOptions, setDrillOptions] = useState<RegisterOptions | null>(readPersistedDrillOptions);
  const [drillItemId, setDrillItemId] = useState<string | null>(null);
  const [chordPending, setChordPending] = useState(false);
  const [mmpTasks, setMmpTasks] = useState<MmpTask[]>([]);
  const [mmpSubView, setMmpSubView] = useState<"kanban" | "calendar">("kanban");
  const mmpRefDate = "2026-12-20";
  const mmpExceptions = buildNodeExceptionMap(mmpTasks, mmpRefDate);
  const chordTimerRef = useRef<number>(0);
  const packsBtnRef = useRef<HTMLButtonElement | null>(null);
  const packsDrawerRef = useRef<HTMLDivElement | null>(null);

  const shellTitle = formatShellTitle(packs.ready, packs.population, packs.manifest?.display_name);
  const activeNav = NAV_ITEMS.find((n) => n.key === view) ?? NAV_ITEMS[0];

  useEffect(() => {
    useInitStore();
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prev = (window.history.state && typeof window.history.state === "object") ? window.history.state : {};
    window.history.replaceState({ ...prev, opsTab, drillOptions }, "");
    try {
      const url = new URL(window.location.href);
      if (opsTab !== "bi") url.searchParams.set("opsTab", opsTab);
      else url.searchParams.delete("opsTab");
      window.history.replaceState({ ...prev, opsTab, drillOptions }, "", url.toString());
    } catch {
      // file:// fallback already updated history.state
    }
  }, [opsTab, drillOptions]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onPop = () => {
      setOpsTab(readPersistedOpsTab());
      setDrillOptions(readPersistedDrillOptions());
    };
    const onHash = () => {
      const h = window.location.hash || "";
      if (h === "#/home" || h === "#home" || h === "") {
        const sp = new URLSearchParams(window.location.search);
        if (sp.has("opsTab")) {
          sp.delete("opsTab");
          setOpsTab("bi");
          try {
            const url = new URL(window.location.href);
            url.searchParams.delete("opsTab");
            window.history.replaceState({ ...(window.history.state || {}), opsTab: "bi" }, "", url.toString());
          } catch {
            // file:// fallback
          }
        }
      }
    };
    window.addEventListener("popstate", onPop);
    window.addEventListener("hashchange", onHash);
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("hashchange", onHash);
    };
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

  const activePackStorageId = packs.activePackKey ?? (normalizePackKey(packs.population) || null);
  const mmpLoadedForRef = useRef<string | null>(null);

  // Restore pack_id-scoped drill board / MMP tasks and clear transient drill filters on pack switch
  useEffect(() => {
    setDrillOptions(null);
    setDrillItemId(null);
    if (!activePackStorageId) {
      mmpLoadedForRef.current = null;
      setMmpTasks([]);
      return;
    }
    const restored = readPersistedMmpTasks(activePackStorageId);
    mmpLoadedForRef.current = activePackStorageId;
    setMmpTasks(restored);
  }, [activePackStorageId]);

  // Persist drill board / MMP tasks cleanly per pack_id across reloads/closes
  useEffect(() => {
    if (!activePackStorageId) return;
    if (mmpLoadedForRef.current !== activePackStorageId) return;
    writePersistedMmpTasks(activePackStorageId, mmpTasks);
  }, [activePackStorageId, mmpTasks]);

  // Dismiss Packs drawer on Escape or outside click and return focus to trigger
  useEffect(() => {
    if (!packsOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setPacksOpen(false);
        packsBtnRef.current?.focus();
      }
    };
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        packsDrawerRef.current &&
        !packsDrawerRef.current.contains(target) &&
        packsBtnRef.current &&
        !packsBtnRef.current.contains(target)
      ) {
        setPacksOpen(false);
      }
    };
    window.addEventListener("keydown", onKey, true);
    window.addEventListener("mousedown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey, true);
      window.removeEventListener("mousedown", onDown);
    };
  }, [packsOpen]);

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
    <div
      className="bi-app"
      data-theme={polarity}
      data-motion={motionEnabled ? "on" : "off"}
      data-active-pack={packs.ready ? packs.population : (typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("pack") || "none" : "none")}
    >
      <AppHeader
        className="wa-no-print"
        brand={
          <>
            <h1 className="bi-title" data-testid="shell-title">{shellTitle}</h1>
            <span
              className="gc4-header-ver"
              data-testid="header-app-version"
              title="G-C4 Workspace"
            >
              v3.28.0 (cp037-rc1)
            </span>
            {chordPending && (
              <span
                className="gc4-chord-indicator"
                data-testid="chord-indicator"
                title="G chord: I Inventory, V Viewer, C Custody, T Triage, A Audit, O I/O"
              >
                G &rarr; <Kbd>I</Kbd><Kbd>V</Kbd><Kbd>C</Kbd><Kbd>T</Kbd><Kbd>A</Kbd><Kbd>O</Kbd>
              </span>
            )}
          </>
        }
        controls={
          <>
            <span className="cad-strip-item cad-pop-flat" data-testid="pack-status-pill">
              {packs.missingPackId
                ? `Missing pack: ${packs.missingPackId}`
                : packs.ready
                  ? `${packs.population} (${packs.itemCount.toLocaleString()} items)`
                  : "No pack mounted"}
            </span>
            <SegmentedControl<ThemePolarity>
              ariaLabel="Theme polarity"
              className="bi-polarity-group gc4-header-polarity"
              itemClassName="bi-polarity-btn"
              value={polarity}
              onChange={setPolarity}
              options={[
                { value: "light", label: "DAY", dataAttrs: { "data-header-polarity": "light" } },
                { value: "dark", label: "DUSK", dataAttrs: { "data-header-polarity": "dark" } },
                { value: "nvg", label: "NVG", dataAttrs: { "data-header-polarity": "nvg" } },
              ]}
            />
            <ToolbarButton
              className="gc4-util-btn"
              icon={Search}
              iconSize={16}
              onClick={() => setPaletteOpen(true)}
              label="Open command palette"
            >
              <span className="gc4-search-lbl-full">⌘K / Search</span><span className="gc4-search-lbl-compact">Search</span>
            </ToolbarButton>
            <ToolbarButton
              ref={packsBtnRef}
              icon={PackageOpen}
              iconSize={16}
              active={showPacks}
              onClick={() => setPacksOpen((v) => !v)}
              aria-expanded={showPacks}
              className={showPacks ? "gc4-util-btn active" : "gc4-util-btn"}
            >
              Packs
              {!packs.ready && (
                <Badge
                  tone="warn"
                  className="gc4-packs-offline-cue"
                >
                  <span className="gc4-packs-offline-dot" data-testid="packs-offline-cue" aria-label="Offline, no inventory pack loaded" />Offline
                </Badge>
              )}
            </ToolbarButton>
            <ToolbarButton
              className="gc4-mobile-nav-toggle"
              data-testid="mobile-nav-toggle"
              icon={mobileNavOpen ? X : Menu}
              iconSize={18}
              active={mobileNavOpen}
              aria-expanded={mobileNavOpen}
              aria-controls="gc4-grouped-nav"
              onClick={() => setMobileNavOpen((v) => !v)}
            >
              <span>{activeNav.label}</span>
            </ToolbarButton>
          </>
        }
        nav={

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
                  <Button
                    key={entry.key}
                    className={view === entry.key ? "gc4-nav-item active" : "gc4-nav-item"}
                    onClick={() => handleSelectRoute(entry.key)}
                    aria-current={view === entry.key ? "page" : undefined}
                  >
                    {entry.icon} <span>{entry.label}</span>
                  </Button>
                ))}
              </div>
            </div>
          ))}
        </nav>
        }
      />

      {showPacks && (
        <>
        <div className="bi-drawer-scrim wa-no-print" aria-hidden="true" onMouseDown={() => setPacksOpen(false)} onClick={() => setPacksOpen(false)} />
        <div ref={packsDrawerRef} className="bi-drawer wa-no-print" role="dialog" aria-label="Packs and workspace settings">
          {packs.availablePacks.length > 1 && (
            <section className="panel" data-testid="pack-switcher" aria-label="Switch active pack">
              <div className="row">
                {packs.availablePacks.map((p) => (
                  <Button
                    key={p.pack_id}
                    size="compact"
                    variant={packs.activePackKey === p.pack_id ? "primary" : "default"}
                    data-testid={`pack-switcher-btn-${p.pack_id}`}
                    aria-pressed={packs.activePackKey === p.pack_id}
                    onClick={() => void packs.switchPack(p.pack_id)}
                  >
                    {p.pack_id}
                  </Button>
                ))}
              </div>
            </section>
          )}
          <PacksPanel operator={operator} onOperator={setOperator} />
          <div className="gc4-drawer-settings" data-testid="drawer-settings">
            <span data-testid="app-version">G-C4 v3.28.0 (cp037-rc1)</span>
            <SegmentedControl<ThemePolarity>
              ariaLabel="Color polarity"
              className="bi-polarity-group gc4-drawer-polarity"
              itemClassName="bi-polarity-btn"
              value={polarity}
              onChange={setPolarity}
              options={[
                { value: "light", label: "DAY", dataAttrs: { "data-polarity": "light", "data-polarity-label": "DAY" } },
                { value: "dark", label: "DUSK", dataAttrs: { "data-polarity": "dark", "data-polarity-label": "DUSK" } },
                { value: "nvg", label: "NVG", dataAttrs: { "data-polarity": "nvg", "data-polarity-label": "NVG" } },
              ]}
            />
            <Button
              data-motion-toggle
              aria-pressed={motionEnabled}
              onClick={() => setMotionEnabled((v) => !v)}
              className={motionEnabled ? "gc4-util-btn active" : "gc4-util-btn"}
              title="Toggle motion"
            >
              Motion: {motionEnabled ? "On" : "Off"}
            </Button>
          </div>
        </div>
        </>
      )}

      <main className="bi-main">
        {packs.missingPackId ? (
          <section className="gc2-card gc4-error-boundary" role="alert" data-testid="missing-pack-state">
            <h2 className="wa-title">Requested pack not available</h2>
            <p className="wa-sub">
              Pack <code>{packs.missingPackId}</code> is not registered or mounted. Cross-pack fallback is disabled by policy.
            </p>
            {packs.availablePacks.length > 0 && (
              <div className="row" data-testid="missing-pack-switcher">
                {packs.availablePacks.map((p) => (
                  <Button
                    key={p.pack_id}
                    variant="primary"
                    data-testid={`switch-pack-${p.pack_id}`}
                    onClick={() => void packs.switchPack(p.pack_id)}
                  >
                    Open {p.display_name}
                  </Button>
                ))}
              </div>
            )}
          </section>
        ) : (
        <RouteErrorBoundary routeKey={`${view}:${analytics.packId ?? ""}`} onRecover={() => navigate("home")}>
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
              <SectionTabs
                ariaLabel="MMP views"
                className="mmp-sub-tabs"
                itemClassName="bi-nav-btn"
                activeItemClassName="active"
                activeId={mmpSubView}
                onSelect={(id) => setMmpSubView(id as "kanban" | "calendar")}
                tabs={[
                  { id: "kanban", label: "Kanban", icon: <KanbanSquare size={13} aria-hidden="true" />, testId: "mmp-tab-kanban" },
                  { id: "calendar", label: "Calendar", icon: <Calendar size={13} aria-hidden="true" />, testId: "mmp-tab-calendar" },
                ]}
              />
            </div>
            {mmpSubView === "kanban" ? (
              <MmpKanbanBoard
                tasks={mmpTasks}
                refDate={mmpRefDate}
                onMoveTask={(uid: string, nextStatus: MmpStatus, signOffInitials?: string) => {
                  setMmpTasks((prev) =>
                    prev.map((t) =>
                      t.task_uid === uid
                        ? { ...t, status: nextStatus, notes: signOffInitials ? `${t.notes ? t.notes + "; " : ""}Verified ${signOffInitials}` : t.notes }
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
            packId={analytics.packId}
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
        </RouteErrorBoundary>
        )}
      </main>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        packId={analytics.packId}
        items={analytics.items}
        locations={flattenLocations(locationTree.roots)}
        onOpenItem={(itemId) => handleDrillToRegister({}, itemId)}
        onOpenLocation={(locId) => navigate("place", locId)}
        onMode={(m) => { if (m === "desk") navigate("register"); else navigate("home"); }}
        onRoute={(r) => navigate(r)}
        onOpsTab={setOpsTab}
        onFilterClass={(cls) => setDrillOptions({ shortfallClass: cls })}
        onTogglePacks={() => setPacksOpen((v) => !v)}
      />
    </div>
  );
}
