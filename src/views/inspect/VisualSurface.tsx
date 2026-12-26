import { useCallback, useMemo, useState } from "react";
import {
  EmptyState,
  MapView,
  MediaViewer,
  ModelViewer,
  SegmentedControl,
  Select,
  useEmbeddedMeshes,
  type MapTile,
  type MediaViewerPage,
} from "../../ui";
import {
  useAnalytics,
  useLocationTree,
  useMediaMappings,
  useModelIdentity,
} from "../../core/ports";

export interface VisualSurfaceProps {
  population: string;
  polarity: "light" | "dark" | "nvg";
}

type VisualMode = "plates" | "model" | "place";

/**
 * STUDY FORM, not a destination: the unified viewer candidate. One
 * surface over one selected item; the item's material decides which
 * modes stand (plates, model, place), and every mode renders on the
 * viewer chrome kit's one control form. Reachable by hash
 * (#/visual/<itemId>) only; the destination model does not carry
 * it. The graded rounds judge this structure against the standing
 * separate routes.
 */
export function VisualSurface({ population, polarity }: VisualSurfaceProps) {
  const analytics = useAnalytics();
  const media = useMediaMappings(population);
  const { modelList } = useEmbeddedMeshes();
  const identity = useModelIdentity();
  const tree = useLocationTree(null);

  const items = useMemo(() => analytics.items.slice(0, 500), [analytics.items]);
  const [pickedId, setPickedId] = useState<string>("");
  const item = useMemo(
    () => items.find((it) => it.id === pickedId) ?? items.find((it) => modelList.some((m) => m.id === it.id)) ?? items[0] ?? null,
    [items, pickedId, modelList],
  );

  const linkedAssets = useMemo(() => {
    if (!item) return [];
    const ids = new Set(media.mappingsForEntity(item.id).map((m) => m.asset_id));
    return media.assets.filter((a) => ids.has(a.asset_id));
  }, [item, media]);

  const resolveAssetUrl = useCallback(
    async (key: string, mediaType: string): Promise<string | null> => {
      if (key.startsWith("plate:")) return media.resolvePlateImageUrl(key.slice("plate:".length));
      return media.resolveAssetUrl(key, mediaType);
    },
    [media],
  );

  const pages: MediaViewerPage[] = useMemo(
    () =>
      linkedAssets.map((a, idx) => {
        const links = media.mappingsForAsset(a.asset_id);
        return {
          id: a.asset_id,
          title: a.title,
          sha256: a.sha256,
          pageNum: a.manual?.page_num ?? idx + 1,
          figureRef: a.manual?.figure_ref ?? null,
          sectionRef: a.manual?.section_ref ?? null,
          mimeType: a.mime_type ?? "image/webp",
          docStyle: a.doc_style ?? (a.asset_kind === "photo" ? "photo" : "scan"),
          storageKey: a.view_key ?? (a.plate_id ? `plate:${a.plate_id}` : media.platePageStorageKey(a.sha256)),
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
              label: media.labelForEntity(m.entity_kind, m.entity_id),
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
    [linkedAssets, media],
  );

  const mesh = useMemo(
    () => (item ? modelList.find((m) => m.id === item.id) ?? null : null),
    [item, modelList],
  );

  const tiles: MapTile[] = useMemo(() => {
    const out: MapTile[] = [];
    const walk = (nodes: readonly { id: string; name: string; rollupCount: number | null; children: readonly unknown[] }[]) => {
      for (const n of nodes) {
        out.push({
          id: n.id,
          name: n.name,
          count: n.rollupCount ?? 0,
          shortfalls: 0,
          tier: "t1",
          selected: item?.locationId === n.id,
        });
        walk(n.children as typeof nodes);
      }
    };
    walk(tree.roots as never);
    return out;
  }, [tree.roots, item]);

  const modes = useMemo(() => {
    const list: { value: VisualMode; label: string }[] = [];
    if (pages.length > 0) list.push({ value: "plates", label: `Plates (${pages.length})` });
    if (mesh) list.push({ value: "model", label: "Model" });
    if (item?.locationId) list.push({ value: "place", label: "Place" });
    return list;
  }, [pages.length, mesh, item]);

  const [modePick, setModePick] = useState<VisualMode | "">("");
  const mode: VisualMode | null =
    modes.find((m) => m.value === modePick)?.value ?? modes[0]?.value ?? null;
  const [pageIdx, setPageIdx] = useState(0);

  if (!item) {
    return (
      <div className="ui-view">
        <EmptyState message="No items stand in this population." />
      </div>
    );
  }

  return (
    <div className="ui-view" data-testid="visual-surface-study">
      <div className="ui-form-row">
        <Select
          label="Item"
          compact
          value={item.id}
          onChange={(val) => {
            setPickedId(val);
            setModePick("");
            setPageIdx(0);
          }}
          options={items.map((it) => ({ value: it.id, label: `${it.id} - ${it.label}` }))}
        />
        {modes.length > 1 && (
          <SegmentedControl
            ariaLabel="Material"
            value={mode ?? modes[0].value}
            onChange={(v) => setModePick(v)}
            options={modes.map((m) => ({ value: m.value, label: m.label, testId: `visual-mode-${m.value}` }))}
          />
        )}
      </div>
      <p className="ui-muted">
        {item.label}
        {item.locationName ? ` - ${item.locationName}` : ""}
      </p>
      {modes.length === 0 && (
        <EmptyState message={`No plates, model, or place stand for ${item.id}.`} />
      )}
      {mode === "plates" && (
        <MediaViewer
          pages={pages}
          activeIndex={Math.min(pageIdx, Math.max(0, pages.length - 1))}
          onPageChange={setPageIdx}
          resolveAssetUrl={resolveAssetUrl}
        />
      )}
      {mode === "model" && mesh && (
        <ModelViewer
          selectedModelId={mesh.id}
          onSelectModel={() => {}}
          polarity={polarity}
          population={population}
          groupIdentity={(groupName) => identity.resolve(groupName)}
          onGroupRecord={() => {}}
        />
      )}
      {mode === "place" && (
        <MapView mode="board" modes={["board"]} tiles={tiles} ariaLabel={`${item.id} place`} />
      )}
    </div>
  );
}
