/** T17 Priority Matrix (#/priority-matrix): the matrix is
 * the surface, re-landed on GC4's layer in the round 12 lane
 * L12.5 form.
 *
 * The home act is the matrix whole: every served centre
 * against every work type on one screen, each cell carrying
 * its standing number or its Never standing and its
 * capability standing; incapable cells are hard-blocked and
 * carry no editor. The three weighted interactions stand on
 * the grid: a cell change with author and date standing on
 * the cell and in the version record, the exception read
 * re-stating in the same act; the exception read itself, a
 * marked column's served open work opened in place from its
 * column head; and the version record read as the shift
 * hand-off artefact.
 *
 * Bounds on the face, in the backlog's terms: CB-SF2 (no
 * assignment, dispatch, or decision act stands offered; the
 * matrix's only entry act is the priced authorship change),
 * with D1's, D2's (bound stated), and D3's (caution stated)
 * accepted forms restated on the face rather than resolved
 * silently, and the priority source per work type named
 * under D3.
 *
 * Every record write goes through the persistence contract's
 * sanctioned path (the matrix port persists via
 * saveThroughAdapter); no side store is written. */
import { useState } from "react";
import { useMatrix } from "../../../core/ports";
import {
  COLUMN_STANDING_LABEL,
  D1_BOUND,
  D2_BOUND,
  D3_BOUND,
  PRIORITY_SOURCES,
  SF2_BOUND,
  WORK_TYPES,
  cellOf,
  cellStandingLabel,
  columnStanding,
  columnWork,
  exceptionRead,
  markedColumns,
  rowOf,
  standingValueLabel,
  unstaffableColumns,
  workTypeLabel,
  type MatrixCell,
  type WorkTypeId,
} from "../../../core/matrix/matrix";

function cellText(cell: MatrixCell): string {
  if (!cell.capable) return "Blocked — no served scope";
  return `Open work in scope: ${cell.openWork}`;
}

export function PriorityMatrixView() {
  const matrix = useMatrix();
  const { state } = matrix;
  const fixture = state.fixture;
  const [openCell, setOpenCell] = useState<{ rowId: string; workType: WorkTypeId } | null>(null);
  const [openColumn, setOpenColumn] = useState<WorkTypeId | null>(null);
  const [showVersion, setShowVersion] = useState(false);

  const read = exceptionRead(state);
  const marked = markedColumns(state);
  const unstaffable = unstaffableColumns(state);
  const openCellData = openCell ? cellOf(state, openCell.rowId, openCell.workType) : null;
  const restated = matrix.restated;

  return (
    <div className="wa-stack">
      <div className="wa-header-bar">
        <div>
          <h1 className="wa-title">Priority Matrix</h1>
          <div className="wa-sub">
            The standing priorities as authored data: served centres by work types, capability
            standing in the cells, the exception read computed from served open work.
          </div>
        </div>
        <div className="wa-chip-row" role="group" aria-label="Population">
          {(
            [
              ["eaf", "EAF"],
              ["motor_t", "Motor Transport"],
            ] as const
          ).map(([pop, label]) => (
            <button
              key={pop}
              type="button"
              className={`gc2-btn ${matrix.population === pop ? "wa-btn-active" : ""}`}
              onClick={() => {
                matrix.setPopulation(pop);
                setOpenCell(null);
                setOpenColumn(null);
                setShowVersion(false);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {matrix.notice ? (
        <section className="gc2-card" aria-label="Act panel">
          <p className="wa-toast gc2-mono" style={{ margin: 0 }}>{matrix.notice}</p>
          {restated ? (
            <p style={{ margin: "4px 0 0" }}>
              Exception read, re-stated in the same act:{" "}
              {WORK_TYPES.map((t) => `${t.label} ${COLUMN_STANDING_LABEL[restated.standings[t.id]]}`).join(" · ")}
            </p>
          ) : null}
        </section>
      ) : null}

      {!openColumn ? (
        <section className="gc2-card" aria-label="Matrix" style={{ padding: "10px 14px" }}>
          <div style={{ fontSize: "0.8rem", lineHeight: 1.3, margin: "0 0 6px" }}>
            <div>
              <strong>Coverage:</strong> {fixture.coverage.registerItems} register items,{" "}
              {fixture.coverage.shortfallRowsServed} shortfall rows served; the extract carries{" "}
              {fixture.coverage.rowsInExtract} rows, {fixture.coverage.cellsInExtract} cells,{" "}
              {fixture.coverage.workRowsInExtract} open work rows.
            </div>
            <div>
              <strong>Exceptions:</strong>{" "}
              {marked.length
                ? `marked: ${marked.map(workTypeLabel).join(", ")}`
                : "no column stands marked"}
              {unstaffable.length
                ? ` · unstaffable: ${unstaffable.map(workTypeLabel).join(", ")}`
                : ""}
            </div>
            <div>{SF2_BOUND}</div>
            <div>{D1_BOUND}</div>
            <div>{D2_BOUND}</div>
            <div>{D3_BOUND}</div>
            <div>
              <strong>Session author:</strong> {matrix.author} · {matrix.date}
            </div>
          </div>
          <div className="wa-chip-row">
            <button type="button" className="gc2-btn" onClick={() => setShowVersion((v) => !v)}>
              {showVersion ? "Close version record" : "Open version record"}
            </button>
          </div>
          <table className="wa-table">
            <thead>
              <tr>
                <th>Centre / section</th>
                {WORK_TYPES.map((t) => (
                  <th key={t.id}>
                    {t.label} · {COLUMN_STANDING_LABEL[read[t.id]]}{" "}
                    <button
                      type="button"
                      className="gc2-btn"
                      onClick={() => {
                        setOpenColumn(t.id);
                        setOpenCell(null);
                      }}
                    >
                      Open served work
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {fixture.rows.map((row) => (
                <tr key={row.id}>
                  <td>
                    <span className="gc2-mono">{row.id}</span> {row.name}
                    <br />
                    {row.kind === "kit" ? "Kit" : "Location section"} · scope {row.scopeItems} items
                  </td>
                  {WORK_TYPES.map((t) => {
                    const cell = cellOf(state, row.id, t.id);
                    return (
                      <td key={t.id}>
                        <button
                          type="button"
                          className="gc2-btn"
                          aria-current={openCell?.rowId === row.id && openCell?.workType === t.id ? "true" : undefined}
                          onClick={() => {
                            if (cell.capable) {
                              setOpenCell({ rowId: row.id, workType: t.id });
                            } else {
                              matrix.attemptBlocked(row.id, t.id);
                              setOpenCell(null);
                            }
                          }}
                        >
                          {cellStandingLabel(cell)}
                        </button>
                        <br />
                        {cellText(cell)}
                        {cell.capable && cell.author ? (
                          <>
                            <br />
                            {cell.author} · {cell.date}
                          </>
                        ) : null}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>

          {openCell && openCellData ? (
            <div style={{ marginTop: "8px" }} aria-label="Cell editor">
              <strong>
                {rowOf(fixture, openCell.rowId).name} · {workTypeLabel(openCell.workType)}
              </strong>{" "}
              stands {cellStandingLabel(openCellData)}
              {openCellData.author ? ` — ${openCellData.author} · ${openCellData.date}` : ""}. Set
              standing:{" "}
              <span className="wa-chip-row">
                {[1, 2, 3, 4].map((v) => (
                  <button
                    key={v}
                    type="button"
                    className="gc2-btn"
                    onClick={() => matrix.change(openCell.rowId, openCell.workType, v)}
                  >
                    Set {v}
                  </button>
                ))}
                <button
                  type="button"
                  className="gc2-btn"
                  onClick={() => matrix.change(openCell.rowId, openCell.workType, null)}
                >
                  Set Never
                </button>
                <button type="button" className="gc2-btn" onClick={() => setOpenCell(null)}>
                  Close cell
                </button>
              </span>
            </div>
          ) : null}
        </section>
      ) : null}

      {openColumn ? (
        <section className="gc2-card" aria-label="Column served work" style={{ padding: "10px 14px" }}>
          <h2 className="wa-item-title" style={{ margin: "0 0 4px" }}>
            {workTypeLabel(openColumn)} · {COLUMN_STANDING_LABEL[columnStanding(state, openColumn)]}
          </h2>
          <div style={{ fontSize: "0.8rem", lineHeight: 1.3, margin: "0 0 6px" }}>
            <div>{PRIORITY_SOURCES[openColumn]}</div>
            <div>
              {columnStanding(state, openColumn) === "exception"
                ? "High-priority work stands open in this column with no capable numbered centre."
                : columnStanding(state, openColumn) === "unstaffable"
                  ? "No centre can hold this work type; no capable cell stands in the column."
                  : "A capable numbered centre stands for this column's high-priority work."}
            </div>
          </div>
          <div className="wa-chip-row">
            <button type="button" className="gc2-btn" onClick={() => setOpenColumn(null)}>
              Back to matrix
            </button>
          </div>
          <table className="wa-table">
            <thead>
              <tr>
                <th>Work</th>
                <th>Priority</th>
                <th>Scope</th>
                <th>Source shape</th>
              </tr>
            </thead>
            <tbody>
              {columnWork(state, openColumn).map((w) => (
                <tr key={w.id}>
                  <td>
                    <span className="gc2-mono">{w.id}</span> {w.label}
                    {w.itemId ? (
                      <>
                        {" "}· <span className="gc2-mono">{w.itemId}</span>
                      </>
                    ) : null}
                  </td>
                  <td>{w.priority === null ? "not stated" : w.priority}</td>
                  <td>{w.rowId ? rowOf(fixture, w.rowId).name : "No centre scope"}</td>
                  <td>{w.shape}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ) : null}

      {showVersion && !openColumn ? (
        <section className="gc2-card" aria-label="Version record" style={{ padding: "10px 14px" }}>
          <h2 className="wa-item-title" style={{ margin: "0 0 4px" }}>
            Version record — the shift hand-off artefact
          </h2>
          <table className="wa-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Author</th>
                <th>Date</th>
                <th>Cell</th>
                <th>Old</th>
                <th>New</th>
              </tr>
            </thead>
            <tbody>
              {state.history.map((h) => (
                <tr key={h.seq}>
                  <td>{h.seq}</td>
                  <td>{h.author}</td>
                  <td>{h.date}</td>
                  <td>
                    {rowOf(fixture, h.rowId).name} · {workTypeLabel(h.workType)}
                  </td>
                  <td>{standingValueLabel(h.old)}</td>
                  <td>{standingValueLabel(h.new)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ) : null}
    </div>
  );
}
