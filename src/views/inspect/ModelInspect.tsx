import { useMemo, useState } from "react";
import { EmptyState, ModelViewerRoute, useEmbeddedMeshes } from "../../ui";
import { useModelIdentity, type ViewKey } from "../../core/ports";

export interface ModelInspectProps {
  itemId: string | null;
  population: string;
  polarity: "light" | "dark" | "nvg";
  onNavigate: (view: ViewKey, param?: string | null) => void;
}

/** Inspect: the model viewer standing on its own route in the
 * fullscreen form. Its one Close act (or Escape) returns to the
 * Register with the item standing; no intermediate act stands in
 * either direction. Where no model stands bound to the item, the
 * absence is stated above the pack's model list. */
export function ModelInspect({ itemId, population, polarity, onNavigate }: ModelInspectProps) {
  const { modelList } = useEmbeddedMeshes();
  const bound = useMemo(
    () => (itemId ? modelList.find((m) => m.id === itemId) ?? null : null),
    [itemId, modelList],
  );
  const identity = useModelIdentity();
  const [pickedModelId, setPickedModelId] = useState<string>("");
  const selectedModelId = pickedModelId || bound?.id || modelList[0]?.id || "";

  if (modelList.length === 0) {
    return (
      <div className="ui-view">
        <EmptyState message="No embedded models stand in this build." />
      </div>
    );
  }
  return (
    <ModelViewerRoute
        title={itemId ? `Inspect ${itemId}` : "Models"}
        notice={itemId && !bound ? (
          <EmptyState
            message={`No embedded model stands bound to ${itemId}.`}
          />
        ) : undefined}
        onClose={() => onNavigate("register", itemId)}
        selectedModelId={selectedModelId}
        onSelectModel={setPickedModelId}
        polarity={polarity}
        population={population}
        groupIdentity={(groupName) => identity.resolve(groupName)}
        onGroupRecord={(recordItemId) => onNavigate("register", recordItemId)}
    />
  );
}
