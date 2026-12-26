import { IoWorkspacePanel } from "./io/IoWorkspacePanel";

export interface DataProps {
  operator: string;
}

/**
 * Data: the destination standing over the round-trip workspace.
 * Its standings are the panel's own (Import, Grid, Print, Export,
 * Log); the Print standing carries the count sheet and, since the
 * print-studio route retired, the shadow board checklist and the
 * QR label grid (loss L2's home, as the consolidation design
 * states it).
 */
export function Data({ operator }: DataProps) {
  return (
    <div className="ui-view" data-testid="data-surface">
      <div className="ui-view-head">
        <h2 className="ui-view-title">Data</h2>
      </div>
      <IoWorkspacePanel operator={operator} />
    </div>
  );
}
