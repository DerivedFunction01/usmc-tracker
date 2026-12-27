import { useState } from "react";
import { Button, EmptyStrip, Field, Input, SectionTabs, StatCard } from "../../ui";
import {
  buildNodeExceptionMap,
  MMP_PRIORITY_RECORD,
  type MmpStatus,
  type MmpTask,
} from "../../core/ports/facades/mmp";
import { humanLabel } from "../../core/ports/facades/labels";
import { MmpKanbanBoard } from "./mmp/MmpKanbanBoard";
import { MmpCalendarView } from "./mmp/MmpCalendarView";
import type { ViewKey } from "../../core/ports";

export interface MmpProps {
  tasks: MmpTask[];
  refDate: string;
  onTasksChange: (tasks: MmpTask[]) => void;
  onNavigate: (view: ViewKey, param?: string | null) => void;
  /** A served board write stands refused for the operator
   * write token: the token is solicited here, at the write
   * act that needs it, and submitting it retries the write. */
  writeGateOpen?: boolean;
  onWriteToken?: (token: string) => void;
  /** Standing form: the destination's head carries the frame;
   * the board's own title line does not render. */
  bare?: boolean;
}

type MmpSubView = "kanban" | "calendar";

/** MMP: the Board and Calendar forms under SectionTabs, over the
 * shell-owned task record. */
export function Mmp({ tasks, refDate, onTasksChange, onNavigate, writeGateOpen, onWriteToken, bare }: MmpProps) {
  const [subView, setSubView] = useState<MmpSubView>("kanban");
  const [tokenDraft, setTokenDraft] = useState("");
  const exceptions = buildNodeExceptionMap(tasks, refDate);
  const overdue = [...exceptions.values()].reduce((a, b) => a + b.overdue, 0);
  const hold = [...exceptions.values()].reduce((a, b) => a + b.hold, 0);
  const zoom = (nodeId: string) => onNavigate("place", nodeId);

  return (
    <div className="ui-view">
      {!bare && (
        <div className="ui-view-head">
          <h2 className="ui-view-title">MMP - Master Maintenance Plan</h2>
        </div>
      )}
      {writeGateOpen && (
        <form
          className="ui-form-row"
          data-testid="board-write-token-form"
          onSubmit={(e) => {
            e.preventDefault();
            onWriteToken?.(tokenDraft);
          }}
        >
          <Field
            label="Operator write token"
            hint="Presented only on board writes. A guarded deployment refuses a write without it."
          >
            <Input
              type="password"
              value={tokenDraft}
              onChange={(e) => setTokenDraft(e.target.value)}
              placeholder="Write token for this deployment"
              autoComplete="off"
            />
          </Field>
          <Button type="submit" variant="primary">
            Save board write
          </Button>
        </form>
      )}
      <div className="ui-stat-strip">
        <StatCard label="Tasks" value={tasks.length.toLocaleString()} />
        {overdue > 0 && (
          <StatCard label="Overdue links" value={overdue.toLocaleString()} tone="crit" />
        )}
        {hold > 0 && <StatCard label="On hold" value={hold.toLocaleString()} tone="warn" />}
      </div>
      {tasks.length === 0 && <EmptyStrip message="No tasks stand on this board." />}
      {tasks.length > 0 && (
      <div className="mmp-priority-record" data-testid="mmp-priority-record" aria-label="Priority legend">
        {MMP_PRIORITY_RECORD.map((r) => (
          <span key={r.priority} className="mmp-priority-item">
            {humanLabel(r.priority)}
          </span>
        ))}
      </div>
      )}
      <SectionTabs
        ariaLabel="MMP views"
        tabs={[
          { id: "kanban", label: "Board", testId: "mmp-tab-kanban" },
          { id: "calendar", label: "Calendar", testId: "mmp-tab-calendar" },
        ]}
        activeId={subView}
        onSelect={(id) => setSubView(id as MmpSubView)}
      />
      {subView === "kanban" ? (
        <MmpKanbanBoard
          tasks={tasks}
          refDate={refDate}
          onMoveTask={(uid: string, nextStatus: MmpStatus, signOffInitials?: string) => {
            onTasksChange(
              tasks.map((t) =>
                t.task_uid === uid
                  ? {
                      ...t,
                      status: nextStatus,
                      notes: signOffInitials
                        ? `${t.notes ? `${t.notes}; ` : ""}Verified ${signOffInitials}`
                        : t.notes,
                    }
                  : t,
              ),
            );
          }}
          onAddTask={(task) => onTasksChange([...tasks, task])}
          onDiscardTask={(uid) => onTasksChange(tasks.filter((t) => t.task_uid !== uid))}
          onZoomToNode={zoom}
        />
      ) : (
        <MmpCalendarView
          tasks={tasks}
          refDate={refDate}
          onImportTasks={onTasksChange}
          onZoomToNode={zoom}
        />
      )}
    </div>
  );
}
