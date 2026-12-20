/** T12 Count Tribunal (#/tribunal): the blind count face, the
 * frozen comparison, and the adjudication queue, re-landed
 * on GC4's layer in the round 12 lane L12.1 form.
 *
 * The home act is the blind count face: the session's lines
 * in session order carrying count entry and the explicit
 * zero act only; no expected quantity, variance, or
 * book-derived total stands anywhere on the face at any
 * entry standing, and the book is not reachable from it.
 * Submission is the one act that changes the world: it
 * moves the session to the comparison standing, where
 * variance stands against the quantities frozen at open
 * under the stated tolerance rule. Surviving
 * out-of-tolerance variances stand in the adjudication
 * queue, ranked by variance magnitude (D1, accepted: the
 * register states no unit price for these items, so no
 * monetary value stands composed or rendered). A
 * disposition stands as its own authored record beside the
 * count and the book; no act rewrites either.
 *
 * Every record write goes through the persistence
 * contract's sanctioned path (the tribunal port persists
 * via saveThroughAdapter); no side store is written. */
import { useState } from "react";
import { useTribunal } from "../../../core/ports";
import {
  ADJUDICATOR,
  COUNTER,
  RECOUNT_COUNTER,
  SF5_BOUND,
  TOLERANCE_RULE,
  adjudicationQueue,
  blindFaceLines,
  comparisonOf,
  evidenceOf,
  type LineEntry,
  type ToleranceClass,
} from "../../../core/tribunal/tribunal";

const CLASS_LABEL: Record<ToleranceClass, string> = {
  agrees: "Agrees",
  "within-tolerance": "Within tolerance",
  "outside-tolerance": "Outside tolerance",
  "not-counted": "Not counted",
  "not-comparable": "Not comparable",
};

const PERSONAS = [COUNTER, RECOUNT_COUNTER, ADJUDICATOR] as const;

function entryStanding(entry: LineEntry): string {
  if (entry.standing === "counted") return `Counted ${entry.value}, by ${entry.by}`;
  if (entry.standing === "zero-counted") return `Zero-counted, the deliberate act, by ${entry.by}`;
  return "Not counted";
}

function countStanding(entry: LineEntry): string {
  if (entry.standing === "counted") return `${entry.value}, by ${entry.by}`;
  if (entry.standing === "zero-counted") return `0, zero-counted by ${entry.by}`;
  return "not counted";
}

export function CountTribunalView() {
  const tribunal = useTribunal();
  const { state } = tribunal;
  const session = state.fixture.session;
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [recountDraft, setRecountDraft] = useState("");
  const [openItemId, setOpenItemId] = useState<string | null>(null);

  const isCounter = tribunal.actor === session.counter;
  const queue = adjudicationQueue(state);
  const opened = openItemId ? evidenceOf(state, openItemId) : null;
  const recount = state.recount;

  const submitDraft = (itemId: string) => {
    const raw = (drafts[itemId] ?? "").trim();
    if (raw === "") return; // a blank entry takes no act
    const value = Number(raw);
    if (!Number.isInteger(value)) return;
    tribunal.enter(itemId, value);
  };

  return (
    <div className="wa-stack">
      <div className="wa-header-bar">
        <div>
          <h1 className="wa-title">Count Tribunal</h1>
          <div className="wa-sub">
            Blind count against a frozen book, tolerance-gated recount, adjudication before
            any posting. Variance exists only from submission on.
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
              className={`gc2-btn ${tribunal.population === pop ? "wa-btn-active" : ""}`}
              onClick={() => {
                tribunal.setPopulation(pop);
                setOpenItemId(null);
                setDrafts({});
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <section className="gc2-card" aria-label="Session record">
        <h2 className="wa-item-title">Session {session.id}</h2>
        <dl className="wa-kv">
          <div><dt>Standing</dt><dd>{state.standing}</dd></div>
          <div><dt>Scope</dt><dd className="gc2-mono">{session.scopeRef}</dd></div>
          <div><dt>Scope label</dt><dd>{session.scopeLabel}</dd></div>
          <div><dt>Counter</dt><dd>{session.counter}</dd></div>
          <div><dt>Adjudicating persona</dt><dd>{ADJUDICATOR}</dd></div>
          <div><dt>Namespace</dt><dd className="gc2-mono">{session.mosId}</dd></div>
        </dl>
        <div className="wa-chip-row" role="group" aria-label="Acting as">
          {PERSONAS.map((p) => (
            <button
              key={p}
              type="button"
              className={`gc2-btn ${tribunal.actor === p ? "wa-btn-active" : ""}`}
              onClick={() => tribunal.setActor(p)}
            >
              {p}
            </button>
          ))}
        </div>
        {tribunal.notice ? <p className="wa-toast gc2-mono">{tribunal.notice}</p> : null}
      </section>

      {state.standing === "open" ? (
        <section className="gc2-card" aria-label="Blind count face">
          <h2 className="wa-item-title">Blind count face</h2>
          <table className="wa-table">
            <thead>
              <tr>
                <th>Line</th>
                <th>Item</th>
                <th>Count entry</th>
                <th>Standing</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {blindFaceLines(session, state.entries).map((line, i) => (
                <tr key={line.itemId}>
                  <td>{i + 1}</td>
                  <td>
                    <span className="gc2-mono">{line.itemId}</span> {line.itemName}
                  </td>
                  <td>
                    {isCounter ? (
                      <input
                        type="number"
                        min={0}
                        aria-label={`Count for ${line.itemId}`}
                        value={drafts[line.itemId] ?? ""}
                        onChange={(e) =>
                          setDrafts((d) => ({ ...d, [line.itemId]: e.target.value }))
                        }
                      />
                    ) : null}
                  </td>
                  <td>{entryStanding(line.entry)}</td>
                  <td>
                    {isCounter ? (
                      <span className="wa-chip-row">
                        <button type="button" className="gc2-btn" onClick={() => submitDraft(line.itemId)}>
                          Count
                        </button>
                        <button type="button" className="gc2-btn" onClick={() => tribunal.zero(line.itemId)}>
                          Zero-count act
                        </button>
                      </span>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {isCounter ? (
            <button type="button" className="gc2-btn" onClick={() => tribunal.submit()}>
              Submit session
            </button>
          ) : (
            <p>Entry and submission stand for the session's counter, {session.counter}.</p>
          )}
        </section>
      ) : null}

      {state.standing === "submitted" ? (
        <section className="gc2-card" aria-label="Comparison standing">
          <h2 className="wa-item-title">Comparison standing</h2>
          <p>{TOLERANCE_RULE}</p>
          <table className="wa-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Count</th>
                <th>Frozen book</th>
                <th>Variance</th>
                <th>Class</th>
                <th>Register movement since open</th>
              </tr>
            </thead>
            <tbody>
              {comparisonOf(state).map((c) => {
                const line = session.lines.find((l) => l.itemId === c.itemId)!;
                return (
                  <tr key={c.itemId}>
                    <td>
                      <span className="gc2-mono">{c.itemId}</span> {line.itemName}
                    </td>
                    <td>{countStanding(c.entry)}</td>
                    <td>{c.frozenExpected === null ? "not stated" : c.frozenExpected}</td>
                    <td>
                      {c.variance === null
                        ? "not stated"
                        : c.variance > 0
                          ? `+${c.variance}`
                          : `${c.variance}`}
                    </td>
                    <td>{CLASS_LABEL[c.toleranceClass]}</td>
                    <td>
                      {c.bookChange
                        ? `Register now states ${c.bookChange.nowStated}; the comparator stands frozen at ${c.bookChange.atOpen}`
                        : "none"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      ) : null}

      {recount ? (
        <section className="gc2-card" aria-label="Recount session">
          <h2 className="wa-item-title">
            Recount session {recount.session.id}, linked from {recount.session.linkedFrom}
          </h2>
          <p>
            Line {recount.session.recountOfItemId}, counted blind by {recount.session.counter}.
          </p>
          {recount.standing === "open" ? (
            <div className="wa-chip-row">
              {tribunal.actor === recount.session.counter ? (
                <>
                  <input
                    type="number"
                    min={0}
                    aria-label={`Recount for ${recount.session.recountOfItemId}`}
                    value={recountDraft}
                    onChange={(e) => setRecountDraft(e.target.value)}
                  />
                  <button
                    type="button"
                    className="gc2-btn"
                    onClick={() => {
                      const raw = recountDraft.trim();
                      if (raw === "") return;
                      const value = Number(raw);
                      if (Number.isInteger(value)) tribunal.recountEnter(value);
                    }}
                  >
                    Count
                  </button>
                  <button type="button" className="gc2-btn" onClick={() => tribunal.recountZero()}>
                    Zero-count act
                  </button>
                  <button type="button" className="gc2-btn" onClick={() => tribunal.recountSubmit()}>
                    Submit recount
                  </button>
                </>
              ) : (
                <p>Recount entry stands for the recount's counter, {recount.session.counter}.</p>
              )}
            </div>
          ) : (
            <p>
              Recount count: {countStanding(recount.entries[recount.session.recountOfItemId!])}.
              The first count stands preserved on the adjudication face, marked recounted.
            </p>
          )}
        </section>
      ) : null}

      {state.standing === "submitted" ? (
        <section className="gc2-card" aria-label="Adjudication queue">
          <h2 className="wa-item-title">Adjudication queue</h2>
          <p>
            The register states no unit price for these items; the queue ranks surviving
            variances by variance magnitude.
          </p>
          <table className="wa-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Variance</th>
                <th>Disposition</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {queue.map((e) => (
                <tr key={e.itemId}>
                  <td>
                    <span className="gc2-mono">{e.itemId}</span> {e.itemName}
                  </td>
                  <td>{e.variance !== null && e.variance > 0 ? `+${e.variance}` : e.variance}</td>
                  <td>
                    {e.disposition
                      ? `${e.disposition.kind === "accept-count" ? "Accept count" : "Post adjustment"}, by ${e.disposition.author}`
                      : "none stands"}
                  </td>
                  <td>
                    <button type="button" className="gc2-btn" onClick={() => setOpenItemId(e.itemId)}>
                      Open evidence
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {opened ? (
            <div aria-label="Opened variance evidence">
              <h3>
                Evidence · <span className="gc2-mono">{opened.itemId}</span> {opened.itemName}
              </h3>
              <dl className="wa-kv">
                <div>
                  <dt>First count</dt>
                  <dd>
                    {countStanding(opened.firstCount)}
                    {opened.recounted ? " · Recounted" : ""}
                  </dd>
                </div>
                {opened.recountCount ? (
                  <div>
                    <dt>Recount</dt>
                    <dd>
                      {countStanding(opened.recountCount)}, by {opened.recountCounter}
                    </dd>
                  </div>
                ) : null}
                <div><dt>Frozen book</dt><dd>{opened.frozenExpected === null ? "not stated" : opened.frozenExpected}</dd></div>
                <div>
                  <dt>Variance</dt>
                  <dd>{opened.variance !== null && opened.variance > 0 ? `+${opened.variance}` : opened.variance}</dd>
                </div>
                <div>
                  <dt>Register movement since open</dt>
                  <dd>
                    {opened.bookChange
                      ? `Register now states ${opened.bookChange.nowStated}; the comparator stands frozen at ${opened.bookChange.atOpen}`
                      : "none"}
                  </dd>
                </div>
                <div>
                  <dt>Disposition</dt>
                  <dd>
                    {opened.disposition
                      ? `${opened.disposition.kind === "accept-count" ? "Accept count" : "Post adjustment"}, by ${opened.disposition.author}`
                      : "none stands"}
                  </dd>
                </div>
              </dl>
              {tribunal.actor === session.counter || tribunal.actor === opened.recountCounter ? (
                <p>
                  No disposition act stands for {tribunal.actor} on this line: the counter who
                  counted a line holds no disposition act on it.
                </p>
              ) : null}
              {tribunal.actor === ADJUDICATOR && !opened.disposition ? (
                <div className="wa-chip-row">
                  {!opened.recounted ? (
                    <button type="button" className="gc2-btn" onClick={() => tribunal.orderRecount(opened.itemId)}>
                      Order the one recount
                    </button>
                  ) : null}
                  <button
                    type="button"
                    className="gc2-btn"
                    onClick={() => tribunal.disposition(opened.itemId, "accept-count")}
                  >
                    Disposition: accept count
                  </button>
                  <button
                    type="button"
                    className="gc2-btn"
                    onClick={() => tribunal.disposition(opened.itemId, "post-adjustment")}
                  >
                    Disposition: post adjustment
                  </button>
                </div>
              ) : null}
              <button type="button" className="gc2-btn" onClick={() => setOpenItemId(null)}>
                Back to queue
              </button>
            </div>
          ) : null}
        </section>
      ) : null}

      <section className="gc2-card" aria-label="SF5 standing">
        <h2 className="wa-item-title">Standing outside every session scope</h2>
        <p>{SF5_BOUND}</p>
        <dl className="wa-kv">
          <div>
            <dt>Item</dt>
            <dd>
              <span className="gc2-mono">{state.fixture.unscoped.itemId}</span>{" "}
              {state.fixture.unscoped.itemName}
            </dd>
          </div>
          <div><dt>Standing</dt><dd>{state.fixture.unscoped.standing}</dd></div>
        </dl>
      </section>
    </div>
  );
}
