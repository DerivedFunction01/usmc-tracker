import { useRef, useState } from "react";
import { Download, PackageOpen, TriangleAlert } from "lucide-react";
import {
  Button,
  DataTable,
  Drawer,
  Field,
  FileInput,
  HelpPopover,
  Input,
  KeyValueTable,
  StatusBanner,
  type DataTableColumn,
} from "../ui";
import { usePacks } from "../core/ports";
import { loadOperatorWriteToken, saveOperatorWriteToken } from "./servedState";

export interface PacksDrawerProps {
  open: boolean;
  onClose: () => void;
  operator: string;
  onOperator: (name: string) => void;
}

interface PackRow {
  pack_id: string;
  display_name: string;
  has_records: boolean;
}

/** Packs: the intentional-open drawer. The pack list is the kit
 * DataTable with the switch as its row act; storage lines are the
 * KeyValueTable; import and export are the drawer's acts. */
export function PacksDrawer({ open, onClose, operator, onOperator }: PacksDrawerProps) {
  const packs = usePacks();
  const recordsRef = useRef<HTMLInputElement>(null);
  const assetsRef = useRef<HTMLInputElement>(null);
  const [writeToken, setWriteToken] = useState(() => loadOperatorWriteToken());

  const onWriteToken = (value: string) => {
    setWriteToken(value);
    saveOperatorWriteToken(value);
  };

  const pick = async (event: React.ChangeEvent<HTMLInputElement>, kind: "records" | "assets") => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (kind === "records") await packs.importRecordsPack(file);
    else await packs.importAssetPack(file);
  };

  const storageStatusLabel = packs.divergence
    ? "Diverged (reconcile)"
    : packs.sentinel?.dirty
      ? "Unsaved changes"
      : "Healthy (synced)";

  const packColumns: DataTableColumn<PackRow>[] = [
    {
      key: "pack",
      header: "Pack",
      priority: true,
      cell: (p) => (
        <span>
          {p.display_name || p.pack_id}
          {!p.has_records && <span className="ui-muted"> (asset library)</span>}
        </span>
      ),
    },
    { key: "id", header: "ID", cell: (p) => <span className="ui-mono">{p.pack_id}</span> },
    {
      key: "state",
      header: "",
      priority: true,
      cell: (p) =>
        packs.activePackKey === p.pack_id ? (
          <span className="ui-muted">Active</span>
        ) : (
          <Button size="compact" onClick={() => void packs.switchPack(p.pack_id)}>
            Switch
          </Button>
        ),
    },
  ];

  return (
    <Drawer open={open} onClose={onClose} title="Packs and workspace settings">
      <div className="ui-view">
        <div className="ui-form-row">
          <PackageOpen size={16} aria-hidden="true" />
          <h3 className="ui-section-title">Packs</h3>
        </div>
        <Field label="Operator name">
          <Input
            value={operator}
            onChange={(e) => onOperator(e.target.value)}
            placeholder="Operator initials or role"
          />
        </Field>
        <Field
          label="Operator write token"
          hint="Presented only on board writes. A guarded deployment refuses a write without it."
        >
          <Input
            type="password"
            value={writeToken}
            onChange={(e) => onWriteToken(e.target.value)}
            placeholder="Write token for this deployment"
            autoComplete="off"
          />
        </Field>
        {packs.availablePacks.length > 0 && (
          <DataTable
            columns={packColumns}
            rows={packs.availablePacks.map((p) => ({
              pack_id: p.pack_id,
              display_name: p.display_name,
              has_records: Boolean(p.starter_records_embedded),
            }))}
            rowKey={(p) => p.pack_id}
            selectedKey={packs.activePackKey}
            emptyMessage="No packs stand registered."
            ariaLabel="Available packs"
          />
        )}
        <div className="ui-form-row">
          <Button onClick={() => recordsRef.current?.click()}>Import records pack</Button>
          <Button onClick={() => assetsRef.current?.click()}>Import asset pack</Button>
          <FileInput ref={recordsRef} accept=".zip" hidden onChange={(e) => void pick(e, "records")} />
          <FileInput ref={assetsRef} accept=".zip" hidden onChange={(e) => void pick(e, "assets")} />
        </div>
        {packs.manifest && (
          <p className="ui-muted" data-testid="pack-summary-line">
            {packs.population} ({packs.itemCount.toLocaleString()} items){" "}
            <HelpPopover label="Storage durability help" testId="help-storage">
              Browser storage is a cache, not the record. Export records and asset-delta packs to
              save changes.
            </HelpPopover>
          </p>
        )}
        <div data-testid="storage-status-details">
          <p data-testid="storage-status-line">Storage: {storageStatusLabel}</p>
          <KeyValueTable
            rows={[
              {
                label: "Working state",
                value: `${packs.workingStateForm}${
                  packs.report.restoredFromStorage
                    ? ` (restored, ${packs.sentinel?.packId.slice(0, 12)}…)`
                    : packs.sentinel
                      ? " (saved on each update)"
                      : " (no saved working state yet)"
                }`,
              },
              { label: "Asset cache", value: packs.storageForm },
              {
                label: "Persistence",
                value:
                  packs.report.persisted === true
                    ? "Granted"
                    : packs.report.persisted === false
                      ? "Best-effort"
                      : "Not reported",
              },
              {
                label: "Usage",
                value:
                  packs.report.usageBytes !== null
                    ? `${packs.report.usageBytes.toLocaleString()} bytes`
                    : "Not reported",
              },
              {
                label: "OPFS",
                value:
                  packs.report.opfsAvailable === null
                    ? "Not probed"
                    : packs.report.opfsAvailable
                      ? "Available"
                      : "Unavailable",
              },
              ...(packs.manifest
                ? [{ label: "Pack ID", value: packs.manifest.pack_id.slice(0, 12) }]
                : []),
              ...(packs.sentinel?.lastExportPackId
                ? [
                    {
                      label: "Last export",
                      value: `${packs.sentinel.lastExportPackId.slice(0, 12)}… (${packs.sentinel.lastExportAt})`,
                    },
                  ]
                : []),
            ]}
          />
          {packs.sentinel?.dirty && (
            <p className="ui-muted">Unsaved changes - export pack to keep changes.</p>
          )}
        </div>
        {packs.divergence && (
          <StatusBanner tone="warn" compact icon={<TriangleAlert size={14} />}>
            {packs.divergence}. Reconcile before building on either line.
          </StatusBanner>
        )}
        {packs.missing.length > 0 && (
          <details>
            <summary>
              {packs.missing.length} optional asset payload{packs.missing.length === 1 ? "" : "s"} not
              cached locally (fetched on demand or import asset pack / delta)
            </summary>
            <div role="list">
              {packs.missing.slice(0, 8).map((a) => (
                <div role="listitem" key={a.storage_key}>
                  {a.id} ({a.kind}, {a.byte_size} bytes)
                </div>
              ))}
              {packs.missing.length > 8 && <div role="listitem">and {packs.missing.length - 8} more</div>}
            </div>
          </details>
        )}
        <div className="ui-form-row">
          <Button onClick={() => void packs.exportRecordsPack(operator)} disabled={!packs.ready}>
            <Download size={14} aria-hidden="true" /> Export records pack
          </Button>
          <Button onClick={() => void packs.exportAssetDelta(operator)} disabled={!packs.ready}>
            <Download size={14} aria-hidden="true" /> Export asset-delta pack
          </Button>
          <Button
            variant="danger"
            armable
            armLabel="Unload pack?"
            onClick={() => void packs.unloadPack()}
            disabled={!packs.ready}
          >
            Unload pack
          </Button>
        </div>
        {packs.messages.length > 0 && (
          <div role="list">
            {packs.messages.map((m, i) => (
              <div role="listitem" key={i}>
                {m}
              </div>
            ))}
          </div>
        )}
      </div>
    </Drawer>
  );
}
