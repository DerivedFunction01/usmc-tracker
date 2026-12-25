/** IO-S03 - Count Grid (Excel-grid keyboard entry & paste column).
 * The count grid as the DataTable's session-grid rendering inside I/O
 * (RD §4 I/O; the one count form Sessions' advance form shares, RD §2.2).
 * Rapid Tab/Enter/Up/Down navigation, Ctrl/Cmd+V vertical column paste with
 * row-count validation, +1 tally shortcut, and explicit SKIP vs 0 MISSING state. */
import { useMemo, useRef, useState } from "react";
import { Check, Grid3x3, Plus } from "lucide-react";
import {
  Button,
  DataTableSessionGrid,
  HelpPopover,
  Input,
  Kbd,
  StatusBanner,
  type DataTableColumn,
} from "../../../ui";
import type { IoCatalogItem, IoCommitSource, IoCountEntry } from "../../../core/ports/facades/io";

export interface CountGridProps {
  catalog: IoCatalogItem[];
  counts: Record<string, IoCountEntry>;
  blindMode: boolean;
  onUpdateDraftCount: (itemId: string, entry: IoCountEntry) => void;
  onCommitAllDrafts: (sourceMode: IoCommitSource, note: string) => void;
}

const SKIP_ENTRY: IoCountEntry = { state: "skip", qty: null, note: "" };

const STATE_INPUT_CLASS: Record<IoCountEntry["state"], string> = {
  skip: "",
  zero: " is-zero",
  qty: " is-qty",
};

export function CountGrid({
  catalog,
  counts,
  blindMode,
  onUpdateDraftCount,
  onCommitAllDrafts,
}: CountGridProps) {
  const [pasteNotice, setPasteNotice] = useState<string>("");
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const noteRefs = useRef<Array<HTMLInputElement | null>>([]);
  const indexById = useMemo(() => new Map(catalog.map((it, i) => [it.id, i])), [catalog]);

  const focusRow = (idx: number) => {
    const clamped = Math.max(0, Math.min(catalog.length - 1, idx));
    inputRefs.current[clamped]?.focus();
    inputRefs.current[clamped]?.select();
  };

  const entryFor = (item: IoCatalogItem): IoCountEntry => counts[item.id] || SKIP_ENTRY;

  const tally = (item: IoCatalogItem) => {
    const entry = entryFor(item);
    const nextQty = (entry.state === "qty" ? entry.qty ?? 0 : 0) + 1;
    onUpdateDraftCount(item.id, { ...entry, state: "qty", qty: nextQty });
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
        onUpdateDraftCount(item.id, { ...entryFor(item), state: "skip", qty: null });
      } else if (tok === "0") {
        onUpdateDraftCount(item.id, { ...entryFor(item), state: "zero", qty: 0 });
      } else if (/^\d+$/.test(tok)) {
        onUpdateDraftCount(item.id, { ...entryFor(item), state: "qty", qty: parseInt(tok, 10) });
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

  const columns: Array<DataTableColumn<IoCatalogItem>> = [
    { key: "anchor", header: "Anchor", cell: (item) => <code>{item.anchorId}</code> },
    { key: "itemId", header: "Item ID", cell: (item) => <code>{item.id}</code> },
    { key: "item", header: "Item", priority: true, cellClassName: "io-name-cell", cell: (item) => item.name },
    { key: "room", header: "Room", cell: (item) => item.room },
    {
      key: "book",
      header: "Book",
      cell: (item) => <span className="io-mono">{blindMode ? "MASK" : item.bookQty}</span>,
    },
    {
      key: "count",
      header: "Count Cell",
      priority: true,
      cell: (item) => {
        const idx = indexById.get(item.id) ?? 0;
        const entry = entryFor(item);
        const displayVal = entry.state === "skip" ? "" : entry.state === "zero" ? "0" : String(entry.qty ?? "");
        return (
          <div className="io-cell-ctrl">
            <Input
              compact
              ref={(el) => { inputRefs.current[idx] = el; }}
              type="text"
              inputMode="numeric"
              className={`io-grid-input${STATE_INPUT_CLASS[entry.state]}`}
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
                  tally(item);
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
              onClick={() => tally(item)}
            >
              <Plus size={10} aria-hidden="true" />1
            </Button>
          </div>
        );
      },
    },
    {
      key: "state",
      header: "State",
      priority: true,
      cell: (item) => {
        const entry = entryFor(item);
        return (
          <span className={`io-state-tag state-${entry.state}`} data-testid={`io-grid-state-${item.id}`}>
            {entry.state === "skip" ? "SKIP" : entry.state === "zero" ? "0 MISSING" : "COUNTED"}
          </span>
        );
      },
    },
    {
      key: "var",
      header: "Var",
      numeric: true,
      cell: (item) => {
        const entry = entryFor(item);
        const varVal = entry.state === "skip" ? null : (entry.state === "zero" ? 0 : entry.qty ?? 0) - item.bookQty;
        return <span className="io-mono">{blindMode || varVal === null ? "-" : varVal > 0 ? `+${varVal}` : varVal}</span>;
      },
    },
    {
      key: "note",
      header: "Note",
      priority: true,
      cell: (item) => {
        const idx = indexById.get(item.id) ?? 0;
        const entry = entryFor(item);
        return (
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
        );
      },
    },
  ];

  return (
    <div className="io-card" data-testid="io-count-grid-panel">
      <div className="io-head">
        <div>
          <h3>
            <Grid3x3 size={15} aria-hidden="true" /> Count Grid{" "}
            <HelpPopover label="Count Grid keyboard help" testId="help-count-grid">
              <Kbd>Tab</Kbd> <Kbd>Enter</Kbd> <Kbd>↑↓</Kbd> move, <Kbd>+</Kbd> tally +1, <Kbd>Space</Kbd>{" "}
              toggles SKIP vs 0 MISSING, paste column with <Kbd>Ctrl/Cmd+V</Kbd>.
            </HelpPopover>
          </h3>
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
            data-testid="io-grid-commit-btn"
            disabled={countedTotal === 0}
            onClick={() => onCommitAllDrafts("grid", `Grid batch commit (${countedTotal} rows)`)}
          >
            <Check size={12} aria-hidden="true" /> Commit Batch ({countedTotal})
          </Button>
        </div>
      </div>

      {pasteNotice && (
        <StatusBanner tone="warn" compact className="io-status-bar warn" testId="io-grid-paste-notice">
          {pasteNotice}
        </StatusBanner>
      )}

      <div className="io-table-wrap">
        <DataTableSessionGrid
          columns={columns}
          rows={catalog}
          rowKey={(item) => item.id}
          ariaLabel="Excel-style rapid count grid"
          emptyMessage="No catalog items."
        />
      </div>
    </div>
  );
}
