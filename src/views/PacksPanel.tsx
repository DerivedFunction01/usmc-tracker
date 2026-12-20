import { PackageOpen, Download, TriangleAlert } from "lucide-react";
import { usePacks } from "../core/ports";
import { PackImportButtons } from "./PackImportButtons";

interface Props {
  operator: string;
  onOperator: (name: string) => void;
}

export function PacksPanel({ operator, onOperator }: Props) {
  const packs = usePacks();

  return (
    <section className="panel">
      <h2>
        <PackageOpen size={16} /> Packs
      </h2>
      <div className="row">
        <PackImportButtons />
      </div>
      {packs.manifest && (
        <p>
          Open: {packs.population}, {packs.manifest.counts.items} items, pack{" "}
          {packs.manifest.pack_id.slice(0, 12)}…, exported by {packs.manifest.exporter}.
        </p>
      )}
      <details className="pp-storage-details" data-testid="storage-status-details" open={Boolean(packs.divergence || packs.sentinel?.dirty)}>
        <summary className="pp-storage-summary">Storage: {packs.divergence ? "Divergence warning" : packs.sentinel?.dirty ? "Unsaved changes" : "Healthy"}</summary>
        <ul className="compact">
          <li>
            Working state:{" "}
            {packs.report.restoredFromStorage
              ? `restored from this browser's store, pack ${packs.sentinel?.packId.slice(0, 12)}…`
              : packs.sentinel
                ? "saved in this browser at each save point"
                : "no saved working state in this browser"}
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
      {packs.ready && (
        <div>
          <div className="row">
            <label>
              Operator name (export stamp){" "}
              <input
                value={operator}
                onChange={(e) => onOperator(e.target.value)}
                placeholder="Operator name" className="pp-operator-input"
              />
            </label>
          </div>
          <div className="row">
            <button onClick={() => void packs.exportRecordsPack(operator)}>
              <Download size={14} /> Export records pack
            </button>
            <button onClick={() => void packs.exportAssetDelta(operator)}>
              <Download size={14} /> Export asset-delta pack
            </button>
          </div>
        </div>
      )}
      <ul className="compact">
        {packs.messages.map((m, i) => (
          <li key={i}>{m}</li>
        ))}
      </ul>
    </section>
  );
}
