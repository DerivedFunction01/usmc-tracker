import { useRef } from "react";
import { PackageOpen, Download, TriangleAlert } from "lucide-react";
import { usePacks } from "../core/ports";
import { HelpPopover } from "../themes/g-c4-unified/HelpPopover";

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
    ? "Divergence warning"
    : packs.sentinel?.dirty
      ? "Unsaved changes"
      : "Healthy";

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
        <input
          value={operator}
          onChange={(e) => onOperator(e.target.value)}
          placeholder="Operator name"
          className="pp-operator-input"
        />
      </label>
      <div className="row">
        <button onClick={() => recordsRef.current?.click()}>Import records pack</button>
        <button onClick={() => assetsRef.current?.click()}>Import asset pack</button>
        <input ref={recordsRef} type="file" accept=".zip" hidden
          onChange={(e) => void pick(e, "records")} />
        <input ref={assetsRef} type="file" accept=".zip" hidden
          onChange={(e) => void pick(e, "assets")} />
      </div>
      {packs.manifest && (
        <p className="pp-pack-meta" data-testid="pack-summary-line">
          {packs.population} · {packs.manifest.counts.items.toLocaleString()} items ·{" "}
          <code>{packs.manifest.pack_id.slice(0, 12)}</code>{" "}
          <HelpPopover label="Storage durability help" testId="help-storage">
            Browser storage is a cache, not the record. Export records and asset-delta packs to save changes.
          </HelpPopover>
        </p>
      )}
      <details
        className="pp-storage-details"
        data-testid="storage-status-details"
        open={Boolean(packs.divergence)}
      >
        <summary className={storageStatusClass} data-testid="storage-status-line">
          Storage: {storageStatusLabel}
        </summary>
        <ul className="compact">
          <li>
            Working state: {packs.workingStateForm}
            {packs.report.restoredFromStorage
              ? ` (restored, ${packs.sentinel?.packId.slice(0, 12)}…)`
              : packs.sentinel
                ? " (saved on each update)"
                : " (no saved working state yet)"}
          </li>
          <li>Asset cache: {packs.storageForm}</li>
          {packs.report.workingStateSelection && (
            <li>
              Composite: {packs.report.workingStateSelection.selected}{" "}
              ({packs.report.workingStateSelection.attempts
                .map((a) => (a.ok ? `${a.member} ok` : `${a.member} skipped`))
                .join(", ")})
            </li>
          )}
          <li>
            Persistence:{" "}
            {packs.report.persisted === true
              ? "Granted"
              : packs.report.persisted === false
                ? "Best-effort"
                : "Not reported"}
          </li>
          <li>
            Usage:{" "}
            {packs.report.usageBytes !== null
              ? `${packs.report.usageBytes.toLocaleString()} bytes`
              : "Not reported"}
          </li>
          <li>OPFS: {packs.report.opfsAvailable === null ? "Not probed" : packs.report.opfsAvailable ? "Available" : "Unavailable"}</li>
          {packs.sentinel?.lastExportPackId && (
            <li>
              Last export: {packs.sentinel.lastExportPackId.slice(0, 12)}… ({packs.sentinel.lastExportAt})
            </li>
          )}
          {packs.sentinel?.dirty && (
            <li className="warn">Unsaved changes — export pack to keep changes.</li>
          )}
        </ul>
      </details>
      {packs.divergence && (
        <p className="warn">
          <TriangleAlert size={14} /> {packs.divergence}. Reconcile before building on either line.
        </p>
      )}
      {packs.missing.length > 0 && (
        <div>
          <p>Asset payloads needed ({packs.missing.length}): import the asset pack or delta.</p>
          <ul className="compact">
            {packs.missing.slice(0, 8).map((a) => (
              <li key={a.storage_key}>{a.id} ({a.kind}, {a.byte_size} bytes)</li>
            ))}
            {packs.missing.length > 8 && <li>and {packs.missing.length - 8} more</li>}
          </ul>
        </div>
      )}
      <div className="row">
        <button onClick={() => void packs.exportRecordsPack(operator)} disabled={!packs.ready}>
          <Download size={14} /> Export records pack
        </button>
        <button onClick={() => void packs.exportAssetDelta(operator)} disabled={!packs.ready}>
          <Download size={14} /> Export asset-delta pack
        </button>
      </div>
      {packs.messages.length > 0 && (
        <ul className="compact">
          {packs.messages.map((m, i) => (
            <li key={i}>{m}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
