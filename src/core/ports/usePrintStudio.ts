/** Headless zero-SQL port for A6 Offline SVG QR & laminated Shadow Board Print Studio. */
import { useCallback, useMemo } from "react";
import { store } from "../instance";
import { itemsInLocationSubtree, listLocations } from "../queries";
import { generateQrSvg } from "../waveA/qrSvg";
import type { PrintableLabelSpec } from "../waveA/types";
import { useStoreVersion } from "./useStoreSubscription";

export interface PrintLocationOption {
  id: string;
  name: string;
  itemCount: number;
}

export interface ShadowBoardItem {
  id: string;
  nomenclature: string;
  partNumber: string | null;
  nsn: string | null;
  qtyRequired: string | null;
  qrSvg: string;
}

export interface PrintStudioPort {
  ready: boolean;
  populationPrefix: string;
  locations: PrintLocationOption[];
  labels: Array<PrintableLabelSpec & { qrSvg: string }>;
  getShadowBoardItems: (locationId: string) => ShadowBoardItem[];
}

export function usePrintStudio(): PrintStudioPort {
  const version = useStoreVersion();
  const db = store.db;
  const population = store.population || "";
  const prefix = population ? population.toUpperCase().replace(/[^A-Z0-9]+/g, "").slice(0, 4) || "INV" : "INV";

  const { locations, labels } = useMemo(() => {
    if (!db) {
      return {
        locations: [] as PrintLocationOption[],
        labels: [] as Array<PrintableLabelSpec & { qrSvg: string }>,
      };
    }
    const locRows = listLocations(db);
    const locs: PrintLocationOption[] = locRows.map((l) => {
      const id = String(l.id);
      const count = itemsInLocationSubtree(db, id, "i.id").length;
      return { id, name: String(l.name ?? id), itemCount: count };
    });
    locs.sort((a, b) => b.itemCount - a.itemCount || a.id.localeCompare(b.id));

    const locLabels = locs.slice(0, 12).map((l) => {
      const payload = `${prefix}:${l.id}`;
      return {
        id: l.id,
        kind: "location" as const,
        title: l.name,
        subtitle: `${l.itemCount} ${l.itemCount === 1 ? "item" : "items"} in subtree`,
        payload,
        qrSvg: generateQrSvg(payload, { sizePx: 76 }),
      };
    });

    const itemCols = new Set<string>();
    for (const r of db.query("PRAGMA table_info(items)")) {
      if (r.name) itemCols.add(String(r.name));
    }
    const pnExpr = itemCols.has("part_number") ? "part_number" : "NULL AS part_number";
    const sampleItems = db.query(
      `SELECT id, canonical_name, name_as_written, ${pnExpr} FROM items ORDER BY id LIMIT 12`
    );
    const itemLabels = sampleItems.map((r) => {
      const id = String(r.id);
      const payload = `${prefix}:${id}`;
      return {
        id,
        kind: "item" as const,
        title: String(r.canonical_name || r.name_as_written || id),
        subtitle: r.part_number ? `PN ${String(r.part_number)}` : "PN -",
        payload,
        qrSvg: generateQrSvg(payload, { sizePx: 76 }),
      };
    });

    return {
      locations: locs,
      labels: [...locLabels, ...itemLabels],
    };
  }, [db, prefix, version]);

  const getShadowBoardItems = useCallback(
    (locationId: string): ShadowBoardItem[] => {
      if (!db || !locationId) return [];
      const itemCols = new Set<string>();
      for (const r of db.query("PRAGMA table_info(items)")) {
        if (r.name) itemCols.add(String(r.name));
      }
      const pnExpr = itemCols.has("part_number") ? "i.part_number" : "NULL AS part_number";
      const nsnExpr = itemCols.has("nsn") ? "i.nsn" : "NULL AS nsn";
      const reqExpr = itemCols.has("qty_required_raw") ? "i.qty_required_raw" : "NULL AS qty_required_raw";
      const rows = itemsInLocationSubtree(
        db,
        locationId,
        `i.id, i.canonical_name, i.name_as_written, ${pnExpr}, ${nsnExpr}, ${reqExpr}`,
        "ORDER BY i.id"
      );
      return rows.map((r) => {
        const id = String(r.id);
        return {
          id,
          nomenclature: String(r.canonical_name || r.name_as_written || id),
          partNumber: r.part_number ? String(r.part_number) : null,
          nsn: r.nsn ? String(r.nsn) : null,
          qtyRequired:
            r.qty_required_raw !== null && r.qty_required_raw !== undefined
              ? String(r.qty_required_raw)
              : null,
          qrSvg: generateQrSvg(`${prefix}:${id}`, { sizePx: 44 }),
        };
      });
    },
    [db, prefix]
  );

  return { ready: Boolean(db), populationPrefix: prefix, locations, labels, getShadowBoardItems };
}
