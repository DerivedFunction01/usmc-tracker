import { Badge } from "../primitives/Badge";
import { StatusDot } from "../primitives/StatusDot";

/**
 * The three legends, homed once in the kit (route consolidation
 * step 1): every code a surface stands unexplained is defined
 * here, in one strip or per group. Asset: the provenance badges.
 * Status: the dot tones and their words. Field key: the table
 * field codes. Entries are the served vocabulary; a new code
 * earns its legend entry in the same act that first stands it.
 */
export function AssetLegend() {
  return (
    <span className="ui-legend-group">
      <span className="ui-legend-name">Asset</span>
      <span className="ui-legend-item">
        <Badge>PROV</Badge> Provisional
      </span>
      <span className="ui-legend-item">
        <Badge>STD-IN</Badge> Stand-in
      </span>
      <span className="ui-legend-item">
        <Badge>UNLD</Badge> Unloaded
      </span>
    </span>
  );
}

export function StatusLegend() {
  return (
    <span className="ui-legend-group">
      <span className="ui-legend-name">Status</span>
      <span className="ui-legend-item">
        <StatusDot tone="ok" size={8} /> Verified
      </span>
      <span className="ui-legend-item">
        <StatusDot tone="warn" size={8} /> Shortfall
      </span>
      <span className="ui-legend-item">
        <StatusDot tone="bad" size={8} /> Damaged
      </span>
      <span className="ui-legend-item">
        <StatusDot tone="muted" size={8} /> Unlocated
      </span>
    </span>
  );
}

const FIELD_KEYS: ReadonlyArray<readonly [string, string]> = [
  ["OH", "On hand"],
  ["REQ", "Required"],
  ["NSN", "National Stock Number"],
  ["PN", "Part Number"],
  ["JCN", "Job Control Number"],
];

export function FieldKeyLegend() {
  return (
    <span className="ui-legend-group">
      <span className="ui-legend-name">Field Key</span>
      {FIELD_KEYS.map(([code, word]) => (
        <span key={code} className="ui-legend-item">
          <span className="ui-legend-key">{code}</span> {word}
        </span>
      ))}
    </span>
  );
}

export function LegendsStrip({ className = "" }: { className?: string }) {
  return (
    <div className={`ui-card ui-legend ${className}`.trim()}>
      <AssetLegend />
      <StatusLegend />
      <FieldKeyLegend />
    </div>
  );
}
