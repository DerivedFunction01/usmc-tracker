import {
  Button,
  DataTable,
  EmptyStrip,
  Input,
  KeyValueTable,
  Modal,
  type DataTableColumn,
} from "../../ui";
import { useIdentify, type Row } from "../../core/ports";
import { cleanText, formatProvenance } from "../../core/ports/facades/labels";

function candidatePart(c: Row) {
  const part = cleanText(c.part_number);
  return part ? <code>{part}</code> : "";
}

function candidateNsn(c: Row) {
  const nsn = cleanText(c.nsn);
  return nsn ? <code>{nsn}</code> : "";
}

function candidateBasis(c: Row): string {
  return formatProvenance(c.basis_class, c.verification_status, null);
}

export interface IdentifyActs {
  onOpenPlace?: (locationId: string) => void;
  onJoinSession?: (sessionId: string) => void;
  onOpenPlate?: (plateId: string, itemId?: string) => void;
}

/** The identify composition: one fragment entry, the candidate table,
 * and the chosen record. It renders undocked as the Find surface and
 * docked as the shell's Identify sheet; the composition is one. */
export function IdentifyBody({ onOpenPlace, onJoinSession, onOpenPlate }: IdentifyActs = {}) {
  const id = useIdentify();
  if (!id.ready) return <EmptyStrip message="Import a records pack to open Identify." />;

  const columns: DataTableColumn<Row>[] = [
    {
      key: "name",
      header: "Candidate",
      priority: true,
      cell: (c) => String(c.canonical_name || c.name_as_written),
    },
    { key: "part", header: "Part number", priority: true, cell: candidatePart },
    { key: "nsn", header: "NSN", priority: true, cell: candidateNsn },
    { key: "basis", header: "Basis", cell: candidateBasis },
  ];

  return (
    <div className="ui-view">
      <div className="ui-form-row">
        <Input
          value={id.fragment}
          onChange={(e) => id.setFragment(e.target.value)}
          placeholder="A worn number, an etched mark, a name fragment"
          aria-label="Fragment"
          onKeyDown={(e) => {
            if (e.key === "Enter") id.search();
          }}
        />
        <Button variant="primary" onClick={id.search}>
          Search the register
        </Button>
      </div>
      {id.candidates !== null && (
        <>
          <h3 className="ui-section-title">Candidates: {id.candidates.length}</h3>
          <DataTable
            columns={columns}
            rows={id.candidates}
            rowKey={(c) => String(c.id)}
            selectedKey={id.chosen ? String(id.chosen.id) : null}
            onSelect={(c) => id.selectCandidate(c)}
            emptyMessage="No candidate. The fragment stands unmatched."
            ariaLabel="Identify candidates"
          />
        </>
      )}
      {id.chosen && (
        <section aria-label="Identified item">
          <h3 className="ui-section-title">
            {String(id.chosen.canonical_name || id.chosen.name_as_written)}
          </h3>
          <KeyValueTable
            rows={[
              { label: "Register ID", value: String(id.chosen.id) },
              { label: "Location", value: id.chosenLocationName ?? "Unlocated" },
              ...(id.chosen.qty_on_hand_num !== null && id.chosen.qty_on_hand_num !== undefined
                ? [{ label: "On hand", value: String(id.chosen.qty_on_hand_num) }]
                : []),
            ]}
          />
          {(onOpenPlace && id.chosenLocationId) ||
          (onJoinSession && id.chosenOpenSessionId) ||
          (onOpenPlate && id.chosenPlateId) ? (
            <div className="ui-form-row">
              {onOpenPlace && id.chosenLocationId && (
                <Button size="compact" onClick={() => onOpenPlace(id.chosenLocationId!)}>
                  Open in Place
                </Button>
              )}
              {onOpenPlate && id.chosenPlateId && (
                <Button
                  size="compact"
                  onClick={() => onOpenPlate(id.chosenPlateId!, String(id.chosen!.id))}
                >
                  Open on its plate{id.chosenPlateCallout ? `, callout ${id.chosenPlateCallout}` : ""}
                </Button>
              )}
              {onJoinSession && id.chosenOpenSessionId && (
                <Button size="compact" onClick={() => onJoinSession(id.chosenOpenSessionId!)}>
                  Join the open session
                </Button>
              )}
            </div>
          ) : null}
        </section>
      )}
    </div>
  );
}

export function Identify({ onOpenPlace, onJoinSession, onOpenPlate }: IdentifyActs = {}) {
  return (
    <div className="ui-view">
      <div className="ui-view-head">
        <h2 className="ui-view-title">Identify</h2>
        <span className="ui-view-sub">Name this thing from a fragment</span>
      </div>
      <IdentifyBody onOpenPlace={onOpenPlace} onJoinSession={onJoinSession} onOpenPlate={onOpenPlate} />
    </div>
  );
}

export interface IdentifySheetProps {
  open: boolean;
  onClose: () => void;
  onOpenPlace?: (locationId: string) => void;
  onJoinSession?: (sessionId: string) => void;
  onOpenPlate?: (plateId: string, itemId?: string) => void;
}

export function IdentifySheet({ open, onClose, onOpenPlace, onJoinSession, onOpenPlate }: IdentifySheetProps) {
  return (
    <Modal open={open} onClose={onClose} title="Identify">
      <IdentifyBody
        onOpenPlace={
          onOpenPlace
            ? (locationId) => {
                onClose();
                onOpenPlace(locationId);
              }
            : undefined
        }
        onJoinSession={
          onJoinSession
            ? (sessionId) => {
                onClose();
                onJoinSession(sessionId);
              }
            : undefined
        }
        onOpenPlate={
          onOpenPlate
            ? (plateId, itemId) => {
                onClose();
                onOpenPlate(plateId, itemId);
              }
            : undefined
        }
      />
    </Modal>
  );
}
