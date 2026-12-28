import { useRef, useState } from "react";
import { TriangleAlert } from "lucide-react";
import {
  Button,
  DataTable,
  Drawer,
  FileInput,
  KeyValueTable,
  StatusBanner,
  type DataTableColumn,
} from "../ui";
import { usePacks } from "../core/ports";

export interface PacksDrawerProps {
  open: boolean;
  onClose: () => void;
  /** The operator name the exports stamp, read from the shell's
   * one field (the settings panel's); the drawer's own duplicate
   * field is retired (loss L4). */
  operator: string;
}

interface PackRow {
  pack_id: string;
  display_name: string;
  has_records: boolean;
}

/** Packs: the intentional-open drawer. The pack list is the kit
 * DataTable with the switch as its row act; storage lines are the
 * KeyValueTable; import and export are the drawer's acts. The
 * pack list stands in every state, the no-pack state included:
 * the standing packs registered at build time are the mount
 * acts a fresh face opens by, so the drawer serves their rows
 * and Switch acts before any pack stands mounted (RP-408: the
 * offline form boots no-pack, and a list gated on a mounted pack
 * could never be reached from that boot). The management
 * apparatus below the list (storage, export, unload) stands
 * only while a pack stands. The operator write token is not
 * solicited here; it is solicited on the board surface at the
 * write act a guarded deployment refuses for it. */
export function PacksDrawer({ open, onClose, operator }: PacksDrawerProps) {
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
          <Button size="compact" variant="ghost" onClick={() => void packs.switchPack(p.pack_id)}>
            Switch
          </Button>
        ),
    },
  ];

  return (
    <Drawer open={open} onClose={onClose} title="Packs">
      <div className="ui-view">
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
          <Button variant="secondary" onClick={() => recordsRef.current?.click()}>Import records pack</Button>
          <Button variant="secondary" onClick={() => assetsRef.current?.click()}>Import asset pack</Button>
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
              <span>Divergent pack: import does not descend from standing pack.</span>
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
          <Button variant="secondary" onClick={() => void packs.exportRecordsPack(operator)} disabled={!packs.ready}>
            Export records pack
          </Button>
          <Button variant="secondary" onClick={() => void packs.exportAssetDelta(operator)} disabled={!packs.ready}>
            Export asset-delta pack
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
