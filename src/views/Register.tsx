import { useEffect, useRef, useState } from "react";
import { useRegister, type RegisterOptions, type Row } from "../core/ports";
import { PackGateNotice } from "../themes/g-c4-unified/PackGateNotice";

function label(item: Row): string {
  return String(item.canonical_name || item.name_as_written || item.id);
}

function fscOf(nsn: unknown): string {
  const digits = String(nsn ?? "").replace(/[^0-9]/g, "");
  return digits.length >= 4 ? digits.slice(0, 4) : "Unassigned";
}

const CONDITION_CODES = [
  { value: "", label: "Not set" },
  { value: "A", label: "A — Serviceable (New/Ready)" },
  { value: "B", label: "B — Serviceable (Used)" },
  { value: "C", label: "C — Priority Issue" },
  { value: "D", label: "D — Damaged / Test Required" },
  { value: "F", label: "F — Unserviceable (Repairable)" },
  { value: "H", label: "H — Unserviceable (Condemned)" },
];

interface Props {
  initialOptions?: RegisterOptions | null;
  initialItemId?: string | null;
  onClearExternalFilter?: () => void;
  autoSelectFirst?: boolean;
}

/** Register by system (aggregate) and item record (singular).
 * Supports typed RegisterOptions drill-through filtering (hiding
 * all-blank PN/REQ/OH columns cleanly), photo attach, and persistent
 * SQLite condition_code + condition_note updates. */
export function Register({ initialOptions, initialItemId, onClearExternalFilter, autoSelectFirst = false }: Props) {
  const [system, setSystem] = useState<{ v: string | null } | null>(null);
  const [itemId, setItemId] = useState<string | null>(initialItemId ?? null);
  const [note, setNote] = useState("");
  const [condCode, setCondCode] = useState("");
  const [condNote, setCondNote] = useState("");
  const [condMsg, setCondMsg] = useState("");
  const [inspectedId, setInspectedId] = useState<string | null>(null);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 1024 : true
  );
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (initialItemId) setItemId(initialItemId);
  }, [initialItemId]);

  const activeOptions = initialOptions ?? undefined;
  const reg = useRegister(system, itemId, activeOptions);

  useEffect(() => {
    if (!autoSelectFirst || !isDesktop) return;
    if (itemId) return;
    const rowsVisible = Boolean(system) || Boolean(
      activeOptions && (
        activeOptions.shortfallClass ||
        activeOptions.fscGroup ||
        activeOptions.locationId ||
        activeOptions.conditionStatus ||
        activeOptions.unlocatedOnly ||
        activeOptions.search
      )
    );
    if (rowsVisible && reg.items.length > 0) {
      const stillPresent = inspectedId && reg.items.some((r) => String(r.id) === inspectedId);
      if (!stillPresent) {
        setInspectedId(String(reg.items[0].id));
      }
    } else {
      setInspectedId(null);
    }
  }, [autoSelectFirst, isDesktop, itemId, system, activeOptions, reg.items, inspectedId]);

  useEffect(() => {
    setCondMsg("");
  }, [itemId]);

  useEffect(() => {
    setCondCode(reg.itemCondition.conditionCode);
    setCondNote(reg.itemCondition.conditionNote);
  }, [itemId, reg.itemCondition.conditionCode, reg.itemCondition.conditionNote]);

  if (!reg.ready) return <PackGateNotice surface="the register" />;

  const hasExtFilter = Boolean(
    activeOptions && (
      activeOptions.shortfallClass ||
      activeOptions.fscGroup ||
      activeOptions.locationId ||
      activeOptions.conditionStatus ||
      activeOptions.unlocatedOnly ||
      activeOptions.search
    )
  );

  if (itemId) {
    const item = reg.item;
    if (!item) return <p>Item not held.</p>;
    return (
      <div>
        <button className="linklike" onClick={() => setItemId(null)}>
          Back to register by system
        </button>
        <h2>{label(item)}</h2>
        <table className="kv">
          <tbody>
            <tr><th>Register ID</th><td>{String(item.id)}</td></tr>
            <tr><th>Identity</th><td>
              {item.part_number ? `part number ${String(item.part_number)}` : ""}
              {item.nsn ? `, NSN ${String(item.nsn)}` : ""}
              {item.commercial_equivalent
                ? `, commercial equivalent ${String(item.commercial_equivalent)} standing in for ${String(item.commercial_equivalent_for ?? "")}`
                : ""}
              {item.local_control_number ? `, local control ${String(item.local_control_number)}` : ""}
            </td></tr>
            <tr><th>System or kit</th><td>{String(item.system_or_kit ?? "")}</td></tr>
            <tr><th>Quantity required</th><td>{String(item.qty_required_raw ?? "not stated")}</td></tr>
            <tr><th>Quantity on hand</th><td>{String(item.qty_on_hand_raw ?? "not stated")}</td></tr>
            <tr><th>Condition code</th><td>{reg.itemCondition.conditionCode || "Not set"}</td></tr>
            <tr><th>Provenance</th><td>
              basis {String(item.basis_class ?? "")}, {String(item.verification_status ?? "")},
              settled by {String(item.settled_by ?? "")}
            </td></tr>
            <tr><th>Source</th><td>{String(item.source_ref ?? "")}</td></tr>
          </tbody>
        </table>
        <section className="panel">
          <h3>Condition record (persists in SQLite pack)</h3>
          <div className="row">
            <label>
              Code{" "}
              <select value={condCode} onChange={(e) => setCondCode(e.target.value)}>
                {CONDITION_CODES.map((c) => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
            </label>
            <label style={{ flex: 1 }}>
              Note{" "}
              <input
                value={condNote}
                onChange={(e) => setCondNote(e.target.value)}
                placeholder="inspection observation or deficiency note"
                style={{ width: "100%", maxWidth: 360 }}
              />
            </label>
            <button
              onClick={() => {
                try {
                  reg.updateCondition(itemId, condCode, condNote);
                  setCondMsg("Condition saved to working SQLite database.");
                } catch (err) {
                  setCondMsg(`Save failed: ${err instanceof Error ? err.message : String(err)}`);
                }
              }}
            >
              Save condition
            </button>
          </div>
          {condMsg && <p className="bi-meta">{condMsg}</p>}
        </section>
        <h3>Photographs held against this item: {reg.photos.length}</h3>
        <ul className="compact">
          {reg.photos.map((p) => (
            <li key={String(p.id)}>{String(p.id)} {String(p.caption ?? "")}</li>
          ))}
        </ul>
        <div className="row">
          <button onClick={() => fileRef.current?.click()}>Attach a photograph</button>
          <input
            ref={fileRef} type="file" accept="image/*" hidden
            onChange={async (e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (!file) return;
              try {
                const id = await reg.attachPhoto(itemId, file, "");
                setNote(`photograph attached as ${id}; export the asset-delta pack to move it`);
              } catch (err) {
                setNote(`attach refused: ${err instanceof Error ? err.message : String(err)}`);
              }
            }}
          />
          {note && <span>{note}</span>}
        </div>
      </div>
    );
  }

  const showRows = Boolean(system) || hasExtFilter;
  const visible = reg.items.slice(0, 300);
  const showPartNumber = visible.some((r) => Boolean(r.part_number));
  const showRequired = visible.some((r) => r.qty_required_raw !== null && r.qty_required_raw !== undefined && r.qty_required_raw !== "");
  const showOnHand = visible.some((r) => r.qty_on_hand_raw !== null && r.qty_on_hand_raw !== undefined && r.qty_on_hand_raw !== "");

  return (
    <div>
      <h2>Register by system</h2>
      {hasExtFilter && (
        <div className="panel bi-drill-banner">
          <span>
            Drill-through filter active:{" "}
            {[
              activeOptions?.shortfallClass && `class=${activeOptions.shortfallClass}`,
              activeOptions?.fscGroup && `FSC=${activeOptions.fscGroup}`,
              activeOptions?.locationId && `loc=${activeOptions.locationId}`,
              activeOptions?.conditionStatus && `cond=${activeOptions.conditionStatus}`,
              activeOptions?.unlocatedOnly && "unlocated only",
              activeOptions?.search && `query="${activeOptions.search}"`,
            ].filter(Boolean).join(" · ")}{" "}
            ({reg.items.length} matching rows)
          </span>
          {onClearExternalFilter && (
            <button onClick={onClearExternalFilter}>Clear drill-through filter</button>
          )}
        </div>
      )}
      {!showRows && (
        <ul className="compact">
          {reg.systems.map((s, i) => (
            <li key={i}>
              <button className="linklike" onClick={() => setSystem({ v: (s.system as string | null) ?? null })}>
                {String(s.system || "(no system stated)")}
              </button>{" "}
              {String(s.n)} items
            </li>
          ))}
        </ul>
      )}
      {showRows && (
        <div>
          {system && (
            <button className="linklike" onClick={() => setSystem(null)}>
              Back to systems
            </button>
          )}
          <div className={autoSelectFirst && isDesktop && inspectedId ? "gc4-desk-split" : undefined}>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Item</th>
                    <th>FSC</th>
                    {showPartNumber && <th>Part number</th>}
                    {showRequired && <th>Required</th>}
                    {showOnHand && <th>On hand</th>}
                    <th>System / Kit</th>
                    <th>State</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((item) => {
                    const rowId = String(item.id);
                    const isSelected = autoSelectFirst && isDesktop && inspectedId === rowId;
                    return (
                      <tr key={rowId} className={isSelected ? "gc4-row-selected" : undefined}>
                        <td><code>{rowId}</code></td>
                        <td>
                          <button
                            className="linklike"
                            onClick={() => {
                              if (autoSelectFirst && isDesktop) {
                                setInspectedId(rowId);
                              } else {
                                setItemId(rowId);
                              }
                            }}
                          >
                            {label(item)}
                          </button>
                        </td>
                        <td>{fscOf(item.nsn)}</td>
                        {showPartNumber && <td>{String(item.part_number ?? "")}</td>}
                        {showRequired && <td>{String(item.qty_required_raw ?? "")}</td>}
                        {showOnHand && <td>{String(item.qty_on_hand_raw ?? "")}</td>}
                        <td>{String(item.system_or_kit ?? "")}</td>
                        <td>{String(item.verification_status ?? "")}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {autoSelectFirst && isDesktop && inspectedId && (() => {
              const sel = visible.find((r) => String(r.id) === inspectedId) ?? null;
              if (!sel) return null;
              return (
                <aside className="gc4-inspector panel" aria-label="Item Detail inspector">
                  <div className="gc4-inspector-head">
                    <h3>Item Detail</h3>
                    <code>{String(sel.id)}</code>
                  </div>
                  <p className="gc4-inspector-title">{label(sel)}</p>
                  <table className="kv">
                    <tbody>
                      <tr><th>FSC</th><td>{fscOf(sel.nsn)}</td></tr>
                      <tr><th>System</th><td>{String(sel.system_or_kit ?? "—")}</td></tr>
                      <tr><th>Part No.</th><td>{String(sel.part_number ?? "—")}</td></tr>
                      <tr><th>Required</th><td>{String(sel.qty_required_raw ?? "not stated")}</td></tr>
                      <tr><th>On hand</th><td>{String(sel.qty_on_hand_raw ?? "not stated")}</td></tr>
                      <tr><th>State</th><td>{String(sel.verification_status ?? "—")}</td></tr>
                    </tbody>
                  </table>
                  <button
                    type="button"
                    className="bi-nav-btn active"
                    onClick={() => setItemId(String(sel.id))}
                  >
                    Open full record
                  </button>
                </aside>
              );
            })()}
          </div>
          {reg.items.length > 300 && <p>First 300 of {reg.items.length} rows.</p>}
        </div>
      )}
    </div>
  );
}
