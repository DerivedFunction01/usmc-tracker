import { humanLabel } from "../../../core/domain/humanLabels";
/** Corpus media_mappings Explorer (bidirectional Entity <-> Artifact navigation + derived coverage-gaps queue).
 * Wired onto AssetCache (offline IndexedDbCache via store.assetUrl()) and optional hosted lazy PDF.js engine.
 * Preserves full text selection, copy, and in-page search on manual PDFs with zero runtime PDF.js WASM bloat offline. */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Badge,
  Button,
  Drawer,
  MediaViewer,
  PaginationBar,
  SplitPane,
  createHostedPdfEngine,
  usePagination,
  type MediaViewerPage,
} from "../../../ui";
import { AlertCircle, ArrowLeftRight, FileImage, Link2, Upload } from "lucide-react";
import {
  useMediaMappings,
  type MediaRelation,
} from "../../../core/ports";

export interface MediaMappingsTabProps {
  population: string;
}

type MediaMode = "assets" | "entities" | "gaps";

export function MediaMappingsTab({ population }: MediaMappingsTabProps) {
  const port = useMediaMappings(population);
  const [mode, setMode] = useState<MediaMode>("assets");
  const [relFilter, setRelFilter] = useState<"all" | MediaRelation>("all");
  const [standInOnly, setStandInOnly] = useState(false);
  const [selectedAssetId, setSelectedAssetId] = useState<string>("");
  const [selectedEntityId, setSelectedEntityId] = useState<string>("");
  const [packStatus, setPackStatus] = useState<string>("");
  const [mobileViewerOpen, setMobileViewerOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Lazy hosted-only PDF.js engine (returns null in offline-file builds; zero WASM bloat)
  const pdfEngine = useMemo(() => createHostedPdfEngine(), []);

  // Reset selection cleanly when switching EAF <-> MT (zero cross-pack leakage)
  useEffect(() => {
    setSelectedAssetId(port.assets[0]?.asset_id ?? "");
    setSelectedEntityId(port.uniqueEntities[0]?.entity_id ?? "");
    setRelFilter("all");
    setStandInOnly(false);
  }, [port.populationKey, port.assets, port.uniqueEntities]);

  const filteredAssets = useMemo(() => {
    return port.assets.filter((a) => {
      if (standInOnly && !a.photo_stand_in && !a.provisional_proxy) return false;
      if (relFilter !== "all") {
        return port.mappingsForAsset(a.asset_id).some((m) => m.relation === relFilter);
      }
      return true;
    });
  }, [port, standInOnly, relFilter]);

  const activeAssetIndex = useMemo(() => {
    const idx = filteredAssets.findIndex((a) => a.asset_id === selectedAssetId);
    return idx >= 0 ? idx : 0;
  }, [filteredAssets, selectedAssetId]);

  const [filtersOpen, setFiltersOpen] = useState<boolean>(() =>
    typeof window === "undefined" ? true : window.innerWidth > 640 && window.innerHeight > 500
  );
  useEffect(() => {
    const syncFiltersOpen = () => {
      setFiltersOpen(window.innerWidth > 640 && window.innerHeight > 500);
    };
    window.addEventListener("resize", syncFiltersOpen);
    return () => window.removeEventListener("resize", syncFiltersOpen);
  }, []);

  const activeAsset = filteredAssets[activeAssetIndex] ?? null;
  const assetPager = usePagination(filteredAssets, { initialPageSize: 6, pageSizes: [6, 12, 25] });

  const assetMappings = useMemo(
    () => (activeAsset ? port.mappingsForAsset(activeAsset.asset_id) : []),
    [activeAsset, port]
  );

  const entityMappings = useMemo(
    () => (selectedEntityId ? port.mappingsForEntity(selectedEntityId) : []),
    [selectedEntityId, port]
  );

  // Resolve content-addressed media payload URL and optional offline text-layer JSON through port
  const resolveAssetUrl = port.resolveAssetUrl;
  const resolveTextLayer = port.resolveTextLayer;

  const handleLoadPackFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const report = await port.loadAssetPack(bytes);
      setPackStatus(`Loaded ${file.name}: ${report.detail}`);
    } catch (err) {
      setPackStatus(`Pack load failed: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      e.target.value = "";
    }
  };

  const triggerLoadPack = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const viewerPages: MediaViewerPage[] = useMemo(() => {
    return filteredAssets.map((a, idx) => {
      const links = port.mappingsForAsset(a.asset_id);
      const inferredKey = a.view_key ?? `pages/${a.sha256.slice(0, 2)}/${a.sha256}.webp`;
      return {
        id: a.asset_id,
        title: a.title,
        sha256: a.sha256,
        pageNum: a.manual?.page_num ?? idx + 1,
        figureRef: a.manual?.figure_ref ?? a.plate_id,
        sectionRef: a.manual?.section_ref ?? a.system,
        mimeType: a.mime_type ?? "image/webp",
        docStyle: a.doc_style ?? (a.asset_kind === "photo" ? "photo" : "scan"),
        storageKey: inferredKey,
        thumbKey: a.thumb_key,
        textLayerKey: a.text_layer_key ?? a.manual?.text_layer_key,
        pdfKey: a.pdf_key ?? a.manual?.pdf_key ?? null,
        renditionGrade: a.rendition_grade,
        sourceGrade: a.source_grade,
        photoStandIn: a.photo_stand_in,
        provisionalProxy: a.provisional_proxy,
        regions: links.map((m) => {
          const reg = m.region ?? { x: 0.05, y: 0.05, w: 0.9, h: 0.9 };
          return {
            id: m.mapping_id,
            label: `${humanLabel(m.relation)} ${m.entity_id}`,
            x: reg.x,
            y: reg.y,
            w: reg.w,
            h: reg.h,
          };
        }),
      };
    });
  }, [filteredAssets, port]);

  return (
    <section className="bi-card" aria-label="Corpus media mappings explorer">
      <input
        ref={fileInputRef}
        type="file"
        accept=".zip,application/zip"
        hidden
        onChange={handleLoadPackFile}
        aria-label="Load optional media or manual asset pack zip"
      />

      <div className="bi-card-head mm-compact-head">
        <div>
          <h2 className="bi-card-title">
            <ArrowLeftRight size={16} /> Corpus Media Mappings Overlay
          </h2>
          <p className="bi-card-sub mm-sub-desktop">
            {port.assets.length} pointer-only assets (external links), {port.mappings.length} many-to-many links
            ({humanLabel("depicts")} {port.relationCounts.depicts}, {humanLabel("documents")} {port.relationCounts.documents},{" "}
            {humanLabel("evidences")} {port.relationCounts.evidences}), {port.standInCount} photo stand-in{" "}
            , {port.coverageGaps.length} coverage gaps.
          </p>
        </div>
      </div>

      <details className="mm-filters-details" open={filtersOpen} onToggle={(e) => setFiltersOpen(e.currentTarget.open)}>
        <summary className="mm-filters-summary">Filters &amp; Views ({port.assets.length})</summary>
        <div className="gc4-seg-group" role="tablist" aria-label="Media mappings views">
          {([
            ["assets", "By Asset"],
            ["entities", "By Entity"],
            ["gaps", `Coverage Gaps (${port.coverageGaps.length})`],
          ] as const).map(([key, label]) => (
            <Button
              key={key}
              size="compact"
              variant={mode === key ? "primary" : "default"}
              role="tab"
              aria-selected={mode === key}
              onClick={() => setMode(key)}
            >
              {label}
            </Button>
          ))}
          <Button size="compact" onClick={triggerLoadPack}>
            <Upload size={13} /> Load Pack
          </Button>
        </div>

      {packStatus && (
        <div className="bi-card-sub gc4-mb-6" role="status">
          <Badge tone={packStatus.startsWith("Pack load failed") ? "bad" : "ok"}>{packStatus}</Badge>
        </div>
      )}

      <div className="gc4-filter-row">
        {(["all", "depicts", "documents", "evidences"] as const).map((r) => (
          <Button
            key={r}
            size="compact"
            variant={relFilter === r ? "primary" : "default"}
            onClick={() => setRelFilter(r)}
          >
            {r === "all" ? "All relations" : humanLabel(r)}
          </Button>
        ))}
        <label className="wa-inline-check">
          <input
            type="checkbox"
            checked={standInOnly}
            onChange={(e) => setStandInOnly(e.target.checked)}
          />
          photo stand-in / provisional only
        </label>
      </div>
      </details>

      {mode === "assets" && (
        <SplitPane
          primary={
            <div className="mm-detail">
              <MediaViewer
                pages={viewerPages}
                activeIndex={activeAssetIndex}
                onPageChange={(idx) => {
                  const next = filteredAssets[idx];
                  if (next) setSelectedAssetId(next.asset_id);
                }}
                resolveAssetUrl={resolveAssetUrl}
                resolveTextLayer={resolveTextLayer}
                pdfEngine={pdfEngine}
                onRequestLoadPack={triggerLoadPack}
              />

              {activeAsset && (
                <>
                  <div className="wa-kv-list gc4-mt-10">
                    <div><span>Asset ID</span><code>{activeAsset.asset_id}</code></div>
                    <div><span>SHA-256 Pointer</span><code>{activeAsset.sha256}</code></div>
                    <div><span>Rendition Grade / State</span><strong>{humanLabel(activeAsset.rendition_grade)} / {humanLabel(activeAsset.rendition_state)}</strong></div>
                    <div><span>Stand-In / Proxy</span><strong>{activeAsset.photo_stand_in ? "Yes (stand-in)" : activeAsset.provisional_proxy ? "Provisional proxy" : "No"}</strong></div>
                    <div><span>Source Pack</span><code>{activeAsset.source_pack}</code></div>
                    <div><span>BLOBs Embedded</span><strong>false (pointer-only)</strong></div>
                  </div>

                  <h4>Linked Entities ({assetMappings.length})</h4>
                  <div role="list" className="mm-link-list">
                    {assetMappings.map((m) => (
                      <div role="listitem" key={m.mapping_id}>
                        <Button
                          size="compact"
                          onClick={() => {
                            setSelectedEntityId(m.entity_id);
                            setMode("entities");
                          }}
                        >
                          <Link2 size={13} /> <strong>{humanLabel(m.relation)}</strong> &rarr; {m.entity_kind}:<code>{m.entity_id}</code>
                        </Button>
                        <span className="bi-card-sub">
                          {m.region ? ` [${m.region.x}, ${m.region.y}, ${m.region.w}, ${m.region.h}]` : ""}
                          {m.photo_stand_in ? " (stand-in)" : ""}
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          }
          secondary={
            <div className="mm-list">
              {assetPager.pageItems.map((a) => (
                <button
                  key={a.asset_id}
                  type="button"
                  className={`mm-row${activeAsset?.asset_id === a.asset_id ? " active" : ""}`}
                  onClick={() => setSelectedAssetId(a.asset_id)}
                >
                  <div className="mm-row-top">
                    <strong><FileImage size={14} /> {a.asset_id}</strong>
                    <Badge tone={a.photo_stand_in ? "warn" : a.provisional_proxy ? "violet" : "ok"}>
                      {a.photo_stand_in ? "Stand-In" : (humanLabel(a.rendition_state) || "Unknown")}
                    </Badge>
                  </div>
                  <div className="bi-card-sub">{a.title}</div>
                  <div className="mm-meta">
                    Grade: <code>{humanLabel(a.rendition_grade)}</code>, SHA-256: <code>{a.sha256.slice(0, 12)}…</code>
                  </div>
                </button>
              ))}
              <PaginationBar
                page={assetPager.page}
                totalPages={assetPager.totalPages}
                totalItems={assetPager.totalItems}
                pageSize={assetPager.pageSize}
                pageSizes={assetPager.pageSizes}
                onPageChange={assetPager.setPage}
                onPageSizeChange={assetPager.setPageSize}
                label="Media assets pagination"
              />
            </div>
          }
        />
      )}

      {mode === "entities" && (
        <SplitPane
          primary={
            <div className="mm-list">
              {port.uniqueEntities.map((ent) => (
                <button
                  key={`${ent.entity_kind}:${ent.entity_id}`}
                  type="button"
                  className={`mm-row${selectedEntityId === ent.entity_id ? " active" : ""}`}
                  onClick={() => setSelectedEntityId(ent.entity_id)}
                >
                  <div className="mm-row-top">
                    <strong>{ent.entity_kind}: <code>{ent.entity_id}</code></strong>
                    <Badge tone="ok">{ent.count} link{ent.count === 1 ? "" : "s"}</Badge>
                  </div>
                  <div className="bi-card-sub">{ent.relations.map(humanLabel).join(", ")}</div>
                </button>
              ))}
            </div>
          }
          secondary={
            <div className="mm-detail">
              <h3 className="bi-card-title">Artifacts Linked to <code>{selectedEntityId || "-"}</code></h3>
              {entityMappings.length === 0 ? (
                <p className="bi-card-sub">No media artifacts linked to this entity.</p>
              ) : (
                <div role="list" className="mm-link-list">
                  {entityMappings.map((m) => {
                    const asset = port.assetById(m.asset_id);
                    return (
                      <div role="listitem" key={m.mapping_id}>
                        <Button
                          size="compact"
                          onClick={() => {
                            setSelectedAssetId(m.asset_id);
                            setMode("assets");
                            setMobileViewerOpen(true);
                          }}
                        >
                          <FileImage size={13} /> {humanLabel(m.relation)} &larr; <code>{m.asset_id}</code>
                        </Button>
                        <span className="bi-card-sub">
                          {asset ? ` ${asset.title} (${humanLabel(asset.rendition_grade)})` : ""}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          }
        />
      )}

      {mode === "gaps" && (
        <div className="mm-gaps">
          <p className="bi-card-sub">
            <AlertCircle size={14} /> Derived live from active pack records without authoritative media mappings:
          </p>
          <table className="bi-table">
            <thead>
              <tr>
                <th>Kind</th>
                <th>Entity ID</th>
                <th>Label</th>
                <th>Gap Reason</th>
              </tr>
            </thead>
            <tbody>
              {port.coverageGaps.map((g) => (
                <tr key={`${g.entity_kind}:${g.entity_id}`}>
                  <td>{g.entity_kind}</td>
                  <td><code>{g.entity_id}</code></td>
                  <td>{g.label}</td>
                  <td>
                    <Badge tone="warn">{g.gap_reason}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Optional mobile Drawer viewer triggered from entity link jumps */}
      <Drawer
        open={mobileViewerOpen && Boolean(activeAsset)}
        title={activeAsset ? `${activeAsset.asset_id} - ${activeAsset.title}` : "Manual Page"}
        onClose={() => setMobileViewerOpen(false)}
      >
        <MediaViewer
          pages={viewerPages}
          activeIndex={activeAssetIndex}
          onPageChange={(idx) => {
            const next = filteredAssets[idx];
            if (next) setSelectedAssetId(next.asset_id);
          }}
          resolveAssetUrl={resolveAssetUrl}
          resolveTextLayer={resolveTextLayer}
          pdfEngine={pdfEngine}
          onRequestLoadPack={triggerLoadPack}
        />
      </Drawer>
    </section>
  );
}
