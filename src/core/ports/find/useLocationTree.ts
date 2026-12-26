/** Headless port for Place (Location Tree) view. */
import { useMemo } from "react";
import { store } from "../../instance";
import type { Row } from "../../db";
import {
  countNoLocationTray,
  getLocationById,
  guardedExpr,
  itemsInLocationSubtree,
  listLocations,
  listNoLocationTray,
  naturalCompare,
} from "../../queries";
import { useStoreVersion } from "../store/useStoreSubscription";

export interface LocationTreeNode {
  id: string;
  name: string;
  parentId: string | null;
  rollupCount: number | null;
  children: LocationTreeNode[];
}

export interface LocationTreePort {
  ready: boolean;
  roots: LocationTreeNode[];
  tray: Row[];
  trayTotal: number;
  selectedNode: Row | null;
  selectedContents: Row[];
}

export function useLocationTree(selectedNodeId: string | null): LocationTreePort {
  const version = useStoreVersion();
  return useMemo(() => {
    void version;
    const db = store.db;
    if (!db) {
      return {
        ready: false,
        roots: [],
        tray: [],
        trayTotal: 0,
        selectedNode: null,
        selectedContents: [],
      };
    }

    const rollup = store.served<Record<string, { name: string; item_records: number }>>("rollup");
    const counts = new Map<string, number>();
    if (rollup) {
      for (const [id, entry] of Object.entries(rollup)) {
        counts.set(id, Number(entry.item_records ?? 0));
      }
    }

    const nodes = listLocations(db);
    const byParent = new Map<string, Row[]>();
    for (const n of nodes) {
      const parent = String(n.parent_id ?? "");
      if (!byParent.has(parent)) byParent.set(parent, []);
      byParent.get(parent)!.push(n);
    }

    const buildNode = (row: Row): LocationTreeNode => {
      const id = String(row.id);
      const children = (byParent.get(id) ?? [])
        .map(buildNode)
        .sort((a, b) => naturalCompare(a.name, b.name));
      return {
        id,
        name: String(row.name),
        parentId: row.parent_id ? String(row.parent_id) : null,
        rollupCount: counts.has(id) ? counts.get(id)! : null,
        children,
      };
    };

    const roots = (byParent.get("") ?? [])
      .map(buildNode)
      .sort((a, b) => naturalCompare(a.name, b.name));
    const trayTotal = countNoLocationTray(db);
    const tray = listNoLocationTray(db, 300);
    // A zoom-to act may name its target by id (palette, Place tiles)
    // or by location name (work-package and MMP zoom acts, the MRO
    // frame-zone act); both resolve to the location they name, so
    // the act lands framed on its target either way.
    const resolvedRow = selectedNodeId
      ? (nodes.find((n) => String(n.id) === selectedNodeId) ??
        nodes.find((n) => String(n.name) === selectedNodeId) ??
        null)
      : null;
    const resolvedNodeId = resolvedRow ? String(resolvedRow.id) : selectedNodeId;
    const selectedNode = resolvedNodeId ? getLocationById(db, resolvedNodeId) : null;
    const itemCols = new Set<string>();
    try {
      const info = db.query("PRAGMA table_info(items)");
      for (const r of info) {
        if (r.name) itemCols.add(String(r.name));
      }
    } catch {
      // Ignore pragma errors on minimal adapters
    }
    const ohExpr = guardedExpr(itemCols, "i", "qty_on_hand_raw");
    const pnExpr = guardedExpr(itemCols, "i", "part_number");
    const selectedContents = resolvedNodeId
      ? itemsInLocationSubtree(
          db,
          resolvedNodeId,
          `i.id, i.canonical_name, i.name_as_written, ${pnExpr}, ${ohExpr}`,
          "ORDER BY i.id LIMIT 500"
        )
      : [];

    return {
      ready: true,
      roots,
      tray,
      trayTotal,
      selectedNode,
      selectedContents,
    };
  }, [version, selectedNodeId]);
}
