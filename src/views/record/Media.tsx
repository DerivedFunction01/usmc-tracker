import { useMemo, useRef, useState } from "react";
import {
  Badge,
  Button,
  Checkbox,
  DataTable,
  EmptyState,
  FileInput,
  FilterBar,
  MediaViewer,
  Select,
  type DataTableColumn,
  type MediaViewerPage,
} from "../../ui";
import {
  useMediaMappings,
  type CoverageGapRow,
  type MediaAssetRecord,
  type MediaMappingRecord,
} from "../../core/ports";
import { humanLabel } from "../../core/ports/facades/labels";

interface Props {
  population: string;
}

/** Media: the corpus mappings surface. The viewer renders the assets
 * with their stand-in and provisional flags carried on the page
 * record; mappings and coverage gaps are the kit tables; the asset
 * pack load is the surface's own act. */
export function Media({ population }: Props) {
  const port = useMediaMappings(population);
  const [search, setSearch] = useState("");
  const [kind, setKind] = useState("");
  const [standInOnly, setStandInOnly] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [loadMsg, setLoadMsg] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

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

  const pages: MediaViewerPage[] = useMemo(
    () =>
      filteredAssets.map((a, idx) => {
        const links = port.mappingsForAsset(a.asset_id);
        return {
          id: a.asset_id,
          title: a.title,
          sha256: a.sha256,
          pageNum: a.manual?.page_num ?? idx + 1,
          figureRef: a.manual?.figure_ref ?? a.plate_id,
          sectionRef: a.manual?.section_ref ?? a.system,
          mimeType: a.mime_type ?? "image/webp",
          docStyle: a.doc_style ?? (a.asset_kind === "photo" ? "photo" : "scan"),
          storageKey: a.view_key ?? `pages/${a.sha256.slice(0, 2)}/${a.sha256}.webp`,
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
      }),
    [filteredAssets, port],
  );

  const activeAsset: MediaAssetRecord | null = filteredAssets[Math.min(activeIdx, Math.max(0, filteredAssets.length - 1))] ?? null;
  const activeMappings: MediaMappingRecord[] = activeAsset ? port.mappingsForAsset(activeAsset.asset_id) : [];

  const mappingColumns: DataTableColumn<MediaMappingRecord>[] = [
    { key: "entity", header: "Entity", priority: true, cell: (m) => m.entity_id },
    { key: "kind", header: "Kind", cell: (m) => humanLabel(m.entity_kind) || m.entity_kind },
    { key: "relation", header: "Relation", priority: true, cell: (m) => humanLabel(m.relation) || m.relation },
  ];
  const gapColumns: DataTableColumn<CoverageGapRow>[] = [
    { key: "label", header: "Entity", priority: true, cell: (g) => g.label || g.entity_id },
    { key: "kind", header: "Kind", cell: (g) => humanLabel(g.entity_kind) || g.entity_kind },
    { key: "reason", header: "Gap", priority: true, cell: (g) => g.gap_reason },
  ];
  const kindOptions = useMemo(() => {
    const kinds = [...new Set(port.assets.map((a) => a.asset_kind))].sort();
    return [{ value: "", label: "All kinds" }, ...kinds.map((k) => ({ value: k, label: humanLabel(k) || k }))];
  }, [port.assets]);

  return (
    <div className="ui-view">
      <div className="ui-view-head">
        <h2 className="ui-view-title">Media</h2>
        <span className="ui-view-sub">
          {port.assets.length} assets, {port.entityCountWithMedia} entities with media,{" "}
          {port.standInCount} stand-in, {port.provisionalCount} provisional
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
                const bytes = new Uint8Array(await file.arrayBuffer());
                const result = await port.loadAssetPack(bytes);
                setLoadMsg(`${result.kind}: ${result.detail}`);
              }}
            />
            <Button size="compact" onClick={() => fileRef.current?.click()}>
              Load asset pack
            </Button>
          </>
        }
      >
        <Select compact label="Kind" value={kind} onChange={setKind} options={kindOptions} />
        <Checkbox checked={standInOnly} label="Stand-in and provisional only" onChange={setStandInOnly} />
      </FilterBar>
      {loadMsg && <Badge tone="neutral">{loadMsg}</Badge>}
      {pages.length > 0 ? (
        <MediaViewer
          pages={pages}
          activeIndex={Math.min(activeIdx, pages.length - 1)}
          onPageChange={setActiveIdx}
          resolveAssetUrl={port.resolveAssetUrl}
          resolveTextLayer={port.resolveTextLayer}
          onRequestLoadPack={() => fileRef.current?.click()}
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
            emptyMessage="No mappings stand for this asset."
            ariaLabel="Asset mappings"
          />
        </section>
      )}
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
    </div>
  );
}
