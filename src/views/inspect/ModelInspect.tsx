import { useMemo, useState } from "react";
import { Button, EMBEDDED_MODEL_LIST, EmptyState, ModelViewer } from "../../ui";
import type { ViewKey } from "../../core/ports";

export interface ModelInspectProps {
  itemId: string | null;
  population: string;
  polarity: "light" | "dark" | "nvg";
  onNavigate: (view: ViewKey, param?: string | null) => void;
}

/** Inspect: the model viewer's full-screen route under the item's
 * route. The viewer stands with the model bound to the item where
 * one stands in the embedded list; where none stands, the absence
 * is the surface. */
export function ModelInspect({ itemId, population, polarity, onNavigate }: ModelInspectProps) {
  const bound = useMemo(
    () => (itemId ? EMBEDDED_MODEL_LIST.find((m) => m.id === itemId) ?? null : null),
    [itemId],
  );
  const [selectedModelId, setSelectedModelId] = useState<string>(
    () => bound?.id ?? EMBEDDED_MODEL_LIST[0]?.id ?? "",
  );

  return (
    <div className="ui-view">
      <div className="ui-form-row">
        <Button variant="ghost" size="compact" onClick={() => onNavigate("register", itemId)}>
          Register
        </Button>
        <h2 className="ui-view-title">Inspect {itemId ?? ""}</h2>
      </div>
      {!bound && (
        <EmptyState
          message={`No embedded model stands bound to ${itemId ?? "this item"}. The viewer below stands on the pack's model list.`}
        />
      )}
      {EMBEDDED_MODEL_LIST.length > 0 ? (
        <ModelViewer
          selectedModelId={selectedModelId}
          onSelectModel={setSelectedModelId}
          polarity={polarity}
          population={population}
        />
      ) : (
        <EmptyState message="No embedded models stand in this build." />
      )}
    </div>
  );
}
