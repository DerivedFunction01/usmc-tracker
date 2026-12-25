import { useRef, useState } from "react";
import { Button, Field, FileTrigger, Input, Select } from "../../ui";
import {
  useCountSession,
  VARIANCE_REASON_CODES,
  VARIANCE_REASON_LABELS,
  type Row,
  type VarianceReasonCode,
} from "../../core/ports";

export function itemLabel(r: Row): string {
  return String(r.canonical_name || r.name_as_written || r.id);
}

interface CountWorkspaceProps {
  cs: ReturnType<typeof useCountSession>;
  sessionId: string;
  blind: boolean;
  operator: string;
  currentItemId: string | null;
  setCurrentItemId: (id: string | null) => void;
  setNote: (note: string) => void;
}

/** The count workspace of a standing session: scan-first capture
 * with its provisional line, the current line's act forms, and
 * the second-role review queue. Its capture form state stands
 * here, beside the forms it serves. */
export function CountWorkspace({
  cs,
  sessionId,
  blind,
  operator,
  currentItemId,
  setCurrentItemId,
  setNote,
}: CountWorkspaceProps) {
  const [scanArmed, setScanArmed] = useState(false);
  const [scanCode, setScanCode] = useState("");
  const [countQty, setCountQty] = useState("");
  const [damagedQty, setDamagedQty] = useState("");
  const [conditionCode, setConditionCode] = useState("");
  const [skipReason, setSkipReason] = useState<VarianceReasonCode>("count_error");
  const [provCode, setProvCode] = useState("");
  const [provQty, setProvQty] = useState("");
  const [evidence, setEvidence] = useState<{ itemId: string; assetId: string } | null>(null);
  const gesture = useRef(0);
  const fileRef = useRef<HTMLInputElement>(null);

  const lines = cs.lines;
  const standingOf = (itemId: string) => cs.lineStates.get(itemId);
  const current =
    lines.find((l) => String(l.item_id) === currentItemId) ??
    lines.find((l) => (standingOf(String(l.item_id))?.state ?? "uncounted") === "uncounted") ??
    null;
  const pendingReview = lines.filter(
    (l) => standingOf(String(l.item_id))?.state === "pending_review"
  );

  const nextKey = (kind: string, itemId: string) =>
    `${sessionId}:${itemId}:${kind}:${(gesture.current += 1)}`;

  const runAct = (
    itemId: string,
    input: Parameters<typeof cs.recordAct>[2],
    done: string
  ) => {
    if (!sessionId) return;
    try {
      const result = cs.recordAct(sessionId, itemId, input);
      setNote(result.replayed ? "That act already stands; nothing was appended twice" : done);
      setCountQty("");
      setDamagedQty("");
      setConditionCode("");
      setEvidence(null);
      setCurrentItemId(null);
      if (result.recountSessionId) {
        setNote(`Recount session ${result.recountSessionId} opened for the line`);
      }
    } catch (err) {
      setNote(err instanceof Error ? err.message : String(err));
    }
  };

  const evidenceFor = (itemId: string) =>
    evidence && evidence.itemId === itemId ? evidence.assetId : null;

  const submitScan = () => {
    const code = scanCode.trim();
    if (!code || !sessionId) return;
    const lineHit = lines.find(
      (l) =>
        String(l.item_id) === code ||
        String(l.part_number ?? "") === code ||
        String(l.nsn ?? "") === code
    );
    if (lineHit) {
      setCurrentItemId(String(lineHit.item_id));
      setNote(`Scanned to line ${String(lineHit.position)}: ${itemLabel(lineHit)}`);
      setScanCode("");
      return;
    }
    const registerHit = cs.items.find(
      (i) => String(i.id) === code || String(i.part_number ?? "") === code
    );
    if (registerHit) {
      try {
        cs.addUnexpected(sessionId, String(registerHit.id));
        setCurrentItemId(String(registerHit.id));
        setNote(`${itemLabel(registerHit)} added as an unexpected line; record its count`);
      } catch (err) {
        setNote(err instanceof Error ? err.message : String(err));
      }
      setScanCode("");
      return;
    }
    setProvCode(code);
    setNote("No register record carries that code; enter it as a provisional found line");
    setScanCode("");
  };

  return (
    <>
      {cs.sessionOpen && (
        <div className="ui-form-row">
          <Button
            variant={scanArmed ? "primary" : "default"}
            onClick={() => setScanArmed((v) => !v)}
          >
            {scanArmed ? "Scan mode armed" : "Arm scan mode"}
          </Button>
          {scanArmed && (
            <>
              <Field label="Scan or type a code">
                <Input
                  value={scanCode}
                  onChange={(e) => setScanCode(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") submitScan();
                  }}
                />
              </Field>
              <Button onClick={submitScan}>Land scan</Button>
            </>
          )}
        </div>
      )}

      {cs.sessionOpen && provCode && (
        <div className="ui-form-row">
          <Field label={`Provisional found line for ${provCode}`}>
            <Input
              value={provQty}
              onChange={(e) => setProvQty(e.target.value)}
              inputMode="numeric"
              placeholder="Quantity found"
            />
          </Field>
          <Button
            onClick={() => {
              if (!(Number(provQty) > 0)) {
                setNote("A provisional line names the quantity found");
                return;
              }
              try {
                cs.addProvisional(
                  sessionId, provCode, Number(provQty), operator || "operator",
                  nextKey("provisional", provCode)
                );
                setNote(`Provisional line entered for ${provCode}`);
                setProvCode("");
                setProvQty("");
              } catch (err) {
                setNote(err instanceof Error ? err.message : String(err));
              }
            }}
          >
            Enter provisional line
          </Button>
          <Button onClick={() => setProvCode("")}>Discard</Button>
        </div>
      )}

      {cs.sessionOpen && current && (
        <section aria-label="Current line" className="ui-session-current">
          <h4 className="ui-section-title">
            Line {String(current.position)}: {itemLabel(current)}
          </h4>
          <p className="ui-muted">
            {standingOf(String(current.item_id))?.stateLabel ?? "Uncounted"}
            {!blind && (
              <>
                {" "}
                Expected{" "}
                {current.expected_qty === null ? "not stated" : String(current.expected_qty)}
              </>
            )}
            {standingOf(String(current.item_id))?.damagedQty != null && (
              <>
                {" "}
                Damaged {String(standingOf(String(current.item_id))?.damagedQty)} (
                {String(standingOf(String(current.item_id))?.conditionCode ?? "")})
              </>
            )}
          </p>
          <div className="ui-form-row">
            {!blind && current.expected_qty !== null && (
              <Button
                variant="primary"
                onClick={() =>
                  runAct(
                    String(current.item_id),
                    {
                      kind: "confirm",
                      actor: operator || "operator",
                      idempotencyKey: nextKey("confirm", String(current.item_id)),
                      evidenceAssetId: evidenceFor(String(current.item_id)),
                    },
                    `Line confirmed at ${String(current.expected_qty)}`
                  )
                }
              >
                Confirm {String(current.expected_qty)}
              </Button>
            )}
            <Field label="Counted quantity">
              <Input
                value={countQty}
                onChange={(e) => setCountQty(e.target.value)}
                inputMode="numeric"
                size={6}
              />
            </Field>
            <Button
              onClick={() => {
                if (countQty.trim() === "" || !(Number(countQty) >= 0)) {
                  setNote("A count act names the quantity counted");
                  return;
                }
                runAct(
                  String(current.item_id),
                  {
                    kind: "count",
                    actor: operator || "operator",
                    countedQty: Number(countQty),
                    idempotencyKey: nextKey("count", String(current.item_id)),
                    evidenceAssetId: evidenceFor(String(current.item_id)),
                  },
                  "Count recorded"
                );
              }}
            >
              Record count
            </Button>
            <Button
              onClick={() =>
                runAct(
                  String(current.item_id),
                  {
                    kind: "missing",
                    actor: operator || "operator",
                    idempotencyKey: nextKey("missing", String(current.item_id)),
                    evidenceAssetId: evidenceFor(String(current.item_id)),
                  },
                  "Line recorded as not found"
                )
              }
            >
              Not found
            </Button>
          </div>
          <div className="ui-form-row">
            <Field label="Damaged quantity">
              <Input
                value={damagedQty}
                onChange={(e) => setDamagedQty(e.target.value)}
                inputMode="numeric"
                size={6}
              />
            </Field>
            <Field label="Condition">
              <Input
                value={conditionCode}
                onChange={(e) => setConditionCode(e.target.value)}
                placeholder="Condition code"
              />
            </Field>
            <Button
              onClick={() => {
                if (countQty.trim() === "" || damagedQty.trim() === "" || !conditionCode.trim()) {
                  setNote("A damaged act names the counted quantity, the damaged quantity, and its condition");
                  return;
                }
                runAct(
                  String(current.item_id),
                  {
                    kind: "damaged",
                    actor: operator || "operator",
                    countedQty: Number(countQty),
                    damagedQty: Number(damagedQty),
                    conditionCode: conditionCode.trim(),
                    idempotencyKey: nextKey("damaged", String(current.item_id)),
                    evidenceAssetId: evidenceFor(String(current.item_id)),
                  },
                  "Damaged split recorded"
                );
              }}
            >
              Record damaged split
            </Button>
            <Field label="Skip reason">
              <Select
                label="Skip reason"
                value={skipReason}
                onChange={(val) => setSkipReason(val as VarianceReasonCode)}
                options={VARIANCE_REASON_CODES.map((c) => ({
                  value: c,
                  label: VARIANCE_REASON_LABELS[c],
                }))}
              />
            </Field>
            <Button
              onClick={() =>
                runAct(
                  String(current.item_id),
                  {
                    kind: "skip",
                    actor: operator || "operator",
                    reasonCode: skipReason,
                    idempotencyKey: nextKey("skip", String(current.item_id)),
                  },
                  "Line skipped with its reason"
                )
              }
            >
              Skip line
            </Button>
            <FileTrigger
              ref={fileRef}
              accept="image/*"
              size="compact"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                e.target.value = "";
                if (!file) return;
                try {
                  const assetId = await cs.attachEvidence(
                    String(current.item_id), file, `Count evidence, session ${sessionId}`
                  );
                  setEvidence({ itemId: String(current.item_id), assetId });
                  setNote(`Photo evidence attached as ${assetId}; it rides the line's next act`);
                } catch (err) {
                  setNote(err instanceof Error ? err.message : String(err));
                }
              }}
            >
              Attach photo evidence
            </FileTrigger>
          </div>
        </section>
      )}

      {cs.sessionOpen && pendingReview.length > 0 && (
        <section aria-label="Lines pending review">
          <h4 className="ui-section-title">Pending review</h4>
          <p className="ui-muted">
            Review is a second role's act: the counter cannot review their own count.
          </p>
          {pendingReview.map((line) => (
            <div key={String(line.item_id)} className="ui-form-row">
              <span>
                {itemLabel(line)}: counted {String(line.counted_qty ?? "")}, expected{" "}
                {line.expected_qty === null ? "not stated" : String(line.expected_qty)}
              </span>
              {(["approve", "reject", "recount"] as const).map((kind) => (
                <Button
                  key={kind}
                  onClick={() =>
                    runAct(
                      String(line.item_id),
                      {
                        kind,
                        actor: operator || "operator",
                        idempotencyKey: nextKey(kind, String(line.item_id)),
                      },
                      `Line ${kind === "approve" ? "approved" : kind === "reject" ? "rejected" : "sent to recount"}`
                    )
                  }
                >
                  {kind === "approve" ? "Approve" : kind === "reject" ? "Reject" : "Recount"}
                </Button>
              ))}
            </div>
          ))}
        </section>
      )}
    </>
  );
}
