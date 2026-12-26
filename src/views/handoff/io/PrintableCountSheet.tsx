/** IO-S02 - Printable Count Sheet (@media print) (G-C4 v2.1).
 * Grouped by pick path, room, or family, short anchor IDs (A01...), blind vs
 * book toggle, separate [ ] 0 box vs blank write-in line. The packet header
 * carries batch, mode, grouping, and row count only (RP-226). */
import { useMemo, useState } from "react";
import { Eye, EyeOff, Printer } from "lucide-react";
import { type IoCatalogItem } from "../../../core/ports/facades/io";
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
    const map = new Map<string, { stop: string | null; room: string; rows: IoCatalogItem[] }>();
    for (const item of catalog) {
      const key =
        groupBy === "pick" ? `${item.pickOrder}:${item.room}` : groupBy === "room" ? item.room : item.familyId;
      const entry =
        map.get(key) ??
        (groupBy === "pick"
          ? { stop: `Stop ${item.pickOrder}`, room: item.room, rows: [] }
          : groupBy === "room"
            ? { stop: null, room: item.room, rows: [] }
            : { stop: null, room: item.familyId, rows: [] });
      entry.rows.push(item);
      map.set(key, entry);
    }
    return Array.from(map.values()).sort((a, b) => (a.stop ?? "").localeCompare(b.stop ?? "") || a.room.localeCompare(b.room));
  }, [catalog, groupBy]);

  return (
    <div className="io-card io-print-sheet-wrap" data-testid="io-print-sheet-panel">
      <div className="io-head wa-no-print">
        <div>
          <h3><Printer size={15} aria-hidden="true" /> Count Sheet</h3>
          <div className="io-sub">
            Print-ready (blank = skip)
          </div>
        </div>
        <div className="io-actions">
          <div className="amv-seg" role="group" aria-label="Group count sheet by">
            {([
              ["pick", "Pick Path"],
              ["room", "Room / Bay"],
              ["family", "Family"],
            ] as const).map(([k, lbl]) => (
              <Button
                key={k}
                size="compact"
                variant={groupBy === k ? "primary" : "secondary"}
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
            variant={blindMode ? "primary" : "secondary"}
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
        <div className="io-print-meta">
          <span><strong>Batch</strong></span>
          <span><code>{batchId}</code></span>
          <span><strong>Mode</strong></span>
          <span>{blindMode ? "Blind" : "Book"}</span>
          <span><strong>Grouping</strong></span>
          <span>{groupBy === "pick" ? "Pick Path" : groupBy === "room" ? "Room" : "Family"}</span>
          <span><strong>Rows</strong></span>
          <span>{catalog.length}</span>
        </div>

        {groups.map((group) => (
          <div key={`${group.stop ?? ""}:${group.room}`} className="io-print-group">
            <div className="io-print-group-title">
              {group.stop && <span>{group.stop}</span>}
              <span>{group.room}</span>
            </div>
            <table className="io-print-table" aria-label={group.room}>
              <thead>
                <tr>
                  <th>Anchor</th>
                  <th>Item ID</th>
                  <th>Item</th>
                  {!blindMode && <th>Book</th>}
                  <th>Zero</th>
                  <th>Count</th>
                  <th>Note</th>
                </tr>
              </thead>
              <tbody>
                {group.rows.map((item) => (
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
          <span><strong>Batch</strong></span>
          <span>{batchId}</span>
          <span><strong>Counter</strong></span>
          <span>{operatorLabel || "______________"}</span>
          <span><strong>Verifier</strong></span>
          <span>______________</span>
          <span><strong>Date</strong></span>
          <span>______________</span>
          <span><strong>Time</strong></span>
          <span>______________</span>
        </div>
      </div>
    </div>
  );
}
