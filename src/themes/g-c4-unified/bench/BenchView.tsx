/** T20 Bench (#/bench): the bench as the surface, re-landed on
 * GC4's layer in the round 12 lane L12.3 form.
 *
 * The home act is the bench whole: every benched item grouped
 * by recovery basis, longest dwell first inside each basis.
 * Three standings never conflated — present-available, absent,
 * benched — and the bench state stands as a persistent second
 * axis: an item returned damaged stands present-available on
 * its presence line and Benched on its bench line, neither
 * overwriting the other. The priced kit's two reads stand
 * together, the bench-adjusted read differing from the
 * unadjusted exactly on the bench-standing lines, adjustment
 * inputs named on the face.
 *
 * Bounds on the face, in the backlog's terms: CB-SF6 (the
 * lifecycle acts are not served; the bench exit is a recorded
 * overlay act and the disposition a recorded proposal, neither
 * performing a lifecycle act) and CB-SF2 (no decision act
 * stands offered), with D1 and D2 restated on the face in
 * their accepted forms rather than resolved silently.
 *
 * Every record write goes through the persistence contract's
 * sanctioned path (the bench port persists via
 * saveThroughAdapter); no side store is written. */
import { useState } from "react";
import { useBench } from "../../../core/ports";
import {
  ADJUSTMENT_INPUTS,
  BASIS_LABEL,
  CUSTODIAN,
  D1_BOUND,
  D2_BOUND,
  SERVED_ZEROS,
  SF2_BOUND,
  SF6_BOUND,
  STANDING_LABEL,
  adjustedKitRead,
  benchEntryOf,
  benchGroups,
  extractCounts,
  historyOf,
  itemOf,
  kitDifferenceLines,
  presenceOf,
  standingOf,
  unadjustedKitRead,
  type BenchEntry,
  type KitRead,
} from "../../../core/bench/bench";

function kitReadText(read: KitRead, adjusted: boolean): string {
  const parts = [`Available ${read.available}`, `Absent ${read.absent}`];
  if (adjusted) parts.push(`Benched ${read.benched}`, `Not stated ${read.notStated}`);
  return parts.join(" · ");
}

export function BenchView() {
  const bench = useBench();
  const { state } = bench;
  const fixture = state.fixture;
  const [openItemId, setOpenItemId] = useState<string | null>(null);
  const [conditionDrafts, setConditionDrafts] = useState<Record<string, string>>({});
  const [exitDrafts, setExitDrafts] = useState<Record<string, string>>({});
  const [proposalDraft, setProposalDraft] = useState("");

  const counts = extractCounts(state);
  const groups = benchGroups(state);
  const unadjusted = unadjustedKitRead(state);
  const adjusted = adjustedKitRead(state);
  const diffLines = kitDifferenceLines(state);
  const opened = openItemId ? itemOf(fixture, openItemId) : null;
  const openedEntry: BenchEntry | null = openItemId ? benchEntryOf(state, openItemId) : null;
  const absentItems = fixture.items.filter((i) => presenceOf(state, i.itemId) === "absent");

  const entryRow = (entry: BenchEntry) => {
    const item = itemOf(fixture, entry.itemId);
    return (
      <tr key={entry.itemId}>
        <td>
          <span className="gc2-mono">{entry.itemId}</span> {item.itemName}
        </td>
        <td>{BASIS_LABEL[entry.basis]}</td>
        <td>{entry.since}</td>
        <td>{entry.dwell} days</td>
        <td>
          {entry.source}
          {entry.expectedBackOn ? ` · expected back ${entry.expectedBackOn}` : ""}
        </td>
        <td>
          <span className="wa-chip-row">
            <button type="button" className="gc2-btn" onClick={() => setOpenItemId(entry.itemId)}>
              Item standing
            </button>
            <input
              type="text"
              aria-label={`Exit basis for ${entry.itemId}`}
              placeholder="Exit basis"
              value={exitDrafts[entry.itemId] ?? ""}
              onChange={(e) => setExitDrafts((d) => ({ ...d, [entry.itemId]: e.target.value }))}
            />
            <button
              type="button"
              className="gc2-btn"
              onClick={() => {
                const basis = (exitDrafts[entry.itemId] ?? "").trim();
                if (basis) bench.exitBench(entry.itemId, basis);
              }}
            >
              Exit bench
            </button>
          </span>
        </td>
      </tr>
    );
  };

  return (
    <div className="wa-stack">
      <div className="wa-header-bar">
        <div>
          <h1 className="wa-title">Bench</h1>
          <div className="wa-sub">
            The third state worked whole: items present, unavailable, and recovering,
            grouped by recovery basis, longest dwell first.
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
              className={`gc2-btn ${bench.population === pop ? "wa-btn-active" : ""}`}
              onClick={() => {
                bench.setPopulation(pop);
                setOpenItemId(null);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {bench.notice ? <p className="wa-toast gc2-mono">{bench.notice}</p> : null}

      <section className="gc2-card" aria-label="Bench standing">
        <h2 className="wa-item-title">Bench standing, as of {fixture.asOf}</h2>
        <p>
          Extract counts: {STANDING_LABEL["present-available"]} {counts["present-available"]} ·{" "}
          {STANDING_LABEL.absent} {counts.absent} · {STANDING_LABEL.benched} {counts.benched} ·{" "}
          {STANDING_LABEL["basis-not-stated"]} {counts["basis-not-stated"]} · Acting persona: {CUSTODIAN}
        </p>
        <p>{fixture.composition}</p>
        <p>{SERVED_ZEROS}</p>
        <p>{SF6_BOUND}</p>
        <p>{SF2_BOUND}</p>
        <p>{D1_BOUND}</p>
        <p>{D2_BOUND}</p>
      </section>

      {groups.map((group) => (
        <section key={group.basis} className="gc2-card" aria-label={`Bench group ${BASIS_LABEL[group.basis]}`}>
          <h2 className="wa-item-title">
            {BASIS_LABEL[group.basis]} · {group.entries.length}
          </h2>
          {group.entries.length ? (
            <table className="wa-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Basis</th>
                  <th>Since</th>
                  <th>Dwell</th>
                  <th>Bench leg</th>
                  <th />
                </tr>
              </thead>
              <tbody>{group.entries.map(entryRow)}</tbody>
            </table>
          ) : (
            <p>No item stands under this basis.</p>
          )}
        </section>
      ))}

      <section className="gc2-card" aria-label="Priced kit reads">
        <h2 className="wa-item-title">
          {fixture.kit.id} · {fixture.kit.label}
        </h2>
        <p>
          Kit membership: register rows whose system_or_kit is exactly{" "}
          <span className="gc2-mono">{fixture.kit.systemOrKit}</span> ({fixture.kit.memberIds.length} members).
        </p>
        <dl className="wa-kv">
          <div>
            <dt>Unadjusted read</dt>
            <dd>{kitReadText(unadjusted, false)}</dd>
          </div>
          <div>
            <dt>Bench-adjusted read</dt>
            <dd>{kitReadText(adjusted, true)}</dd>
          </div>
          <div>
            <dt>Adjustment inputs</dt>
            <dd>{ADJUSTMENT_INPUTS}</dd>
          </div>
          <div>
            <dt>Lines the adjustment falls on</dt>
            <dd className="gc2-mono">{diffLines.length ? diffLines.join(", ") : "none"}</dd>
          </div>
        </dl>
      </section>

      <section className="gc2-card" aria-label="Custody returns">
        <h2 className="wa-item-title">Custody returns</h2>
        {absentItems.length ? (
          absentItems.map((item) => {
            const row = fixture.custody.find((c) => c.itemId === item.itemId);
            return (
              <div key={item.itemId} className="wa-chip-row">
                <span>
                  <span className="gc2-mono">{item.itemId}</span> {item.itemName} · absent ·{" "}
                  {row ? `${row.id}, held by ${row.holder}, issued ${row.issuedOn}, due ${row.dueOn ?? "not stated"}, hand ${row.hand}` : ""}
                </span>
                <input
                  type="text"
                  aria-label={`Return condition for ${item.itemId}`}
                  placeholder="Return condition"
                  value={conditionDrafts[item.itemId] ?? ""}
                  onChange={(e) => setConditionDrafts((d) => ({ ...d, [item.itemId]: e.target.value }))}
                />
                <button
                  type="button"
                  className="gc2-btn"
                  onClick={() => {
                    const condition = (conditionDrafts[item.itemId] ?? "").trim();
                    if (condition) bench.returnItem(item.itemId, condition);
                  }}
                >
                  Return item
                </button>
              </div>
            );
          })
        ) : (
          <p>No item stands absent in this population.</p>
        )}
      </section>

      {opened ? (
        <section className="gc2-card" aria-label="Item standing">
          <h2 className="wa-item-title">
            Item <span className="gc2-mono">{opened.itemId}</span> {opened.itemName}
          </h2>
          <dl className="wa-kv">
            <div><dt>Part number</dt><dd className="gc2-mono">{opened.registerPartNumber ?? "not stated"}</dd></div>
            <div><dt>Basis class</dt><dd>{opened.provenance.basisClass} (items.basis_class)</dd></div>
            <div><dt>Verification status</dt><dd>{opened.provenance.verificationStatus} (items.verification_status)</dd></div>
            <div><dt>Settled by</dt><dd>{opened.provenance.settledBy}</dd></div>
            <div><dt>Source</dt><dd>{opened.provenance.sourceRef}</dd></div>
            <div><dt>Place</dt><dd>{opened.location ?? "no location stands in the register"}</dd></div>
            <div><dt>Required quantity</dt><dd>{opened.required === null ? "not stated" : opened.required}</dd></div>
            <div>
              <dt>Presence line</dt>
              <dd>{presenceOf(state, opened.itemId) === "absent" ? "Absent" : "Present-available"}</dd>
            </div>
            <div>
              <dt>Bench line</dt>
              <dd>
                {openedEntry
                  ? `Benched · ${BASIS_LABEL[openedEntry.basis]} · since ${openedEntry.since} · dwell ${openedEntry.dwell} days`
                  : state.exits[opened.itemId]
                    ? `Exited ${state.exits[opened.itemId].exitDate} on basis ${state.exits[opened.itemId].exitBasis} by ${state.exits[opened.itemId].author}; dwell closed at ${state.exits[opened.itemId].dwellClosed} days`
                    : "Not benched"}
              </dd>
            </div>
            <div><dt>Counted standing</dt><dd>{STANDING_LABEL[standingOf(state, opened.itemId)]}</dd></div>
          </dl>
          {fixture.custody.filter((c) => c.itemId === opened.itemId).map((row) => (
            <dl key={row.id} className="wa-kv">
              <div><dt>Custody row</dt><dd className="gc2-mono">{row.id}</dd></div>
              <div><dt>Holder</dt><dd>{row.holder}</dd></div>
              <div><dt>Hand</dt><dd>{row.hand}</dd></div>
              <div><dt>Issued</dt><dd>{row.issuedOn}</dd></div>
              <div><dt>Due</dt><dd>{row.dueOn ?? "not stated"}</dd></div>
              <div><dt>State</dt><dd>{row.state}</dd></div>
              <div><dt>Returned</dt><dd>{row.returnedOn ?? "not returned"}</dd></div>
              <div><dt>Return condition</dt><dd>{row.returnCondition ?? "not stated"}</dd></div>
            </dl>
          ))}
          <h3 className="wa-item-title">History</h3>
          {historyOf(state, opened.itemId).length ? (
            historyOf(state, opened.itemId).map((h, i) => (
              <p key={i}>{h.text}</p>
            ))
          ) : (
            <p>No recorded act stands in this item's history.</p>
          )}
          <div className="wa-chip-row">
            <input
              type="text"
              aria-label={`Disposition proposed for ${opened.itemId}`}
              placeholder="Disposition proposed"
              value={proposalDraft}
              onChange={(e) => setProposalDraft(e.target.value)}
            />
            <button
              type="button"
              className="gc2-btn"
              onClick={() => {
                const disposition = proposalDraft.trim();
                if (disposition) bench.proposeDisposition(opened.itemId, disposition);
              }}
            >
              Record disposition proposal
            </button>
            <span>{SF6_BOUND}</span>
            <button type="button" className="gc2-btn" onClick={() => setOpenItemId(null)}>
              Close item standing
            </button>
          </div>
        </section>
      ) : null}
    </div>
  );
}
