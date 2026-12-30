/* The store's served report and record types, homed apart from
 * the store class along the file's type seam (RP-418). */
import type { MemberSelection } from "../workstate";

export interface ImportReport {
  kind: string;
  detail: string;
}

export interface RequiredAsset {
  id: string;
  storage_key: string;
  sha256: string;
  byte_size: number;
  kind: string;
}

/* The storage detection sequence's results (STATIC-DEPLOYMENT.md, */
/** A pack divergence as a case: the two lines' identities and
 * item counts, served whole for the surface to compose. */
export interface PackDivergence {
  standingPackId: string;
  importedPackId: string;
  standingItems: number | null;
  importedItems: number | null;
}

export interface StorageReport {
  persisted: boolean | null;
  usageBytes: number | null;
  opfsAvailable: boolean | null;
  fileSystemAccess: boolean;
  restoredFromStorage: boolean;
  localStorageSentinel: string | null;
  /** The working-state composite's selection: which member
   * serves, and the recorded outcome of every member probed
   * before it. */
  workingStateSelection: MemberSelection | null;
}

