import { IoWorkspacePanel } from "./io/IoWorkspacePanel";

export interface IoWorkspaceProps {
  operator: string;
}

/** I/O: the round-trip workspace (paste, grid, print sheet, exports,
 * audit) in its standing panel form over the io facades. */
export function IoWorkspace({ operator }: IoWorkspaceProps) {
  return (
    <div className="ui-view">
      <div className="ui-view-head">
        <h2 className="ui-view-title">I/O Round-Trip</h2>
      </div>
      <IoWorkspacePanel operator={operator} />
    </div>
  );
}
