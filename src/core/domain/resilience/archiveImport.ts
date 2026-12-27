/**
 * EAFG-B02: corrupted, partial, or mismatched-version zip import
 * rollback. The import decision is taken whole before any record
 * is applied: an archive that fails any leg is refused entire and
 * the standing population stays untouched (the rollback plan is
 * the refusal itself, named with every ground found).
 */
export interface ArchiveImportInput {
  readonly entries: readonly string[];
  readonly requiredEntries: readonly string[];
  readonly manifestVersion: string | null;
  readonly expectedVersion: string;
  readonly declaredFingerprint: string | null;
  readonly computedFingerprint: string;
  readonly entryCount: number;
}

export interface ArchiveImportDecision {
  readonly decision: "accept" | "rollback";
  readonly reasons: readonly string[];
}

const UNSAFE_ENTRY = /(^|\/)\.\.(\/|$)|^\/|^[A-Za-z]:[\\/]/;

export function decideArchiveImport(input: ArchiveImportInput): ArchiveImportDecision {
  const reasons: string[] = [];
  if (input.entryCount !== input.entries.length) {
    reasons.push(
      `partial archive: header declares ${input.entryCount} entries, ${input.entries.length} readable`,
    );
  }
  for (const required of input.requiredEntries) {
    if (!input.entries.includes(required)) {
      reasons.push(`missing required entry: ${required}`);
    }
  }
  for (const entry of input.entries) {
    if (UNSAFE_ENTRY.test(entry)) {
      reasons.push(`unsafe entry path: ${entry}`);
    }
  }
  if (input.manifestVersion === null) {
    reasons.push("corrupt archive: no readable manifest version");
  } else if (input.manifestVersion !== input.expectedVersion) {
    reasons.push(
      `version mismatch: archive is ${input.manifestVersion}, standing build expects ${input.expectedVersion}`,
    );
  }
  if (input.declaredFingerprint !== null && input.declaredFingerprint !== input.computedFingerprint) {
    reasons.push("fingerprint mismatch: archive content does not match its manifest");
  }
  return { decision: reasons.length === 0 ? "accept" : "rollback", reasons };
}
