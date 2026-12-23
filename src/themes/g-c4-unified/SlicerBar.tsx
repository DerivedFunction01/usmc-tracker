/** Extracted SlicerBar component (P2 refactor to keep BiDashboard < 700 lines). */
import { useState } from "react";
import { Bookmark, Filter, RotateCcw } from "lucide-react";
import { Button, Field, Input, Select } from "../../ui";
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
          <Button
            key={bm.id}
            size="compact"
            className={activeBookmarkId === bm.id ? "bi-bookmark-btn active" : "bi-bookmark-btn"}
            onClick={() => onApplyBookmark(bm)}
            title={bm.description}
          >
            {bm.label}
          </Button>
        ))}
        <Button
          size="compact"
          className="bi-bookmark-btn"
          onClick={() => setShowSave((v) => !v)}
        >
          + Save view
        </Button>
        {showSave && (
          <span className="row gc4-m0">
            <Input
              value={bmName}
              onChange={(e) => setBmName(e.target.value)}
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
          </span>
        )}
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
            placeholder="ID, name, P/N, NSN…"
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
