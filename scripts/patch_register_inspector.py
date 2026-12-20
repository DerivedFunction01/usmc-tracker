"""Patch Register.tsx, UnifiedApp.tsx, and gc4.css for Round 15 Fix #8:
Desktop Keyboard Desk auto-selects row 1 into an inline Item Detail inspector.
"""
from pathlib import Path

ROOT = Path("/working_dir/c_4154a1393e036242/work_gc4_v1_1")

reg_path = ROOT / "src" / "views" / "Register.tsx"
reg_text = reg_path.read_text(encoding="utf-8")

old_props = """interface Props {
  initialOptions?: RegisterOptions | null;
  initialItemId?: string | null;
  onClearExternalFilter?: () => void;
}"""
new_props = """interface Props {
  initialOptions?: RegisterOptions | null;
  initialItemId?: string | null;
  onClearExternalFilter?: () => void;
  autoSelectFirst?: boolean;
}"""
assert old_props in reg_text, "old_props not found"
reg_text = reg_text.replace(old_props, new_props, 1)

old_sig = "export function Register({ initialOptions, initialItemId, onClearExternalFilter }: Props) {"
new_sig = "export function Register({ initialOptions, initialItemId, onClearExternalFilter, autoSelectFirst = false }: Props) {"
assert old_sig in reg_text, "old_sig not found"
reg_text = reg_text.replace(old_sig, new_sig, 1)

old_state = """  const [condNote, setCondNote] = useState("");
  const [condMsg, setCondMsg] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);"""
new_state = """  const [condNote, setCondNote] = useState("");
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
  }, []);"""
assert old_state in reg_text, "old_state not found"
reg_text = reg_text.replace(old_state, new_state, 1)

old_reg_hook = """  const activeOptions = initialOptions ?? undefined;
  const reg = useRegister(system, itemId, activeOptions);"""
new_reg_hook = """  const activeOptions = initialOptions ?? undefined;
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
  }, [autoSelectFirst, isDesktop, itemId, system, activeOptions, reg.items, inspectedId]);"""
assert old_reg_hook in reg_text, "old_reg_hook not found"
reg_text = reg_text.replace(old_reg_hook, new_reg_hook, 1)

old_show_rows_block = """          <div className="table-scroll">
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
                {visible.map((item) => (
                  <tr key={String(item.id)}>
                    <td><code>{String(item.id)}</code></td>
                    <td>
                      <button className="linklike" onClick={() => setItemId(String(item.id))}>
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
                ))}
              </tbody>
            </table>
          </div>
          {reg.items.length > 300 && <p>First 300 of {reg.items.length} rows.</p>}"""

new_show_rows_block = """          <div className={autoSelectFirst && isDesktop && inspectedId ? "gc4-desk-split" : undefined}>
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
          {reg.items.length > 300 && <p>First 300 of {reg.items.length} rows.</p>}"""

assert old_show_rows_block in reg_text, "old_show_rows_block not found"
reg_text = reg_text.replace(old_show_rows_block, new_show_rows_block, 1)
reg_path.write_text(reg_text, encoding="utf-8")
print("Patched Register.tsx")

# Wire autoSelectFirst={mode === "desk"} in UnifiedApp.tsx
app_path = ROOT / "src" / "themes" / "g-c4-unified" / "UnifiedApp.tsx"
app_text = app_path.read_text(encoding="utf-8")
old_reg_usage = """          <Register
            initialOptions={drillOptions}
            initialItemId={drillItemId}
            onClearExternalFilter={() => {
              setDrillOptions(null);
              setDrillItemId(null);
            }}
          />"""
new_reg_usage = """          <Register
            initialOptions={drillOptions}
            initialItemId={drillItemId}
            autoSelectFirst={mode === "desk"}
            onClearExternalFilter={() => {
              setDrillOptions(null);
              setDrillItemId(null);
            }}
          />"""
assert old_reg_usage in app_text, "old_reg_usage not found"
app_text = app_text.replace(old_reg_usage, new_reg_usage, 1)
app_path.write_text(app_text, encoding="utf-8")
print("Patched UnifiedApp.tsx")

# Append minimal split-inspector styles to gc4.css
css_path = ROOT / "src" / "themes" / "g-c4-unified" / "gc4.css"
css_text = css_path.read_text(encoding="utf-8")
if ".gc4-desk-split" not in css_text:
    css_addition = """
/* Desktop Keyboard Desk inline Item Detail inspector */
.gc4-desk-split {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 310px;
  gap: 14px;
  align-items: start;
}
.gc4-inspector {
  position: sticky;
  top: 12px;
  border: 1px solid var(--bi-border);
  border-radius: 10px;
  padding: 12px;
  background: var(--bi-surface);
}
.gc4-inspector-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
}
.gc4-inspector-head h3 {
  margin: 0;
  font-size: 14px;
}
.gc4-inspector-title {
  margin: 0 0 10px 0;
  font-weight: 600;
  font-size: 13px;
}
.gc4-row-selected {
  background: var(--bi-surface-2);
}
"""
    css_path.write_text(css_text + css_addition, encoding="utf-8")
    print("Appended inspector styles to gc4.css")
else:
    print("gc4.css already has .gc4-desk-split")
