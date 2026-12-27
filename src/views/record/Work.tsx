import { EmptyStrip, SectionTabs } from "../../ui";
import { usePacks, type ViewKey } from "../../core/ports";
import { Sessions } from "./Sessions";
import { Custody } from "../handoff/Custody";
import { Triage } from "../handoff/Triage";

export type WorkStanding = "count" | "custody" | "triage";

const STANDING_VIEWS: Record<WorkStanding, ViewKey> = {
  count: "sessions",
  custody: "custody",
  triage: "triage",
};

interface Props {
  standing: WorkStanding;
  operator: string;
  selectedSessionId: string | null;
  onSelectSession: (id: string | null) => void;
  onNavigate: (view: ViewKey, param?: string | null) => void;
}

/**
 * Work: the destination standing over the count workspace, the
 * custody desk, and the triage inbox. Under the owner's count
 * fold (2026-12-26), Sessions stands as the destination's first
 * standing under its work name, Count; Custody and Triage stand
 * beside it. Each standing keeps its own hash (sessions, custody,
 * triage) so deep links land inside the destination, and each
 * standing's body stands bare under the destination's head, its
 * own sections and controls standing as they are.
 */
export function Work({ standing, operator, selectedSessionId, onSelectSession, onNavigate }: Props) {
  const packs = usePacks();
  if (!packs.ready) {
    // The one no-pack form: the destination head and the honest
    // absence line, no standings bar standing over an empty state
    // (the Register's form, RP-388).
    return (
      <div className="ui-view" data-testid="work-surface">
        <div className="ui-view-head">
          <h2 className="ui-view-title">Work</h2>
        </div>
        <EmptyStrip message="Import a records pack to open Work." />
      </div>
    );
  }
  return (
    <div className="ui-view" data-testid="work-surface">
      <div className="ui-view-head">
        <h2 className="ui-view-title">Work</h2>
      </div>
      <SectionTabs
        ariaLabel="Work standings"
        tabs={[
          { id: "count", label: "Count" },
          { id: "custody", label: "Custody" },
          { id: "triage", label: "Triage" },
        ]}
        activeId={standing}
        onSelect={(id) => onNavigate(STANDING_VIEWS[id as WorkStanding])}
      />
      {standing === "count" && (
        <Sessions bare operator={operator} selectedSessionId={selectedSessionId} onSelectSession={onSelectSession} />
      )}
      {standing === "custody" && <Custody bare />}
      {standing === "triage" && <Triage bare onNavigate={onNavigate} />}
    </div>
  );
}
