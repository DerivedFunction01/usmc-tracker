/* Global Scoped Spatial Omni-Finder (`/` and `⌘K`) for G-C4 v2.1 (Branch C spine). */
import { useEffect, useMemo, useRef, useState } from "react";
import type { AnalyticsItemRow, ViewKey } from "../../core/ports";
import groupedRaw from "../../core/data/grouped-families-v2.1.json";
import modelsRaw from "../../core/data/spatial-models-v2.1.json";

export type WorkspaceMode = "field" | "desk" | "ops";
export type OpsSubTab = "bi" | "pivot" | "heatmap" | "horizon" | "spatial" | "media";

export interface SpatialJumpDetail {
  kind: "zone" | "model" | "part" | "family" | "drill";
  targetId: string;
  modelId?: string;
  partName?: string;
  drillIdx?: number;
}

export interface PaletteAction {
  id: string;
  scope: ">" | "#" | "@" | "?";
  group: string;
  label: string;
  hint: string;
  shortcut?: string;
  keywords?: string;
  run: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  packId: string | null;
  items?: AnalyticsItemRow[];
  locations?: Array<{ id: string; name: string }>;
  onOpenItem?: (itemId: string) => void;
  onOpenLocation?: (locId: string) => void;
  onMode: (m: WorkspaceMode) => void;
  onRoute: (r: ViewKey) => void;
  onOpsTab: (t: OpsSubTab) => void;
  onFilterClass: (cls: string) => void;
  onTogglePacks: () => void;
}

const PACK_ROOMS_BY_ID: Record<string, Array<{ id: string; label: string; hint: string }>> = {};

const SCOPE_META: Record<string, { label: string; placeholder: string }> = {
  all: { label: "ALL", placeholder: "Search (> cmd · # part · @ room · ?)" },
  ">": { label: "CMD", placeholder: "Commands…" },
  "#": { label: "PART", placeholder: "Parts, PNs…" },
  "@": { label: "ROOM", placeholder: "Rooms…" },
  "?": { label: "HELP", placeholder: "Shortcuts…" },
};

function emitSpatialJump(detail: SpatialJumpDetail) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("eaf.spatial.jump", { detail }));
  }
}

function fuzzyMatch(haystack: string, needle: string): number {
  const h = haystack.toLowerCase();
  const q = needle.toLowerCase().trim();
  if (!q) return 50;
  if (h === q) return 120;
  if (h.startsWith(q)) return 105;
  if (h.includes(q)) return 85;
  // Short queries (<= 4 chars like "mmp" or "wp") require substring match to avoid false positives.
  if (q.length <= 4) return 0;
  let hi = 0;
  let qi = 0;
  while (hi < h.length && qi < q.length) {
    if (h[hi] === q[qi]) qi++;
    hi++;
  }
  return qi === q.length ? 40 : 0;
}

export function CommandPalette({
  open,
  onClose,
  packId,
  items = [],
  locations = [],
  onOpenItem,
  onOpenLocation,
  onMode,
  onRoute,
  onOpsTab,
  onFilterClass,
  onTogglePacks,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const lastActiveRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    setQuery("");
  }, [packId]);

  const savedScrollYRef = useRef<number>(0);

  useEffect(() => {
    if (open && !wasOpenRef.current) {
      savedScrollYRef.current = window.scrollY;
      lastActiveRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setQuery("");
      const timer = window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 20);
      wasOpenRef.current = true;
      return () => window.clearTimeout(timer);
    }
    if (!open && wasOpenRef.current) {
      wasOpenRef.current = false;
      const target = lastActiveRef.current;
      const prevY = savedScrollYRef.current;
      lastActiveRef.current = null;
      window.requestAnimationFrame(() => {
        if (target && target.isConnected) {
          target.focus({ preventScroll: true });
        }
        if (Math.abs(window.scrollY - prevY) > 1) {
          window.scrollTo({ top: prevY, behavior: "instant" as ScrollBehavior });
        }
      });
    }
    return undefined;
  }, [open]);

  const actions = useMemo<PaletteAction[]>(() => {
    const jumpToSpatial = (detail: SpatialJumpDetail) => {
      onMode("ops");
      onOpsTab("spatial");
      onRoute("home");
      setTimeout(() => emitSpatialJump(detail), 30);
    };

    const packKey = (packId ?? "").toLowerCase();
    const isEafPack = packKey === "eaf" || packKey.startsWith("eaf-");
    const activeRooms = PACK_ROOMS_BY_ID[packKey] ?? [];
    const staticRoomActions: PaletteAction[] = activeRooms.map((r) => ({
      id: `room-${r.id}`,
      scope: "@",
      group: "Room",
      label: r.label,
      hint: "Frame",
      shortcut: r.id === "yard" ? "Z" : undefined,
      keywords: r.id,
      run: () => jumpToSpatial({ kind: "zone", targetId: r.id }),
    }));

    const seenLocs = new Set<string>(activeRooms.map((r) => r.id));
    const roomActions: PaletteAction[] = [...staticRoomActions];
    for (const loc of locations) {
      if (!loc.id || seenLocs.has(loc.id)) continue;
      seenLocs.add(loc.id);
      roomActions.push({
        id: `loc-${loc.id}`,
        scope: "@",
        group: "Room",
        label: loc.name ? `${loc.id} · ${loc.name}` : loc.id,
        hint: "Place",
        keywords: `${loc.id} ${loc.name}`,
        run: () => {
          if (onOpenLocation) onOpenLocation(loc.id);
          else onRoute("place");
        },
      });
    }
    for (const it of items) {
      const lid = it.locationId || it.rootBayId;
      const lname = it.locationName || it.rootBayName;
      if (!lid || seenLocs.has(lid)) continue;
      seenLocs.add(lid);
      roomActions.push({
        id: `loc-${lid}`,
        scope: "@",
        group: "Room",
        label: lname ? `${lid} · ${lname}` : lid,
        hint: "Place",
        keywords: `${lid} ${lname}`,
        run: () => {
          if (onOpenLocation) onOpenLocation(lid);
          else onRoute("place");
        },
      });
    }

    const assetActions: PaletteAction[] = [];
    const partActions: PaletteAction[] = items.slice(0, 120).map((it) => ({
      id: `item-${it.id}`,
      scope: "#",
      group: "Part",
      label: `${it.id} · ${it.label}`,
      hint: it.partNumber || it.nsn || "Register",
      keywords: `${it.id} ${it.label} ${it.partNumber || ""} ${it.nsn || ""} ${it.systemOrKit || ""}`,
      run: () => {
        if (onOpenItem) onOpenItem(it.id);
        else onRoute("register");
      },
    }));

    const q5Families = isEafPack
      ? ((groupedRaw as { families: Array<{ family_id: string; short_name: string; code: string; instance_count: number }> }).families || [])
      : [];
    const familyActions: PaletteAction[] = q5Families.map((f) => ({
      id: `fam-${f.family_id}`,
      scope: "#",
      group: "Tool Family",
      label: `${f.family_id} · ${f.short_name} (${f.instance_count})`,
      hint: "Accordion",
      keywords: `${f.family_id} ${f.code} ${f.short_name}`,
      run: () => jumpToSpatial({ kind: "family", targetId: f.family_id }),
    }));

    const drillItems = isEafPack
      ? ((modelsRaw as { queue2_bay_yard?: { open_drill_visit_items?: string[] } }).queue2_bay_yard?.open_drill_visit_items || [])
      : [];
    const drillActions: PaletteAction[] = drillItems.map((txt, idx) => ({
      id: `drill-${idx}`,
      scope: "@",
      group: "Drill Pin",
      label: txt.slice(0, 72),
      hint: `Pin ${idx + 1}`,
      keywords: txt,
      run: () => jumpToSpatial({ kind: "drill", targetId: String(idx), drillIdx: idx }),
    }));

    const cmdActions: PaletteAction[] = [
      { id: "t-spatial", scope: ">", group: "Readiness Ops", label: "Spatial Graph & 3D/2D Viewer", hint: "Viewer", shortcut: "G V", run: () => { onMode("ops"); onOpsTab("spatial"); onRoute("home"); } },
      { id: "t-bi", scope: ">", group: "Readiness Ops", label: "BI Pareto Analytics", hint: "Sub-tab", run: () => { onMode("ops"); onOpsTab("bi"); onRoute("home"); } },
      { id: "t-pivot", scope: ">", group: "Readiness Ops", label: "5-Column Pivot Matrix", hint: "Sub-tab", run: () => { onMode("ops"); onOpsTab("pivot"); onRoute("home"); } },
      { id: "t-heat", scope: ">", group: "Readiness Ops", label: "Leaf-Normalized Bay Heat-Map", hint: "Sub-tab", run: () => { onMode("ops"); onOpsTab("heatmap"); onRoute("home"); } },
      { id: "t-hor", scope: ">", group: "Readiness Ops", label: "Readiness Horizon Timeline", hint: "Sub-tab", run: () => { onMode("ops"); onOpsTab("horizon"); onRoute("home"); } },
      { id: "t-media", scope: ">", group: "Readiness Ops", label: "Media Mappings & Coverage Gaps", hint: "Sub-tab", run: () => { onMode("ops"); onOpsTab("media"); onRoute("home"); } },
      { id: "wa-triage", scope: ">", group: "Workflows", label: "Unlocated Triage Inbox", hint: "#/triage", shortcut: "G T", run: () => onRoute("triage") },
      { id: "wa-audit", scope: ">", group: "Workflows", label: "FSMAO / CGRI Audit Packet", hint: "#/audit", shortcut: "G A", run: () => onRoute("audit") },
      { id: "wa-custody", scope: ">", group: "Workflows", label: "Custody & Unreturned Spotlight", hint: "#/custody", shortcut: "G C", run: () => onRoute("custody") },
      { id: "wa-print", scope: ">", group: "Workflows", label: "Offline SVG QR & Shadow Board", hint: "#/print-studio", run: () => onRoute("print-studio") },
      { id: "r-reg", scope: ">", group: "Routes", label: "Register by System", hint: "#/register", shortcut: "G I", run: () => onRoute("register") },
      { id: "r-await", scope: ">", group: "Filters", label: "Drill: Awaiting Order Shortfalls", hint: "#/register", run: () => { onFilterClass("awaiting-order"); onMode("desk"); onRoute("register"); } },
      { id: "r-place", scope: ">", group: "Routes", label: "Place / Unlocated Overflow Tray", hint: "#/place", run: () => onRoute("place") },
      { id: "r-plates", scope: ">", group: "Routes", label: "Plates & Raster Inspection", hint: "#/plates", run: () => onRoute("plates") },
      { id: "r-sess", scope: ">", group: "Routes", label: "Count Sessions (Blind LOC-006 / P-485)", hint: "#/sessions", run: () => onRoute("sessions") },
      { id: "r-id", scope: ">", group: "Routes", label: "Identify Part Lookup", hint: "#/identify", run: () => onRoute("identify") },
      { id: "r-mmp", scope: ">", group: "Workflows", label: "MMP — Master Maintenance Plan", hint: "#/mmp", shortcut: "G P", keywords: "mmp master maintenance plan kanban calendar tasks", run: () => onRoute("mmp") },
      { id: "r-wp", scope: ">", group: "Workflows", label: "Work Pkgs — Work Packages", hint: "#/wp", shortcut: "G W", keywords: "wp work pkgs work packages assemblies", run: () => onRoute("wp") },
      { id: "r-io", scope: ">", group: "I/O Round-Trip", label: "Smart Paste, Grid, Print Sheet & Exports", hint: "#/io", shortcut: "G O", run: () => onRoute("io") },
      { id: "p-open", scope: ">", group: "Packs", label: "Open Packs & Storage Drawer", hint: "PacksPanel", run: () => onTogglePacks() },
    ];

    const helpActions: PaletteAction[] = [
      { id: "h-gi", scope: "?", group: "Chord", label: "Jump to Inventory Register", hint: "Global", shortcut: "G I", run: () => onRoute("register") },
      { id: "h-gv", scope: "?", group: "Chord", label: "Jump to 3D/2D Viewer & Spatial Ops", hint: "Global", shortcut: "G V", run: () => { onMode("ops"); onOpsTab("spatial"); onRoute("home"); } },
      { id: "h-gc", scope: "?", group: "Chord", label: "Jump to Custody & Turn-In", hint: "Global", shortcut: "G C", run: () => onRoute("custody") },
      { id: "h-gt", scope: "?", group: "Chord", label: "Jump to Triage Inbox", hint: "Global", shortcut: "G T", run: () => onRoute("triage") },
      { id: "h-go", scope: "?", group: "Chord", label: "Jump to I/O Round-Trip (Paste/Grid/Print/Export)", hint: "Global", shortcut: "G O", run: () => onRoute("io") },
      { id: "h-jk", scope: "?", group: "Triage", label: "Move focus down / up & sync camera", hint: "Queue", shortcut: "J / K", run: () => { onMode("ops"); onOpsTab("spatial"); onRoute("home"); } },
      { id: "h-iso", scope: "?", group: "3D CAD", label: "Isolate / Ghost others (reversible)", hint: "Viewer", shortcut: "I", run: () => { onMode("ops"); onOpsTab("spatial"); onRoute("home"); } },
      { id: "h-slice", scope: "?", group: "3D CAD", label: "Non-destructive Y/Z X-ray clipping slice", hint: "Viewer", shortcut: "Shift+X", run: () => { onMode("ops"); onOpsTab("spatial"); onRoute("home"); } },
      { id: "h-zoom", scope: "?", group: "Spatial", label: "Strategic Zoom toggle (Yard -> Bay -> Tool)", hint: "Floorplan", shortcut: "Z / Space", run: () => { onMode("ops"); onOpsTab("spatial"); onRoute("home"); } },
      { id: "h-esc", scope: "?", group: "Global", label: "Restore / Exit Isolate / Back one level", hint: "All views", shortcut: "Esc", run: () => {} },
    ];

    return [...roomActions, ...drillActions, ...familyActions, ...assetActions, ...partActions, ...cmdActions, ...helpActions];
  }, [packId, items, locations, onOpenItem, onOpenLocation, onMode, onRoute, onOpsTab, onFilterClass, onTogglePacks]);

  const rawTrimmed = query.trim();
  const firstChar = rawTrimmed[0];
  const activeScope: ">" | "#" | "@" | "?" | null =
    firstChar === ">" || firstChar === "#" || firstChar === "@" || firstChar === "?"
      ? firstChar
      : null;
  const searchTerm = activeScope ? rawTrimmed.slice(1).trim() : rawTrimmed;

  const filtered = useMemo(() => {
    const pool = activeScope ? actions.filter((a) => a.scope === activeScope) : actions;
    if (!searchTerm) return pool.slice(0, activeScope === "?" ? 20 : 28);
    return pool
      .map((a) => ({ a, score: fuzzyMatch(`${a.group} ${a.label} ${a.hint} ${a.keywords || ""}`, searchTerm) }))
      .filter((x) => x.score > 0)
      .sort((x, y) => y.score - x.score)
      .slice(0, 32)
      .map((x) => x.a);
  }, [actions, activeScope, searchTerm]);

  if (!open) return null;
  const meta = SCOPE_META[activeScope ?? "all"];

  return (
    <div className="gc4-modal-backdrop" role="dialog" aria-modal="true" aria-label="Spatial Omni-Finder" data-testid="spatial-omni-finder" onClick={onClose}>
      <div className="gc4-palette" onClick={(e) => e.stopPropagation()}>
        <div className="gc4-palette-head">
          <span className="gc4-scope-badge" data-testid="omni-active-scope">{meta.label}</span>
          <input
            ref={inputRef}
            className="gc4-palette-input"
            data-testid="omni-finder-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={meta.placeholder}
            onKeyDown={(e) => {
              if (e.key === "Escape") onClose();
              if (e.key === "Enter" && filtered.length > 0) {
                filtered[0].run();
                onClose();
              }
            }}
          />
          <button type="button" className="amv-mini-btn" onClick={onClose}>Esc</button>
        </div>
        <div className="gc4-palette-scopes" role="group" aria-label="Omni-Finder scope prefixes">
          {([
            ["", "All"],
            [">", "> Commands"],
            ["#", "# Parts/PNs"],
            ["@", "@ Rooms"],
            ["?", "? Help"],
          ] as const).map(([prefix, label]) => {
            const isCurrent = (activeScope ?? "") === prefix;
            return (
              <button
                key={prefix || "all"}
                type="button"
                className={`gc4-scope-btn${isCurrent ? " active" : ""}`}
                data-testid={`omni-scope-${prefix ? prefix.charCodeAt(0) : "all"}`}
                onClick={() => {
                  setQuery(prefix);
                  inputRef.current?.focus({ preventScroll: true });
                }}
              >
                {label}
              </button>
            );
          })}
        </div>
        <div className="gc4-palette-list" data-testid="omni-finder-results">
          {filtered.map((a) => (
            <button
              key={a.id}
              type="button"
              className="gc4-palette-item"
              data-testid={`omni-item-${a.id}`}
              onClick={() => {
                a.run();
                onClose();
              }}
            >
              <span>
                <span className="gc4-palette-group">{a.scope} {a.group}</span> {a.label}
              </span>
              <span className="gc4-palette-right">
                <span className="gc4-palette-hint">{a.hint}</span>
                {a.shortcut && <kbd className="gc4-kbd">{a.shortcut}</kbd>}
              </span>
            </button>
          ))}
          {filtered.length === 0 && <div className="gc4-palette-empty">No matching spatial target or command.</div>}
        </div>
      </div>
    </div>
  );
}
