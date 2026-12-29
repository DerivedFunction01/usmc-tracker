/** The inspector's material standings, decomposed from
 * RegisterInspector.tsx along the material seam: the item's plates
 * (the corpus assets mapped to it), its model (the embedded mesh
 * bound by its id), and its place (the location it stands in), each
 * arming only where the material stands. */
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  useEmbeddedMeshes,
  type MapTile,
  type MediaViewerPage,
} from "../../ui";
import {
  useLocationTree,
  useMediaMappings,
  useModelIdentity,
} from "../../core/ports";
import type { DetailSegment } from "./RegisterInspector";

export function useInspectorMaterial({
  inspectedId,
  locationId,
  population,
  segment,
}: {
  inspectedId: string | null;
  locationId: string | null;
  population: string;
  segment: DetailSegment;
}) {
  // The item's material: its plates (the corpus assets mapped to
  // it), its model (the embedded mesh bound by its id), and its
  // place (the location it stands in). Each arms its standing
  // only where the material stands.
  const media = useMediaMappings(population);
  const { modelList } = useEmbeddedMeshes();
  const identity = useModelIdentity();
  const tree = useLocationTree(null);
  const [platePageIdx, setPlatePageIdx] = useState(0);

  useEffect(() => {
    setPlatePageIdx(0);
  }, [inspectedId]);

  const linkedAssets = useMemo(() => {
    if (!inspectedId) return [];
    const ids = new Set(media.mappingsForEntity(inspectedId).map((m) => m.asset_id));
    return media.assets.filter((a) => ids.has(a.asset_id));
  }, [media, inspectedId]);

  const resolveAssetUrl = useCallback(
    async (key: string, mediaType: string): Promise<string | null> => {
      if (key.startsWith("plate:")) return media.resolvePlateImageUrl(key.slice("plate:".length));
      return media.resolveAssetUrl(key, mediaType);
    },
    [media],
  );

  const platePages: MediaViewerPage[] = useMemo(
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
    () => (inspectedId ? modelList.find((m) => m.id === inspectedId) ?? null : null),
    [inspectedId, modelList],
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
          selected: locationId === n.id,
        });
        walk(n.children as typeof nodes);
      }
    };
    walk(tree.roots as never);
    return out;
  }, [tree.roots, locationId]);

  const tabs = useMemo(() => {
    const list: { id: DetailSegment; label: string }[] = [{ id: "record", label: "Record" }];
    if (platePages.length > 0) list.push({ id: "plates", label: `Plates (${platePages.length})` });
    if (mesh) list.push({ id: "model", label: "Model" });
    if (locationId) list.push({ id: "place", label: "Place" });
    list.push({ id: "history", label: "History" });
    return list;
  }, [platePages.length, mesh, locationId]);
  const activeSegment: DetailSegment = tabs.some((t) => t.id === segment) ? segment : "record";
    return { platePages, resolveAssetUrl, mesh, tiles, tabs, activeSegment, platePageIdx, setPlatePageIdx, identity };
}
