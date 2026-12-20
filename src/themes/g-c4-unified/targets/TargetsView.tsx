/** T15 Pin Propagation (#/targets): the declared target as
 * the surface, re-landed on GC4's layer in the round 12 lane
 * L12.4 form.
 *
 * The home act is the target set standing as targets, each
 * with its derived gap as counts of lines by standing, the
 * pinned-lines list (every pinned line across standing
 * targets, each naming its target), and the declare strip.
 * From a target any line is one act; from a pinned line in
 * any rendered list its target is named on the face and
 * opens at that line in one act. A collection act landing
 * on a pinned line re-states its target's standing in
 * passing, in the same act, inside the act panel — no
 * separate report act exists. The completable standing
 * fires only when every line's served standing closes its
 * gap, in the closing act itself; closing a completable
 * target records its name on the set's closed line.
 *
 * Bounds on the face, in the backlog's terms: CB-SF2 (no
 * decision act stands offered; declaring a target orders
 * nothing) and CB-SF5 (the priced target's lines stand in
 * no kit and hold no location; no session scope names
 * them), with D1's and D2's accepted forms restated on the
 * face rather than resolved silently.
 *
 * Every record write goes through the persistence contract's
 * sanctioned path (the targets port persists via
 * saveThroughAdapter); no side store is written. */
import { useState } from "react";
import { useTargets } from "../../../core/ports";
import {
  D1_BOUND,
  D2_BOUND,
  SF2_BOUND,
  SF5_BOUND,
  SUPERVISOR,
  STANDING_LABEL,
  foundOf,
  isCompletable,
  lineStanding,
  pinnedLines,
  standingTargets,
  targetStanding,
  type LineStanding,
  type TargetDef,
  type TargetsState,
} from "../../../core/targets/targets";

function qty(value: number | null): string {
  return value === null ? "not stated" : String(value);
}

function standingText(state: TargetsState, target: TargetDef): string {
  const counts = targetStanding(state, target);
  const order: LineStanding[] = ["blocked", "closed", "short", "not-stated"];
  return order
    .filter((k) => counts[k] > 0)
    .map((k) => `${STANDING_LABEL[k]} ${counts[k]}`)
    .join(" · ");
}

export function TargetsView() {
  const targets = useTargets();
  const { state } = targets;
  const fixture = state.fixture;
  const [openTargetId, setOpenTargetId] = useState<string | null>(null);
  const [markedItemId, setMarkedItemId] = useState<string | null>(null);
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  const standing = standingTargets(state);
  const openTarget = openTargetId ? standing.find((t) => t.id === openTargetId) ?? null : null;
  const pinned = pinnedLines(state);
  const undeclared = fixture.kitTargets.filter(
    (t) => !state.declared.includes(t.id) && !state.closedIds.includes(t.id),
  );
  const restated = targets.restated;

  const openTargetAct = (targetId: string, itemId: string | null = null) => {
    setOpenTargetId(targetId);
    setMarkedItemId(itemId);
  };

  return (
    <div className="wa-stack">
      <div className="wa-header-bar">
        <div>
          <h1 className="wa-title">Targets</h1>
          <div className="wa-sub">
            The declared target worked as the surface: its gap derived backwards along the
            links the register itself states, its pins standing on its lines.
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
              className={`gc2-btn ${targets.population === pop ? "wa-btn-active" : ""}`}
              onClick={() => {
                targets.setPopulation(pop);
                setOpenTargetId(null);
                setMarkedItemId(null);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {targets.notice ? (
        <section className="gc2-card" aria-label="Act panel">
          <p className="wa-toast gc2-mono" style={{ margin: 0 }}>{targets.notice}</p>
          {restated ? (
            <p style={{ margin: "4px 0 0" }}>
              In passing, in the same act: <span className="gc2-mono">{restated.targetName}</span>{" "}
              re-states Closed {restated.counts.closed} · Short {restated.counts.short} · Not
              stated {restated.counts["not-stated"]} · Blocked {restated.counts.blocked}
              {restated.completable ? " — stands completable" : ""}
            </p>
          ) : null}
        </section>
      ) : null}

      {!openTarget ? (
        <>
          <section className="gc2-card" aria-label="Target set">
            <h2 className="wa-item-title">Target set</h2>
            {fixture.absence ? <p>{fixture.absence}</p> : null}
            <p>{SF2_BOUND}</p>
            {standing.map((target) => (
              <div key={target.id} className="wa-chip-row">
                <span>
                  <span className="gc2-mono">{target.id}</span> {target.endState}
                  {target.procedureRef ? ` · ${target.procedureRef}` : ""} ·{" "}
                  {standingText(state, target)}
                  {isCompletable(state, target) ? " · stands completable" : ""}
                </span>
                <button type="button" className="gc2-btn" onClick={() => openTargetAct(target.id)}>
                  Open target
                </button>
                {isCompletable(state, target) ? (
                  <button type="button" className="gc2-btn" onClick={() => targets.close(target.id)}>
                    Close target
                  </button>
                ) : null}
              </div>
            ))}
            <p>
              <strong>Closed line:</strong>{" "}
              {state.closed.length ? state.closed.join(", ") : "no target stands closed"}
            </p>
          </section>

          <section className="gc2-card" aria-label="Declare strip">
            <h2 className="wa-item-title">Declare a target</h2>
            {undeclared.length === 0 ? <p>Every carried kit target stands declared or closed.</p> : null}
            {undeclared.map((target) => (
              <div key={target.id} className="wa-chip-row">
                <span>
                  <span className="gc2-mono">{target.kitId}</span> {target.kitString} ·{" "}
                  {target.lines.length} members in the register
                </span>
                <button type="button" className="gc2-btn" onClick={() => targets.declare(target.id)}>
                  Declare target
                </button>
              </div>
            ))}
            <p>Declaring stands for the {SUPERVISOR}. Declaring a target orders nothing.</p>
          </section>

          <section className="gc2-card" aria-label="Pinned lines">
            <h2 className="wa-item-title">Pinned lines</h2>
            {pinned.map(({ target, line }) => (
              <div key={`${target.id}:${line.itemId}`} className="wa-chip-row">
                <span>
                  <span className="gc2-mono">{line.itemId}</span> {line.itemName} ·{" "}
                  {STANDING_LABEL[lineStanding(state, target, line)]} · target{" "}
                  <span className="gc2-mono">{target.id}</span> ({target.name})
                </span>
                <button
                  type="button"
                  className="gc2-btn"
                  onClick={() => openTargetAct(target.id, line.itemId)}
                >
                  Open target at this line
                </button>
              </div>
            ))}
          </section>
        </>
      ) : null}

      {openTarget ? (
        <section className="gc2-card" aria-label="Target" style={{ padding: "10px 14px" }}>
          <h2 className="wa-item-title" style={{ margin: "0 0 4px" }}>
            {openTarget.endState} · <span className="gc2-mono">{openTarget.id}</span>
          </h2>
          <div style={{ fontSize: "0.8rem", lineHeight: 1.3, margin: "0 0 6px" }}>
            <div>
              <strong>Standing:</strong> {standingText(state, openTarget)}
              {isCompletable(state, openTarget) ? " · stands completable" : ""} ·{" "}
              <strong>Acting persona:</strong> {SUPERVISOR}
              {openTarget.procedureRef ? (
                <>
                  {" "}· <strong>Procedure reference:</strong> {openTarget.procedureRef}
                </>
              ) : null}
              {openTarget.sessionId ? (
                <>
                  {" "}· <strong>Count session:</strong>{" "}
                  <span className="gc2-mono">{openTarget.sessionId}</span>
                </>
              ) : null}
            </div>
            <div>
              <strong>Derivation coverage:</strong> {openTarget.coverage}
            </div>
            <div>{SF2_BOUND}</div>
            {openTarget.kind === "priced-event" ? (
              <>
                <div>{SF5_BOUND}</div>
                <div>{D2_BOUND}</div>
              </>
            ) : null}
            {openTarget.lines.length > 20 ? <div>{D1_BOUND}</div> : null}
          </div>
          <div className="wa-chip-row">
            {isCompletable(state, openTarget) ? (
              <button type="button" className="gc2-btn" onClick={() => targets.close(openTarget.id)}>
                Close target
              </button>
            ) : null}
            <button
              type="button"
              className="gc2-btn"
              onClick={() => {
                setOpenTargetId(null);
                setMarkedItemId(null);
              }}
            >
              Back to target set
            </button>
          </div>
          <table className="wa-table">
            <thead>
              <tr>
                <th>Line</th>
                <th>Item</th>
                <th>Required</th>
                <th>Found</th>
                <th>Standing</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {openTarget.lines.map((line, i) => {
                const standingOfLine = lineStanding(state, openTarget, line);
                return (
                  <tr key={line.itemId} aria-current={markedItemId === line.itemId ? "true" : undefined}>
                    <td>{i + 1}</td>
                    <td>
                      <span className="gc2-mono">{line.itemId}</span> {line.itemName}
                      {markedItemId === line.itemId ? " · left here" : ""}
                    </td>
                    <td>{qty(line.required)}</td>
                    <td>{qty(foundOf(state, openTarget, line))}</td>
                    <td>
                      {STANDING_LABEL[standingOfLine]}
                      {line.shortfall
                        ? ` — pinned by ${line.shortfall.id}, ${line.shortfall.qtyOnHandOrShipped}; required ${line.shortfall.qtyRequired === "" ? "not stated" : line.shortfall.qtyRequired}, short ${line.shortfall.qtyShort === "" ? "not stated" : line.shortfall.qtyShort}; ${line.shortfall.localStatus}; ${line.shortfall.notes}`
                        : ""}
                    </td>
                    <td>
                      {openTarget.sessionId ? (
                        <span className="wa-chip-row">
                          <input
                            type="number"
                            min={0}
                            aria-label={`Count for ${line.itemId}`}
                            value={drafts[line.itemId] ?? ""}
                            onChange={(e) =>
                              setDrafts((d) => ({ ...d, [line.itemId]: e.target.value }))
                            }
                          />
                          <button
                            type="button"
                            className="gc2-btn"
                            onClick={() => {
                              const raw = (drafts[line.itemId] ?? "").trim();
                              if (raw === "") return;
                              const value = Number(raw);
                              if (Number.isInteger(value)) {
                                targets.count(openTarget.sessionId!, line.itemId, value);
                              }
                            }}
                          >
                            Count on {openTarget.sessionId}
                          </button>
                        </span>
                      ) : (
                        <span>{SF5_BOUND}</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      ) : null}
    </div>
  );
}
