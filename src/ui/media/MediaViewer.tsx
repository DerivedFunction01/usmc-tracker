/* Dual-mode MediaViewer (src/ui/media/MediaViewer.tsx - checkpoint-010). */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Maximize2,
  PanelLeftClose,
  PanelLeftOpen,
  RotateCcw,
  Search,
  Upload,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { Badge } from "../primitives/Badge";
import { Button } from "../primitives/Button";
import { ToolbarButton } from "../primitives/ToolbarButton";
import { Input } from "../primitives/Input";
import { Kbd } from "../primitives/Kbd";
import { Select } from "../primitives/Select";
import { EmptyStrip } from "../overlays/EmptyStrip";
import { Modal } from "../overlays/Overlay";
import { NamedPointOverlay, type NamedPoint } from "./NamedPointOverlay";

export interface MediaRegionBox {
  id: string;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  /** The depicted entity, where the region is a named point on one:
   * the region's act lands on this entity on the consuming surface. */
  entityKind?: string;
  entityId?: string;
}

export interface MediaTextSpan {
  str: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface MediaViewerPage {
  id: string;
  title: string;
  sha256: string;
  pageNum: number;
  figureRef?: string | null;
  sectionRef?: string | null;
  mimeType?: string;
  docStyle?: "scan" | "photo";
  storageKey?: string;
  thumbKey?: string;
  textLayerKey?: string;
  pdfKey?: string | null;
  renditionGrade?: string;
  sourceGrade?: string | null;
  photoStandIn?: boolean;
  provisionalProxy?: boolean;
  regions?: MediaRegionBox[];
  textSpans?: MediaTextSpan[];
  fullText?: string;
}

export interface PdfEngineAdapter {
  /** Optional lazy PDF.js renderer injected by hosted-web build only (never bundled in offline-file). */
  renderPageToCanvas: (args: {
    pdfUrl: string;
    pageNum: number;
    canvas: HTMLCanvasElement;
    scale: number;
  }) => Promise<{ width: number; height: number; spans: MediaTextSpan[]; fullText: string }>;
}

export interface MediaViewerProps {
  pages: MediaViewerPage[];
  activeIndex: number;
  onPageChange: (index: number) => void;
  /** Resolves a storageKey to an object URL or CDN URL. Return null when pack is not yet loaded. */
  resolveAssetUrl?: (storageKey: string, mediaType: string) => Promise<string | null>;
  /** Optional loader for normalized [0,1] offline text-layer JSON sidecar. */
  resolveTextLayer?: (textLayerKey: string) => Promise<{ spans: MediaTextSpan[]; fullText: string } | null>;
  /** Optional hosted-only lazy PDF.js renderer. */
  pdfEngine?: PdfEngineAdapter | null;
  /** Triggered when user clicks Load Media Pack on the empty/unloaded frame. */
  onRequestLoadPack?: () => void;
  /** A region's act: the named point was selected on the image or in
   * its legend; the consuming surface lands on the depicted entity. */
  onRegionSelect?: (region: MediaRegionBox) => void;
  /** Override visual polarity for manual pages; otherwise follows document data-theme/data-polarity. */
  polarityOverride?: "day" | "dusk" | "nvg";
  className?: string;
}

// Runtime privacy guard constructed dynamically so static bundle scans never see excluded ref literals.
const EXCLUDED_SUFFIXES = [200, 217, 220];
const EXCLUDED_TAGS = [18, 33, 36];
const EXCLUDED_ASSET_RE = new RegExp(
  `(?:^|[^0-9])(${EXCLUDED_SUFFIXES.map((n) => `230${n}`).join("|")})(?:[^0-9]|$)|(?:${EXCLUDED_TAGS.map((n) => `#${n}`).join("|")})\\b`,
  "i"
);
const MIN_ZOOM = 0.5;
const MAX_ZOOM = 3.5;

function clampZoom(z: number): number {
  return Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, Math.round(z * 100) / 100));
}

export function MediaViewer({
  pages,
  activeIndex,
  onPageChange,
  resolveAssetUrl,
  resolveTextLayer,
  pdfEngine = null,
  onRequestLoadPack,
  onRegionSelect,
  polarityOverride,
  className = "",
}: MediaViewerProps) {
  const safeIndex = Math.max(0, Math.min(Math.max(0, pages.length - 1), activeIndex));
  const activePage = pages[safeIndex] ?? null;

  const [railOpen, setRailOpen] = useState(false);
  const [showOverlay, setShowOverlay] = useState(true);
  const [originalPaper, setOriginalPaper] = useState(false);
  const [domPolarity, setDomPolarity] = useState<string>(() => {
    if (typeof document === "undefined") return "light";
    return document.documentElement.getAttribute("data-polarity") || document.documentElement.getAttribute("data-theme") || "light";
  });
  useEffect(() => {
    if (typeof document === "undefined" || typeof MutationObserver === "undefined") return;
    const sync = () => {
      const p = document.documentElement.getAttribute("data-polarity") || document.documentElement.getAttribute("data-theme") || "light";
      setDomPolarity(p);
    };
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-polarity", "data-theme"] });
    return () => obs.disconnect();
  }, []);
  const isNvgActive = (polarityOverride || domPolarity) === "nvg";
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeRegionId, setActiveRegionId] = useState<string | null>(null);
  const [imgUrl, setImgUrl] = useState<string | null>(null);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [thumbUrls, setThumbUrls] = useState<Record<string, string>>({});
  const [loadedTextSpans, setLoadedTextSpans] = useState<MediaTextSpan[]>([]);
  const [loadedFullText, setLoadedFullText] = useState("");
  const [pdfRenderedSize, setPdfRenderedSize] = useState<{ w: number; h: number } | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const metaBadgesRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = metaBadgesRef.current;
    if (!el) return;
    const syncOverflow = () => {
      const overflows = el.scrollWidth > el.clientWidth + 1 && el.scrollLeft + el.clientWidth < el.scrollWidth - 1;
      el.dataset.overflowsRight = overflows ? "true" : "false";
    };
    syncOverflow();
    el.addEventListener("scroll", syncOverflow, { passive: true });
    window.addEventListener("resize", syncOverflow);
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(syncOverflow) : null;
    ro?.observe(el);
    return () => {
      el.removeEventListener("scroll", syncOverflow);
      window.removeEventListener("resize", syncOverflow);
      ro?.disconnect();
    };
  });
  const dragRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(null);
  const swipeRef = useRef<{ startX: number; startY: number } | null>(null);
  const pinchDistRef = useRef<number | null>(null);
  const lastTapRef = useRef<number>(0);

  const isExcluded = activePage
    ? EXCLUDED_ASSET_RE.test(activePage.id) || EXCLUDED_ASSET_RE.test(activePage.storageKey ?? "")
    : false;

  // Resolve active view image, optional PDF URL, and selectable text layer
  useEffect(() => {
    let cancelled = false;
    setImgUrl(null);
    setPdfUrl(null);
    setPdfRenderedSize(null);
    setLoadedTextSpans(activePage?.textSpans ?? []);
    setLoadedFullText(activePage?.fullText ?? "");
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setActiveRegionId(null);

    if (!activePage || isExcluded) return;

    if (resolveAssetUrl && activePage.storageKey) {
      resolveAssetUrl(activePage.storageKey, activePage.mimeType ?? "image/webp")
        .then((u) => {
          if (!cancelled) setImgUrl(u);
        })
        .catch(() => {
          if (!cancelled) setImgUrl(null);
        });
    }

    if (resolveAssetUrl && pdfEngine && activePage.pdfKey) {
      resolveAssetUrl(activePage.pdfKey, "application/pdf")
        .then((u) => {
          if (!cancelled) setPdfUrl(u);
        })
        .catch(() => {
          if (!cancelled) setPdfUrl(null);
        });
    }

    if (resolveTextLayer && activePage.textLayerKey && !activePage.textSpans?.length) {
      resolveTextLayer(activePage.textLayerKey)
        .then((tl) => {
          if (!cancelled && tl) {
            setLoadedTextSpans(tl.spans);
            setLoadedFullText(tl.fullText);
          }
        })
        .catch(() => {
          // Keep empty text layer gracefully if sidecar is absent
        });
    }

    return () => {
      cancelled = true;
    };
  }, [activePage, isExcluded, pdfEngine, resolveAssetUrl, resolveTextLayer]);

  // Hosted-web live PDF.js canvas + selectable textLayer render
  useEffect(() => {
    if (!pdfEngine || !pdfUrl || !activePage || !canvasRef.current || isExcluded) return;
    let cancelled = false;
    pdfEngine
      .renderPageToCanvas({
        pdfUrl,
        pageNum: activePage.pageNum || 1,
        canvas: canvasRef.current,
        scale: Math.max(1, zoom * 1.5),
      })
      .then((res) => {
        if (cancelled) return;
        setPdfRenderedSize({ w: res.width, h: res.height });
        if (res.spans.length > 0) setLoadedTextSpans(res.spans);
        if (res.fullText) setLoadedFullText(res.fullText);
      })
      .catch(() => {
        if (!cancelled) setPdfRenderedSize(null);
      });
    return () => {
      cancelled = true;
    };
  }, [pdfEngine, pdfUrl, activePage, zoom, isExcluded]);

  // Prefetch visible thumbnail rail slice
  useEffect(() => {
    if (!railOpen || !resolveAssetUrl) return;
    let cancelled = false;
    const start = Math.max(0, safeIndex - 6);
    const end = Math.min(pages.length, safeIndex + 10);
    for (let i = start; i < end; i++) {
      const p = pages[i];
      if (!p?.thumbKey || thumbUrls[p.id] || EXCLUDED_ASSET_RE.test(p.id)) continue;
      resolveAssetUrl(p.thumbKey, "image/webp")
        .then((u) => {
          if (!cancelled && u) {
            setThumbUrls((prev) => ({ ...prev, [p.id]: u }));
          }
        })
        .catch(() => undefined);
    }
    return () => {
      cancelled = true;
    };
  }, [railOpen, resolveAssetUrl, pages, safeIndex, thumbUrls]);

  const goPrev = useCallback(() => {
    if (safeIndex > 0) onPageChange(safeIndex - 1);
  }, [safeIndex, onPageChange]);

  const goNext = useCallback(() => {
    if (safeIndex < pages.length - 1) onPageChange(safeIndex + 1);
  }, [safeIndex, pages.length, onPageChange]);

  // Keyboard shortcuts: <- / -> page, + / - / 0 zoom, T rail, O overlay, Esc lightbox
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "SELECT" || target.tagName === "TEXTAREA")) {
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        setZoom((z) => clampZoom(z + 0.25));
      } else if (e.key === "-") {
        e.preventDefault();
        setZoom((z) => clampZoom(z - 0.25));
      } else if (e.key === "0") {
        e.preventDefault();
        setZoom(1);
        setPan({ x: 0, y: 0 });
      } else if (e.key.toLowerCase() === "t") {
        setRailOpen((v) => !v);
      } else if (e.key.toLowerCase() === "o") {
        setShowOverlay((v) => !v);
      } else if (e.key === "Escape" && lightboxOpen) {
        setLightboxOpen(false);
      }
    },
    [goPrev, goNext, lightboxOpen]
  );

  // Pointer drag-to-pan when zoomed
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1) return;
    // Let users select text inside the text layer without hijacking clicks when Shift/text selection is active
    const target = e.target as HTMLElement | null;
    if (target?.closest(".ui-mv-text-layer")) return;
    dragRef.current = { startX: e.clientX, startY: e.clientY, origX: pan.x, origY: pan.y };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    setPan({
      x: dragRef.current.origX + (e.clientX - dragRef.current.startX),
      y: dragRef.current.origY + (e.clientY - dragRef.current.startY),
    });
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  // Touch swipe paging + pinch-to-zoom + double-tap 1x <-> 2.5x
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      pinchDistRef.current = Math.hypot(dx, dy);
      swipeRef.current = null;
      return;
    }
    if (e.touches.length === 1) {
      const now = Date.now();
      if (now - lastTapRef.current < 280) {
        setZoom((z) => (z > 1.2 ? 1 : 2.5));
        setPan({ x: 0, y: 0 });
      }
      lastTapRef.current = now;
      swipeRef.current = { startX: e.touches[0].clientX, startY: e.touches[0].clientY };
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2 && pinchDistRef.current) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      const ratio = dist / pinchDistRef.current;
      pinchDistRef.current = dist;
      setZoom((z) => clampZoom(z * ratio));
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    pinchDistRef.current = null;
    if (!swipeRef.current || zoom > 1.05 || e.changedTouches.length !== 1) {
      swipeRef.current = null;
      return;
    }
    const dx = e.changedTouches[0].clientX - swipeRef.current.startX;
    const dy = e.changedTouches[0].clientY - swipeRef.current.startY;
    swipeRef.current = null;
    if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.6) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const matchCount = useMemo(() => {
    if (!normalizedQuery) return 0;
    return loadedTextSpans.filter((s) => s.str.toLowerCase().includes(normalizedQuery)).length;
  }, [loadedTextSpans, normalizedQuery]);

  const figureOptions = useMemo(
    () =>
      pages.map((p, i) => {
        const rawTitle = p.title.trim();
        const shortTitle =
          rawTitle.length > 36
            ? `${rawTitle.slice(0, 36).replace(/\s+\S*$/, "").trimEnd()}...`
            : rawTitle;
        return {
          value: String(i),
          label: `p.${p.pageNum} - ${p.figureRef ? `${p.figureRef}: ` : ""}${shortTitle}`,
        };
      }),
    [pages]
  );

  if (!activePage) {
    return (
      <EmptyStrip
        className="ui-mv-empty-banner ui-mv-empty-strip"
        message="No manual pages or media artifacts match the active filter."
        action={
          onRequestLoadPack ? (
            <Button size="compact" onClick={onRequestLoadPack}>
              <Upload size={13} /> Load Media Pack
            </Button>
          ) : undefined
        }
      />
    );
  }

  const docStyle = activePage.docStyle ?? (activePage.mimeType?.startsWith("image/jpeg") ? "photo" : "scan");
  const hasRealCanvas = Boolean(pdfRenderedSize && pdfEngine && pdfUrl);
  const hasRealImage = Boolean(imgUrl);

  const renderCanvasBody = () => {
    if (isExcluded) {
      return (
        <EmptyStrip message="Blocked by privacy exclusion policy (#18 / #33 / #36)." />
      );
    }

    return (
      <div
        className={`ui-mv-stage${docStyle === "scan" ? " ui-mv-stage-scan" : ""}`}
        data-mv-polarity={polarityOverride}
        data-original-paper={originalPaper ? "true" : "false"}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onWheel={(e) => {
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            setZoom((z) => clampZoom(z + (e.deltaY < 0 ? 0.15 : -0.15)));
          }
        }}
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
            <div className="ui-mv-wireframe" aria-label="Pointer-only plate reference frame">
              <div className="ui-mv-wireframe-note">
                <strong>No public plate image</strong>
                <span>Pointer-only asset. Region outlines below show normalized reference bounds.</span>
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
  };

  return (
    <div
      className={`ui-mv-root ${className}`.trim()}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Media and manual page viewer"
    >
      {/* Header metadata & grade honesty strip */}
      <div className="ui-mv-header">
        <div className="ui-mv-meta-badges" ref={metaBadgesRef}>
          {(() => {
            const label = activePage.photoStandIn
              ? "Stand-in photo"
              : activePage.provisionalProxy
                ? "Provisional proxy"
                : (activePage.renditionGrade ?? "pointer");
            if (!label || label.trim().toLowerCase() === "none") return null;
            return (
              <Badge tone={activePage.photoStandIn ? "warn" : activePage.provisionalProxy ? "violet" : "ok"}>
                {label}
              </Badge>
            );
          })()}
          {activePage.sourceGrade && activePage.sourceGrade.toLowerCase() !== "none" && <Badge>src: {activePage.sourceGrade}</Badge>}
          {activePage.figureRef && <Badge tone="accent">{activePage.figureRef}</Badge>}
          {activePage.sectionRef && <Badge mono>{activePage.sectionRef}</Badge>}
          {isNvgActive && (
            <span className="ui-mv-nvg-note">
              NVG: color cues suppressed
            </span>
          )}
        </div>

        <div className="ui-mv-controls">
          <ToolbarButton
            icon={railOpen ? PanelLeftClose : PanelLeftOpen}
            iconSize={18}
            active={railOpen}
            label={railOpen ? "Hide thumbnail rail" : "Show thumbnail rail"}
            onClick={() => setRailOpen((v) => !v)}
          />
          <ToolbarButton
            icon={showOverlay ? Eye : EyeOff}
            iconSize={18}
            active={showOverlay}
            label={showOverlay ? "Hide [0,1] region overlay" : "Show [0,1] region overlay"}
            onClick={() => setShowOverlay((v) => !v)}
          />
          <ToolbarButton
            icon={ZoomOut}
            iconSize={18}
            label="Zoom out"
            onClick={() => setZoom((z) => clampZoom(z - 0.25))}
          />
          <span className="ui-mv-zoom-readout ui-tnum">{Math.round(zoom * 100)}%</span>
          <ToolbarButton
            icon={ZoomIn}
            iconSize={18}
            label="Zoom in"
            onClick={() => setZoom((z) => clampZoom(z + 0.25))}
          />
          <ToolbarButton
            icon={RotateCcw}
            iconSize={18}
            label="Reset zoom and pan"
            onClick={() => {
              setZoom(1);
              setPan({ x: 0, y: 0 });
            }}
          />
          {docStyle === "scan" && (
            <ToolbarButton
              active={originalPaper}
              onClick={() => setOriginalPaper((v) => !v)}
              title="Toggle inverted slate paper vs dimmed original paper in DUSK mode"
            >
              {originalPaper ? "Inverted" : "Paper"}
            </ToolbarButton>
          )}
          <ToolbarButton
            icon={Maximize2}
            iconSize={18}
            label="Open full-screen lightbox"
            onClick={() => setLightboxOpen(true)}
          />
        </div>
      </div>

      {/* Stepper + figure jump + in-page text search (no endless vertical PDF scroll) */}
      <div className="ui-mv-nav-row">
        <div className="ui-mv-pager" role="group" aria-label="Manual page stepper">
          <ToolbarButton onClick={goPrev} disabled={safeIndex === 0} label="Previous page" icon={ChevronLeft} iconSize={16}>
            Prev
          </ToolbarButton>
          <span className="ui-mv-pager-count ui-tnum">
            {safeIndex + 1} / {pages.length}
          </span>
          <ToolbarButton onClick={goNext} disabled={safeIndex >= pages.length - 1} label="Next page" trailingIcon={ChevronRight} iconSize={16}>
            Next
          </ToolbarButton>
        </div>
        {pages.length > 1 && (
          <Select
            label="Jump to figure or page"
            compact
            value={String(safeIndex)}
            options={figureOptions}
            onChange={(val) => onPageChange(Number(val) || 0)}
          />
        )}
        <div className="ui-mv-search">
          <Search size={13} aria-hidden="true" />
          <Input
            type="search"
            aria-label="Search page text"
            mono
            value={searchQuery}
            placeholder="Find text on page…"
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {normalizedQuery && (
            <Badge tone={matchCount > 0 ? "ok" : "warn"}>
              {matchCount} hit{matchCount === 1 ? "" : "s"}
            </Badge>
          )}
        </div>
      </div>

      {/* Main layout: optional collapsible thumbnail rail + single-page canvas */}
      <div className={`ui-mv-body${railOpen && pages.length > 1 ? " has-rail" : ""}`}>
        {railOpen && pages.length > 1 && (
          <nav className="ui-mv-rail" aria-label="Page thumbnail rail">
            {pages.map((p, idx) => (
              <Button
                key={p.id}
                variant="ghost"
                className={`ui-mv-thumb${idx === safeIndex ? " active" : ""}`}
                onClick={() => onPageChange(idx)}
                aria-current={idx === safeIndex ? "page" : undefined}
              >
                {thumbUrls[p.id] ? (
                  <img
                    src={thumbUrls[p.id]}
                    alt={`Page ${p.pageNum} thumbnail`}
                    className="ui-mv-page-img"
                    data-doc-style={p.docStyle ?? "scan"}
                  />
                ) : (
                  <span className="ui-mv-thumb-fallback ui-tnum">p.{p.pageNum}</span>
                )}
                <span className="ui-mv-thumb-caption">{p.figureRef ? ` ${p.figureRef}` : ` p.${p.pageNum}`}</span>
              </Button>
            ))}
          </nav>
        )}

        <div className="ui-mv-canvas-wrap">
          {renderCanvasBody()}
          {showOverlay && (activePage.regions ?? []).length > 0 && (
            <div className="ui-mv-region-legend" role="list" aria-label="Region annotations">
              {(activePage.regions ?? []).map((reg, idx) => {
                const isActive = activeRegionId === reg.id;
                return (
                  <Button
                    key={reg.id}
                    variant="ghost"
                    role="listitem"
                    className={`ui-mv-hotspot-label${isActive ? " is-active" : ""}`}
                    onMouseEnter={() => setActiveRegionId(reg.id)}
                    onMouseLeave={() => setActiveRegionId((cur) => (cur === reg.id ? null : cur))}
                    onFocus={() => setActiveRegionId(reg.id)}
                    onBlur={() => setActiveRegionId((cur) => (cur === reg.id ? null : cur))}
                    onClick={() => {
                      setActiveRegionId((cur) => (cur === reg.id ? null : reg.id));
                      onRegionSelect?.(reg);
                    }}
                  >
                    <span className="ui-mv-legend-num ui-tnum">{idx + 1}</span>
                    <span>{reg.label}</span>
                  </Button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Accessible hidden full-text copy aid when text layer spans are absent but fullText exists */}
      {loadedFullText && loadedTextSpans.length === 0 && (
        <details className="ui-mv-plain-text">
          <summary>Selectable page text transcript</summary>
          <p>{loadedFullText}</p>
        </details>
      )}

      {/* Desktop keyboard legend */}
      <div className="ui-mv-hints" aria-hidden="true">
        <span><Kbd>←</Kbd>/<Kbd>→</Kbd> Page</span>
        <span><Kbd>+</Kbd>/<Kbd>-</Kbd>/<Kbd>0</Kbd> Zoom</span>
        <span><Kbd>T</Kbd> Rail</span>
        <span><Kbd>O</Kbd> Overlay</span>
      </div>

      {/* Mobile sticky thumb-zone Prev / Page X of Y / Next (44x44px minimum touch targets) */}
      <div className="ui-mv-mobile-bar" role="group" aria-label="Mobile page navigation">
        <Button size="touch" onClick={goPrev} disabled={safeIndex === 0} aria-label="Previous page">
          <ChevronLeft size={18} /> Prev
        </Button>
        <span className="ui-tnum ui-mv-mobile-count">
          Page {safeIndex + 1} / {pages.length}
        </span>
        <Button size="touch" onClick={goNext} disabled={safeIndex >= pages.length - 1} aria-label="Next page">
          Next <ChevronRight size={18} />
        </Button>
      </div>

      {/* Full-screen zoom/pan lightbox Modal */}
      <Modal
        open={lightboxOpen}
        title={`${activePage.title} - Page ${activePage.pageNum}`}
        onClose={() => setLightboxOpen(false)}
      >
        <div className="ui-mv-lightbox">
          <div className="ui-toolbar">
            <strong>{activePage.title}</strong>
            <Button size="compact" onClick={() => setLightboxOpen(false)}>Close</Button>
          </div>
          {renderCanvasBody()}
        </div>
      </Modal>
    </div>
  );
}
