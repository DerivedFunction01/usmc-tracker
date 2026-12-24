import type { ReactNode } from "react";

export interface DestinationEntry {
  key: string;
  label: string;
  icon?: ReactNode;
}

export interface DestinationGroup {
  id: string;
  label: string | null;
  destinations: readonly DestinationEntry[];
}

export interface DestinationNavProps {
  groups: readonly DestinationGroup[];
  activeKey: string;
  onNavigate: (key: string) => void;
  /** list: rail and drawer share this grouped list. index: Home's
   * destination index renders the same model as surface content. */
  variant?: "list" | "index";
  ariaLabel?: string;
  className?: string;
}

/**
 * The flow-navigation model rendered by one kit member: grouped
 * destinations, the current destination named, no chips, no horizontal
 * scroll. The shell's rail, the phone drawer, and Home's index are
 * this member in its forms.
 */
export function DestinationNav({
  groups,
  activeKey,
  onNavigate,
  variant = "list",
  ariaLabel = "Destinations",
  className = "",
}: DestinationNavProps) {
  return (
    <nav
      className={`ui-destnav ui-destnav-${variant} ${className}`.trim()}
      aria-label={ariaLabel}
    >
      {groups.map((group) => (
        <div key={group.id} className="ui-destnav-group">
          {group.label && <div className="ui-destnav-group-label">{group.label}</div>}
          <ul className="ui-destnav-list">
            {group.destinations.map((d) => {
              const active = d.key === activeKey;
              return (
                <li key={d.key}>
                  <button
                    type="button"
                    className={`ui-destnav-item${active ? " is-active" : ""}`}
                    aria-current={active ? "page" : undefined}
                    onClick={() => onNavigate(d.key)}
                  >
                    {d.icon}
                    <span>{d.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
