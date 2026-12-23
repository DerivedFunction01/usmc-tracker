/** Extracted SlicerBar component with single-line Chrome/Fluent 2 bookmarks bar and ResizeObserver overflow. */
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Bookmark, ChevronsRight, Filter, Plus, RotateCcw } from "lucide-react";
import { Button, Field, Input, Select, ToolbarButton } from "../ui";
import type { AnalyticsFacetOption } from "../core/ports";
import {
  EMPTY_SLICERS,
  hasAnySlicer,
  type BiBookmark,
  type BiSlicers,
} from "../core/ports/facades/theme";

interface Props {
  slicers: BiSlicers;
  bookmarks: BiBookmark[];
  activeBookmarkId: string;
  shortfallClasses: AnalyticsFacetOption[];
  fscGroups: AnalyticsFacetOption[];
  locationBays: AnalyticsFacetOption[];
  conditionStatuses: AnalyticsFacetOption[];
  baselineShortfalls: number;
  onUpdateSlicer: <K extends keyof BiSlicers>(key: K, value: BiSlicers[K]) => void;
  onApplyBookmark: (bm: BiBookmark) => void;
  onSaveBookmark: (label: string) => void;
  onResetAll: () => void;
}

const OVERFLOW_BTN_RESERVE_PX = 46;
const ACTIONS_DIVIDER_PAD_PX = 10;
const ITEM_GAP_PX = 4;

export function SlicerBar({
  slicers,
  bookmarks,
  activeBookmarkId,
  shortfallClasses,
  fscGroups,
  locationBays,
  conditionStatuses,
  baselineShortfalls,
  onUpdateSlicer,
  onApplyBookmark,
  onSaveBookmark,
  onResetAll,
}: Props) {
  const [showSave, setShowSave] = useState(false);
  const [bmName, setBmName] = useState("");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [overflowOpen, setOverflowOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(bookmarks.length);

  const rowRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const actionsRef = useRef<HTMLDivElement | null>(null);
  const measureRef = useRef<HTMLDivElement | null>(null);
  const overflowWrapRef = useRef<HTMLDivElement | null>(null);
  const saveWrapRef = useRef<HTMLDivElement | null>(null);

  const recalcOverflow = useCallback(() => {
    const track = trackRef.current;
    const measure = measureRef.current;
    if (!track || !measure) {
      setVisibleCount(bookmarks.length);
      return;
    }
    const row = rowRef.current;
    const actions = actionsRef.current;
    const rowAvail = row ? row.clientWidth : track.clientWidth;
    const actionsW = actions ? Math.ceil(actions.getBoundingClientRect().width) : 0;
    const labelEl = row ? row.querySelector('.bi-bm-label') : null;
    const labelW = labelEl ? Math.ceil(labelEl.getBoundingClientRect().width) + 6 : 0;
    const trackAvail = Math.max(0, Math.min(track.clientWidth, rowAvail - labelW - actionsW - ACTIONS_DIVIDER_PAD_PX));
    if (rowAvail <= 0) {
      setVisibleCount(bookmarks.length);
      return;
    }
    const children = Array.from(measure.children) as HTMLElement[];
    if (children.length === 0) {
      setVisibleCount(0);
      return;
    }
    const widths = children.map((el) => Math.ceil(el.getBoundingClientRect().width) + ITEM_GAP_PX);
    const totalAll = widths.reduce((sum, w) => sum + w, 0);
    if (totalAll <= trackAvail) {
      setVisibleCount(bookmarks.length);
      return;
    }
    const hasOverflowRendered = Boolean(overflowWrapRef.current);
    const reserve = hasOverflowRendered ? 4 : OVERFLOW_BTN_RESERVE_PX;
    const budget = Math.max(0, trackAvail - reserve);
    let used = 0;
    let count = 0;
    for (let i = 0; i < widths.length; i += 1) {
      const next = used + widths[i];
      if (next <= budget) {
        used = next;
        count += 1;
      } else {
        break;
      }
    }
    setVisibleCount(count);
  }, [bookmarks.length]);

  useLayoutEffect(() => {
    recalcOverflow();
  }, [bookmarks, recalcOverflow]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", recalcOverflow);
      return () => window.removeEventListener("resize", recalcOverflow);
    }
    const ro = new ResizeObserver(() => {
      recalcOverflow();
    });
    if (rowRef.current) ro.observe(rowRef.current);
    ro.observe(track);
    window.addEventListener("resize", recalcOverflow);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", recalcOverflow);
    };
  }, [recalcOverflow]);

  useEffect(() => {
    if (!overflowOpen && !showSave) return;
    const onPointerDown = (ev: MouseEvent) => {
      const target = ev.target as Node;
      if (overflowOpen && overflowWrapRef.current && !overflowWrapRef.current.contains(target)) {
        setOverflowOpen(false);
      }
      if (showSave && saveWrapRef.current && !saveWrapRef.current.contains(target)) {
        setShowSave(false);
      }
    };
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") {
        setOverflowOpen(false);
        setShowSave(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [overflowOpen, showSave]);

  const inlineBookmarks = bookmarks.slice(0, visibleCount);
  const overflowBookmarks = bookmarks.slice(visibleCount);

  const chips: { key: keyof BiSlicers; label: string }[] = [];
  if (slicers.shortfallClass) chips.push({ key: "shortfallClass", label: `Class: ${slicers.shortfallClass}` });
  if (slicers.fscGroup) chips.push({ key: "fscGroup", label: `FSC: ${slicers.fscGroup}` });
  if (slicers.locationBay) {
    const hit = locationBays.find((b) => b.value === slicers.locationBay);
    chips.push({ key: "locationBay", label: `Bay: ${hit?.label ?? slicers.locationBay}` });
  }
  if (slicers.conditionStatus) chips.push({ key: "conditionStatus", label: `Cond: ${slicers.conditionStatus}` });
  if (slicers.unlocatedOnly) chips.push({ key: "unlocatedOnly", label: "Unlocated only" });
  if (slicers.systemOrKit) chips.push({ key: "systemOrKit", label: `System: ${slicers.systemOrKit}` });
  if (slicers.search.trim()) chips.push({ key: "search", label: `Search: "${slicers.search.trim()}"` });

  return (
    <section className="bi-bar" aria-label="Bookmarks and cross-filtering slicers">
      <div className="bi-bookmark-row" data-testid="bookmarks-bar" ref={rowRef}>
        <span className="bi-section-label bi-bm-label" title="Bookmarks">
          <Bookmark size={12} className="gc4-icon-va" aria-hidden="true" />
          <span className="bi-bm-label-text">Bookmarks</span>
        </span>

        <div className="bi-bookmark-track" ref={trackRef} role="toolbar" aria-label="Saved bookmarks">
          {inlineBookmarks.map((bm) => (
            <Button
              key={bm.id}
              size="compact"
              variant="ghost"
              className={activeBookmarkId === bm.id ? "bi-bookmark-btn active" : "bi-bookmark-btn"}
              onClick={() => onApplyBookmark(bm)}
              title={bm.description || bm.label}
              aria-pressed={activeBookmarkId === bm.id}
            >
              {bm.label}
            </Button>
          ))}
        </div>

        <div className="bi-bookmark-actions" ref={actionsRef}>
          {overflowBookmarks.length > 0 && (
            <div className="bi-bookmark-overflow-wrap" ref={overflowWrapRef}>
              <ToolbarButton
                className="bi-bookmark-btn bi-bookmark-overflow-trigger"
                data-testid="bookmarks-overflow-trigger"
                aria-haspopup="menu"
                aria-expanded={overflowOpen}
                label={`More bookmarks (${overflowBookmarks.length})`}
                onClick={() => {
                  setShowSave(false);
                  setOverflowOpen((v) => !v);
                }}
              >
                <ChevronsRight size={16} aria-hidden="true" />
                <span className="bi-bookmark-overflow-count">{overflowBookmarks.length}</span>
              </ToolbarButton>
              {overflowOpen && (
                <div
                  className="bi-bookmark-overflow-menu"
                  data-testid="bookmarks-overflow-menu"
                  role="menu"
                  aria-label="More bookmarks"
                >
                  {overflowBookmarks.map((bm) => (
                    <Button
                      key={bm.id}
                      size="compact"
                      variant="ghost"
                      role="menuitem"
                      className={activeBookmarkId === bm.id ? "bi-bookmark-menu-item active" : "bi-bookmark-menu-item"}
                      onClick={() => {
                        onApplyBookmark(bm);
                        setOverflowOpen(false);
                      }}
                      title={bm.description || bm.label}
                    >
                      <Bookmark size={12} aria-hidden="true" />
                      <span>{bm.label}</span>
                    </Button>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="bi-bookmark-save-wrap" ref={saveWrapRef}>
            <ToolbarButton
              className="bi-bookmark-btn bi-bookmark-save-btn"
              data-testid="bookmarks-save-trigger"
              aria-expanded={showSave}
              label="Save current view as bookmark"
              onClick={() => {
                setOverflowOpen(false);
                setShowSave((v) => !v);
              }}
            >
              <Plus size={16} aria-hidden="true" />
              <span className="bi-bm-save-text">Save view</span>
            </ToolbarButton>
            {showSave && (
              <div className="bi-bookmark-save-popover" role="dialog" aria-label="Save bookmark">
                <Input
                  value={bmName}
                  onChange={(e) => setBmName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && bmName.trim()) {
                      onSaveBookmark(bmName.trim());
                      setBmName("");
                      setShowSave(false);
                    }
                  }}
                  placeholder="Bookmark name"
                  aria-label="Bookmark name"
                  className="gc4-w-150"
                />
                <Button
                  size="compact"
                  variant="primary"
                  onClick={() => {
                    if (!bmName.trim()) return;
                    onSaveBookmark(bmName.trim());
                    setBmName("");
                    setShowSave(false);
                  }}
                >
                  Save
                </Button>
              </div>
            )}
          </div>
        </div>

        <div className="bi-bookmark-measure" ref={measureRef} aria-hidden="true">
          {bookmarks.map((bm) => (
            <span key={bm.id} className="bi-bookmark-btn bi-bookmark-measure-item">
              {bm.label}
            </span>
          ))}
        </div>
      </div>

      <Button
        variant="ghost"
        className="bi-slicer-toggle"
        aria-expanded={mobileFiltersOpen}
        onClick={() => setMobileFiltersOpen((v) => !v)}
      >
        <span><Filter size={12} className="gc4-icon-va" /> Filters{chips.length ? ` (${chips.length} active)` : ""}</span>
        <span>{mobileFiltersOpen ? "Hide" : "Show"}</span>
      </Button>
      <div className={`bi-slicer-grid${mobileFiltersOpen ? "" : " is-mobile-collapsed"}`}>
        <Field label="Shortfall class" htmlFor="bi-slicer-class" className="bi-slicer-field">
          <Select
            id="bi-slicer-class"
            label="Shortfall class"
            value={slicers.shortfallClass ?? ""}
            onChange={(v) => onUpdateSlicer("shortfallClass", v || null)}
            options={[
              { value: "", label: `All classes (${baselineShortfalls})` },
              ...shortfallClasses.map((o) => ({ value: o.value, label: `${o.label} (${o.count})` })),
            ]}
          />
        </Field>
        <Field label="FSC group (NSN)" htmlFor="bi-slicer-fsc" className="bi-slicer-field">
          <Select
            id="bi-slicer-fsc"
            label="FSC group (NSN)"
            value={slicers.fscGroup ?? ""}
            onChange={(v) => onUpdateSlicer("fscGroup", v || null)}
            options={[
              { value: "", label: "All FSC groups" },
              ...fscGroups.map((o) => ({ value: o.value, label: `${o.label} (${o.count})` })),
            ]}
          />
        </Field>
        <Field label="Location bay" htmlFor="bi-slicer-bay" className="bi-slicer-field">
          <Select
            id="bi-slicer-bay"
            label="Location bay"
            value={slicers.locationBay ?? ""}
            onChange={(v) => onUpdateSlicer("locationBay", v || null)}
            options={[
              { value: "", label: "All locations" },
              ...locationBays.map((o) => ({ value: o.value, label: `${o.label} (${o.count})` })),
            ]}
          />
        </Field>
        <Field label="Condition status" htmlFor="bi-slicer-cond" className="bi-slicer-field">
          <Select
            id="bi-slicer-cond"
            label="Condition status"
            value={slicers.conditionStatus ?? ""}
            onChange={(v) => onUpdateSlicer("conditionStatus", v || null)}
            options={[
              { value: "", label: "All conditions" },
              ...conditionStatuses.map((o) => ({ value: o.value, label: `${o.label} (${o.count})` })),
            ]}
          />
        </Field>
        <Field label="Quick search" htmlFor="bi-slicer-q" className="bi-slicer-field">
          <Input
            id="bi-slicer-q"
            type="search"
            value={slicers.search}
            onChange={(e) => onUpdateSlicer("search", e.target.value)}
            placeholder="ID, name, P/N, NSN..."
          />
        </Field>
      </div>

      {hasAnySlicer(slicers) && (
        <div className="bi-chip-row">
          <span className="bi-section-label">
            <Filter size={11} className="gc4-icon-va" /> Active
          </span>
          {chips.map((chip) => (
            <Button
              key={chip.key}
              size="compact"
              className="bi-chip"
              onClick={() =>
                onUpdateSlicer(
                  chip.key,
                  (chip.key === "unlocatedOnly" ? false : chip.key === "search" ? "" : null) as never
                )
              }
              title="Remove filter"
            >
              {chip.label} ×
            </Button>
          ))}
          <Button
            size="compact"
            variant="ghost"
            className="linklike"
            onClick={() => {
              void EMPTY_SLICERS;
              onResetAll();
            }}
          >
            <RotateCcw size={12} className="gc4-icon-va" /> Reset all
          </Button>
        </div>
      )}
    </section>
  );
}
