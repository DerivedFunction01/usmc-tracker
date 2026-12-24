import { useIdentify } from "../core/ports";
import { cleanText, formatProvenance } from "../core/ports/facades/labels";
import { Button, Input } from "../ui";

/* The identify utility: one fragment entry, present on every */
export function Identify() {
  const id = useIdentify();
  if (!id.ready) return <p>Import a records pack to open the register.</p>;

  return (
    <div>
      <h2>Identify: name this thing</h2>
      <div className="row">
        <Input
          value={id.fragment}
          onChange={(e) => id.setFragment(e.target.value)}
          placeholder="a worn number, an etched mark, a name fragment"
          onKeyDown={(e) => { if (e.key === "Enter") id.search(); }}
        />
        <Button onClick={id.search}>Search the register</Button>
      </div>
      {id.candidates !== null && (
        <div>
          <h3>Candidates: {id.candidates.length}</h3>
          <div role="list" className="compact">
            {id.candidates.map((c) => {
              const part = cleanText(c.part_number);
              const nsn = cleanText(c.nsn);
              const prov = formatProvenance(c.basis_class, c.verification_status, null);
              const details = [
                part ? `Part ${part}` : "",
                nsn ? `NSN ${nsn}` : "",
                prov,
              ].filter(Boolean).join(", ");
              return (
                <div role="listitem" key={String(c.id)}>
                  <Button className="linklike" onClick={() => id.selectCandidate(c)}>
                    {String(c.canonical_name || c.name_as_written)}
                  </Button>
                  {details ? ` - ${details}` : ""}
                </div>
              );
            })}
            {!id.candidates.length && (
              <div role="listitem">
                No candidate. The fragment stands unmatched; it enters the
                nomenclature resolution queue when the register is next built.
              </div>
            )}
          </div>
        </div>
      )}
      {id.chosen && (
        <section className="panel">
          <h3>{String(id.chosen.canonical_name || id.chosen.name_as_written)}</h3>
          <p>
            Register ID {String(id.chosen.id)}, Location:{" "}
            {id.chosenLocationName ?? "Unlocated"}
            {cleanText(id.chosen.qty_on_hand_raw) ? `, On hand: ${cleanText(id.chosen.qty_on_hand_raw)}` : ""}
          </p>
        </section>
      )}
    </div>
  );
}
