import {
  Card,
  DestinationNav,
  EmptyStrip,
  StatCard,
  type DestinationGroup,
} from "../ui";
import { useAnalytics, useCustodyAndTurnover, useTriageInbox, type ViewKey } from "../core/ports";

export interface HomeProps {
  packName: string;
  groups: readonly DestinationGroup[];
  onNavigate: (view: ViewKey, param?: string | null) => void;
}

/** Home, the model home: the pack's hero line, the stat strip, the
 * three queue cards, and the destination index rendered from the
 * same model as the navigation. */
export function Home({ packName, groups, onNavigate }: HomeProps) {
  const analytics = useAnalytics();
  const triage = useTriageInbox();
  const custody = useCustodyAndTurnover();
  const b = analytics.baseline;
  const triagePending = triage.items.filter((i) => !i.decision).length;

  if (!analytics.ready) {
    return (
      <div className="ui-view">
        <div className="ui-view-head">
          <h2 className="ui-view-title">{packName}</h2>
        </div>
        <EmptyStrip message="Import a records pack to open Home." />
        <DestinationNav
          variant="index"
          groups={groups}
          activeKey="home"
          onNavigate={(key) => onNavigate(key as ViewKey)}
          ariaLabel="Destination index"
        />
      </div>
    );
  }

  return (
    <div className="ui-view">
      <div className="ui-view-head">
        <h2 className="ui-view-title">{packName}</h2>
        {analytics.population && <span className="ui-view-sub">{analytics.population}</span>}
      </div>
      <div className="ui-stat-strip">
        <StatCard label="Items" value={b.totalItems.toLocaleString()} onClick={() => onNavigate("register")} />
        <StatCard
          label="Unlocated"
          value={b.unlocated.toLocaleString()}
          tone={b.unlocated > 0 ? "warn" : "ok"}
          onClick={() => onNavigate("place")}
        />
        <StatCard
          label="Shortfalls"
          value={b.shortfalls.toLocaleString()}
          tone={b.shortfalls > 0 ? "crit" : "ok"}
          onClick={() => onNavigate("readiness")}
        />
        <StatCard
          label="Awaiting order"
          value={b.awaitingOrder.toLocaleString()}
          tone={b.awaitingOrder > 0 ? "warn" : "neutral"}
          onClick={() => onNavigate("readiness")}
        />
        <StatCard
          label="Damaged"
          value={b.damaged.toLocaleString()}
          tone={b.damaged > 0 ? "crit" : "neutral"}
          onClick={() => onNavigate("readiness")}
        />
      </div>
      <div className="ui-queue-cards">
        <Card interactive onClick={() => onNavigate("triage")}>
          <div className="ui-stat-label">Triage</div>
          <div className="ui-stat-value">{triagePending.toLocaleString()}</div>
          <div className="ui-stat-badge">unlocated items awaiting a decision</div>
        </Card>
        <Card interactive onClick={() => onNavigate("custody")}>
          <div className="ui-stat-label">Custody</div>
          <div className="ui-stat-value">{custody.activeLoaners.length.toLocaleString()}</div>
          <div className="ui-stat-badge">active loaners out</div>
        </Card>
        <Card interactive onClick={() => onNavigate("sessions")}>
          <div className="ui-stat-label">Closeout</div>
          <div className="ui-stat-value">{b.missingStatus.toLocaleString()}</div>
          <div className="ui-stat-badge">items missing status at close</div>
        </Card>
      </div>
      <DestinationNav
        variant="index"
        groups={groups}
        activeKey="home"
        onNavigate={(key) => onNavigate(key as ViewKey)}
        ariaLabel="Destination index"
      />
    </div>
  );
}
