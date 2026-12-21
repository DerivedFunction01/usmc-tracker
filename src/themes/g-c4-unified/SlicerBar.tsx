/** Extracted SlicerBar component (P2 refactor to keep BiDashboard < 700 lines). */
import { useState } from "react";
import { Bookmark, Filter, RotateCcw } from "lucide-react";
import type { AnalyticsFacetOption } from "../../core/ports";
import {
  EMPTY_SLICERS,
  hasAnySlicer,
  type BiBookmark,
  type BiSlicers,
} from "./types";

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
      <div className="bi-bookmark-row">
        <span className="bi-section-label">
          <Bookmark size={12} className="gc4-icon-va" /> Bookmarks
        </span>
        {bookmarks.map((bm) => (
          <button
            key={bm.id}
            type="button"
            className={activeBookmarkId === bm.id ? "bi-bookmark-btn active" : "bi-bookmark-btn"}
            onClick={() => onApplyBookmark(bm)}
            title={bm.description}
          >
            {bm.label}
          </button>
        ))}
        <button
          type="button"
          className="bi-bookmark-btn"
          onClick={() => setShowSave((v) => !v)}
        >
          + Save view
        </button>
        {showSave && (
          <span className="row gc4-m0">
            <input
              value={bmName}
              onChange={(e) => setBmName(e.target.value)}
              placeholder="Bookmark name"
              aria-label="Bookmark name"
              className="gc4-w-150"
            />
            <button
              type="button"
              onClick={() => {
                if (!bmName.trim()) return;
                onSaveBookmark(bmName.trim());
                setBmName("");
                setShowSave(false);
              }}
            >
              Save
            </button>
          </span>
        )}
      </div>

      <button
        type="button"
        className="bi-slicer-toggle"
        aria-expanded={mobileFiltersOpen}
        onClick={() => setMobileFiltersOpen((v) => !v)}
      >
        <span><Filter size={12} className="gc4-icon-va" /> Filters{chips.length ? ` (${chips.length} active)` : ""}</span>
        <span>{mobileFiltersOpen ? "Hide" : "Show"}</span>
      </button>
      <div className={`bi-slicer-grid${mobileFiltersOpen ? "" : " is-mobile-collapsed"}`}>
        <div className="bi-slicer-field">
          <label htmlFor="bi-slicer-class">Shortfall class</label>
          <select
            id="bi-slicer-class"
            value={slicers.shortfallClass ?? ""}
            onChange={(e) => onUpdateSlicer("shortfallClass", e.target.value || null)}
          >
            <option value="">All classes ({baselineShortfalls})</option>
            {shortfallClasses.map((o) => (
              <option key={o.value} value={o.value}>{o.label} ({o.count})</option>
            ))}
          </select>
        </div>
        <div className="bi-slicer-field">
          <label htmlFor="bi-slicer-fsc">FSC group (NSN)</label>
          <select
            id="bi-slicer-fsc"
            value={slicers.fscGroup ?? ""}
            onChange={(e) => onUpdateSlicer("fscGroup", e.target.value || null)}
          >
            <option value="">All FSC groups</option>
            {fscGroups.map((o) => (
              <option key={o.value} value={o.value}>{o.label} ({o.count})</option>
            ))}
          </select>
        </div>
        <div className="bi-slicer-field">
          <label htmlFor="bi-slicer-bay">Location bay</label>
          <select
            id="bi-slicer-bay"
            value={slicers.locationBay ?? ""}
            onChange={(e) => onUpdateSlicer("locationBay", e.target.value || null)}
          >
            <option value="">All locations</option>
            {locationBays.map((o) => (
              <option key={o.value} value={o.value}>{o.label} ({o.count})</option>
            ))}
          </select>
        </div>
        <div className="bi-slicer-field">
          <label htmlFor="bi-slicer-cond">Condition status</label>
          <select
            id="bi-slicer-cond"
            value={slicers.conditionStatus ?? ""}
            onChange={(e) => onUpdateSlicer("conditionStatus", e.target.value || null)}
          >
            <option value="">All conditions</option>
            {conditionStatuses.map((o) => (
              <option key={o.value} value={o.value}>{o.label} ({o.count})</option>
            ))}
          </select>
        </div>
        <div className="bi-slicer-field">
          <label htmlFor="bi-slicer-q">Quick search</label>
          <input
            id="bi-slicer-q"
            value={slicers.search}
            onChange={(e) => onUpdateSlicer("search", e.target.value)}
            placeholder="ID, name, P/N, NSN…"
          />
        </div>
      </div>

      {hasAnySlicer(slicers) && (
        <div className="bi-chip-row">
          <span className="bi-section-label">
            <Filter size={11} className="gc4-icon-va" /> Active
          </span>
          {chips.map((chip) => (
            <button
              key={chip.key}
              type="button"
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
            </button>
          ))}
          <button
            type="button"
            className="linklike"
            onClick={() => {
              void EMPTY_SLICERS;
              onResetAll();
            }}
          >
            <RotateCcw size={12} className="gc4-icon-va" /> Reset all
          </button>
        </div>
      )}
    </section>
  );
}
