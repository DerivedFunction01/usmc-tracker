import { useIdentify } from "../core/ports";
import { cleanText, formatProvenance } from "../core/domain/humanLabels";

/** The identify utility: one fragment entry, present on every
 * surface. The aggregate is the candidate list the register
 * serves for the fragment, each candidate carrying its evidence;
 * the singular is the confirmed item with its holdings. Matching
 * reads served register rows (stored names, numbers, and the
 * variant forms the register itself carries); no similarity
 * score is computed here. The no-match exit files the fragment
 * to the nomenclature queue's terms: it is counted there at the
 * next bundle build. */
export function Identify() {
  const id = useIdentify();
  if (!id.ready) return <p>Import a records pack to open the register.</p>;

  return (
    <div>
      <h2>Identify: name this thing</h2>
      <div className="row">
        <input
          value={id.fragment}
          onChange={(e) => id.setFragment(e.target.value)}
          placeholder="a worn number, an etched mark, a name fragment"
          onKeyDown={(e) => { if (e.key === "Enter") id.search(); }}
        />
        <button onClick={id.search}>Search the register</button>
      </div>
      {id.candidates !== null && (
        <div>
          <h3>Candidates: {id.candidates.length}</h3>
          <ul className="compact">
            {id.candidates.map((c) => {
              const part = cleanText(c.part_number);
              const nsn = cleanText(c.nsn);
              const prov = formatProvenance(c.basis_class, c.verification_status, null);
              const details = [
                part ? `Part ${part}` : "",
                nsn ? `NSN ${nsn}` : "",
                prov,
              ].filter(Boolean).join(" · ");
              return (
                <li key={String(c.id)}>
                  <button className="linklike" onClick={() => id.selectCandidate(c)}>
                    {String(c.canonical_name || c.name_as_written)}
                  </button>
                  {details ? ` — ${details}` : ""}
                </li>
              );
            })}
            {!id.candidates.length && (
              <li>
                No candidate. The fragment stands unmatched; it enters the
                nomenclature resolution queue when the register is next built.
              </li>
            )}
          </ul>
        </div>
      )}
      {id.chosen && (
        <section className="panel">
          <h3>{String(id.chosen.canonical_name || id.chosen.name_as_written)}</h3>
          <p>
            Register ID {String(id.chosen.id)} · Location:{" "}
            {id.chosenLocationName ?? "Unlocated"}
            {cleanText(id.chosen.qty_on_hand_raw) ? ` · On hand: ${cleanText(id.chosen.qty_on_hand_raw)}` : ""}
          </p>
        </section>
      )}
    </div>
  );
}
