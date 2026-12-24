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

function candidateDetails(c: Row): string {
  const part = cleanText(c.part_number);
  const nsn = cleanText(c.nsn);
  const prov = formatProvenance(c.basis_class, c.verification_status, null);
  return [part ? `Part ${part}` : "", nsn ? `NSN ${nsn}` : "", prov].filter(Boolean).join(", ");
}

/** The identify composition: one fragment entry, the candidate table,
 * and the chosen record. It renders undocked as the Find surface and
 * docked as the shell's Identify sheet; the composition is one. */
export function IdentifyBody() {
  const id = useIdentify();
  if (!id.ready) return <p>Import a records pack to open the register.</p>;

  const columns: DataTableColumn<Row>[] = [
    {
      key: "name",
      header: "Candidate",
      priority: true,
      cell: (c) => String(c.canonical_name || c.name_as_written),
    },
    { key: "details", header: "Identity", priority: true, cell: (c) => candidateDetails(c) },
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
            emptyMessage="No candidate. The fragment stands unmatched; it enters the nomenclature resolution queue when the register is next built."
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
              ...(cleanText(id.chosen.qty_on_hand_raw)
                ? [{ label: "On hand", value: cleanText(id.chosen.qty_on_hand_raw) }]
                : []),
            ]}
          />
        </section>
      )}
    </div>
  );
}

export function Identify() {
  return (
    <div className="ui-view">
      <div className="ui-view-head">
        <h2 className="ui-view-title">Identify</h2>
        <span className="ui-view-sub">Name this thing from a fragment</span>
      </div>
      <IdentifyBody />
    </div>
  );
}

export interface IdentifySheetProps {
  open: boolean;
  onClose: () => void;
}

export function IdentifySheet({ open, onClose }: IdentifySheetProps) {
  return (
    <Modal open={open} onClose={onClose} title="Identify">
      <IdentifyBody />
    </Modal>
  );
}
