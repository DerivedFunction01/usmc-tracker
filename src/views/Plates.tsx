import { usePlateDetail } from "../core/ports";

interface Props {
  selectedPlateId: string | null;
  onSelectPlate: (id: string | null) => void;
}

/** The plate door: the plate index (aggregate) and the one plate
 * with its parts list and its held image (singular). The image
 * resolves from the asset cache by pointer; a plate with no held
 * payload renders its grade and its parts with no image, and no
 * image is manufactured for it. */
export function Plates({ selectedPlateId, onSelectPlate }: Props) {
  const detail = usePlateDetail(selectedPlateId);
  if (!detail.ready) return <p>Import a records pack to open the register.</p>;

  if (!selectedPlateId) {
    return (
      <div>
        <h2>Plate index</h2>
        <table>
          <thead>
            <tr><th>Plate</th><th>System</th><th>Source grade</th><th>Rendition</th><th>Callouts anchored</th></tr>
          </thead>
          <tbody>
            {detail.plates.map((p) => (
              <tr key={String(p.id)}>
                <td>
                  <button className="linklike" onClick={() => onSelectPlate(String(p.id))}>
                    {String(p.id)}
                  </button>
                </td>
                <td>{String(p.system ?? "")}</td>
                <td>{String(p.source_grade ?? "")}</td>
                <td>{String(p.rendition_grade ?? "")}</td>
                <td>{String(p.anchored ?? 0)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!detail.plates.length && <p>No plates stand in this population.</p>}
      </div>
    );
  }

  return (
    <div>
      <button className="linklike" onClick={() => onSelectPlate(null)}>
        Back to the plate index
      </button>
      <h2>{String(detail.plate?.id ?? selectedPlateId)}: {String(detail.plate?.system ?? "")}</h2>
      <p>
        Source grade {String(detail.plate?.source_grade ?? "")}, rendition{" "}
        {String(detail.plate?.rendition_grade ?? "")}. {String(detail.plate?.source_description ?? "")}
      </p>
      {detail.imageUrl ? (
        <img className="plate-image" src={detail.imageUrl} alt={String(detail.plate?.id ?? selectedPlateId)} />
      ) : (
        <p>No image payload for this plate is held in the asset cache.</p>
      )}
      <h3>Parts on this plate: {detail.parts.length}</h3>
      <table>
        <thead>
          <tr><th>Callout</th><th>Item</th><th>Part number</th></tr>
        </thead>
        <tbody>
          {detail.parts.map((item) => (
            <tr key={String(item.id)}>
              <td>{String(item.callout_no ?? "")}</td>
              <td>{String(item.canonical_name || item.name_as_written)}</td>
              <td>{String(item.part_number ?? "")}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {detail.callouts.length > 0 && (
        <p>Anchored callouts served for this plate: {detail.callouts.length}. Where no callout is
        anchored, no highlight is simulated.</p>
      )}
    </div>
  );
}
