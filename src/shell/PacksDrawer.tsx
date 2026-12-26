import { useRef, useState } from "react";
import { Download, PackageOpen, TriangleAlert } from "lucide-react";
import {
  Button,
  DataTable,
  Drawer,
  Field,
  FileInput,
  Input,
  KeyValueTable,
  StatusBanner,
  type DataTableColumn,
} from "../ui";
import { usePacks } from "../core/ports";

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
 * KeyValueTable; import and export are the drawer's acts. In the
 * no-pack state the panel takes the first-run form: the import
 * acts alone, with no management apparatus standing ahead of a
 * pack existing. The operator write token is not solicited
 * here; it is solicited on the board surface at the write act a
 * guarded deployment refuses for it. */
export function PacksDrawer({ open, onClose, operator, onOperator }: PacksDrawerProps) {
  const packs = usePacks();
  const recordsRef = useRef<HTMLInputElement>(null);
  const assetsRef = useRef<HTMLInputElement>(null);
  const [showAllMissing, setShowAllMissing] = useState(false);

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
      width: "88px",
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
    <Drawer open={open} onClose={onClose} title="Packs">
      <div className="ui-view">
        <div className="ui-form-row">
          <PackageOpen size={16} aria-hidden="true" />
          <h3 className="ui-section-title">Packs</h3>
        </div>
        {packs.ready && packs.availablePacks.length > 0 && (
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
          <div className="ui-form-row" data-testid="pack-summary-line">
            <span>{packs.population}</span>
            <span className="ui-muted ui-tnum">{packs.itemCount.toLocaleString()} items</span>
          </div>
        )}
        {packs.ready && (
        <details data-testid="storage-status-details">
          <summary data-testid="storage-status-line">Storage: {storageStatusLabel}</summary>
          <KeyValueTable
            rows={[
              {
                label: "Working state",
                value: packs.sentinel?.dirty
                  ? "Unsaved changes"
                  : packs.report.restoredFromStorage
                    ? "Restored"
                    : packs.workingStateForm,
              },
              { label: "Asset cache", value: packs.storageForm },
              ...(packs.sentinel?.lastExportAt
                ? [
                    {
                      label: "Last export",
                      value: packs.sentinel.lastExportAt,
                    },
                  ]
                : []),
            ]}
          />
        </details>
        )}
        {packs.ready && packs.divergence && (
          <StatusBanner tone="warn" compact icon={<TriangleAlert size={14} />}>
            <div className="ui-view">
              <span>Pack divergence: the imported pack does not descend from the standing pack.</span>
              <KeyValueTable
                rows={[
                  {
                    label: "Standing pack",
                    value: (
                      <>
                        <span className="ui-mono">{packs.divergence.standingPackId}</span>
                        {packs.divergence.standingItems !== null && (
                          <span className="ui-muted ui-tnum">
                            {" "}
                            {packs.divergence.standingItems.toLocaleString()} items
                          </span>
                        )}
                      </>
                    ),
                  },
                  {
                    label: "Imported pack",
                    value: (
                      <>
                        <span className="ui-mono">{packs.divergence.importedPackId}</span>
                        {packs.divergence.importedItems !== null && (
                          <span className="ui-muted ui-tnum">
                            {" "}
                            {packs.divergence.importedItems.toLocaleString()} items
                          </span>
                        )}
                      </>
                    ),
                  },
                ]}
              />
              <div className="ui-form-row">
                <Button
                  size="compact"
                  variant="danger"
                  armable
                  armLabel="Unload imported pack?"
                  onClick={() => void packs.unloadPack()}
                >
                  Unload imported pack
                </Button>
              </div>
            </div>
          </StatusBanner>
        )}
        {packs.ready && packs.missing.length > 0 && (
          <details>
            <summary>
              <span className="ui-tnum">{packs.missing.length}</span> asset
              {packs.missing.length === 1 ? "" : "s"} not held locally
            </summary>
            <div role="list">
              {(showAllMissing ? packs.missing : packs.missing.slice(0, 8)).map((a) => (
                <div role="listitem" key={a.storage_key} className="ui-form-row">
                  <span className="ui-mono">{a.id}</span>
                  <span>{a.kind}</span>
                  <span className="ui-muted ui-tnum">{a.byte_size.toLocaleString()} bytes</span>
                </div>
              ))}
            </div>
            {packs.missing.length > 8 && (
              <Button size="compact" variant="ghost" onClick={() => setShowAllMissing((v) => !v)}>
                {showAllMissing
                  ? "Show fewer"
                  : `Show all ${packs.missing.length.toLocaleString()}`}
              </Button>
            )}
          </details>
        )}
        {packs.ready && (
        <>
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
        <Field label="Operator name (export stamp)">
          <Input
            value={operator}
            onChange={(e) => onOperator(e.target.value)}
            placeholder="Operator initials or role"
          />
        </Field>
        </>
        )}
        {packs.messages.length > 0 && (
          <p role="status" className="ui-muted">
            {packs.messages[0]}
          </p>
        )}
      </div>
    </Drawer>
  );
}
