import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Badge,
  Button,
  Checkbox,
  DataTable,
  EmptyState,
  EmptyStrip,
  FileInput,
  FilterBar,
  MediaViewer,
  Modal,
  Select,
  createHostedPdfEngine,
  type DataTableColumn,
  type MediaViewerPage,
} from "../../ui";
import {
  useDocuments,
  useMediaMappings,
  type CoverageGapRow,
  type DocumentSearchHit,
  type MediaAssetRecord,
  type MediaMappingRecord,
} from "../../core/ports";
import { humanLabel } from "../../core/ports/facades/labels";

interface Props {
  population: string;
  /** An asset a landing surface named (a plate's source page, a
   * record's media): the viewer opens on it. */
  initialAssetId?: string | null;
  /** A depicted entity's act: open its record, or its plate at the
   * callout when the act came from a plate image's named point. */
  onOpenEntity?: (entityKind: string, entityId: string, plateItemId?: string) => void;
}

interface EntityAssetRow {
  asset: MediaAssetRecord;
  relations: string;
}

/** Media: the corpus mappings surface. Every selection carries its
 * depicted entity as an act out of the surface; mappings and
 * coverage gaps are the kit tables; the asset pack load is the
 * surface's own act. Citation fields on a page are the source
 * document's own metadata, never derived from list position. */
export function Media({ population, initialAssetId, onOpenEntity }: Props) {
  const port = useMediaMappings(population);
  const docs = useDocuments(population);
  const [search, setSearch] = useState("");
  const [openDoc, setOpenDoc] = useState<DocumentSearchHit | null>(null);
  const [kind, setKind] = useState("");
  const [standInOnly, setStandInOnly] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [loadState, setLoadState] = useState<{ ok: boolean; detail: string } | null>(null);
  const [selectedEntityKey, setSelectedEntityKey] = useState<string | null>(null);
  const selectedEntityId = selectedEntityKey ? selectedEntityKey.slice(selectedEntityKey.indexOf(":") + 1) : null;
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!initialAssetId) return;
    const idx = port.assets.findIndex((a) => a.asset_id === initialAssetId);
    if (idx < 0) return;
    setSearch("");
    setKind("");
    setStandInOnly(false);
    setActiveIdx(idx);
  }, [initialAssetId]);

  const filteredAssets = useMemo(() => {
    const q = search.trim().toLowerCase();
    return port.assets.filter((a) => {
      if (kind && a.asset_kind !== kind) return false;
      if (standInOnly && !a.photo_stand_in && !a.provisional_proxy) return false;
      if (q) {
        const hay = `${a.asset_id} ${a.title} ${a.system ?? ""} ${a.plate_id ?? ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [port.assets, search, kind, standInOnly]);

  const docHits: DocumentSearchHit[] = useMemo(
    () => (search.trim() ? docs.search(search) : []),
    [docs, search],
  );

  const docColumns: DataTableColumn<DocumentSearchHit>[] = [
    { key: "tm", header: "Publication", priority: true, cell: (h) => h.tm },
    { key: "para", header: "Para", cell: (h) => h.para ?? "Front matter" },
    { key: "task", header: "Passage", priority: true, cell: (h) => h.title },
    { key: "matches", header: "Matches", numeric: true, cell: (h) => String(h.matches) },
  ];

  const resolveAssetUrl = useCallback(
    async (key: string, mediaType: string): Promise<string | null> => {
      if (key.startsWith("plate:")) return port.resolvePlateImageUrl(key.slice("plate:".length));
      return port.resolveAssetUrl(key, mediaType);
    },
    [port],
  );

  const pages: MediaViewerPage[] = useMemo(
    () =>
      filteredAssets.map((a, idx) => {
        const links = port.mappingsForAsset(a.asset_id);
        return {
          id: a.asset_id,
          title: a.title,
          sha256: a.sha256,
          pageNum: a.manual?.page_num ?? idx + 1,
          figureRef: a.manual?.figure_ref ?? null,
          sectionRef: a.manual?.section_ref ?? null,
          mimeType: a.mime_type ?? "image/webp",
          docStyle: a.doc_style ?? (a.asset_kind === "photo" ? "photo" : "scan"),
          storageKey:
            a.view_key ??
            (a.plate_id ? `plate:${a.plate_id}` : port.platePageStorageKey(a.sha256)),
          thumbKey: a.thumb_key,
          textLayerKey: a.text_layer_key ?? a.manual?.text_layer_key,
          pdfKey: a.pdf_key ?? a.manual?.pdf_key ?? null,
          renditionGrade: a.rendition_grade,
          sourceGrade: a.source_grade,
          heldBytes: Boolean(a.view_key ?? a.pdf_key),
          photoStandIn: a.photo_stand_in,
          provisionalProxy: a.provisional_proxy,
          regions: links.map((m) => {
            const reg = m.region ?? { x: 0.05, y: 0.05, w: 0.9, h: 0.9 };
            return {
              id: m.mapping_id,
              label: port.labelForEntity(m.entity_kind, m.entity_id),
              entityKind: m.entity_kind,
              entityId: m.entity_id,
              x: reg.x,
              y: reg.y,
              w: reg.w,
              h: reg.h,
            };
          }),
        };
      }),
    [filteredAssets, port],
  );

  const activeAsset: MediaAssetRecord | null = filteredAssets[Math.min(activeIdx, Math.max(0, filteredAssets.length - 1))] ?? null;
  const activeMappings: MediaMappingRecord[] = activeAsset ? port.mappingsForAsset(activeAsset.asset_id) : [];

  const mappingColumns: DataTableColumn<MediaMappingRecord>[] = [
    {
      key: "entity",
      header: "Entity",
      priority: true,
      cell: (m) => port.labelForEntity(m.entity_kind, m.entity_id),
    },
    { key: "kind", header: "Kind", cell: (m) => humanLabel(m.entity_kind) || m.entity_kind },
    { key: "relation", header: "Relation", priority: true, cell: (m) => humanLabel(m.relation) || m.relation },
    {
      key: "basis",
      header: "Basis",
      cell: (m) => humanLabel(m.confidence || m.rendition_grade) || m.confidence || m.rendition_grade || "",
    },
  ];
  const gapColumns: DataTableColumn<CoverageGapRow>[] = [
    { key: "label", header: "Entity", priority: true, cell: (g) => g.label || g.entity_id },
    { key: "kind", header: "Kind", cell: (g) => humanLabel(g.entity_kind) || g.entity_kind },
    { key: "reason", header: "Gap", priority: true, cell: (g) => humanLabel(g.gap_reason) || g.gap_reason },
  ];
  const entityColumns: DataTableColumn<(typeof port.uniqueEntities)[number]>[] = [
    {
      key: "entity",
      header: "Entity",
      priority: true,
      cell: (e) => port.labelForEntity(e.entity_kind, e.entity_id),
    },
    { key: "kind", header: "Kind", cell: (e) => humanLabel(e.entity_kind) || e.entity_kind },
    { key: "count", header: "Assets", numeric: true, cell: (e) => String(e.count) },
    {
      key: "relations",
      header: "Relations",
      cell: (e) => e.relations.map((r) => humanLabel(r) || r).join(", "),
    },
  ];

  const selectedEntityAssets: EntityAssetRow[] = useMemo(() => {
    if (!selectedEntityId) return [];
    const byAsset = new Map<string, Set<string>>();
    for (const m of port.mappingsForEntity(selectedEntityId)) {
      const set = byAsset.get(m.asset_id) ?? new Set<string>();
      set.add(humanLabel(m.relation) || m.relation);
      byAsset.set(m.asset_id, set);
    }
    return [...byAsset.entries()]
      .map(([assetId, relations]) => {
        const asset = port.assetById(assetId);
        return asset ? { asset, relations: [...relations].join(", ") } : null;
      })
      .filter((r): r is EntityAssetRow => r !== null);
  }, [selectedEntityId, port]);

  const entityAssetColumns: DataTableColumn<EntityAssetRow>[] = [
    { key: "asset", header: "Asset", priority: true, cell: (r) => r.asset.title },
    { key: "relation", header: "Relation", priority: true, cell: (r) => r.relations },
    {
      key: "state",
      header: "State",
      cell: (r) =>
        r.asset.photo_stand_in
          ? "Illustration"
          : r.asset.provisional_proxy
            ? "Provisional illustration"
            : humanLabel(r.asset.rendition_state) || r.asset.rendition_state,
    },
  ];

  const openAsset = (assetId: string) => {
    const idx = port.assets.findIndex((a) => a.asset_id === assetId);
    if (idx < 0) return;
    setSearch("");
    setKind("");
    setStandInOnly(false);
    setActiveIdx(idx);
  };

  const kindOptions = useMemo(() => {
    const kinds = [...new Set(port.assets.map((a) => a.asset_kind))].sort();
    return [{ value: "", label: "All kinds" }, ...kinds.map((k) => ({ value: k, label: humanLabel(k) || k }))];
  }, [port.assets]);

  return (
    <div className="ui-view">
      <div className="ui-view-head">
        <h2 className="ui-view-title">Media</h2>
        <span className="ui-view-sub">
          {port.assets.length} assets, {port.entityCountWithMedia} linked entities,{" "}
          {port.coverageGaps.length} without media, {docs.manuals.length} documents
        </span>
      </div>
      <FilterBar
        search={{ value: search, onChange: setSearch, placeholder: "Search title, system, plate", label: "Search media" }}
        actions={
          <>
            <FileInput
              ref={fileRef}
              accept=".zip,application/zip"
              hidden
              aria-label="Load media asset pack"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                e.target.value = "";
                if (!file) return;
                try {
                  const bytes = new Uint8Array(await file.arrayBuffer());
                  const result = await port.loadAssetPack(bytes);
                  setLoadState({ ok: true, detail: result.detail });
                } catch (err) {
                  setLoadState({
                    ok: false,
                    detail: err instanceof Error ? err.message : String(err),
                  });
                }
              }}
            />
            <Button size="compact" onClick={() => fileRef.current?.click()}>
              Load asset pack
            </Button>
          </>
        }
      >
        <Select compact label="Kind" value={kind} onChange={setKind} options={kindOptions} />
        <Checkbox checked={standInOnly} label="Illustrations and provisional only" onChange={setStandInOnly} />
      </FilterBar>
      {loadState &&
        (loadState.ok ? (
          <Badge tone="ok">Pack loaded: {port.assets.length} assets</Badge>
        ) : (
          <Badge tone="warn">{loadState.detail}</Badge>
        ))}
      {search.trim() && (
        <section aria-label="Document results">
          {docs.status === "loading" ? (
            <>
              <h3 className="ui-section-title">Documents</h3>
              <EmptyStrip message="Publications are loading." />
            </>
          ) : docs.status === "unavailable" ? (
            <>
              <h3 className="ui-section-title">Documents</h3>
              <EmptyStrip message="Publications did not load." />
            </>
          ) : (
            <>
              <h3 className="ui-section-title">
                Documents: {docHits.length} passages in {docs.manuals.length} publications
              </h3>
              <DataTable
                columns={docColumns}
                rows={docHits}
                rowKey={(h) => `${h.tm}:${h.para ?? "front"}`}
                selectedKey={null}
                onSelect={(h) => setOpenDoc(h)}
                emptyMessage="No document passages match the active search."
                ariaLabel="Document results"
              />
            </>
          )}
        </section>
      )}
      {pages.length > 0 ? (
        <MediaViewer
          pages={pages}
          activeIndex={Math.min(activeIdx, pages.length - 1)}
          onPageChange={setActiveIdx}
          resolveAssetUrl={resolveAssetUrl}
          resolveTextLayer={port.resolveTextLayer}
          pdfEngine={createHostedPdfEngine()}
          onRequestLoadPack={() => fileRef.current?.click()}
          onRegionSelect={(reg) => {
            if (!reg.entityId || !onOpenEntity) return;
            if (activeAsset?.plate_id && reg.entityKind === "item") {
              onOpenEntity("plate", activeAsset.plate_id, reg.entityId);
            } else if (reg.entityKind) {
              onOpenEntity(reg.entityKind, reg.entityId);
            }
          }}
        />
      ) : (
        <EmptyState message="No media assets match the active filter." />
      )}
      {activeAsset && (
        <section aria-label="Active asset mappings">
          <h3 className="ui-section-title">
            {activeAsset.title} ({activeMappings.length} mappings)
          </h3>
          <DataTable
            columns={mappingColumns}
            rows={activeMappings}
            rowKey={(m) => m.mapping_id}
            selectedKey={null}
            onSelect={
              onOpenEntity
                ? (m) => onOpenEntity(m.entity_kind, m.entity_id)
                : undefined
            }
            emptyMessage="No mappings stand for this asset."
            ariaLabel="Asset mappings"
          />
        </section>
      )}
      <section aria-label="Entities with media">
        <h3 className="ui-section-title">Entities with media: {port.uniqueEntities.length}</h3>
        <DataTable
          columns={entityColumns}
          rows={port.uniqueEntities}
          rowKey={(e) => `${e.entity_kind}:${e.entity_id}`}
          selectedKey={selectedEntityKey}
          onSelect={(e) => setSelectedEntityKey(`${e.entity_kind}:${e.entity_id}`)}
          emptyMessage="No entity carries media in this population."
          ariaLabel="Entities with media"
        />
        {selectedEntityId && (
          <DataTable
            columns={entityAssetColumns}
            rows={selectedEntityAssets}
            rowKey={(r) => r.asset.asset_id}
            selectedKey={null}
            onSelect={(r) => openAsset(r.asset.asset_id)}
            emptyMessage="No assets stand for this entity."
            ariaLabel="Entity assets"
          />
        )}
      </section>
      <section aria-label="Coverage gaps">
        <h3 className="ui-section-title">Coverage gaps: {port.coverageGaps.length}</h3>
        <DataTable
          columns={gapColumns}
          rows={port.coverageGaps}
          rowKey={(g) => `${g.entity_kind}:${g.entity_id}`}
          emptyMessage="No coverage gaps stand in this population."
          ariaLabel="Coverage gaps"
        />
      </section>
      <Modal
        open={openDoc !== null}
        title={openDoc ? `${openDoc.tm}${openDoc.para ? `, para ${openDoc.para}` : ""}` : ""}
        onClose={() => setOpenDoc(null)}
      >
        {openDoc && (
          <>
            <p className="ui-muted">
              {openDoc.manualTitle}: {openDoc.title}
            </p>
            <div className="ui-doc-text">
              {openDoc.text}
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}
