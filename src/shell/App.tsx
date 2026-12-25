import { useEffect, useMemo, useRef, useState } from "react";
import { Menu, PackageOpen, Search } from "lucide-react";
import {
  Badge,
  Button,
  CommandPalette,
  DestinationNav,
  Drawer,
  Kbd,
  SegmentedControl,
  ToolbarButton,
  type PaletteHomeGroup,
  type PaletteProvider,
} from "../ui";
import {
  buildLocateRoute,
  locateLanding,
  useAnalytics,
  useCountSession,
  useHashRoute,
  useInitStore,
  useLocationTree,
  usePacks,
  usePlateDetail,
  type LocationTreeNode,
  type RegisterOptions,
  type ViewKey,
} from "../core/ports";
import {
  readPaletteHome,
  recordRecentSearch,
  recordRecentView,
  saveSearch,
  type PaletteHomeState,
} from "./paletteHome";
import { normalizePackKey } from "../core/ports/facades/packScope";
import { loadServedMmpTasks, saveServedMmpTasks, servedStateReachable } from "./servedState";
import type { ThemePolarity } from "../core/domain/themeTypes";
import type { MmpTask } from "../core/ports/facades/mmp";
import { destinationLabel, servedGroups } from "./destinations";
import { buildPaletteHomeGroups, buildPaletteProviders } from "./paletteProviders";
import { RouteErrorBoundary } from "./RouteErrorBoundary";
import { formatShellTitle } from "./shellTitle";
import {
  flattenLocations,
  readPersistedDrillOptions,
  readPersistedMmpTasks,
  writePersistedMmpTasks,
  type MmpServedStanding,
} from "./persistedState";
import { PacksDrawer } from "./PacksDrawer";
import { Home } from "../views/Home";
import { Register } from "../views/find/Register";
import { Place } from "../views/find/Place";
import { Plates } from "../views/find/Plates";
import { IdentifySheet } from "../views/find/Identify";
import { Identify } from "../views/find/Identify";
import { Sessions } from "../views/record/Sessions";
import { Media } from "../views/record/Media";
import { Readiness } from "../views/plan/Readiness";
import { Mmp } from "../views/plan/Mmp";
import { WorkPackages } from "../views/plan/WorkPackages";
import { Triage } from "../views/handoff/Triage";
import { Custody } from "../views/handoff/Custody";
import { PrintStudio } from "../views/handoff/PrintStudio";
import { IoWorkspace } from "../views/handoff/IoWorkspace";
import { AuditPacket } from "../views/audit/AuditPacket";
import { ModelInspect } from "../views/inspect/ModelInspect";

const MMP_REF_DATE = "2026-12-20";

const CHORD_ROUTES: Record<string, ViewKey> = {
  h: "home",
  r: "register",
  p: "place",
  l: "plates",
  i: "identify",
  s: "sessions",
  c: "custody",
  t: "triage",
  a: "audit",
  o: "io",
  m: "mmp",
  w: "wp",
  d: "readiness",
};

/** The composition root: route, pack and polarity wiring, the nav
 * forms, the packs drawer, the palette providers, the view switch.
 * Wiring only; surfaces live in src/views. */
export function App() {
  const { view, param, navigate } = useHashRoute();
  const packs = usePacks();
  const analytics = useAnalytics();
  const locationTree = useLocationTree(null);
  const plateDetail = usePlateDetail(null);
  const countSession = useCountSession(null);

  const [operator, setOperator] = useState("");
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
  const [navOpen, setNavOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteSeed, setPaletteSeed] = useState<string | undefined>(undefined);
  const [paletteHome, setPaletteHome] = useState<PaletteHomeState>(() => readPaletteHome(null));
  const [identifyOpen, setIdentifyOpen] = useState(false);
  const [drillOptions, setDrillOptions] = useState<RegisterOptions | null>(readPersistedDrillOptions);
  const [drillItemId, setDrillItemId] = useState<string | null>(null);
  const [chordPending, setChordPending] = useState(false);
  const [mmpTasks, setMmpTasks] = useState<MmpTask[]>([]);
  const chordTimerRef = useRef<number>(0);
  const mmpLoadedForRef = useRef<string | null>(null);
  const mmpServedRef = useRef<MmpServedStanding | null>(null);

  const shellTitle = formatShellTitle(packs.ready, packs.population, packs.manifest?.display_name);
  const activePackStorageId = packs.activePackKey ?? (normalizePackKey(packs.population) || null);

  // Served values standing on the nav rows, read from the ports the
  // shell already holds: a row with no served value stands bare.
  const flatLocations = useMemo(
    () => flattenLocations(locationTree.roots),
    [locationTree.roots],
  );

  const navValues = useMemo<Record<string, string>>(() => {
    const values: Record<string, string> = {};
    if (analytics.baseline.shortfalls > 0) values.home = String(analytics.baseline.shortfalls);
    if (analytics.baseline.totalItems > 0)
      values.register = analytics.baseline.totalItems.toLocaleString();
    const flatCount = flatLocations.length;
    if (flatCount > 0) values.place = String(flatCount);
    if (plateDetail.plates.length > 0) values.plates = String(plateDetail.plates.length);
    if (countSession.sessions.length > 0) values.sessions = String(countSession.sessions.length);
    return values;
  }, [analytics.baseline, flatLocations, plateDetail.plates, countSession.sessions]);
  const groups = useMemo(() => servedGroups(navValues), [navValues]);

  useEffect(() => {
    setPaletteHome(readPaletteHome(activePackStorageId));
  }, [activePackStorageId]);

  useEffect(() => {
    useInitStore();
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prev =
      window.history.state && typeof window.history.state === "object" ? window.history.state : {};
    window.history.replaceState({ ...prev, drillOptions }, "");
  }, [drillOptions]);

  useEffect(() => {
    const onPop = () => setDrillOptions(readPersistedDrillOptions());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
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

  useEffect(() => {
    setDrillOptions(null);
    setDrillItemId(null);
    if (!activePackStorageId) {
      mmpLoadedForRef.current = null;
      mmpServedRef.current = null;
      setMmpTasks([]);
      return;
    }
    const restored = readPersistedMmpTasks(activePackStorageId);
    mmpLoadedForRef.current = activePackStorageId;
    mmpServedRef.current = null;
    setMmpTasks(restored);
    if (servedStateReachable()) {
      const packId = activePackStorageId;
      void loadServedMmpTasks(packId).then((served) => {
        // A pack switch mid-flight retires this load: only the
        // standing pack's served doc is adopted.
        if (mmpLoadedForRef.current !== packId) return;
        if (!served) return;
        mmpServedRef.current = {
          packId,
          baseHash: served.baseHash,
          doc: served.doc,
          json: served.tasks ? JSON.stringify(served.tasks) : "",
        };
        if (served.tasks) setMmpTasks(served.tasks);
      });
    }
  }, [activePackStorageId]);

  useEffect(() => {
    if (!activePackStorageId) return;
    if (mmpLoadedForRef.current !== activePackStorageId) return;
    writePersistedMmpTasks(activePackStorageId, mmpTasks);
    const served = mmpServedRef.current;
    if (served && served.packId === activePackStorageId) {
      const json = JSON.stringify(mmpTasks);
      if (json !== served.json) {
        served.json = json;
        void saveServedMmpTasks(activePackStorageId, mmpTasks, served.baseHash, served.doc).then(
          (hash) => {
            if (mmpServedRef.current !== served) return;
            if (hash) {
              served.baseHash = hash;
            } else {
              // The write did not stand (a read-only deployment
              // or a lost race): the local store keeps the
              // board, and the next edit retries the push.
              served.json = "";
            }
          }
        );
      }
    }
  }, [activePackStorageId, mmpTasks]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT")) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen(true);
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "/") {
        e.preventDefault();
        setPaletteOpen(true);
        return;
      }
      if (e.key.toLowerCase() === "g" && !chordPending) {
        setChordPending(true);
        window.clearTimeout(chordTimerRef.current);
        chordTimerRef.current = window.setTimeout(() => setChordPending(false), 900);
        return;
      }
      if (chordPending) {
        const target = CHORD_ROUTES[e.key.toLowerCase()];
        setChordPending(false);
        if (target) {
          e.preventDefault();
          navigate(target);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [chordPending, navigate]);

  const drillToRegister = (options: RegisterOptions | null, itemId?: string | null) => {
    setDrillOptions(options);
    setDrillItemId(itemId ?? null);
    navigate("register");
  };

  const openPlateAtItem = (plateId: string, itemId?: string) => {
    navigate("plates", itemId ? `${plateId}:${itemId}` : plateId);
  };

  const openMediaEntity = (entityKind: string, entityId: string, plateItemId?: string) => {
    if (entityKind === "item") drillToRegister({}, entityId);
    else if (entityKind === "plate") openPlateAtItem(entityId, plateItemId);
    else if (entityKind === "location") navigate("place", entityId);
  };

  // The locate deep link resolves onto the surface that honours its
  // kind, so a copied link lands inside the record it names. A link
  // naming another registered pack switches the pack first and lands
  // on the honouring destination; a link for an unmounted pack or an
  // unhonoured kind lands on Home rather than mislanding.
  useEffect(() => {
    if (view !== "locate" || !param) return;
    const hash = `#/${param}`;
    const landing = locateLanding(hash);
    if (!landing) {
      navigate("home");
      return;
    }
    const routePack = normalizePackKey(landing.route.pack);
    const mounted =
      routePack !== "" &&
      (routePack === normalizePackKey(packs.population) || routePack === activePackStorageId);
    if (!mounted) {
      const registered = packs.availablePacks.some(
        (p) => normalizePackKey(p.pack_id) === routePack,
      );
      if (registered && routePack) {
        void packs.switchPack(landing.route.pack);
        navigate(landing.view);
      } else {
        navigate("home");
      }
      return;
    }
    const label =
      landing.view === "register"
        ? (analytics.items.find((it) => it.id === landing.param)?.label ?? landing.param)
        : landing.view === "plates"
          ? String(
              plateDetail.plates.find((p) => String(p.id) === landing.param)?.system ??
                landing.param,
            )
          : landing.param;
    setPaletteHome(
      recordRecentView(
        activePackStorageId,
        { label, type: landing.route.kind, hash },
        Date.now(),
      ),
    );
    if (landing.view === "register") {
      drillToRegister({}, landing.param);
    } else {
      navigate(landing.view, landing.param);
    }
  }, [view, param]);

  const paletteProviders: PaletteProvider[] = useMemo(
    () =>
      buildPaletteProviders({
        groups,
        items: analytics.items,
        plates: plateDetail.plates,
        sessions: countSession.sessions,
        flatLocations,
        routePack: activePackStorageId ?? packs.population,
        navigate,
        onOpenPacks: () => setPacksOpen(true),
        onOpenIdentify: () => setIdentifyOpen(true),
      }),
    [
      groups,
      analytics.items,
      flatLocations,
      plateDetail.plates,
      countSession.sessions,
      activePackStorageId,
      packs.population,
      navigate,
    ],
  );

  const paletteHomeGroups: PaletteHomeGroup[] = useMemo(
    () => buildPaletteHomeGroups(paletteHome, setPaletteSeed),
    [paletteHome],
  );

  const navTo = (key: string) => {
    navigate(key as ViewKey);
    setNavOpen(false);
  };

  return (
    <div className="ui-shell">
      <header className="ui-app-topbar">
        <Button
          variant="ghost"
          className="ui-app-navtoggle"
          aria-label={`Menu, current destination ${destinationLabel(view)}`}
          aria-expanded={navOpen}
          onClick={() => setNavOpen((v) => !v)}
        >
          <Menu size={16} aria-hidden="true" />
        </Button>
        <span className="ui-app-pack">{shellTitle}</span>
        <span className="ui-muted" data-testid="pack-status-pill">
          {packs.missingPackId
            ? `Missing pack: ${packs.missingPackId}`
            : packs.ready
              ? `${packs.population} (${packs.itemCount.toLocaleString()} items)`
              : "No pack mounted"}
        </span>
        {chordPending && (
          <span data-testid="chord-indicator" title="G chord: H Home, R Register, P Place, L Plates, I Identify, S Sessions, C Custody, T Triage, A Audit, O I/O, M MMP, W Work Packages, D Readiness">
            G <Kbd>R</Kbd>
            <Kbd>P</Kbd>
            <Kbd>C</Kbd>
            <Kbd>T</Kbd>
            <Kbd>A</Kbd>
            <Kbd>O</Kbd>
          </span>
        )}
        <span className="ui-filterbar-actions">
          <SegmentedControl<ThemePolarity>
            ariaLabel="Theme polarity"
            value={polarity}
            onChange={setPolarity}
            options={[
              { value: "light", label: "DAY", dataAttrs: { "data-header-polarity": "light" } },
              { value: "dark", label: "DUSK", dataAttrs: { "data-header-polarity": "dark" } },
              { value: "nvg", label: "NVG", dataAttrs: { "data-header-polarity": "nvg" } },
            ]}
          />
          <ToolbarButton icon={Search} iconSize={16} onClick={() => setPaletteOpen(true)} label="Open command palette">
            <span>Search</span>
          </ToolbarButton>
          <ToolbarButton
            icon={PackageOpen}
            iconSize={16}
            active={packsOpen}
            onClick={() => setPacksOpen((v) => !v)}
            aria-expanded={packsOpen}
          >
            Packs
            {!packs.ready && (
              <Badge tone="warn">
                <span data-testid="packs-offline-cue" aria-label="Offline, no inventory pack loaded" />
                Offline
              </Badge>
            )}
          </ToolbarButton>
        </span>
      </header>

      <div className="ui-app-body">
        <aside className="ui-app-rail">
          <DestinationNav groups={groups} activeKey={view} onNavigate={navTo} ariaLabel="Destinations" />
        </aside>
        <main className="ui-app-main">
          {packs.missingPackId ? (
            <section role="alert" data-testid="missing-pack-state">
              <h2 className="ui-view-title">Requested pack not available</h2>
              <p className="ui-muted">
                Pack <code>{packs.missingPackId}</code> is not registered or mounted. Cross-pack
                fallback is disabled by policy.
              </p>
              {packs.availablePacks.length > 0 && (
                <div className="ui-form-row" data-testid="missing-pack-switcher">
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
          <RouteErrorBoundary routeKey={view} onRecover={() => navigate("home")}>
            {view === "home" && <Home packName={shellTitle} groups={groups} onNavigate={navigate} />}
            {view === "register" && (
              <Register
                initialOptions={drillOptions}
                initialItemId={drillItemId}
                onClearExternalFilter={() => setDrillOptions(null)}
                onNavigate={navigate}
                operator={operator}
              />
            )}
            {view === "place" && (
              <Place
                selectedNodeId={param}
                onSelectNode={(id) => navigate("place", id)}
                operator={operator}
                onOpenSession={(id) => navigate("sessions", id)}
              />
            )}
            {view === "plates" && (
              <Plates
                selectedPlateId={param}
                onSelectPlate={(id) => navigate("plates", id)}
                onOpenSource={(assetId) => navigate("media", assetId)}
                operator={operator}
                onOpenSession={(id) => navigate("sessions", id)}
              />
            )}
            {view === "sessions" && (
              <Sessions
                operator={operator}
                selectedSessionId={param}
                onSelectSession={(id) => navigate("sessions", id)}
              />
            )}
            {view === "identify" && (
              <Identify
                onOpenPlace={(locationId) => navigate("place", locationId)}
                onJoinSession={(sessionId) => navigate("sessions", sessionId)}
                onOpenPlate={openPlateAtItem}
              />
            )}
            {view === "triage" && <Triage onNavigate={navigate} />}
            {view === "audit" && <AuditPacket onNavigate={navigate} />}
            {view === "custody" && <Custody />}
            {view === "print-studio" && <PrintStudio onNavigate={navigate} />}
            {view === "media" && (
              <Media population={analytics.population} initialAssetId={param} onOpenEntity={openMediaEntity} />
            )}
            {view === "io" && <IoWorkspace operator={operator} />}
            {view === "mmp" && (
              <Mmp tasks={mmpTasks} refDate={MMP_REF_DATE} onTasksChange={setMmpTasks} onNavigate={navigate} />
            )}
            {view === "wp" && (
              <WorkPackages
                packId={analytics.packId}
                refDate={MMP_REF_DATE}
                existingMmpTasks={mmpTasks}
                onSpawnMmpTasks={(added) => setMmpTasks((prev) => [...prev, ...added])}
                onNavigate={navigate}
              />
            )}
            {view === "readiness" && (
              <Readiness
                onNavigate={(target, targetParam, options) => {
                  if (options !== undefined) setDrillOptions(options);
                  navigate(target, targetParam);
                }}
              />
            )}
            {view === "inspect" && (
              <ModelInspect
                itemId={param}
                population={analytics.population}
                polarity={polarity}
                onNavigate={navigate}
              />
            )}
          </RouteErrorBoundary>
          )}
        </main>
      </div>

      <Drawer open={navOpen} onClose={() => setNavOpen(false)} title="Destinations">
        <DestinationNav groups={groups} activeKey={view} onNavigate={navTo} ariaLabel="Destinations" />
        <div className="ui-form-grid">
          <span className="ui-muted" data-testid="app-version">
            G-C4 v3.32.0 (cp043-rc1)
          </span>
          <SegmentedControl<ThemePolarity>
            ariaLabel="Color polarity"
            value={polarity}
            onChange={setPolarity}
            options={[
              { value: "light", label: "DAY" },
              { value: "dark", label: "DUSK" },
              { value: "nvg", label: "NVG" },
            ]}
          />
          <Button
            variant="ghost"
            size="compact"
            onClick={() => setMotionEnabled((v) => !v)}
            aria-pressed={motionEnabled}
          >
            Motion {motionEnabled ? "on" : "off"}
          </Button>
        </div>
      </Drawer>

      <PacksDrawer
        open={packsOpen}
        onClose={() => setPacksOpen(false)}
        operator={operator}
        onOperator={setOperator}
      />
      <IdentifySheet
        open={identifyOpen}
        onClose={() => setIdentifyOpen(false)}
        onOpenPlace={(locationId) => navigate("place", locationId)}
        onJoinSession={(sessionId) => navigate("sessions", sessionId)}
        onOpenPlate={openPlateAtItem}
      />
      <CommandPalette
        open={paletteOpen}
        onClose={() => {
          setPaletteOpen(false);
          setPaletteSeed(undefined);
        }}
        providers={paletteProviders}
        homeGroups={paletteHomeGroups}
        seedQuery={paletteSeed}
        onSaveSearch={(q) => setPaletteHome(saveSearch(activePackStorageId, q, Date.now()))}
        onRun={(entry, rawQuery) => {
          const text = rawQuery.trimStart().startsWith(">")
            ? ""
            : rawQuery.trim();
          if (text && entry.type !== "Act") {
            setPaletteHome(recordRecentSearch(activePackStorageId, text, Date.now()));
          }
          if (entry.type === "Destination") {
            setPaletteHome(
              recordRecentView(
                activePackStorageId,
                { label: entry.name, type: "Destination", hash: `#/${entry.id}` },
                Date.now(),
              ),
            );
          }
        }}
      />
    </div>
  );
}
