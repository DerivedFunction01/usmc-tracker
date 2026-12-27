/**
 * EAFG-B04: physical-label to digital-ID drift. A scan walk reads
 * the labels physically present; the reconciliation names every
 * divergence between the physical face and the digital record:
 * a scanned id with no record, a record whose label was not
 * scanned at its recorded location, and a scanned label whose
 * recorded location differs from where it was found.
 */
export interface LabelRecord {
  readonly id: string;
  readonly location: string;
}

export interface LabelScan {
  readonly id: string;
  readonly location: string;
}

export interface LabelDrift {
  readonly kind: "unknown-label" | "missing-label" | "moved-label";
  readonly id: string;
  readonly recordedLocation: string | null;
  readonly scannedLocation: string | null;
}

export function reconcileLabels(
  records: readonly LabelRecord[],
  scans: readonly LabelScan[],
): readonly LabelDrift[] {
  const drift: LabelDrift[] = [];
  const byId = new Map(records.map((r) => [r.id, r]));
  const scannedIds = new Set<string>();
  for (const scan of scans) {
    scannedIds.add(scan.id);
    const record = byId.get(scan.id);
    if (!record) {
      drift.push({
        kind: "unknown-label",
        id: scan.id,
        recordedLocation: null,
        scannedLocation: scan.location,
      });
    } else if (record.location !== scan.location) {
      drift.push({
        kind: "moved-label",
        id: scan.id,
        recordedLocation: record.location,
        scannedLocation: scan.location,
      });
    }
  }
  for (const record of records) {
    if (!scannedIds.has(record.id)) {
      drift.push({
        kind: "missing-label",
        id: record.id,
        recordedLocation: record.location,
        scannedLocation: null,
      });
    }
  }
  drift.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  return drift;
}
