import { useEffect, useRef, useState } from "react";
import {
  Button,
  DataTable,
  EmptyStrip,
  Input,
  KeyValueTable,
  Modal,
  type DataTableColumn,
} from "../../ui";
import { useIdentify, type Row } from "../../core/ports";
import { cleanText } from "../../core/ports/facades/labels";

/** The platform's barcode capture surface, where it stands: the
 * BarcodeDetector over a getUserMedia video stream. Both halves
 * are feature-detected at the act; a platform serving neither
 * leaves the code-entry form as the scan entry's standing form. */
interface BarcodeDetectorLike {
  detect: (source: HTMLVideoElement) => Promise<Array<{ rawValue?: string }>>;
}
type BarcodeDetectorCtor = new (options?: { formats?: string[] }) => BarcodeDetectorLike;

function barcodeDetectorCtor(): BarcodeDetectorCtor | null {
  if (typeof window === "undefined") return null;
  const ctor = (window as unknown as { BarcodeDetector?: BarcodeDetectorCtor }).BarcodeDetector;
  return typeof ctor === "function" ? ctor : null;
}

function cameraServed(): boolean {
  return (
    barcodeDetectorCtor() !== null &&
    typeof navigator !== "undefined" &&
    Boolean(navigator.mediaDevices?.getUserMedia)
  );
}

/** The scan entry (SN-10): a camera capture entry where the
 * platform serves it, with the code-entry form standing as its
 * fallback act in the same flow. A captured or entered code
 * resolves through the Identify search in the same act, so the
 * match lands on the candidate list and from there into the
 * item's place and the open session, as the standing flow
 * carries it. */
function ScanEntry({ onCode }: { onCode: (code: string) => void }) {
  const [code, setCode] = useState("");
  const [scanning, setScanning] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<number>(0);
  const served = cameraServed();

  const stopScan = () => {
    window.clearInterval(timerRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setScanning(false);
  };

  useEffect(() => stopScan, []);

  const startScan = async () => {
    const ctor = barcodeDetectorCtor();
    if (!ctor || !navigator.mediaDevices?.getUserMedia) {
      setNote("Camera scanning is not served on this device. Use the code entry below.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      streamRef.current = stream;
      setScanning(true);
      setNote(null);
      const video = videoRef.current;
      if (video) {
        video.srcObject = stream;
        await video.play();
      }
      const detector = new ctor();
      timerRef.current = window.setInterval(() => {
        const v = videoRef.current;
        if (!v) return;
        void detector
          .detect(v)
          .then((codes) => {
            const value = codes.find((c) => c.rawValue)?.rawValue;
            if (!value) return;
            stopScan();
            setCode(value);
            onCode(value);
          })
          .catch(() => {});
      }, 400);
    } catch {
      stopScan();
      setNote("The camera did not open. Use the code entry below.");
    }
  };

  const useCode = () => {
    const value = code.trim();
    if (!value) return;
    onCode(value);
  };

  return (
    <section aria-label="Scan">
      <h3 className="ui-section-title">Scan</h3>
      <div className="ui-form-row">
        {served ? (
          scanning ? (
            <Button variant="secondary" onClick={stopScan}>
              Stop scan
            </Button>
          ) : (
            <Button variant="secondary" onClick={() => void startScan()}>
              Scan with camera
            </Button>
          )
        ) : (
          <span className="ui-muted">
            Camera scanning is not served on this device. Use the code entry.
          </span>
        )}
      </div>
      {scanning && (
        <video ref={videoRef} muted playsInline data-testid="identify-scan-video" aria-label="Camera scan view" />
      )}
      <div className="ui-form-row">
        <Input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Code"
          aria-label="Scanned or printed code"
          onKeyDown={(e) => {
            if (e.key === "Enter") useCode();
          }}
        />
        <Button variant="primary" onClick={useCode}>
          Use code
        </Button>
      </div>
      {note && (
        <p role="status" className="ui-muted">
          {note}
        </p>
      )}
    </section>
  );
}

function candidatePart(c: Row) {
  const part = cleanText(c.part_number);
  return part ? <code>{part}</code> : "";
}

function candidateNsn(c: Row) {
  const nsn = cleanText(c.nsn);
  return nsn ? <code>{nsn}</code> : "";
}

function candidateBasis(c: Row): string {
  return cleanText(c.basis_label);
}

export interface IdentifyActs {
  onOpenPlace?: (locationId: string) => void;
  onJoinSession?: (sessionId: string) => void;
  onOpenPlate?: (plateId: string, itemId?: string) => void;
}

/** The identify composition: one fragment entry, the candidate table,
 * and the chosen record. It renders undocked as the Find surface and
 * docked as the shell's Identify sheet; the composition is one. */
export function IdentifyBody({ onOpenPlace, onJoinSession, onOpenPlate }: IdentifyActs = {}) {
  const id = useIdentify();
  if (!id.ready) return <EmptyStrip message="Import a records pack to open Identify." />;

  const columns: DataTableColumn<Row>[] = [
    {
      key: "name",
      header: "Candidate",
      priority: true,
      cell: (c) => String(c.canonical_name || c.name_as_written),
    },
    { key: "part", header: "Part number", priority: true, cell: candidatePart },
    { key: "nsn", header: "NSN", priority: true, cell: candidateNsn },
    { key: "basis", header: "Basis", cell: candidateBasis },
  ];

  return (
    <div className="ui-view">
      <div className="ui-form-row">
        <Input
          value={id.fragment}
          onChange={(e) => id.setFragment(e.target.value)}
          placeholder="Fragment"
          aria-label="Fragment"
          onKeyDown={(e) => {
            if (e.key === "Enter") id.search();
          }}
        />
        <Button variant="primary" onClick={id.search}>
          Search the register
        </Button>
      </div>
      <ScanEntry onCode={id.searchCode} />
      {id.candidates !== null && (
        <>
          <h3 className="ui-section-title">Candidates: {id.candidates.length}</h3>
          <DataTable
            columns={columns}
            rows={id.candidates}
            rowKey={(c) => String(c.id)}
            selectedKey={id.chosen ? String(id.chosen.id) : null}
            onSelect={(c) => id.selectCandidate(c)}
            emptyMessage="No candidate"
            ariaLabel="Identify candidates"
          />
        </>
      )}
      {id.chosen && (
        <section aria-label="Identified item">
          <h3 className="ui-section-title">
            {String(id.chosen.canonical_name || id.chosen.name_as_written)}
          </h3>
          <KeyValueTable
            rows={[
              { label: "Register ID", value: String(id.chosen.id) },
              { label: "Location", value: id.chosenLocationName ?? "Unlocated" },
              ...(id.chosen.qty_on_hand_num !== null && id.chosen.qty_on_hand_num !== undefined
                ? [{ label: "On hand", value: String(id.chosen.qty_on_hand_num) }]
                : []),
            ]}
          />
          {(onOpenPlace && id.chosenLocationId) ||
          (onJoinSession && id.chosenOpenSessionId) ||
          (onOpenPlate && id.chosenPlateId) ? (
            <div className="ui-form-row">
              {onOpenPlace && id.chosenLocationId && (
                <Button size="compact" onClick={() => onOpenPlace(id.chosenLocationId!)}>
                  Open in Place
                </Button>
              )}
              {onOpenPlate && id.chosenPlateId && (
                <Button
                  size="compact"
                  onClick={() => onOpenPlate(id.chosenPlateId!, String(id.chosen!.id))}
                >
                  Open on its plate{id.chosenPlateCallout ? `, callout ${id.chosenPlateCallout}` : ""}
                </Button>
              )}
              {onJoinSession && id.chosenOpenSessionId && (
                <Button size="compact" onClick={() => onJoinSession(id.chosenOpenSessionId!)}>
                  Join the open session
                </Button>
              )}
            </div>
          ) : null}
        </section>
      )}
    </div>
  );
}

export function Identify({ onOpenPlace, onJoinSession, onOpenPlate }: IdentifyActs = {}) {
  return (
    <div className="ui-view">
      <div className="ui-view-head">
        <h2 className="ui-view-title">Identify</h2>
        <span className="ui-view-sub">Name this thing from a fragment</span>
      </div>
      <IdentifyBody onOpenPlace={onOpenPlace} onJoinSession={onJoinSession} onOpenPlate={onOpenPlate} />
    </div>
  );
}

export interface IdentifySheetProps {
  open: boolean;
  onClose: () => void;
  onOpenPlace?: (locationId: string) => void;
  onJoinSession?: (sessionId: string) => void;
  onOpenPlate?: (plateId: string, itemId?: string) => void;
}

export function IdentifySheet({ open, onClose, onOpenPlace, onJoinSession, onOpenPlate }: IdentifySheetProps) {
  return (
    <Modal open={open} onClose={onClose} title="Identify">
      <IdentifyBody
        onOpenPlace={
          onOpenPlace
            ? (locationId) => {
                onClose();
                onOpenPlace(locationId);
              }
            : undefined
        }
        onJoinSession={
          onJoinSession
            ? (sessionId) => {
                onClose();
                onJoinSession(sessionId);
              }
            : undefined
        }
        onOpenPlate={
          onOpenPlate
            ? (plateId, itemId) => {
                onClose();
                onOpenPlate(plateId, itemId);
              }
            : undefined
        }
      />
    </Modal>
  );
}
