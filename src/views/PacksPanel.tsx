import { useRef } from "react";
import { PackageOpen, Download, TriangleAlert } from "lucide-react";
import { usePacks } from "../core/ports";
import { HelpPopover } from "../themes/g-c4-unified/HelpPopover";
import { Button, FileInput, Input, StatusBanner } from "../ui";

interface Props {
  operator: string;
  onOperator: (name: string) => void;
}

export function PacksPanel({ operator, onOperator }: Props) {
  const packs = usePacks();
  const recordsRef = useRef<HTMLInputElement>(null);
  const assetsRef = useRef<HTMLInputElement>(null);

  const pick = async (
    event: React.ChangeEvent<HTMLInputElement>,
    kind: "records" | "assets"
  ) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (kind === "records") {
      await packs.importRecordsPack(file);
    } else {
      await packs.importAssetPack(file);
    }
  };

  const storageStatusLabel = packs.divergence
    ? "Divergence warning (reconcile)"
    : packs.sentinel?.dirty
      ? "Unsaved changes"
      : "Healthy (synced)";

  const storageStatusClass = packs.divergence
    ? "pp-storage-summary pp-storage-warn"
    : packs.sentinel?.dirty
      ? "pp-storage-summary pp-storage-warn"
      : "pp-storage-summary pp-storage-ok";

  return (
    <section className="panel">
      <h2>
        <PackageOpen size={16} /> Packs
      </h2>
      <label>
        Operator name{" "}
        <Input
          value={operator}
          onChange={(e) => onOperator(e.target.value)}
          placeholder="Operator initials or role"
          className="pp-operator-input"
        />
      </label>
      <div className="row">
        <Button onClick={() => recordsRef.current?.click()}>Import records pack</Button>
        <Button onClick={() => assetsRef.current?.click()}>Import asset pack</Button>
        <FileInput ref={recordsRef} accept=".zip" hidden
          onChange={(e) => void pick(e, "records")} />
        <FileInput ref={assetsRef} accept=".zip" hidden
          onChange={(e) => void pick(e, "assets")} />
      </div>
      <div className="pp-meta-bar" data-testid="pack-summary-line">
        {packs.manifest && (
          <span className="pp-pack-meta-inline">
            {packs.population} ({packs.manifest.counts.items.toLocaleString()} items){" "}
            <HelpPopover label="Storage durability help" testId="help-storage">
              Browser storage is a cache, not the record. Export records and asset-delta packs to save changes.
            </HelpPopover>
          </span>
        )}
        <details
          className="pp-storage-details"
          data-testid="storage-status-details"
          open={Boolean(packs.divergence)}
        >
          <summary className={storageStatusClass} data-testid="storage-status-line">
            Storage (metadata): {storageStatusLabel}
          </summary>
        <div role="list" className="compact">
          <div role="listitem">
            Working state: {packs.workingStateForm}
            {packs.report.restoredFromStorage
              ? ` (restored, ${packs.sentinel?.packId.slice(0, 12)}…)`
              : packs.sentinel
                ? " (saved on each update)"
                : " (no saved working state yet)"}
          </div>
          <div role="listitem">Asset cache: {packs.storageForm}</div>
          {packs.report.workingStateSelection && (
            <div role="listitem">
              Composite: {packs.report.workingStateSelection.selected}{" "}
              ({packs.report.workingStateSelection.attempts
                .map((a) => (a.ok ? `${a.member} ok` : `${a.member} skipped`))
                .join(", ")})
            </div>
          )}
          <div role="listitem">
            Persistence:{" "}
            {packs.report.persisted === true
              ? "Granted"
              : packs.report.persisted === false
                ? "Best-effort"
                : "Not reported"}
          </div>
          <div role="listitem">
            Usage:{" "}
            {packs.report.usageBytes !== null
              ? `${packs.report.usageBytes.toLocaleString()} bytes`
              : "Not reported"}
          </div>
          <div role="listitem">OPFS: {packs.report.opfsAvailable === null ? "Not probed" : packs.report.opfsAvailable ? "Available" : "Unavailable"}</div>
          {packs.manifest && (
            <div role="listitem">Pack ID: <code>{packs.manifest.pack_id.slice(0, 12)}</code></div>
          )}
          {packs.sentinel?.lastExportPackId && (
            <div role="listitem">
              Last export: {packs.sentinel.lastExportPackId.slice(0, 12)}… ({packs.sentinel.lastExportAt})
            </div>
          )}
          {packs.sentinel?.dirty && (
            <div role="listitem" className="warn">Unsaved changes - export pack to keep changes.</div>
          )}
        </div>
      </details>
      </div>
      {packs.divergence && (
        <StatusBanner tone="warn" compact icon={<TriangleAlert size={14} />}>
          {packs.divergence}. Reconcile before building on either line.
        </StatusBanner>
      )}
      {packs.missing.length > 0 && (
        <details className="pp-tech-details">
          <summary className="pp-tech-summary">
            {packs.missing.length} optional asset payload{packs.missing.length === 1 ? "" : "s"} not cached locally (fetched on demand or import asset pack / delta)
          </summary>
          <div role="list" className="compact">
            {packs.missing.slice(0, 8).map((a) => (
              <div role="listitem" key={a.storage_key}>{a.id} ({a.kind}, {a.byte_size} bytes)</div>
            ))}
            {packs.missing.length > 8 && <div role="listitem">and {packs.missing.length - 8} more</div>}
          </div>
        </details>
      )}
      <div className="row">
        <Button onClick={() => void packs.exportRecordsPack(operator)} disabled={!packs.ready}>
          <Download size={14} /> Export records pack
        </Button>
        <Button onClick={() => void packs.exportAssetDelta(operator)} disabled={!packs.ready}>
          <Download size={14} /> Export asset-delta pack
        </Button>
      </div>
      {packs.messages.length > 0 && (
        <div role="list" className="compact">
          {packs.messages.map((m, i) => (
            <div role="listitem" key={i}>{m}</div>
          ))}
        </div>
      )}
    </section>
  );
}
