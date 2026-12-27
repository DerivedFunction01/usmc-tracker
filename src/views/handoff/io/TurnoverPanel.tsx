/** IO-10: shift turnover snapshot with since-last diff, served and
 * signed. The snapshot is taken over the standing population; the
 * diff against the previous snapshot stands beside it; the turnover
 * completes only when the outgoing and the incoming custodian have
 * both signed. */
import { useMemo, useState } from "react";
import { Camera, PenLine } from "lucide-react";
import { Button, Field, Input } from "../../../ui";
import {
  buildTurnoverSnapshot,
  diffTurnover,
  signTurnover,
  turnoverSigned,
  type TurnoverItem,
  type TurnoverSnapshot,
} from "../../../core/ports/facades/intake";
import type { IoCatalogItem } from "../../../core/ports/facades/io";

export interface TurnoverPanelProps {
  catalog: IoCatalogItem[];
  counts: Record<string, { state: "skip" | "zero" | "qty"; qty: number | null; note: string }>;
  scopeLabel: string;
}

function itemsFromStanding(catalog: IoCatalogItem[], counts: TurnoverPanelProps["counts"]): TurnoverItem[] {
  return catalog.map((item) => {
    const entry = counts[item.id];
    if (entry && entry.state === "zero") return { itemId: item.id, status: "unlocated" as const, holder: "" };
    if (item.status === "issued") return { itemId: item.id, status: "loaned" as const, holder: "On loan" };
    if (item.status === "missing") return { itemId: item.id, status: "unlocated" as const, holder: "" };
    return { itemId: item.id, status: "present" as const, holder: "" };
  });
}

export function TurnoverPanel({ catalog, counts, scopeLabel }: TurnoverPanelProps) {
  const [previous, setPrevious] = useState<TurnoverSnapshot | null>(null);
  const [current, setCurrent] = useState<TurnoverSnapshot | null>(null);
  const [outgoingName, setOutgoingName] = useState("");
  const [incomingName, setIncomingName] = useState("");

  const diff = useMemo(
    () => (previous && current ? diffTurnover(previous, current) : null),
    [previous, current],
  );

  const handleTakeSnapshot = () => {
    const snap = buildTurnoverSnapshot(
      `TO-${new Date().toISOString().slice(0, 19).replace(/[:T]/g, "")}`,
      scopeLabel || "Standing population",
      new Date().toISOString(),
      itemsFromStanding(catalog, counts),
    );
    if (current) setPrevious(current);
    setCurrent(snap);
  };

  return (
    <div className="io-card" data-testid="io-turnover-panel">
      <div className="io-head">
        <div>
          <h3><Camera size={16} aria-hidden="true" /> Shift Turnover</h3>
          <div className="io-sub">
            <span>Snapshot and since-last diff</span>
            <span>{current && turnoverSigned(current) ? "Signed by both custodians" : "Unsigned until both sign"}</span>
          </div>
        </div>
        <div className="io-actions">
          <Button variant="primary" data-testid="io-turnover-snapshot-btn" onClick={handleTakeSnapshot}>
            Take Snapshot
          </Button>
        </div>
      </div>
      {current && (
        <div className="io-table-wrap">
          <table className="sm-q-table" data-testid="io-turnover-table" aria-label="Turnover snapshot">
            <thead>
              <tr>
                <th>Measure</th>
                <th>Count</th>
                <th>Since last</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Items</td>
                <td>{current.totalItems}</td>
                <td>{previous ? String(current.totalItems - previous.totalItems) : "First snapshot"}</td>
              </tr>
              <tr>
                <td>Present</td>
                <td>{current.presentCount}</td>
                <td>{previous ? String(current.presentCount - previous.presentCount) : ""}</td>
              </tr>
              <tr>
                <td>Open loaners</td>
                <td>{current.openLoanerCount}</td>
                <td>{diff ? `${diff.newLoanerItemIds.length} new, ${diff.returnedItemIds.length} returned` : ""}</td>
              </tr>
              <tr>
                <td>Damaged</td>
                <td>{current.damagedCount}</td>
                <td>{diff ? `${diff.newlyDamagedItemIds.length} newly flagged` : ""}</td>
              </tr>
              <tr>
                <td>Unlocated</td>
                <td>{current.unlocatedCount}</td>
                <td>{diff ? `Delta ${diff.unlocatedDelta > 0 ? "+" : ""}${diff.unlocatedDelta}` : ""}</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
      {current && (
        <div className="io-paste-grid">
          <Field label="Outgoing custodian">
            <Input
              data-testid="io-turnover-outgoing-name"
              value={outgoingName}
              onChange={(e) => setOutgoingName(e.target.value)}
              placeholder="Name"
            />
          </Field>
          <div className="io-paste-side">
            <Button
              size="compact"
              className="amv-mini-btn"
              data-testid="io-turnover-sign-outgoing-btn"
              disabled={!outgoingName.trim() || current.outgoingSignature !== null}
              onClick={() => setCurrent((s) => (s ? signTurnover(s, "outgoing", outgoingName, new Date().toISOString()) : s))}
            >
              <PenLine size={12} aria-hidden="true" /> Sign Outgoing
              {current.outgoingSignature ? ` (${current.outgoingSignature.signer})` : ""}
            </Button>
          </div>
          <Field label="Incoming custodian">
            <Input
              data-testid="io-turnover-incoming-name"
              value={incomingName}
              onChange={(e) => setIncomingName(e.target.value)}
              placeholder="Name"
            />
          </Field>
          <div className="io-paste-side">
            <Button
              size="compact"
              className="amv-mini-btn"
              data-testid="io-turnover-sign-incoming-btn"
              disabled={!incomingName.trim() || current.incomingSignature !== null}
              onClick={() => setCurrent((s) => (s ? signTurnover(s, "incoming", incomingName, new Date().toISOString()) : s))}
            >
              <PenLine size={12} aria-hidden="true" /> Sign Incoming
              {current.incomingSignature ? ` (${current.incomingSignature.signer})` : ""}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
