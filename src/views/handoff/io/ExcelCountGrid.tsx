/** IO-S03 - Excel-Grid Keyboard Entry & Paste Column (G-C4 v2.1).
 * Rapid Tab/Enter/Up/Down navigation, Ctrl/Cmd+V vertical column paste with row-count validation,
 * +1 tally shortcut, and explicit SKIP vs 0 MISSING state. */
import { useRef, useState } from "react";
import { Check, Grid3x3, Plus } from "lucide-react";
import type { IoCatalogItem, IoCommitSource, IoCountEntry } from "../../../core/ports/facades/io";
import { HelpPopover, Kbd } from "../../../ui";
import { Button, Input } from "../../../ui";

export interface ExcelCountGridProps {
  catalog: IoCatalogItem[];
  counts: Record<string, IoCountEntry>;
  blindMode: boolean;
  onUpdateDraftCount: (itemId: string, entry: IoCountEntry) => void;
  onCommitAllDrafts: (sourceMode: IoCommitSource, note: string) => void;
}

export function ExcelCountGrid({
  catalog,
  counts,
  blindMode,
  onUpdateDraftCount,
  onCommitAllDrafts,
}: ExcelCountGridProps) {
  const [pasteNotice, setPasteNotice] = useState<string>("");
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const noteRefs = useRef<Array<HTMLInputElement | null>>([]);

  const focusRow = (idx: number) => {
    const clamped = Math.max(0, Math.min(catalog.length - 1, idx));
    inputRefs.current[clamped]?.focus();
    inputRefs.current[clamped]?.select();
  };

  const handleVerticalPaste = (startIdx: number, raw: string) => {
    const lines = raw.replace(/\r/g, "").split("\n");
    // Drop trailing empty line copied from Excel
    while (lines.length > 0 && lines[lines.length - 1] === "") lines.pop();
    if (lines.length <= 1) return false;
    const remaining = catalog.length - startIdx;
    let applied = 0;
    for (let i = 0; i < lines.length && startIdx + i < catalog.length; i++) {
      const tok = lines[i].split("\t")[0].trim();
      const item = catalog[startIdx + i];
      if (!tok) {
        onUpdateDraftCount(item.id, { ...(counts[item.id] || { note: "" }), state: "skip", qty: null });
      } else if (tok === "0") {
        onUpdateDraftCount(item.id, { ...(counts[item.id] || { note: "" }), state: "zero", qty: 0 });
      } else if (/^\d+$/.test(tok)) {
        onUpdateDraftCount(item.id, { ...(counts[item.id] || { note: "" }), state: "qty", qty: parseInt(tok, 10) });
      }
      applied++;
    }
    if (lines.length !== remaining) {
      setPasteNotice(`${applied}/${lines.length} pasted (${lines.length - applied} trimmed)`);
    } else {
      setPasteNotice(`${applied} pasted at row ${startIdx + 1}`);
    }
    return true;
  };

  const countedTotal = catalog.filter((it) => {
    const c = counts[it.id];
    return c && c.state !== "skip";
  }).length;

  return (
    <div className="io-card" data-testid="io-excel-grid-panel">
      <div className="io-head">
        <div>
          <h3><Grid3x3 size={15} aria-hidden="true" /> Count Grid <HelpPopover label="Count Grid keyboard help" testId="help-count-grid"><Kbd>Tab</Kbd> <Kbd>Enter</Kbd> <Kbd>↑↓</Kbd> move, <Kbd>+</Kbd> tally +1, <Kbd>Space</Kbd> toggles SKIP vs 0 MISSING, paste column with <Kbd>Ctrl/Cmd+V</Kbd>.</HelpPopover></h3>
          <div className="io-sub">
            Keys: <Kbd>Tab</Kbd> <Kbd>↑↓</Kbd> <Kbd>+</Kbd> <Kbd>Space</Kbd>
          </div>
        </div>
        <div className="io-actions">
          <span className="cad-status-inline" data-testid="io-grid-counted-summary">
            <span className={`cad-dot${countedTotal > 0 ? " ok" : " warn"}`} aria-hidden="true" />
            {countedTotal}/{catalog.length} entered
          </span>
          <Button
            variant="primary"
            size="compact"
            className="bi-nav-btn active"
            data-testid="io-grid-commit-btn"
            disabled={countedTotal === 0}
            onClick={() => onCommitAllDrafts("grid", `Grid batch commit (${countedTotal} rows)`)}
          >
            <Check size={12} aria-hidden="true" /> Commit Batch ({countedTotal})
          </Button>
        </div>
      </div>

      {pasteNotice && (
        <div className="io-status-bar warn" role="status" data-testid="io-grid-paste-notice">
          {pasteNotice}
        </div>
      )}

      <div className="io-table-wrap">
        <table className="sm-q-table io-grid-table" aria-label="Excel-style rapid count grid">
          <thead>
            <tr>
              <th>Anchor</th>
              <th>Item ID</th>
              <th>Item</th>
              <th>Room</th>
              <th>Book</th>
              <th>Count Cell</th>
              <th>State</th>
              <th>Var</th>
              <th>Note</th>
            </tr>
          </thead>
          <tbody>
            {catalog.map((item, idx) => {
              const entry = counts[item.id] || { state: "skip", qty: null, note: "" };
              const displayVal = entry.state === "skip" ? "" : entry.state === "zero" ? "0" : String(entry.qty ?? "");
              const varVal = entry.state === "skip" ? null : (entry.state === "zero" ? 0 : entry.qty ?? 0) - item.bookQty;
              return (
                <tr key={item.id} data-testid={`io-grid-row-${item.id}`}>
                  <td><code>{item.anchorId}</code></td>
                  <td><code>{item.id}</code></td>
                  <td className="io-name-cell">{item.name}</td>
                  <td>{item.room}</td>
                  <td className="io-mono">{blindMode ? "MASK" : item.bookQty}</td>
                  <td>
                    <div className="io-cell-ctrl">
                      <Input
                        compact
                        ref={(el) => { inputRefs.current[idx] = el; }}
                        type="text"
                        inputMode="numeric"
                        className={`io-grid-input${entry.state === "zero" ? " is-zero" : entry.state === "qty" ? " is-qty" : ""}`}
                        data-testid={`io-grid-input-${item.id}`}
                        value={displayVal}
                        placeholder="SKIP"
                        aria-label={`Count for ${item.id}`}
                        onChange={(e) => {
                          const v = e.target.value.trim();
                          if (v === "") {
                            onUpdateDraftCount(item.id, { ...entry, state: "skip", qty: null });
                          } else if (v === "0") {
                            onUpdateDraftCount(item.id, { ...entry, state: "zero", qty: 0 });
                          } else if (/^\d+$/.test(v)) {
                            onUpdateDraftCount(item.id, { ...entry, state: "qty", qty: parseInt(v, 10) });
                          }
                        }}
                        onPaste={(e) => {
                          const txt = e.clipboardData.getData("text/plain");
                          if (txt && txt.includes("\n")) {
                            e.preventDefault();
                            handleVerticalPaste(idx, txt);
                          }
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === "ArrowDown") {
                            e.preventDefault();
                            focusRow(idx + 1);
                          } else if (e.key === "ArrowUp") {
                            e.preventDefault();
                            focusRow(idx - 1);
                          } else if (e.key === "+") {
                            e.preventDefault();
                            const nextQty = (entry.state === "qty" ? entry.qty ?? 0 : 0) + 1;
                            onUpdateDraftCount(item.id, { ...entry, state: "qty", qty: nextQty });
                          } else if (e.key === " ") {
                            e.preventDefault();
                            if (entry.state === "skip") {
                              onUpdateDraftCount(item.id, { ...entry, state: "zero", qty: 0 });
                            } else if (entry.state === "zero") {
                              onUpdateDraftCount(item.id, { ...entry, state: "skip", qty: null });
                            }
                          } else if (e.key === "Tab" && !e.shiftKey) {
                            e.preventDefault();
                            noteRefs.current[idx]?.focus();
                          }
                        }}
                      />
                      <Button
                        size="compact"
                        variant="ghost"
                        className="cad-eye-btn io-tally-btn"
                        title="Tally +1"
                        aria-label={`Increment ${item.id} by 1`}
                        onClick={() => {
                          const nextQty = (entry.state === "qty" ? entry.qty ?? 0 : 0) + 1;
                          onUpdateDraftCount(item.id, { ...entry, state: "qty", qty: nextQty });
                        }}
                      >
                        <Plus size={10} aria-hidden="true" />1
                      </Button>
                    </div>
                  </td>
                  <td>
                    <span className={`io-state-tag state-${entry.state}`} data-testid={`io-grid-state-${item.id}`}>
                      {entry.state === "skip" ? "SKIP" : entry.state === "zero" ? "0 MISSING" : "COUNTED"}
                    </span>
                  </td>
                  <td className="io-mono">{blindMode || varVal === null ? "-" : varVal > 0 ? `+${varVal}` : varVal}</td>
                  <td>
                    <Input
                      compact
                      ref={(el) => { noteRefs.current[idx] = el; }}
                      type="text"
                      className="io-note-input"
                      value={entry.note}
                      placeholder="Note..."
                      aria-label={`Note for ${item.id}`}
                      onChange={(e) => onUpdateDraftCount(item.id, { ...entry, note: e.target.value })}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
