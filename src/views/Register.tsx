import { EmptyStrip } from "../ui";
import { useEffect, useRef, useState } from "react";
import { useRegister, type RegisterOptions, type Row } from "../core/ports";
import {
  CONDITION_CODE_OPTIONS,
  cleanText,
  formatConditionCode,
  formatProvenance,
  hasDisplayValue,
  humanLabel,
} from "../core/domain/humanLabels";

function label(item: Row): string {
  return String(item.canonical_name || item.name_as_written || item.id);
}

function fscOf(nsn: unknown): string {
  const digits = String(nsn ?? "").replace(/[^0-9]/g, "");
  return digits.length >= 4 ? digits.slice(0, 4) : "—";
}

function buildIdentityLine(item: Row): string {
  const parts: string[] = [];
  if (hasDisplayValue(item.part_number)) parts.push(`Part ${cleanText(item.part_number)}`);
  if (hasDisplayValue(item.nsn)) parts.push(`NSN ${cleanText(item.nsn)}`);
  if (hasDisplayValue(item.commercial_equivalent)) {
    const equivFor = cleanText(item.commercial_equivalent_for);
    parts.push(
      equivFor
        ? `Equivalent ${cleanText(item.commercial_equivalent)} (for ${equivFor})`
        : `Equivalent ${cleanText(item.commercial_equivalent)}`
    );
  }
  if (hasDisplayValue(item.local_control_number)) {
    parts.push(`Local control ${cleanText(item.local_control_number)}`);
  }
  return parts.join(" · ");
}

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

  if (!reg.ready) return <p>Import a records pack to open the register.</p>;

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
    if (!item) return (
      <EmptyStrip
        message="Item not held in active register."
        action={<button type="button" className="linklike" onClick={() => setItemId(null)}>Back to register</button>}
      />
    );
    const identityLine = buildIdentityLine(item);
    const systemKit = cleanText(item.system_or_kit);
    const qtyRequired = cleanText(item.qty_required_raw);
    const qtyOnHand = cleanText(item.qty_on_hand_raw);
    const conditionText = formatConditionCode(reg.itemCondition.conditionCode);
    const provenanceText = formatProvenance(item.basis_class, item.verification_status, item.settled_by);
    const sourceText = cleanText(item.source_ref);

    return (
      <div>
        <button className="linklike" onClick={() => setItemId(null)}>
          Back to register by system
        </button>
        <h2>{label(item)}</h2>
        <table className="kv">
          <tbody>
            <tr><th>Register ID</th><td>{String(item.id)}</td></tr>
            {identityLine && <tr><th>Identity</th><td>{identityLine}</td></tr>}
            {systemKit && <tr><th>System or kit</th><td>{systemKit}</td></tr>}
            {qtyRequired && <tr><th>Quantity required</th><td>{qtyRequired}</td></tr>}
            {qtyOnHand && <tr><th>Quantity on hand</th><td>{qtyOnHand}</td></tr>}
            {conditionText && <tr><th>Condition code</th><td>{conditionText}</td></tr>}
            {provenanceText && <tr><th>Provenance</th><td>{provenanceText}</td></tr>}
            {sourceText && <tr><th>Source</th><td>{sourceText}</td></tr>}
          </tbody>
        </table>
        <section className="panel">
          <h3>Condition record (persists in SQLite pack)</h3>
          <div className="row">
            <label>
              Code{" "}
              <select value={condCode} onChange={(e) => setCondCode(e.target.value)}>
                {CONDITION_CODE_OPTIONS.map((c) => (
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
  const showPartNumber = visible.some((r) => hasDisplayValue(r.part_number));
  const showRequired = visible.some((r) => hasDisplayValue(r.qty_required_raw));
  const showOnHand = visible.some((r) => hasDisplayValue(r.qty_on_hand_raw));

  return (
    <div>
      <h2>Register by system</h2>
      {hasExtFilter && (
        <div className="panel bi-drill-banner">
          <span>
            Filter active:{" "}
            {[
              activeOptions?.shortfallClass && humanLabel(activeOptions.shortfallClass),
              activeOptions?.fscGroup && `FSC ${activeOptions.fscGroup}`,
              activeOptions?.locationId && `Location ${activeOptions.locationId}`,
              activeOptions?.conditionStatus && humanLabel(activeOptions.conditionStatus),
              activeOptions?.unlocatedOnly && "Unlocated only",
              activeOptions?.search && `"${activeOptions.search}"`,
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
                {String(s.system || "Unassigned system")}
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
                    const stateText = humanLabel(item.verification_status) || "—";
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
                        {showPartNumber && <td>{cleanText(item.part_number) || "—"}</td>}
                        {showRequired && <td>{cleanText(item.qty_required_raw) || "—"}</td>}
                        {showOnHand && <td>{cleanText(item.qty_on_hand_raw) || "—"}</td>}
                        <td>{cleanText(item.system_or_kit) || "—"}</td>
                        <td>{stateText}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {autoSelectFirst && isDesktop && inspectedId && (() => {
              const sel = visible.find((r) => String(r.id) === inspectedId) ?? null;
              if (!sel) return null;
              const selSystem = cleanText(sel.system_or_kit);
              const selPart = cleanText(sel.part_number);
              const selReq = cleanText(sel.qty_required_raw);
              const selOh = cleanText(sel.qty_on_hand_raw);
              const selState = humanLabel(sel.verification_status);
              const selFsc = fscOf(sel.nsn);
              return (
                <aside className="gc4-inspector panel" aria-label="Item Detail inspector">
                  <div className="gc4-inspector-head">
                    <h3>Item Detail</h3>
                    <code>{String(sel.id)}</code>
                  </div>
                  <p className="gc4-inspector-title">{label(sel)}</p>
                  <table className="kv">
                    <tbody>
                      {selFsc !== "—" && <tr><th>FSC</th><td>{selFsc}</td></tr>}
                      {selSystem && <tr><th>System</th><td>{selSystem}</td></tr>}
                      {selPart && <tr><th>Part No.</th><td>{selPart}</td></tr>}
                      {selReq && <tr><th>Required</th><td>{selReq}</td></tr>}
                      {selOh && <tr><th>On hand</th><td>{selOh}</td></tr>}
                      {selState && <tr><th>State</th><td>{selState}</td></tr>}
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
