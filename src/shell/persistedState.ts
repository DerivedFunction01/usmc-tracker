import type { LocationTreeNode, RegisterOptions } from "../core/ports";
import { normalizePackKey, packStorageKey, selectPackScopedData } from "../core/ports/facades/packScope";
import type { MmpTask } from "../core/ports/facades/mmp";
import starterMmpByPack from "virtual:pack-mmp-tasks";

/** The shell's persisted client state: the drill options riding
 * the history entry, and the MMP board's per-pack local store
 * (seeded from the pack's starter tasks where no stored board
 * stands). */

export function readPersistedDrillOptions(): RegisterOptions | null {
  if (typeof window === "undefined") return null;
  const st = window.history.state as { drillOptions?: RegisterOptions | null } | null;
  return st?.drillOptions ?? null;
}

export function flattenLocations(nodes: LocationTreeNode[]): Array<{ id: string; name: string }> {
  const out: Array<{ id: string; name: string }> = [];
  const walk = (arr: LocationTreeNode[]) => {
    for (const n of arr) {
      out.push({ id: n.id, name: n.name });
      if (n.children.length > 0) walk(n.children);
    }
  };
  walk(nodes);
  return out;
}

export function readPersistedMmpTasks(packKey: string | null | undefined): MmpTask[] {
  const norm = normalizePackKey(packKey);
  if (!norm || norm === "none" || norm === "unloaded") return [];
  if (typeof window !== "undefined") {
    try {
      const raw = window.localStorage.getItem(packStorageKey(norm, "mmp-tasks-v1"));
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed as MmpTask[];
      }
    } catch {
      // ignore storage errors on restricted file:// origins
    }
  }
  const seeded = selectPackScopedData((starterMmpByPack ?? {}) as Record<string, unknown[]>, norm);
  return Array.isArray(seeded) ? (seeded as MmpTask[]) : [];
}

export function writePersistedMmpTasks(packKey: string | null | undefined, tasks: MmpTask[]): void {
  const norm = normalizePackKey(packKey);
  if (!norm || norm === "none" || norm === "unloaded") return;
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(packStorageKey(norm, "mmp-tasks-v1"), JSON.stringify(tasks));
  } catch {
    // ignore storage errors on restricted file:// origins
  }
}

/** The board's standing in the deployment's served state: the
 * doc hash pushes ride, the doc they preserve, and the task
 * JSON last known to stand served (an unchanged set is not
 * pushed again). The ref carrying it stands null where the
 * served state does not stand for the pack: the local store
 * alone carries the board. */
export interface MmpServedStanding {
  packId: string;
  baseHash: string;
  doc: Record<string, unknown>;
  json: string;
}
