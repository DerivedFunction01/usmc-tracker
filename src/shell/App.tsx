import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Menu, Search } from "lucide-react";
import {
  Badge,
  Button,
  CommandPalette,
  DestinationNav,
  Drawer,
  IconButton,
  ToolbarButton,
  type PaletteHomeGroup,
  type PaletteProvider,
} from "../ui";
import {
  buildLocateRoute,
  foldSeedForHash,
  locateLanding,
  useAnalytics,
  useCountSession,
  useHashRoute,
  useInitStore,
  useLocationTree,
  usePacks,
  usePlateDetail,
  type LocationTreeNode,
  type RegisterFoldSeed,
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
import {
  loadServedMmpTasks,
  saveOperatorWriteToken,
  saveServedMmpTasks,
  servedStateReachable,
} from "./servedState";
import type { ThemePolarity } from "../core/domain/themeTypes";
import type { MmpTask } from "../core/ports/facades/mmp";
import { DESTINATION_LANDINGS, destinationForView, destinationLabel, servedGroups } from "./destinations";
import { SHELL_CHORDS } from "./keyboardModel";
import { buildPaletteHomeGroups, buildPaletteProviders } from "./paletteProviders";
import { RouteErrorBoundary } from "./RouteErrorBoundary";
import { formatShellTitle } from "./shellTitle";
import {
  flattenLocations,
  hasStoredMmpTasks,
  loadStarterMmpTasks,
  readPersistedDrillOptions,
  readPersistedMmpTasks,
  writePersistedMmpTasks,
  type MmpServedStanding,
} from "./persistedState";
import { PacksDrawer } from "./PacksDrawer";

// Destination views load per destination: in the folder form's
// split build each stands in its own chunk beside index.html, and
// in the single-file builds the same boundaries fold back into the
// one bundle, so every form carries the same destinations.
const Settings = lazy(() => import("../views/Settings").then((m) => ({ default: m.Settings })));
const Register = lazy(() => import("../views/find/Register").then((m) => ({ default: m.Register })));
const Place = lazy(() => import("../views/find/Place").then((m) => ({ default: m.Place })));
const IdentifySheet = lazy(() => import("../views/find/Identify").then((m) => ({ default: m.IdentifySheet })));
const Sessions = lazy(() => import("../views/record/Sessions").then((m) => ({ default: m.Sessions })));
const Readiness = lazy(() => import("../views/plan/Readiness").then((m) => ({ default: m.Readiness })));
const Mmp = lazy(() => import("../views/plan/Mmp").then((m) => ({ default: m.Mmp })));
const WorkPackages = lazy(() => import("../views/plan/WorkPackages").then((m) => ({ default: m.WorkPackages })));
const Triage = lazy(() => import("../views/handoff/Triage").then((m) => ({ default: m.Triage })));
const Custody = lazy(() => import("../views/handoff/Custody").then((m) => ({ default: m.Custody })));
const PrintStudio = lazy(() => import("../views/handoff/PrintStudio").then((m) => ({ default: m.PrintStudio })));
const IoWorkspace = lazy(() => import("../views/handoff/IoWorkspace").then((m) => ({ default: m.IoWorkspace })));
const AuditPacket = lazy(() => import("../views/audit/AuditPacket").then((m) => ({ default: m.AuditPacket })));

const MMP_REF_DATE = "2026-12-20";

const CHORD_ROUTES: Record<string, ViewKey> = Object.fromEntries(
  Object.entries(SHELL_CHORDS).map(([key, chord]) => [key, chord.view]),
);

function useBelowDesktop(): boolean {
  const [below, setBelow] = useState<boolean>(
    () => typeof window !== "undefined" && window.innerWidth < 1280,
  );
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1279px)");
    const onChange = () => setBelow(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return below;
}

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
  const [settingsOpen, setSettingsOpen] = useState(false);
  // A board write refused for the operator write token (a guarded
  // deployment's 403) raises the solicitation on the board surface
  // itself, at the act that needs the token; it clears when a
  // write stands.
  const [boardWriteGate, setBoardWriteGate] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  // The nav forms follow the design's split (flow-navigation
  // design §3.3): the rail stands at desktop widths and the
  // drawer form stands only below them, so the toggle and the
  // drawer render only in the below-desktop mode the rail's own
  // CSS boundary derives.
  const belowDesktop = useBelowDesktop();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteSeed, setPaletteSeed] = useState<string | undefined>(undefined);
  const [paletteHome, setPaletteHome] = useState<PaletteHomeState>(() => readPaletteHome(null));
  const [identifyOpen, setIdentifyOpen] = useState(false);
  const [drillOptions, setDrillOptions] = useState<RegisterOptions | null>(readPersistedDrillOptions);
  const [drillItemId, setDrillItemId] = useState<string | null>(null);
  // The Register fold seed: an act outside the destination (a
  // retired hash, a locate link, a depicted entity) names the
  // standing, segment, plate, or asset the destination opens on.
  const [registerFold, setRegisterFold] = useState<
    (RegisterFoldSeed & { plateParam?: string | null; assetId?: string | null; nonce: number }) | null
  >(null);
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
    if (analytics.baseline.totalItems > 0)
      values.register = analytics.baseline.totalItems.toLocaleString();
    const flatCount = flatLocations.length;
    if (flatCount > 0) values.place = String(flatCount);
    if (countSession.sessions.length > 0) values.work = String(countSession.sessions.length);
    return values;
  }, [analytics.baseline, flatLocations, countSession.sessions]);
  const groups = useMemo(() => servedGroups(navValues), [navValues]);

  useEffect(() => {
    setPaletteHome(readPaletteHome(activePackStorageId));
  }, [activePackStorageId]);

  useEffect(() => {
    useInitStore();
  }, []);

  // The document title carries the same served identity as the
  // shell title: the loaded pack's display name, the neutral name
  // in the no-pack state (CP-02).
  useEffect(() => {
    document.title = shellTitle;
  }, [shellTitle]);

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
    setBoardWriteGate(false);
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
    if (!hasStoredMmpTasks(activePackStorageId)) {
      // No stored board stands: the seed is the pack's starter
      // tasks, which on the hosted face ride the per-destination
      // split (RP-308) and resolve asynchronously.
      const packId = activePackStorageId;
      void loadStarterMmpTasks(packId).then((seeded) => {
        if (mmpLoadedForRef.current !== packId) return;
        if (seeded.length > 0) setMmpTasks(seeded);
      });
    }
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
          (outcome) => {
            if (mmpServedRef.current !== served) return;
            if (outcome.hash) {
              served.baseHash = outcome.hash;
              setBoardWriteGate(false);
            } else {
              // The write did not stand: the local store keeps
              // the board, and the next edit retries the push. A
              // guarded deployment's token refusal also raises
              // the board's write-token solicitation.
              served.json = "";
              if (outcome.refused) setBoardWriteGate(true);
            }
          }
        );
      }
    }
  }, [activePackStorageId, mmpTasks]);

  // The board's write-token act: the token entered on the board
  // surface is stored, and the standing board is pushed again at
  // once under it.
  const submitBoardWriteToken = (token: string) => {
    saveOperatorWriteToken(token);
    const served = mmpServedRef.current;
    if (!served || served.packId !== activePackStorageId) return;
    served.json = JSON.stringify(mmpTasks);
    void saveServedMmpTasks(served.packId, mmpTasks, served.baseHash, served.doc).then(
      (outcome) => {
        if (mmpServedRef.current !== served) return;
        if (outcome.hash) {
          served.baseHash = outcome.hash;
          setBoardWriteGate(false);
        } else {
          served.json = "";
          if (outcome.refused) setBoardWriteGate(true);
        }
      }
    );
  };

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
    setRegisterFold({
      standing: "plates",
      segment: "record",
      scan: false,
      plateParam: itemId ? `${plateId}:${itemId}` : plateId,
      nonce: Date.now(),
    });
    navigate("register");
  };

  const openMediaEntity = (entityKind: string, entityId: string, plateItemId?: string) => {
    if (entityKind === "item") drillToRegister({}, entityId);
    else if (entityKind === "plate") openPlateAtItem(entityId, plateItemId);
    else if (entityKind === "location") navigate("place", entityId);
  };

  // A retired hash landing on Register carries its fold seed: the
  // standing (and inspector segment) its work re-homed to, with the
  // hash's param standing as the plate, asset, or item it names.
  useEffect(() => {
    if (view !== "register" || typeof window === "undefined") return;
    const seed = foldSeedForHash(window.location.hash);
    if (!seed) return;
    setRegisterFold({
      ...seed,
      plateParam: seed.standing === "plates" ? param : null,
      assetId: seed.standing === "media" ? param : null,
      nonce: Date.now(),
    });
    if (seed.standing === "items" && param) setDrillItemId(param);
    if (seed.scan) setIdentifyOpen(true);
  }, [view, param]);

  // Settings is a shell panel, not a destination: its retired hash
  // opens the panel over the landing destination.
  useEffect(() => {
    if (view !== "settings") return;
    setSettingsOpen(true);
    navigate("register");
  }, [view, navigate]);

  // The locate deep link resolves onto the surface that honours its
  // kind, so a copied link lands inside the record it names. A link
  // naming another registered pack switches the pack first and lands
  // on the honouring destination; a link for an unmounted pack or an
  // unhonoured kind lands on Register rather than mislanding.
  useEffect(() => {
    if (view !== "locate" || !param) return;
    const hash = `#/${param}`;
    const landing = locateLanding(hash);
    if (!landing) {
      navigate("register");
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
        navigate("register");
      }
      return;
    }
    const label =
      landing.route.kind === "plate" || landing.route.kind === "hotspot"
        ? String(
            plateDetail.plates.find((p) => String(p.id) === landing.param)?.system ??
              landing.param,
          )
        : landing.view === "register"
          ? (analytics.items.find((it) => it.id === landing.param)?.label ?? landing.param)
          : landing.param;
    setPaletteHome(
      recordRecentView(
        activePackStorageId,
        { label, type: landing.route.kind, hash },
        Date.now(),
      ),
    );
    if (landing.route.kind === "plate" || landing.route.kind === "hotspot") {
      openPlateAtItem(landing.param);
    } else if (landing.route.kind === "asset") {
      drillToRegister({}, landing.param);
      setRegisterFold({
        standing: "items",
        segment: "model",
        scan: false,
        nonce: Date.now(),
      });
    } else if (landing.view === "register") {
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
    () => buildPaletteHomeGroups(paletteHome, setPaletteSeed, navigate),
    [paletteHome, navigate],
  );

  const navTo = (key: string) => {
    const landing = DESTINATION_LANDINGS[key];
    if (landing) navigate(landing);
    setNavOpen(false);
  };
  const activeDestKey = destinationForView(view) ?? view;

  return (
    <div className="ui-shell">
      <header className="ui-app-topbar">
        {belowDesktop && (
          <IconButton
            icon={Menu}
            iconSize={16}
            className="ui-app-navtoggle"
            label={`Menu, current destination ${destinationLabel(view)}`}
            aria-expanded={navOpen}
            onClick={() => setNavOpen((v) => !v)}
          />
        )}
        <span className="ui-app-pack">{shellTitle}</span>
        {belowDesktop && (
          <span className="ui-app-destname" data-testid="compact-destination-name">
            {destinationLabel(view)}
          </span>
        )}
        <Button
          size="compact"
          data-testid="pack-status-pill"
          aria-haspopup="dialog"
          aria-expanded={packsOpen}
          aria-label={
            packs.missingPackId
              ? `Open packs drawer, requested pack ${packs.missingPackId} not available`
              : packs.ready
                ? `Open packs drawer, current pack ${packs.manifest?.display_name ?? packs.population}`
                : "Open packs drawer, no pack mounted"
          }
          onClick={() => setPacksOpen((v) => !v)}
        >
          {packs.missingPackId ? (
            `Missing pack: ${packs.missingPackId}`
          ) : packs.ready ? (
            <span className="ui-app-pill-name" data-testid="pack-population-name">
              {packs.manifest?.display_name ?? packs.population}
            </span>
          ) : (
            "No pack mounted"
          )}
          {!packs.ready && (
            <Badge tone="warn">
              <span data-testid="packs-offline-cue" aria-label="Offline, no inventory pack loaded" />
              Offline
            </Badge>
          )}
        </Button>
        <span className="ui-filterbar-actions">
          <ToolbarButton icon={Search} iconSize={16} onClick={() => setPaletteOpen(true)} label="Open command palette" />
          {!belowDesktop && (
            <ToolbarButton
              onClick={() => setSettingsOpen(true)}
              aria-haspopup="dialog"
              label="Settings"
            >
              Settings
            </ToolbarButton>
          )}
        </span>
      </header>

      <div className="ui-app-body">
        <aside className="ui-app-rail">
          <DestinationNav groups={groups} activeKey={activeDestKey} onNavigate={navTo} ariaLabel="Destinations" />
        </aside>
        <main className="ui-app-main">
          {packs.missingPackId ? (
            <section role="alert" data-testid="missing-pack-state">
              <h2 className="ui-view-title">Requested pack not available</h2>
              <p className="ui-muted">
                Pack <code>{packs.missingPackId}</code> is not registered or mounted.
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
          <RouteErrorBoundary routeKey={view} onRecover={() => navigate("register")}>
            <Suspense
              fallback={
                <section>
                  <h2 className="ui-view-title">{destinationLabel(view)}</h2>
                </section>
              }
            >
            {view === "register" && (
              <Register
                initialOptions={drillOptions}
                initialItemId={drillItemId}
                fold={registerFold}
                onClearExternalFilter={() => setDrillOptions(null)}
                onNavigate={navigate}
                onScan={() => setIdentifyOpen(true)}
                onOpenEntity={openMediaEntity}
                operator={operator}
                polarity={polarity}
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
            {view === "sessions" && (
              <Sessions
                operator={operator}
                selectedSessionId={param}
                onSelectSession={(id) => navigate("sessions", id)}
              />
            )}
            {view === "triage" && <Triage onNavigate={navigate} />}
            {view === "audit" && <AuditPacket onNavigate={navigate} />}
            {view === "custody" && <Custody />}
            {view === "print-studio" && <PrintStudio onNavigate={navigate} />}
            {view === "io" && <IoWorkspace operator={operator} />}
            {view === "mmp" && (
              <Mmp
                tasks={mmpTasks}
                refDate={MMP_REF_DATE}
                onTasksChange={setMmpTasks}
                onNavigate={navigate}
                writeGateOpen={boardWriteGate}
                onWriteToken={submitBoardWriteToken}
              />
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
            </Suspense>
          </RouteErrorBoundary>
          )}
        </main>
      </div>

      {belowDesktop && (
        <Drawer open={navOpen} onClose={() => setNavOpen(false)} title="Destinations">
          <DestinationNav groups={groups} activeKey={activeDestKey} onNavigate={navTo} ariaLabel="Destinations" />
          {/* The mobile side panel carries the shell's acts, as the
              Steam v2 shell's More index carries them: on mobile
              Settings stands here, a row of the panel, never a
              prose item in the compact header strip. The desktop
              header keeps its own Settings act (graded: the full
              bar stands uncrowded at desktop widths). */}
          <div className="ui-nav-panel-acts">
            <Button
              variant="ghost"
              onClick={() => {
                setNavOpen(false);
                setSettingsOpen(true);
              }}
            >
              Settings
            </Button>
          </div>
        </Drawer>
      )}

      <Drawer open={settingsOpen} onClose={() => setSettingsOpen(false)} title="Settings">
        <Suspense fallback={null}>
          <Settings
            bare
            polarity={polarity}
            onPolarity={setPolarity}
            motionEnabled={motionEnabled}
            onToggleMotion={() => setMotionEnabled((v) => !v)}
            operator={operator}
            onOperator={setOperator}
          />
        </Suspense>
      </Drawer>

      <PacksDrawer open={packsOpen} onClose={() => setPacksOpen(false)} operator={operator} />
      <Suspense fallback={null}>
        <IdentifySheet
          open={identifyOpen}
          onClose={() => setIdentifyOpen(false)}
          onOpenPlace={(locationId) => navigate("place", locationId)}
          onJoinSession={(sessionId) => navigate("sessions", sessionId)}
          onOpenPlate={openPlateAtItem}
        />
      </Suspense>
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
