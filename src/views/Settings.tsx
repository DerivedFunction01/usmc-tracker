import { Field, Input, SegmentedControl } from "../ui";
import type { ThemePolarity } from "../core/domain/themeTypes";
import type { SettingsPort } from "../core/ports/settings/useSettings";
import { useAiAssist } from "../core/ports/waveA/useAiAssist";

export interface SettingsProps {
  settings: SettingsPort;
  /** Rendered inside the shell's settings panel, whose frame
   * carries the title: the surface's own view head stands down. */
  bare?: boolean;
}

const POLARITY_LABELS: Record<ThemePolarity, string> = {
  light: "DAY",
  dark: "DUSK",
  nvg: "NVG",
};

function scopeLabel(scope: string): string {
  if (scope === "population") return "Population scope";
  if (scope === "operator") return "Operator scope";
  return "Session seed";
}

/** Settings: the settings page (design section 3.6), also standing
 * in the shell's settings panel under the same record. It carries
 * the scoped, editable settings record: the operator scope (the
 * operator stamp, polarity, and motion defaults) and the
 * population scope (polarity and motion overrides for the loaded
 * population), with the effective standing served from the record
 * through the settings port. Pack management stands behind the
 * pack chip's drawer open, never here. */
export function Settings({ settings, bare = false }: SettingsProps) {
  const aiAssist = useAiAssist();
  const { operatorRecord, populationRecord, effective } = settings;
  return (
    <div className="ui-view">
      {!bare && (
        <div className="ui-view-head">
          <h2 className="ui-view-title">Settings</h2>
        </div>
      )}
      <h3 className="ui-section-title">Effective standing</h3>
      <div className="ui-form-row">
        <span className="ui-muted">Polarity</span>
        <span>{POLARITY_LABELS[effective.polarity]}</span>
        <span className="ui-muted">{scopeLabel(effective.polarityScope)}</span>
      </div>
      <div className="ui-form-row">
        <span className="ui-muted">Motion</span>
        <span>{effective.motionEnabled ? "On" : "Off"}</span>
        <span className="ui-muted">{scopeLabel(effective.motionScope)}</span>
      </div>
      <div className="ui-form-row">
        <span className="ui-muted">Operator name</span>
        <span>{effective.operatorName || "Not set"}</span>
        <span className="ui-muted">{scopeLabel(effective.operatorNameScope)}</span>
      </div>

      <h3 className="ui-section-title">Operator scope</h3>
      <div className="ui-form-row">
        <span className="ui-muted">Polarity</span>
        <SegmentedControl<ThemePolarity>
          ariaLabel="Operator polarity"
          value={operatorRecord.polarity ?? effective.polarity}
          onChange={(v) => settings.edit("operator", { polarity: v })}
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
          ariaLabel="Operator motion"
          value={operatorRecord.motion ?? (effective.motionEnabled ? "on" : "off")}
          onChange={(v) => settings.edit("operator", { motion: v })}
          options={[
            { value: "on", label: "On" },
            { value: "off", label: "Off" },
          ]}
        />
      </div>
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
      <Field label="Operator name">
        <Input
          value={operatorRecord.operatorName ?? ""}
          onChange={(e) => settings.edit("operator", { operatorName: e.target.value })}
          placeholder="Operator initials or role"
        />
      </Field>

      <h3 className="ui-section-title">Population scope</h3>
      <div className="ui-form-row">
        <span className="ui-muted">Polarity</span>
        <SegmentedControl<"inherit" | ThemePolarity>
          ariaLabel="Population polarity"
          value={populationRecord.polarity ?? "inherit"}
          onChange={(v) =>
            settings.edit("population", { polarity: v === "inherit" ? null : v })
          }
          options={[
            { value: "inherit", label: "Operator" },
            { value: "light", label: "DAY" },
            { value: "dark", label: "DUSK" },
            { value: "nvg", label: "NVG" },
          ]}
        />
      </div>
      <div className="ui-form-row">
        <span className="ui-muted">Motion</span>
        <SegmentedControl<"inherit" | "on" | "off">
          ariaLabel="Population motion"
          value={populationRecord.motion ?? "inherit"}
          onChange={(v) =>
            settings.edit("population", { motion: v === "inherit" ? null : v })
          }
          options={[
            { value: "inherit", label: "Operator" },
            { value: "on", label: "On" },
            { value: "off", label: "Off" },
          ]}
        />
      </div>
      {!settings.populationKey && (
        <p className="ui-muted">No population loaded, so the population scope stands empty.</p>
      )}
    </div>
  );
}
