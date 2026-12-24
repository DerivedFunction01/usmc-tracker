/** Port facade for pack scoping (DV-036: the shell and views reach core
 * only through src/core/ports). Pack key normalization, storage keys,
 * and pack-scoped data selection are defined in src/core/packIsolation
 * and surface to the UI through this port. */
export {
  SENTINEL_STORAGE_KEY,
  UNLOADED_STORAGE_KEY,
  WRITE_TOKEN_STORAGE_KEY,
  getAllowedPackIds,
  normalizePackKey,
  packStorageKey,
  selectPackScopedData,
} from "../../packIsolation";
