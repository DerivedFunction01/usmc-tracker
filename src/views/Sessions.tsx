import { useState } from "react";
import { useCountSession, type CloseSummary } from "../core/ports";

interface Props {
  operator: string;
  selectedSessionId: string | null;
  onSelectSession: (id: string | null) => void;
}

/** The session layer: the session list (aggregate), the one
 * session line by line (singular), and the receiving act. Lines
 * render in position order, in the order the physical work
 * walks. The close is the posting moment: it states what it
 * created. */
export function Sessions({ operator, selectedSessionId, onSelectSession }: Props) {
  const [scopeKind, setScopeKind] = useState<"location" | "kit">("location");
  const [scopeId, setScopeId] = useState("");
  const [mode, setMode] = useState("sighted");
  const [reason, setReason] = useState("");
  const [summary, setSummary] = useState<CloseSummary | null>(null);
  const [receiptReq, setReceiptReq] = useState("");
  const [receiptQty, setReceiptQty] = useState("");
  const [unexpectedItem, setUnexpectedItem] = useState("");
  const [unexpectedQty, setUnexpectedQty] = useState("");
  const [note, setNote] = useState("");

  const cs = useCountSession(selectedSessionId);
  if (!cs.ready) return <p>Import a records pack to open the register.</p>;

  const open = () => {
    if (!scopeId) { setNote("choose a scope first"); return; }
    const id = cs.openSession(
      scopeKind === "location" ? { locationId: scopeId } : { kitId: scopeId },
      operator || "operator",
      mode
    );
    setSummary(null);
    setNote(`session ${id} opened`);
    onSelectSession(id);
  };

  return (
    <div>
      <h2>Sessions</h2>
      <section className="panel">
        <h3>Open a count session</h3>
        <div className="row">
          <select value={scopeKind} onChange={(e) => setScopeKind(e.target.value as "location" | "kit")}>
            <option value="location">Location scope</option>
            <option value="kit">Kit scope</option>
          </select>
          <select value={scopeId} onChange={(e) => setScopeId(e.target.value)}>
            <option value="">Choose scope</option>
            {(scopeKind === "location" ? cs.locations : cs.kits).map((r) => (
              <option key={String(r.id)} value={String(r.id)}>
                {scopeKind === "location" ? `${String(r.name)} (${String(r.id)})` : String(r.id)}
              </option>
            ))}
          </select>
          <select value={mode} onChange={(e) => setMode(e.target.value)}>
            <option value="sighted">Sighted</option>
            <option value="blind">Blind (expected quantities hidden)</option>
          </select>
          <button onClick={open}>Open session</button>
          {note && <span>{note}</span>}
        </div>
      </section>

      <section className="panel">
        <h3>Record a receipt</h3>
        {cs.requisitions.length ? (
          <div className="row">
            <select value={receiptReq} onChange={(e) => setReceiptReq(e.target.value)}>
              <option value="">Choose requisition</option>
              {cs.requisitions.map((r) => (
                <option key={String(r.id)} value={String(r.id)}>{String(r.id)}</option>
              ))}
            </select>
            <input placeholder="quantity received" value={receiptQty}
              onChange={(e) => setReceiptQty(e.target.value)} />
            <button
              onClick={() => {
                if (!receiptReq || !(Number(receiptQty) > 0)) {
                  setNote("a receipt names its requisition and a quantity");
                  return;
                }
                const id = cs.recordReceipt(receiptReq, Number(receiptQty), operator || "operator", null);
                setNote(`receipt ${id} recorded`);
              }}
            >
              Record receipt
            </button>
          </div>
        ) : (
          <p>No requisitions stand in this population; there is nothing to receive against.</p>
        )}
      </section>

      <section className="panel">
        <h3>Sessions on record: {cs.sessions.length}</h3>
        <ul className="compact">
          {cs.sessions.map((s) => (
            <li key={String(s.id)}>
              <button className="linklike" onClick={() => { onSelectSession(String(s.id)); setSummary(null); }}>
                {String(s.id)}
              </button>{" "}
              {String(s.state)}, scope {String(s.scope_ref ?? "")}, opened{" "}
              {String(s.opened_on ?? "")}
              {s.closed_on ? `, closed ${String(s.closed_on)}` : ""}
            </li>
          ))}
          {!cs.sessions.length && <li>No sessions stand on record.</li>}
        </ul>
      </section>

      {cs.session && (
        <section className="panel">
          <h3>
            Session {String(cs.session.id)}: {String(cs.session.state)}
          </h3>
          <table>
            <thead>
              <tr>
                <th>Position</th><th>Item</th>
                {cs.session.mode !== "blind" && <th>Expected</th>}
                <th>Counted</th><th>Scan state</th>
              </tr>
            </thead>
            <tbody>
              {cs.lines.map((line) => (
                <tr key={String(line.item_id)}>
                  <td>{String(line.position)}</td>
                  <td>{String(line.canonical_name || line.name_as_written)}</td>
                  {cs.session?.mode !== "blind" && (
                    <td>{line.expected_qty === null ? "not stated" : String(line.expected_qty)}</td>
                  )}
                  <td>
                    {cs.sessionOpen ? (
                      <input
                        defaultValue={line.counted_qty === null ? "" : String(line.counted_qty)}
                        size={6}
                        onBlur={(e) => {
                          const v = e.target.value.trim();
                          cs.setLine(
                            String(cs.session!.id),
                            String(line.item_id),
                            v === "" ? null : Number(v),
                            v === "" ? "not_scanned" : "found"
                          );
                        }}
                      />
                    ) : (
                      String(line.counted_qty ?? "")
                    )}
                  </td>
                  <td>{String(line.scan_state)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {cs.sessionOpen && (
            <div className="row">
              <input
                placeholder="item ID found but not listed"
                value={unexpectedItem}
                onChange={(e) => setUnexpectedItem(e.target.value)}
              />
              <input placeholder="quantity" size={6}
                value={unexpectedQty}
                onChange={(e) => setUnexpectedQty(e.target.value)} />
              <button
                onClick={() => {
                  if (!unexpectedItem.trim() || !(Number(unexpectedQty) > 0)) {
                    setNote("an unexpected line names the item and its quantity");
                    return;
                  }
                  try {
                    cs.addUnexpected(
                      String(cs.session!.id),
                      unexpectedItem.trim(),
                      Number(unexpectedQty)
                    );
                    setUnexpectedItem("");
                    setUnexpectedQty("");
                    setNote("unexpected line added");
                  } catch {
                    setNote("that item is already a line of this session, or is not in the register");
                  }
                }}
              >
                Add unexpected line
              </button>
            </div>
          )}
          {cs.sessionOpen && (
            <div className="row">
              <input
                placeholder="reason recorded for every variance"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
              <button
                onClick={() => {
                  const result = cs.closeSession(
                    String(cs.session!.id),
                    operator || "operator",
                    reason
                  );
                  setSummary(result);
                  setNote("");
                }}
              >
                Close session
              </button>
            </div>
          )}
          {summary && (
            <p>
              Close posted: {summary.lines} lines, {summary.found} found,{" "}
              {summary.notScanned} not scanned (read as missing at close),{" "}
              {summary.unexpected} unexpected, {summary.variances} variance
              adjustment(s) recorded. Export the records pack to move this
              session out.
            </p>
          )}
          {!cs.sessionOpen && (
            <p>Adjustments on record: {cs.adjustmentsCount}</p>
          )}
        </section>
      )}
    </div>
  );
}
