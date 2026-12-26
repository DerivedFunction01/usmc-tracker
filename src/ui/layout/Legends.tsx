import { Badge } from "../primitives/Badge";
import { StatusDot } from "../primitives/StatusDot";

/**
 * The three legends, homed once in the kit (route consolidation
 * step 1), in their dynamic form (owner feedback round 1,
 * 2026-12-26): a legend shows only the states the calling
 * surface's specimen stands. A surface derives the set from its
 * own standing material and passes it; the legend renders
 * exactly those entries, and renders nothing when the derived
 * set is empty, so no standing strip carries states the surface
 * does not hold. Called with no set, a legend stands its whole
 * vocabulary, the kit specimen form. Asset: the provenance
 * badges. Status: the dot tones and their words. Field key: the
 * table field codes. A new code earns its legend entry in the
 * same act that first stands it.
 */
const ASSET_ENTRIES: ReadonlyArray<{ code: string; word: string }> = [
  { code: "PROV", word: "Provisional" },
  { code: "STD-IN", word: "Stand-in" },
  { code: "UNLD", word: "Unloaded" },
];

export function AssetLegend({ codes }: { codes?: readonly string[] } = {}) {
  const entries = codes ? ASSET_ENTRIES.filter((e) => codes.includes(e.code)) : ASSET_ENTRIES;
  if (entries.length === 0) return null;
  return (
    <span className="ui-legend-group">
      <span className="ui-legend-name">Asset</span>
      {entries.map((e) => (
        <span key={e.code} className="ui-legend-item">
          <Badge>{e.code}</Badge> {e.word}
        </span>
      ))}
    </span>
  );
}

const STATUS_ENTRIES: ReadonlyArray<{ word: string; tone: "ok" | "warn" | "bad" | "muted" }> = [
  { word: "Verified", tone: "ok" },
  { word: "Shortfall", tone: "warn" },
  { word: "Damaged", tone: "bad" },
  { word: "Unlocated", tone: "muted" },
];

export function StatusLegend({ states }: { states?: readonly string[] } = {}) {
  const entries = states ? STATUS_ENTRIES.filter((e) => states.includes(e.word)) : STATUS_ENTRIES;
  if (entries.length === 0) return null;
  return (
    <span className="ui-legend-group">
      <span className="ui-legend-name">Status</span>
      {entries.map((e) => (
        <span key={e.word} className="ui-legend-item">
          <StatusDot tone={e.tone} size={8} /> {e.word}
        </span>
      ))}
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

export function FieldKeyLegend({ keys }: { keys?: readonly string[] } = {}) {
  const entries = keys ? FIELD_KEYS.filter(([code]) => keys.includes(code)) : FIELD_KEYS;
  if (entries.length === 0) return null;
  return (
    <span className="ui-legend-group">
      <span className="ui-legend-name">Field Key</span>
      {entries.map(([code, word]) => (
        <span key={code} className="ui-legend-item">
          <span className="ui-legend-key">{code}</span> {word}
        </span>
      ))}
    </span>
  );
}

export interface LegendsStripProps {
  asset?: readonly string[];
  status?: readonly string[];
  fields?: readonly string[];
  className?: string;
}

/** The strip composes the three legends from the surface's
 * derived sets and collapses whole when every set is empty. */
export function LegendsStrip({ asset, status, fields, className = "" }: LegendsStripProps) {
  const assetEntries = asset ? ASSET_ENTRIES.filter((e) => asset.includes(e.code)) : ASSET_ENTRIES;
  const statusEntries = status ? STATUS_ENTRIES.filter((e) => status.includes(e.word)) : STATUS_ENTRIES;
  const fieldEntries = fields ? FIELD_KEYS.filter(([code]) => fields.includes(code)) : FIELD_KEYS;
  if (assetEntries.length === 0 && statusEntries.length === 0 && fieldEntries.length === 0) return null;
  return (
    <div className={`ui-card ui-legend ${className}`.trim()}>
      <AssetLegend codes={asset} />
      <StatusLegend states={status} />
      <FieldKeyLegend keys={fields} />
    </div>
  );
}
