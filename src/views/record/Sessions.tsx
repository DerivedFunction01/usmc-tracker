import { useState } from "react";
import { useCountSession, type CloseSummary } from "../core/ports";
import { Button, Input, Select } from "../ui";

interface Props {
  operator: string;
  selectedSessionId: string | null;
  onSelectSession: (id: string | null) => void;
}

/* The session layer: the session list (aggregate), the one */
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
          <Select
            label="Session scope kind"
            value={scopeKind}
            onChange={(val) => setScopeKind(val as "location" | "kit")}
            options={[
              { value: "location", label: "Location scope" },
              { value: "kit", label: "Kit scope" },
            ]}
          />
          <Select
            label="Session scope target"
            value={scopeId}
            onChange={(val) => setScopeId(val)}
            options={[
              { value: "", label: "Choose scope" },
              ...(scopeKind === "location" ? cs.locations : cs.kits).map((r) => ({
                value: String(r.id),
                label: scopeKind === "location" ? `${String(r.name)} (${String(r.id)})` : String(r.id),
              })),
            ]}
          />
          <Select
            label="Session count mode"
            value={mode}
            onChange={(val) => setMode(val)}
            options={[
              { value: "sighted", label: "Sighted" },
              { value: "blind", label: "Blind (expected quantities hidden)" },
            ]}
          />
          <Button onClick={open}>Open session</Button>
          {note && <span>{note}</span>}
        </div>
      </section>

      <section className="panel">
        <h3>Record a receipt</h3>
        {cs.requisitions.length ? (
          <div className="row">
            <Select
              label="Choose requisition"
              value={receiptReq}
              onChange={(val) => setReceiptReq(val)}
              options={[
                { value: "", label: "Choose requisition" },
                ...cs.requisitions.map((r) => ({ value: String(r.id), label: String(r.id) })),
              ]}
            />
            <Input placeholder="quantity received" value={receiptQty}
              onChange={(e) => setReceiptQty(e.target.value)} />
            <Button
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
            </Button>
          </div>
        ) : (
          <p>No requisitions stand in this population; there is nothing to receive against.</p>
        )}
      </section>

      <section className="panel">
        <h3>Sessions on record: {cs.sessions.length}</h3>
        <div role="list" className="compact">
          {cs.sessions.map((s) => (
            <div role="listitem" key={String(s.id)}>
              <Button variant="ghost" size="compact" className="linklike" onClick={() => { onSelectSession(String(s.id)); setSummary(null); }}>
                {String(s.id)}
              </Button>{" "}
              {String(s.state)}, scope {String(s.scope_ref ?? "")}, opened{" "}
              {String(s.opened_on ?? "")}
              {s.closed_on ? `, closed ${String(s.closed_on)}` : ""}
            </div>
          ))}
          {!cs.sessions.length && <div role="listitem">No sessions stand on record.</div>}
        </div>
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
                      <Input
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
              <Input
                placeholder="item ID found but not listed"
                value={unexpectedItem}
                onChange={(e) => setUnexpectedItem(e.target.value)}
              />
              <Input placeholder="quantity" size={6}
                value={unexpectedQty}
                onChange={(e) => setUnexpectedQty(e.target.value)} />
              <Button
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
              </Button>
            </div>
          )}
          {cs.sessionOpen && (
            <div className="row">
              <Input
                placeholder="reason recorded for every variance"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
              <Button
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
              </Button>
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
