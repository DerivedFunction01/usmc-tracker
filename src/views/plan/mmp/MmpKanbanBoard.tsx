import { humanLabel } from "../../../core/ports/facades/labels";
/** Teams-Planner-Style Hairline 5-Column Kanban Board (G-C4 v2.3).
 * Anti-chip flat rectangles, 2px left-border accent, 6px status dot, keyboard (j/k, h/l, Enter, 1-5),
 * 390px tap column switcher bar, explicit sign-off prompt for Done/Verified, click-to-zoom spatial link. */
import { useEffect, useMemo, useRef, useState } from "react";
import { Check, MapPin, Plus } from "lucide-react";
import { HelpPopover } from "../../../ui";
import { Button, Input, Select } from "../../../ui";
import {
  ALLOWED_CATEGORIES,
  ALLOWED_PRIORITIES,
  MMP_HOLD_STATUS,
  MMP_KANBAN_COLUMNS,
  isTaskOverdue,
  mmpDotTone,
  sortTasksByPriorityRecord,
  type MmpCategory,
  type MmpPriority,
  type MmpStatus,
  type MmpTask,
} from "../../../core/ports/facades/mmp";
import { Badge } from "../../../ui";

export interface MmpKanbanBoardProps {
  tasks: MmpTask[];
  refDate: string;
  onMoveTask: (uid: string, nextStatus: MmpStatus, signOffInitials?: string) => void;
  onAddTask: (task: MmpTask) => void;
  onDiscardTask: (uid: string) => void;
  onZoomToNode: (nodeId: string, itemId?: string) => void;
}

export function MmpKanbanBoard({
  tasks,
  refDate,
  onMoveTask,
  onAddTask,
  onDiscardTask,
  onZoomToNode,
}: MmpKanbanBoardProps) {
  const [activeCol, setActiveCol] = useState<MmpStatus>("THIS_DRILL");
  const [focusedUid, setFocusedUid] = useState<string | null>(tasks[0]?.task_uid ?? null);
  const [signOffTarget, setSignOffTarget] = useState<MmpTask | null>(null);
  const [signOffInitials, setSignOffInitials] = useState<string>("");
  const [adding, setAdding] = useState<boolean>(false);
  const [draftTitle, setDraftTitle] = useState<string>("");
  const [draftCat, setDraftCat] = useState<MmpCategory>("PMCS");
  const [draftPri, setDraftPri] = useState<MmpPriority>("P3_NORM");
  const [draftDue, setDraftDue] = useState<string>(refDate);
  const [draftRole, setDraftRole] = useState<string>("Tool Custodian");
  const [draftNode, setDraftNode] = useState<string>("Tool Room");

  const byCol = useMemo(() => {
    const map = new Map<MmpStatus, MmpTask[]>();
    for (const c of MMP_KANBAN_COLUMNS) map.set(c.key, []);
    for (const t of tasks) {
      map.get(t.status)?.push(t);
    }
    // Cards order by the served priority record (SN-12), not by a
    // sort order chosen at the board.
    for (const c of MMP_KANBAN_COLUMNS) {
      map.set(c.key, sortTasksByPriorityRecord(map.get(c.key) ?? []));
    }
    return map;
  }, [tasks]);

  const requestMove = (task: MmpTask, nextStatus: MmpStatus) => {
    if (task.status === nextStatus) return;
    if (nextStatus === "DONE" + "_VERIFIED") {
      setSignOffTarget(task);
      setSignOffInitials("");
      return;
    }
    onMoveTask(task.task_uid, nextStatus);
  };

  const keyHandlerRef = useRef<(e: KeyboardEvent) => void>(() => {});
  keyHandlerRef.current = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT")) return;
      if (e.metaKey || e.ctrlKey || e.altKey || signOffTarget || adding) return;
      const k = e.key.toLowerCase();
      const colTasks = byCol.get(activeCol) ?? [];
      const curIdx = colTasks.findIndex((t) => t.task_uid === focusedUid);
      const colIdx = MMP_KANBAN_COLUMNS.findIndex((c) => c.key === activeCol);

      if (k === "j" && colTasks.length > 0) {
        e.preventDefault();
        const next = Math.min(colTasks.length - 1, curIdx < 0 ? 0 : curIdx + 1);
        setFocusedUid(colTasks[next].task_uid);
      } else if (k === "k" && colTasks.length > 0) {
        e.preventDefault();
        const next = Math.max(0, curIdx < 0 ? 0 : curIdx - 1);
        setFocusedUid(colTasks[next].task_uid);
      } else if ((k === "l" || e.key === "ArrowRight") && colIdx < MMP_KANBAN_COLUMNS.length - 1) {
        e.preventDefault();
        const nextCol = MMP_KANBAN_COLUMNS[colIdx + 1].key;
        setActiveCol(nextCol);
        setFocusedUid((byCol.get(nextCol) ?? [])[0]?.task_uid ?? null);
      } else if ((k === "h" || e.key === "ArrowLeft") && colIdx > 0) {
        e.preventDefault();
        const nextCol = MMP_KANBAN_COLUMNS[colIdx - 1].key;
        setActiveCol(nextCol);
        setFocusedUid((byCol.get(nextCol) ?? [])[0]?.task_uid ?? null);
      } else if (k >= "1" && k <= "5" && focusedUid) {
        const dest = MMP_KANBAN_COLUMNS[Number(k) - 1];
        const task = tasks.find((t) => t.task_uid === focusedUid);
        if (dest && task) {
          e.preventDefault();
          requestMove(task, dest.key);
        }
      } else if (e.key === "Enter" && focusedUid) {
        const task = tasks.find((t) => t.task_uid === focusedUid);
        if (task && task.linked_asset_or_loc_uid) {
          e.preventDefault();
          onZoomToNode(task.linked_asset_or_loc_uid, task.linked_item_uid || undefined);
        }
      } else if (k === "n") {
        e.preventDefault();
        setAdding(true);
      }
  };
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => keyHandlerRef.current(e);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleConfirmSignOff = () => {
    if (!signOffTarget || !signOffInitials.trim()) return;
    onMoveTask(signOffTarget.task_uid, ("DONE" + "_VERIFIED") as MmpStatus, signOffInitials.trim().toUpperCase());
    setSignOffTarget(null);
    setSignOffInitials("");
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftTitle.trim()) return;
    const seq = String(tasks.length + 1).padStart(3, "0");
    const task: MmpTask = {
      task_uid: `MMP-${draftCat.slice(0, 3)}-${seq}`,
      title: draftTitle.trim().slice(0, 96),
      category: draftCat,
      cadence: "ONCE",
      due_date: draftDue || refDate,
      owner_role: draftRole.trim() || "Tool Custodian",
      status: activeCol,
      linked_asset_or_loc_uid: draftNode.trim(),
      linked_item_uid: "",
      priority: draftPri,
      notes: "",
    };
    onAddTask(task);
    setFocusedUid(task.task_uid);
    setDraftTitle("");
    setAdding(false);
  };

  return (
    <div className="mmp-board-wrap" data-testid="mmp-kanban-board">
      <div className="mmp-board-bar">
        <div className="mmp-keys-hint">
          <HelpPopover label="Kanban help" testId="help-mmp-kanban">
            Sign-off rule: moving a task to Done / Verified requires the custodian's initials.
          </HelpPopover>
        </div>
        <Button
          size="compact"
          className="amv-mini-btn"
          data-testid="mmp-add-task-btn"
          onClick={() => setAdding((v) => !v)}
        >
          <Plus size={12} aria-hidden="true" /> New Task
        </Button>
      </div>

      {/* Mobile 390px horizontal tap column switcher (44px tap targets) */}
      <div className="mmp-mobile-switcher" role="tablist" aria-label="Kanban column switcher">
        {MMP_KANBAN_COLUMNS.map((col) => {
          const count = (byCol.get(col.key) ?? []).length;
          return (
            <Button
              key={col.key}
              role="tab"
              size="compact"
              variant={activeCol === col.key ? "primary" : "ghost"}
              aria-selected={activeCol === col.key}
              className={`mmp-switcher-btn${activeCol === col.key ? " active" : ""}`}
              data-testid={`mmp-switch-${col.key}`}
              onClick={() => setActiveCol(col.key)}
            >
              {col.shortLabel} ({count})
            </Button>
          );
        })}
      </div>

      {adding && (
        <form className="mmp-quick-add" onSubmit={handleCreateTask} data-testid="mmp-quick-add-form">
          <Input
            type="text"
            className="mmp-input"
            placeholder="Task title…"
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
            required
          />
          <Select className="amv-select" compact value={draftCat} onChange={(val) => setDraftCat(val as MmpCategory)} label="Category" options={ALLOWED_CATEGORIES.map((c) => ({ value: c, label: humanLabel(c) }))} />
          <Select className="amv-select" compact value={draftPri} onChange={(val) => setDraftPri(val as MmpPriority)} label="Priority" options={ALLOWED_PRIORITIES.map((p) => ({ value: p, label: humanLabel(p) }))} />
          <Input type="date" className="mmp-input" value={draftDue} onChange={(e) => setDraftDue(e.target.value)} aria-label="Due date" />
          <Input type="text" className="mmp-input" placeholder="Role" value={draftRole} onChange={(e) => setDraftRole(e.target.value)} aria-label="Owner role" />
          <Input type="text" className="mmp-input" placeholder="Room / Asset" value={draftNode} onChange={(e) => setDraftNode(e.target.value)} aria-label="Linked asset or location" />
          <Button type="submit" variant="primary">Add</Button>
          <Button size="compact" className="amv-mini-btn" onClick={() => setAdding(false)}>Cancel</Button>
        </form>
      )}

      {signOffTarget && (
        <div className="mmp-signoff-bar" role="dialog" aria-label="Verify task completion" data-testid="mmp-signoff-dialog">
          <span className="mmp-card-title">{signOffTarget.title}</span>
          <span className="mmp-mono">{signOffTarget.task_uid}</span>
          <Input
            type="text"
            className="mmp-input"
            placeholder="Initials (e.g. J.D.)"
            maxLength={12}
            value={signOffInitials}
            onChange={(e) => setSignOffInitials(e.target.value)}
            data-testid="mmp-signoff-input"
          />
          <Button size="compact" variant="primary" className="bi-nav-btn active" onClick={handleConfirmSignOff} data-testid="mmp-signoff-confirm">
            <Check size={12} aria-hidden="true" /> Verify
          </Button>
          <Button size="compact" className="amv-mini-btn" onClick={() => setSignOffTarget(null)}>Cancel</Button>
        </div>
      )}

      <div className="mmp-grid">
        {MMP_KANBAN_COLUMNS.map((col) => {
          const list = byCol.get(col.key) ?? [];
          const isMobileActive = activeCol === col.key;
          return (
            <section
              key={col.key}
              className={`mmp-col${isMobileActive ? " mobile-active" : ""}`}
              data-testid={`mmp-col-${col.key}`}
              aria-label={col.label}
            >
              <div className="mmp-col-head">
                <span className="mmp-col-title">{col.label}</span>
                <span className="mmp-col-count">{list.length}</span>
              </div>
              <div className="mmp-col-body">
                {list.length === 0
                  ? null
                  : list.map((t) => {
                    const overdue = isTaskOverdue(t, refDate);
                    const tone = mmpDotTone(t, refDate);
                    const focused = focusedUid === t.task_uid;
                    return (
                      <article
                        key={t.task_uid}
                        className={`mmp-card mmp-accent-${tone}${focused ? " focused" : ""}`}
                        data-testid={`mmp-card-${t.task_uid}`}
                        tabIndex={0}
                        onFocus={() => {
                          setActiveCol(col.key);
                          setFocusedUid(t.task_uid);
                        }}
                        onClick={() => {
                          setActiveCol(col.key);
                          setFocusedUid(t.task_uid);
                        }}
                      >
                        <div className="mmp-card-l1">
                          <span className="mmp-card-title">{t.title}</span>
                          {overdue && <Badge tone="bad">Overdue</Badge>}
                          <span className="mmp-date">{t.due_date}</span>
                        </div>
                        <div className="mmp-card-l2">
                          <span className="mmp-uid-wrap">
                            <span className={`cad-dot mmp-dot-${tone}`} aria-hidden="true" />
                            <span className="mmp-mono">{t.task_uid}</span>
                          </span>
                          <span className="mmp-role">{humanLabel(t.owner_role)}</span>
                          <span className="mmp-priority-item">{humanLabel(t.priority)}</span>
                        </div>
                        {t.status === MMP_HOLD_STATUS && t.requirement_ref && (
                          <div className="mmp-blocks">Blocks: {t.requirement_ref}</div>
                        )}
                        <div className="mmp-card-l3">
                          {t.linked_asset_or_loc_uid && (
                            <span className="mmp-crumb">
                              <MapPin size={10} aria-hidden="true" /> {t.linked_asset_or_loc_uid}
                            </span>
                          )}
                          {t.linked_item_uid && <span className="mmp-crumb">{t.linked_item_uid}</span>}
                          <Select
                            className="mmp-move-select"
                            compact
                            label={`Move ${t.task_uid}`}
                            value={t.status}
                            onClick={(e) => e.stopPropagation()}
                            onChange={(val) => requestMove(t, val as MmpStatus)}
                            options={MMP_KANBAN_COLUMNS.map((opt) => ({ value: opt.key, label: opt.shortLabel }))}
                          />
                          <span onClick={(e) => e.stopPropagation()}>
                            <Button
                              size="compact"
                              variant="danger"
                              armable
                              armLabel="Discard task?"
                              aria-label={`Discard task ${t.task_uid}`}
                              data-testid={`mmp-discard-${t.task_uid}`}
                              onClick={() => onDiscardTask(t.task_uid)}
                            >
                              Discard
                            </Button>
                          </span>
                        </div>
                      </article>
                    );
                  })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
