/** T13 Scan-to-Run (#/scan): the scanned item is the surface,
 * re-landed on GC4's layer in the round 12 lane L12.6 form.
 *
 * A session opens onto the code entry and nothing else; a
 * held code (register key, etched control number, or part
 * number) opens its item whole in 1 act — its record, its
 * standing and custody as served, its open work standing,
 * and the act of opening work on it, pre-identified. An
 * unpaired code stands at the fork, with exactly its two
 * arms. Work standing derives from the procedure record's
 * own step acts; completion is gated on the required field;
 * the part is consumed inline; the closed work reads back
 * at the item's next opening from the persisted record.
 *
 * Bounds on the face, in the backlog's terms: CB-SF2
 * (decision acts not served; IO-21 — no register record is
 * minted by either fork arm), with D1 (the attach arm stands
 * as persisted capture through the sanctioned path, not as a
 * served act) and D2 (the Motor Transport etched control
 * number equals its register key) restated on the face in
 * their accepted forms rather than resolved silently.
 *
 * Every record write goes through the persistence contract's
 * sanctioned path (the scan port persists via
 * saveThroughAdapter); no side store is written. */
import { useState } from "react";
import { useScan } from "../../../core/ports";
import {
  COVERAGE,
  D1_BOUND,
  D2_BOUND,
  FORK_ARMS,
  MAINTAINER,
  REQUIRED_FIELD,
  SERVED_ZEROS,
  SF2_BOUND,
  WORK_STANDING_LABEL,
  attachmentOn,
  closedWorkOf,
  duplicateNamed,
  historyOf,
  itemOf,
  resolveCode,
  workStanding,
  type ScanItem,
} from "../../../core/scan/scan";

type Opened = { kind: "item"; itemId: string } | { kind: "fork"; code: string } | null;

export function ScanView() {
  const scan = useScan();
  const { state } = scan;
  const fixture = state.fixture;
  const [codeDraft, setCodeDraft] = useState("");
  const [opened, setOpened] = useState<Opened>(null);
  const [targetDraft, setTargetDraft] = useState("");
  const [captureName, setCaptureName] = useState("");
  const [capturePlace, setCapturePlace] = useState("");
  const [quantityDraft, setQuantityDraft] = useState("2");
  const [countDraft, setCountDraft] = useState("");

  const openedItem: ScanItem | null =
    opened?.kind === "item" ? itemOf(fixture, opened.itemId) : null;
  const forkCode = opened?.kind === "fork" ? opened.code : null;
  const namedDuplicate = forkCode ? duplicateNamed(state, targetDraft) : null;
  const forkCapture = forkCode ? state.captures.find((c) => c.code === forkCode) : undefined;

  const submitCode = () => {
    const res = resolveCode(state, codeDraft);
    if (res.kind === "item") setOpened({ kind: "item", itemId: res.item.itemId });
    else if (res.kind === "fork") setOpened({ kind: "fork", code: res.code });
  };

  const work = openedItem ? state.work[openedItem.itemId] : undefined;
  const workOpen = work && !work.closed ? work : null;
  const closedWorks = openedItem ? closedWorkOf(state, openedItem.itemId) : [];
  const attachment = openedItem ? attachmentOn(state, openedItem.itemId) : null;
  const procedure = fixture.procedure.itemId === openedItem?.itemId ? fixture.procedure : null;

  return (
    <div className="wa-stack">
      <div className="wa-header-bar">
        <div>
          <h1 className="wa-title">Scan-to-Run</h1>
          <div className="wa-sub">
            The item's own code is the entry: key or wedge-scan the code at the gear and
            stand in the item's work, its identity already certain.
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
              className={`gc2-btn ${scan.population === pop ? "wa-btn-active" : ""}`}
              onClick={() => {
                scan.setPopulation(pop);
                setOpened(null);
                setCodeDraft("");
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {scan.notice ? <p className="wa-toast gc2-mono">{scan.notice}</p> : null}

      {!opened ? (
        <section className="gc2-card" aria-label="Code entry">
          <h2 className="wa-item-title">Code entry</h2>
          <p>{fixture.composition}</p>
          <p>{COVERAGE}</p>
          <p>{SERVED_ZEROS}</p>
          <div className="wa-chip-row">
            <input
              type="text"
              aria-label="Item code"
              placeholder="Register key, etched control number, or part number"
              value={codeDraft}
              onChange={(e) => setCodeDraft(e.target.value)}
            />
            <button type="button" className="gc2-btn" onClick={submitCode}>
              Open item
            </button>
            <span>Acting persona: {MAINTAINER}</span>
          </div>
        </section>
      ) : null}

      {forkCode ? (
        <section className="gc2-card" aria-label="Unpaired code fork">
          <h2 className="wa-item-title">
            Unpaired code <span className="gc2-mono">{forkCode}</span>
          </h2>
          <p>
            No register row holds this code under any code kind. The fork stands with
            exactly two arms, and nothing else can be done with this code until the
            fork is taken: {FORK_ARMS[0]}; {FORK_ARMS[1]}.
          </p>
          <p>{D1_BOUND}</p>
          <p>{SF2_BOUND}</p>
          <h3 className="wa-item-title">Attach arm</h3>
          <div className="wa-chip-row">
            <input
              type="text"
              aria-label="Existing item's code"
              placeholder="Existing item's code"
              value={targetDraft}
              onChange={(e) => setTargetDraft(e.target.value)}
            />
          </div>
          {namedDuplicate ? (
            <p>
              Duplicate named before the act: <span className="gc2-mono">{namedDuplicate.itemId}</span>{" "}
              {namedDuplicate.itemName} · part{" "}
              <span className="gc2-mono">{namedDuplicate.registerPartNumber ?? "not stated"}</span> ·
              place <span className="gc2-mono">{namedDuplicate.locationId ?? "not stated"}</span> (
              {namedDuplicate.locationName ?? "not stated"}). Attaching {forkCode} defends
              against a second register identity standing under this item's codes.
            </p>
          ) : null}
          <div className="wa-chip-row">
            <button
              type="button"
              className="gc2-btn"
              onClick={() => {
                if (namedDuplicate) {
                  scan.attachCode(forkCode, targetDraft);
                  setOpened({ kind: "item", itemId: namedDuplicate.itemId });
                  setTargetDraft("");
                }
              }}
            >
              Attach code
            </button>
          </div>
          <h3 className="wa-item-title">Found-item capture arm</h3>
          {forkCapture ? (
            <p>
              Capture standing: <span className="gc2-mono">{forkCapture.code}</span> —{" "}
              {forkCapture.name}, place as written: {forkCapture.place}, recorded{" "}
              {forkCapture.date} by {forkCapture.author}. The capture stands as a proposal
              against the register; no register record stands minted (IO-21).
            </p>
          ) : (
            <div className="wa-chip-row">
              <input
                type="text"
                aria-label="Found item name as written"
                placeholder="Name as written"
                value={captureName}
                onChange={(e) => setCaptureName(e.target.value)}
              />
              <input
                type="text"
                aria-label="Found item place as written"
                placeholder="Place as written"
                value={capturePlace}
                onChange={(e) => setCapturePlace(e.target.value)}
              />
              <button
                type="button"
                className="gc2-btn"
                onClick={() => {
                  if (captureName.trim() && capturePlace.trim()) {
                    scan.captureFoundItem(forkCode, captureName, capturePlace);
                  }
                }}
              >
                Record found-item capture
              </button>
            </div>
          )}
          <div className="wa-chip-row">
            <button type="button" className="gc2-btn" onClick={() => setOpened(null)}>
              Close fork
            </button>
          </div>
        </section>
      ) : null}

      {openedItem ? (
        <section className="gc2-card" aria-label="Item face">
          <h2 className="wa-item-title">
            Item <span className="gc2-mono">{openedItem.itemId}</span> {openedItem.itemName}
          </h2>
          <dl className="wa-kv">
            <div><dt>Identity (register key)</dt><dd className="gc2-mono">{openedItem.itemId}</dd></div>
            <div>
              <dt>Etched control number (a code)</dt>
              <dd className="gc2-mono">{openedItem.etchedControlNumber ?? "not stated"}</dd>
            </div>
            <div><dt>Part number</dt><dd className="gc2-mono">{openedItem.registerPartNumber ?? "not stated"}</dd></div>
            <div><dt>NSN</dt><dd className="gc2-mono">{openedItem.nsn ?? "not stated"}</dd></div>
            <div>
              <dt>Place</dt>
              <dd>
                <span className="gc2-mono">{openedItem.locationId ?? "not stated"}</span>
                {openedItem.locationName ? ` · ${openedItem.locationName}` : ""}
              </dd>
            </div>
            <div><dt>Required quantity</dt><dd>{openedItem.required === null ? "not stated" : openedItem.required}</dd></div>
            <div><dt>Item standing</dt><dd>{openedItem.standing ?? "not stated"}</dd></div>
            <div><dt>Custody</dt><dd>not stated</dd></div>
            <div><dt>Served open work</dt><dd>none</dd></div>
            <div><dt>Basis class</dt><dd>{openedItem.provenance.basisClass} (items.basis_class)</dd></div>
            <div><dt>Verification status</dt><dd>{openedItem.provenance.verificationStatus} (items.verification_status)</dd></div>
            <div><dt>Settled by</dt><dd>{openedItem.provenance.settledBy}</dd></div>
            <div><dt>Source</dt><dd>{openedItem.provenance.sourceRef}</dd></div>
            {attachment ? (
              <div>
                <dt>Attached code</dt>
                <dd>
                  <span className="gc2-mono">{attachment.code}</span>, attached {attachment.date} by{" "}
                  {attachment.author}: a working-state attachment standing in this surface's
                  persisted record (D1), not a served register act; no register record is
                  created or altered.
                </dd>
              </div>
            ) : null}
          </dl>
          <p>{SF2_BOUND}</p>
          <p>{D1_BOUND}</p>
          <p>{D2_BOUND}</p>

          {procedure ? (
            <div>
              <h3 className="wa-item-title">
                Work panel · <span className="gc2-mono">{procedure.id}</span>
              </h3>
              <dl className="wa-kv">
                <div><dt>Procedure reference</dt><dd>{procedure.reference ?? "not stated"}</dd></div>
                <div><dt>Composition source</dt><dd>{procedure.compositionSource}</dd></div>
                <div>
                  <dt>Work standing</dt>
                  <dd>{work ? WORK_STANDING_LABEL[workStanding(work)] : "No work stands open"}</dd>
                </div>
              </dl>
              <table className="wa-table">
                <thead>
                  <tr>
                    <th>Step</th>
                    <th>Requirement</th>
                    <th>Standing</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {procedure.steps.map((step) => {
                    const standing =
                      step.kind === "inspection"
                        ? work?.inspectionActed
                          ? "Acted"
                          : "Unacted"
                        : step.kind === "part"
                          ? work?.consumption
                            ? `Acted: ${work.consumption.partItemId} at quantity ${work.consumption.quantity}, from ${work.consumption.placeId ?? "not stated"}`
                            : "Unacted"
                          : work?.finalCount !== null && work?.finalCount !== undefined
                            ? `Acted: ${work.finalCount}`
                            : "Unacted";
                    return (
                      <tr key={step.n}>
                        <td>{step.n}</td>
                        <td>
                          {step.label}
                          {step.kind === "part"
                            ? ` · place ${step.partPlaceId ?? "not stated"} (${step.partPlaceName ?? "not stated"})`
                            : ""}
                          {step.required ? ` · field ${step.field ?? ""} stands required` : ""}
                        </td>
                        <td>{standing}</td>
                        <td>
                          {workOpen && step.kind === "inspection" ? (
                            <button type="button" className="gc2-btn" onClick={() => scan.actInspection(openedItem.itemId)}>
                              Record inspection check
                            </button>
                          ) : null}
                          {workOpen && step.kind === "part" ? (
                            <span className="wa-chip-row">
                              <input
                                type="text"
                                aria-label="Consumption quantity"
                                value={quantityDraft}
                                onChange={(e) => setQuantityDraft(e.target.value)}
                              />
                              <button
                                type="button"
                                className="gc2-btn"
                                onClick={() => {
                                  const q = Number(quantityDraft);
                                  if (Number.isFinite(q) && q > 0) scan.consumePartInline(openedItem.itemId, q);
                                }}
                              >
                                Consume part inline
                              </button>
                            </span>
                          ) : null}
                          {workOpen && step.kind === "number" ? (
                            <span className="wa-chip-row">
                              <input
                                type="text"
                                aria-label={REQUIRED_FIELD}
                                placeholder={REQUIRED_FIELD}
                                value={countDraft}
                                onChange={(e) => setCountDraft(e.target.value)}
                              />
                              <button
                                type="button"
                                className="gc2-btn"
                                onClick={() => {
                                  const v = Number(countDraft);
                                  if (countDraft.trim() && Number.isFinite(v)) scan.recordFinalCount(openedItem.itemId, v);
                                }}
                              >
                                Record final count
                              </button>
                            </span>
                          ) : null}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              <div className="wa-chip-row">
                {!workOpen ? (
                  <button type="button" className="gc2-btn" onClick={() => scan.openWork(openedItem.itemId)}>
                    Open work
                  </button>
                ) : null}
                {workOpen ? (
                  <button type="button" className="gc2-btn" onClick={() => scan.completeWork(openedItem.itemId)}>
                    Complete work
                  </button>
                ) : null}
              </div>
            </div>
          ) : (
            <p>No fixture procedure stands over this item; the population's fixture procedure stands over {fixture.procedure.itemId}.</p>
          )}

          <h3 className="wa-item-title">Closed work, read at this opening</h3>
          {closedWorks.length ? (
            closedWorks.map((entry) => (
              <p key={entry.workId}>
                <span className="gc2-mono">{entry.workId}</span> under {entry.procedureId}, closed{" "}
                {entry.closedOn} by {entry.author}: {REQUIRED_FIELD}{" "}
                {entry.finalCount ?? "not stated"}
                {entry.consumption
                  ? `; part ${entry.consumption.partItemId} consumed at quantity ${entry.consumption.quantity}, from ${entry.consumption.placeId ?? "not stated"} (${entry.consumption.placeName ?? "not stated"}), standing on this item's record`
                  : ""}
                .
              </p>
            ))
          ) : (
            <p>No closed work stands in this item's history.</p>
          )}

          <h3 className="wa-item-title">History</h3>
          {historyOf(state, openedItem.itemId).length ? (
            historyOf(state, openedItem.itemId).map((h, i) => <p key={i}>{h.text}</p>)
          ) : (
            <p>No recorded act stands in this item's history.</p>
          )}
          <div className="wa-chip-row">
            <button type="button" className="gc2-btn" onClick={() => setOpened(null)}>
              Close item
            </button>
          </div>
        </section>
      ) : null}
    </div>
  );
}
