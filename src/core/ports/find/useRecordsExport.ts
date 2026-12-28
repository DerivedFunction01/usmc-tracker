/** CP-43 / IO-28: the records-only scoped export port. Serves the
 * register's locations and, for a chosen scope, the register's records
 * alone (the records export derivation in queries/index.ts): no session
 * staging, no count state, no delta. The surface builds the file from
 * the served rows. */
import { useMemo } from "react";
import { store } from "../../instance";
import { listLocations, listRecordsForExport, type RecordsExportRow } from "../../queries";
import type { Row } from "../../db";
import { useStoreVersion } from "../store/useStoreSubscription";

export interface RecordsExportPort {
  ready: boolean;
  locations: Row[];
  recordsFor: (locationId: string | null) => RecordsExportRow[];
}

export function useRecordsExport(): RecordsExportPort {
  const version = useStoreVersion();
  const db = store.db;
  return useMemo(() => {
    void version;
    if (!db) {
      return {
        ready: false,
        locations: [] as Row[],
        recordsFor: () => [] as RecordsExportRow[],
      };
    }
    return {
      ready: true,
      locations: listLocations(db),
      recordsFor: (locationId: string | null) => listRecordsForExport(db, locationId),
    };
  }, [db, version]);
}
