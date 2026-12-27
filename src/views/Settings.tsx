import { Field, Input, SegmentedControl } from "../ui";
import type { ThemePolarity } from "../core/domain/themeTypes";
import { useAiAssist } from "../core/ports/waveA/useAiAssist";

export interface SettingsProps {
  polarity: ThemePolarity;
  onPolarity: (polarity: ThemePolarity) => void;
  motionEnabled: boolean;
  onToggleMotion: () => void;
  operator: string;
  onOperator: (name: string) => void;
  /** Rendered inside the shell's settings panel, whose frame
   * carries the title: the surface's own view head stands down. */
  bare?: boolean;
}

/** Settings: a shell panel, not a destination (route consolidation;
 * FND 3.6's settings content in the shell's chrome). It carries
 * appearance and polarity (the three-state direct selection), the
 * motion control where it changes the OS derivation, and the one
 * operator name field (the drawer's duplicate is retired, loss
 * L4). Pack management stands behind the pack chip's drawer open,
 * never here. */
export function Settings({
  polarity,
  onPolarity,
  motionEnabled,
  onToggleMotion,
  operator,
  onOperator,
  bare = false,
}: SettingsProps) {
  const aiAssist = useAiAssist();
  return (
    <div className="ui-view">
      {!bare && (
        <div className="ui-view-head">
          <h2 className="ui-view-title">Settings</h2>
        </div>
      )}
      <h3 className="ui-section-title">Appearance</h3>
      <div className="ui-form-row">
        <span className="ui-muted">Polarity</span>
        <SegmentedControl<ThemePolarity>
          ariaLabel="Polarity"
          value={polarity}
          onChange={onPolarity}
          options={[
            { value: "light", label: "DAY" },
            { value: "dark", label: "DUSK" },
            { value: "nvg", label: "NVG" },
          ]}
        />
      </div>
      <div className="ui-form-row">
        <span className="ui-muted">Motion</span>
        <SegmentedControl<"on" | "off">
          ariaLabel="Motion"
          value={motionEnabled ? "on" : "off"}
          onChange={(v) => {
            if ((v === "on") !== motionEnabled) onToggleMotion();
          }}
          options={[
            { value: "on", label: "On" },
            { value: "off", label: "Off" },
          ]}
        />
      </div>
      <h3 className="ui-section-title">AI assist</h3>
      <div className="ui-form-row">
        <span className="ui-muted">{aiAssist.standing.label}</span>
        <SegmentedControl<"on" | "off">
          ariaLabel="AI assist"
          value={aiAssist.standing.state === "ready" ? "on" : "off"}
          onChange={(v) => aiAssist.setEnabled(v === "on")}
          options={[
            { value: "on", label: "On" },
            { value: "off", label: "Off" },
          ]}
        />
      </div>
      <h3 className="ui-section-title">Operator</h3>
      <Field label="Operator name">
        <Input
          value={operator}
          onChange={(e) => onOperator(e.target.value)}
          placeholder="Operator initials or role"
        />
      </Field>
    </div>
  );
}
