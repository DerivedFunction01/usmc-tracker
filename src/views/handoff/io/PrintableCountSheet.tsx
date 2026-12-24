/** IO-S02 - AI-Friendly Printable Count Sheet (@media print) (G-C4 v2.1).
 * Grouped by pick-path/room/Q5-FAM-*, short anchor IDs (A01...), blind vs book toggle,
 * separate [ ] 0 box vs blank write-in line, and 1-line AI-read header. */
import { useMemo, useState } from "react";
import { Eye, EyeOff, Printer } from "lucide-react";
import { CANONICAL_TSV_COLUMNS, type IoCatalogItem } from "../../../core/ports/facades/io";
import { HelpPopover } from "../../../ui";
import { Button } from "../../../ui";

export interface PrintableCountSheetProps {
  catalog: IoCatalogItem[];
  blindMode: boolean;
  onToggleBlindMode: () => void;
  batchId: string;
  operatorLabel: string;
}

type GroupMode = "pick" | "room" | "family";

export function PrintableCountSheet({
  catalog,
  blindMode,
  onToggleBlindMode,
  batchId,
  operatorLabel,
}: PrintableCountSheetProps) {
  const [groupBy, setGroupBy] = useState<GroupMode>("pick");

  const groups = useMemo(() => {
    const map = new Map<string, IoCatalogItem[]>();
    for (const item of catalog) {
      const key =
        groupBy === "pick"
          ? `Pick-Path Stop ${item.pickOrder}: ${item.room}`
          : groupBy === "room"
            ? item.room
            : item.familyId;
      const list = map.get(key) || [];
      list.push(item);
      map.set(key, list);
    }
    return Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  }, [catalog, groupBy]);

  return (
    <div className="io-card io-print-sheet-wrap" data-testid="io-print-sheet-panel">
      <div className="io-head wa-no-print">
        <div>
          <h3><Printer size={15} aria-hidden="true" /> Count Sheet <HelpPopover label="Count Sheet help" testId="help-print-sheet">Crisp black-on-white @media print grid with short anchor IDs and separate [ ] 0 box vs blank skip line.</HelpPopover></h3>
          <div className="io-sub">
            Print-ready (blank = skip)
          </div>
        </div>
        <div className="io-actions">
          <div className="amv-seg" role="group" aria-label="Group count sheet by">
            {([
              ["pick", "Pick-Path 1→4"],
              ["room", "Room / Bay"],
              ["family", "Q5-FAM-*"],
            ] as const).map(([k, lbl]) => (
              <Button
                key={k}
                size="compact"
                variant={groupBy === k ? "primary" : "default"}
                className={`amv-mini-btn${groupBy === k ? " active" : ""}`}
                data-testid={`io-print-group-${k}`}
                onClick={() => setGroupBy(k)}
              >
                {lbl}
              </Button>
            ))}
          </div>
          <Button
            size="compact"
            variant={blindMode ? "primary" : "default"}
            className={`amv-mini-btn${blindMode ? " active" : ""}`}
            data-testid="io-print-blind-toggle"
            aria-pressed={blindMode}
            onClick={onToggleBlindMode}
          >
            {blindMode ? <EyeOff size={12} aria-hidden="true" /> : <Eye size={12} aria-hidden="true" />}
            {blindMode ? " Blind Mode" : " Book Mode"}
          </Button>
          <Button variant="primary" data-testid="io-print-now-btn" onClick={() => window.print()}>
            <Printer size={12} aria-hidden="true" /> Print Sheet
          </Button>
        </div>
      </div>

      <div className="io-print-surface" data-testid="io-print-surface" data-blind={blindMode ? "true" : "false"}>
        <div className="io-ai-header" data-testid="io-ai-read-header">
          AI-TSV: {CANONICAL_TSV_COLUMNS.join(", ")} (blank=skip, ?=unclear)
        </div>

        <div className="io-print-meta">
          <span><strong>BATCH:</strong> <code>{batchId}</code></span>
          <span><strong>MODE:</strong> {blindMode ? "BLIND" : "BOOK"}</span>
          <span><strong>GROUPING:</strong> {groupBy.toUpperCase()}</span>
          <span><strong>ROWS:</strong> {catalog.length}</span>
        </div>

        {groups.map(([title, rows]) => (
          <div key={title} className="io-print-group">
            <div className="io-print-group-title">{title}</div>
            <table className="io-print-table" aria-label={title}>
              <thead>
                <tr>
                  <th>ANCHOR</th>
                  <th>ITM_ID</th>
                  <th>ITEM / SPEC</th>
                  {!blindMode && <th>BOOK</th>}
                  <th>[ ] 0</th>
                  <th>COUNT QTY</th>
                  <th>NOTE</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((item) => (
                  <tr key={item.id}>
                    <td><code>{item.anchorId}</code></td>
                    <td><code>{item.id}</code></td>
                    <td>{item.name}</td>
                    {!blindMode && <td className="io-mono">{item.bookQty}</td>}
                    <td className="io-print-zero-cell">☐ 0</td>
                    <td className="io-print-blank-cell">_______</td>
                    <td className="io-print-note-cell">&nbsp;</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}

        <div className="io-print-footer">
          <span><strong>BATCH_ID:</strong> {batchId}</span>
          <span><strong>COUNTER:</strong> {operatorLabel || "______________"}</span>
          <span><strong>VERIFIER:</strong> ______________</span>
          <span><strong>DATE/TIME:</strong> ______________</span>
          <span><strong>PAGE:</strong> 1 OF 1</span>
        </div>
      </div>
    </div>
  );
}
