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
          placeholder="Operator / EDIPI" className="pp-operator-input"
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
        <p>
          Open: {packs.population}, {packs.manifest.counts.items} items, pack{" "}
          {packs.manifest.pack_id.slice(0, 12)}…, exported by {packs.manifest.exporter}. Asset
          cache: {packs.storageForm}. Local cache only — export to save{" "}
          <HelpPopover label="Storage durability help" testId="help-storage">Browser storage is a cache, not the record. If cleared, the last exported packs are the authoritative state.</HelpPopover>
        </p>
      )}
      <details className="pp-storage-details" data-testid="storage-status-details" open={Boolean(packs.divergence || packs.sentinel?.dirty)}>
        <summary className="pp-storage-summary">Storage: {packs.divergence ? "Divergence warning" : packs.sentinel?.dirty ? "Unsaved changes" : "Healthy"}</summary>
        <ul className="compact">
          <li>
            Working state: {packs.workingStateForm}
            {packs.report.restoredFromStorage
              ? `; restored from this browser's store, pack ${packs.sentinel?.packId.slice(0, 12)}…`
              : packs.sentinel
                ? "; written back at each save point"
                : "; no saved working state found in this browser. Import a records pack to continue."}
          </li>
          {packs.report.workingStateSelection && (
            <li>
              Working-state composite: {packs.report.workingStateSelection.selected}{" "}
              serves. Member probes at open:{" "}
              {packs.report.workingStateSelection.attempts
                .map((a) => (a.ok ? `${a.member} ok` : `${a.member} declined (${a.reason})`))
                .join("; ")}
              .
            </li>
          )}
          <li>
            Persistent storage:{" "}
            {packs.report.persisted === true
              ? "granted (protected from automatic eviction; still removable by clearing browser data or by administrator policy)"
              : packs.report.persisted === false
                ? "not granted (best-effort; the browser may evict this data under storage pressure)"
                : "not reported by this browser"}
          </li>
          <li>
            Storage usage:{" "}
            {packs.report.usageBytes !== null
              ? `${packs.report.usageBytes} bytes measured`
              : "not reported by this browser"}
          </li>
          <li>OPFS: {packs.report.opfsAvailable === null ? "not probed" : packs.report.opfsAvailable ? "available" : "not available"}</li>
          <li>
            localStorage probe:{" "}
            {packs.report.localStorageSentinel
              ? "a sentinel from an earlier session is present"
              : "no sentinel present (a probe surface only; nothing is stored there)"}
          </li>
          <li>
            Save-back to a chosen file (File System Access):{" "}
            {packs.report.fileSystemAccess ? "present; the download round trip stands either way" : "absent; picker-in and download-out are the round trip"}
          </li>
          <li>
            Last export:{" "}
            {packs.sentinel?.lastExportPackId
              ? `pack ${packs.sentinel.lastExportPackId.slice(0, 12)}… at ${packs.sentinel.lastExportAt}`
              : "none this line of packs"}
          </li>
          {packs.sentinel?.dirty && (
            <li className="warn">
              Unsaved changes — export pack
            </li>
          )}
          <li>
            Avoid private browsing (ephemeral)
          </li>
        </ul>
      </details>
      {packs.divergence && (
        <p className="warn">
          <TriangleAlert size={14} /> {packs.divergence}. The register's custodian reconciles
          the two lines before either is built on.
        </p>
      )}
      {packs.missing.length > 0 && (
        <div>
          <p>
            Asset payloads wanted ({packs.missing.length}): import the asset pack or an
            asset-delta pack carrying them.
          </p>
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
      <p>
        Export records, then asset delta
      </p>
      <ul className="compact">
        {packs.messages.map((m, i) => (
          <li key={i}>{m}</li>
        ))}
      </ul>
    </section>
  );
}
