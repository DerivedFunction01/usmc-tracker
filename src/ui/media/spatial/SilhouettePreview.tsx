import { useMemo } from "react";
import { parseObjToEmbeddedMesh } from "../viewer/zipHydrator";
import { buildOrthoSvgPaths } from "../viewerMath";

export interface SilhouetteSlot {
  id: string;
  /** An unreturned slot renders as a dashed ghost outline. */
  ghost: boolean;
}

export interface SilhouettePreviewProps {
  /** The family's id, naming its archetype geometry. */
  familyId: string;
  /** The family's own archetype OBJ text, or null where none stands. */
  objText: string | null;
  /** The drawer slots the preview carries, in standing order. */
  slots: readonly SilhouetteSlot[];
  label: string;
}

const SLOT_W = 32;

/**
 * A grouped family's drawer-slot silhouette preview: the family's
 * archetype rendered as an orthographic silhouette from its own
 * geometry (the standing ortho engine over the pack's OBJ asset),
 * over the drawer-slot strip where an unreturned slot stands as a
 * dashed ghost outline.
 */
export function SilhouettePreview({ familyId, objText, slots, label }: SilhouettePreviewProps) {
  const silhouettePath = useMemo(() => {
    if (!objText) return null;
    const mesh = parseObjToEmbeddedMesh(`objs/${familyId}.obj`, objText);
    if (!mesh || mesh.f.length === 0) return null;
    return buildOrthoSvgPaths(mesh, "side", "STATIONARY");
  }, [familyId, objText]);

  return (
    <div className="ui-silhouette">
      {silhouettePath && (
        <svg
          className="ui-silhouette-svg"
          viewBox="0 0 120 96"
          role="img"
          aria-label={`${label} archetype silhouette`}
        >
          <path className="ui-silhouette-path" d={silhouettePath} />
        </svg>
      )}
      {slots.length > 0 && (
        <svg
          className="ui-silhouette-slots"
          viewBox={`0 0 ${Math.max(240, slots.length * SLOT_W)} 28`}
          role="img"
          aria-label={`${label} drawer slots`}
        >
          {slots.map((slot, idx) => {
            const sx = idx * SLOT_W + 2;
            return (
              <g key={`slot-${slot.id}`}>
                <rect
                  className={`ui-silhouette-slot${slot.ghost ? " is-ghost" : ""}`}
                  x={sx}
                  y={3}
                  width={26}
                  height={22}
                  rx={2}
                />
                <text
                  className={`ui-silhouette-slot-label${slot.ghost ? " is-ghost" : ""}`}
                  x={sx + 13}
                  y={16.5}
                >
                  {slot.id.slice(-3)}
                </text>
              </g>
            );
          })}
        </svg>
      )}
    </div>
  );
}
