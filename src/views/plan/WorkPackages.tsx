import { WorkPackagesPanel } from "./WorkPackagesPanel";
import type { MmpTask } from "../../core/ports/facades/mmp";
import type { ViewKey } from "../../core/ports";

export interface WorkPackagesProps {
  packId: string | null;
  refDate: string;
  existingMmpTasks: MmpTask[];
  onSpawnMmpTasks: (tasks: MmpTask[]) => void;
  onNavigate: (view: ViewKey, param?: string | null) => void;
}

/** Work Pkgs: the work package surface over the shell-owned MMP task
 * record; run spawns land on the MMP board. */
export function WorkPackages({ packId, refDate, existingMmpTasks, onSpawnMmpTasks, onNavigate }: WorkPackagesProps) {
  return (
    <div className="ui-view">
      <div className="ui-view-head">
        <h2 className="ui-view-title">Work Pkgs - Work Packages</h2>
      </div>
      <WorkPackagesPanel
        packId={packId}
        refDate={refDate}
        existingMmpTasks={existingMmpTasks}
        onSpawnMmpTasks={onSpawnMmpTasks}
        onZoomToNode={(nodeId) => onNavigate("place", nodeId)}
      />
    </div>
  );
}
