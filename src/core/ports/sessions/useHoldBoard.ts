/** Headless port for Home (Hold Board) view. */
import { store } from "../../instance";
import type { Row } from "../../db";
import { countItems } from "../../queries";
import { useStoreVersion } from "../store/useStoreSubscription";

export interface ShortfallClassSummary {
  computed?: number;
  imported?: number;
}

export interface ShortfallResult {
  per_class?: Record<string, ShortfallClassSummary | Row[]>;
  computed_total?: number;
  imported_total?: number;
  agree?: boolean;
}

export interface BoardResult {
  pm_schedule?: { count?: number; note?: string };
  certification_and_high_time?: { programmes?: Row[] };
  installed_equipment_status?: unknown;
  calibration_dues?: unknown;
}

export interface ShortfallGroup {
  className: string;
  computedCount: number;
  importedCount: number | null;
  rows: Row[];
}

export interface HoldBoardPort {
  ready: boolean;
  itemCount: number;
  holds: Row[];
  shortfallTotal: number;
  shortfallGroups: ShortfallGroup[];
  dues: Row[];
  programmes: Row[];
  pmScheduleNote: string;
  nomenclatureQueueTotal: number;
  locationQueueTotal: number;
  unresolvedQueueTotal: number;
}

export function useHoldBoard(): HoldBoardPort {
  useStoreVersion();
  if (!store.db) {
    return {
      ready: false,
      itemCount: 0,
      holds: [],
      shortfallTotal: 0,
      shortfallGroups: [],
      dues: [],
      programmes: [],
      pmScheduleNote: "",
      nomenclatureQueueTotal: 0,
      locationQueueTotal: 0,
      unresolvedQueueTotal: 0,
    };
  }

  const shortfalls = store.served<ShortfallResult>("shortfalls");
  const board = store.served<BoardResult>("board");
  const duesRaw = store.served<Row[]>("dues");
  const dues = Array.isArray(duesRaw) ? duesRaw : [];
  const lifecycle = store.served<{ awp_holds?: Row[] }>("lifecycle");
  const queue = store.served<{ total?: number }>("queue");
  const locQueue = store.served<{ summary?: { queue_total?: number; total?: number } }>("locations");
  const perClass = shortfalls?.per_class ?? {};

  const shortfallGroups: ShortfallGroup[] = Object.entries(perClass).map(
    ([className, entry]) => {
      if (Array.isArray(entry)) {
        return {
          className,
          computedCount: entry.length,
          importedCount: null,
          rows: entry,
        };
      }
      return {
        className,
        computedCount: Number(entry?.computed ?? 0),
        importedCount:
          entry?.imported === undefined || entry?.imported === null
            ? null
            : Number(entry.imported),
        rows: [],
      };
    }
  );

  const nomenclatureQueueTotal = queue?.total ?? 0;
  const locationQueueTotal = locQueue?.summary?.queue_total ?? locQueue?.summary?.total ?? 0;

  return {
    ready: true,
    itemCount: countItems(store.db),
    holds: Array.isArray(lifecycle?.awp_holds) ? lifecycle.awp_holds : [],
    shortfallTotal: Number(shortfalls?.computed_total ?? 0),
    shortfallGroups,
    dues,
    programmes: Array.isArray(board?.certification_and_high_time?.programmes)
      ? board.certification_and_high_time.programmes
      : [],
    pmScheduleNote: board?.pm_schedule?.note ?? "",
    nomenclatureQueueTotal,
    locationQueueTotal,
    unresolvedQueueTotal: nomenclatureQueueTotal + locationQueueTotal,
  };
}
