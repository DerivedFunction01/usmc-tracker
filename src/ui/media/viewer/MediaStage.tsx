import type { Dispatch, Ref, SetStateAction } from "react";
import { Upload } from "lucide-react";
import { Button } from "../../primitives/Button";
import { Icon } from "../../primitives/Icon";
import { EmptyStrip } from "../../overlays/EmptyStrip";
import { NamedPointOverlay, type NamedPoint } from "../NamedPointOverlay";
import type { MediaRegionBox, MediaTextSpan, MediaViewerPage } from "./mediaViewerTypes";

export interface MediaStageProps {
  activePage: MediaViewerPage;
  docStyle: "scan" | "photo";
  isExcluded: boolean;
  heldBytes: boolean;
  onRequestLoadPack?: () => void;
  hasRealCanvas: boolean;
  hasRealImage: boolean;
  imgUrl: string | null;
  canvasRef: Ref<HTMLCanvasElement>;
  showOverlay: boolean;
  activeRegionId: string | null;
  setActiveRegionId: Dispatch<SetStateAction<string | null>>;
  onRegionSelect?: (region: MediaRegionBox) => void;
  loadedTextSpans: MediaTextSpan[];
  normalizedQuery: string;
  pan: { x: number; y: number };
  zoom: number;
  originalPaper: boolean;
  polarityOverride?: "day" | "dusk" | "nvg";
  onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => void;
  onPointerMove: (e: React.PointerEvent<HTMLDivElement>) => void;
  onPointerUp: () => void;
  onTouchStart: (e: React.TouchEvent<HTMLDivElement>) => void;
  onTouchMove: (e: React.TouchEvent<HTMLDivElement>) => void;
  onTouchEnd: (e: React.TouchEvent<HTMLDivElement>) => void;
  onWheelZoom: (e: React.WheelEvent<HTMLDivElement>) => void;
}

/** The viewer's stage: the rendered page or canvas under its
 * transform, the wireframe reference frame where no image
 * stands, the named-point overlay, and the selectable text
 * layer. Gesture and zoom state stand in the viewer; the stage
 * renders them. */
export function MediaStage({
  activePage,
  docStyle,
  isExcluded,
  heldBytes,
  onRequestLoadPack,
  hasRealCanvas,
  hasRealImage,
  imgUrl,
  canvasRef,
  showOverlay,
  activeRegionId,
  setActiveRegionId,
  onRegionSelect,
  loadedTextSpans,
  normalizedQuery,
  pan,
  zoom,
  originalPaper,
  polarityOverride,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onTouchStart,
  onTouchMove,
  onTouchEnd,
  onWheelZoom,
}: MediaStageProps) {
  if (isExcluded) {
    return (
      <EmptyStrip message="Blocked by privacy exclusion policy." />
    );
  }

  return (
    <div
      className={`ui-mv-stage${docStyle === "scan" ? " ui-mv-stage-scan" : ""}`}
      data-mv-polarity={polarityOverride}
      data-original-paper={originalPaper ? "true" : "false"}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onWheel={onWheelZoom}
    >
      <div
        className="ui-mv-transform"
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
        }}
      >
        {hasRealCanvas ? (
          <canvas
            ref={canvasRef}
            className="ui-mv-page-img"
            data-doc-style={docStyle}
            aria-label={`${activePage.title} page ${activePage.pageNum}`}
          />
        ) : hasRealImage ? (
          <img
            src={imgUrl ?? ""}
            alt={`${activePage.title} page ${activePage.pageNum}`}
            className="ui-mv-page-img"
            data-doc-style={docStyle}
            draggable={false}
          />
        ) : (
          <div className="ui-mv-wireframe" aria-label="Plate reference frame">
            <div className="ui-mv-wireframe-note">
              {heldBytes ? (
                <>
                  <strong>Plate image not loaded</strong>
                  {onRequestLoadPack && (
                    <Button size="compact" onClick={onRequestLoadPack}>
                      <Icon as={Upload} size={14} /> Load asset pack
                    </Button>
                  )}
                </>
              ) : (
                <strong>No rendition held</strong>
              )}
            </div>
            <div className="ui-mv-wireframe-surface" role="img" aria-label="Normalized region reference frame">
              {showOverlay && (activePage.regions ?? []).length > 0 && (
                <div className="ui-mv-hotspot-layer">
                  {(activePage.regions ?? []).map((reg, idx) => {
                    const isActive = activeRegionId === reg.id;
                    const cornerClass = ["is-corner-tl", "is-corner-tr", "is-corner-br", "is-corner-bl"][idx % 4];
                    return (
                      <div
                        key={reg.id}
                        className={`ui-mv-region-box ${cornerClass}${isActive ? " is-active" : ""}`}
                        style={{
                          left: `${reg.x * 100}%`,
                          top: `${reg.y * 100}%`,
                          width: `${Math.max(10, reg.w * 100)}%`,
                          height: `${Math.max(12, reg.h * 100)}%`,
                        }}
                        title={reg.label}
                        onMouseEnter={() => setActiveRegionId(reg.id)}
                        onMouseLeave={() => setActiveRegionId((cur) => (cur === reg.id ? null : cur))}
                        onClick={() => setActiveRegionId((cur) => (cur === reg.id ? null : reg.id))}
                      >
                        <span className={`ui-mv-region-idx ${cornerClass} ui-tnum`}>{idx + 1}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Named points over a real rendered page or image: the one
            overlay component, each point an act landing on the
            entity it depicts. */}
        {(hasRealCanvas || hasRealImage) && showOverlay && (activePage.regions ?? []).length > 0 && (
          <NamedPointOverlay
            points={(activePage.regions ?? []).map((reg, idx): NamedPoint => ({
              id: reg.id,
              badge: String(idx + 1),
              label: reg.label,
              x: reg.x + reg.w / 2,
              y: reg.y + reg.h / 2,
              w: reg.w,
              h: reg.h,
              active: activeRegionId === reg.id,
            }))}
            onSelect={(id) => {
              const reg = (activePage.regions ?? []).find((r) => r.id === id);
              setActiveRegionId((cur) => (cur === id ? null : id));
              if (reg) onRegionSelect?.(reg);
            }}
          />
        )}

        {/* Transparent selectable DOM text layer aligned 1:1 over canvas/image */}
        {loadedTextSpans.length > 0 && (
          <div className="ui-mv-text-layer" aria-label="Selectable PDF text layer">
            {loadedTextSpans.map((span, idx) => {
              const isHit = Boolean(normalizedQuery && span.str.toLowerCase().includes(normalizedQuery));
              return (
                <span
                  key={`${idx}-${span.x}-${span.y}`}
                  className={`ui-mv-text-span${isHit ? " ui-mv-text-hit" : ""}`}
                  style={{
                    left: `${span.x * 100}%`,
                    top: `${span.y * 100}%`,
                    width: `${span.w * 100}%`,
                    height: `${span.h * 100}%`,
                  }}
                >
                  {span.str}{" "}
                </span>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
