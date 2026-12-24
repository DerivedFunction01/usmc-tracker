import { useState } from "react";
import { SectionTabs } from "../../ui";
import { WorkPackagesPanel } from "./WorkPackagesPanel";
import { ChecklistsPanel } from "./ChecklistsPanel";
import type { MmpTask } from "../../core/ports/facades/mmp";
import type { ViewKey } from "../../core/ports";

export interface WorkPackagesProps {
  packId: string | null;
  refDate: string;
  existingMmpTasks: MmpTask[];
  onSpawnMmpTasks: (tasks: MmpTask[]) => void;
  onNavigate: (view: ViewKey, param?: string | null) => void;
}

type WpSubView = "packages" | "checklists";

/** Work Pkgs: the work package surface over the shell-owned MMP task
 * record; run spawns land on the MMP board. The Checklists section is
 * the SE checklist module (OH-08): templates and their executions. */
export function WorkPackages({ packId, refDate, existingMmpTasks, onSpawnMmpTasks, onNavigate }: WorkPackagesProps) {
  const [subView, setSubView] = useState<WpSubView>("packages");
  return (
    <div className="ui-view">
      <div className="ui-view-head">
        <h2 className="ui-view-title">Work Pkgs - Work Packages</h2>
      </div>
      <SectionTabs
        ariaLabel="Work Packages views"
        tabs={[
          { id: "packages", label: "Packages", testId: "wp-tab-packages" },
          { id: "checklists", label: "Checklists", testId: "wp-tab-checklists" },
        ]}
        activeId={subView}
        onSelect={(id) => setSubView(id as WpSubView)}
      />
      {subView === "packages" ? (
        <WorkPackagesPanel
          packId={packId}
          refDate={refDate}
          existingMmpTasks={existingMmpTasks}
          onSpawnMmpTasks={onSpawnMmpTasks}
          onZoomToNode={(nodeId) => onNavigate("place", nodeId)}
        />
      ) : (
        <ChecklistsPanel />
      )}
    </div>
  );
}
