import { SectionTabs } from "../../ui";
import type { ViewKey } from "../../core/ports";
import type { MmpTask } from "../../core/ports/facades/mmp";
import { Mmp } from "./Mmp";
import { WorkPackagesPanel } from "./WorkPackagesPanel";
import { ChecklistsPanel } from "./ChecklistsPanel";

export type PlanStanding = "mmp" | "packages" | "checklists";

const STANDING_VIEWS: Record<PlanStanding, ViewKey> = {
  mmp: "mmp",
  packages: "wp",
  checklists: "checklists",
};

interface Props {
  standing: PlanStanding;
  tasks: MmpTask[];
  refDate: string;
  onTasksChange: (tasks: MmpTask[]) => void;
  packId: string | null;
  onSpawnMmpTasks: (tasks: MmpTask[]) => void;
  onNavigate: (view: ViewKey, param?: string | null) => void;
  writeGateOpen?: boolean;
  onWriteToken?: (token: string) => void;
}

/**
 * Plan: the destination standing over the maintenance plan, the
 * work packages, and the checklists. The three stood as two
 * destinations and a nested tab; they stand here as the
 * destination's standings, each keeping its own hash (mmp, wp,
 * checklists) so deep links land inside the destination, each
 * body standing bare under the destination's head. Run spawns
 * from a package land on the MMP standing's board, as they did
 * when the surfaces stood apart.
 */
export function Plan({
  standing,
  tasks,
  refDate,
  onTasksChange,
  packId,
  onSpawnMmpTasks,
  onNavigate,
  writeGateOpen,
  onWriteToken,
}: Props) {
  return (
    <div className="ui-view" data-testid="plan-surface">
      <div className="ui-view-head">
        <h2 className="ui-view-title">Plan</h2>
      </div>
      <SectionTabs
        ariaLabel="Plan standings"
        tabs={[
          { id: "mmp", label: "MMP" },
          { id: "packages", label: "Work Packages", testId: "wp-tab-packages" },
          { id: "checklists", label: "Checklists", testId: "wp-tab-checklists" },
        ]}
        activeId={standing}
        onSelect={(id) => onNavigate(STANDING_VIEWS[id as PlanStanding])}
      />
      {standing === "mmp" && (
        <Mmp
          bare
          tasks={tasks}
          refDate={refDate}
          onTasksChange={onTasksChange}
          onNavigate={onNavigate}
          writeGateOpen={writeGateOpen}
          onWriteToken={onWriteToken}
        />
      )}
      {standing === "packages" && (
        <WorkPackagesPanel
          packId={packId}
          refDate={refDate}
          existingMmpTasks={tasks}
          onSpawnMmpTasks={onSpawnMmpTasks}
          onZoomToNode={(nodeId) => onNavigate("place", nodeId)}
        />
      )}
      {standing === "checklists" && <ChecklistsPanel />}
    </div>
  );
}
