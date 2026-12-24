import { usePlateDetail } from "../core/ports";
import { Button, DataTable } from "../ui";

interface Props {
  selectedPlateId: string | null;
  onSelectPlate: (id: string | null) => void;
}

/* The plate door: the plate index (aggregate) and the one plate */
export function Plates({ selectedPlateId, onSelectPlate }: Props) {
  const detail = usePlateDetail(selectedPlateId);
  if (!detail.ready) return <p>Import a records pack to open the register.</p>;

  if (!selectedPlateId) {
    return (
      <div>
        <h2>Plate index</h2>
        <DataTable scroll={false}>
          <thead>
            <tr><th>Plate</th><th>System</th><th>Source grade</th><th>Rendition</th><th>Callouts anchored</th></tr>
          </thead>
          <tbody>
            {detail.plates.map((p) => (
              <tr key={String(p.id)}>
                <td>
                  <Button className="linklike" onClick={() => onSelectPlate(String(p.id))}>
                    {String(p.id)}
                  </Button>
                </td>
                <td>{String(p.system || p.title || "")}</td>
                <td>{String(p.source_grade || (p.figure_no ? `Fig. ${p.figure_no}` : "N/A"))}</td>
                <td>{String(p.rendition_grade || (Number(p.anchored) > 0 ? "Vector SVG (anchored)" : "Vector SVG"))}</td>
                <td>{String(p.anchored ?? 0)}</td>
              </tr>
            ))}
          </tbody>
        </DataTable>
        {!detail.plates.length && <p>No plates stand in this population.</p>}
      </div>
    );
  }

  return (
    <div>
      <Button className="linklike" onClick={() => onSelectPlate(null)}>
        Back to the plate index
      </Button>
      <h2>{String(detail.plate?.id ?? selectedPlateId)}: {String(detail.plate?.system || detail.plate?.title || "")}</h2>
      <p>
        Source grade {String(detail.plate?.source_grade || (detail.plate?.figure_no ? `Fig. ${detail.plate.figure_no}` : "N/A"))}, rendition{" "}
        {String(detail.plate?.rendition_grade || (detail.callouts.length > 0 ? "Vector SVG (anchored)" : "Vector SVG"))}. {String(detail.plate?.source_description ?? "")}
      </p>
      {detail.imageUrl ? (
        <img className="plate-image" src={detail.imageUrl} alt={String(detail.plate?.id ?? selectedPlateId)} />
      ) : (
        <p>No image payload for this plate is held in the asset cache.</p>
      )}
      <h3>Parts on this plate: {detail.parts.length}</h3>
      <DataTable scroll={false}>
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
      </DataTable>
      {detail.callouts.length > 0 && (
        <p>Anchored callouts served for this plate: {detail.callouts.length}. Where no callout is
        anchored, no highlight is simulated.</p>
      )}
    </div>
  );
}
