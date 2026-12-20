import { useState } from "react";
import { useHoldBoard } from "../core/ports";

/** The home: the hold board. Aggregate form groups what is
 * waiting, from the served derivations; a group selects to its
 * singular list. Served empty states render in the backend's own
 * terms, and an indeterminate quantity renders as indeterminate,
 * never as a number. */
export function Home() {
  const [open, setOpen] = useState<string | null>(null);
  const board = useHoldBoard();
  if (!board.ready) return <p>Import a records pack to open the register.</p>;

  const group = (key: string, title: string, body: React.ReactNode) => (
    <section className="panel" key={key}>
      <h3>
        <button className="linklike" onClick={() => setOpen(open === key ? null : key)}>
          {title}
        </button>
      </h3>
      {open === key && body}
    </section>
  );

  return (
    <div>
      <h2>Home: what is waiting, and on what</h2>
      {group("holds", `Awaiting-parts holds: ${board.holds.length}`, (
        <ul className="compact">
          {board.holds.map((h, i) => (
            <li key={i}>{String(h.component_item_id ?? h.id ?? "")}: {String(h.state ?? "")}</li>
          ))}
          {!board.holds.length && <li>No holds stand open on the served data.</li>}
        </ul>
      ))}
      {board.shortfallGroups.map((sg) =>
        group(
          `sf-${sg.className}`,
          `Shortfalls, ${sg.className}: ${sg.computedCount}`,
          sg.rows.length > 0 ? (
            <table>
              <thead>
                <tr><th>Item</th><th>Part number</th><th>Required</th><th>Short</th><th>Basis</th></tr>
              </thead>
              <tbody>
                {sg.rows.slice(0, 100).map((s, i) => (
                  <tr key={i}>
                    <td>{String(s.label ?? s.name_as_written ?? s.item_id ?? "")}</td>
                    <td>{String(s.part_number ?? "")}</td>
                    <td>{s.qty_required === null || s.qty_required === undefined ? "not stated" : String(s.qty_required)}</td>
                    <td>{s.indeterminate ? "indeterminate" : String(s.qty_short ?? "")}</td>
                    <td>{String(s.basis ?? "")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>
              Computed: {sg.computedCount}
              {sg.importedCount !== null ? `; imported: ${sg.importedCount}` : ""}.
            </p>
          )
        )
      )}
      {group("dues", `Due items: ${board.dues.length}`, (
        <ul className="compact">
          {board.dues.slice(0, 50).map((d, i) => (
            <li key={i}>{String(d.item_id ?? "")}: {String(d.due_kind ?? d.kind ?? "")} {String(d.due_date ?? "")}</li>
          ))}
          {!board.dues.length && <li>No dues stand on the served data.</li>}
        </ul>
      ))}
      {group("board", `Programme board: ${board.programmes.length} programmes`, (
        <div>
          <p>{board.pmScheduleNote}</p>
          <ul className="compact">
            {board.programmes.map((p, i) => (
              <li key={i}>{String(p.name ?? p.id ?? "")}: {String(p.verification_status ?? "")}</li>
            ))}
          </ul>
        </div>
      ))}
      {group("queues", `Unresolved queues: ${board.unresolvedQueueTotal}`, (
        <ul className="compact">
          <li>Nomenclature resolution queue: {board.nomenclatureQueueTotal} rows</li>
          <li>Location resolution queue: {board.locationQueueTotal} rows</li>
        </ul>
      ))}
    </div>
  );
}
