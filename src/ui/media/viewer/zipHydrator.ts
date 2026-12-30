/* Headless client-side .zip hydrator (G-C4 v2.7.0). */
import { isPackManifestEntryName, parsePackManifest, readAndHashZip, verifySpatialZipManifest } from "../../../core/ports";
import type { EmbeddedMesh } from "../viewerMath";
import type { Q5FamilyRecord } from "../../../core/domain/itemProjections";

export type { Q5FamilyRecord, Q5InstanceRow } from "../../../core/domain/itemProjections";

export interface HydratedZipResult {
  fileName: string;
  byteLength: number;
  sha256: string | null;
  entryCount: number;
  objCount: number;
  svgCount: number;
  jsonCount: number;
  packKind: "spatial-assets" | "q5-grouped-tools" | "generic-zip";
  /** IO-11: standing only when the zip carried a spatial manifest and
   * every entry verified against it. A refused intake loads nothing:
   * models stands empty and the status line names the refusal. */
  manifestVerified: boolean;
  manifestRefusal: string;
  models: EmbeddedMesh[];
  svgNames: string[];
  q5Families: Q5FamilyRecord[] | null;
  statusLine: string;
}

function inferModelMeta(entryPath: string): { id: string; label: string; queue: string } {
  const parts = entryPath.split("/");
  const base = (parts[parts.length - 1] || entryPath).replace(/\.obj$/i, "");
  const folder = (parts.length > 1 ? parts[parts.length - 2] : "ZIP").toUpperCase();
  const queue = entryPath.includes("Q5-FAM") || folder === "OBJS" ? "Q5" : folder;
  return { id: base, label: base.replace(/[_-]+/g, " "), queue };
}

export function parseObjToEmbeddedMesh(entryPath: string, objText: string): EmbeddedMesh | null {
  const { id, label, queue } = inferModelMeta(entryPath);
  // Enforce LOD 0-3 fastener ban on PAR-12 OBJs
  if (/PAR-12/i.test(id)) return null;

  const v: number[] = [];
  const f: number[][] = [];
  const groups: string[] = [];
  const groupIdx = new Map<string, number>();

  const ensureGroup = (name: string): number => {
    const clean = name.trim() || "default";
    const existing = groupIdx.get(clean);
    if (existing !== undefined) return existing;
    const idx = groups.length;
    groups.push(clean);
    groupIdx.set(clean, idx);
    return idx;
  };

  let curGroup = ensureGroup(id);
  let minX = Infinity, maxX = -Infinity;
  let minY = Infinity, maxY = -Infinity;
  let minZ = Infinity, maxZ = -Infinity;

  const lines = objText.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line || line[0] === "#") continue;
    if (line.startsWith("v ")) {
      const toks = line.split(/\s+/);
      if (toks.length >= 4) {
        const x = parseFloat(toks[1]);
        const y = parseFloat(toks[2]);
        const z = parseFloat(toks[3]);
        if (Number.isFinite(x) && Number.isFinite(y) && Number.isFinite(z)) {
          v.push(x, y, z);
          if (x < minX) minX = x; if (x > maxX) maxX = x;
          if (y < minY) minY = y; if (y > maxY) maxY = y;
          if (z < minZ) minZ = z; if (z > maxZ) maxZ = z;
        }
      }
    } else if (line.startsWith("g ") || line.startsWith("o ")) {
      curGroup = ensureGroup(line.slice(2));
    } else if (line.startsWith("f ")) {
      const toks = line.split(/\s+/).slice(1);
      if (toks.length < 3) continue;
      const vertCount = v.length / 3;
      const face: number[] = [curGroup];
      let valid = true;
      for (let k = 0; k < toks.length; k++) {
        const rawIdx = parseInt(toks[k].split("/")[0], 10);
        if (!Number.isFinite(rawIdx) || rawIdx === 0) { valid = false; break; }
        const vi = rawIdx > 0 ? rawIdx - 1 : vertCount + rawIdx;
        if (vi < 0 || vi >= vertCount) { valid = false; break; }
        face.push(vi);
      }
      if (valid && face.length >= 4) f.push(face);
    }
  }

  const vertCount = v.length / 3;
  if (vertCount === 0 || f.length === 0) return null;

  const cx = (minX + maxX) * 0.5;
  const cy = (minY + maxY) * 0.5;
  const cz = (minZ + maxZ) * 0.5;
  const span = Math.max(maxX - minX, maxY - minY, maxZ - minZ, 0.1);

  return {
    id,
    label,
    queue,
    basis: "proxy",
    dimensional_claim: false,
    vert_count: vertCount,
    face_count: f.length,
    group_count: groups.length,
    groups,
    center: [cx, cy, cz],
    span,
    bbox: [minX, minY, minZ, maxX, maxY, maxZ],
    v,
    f,
  };
}

export async function hydrateSpatialZip(file: File): Promise<HydratedZipResult> {
  const rawBytes = new Uint8Array(await file.arrayBuffer());

  const { files, sha256, integrityTag } = await readAndHashZip(rawBytes);
  const manifestResult = await verifySpatialZipManifest(files);
  if (manifestResult && !manifestResult.accepted) {
    return {
      fileName: file.name,
      byteLength: rawBytes.byteLength,
      sha256,
      entryCount: 0,
      objCount: 0,
      svgCount: 0,
      jsonCount: 0,
      packKind: "generic-zip",
      manifestVerified: false,
      manifestRefusal: manifestResult.refusalReason,
      models: [],
      svgNames: [],
      q5Families: null,
      statusLine: `refused ${file.name}: ${manifestResult.refusalReason}`,
    };
  }
  const entryNames = Object.keys(files).filter(
    (name) => !name.endsWith("/") && !name.startsWith("__MACOSX/"),
  );
  const decoder = new TextDecoder("utf-8");

  const models: EmbeddedMesh[] = [];
  const svgNames: string[] = [];
  let q5Families: Q5FamilyRecord[] | null = null;
  let objCount = 0;
  let svgCount = 0;
  let jsonCount = 0;
  let sawPackManifest = false;
  let packKind: HydratedZipResult["packKind"] = "generic-zip";

  for (const name of entryNames) {
    const low = name.toLowerCase();
    if (low.endsWith(".obj")) {
      objCount++;
      const parsed = parseObjToEmbeddedMesh(name, decoder.decode(files[name]));
      if (parsed) models.push(parsed);
    } else if (low.endsWith(".svg")) {
      svgCount++;
      svgNames.push(name);
    } else if (low.endsWith(".json")) {
      jsonCount++;
      if (isPackManifestEntryName(low)) {
        try {
          const parsed = JSON.parse(decoder.decode(files[name])) as Record<string, unknown>;
          try {
            parsePackManifest(parsed);
            sawPackManifest = true;
          } catch {
            // Not a pack manifest under the schema of record; the
            // class-record readings below still apply to the entry.
          }
          if (parsed.queue === "Q5_GROUPED_TOOL_FAMILIES" && Array.isArray(parsed.families)) {
            packKind = "q5-grouped-tools";
            q5Families = (parsed.families as Array<Record<string, unknown>>).map((fam) => ({
              family_id: String(fam.family_id || ""),
              code: String(fam.code || ""),
              name: String(fam.name || ""),
              short_name: String(fam.short_name || ""),
              obj_archetype: String(fam.obj_archetype || ""),
              svg_archetype: String(fam.svg_archetype || ""),
              mesh_stats: (fam.mesh_stats as { vertices: number; faces: number; triangles: number }) || {
                vertices: 0, faces: 0, triangles: 0,
              },
              instance_count: Number(fam.instance_count || 0),
              kit_breakdown: (fam.kit_breakdown as Record<string, number>) || {},
              instances: Array.isArray(fam.instances)
                ? (fam.instances as Array<Record<string, unknown>>).map((inst) => ({
                    id: String(inst.id || ""),
                    n: String(inst.name || inst.n || ""),
                    k: String(inst.kit_membership || inst.k || ""),
                    e: String(inst.etched_or_control_id || inst.e || ""),
                    s:
                      typeof inst.parsed_size === "object" && inst.parsed_size !== null
                        ? [
                            (inst.parsed_size as Record<string, unknown>).drive_in
                              ? `${String((inst.parsed_size as Record<string, unknown>).drive_in)}" dr`
                              : "",
                            String((inst.parsed_size as Record<string, unknown>).size_label || ""),
                          ]
                            .filter(Boolean)
                            .join(", ") || String(inst.name || inst.n || "")
                        : String(inst.parsed_size || inst.s || inst.name || ""),
                    st: String(inst.status || inst.st || "present"),
                    l: String(inst.location_id || inst.l || ""),
                  }))
                : [],
            }));
          }
        } catch {
          // Ignore non-manifest JSON errors cleanly
        }
      }
    }
  }

  if (packKind === "generic-zip" && (sawPackManifest || objCount > 20)) {
    packKind = "spatial-assets";
  }

  const label = packKind === "q5-grouped-tools" ? "Q5 Grouped" : `${entryNames.length} entries`;
  const statusLine = `hydrated ${file.name}: ${objCount} OBJ, ${svgCount} SVG, ${jsonCount} JSON (${label}, ${integrityTag})`;

  return {
    fileName: file.name,
    byteLength: rawBytes.byteLength,
    sha256,
    entryCount: entryNames.length,
    objCount,
    svgCount,
    jsonCount,
    packKind,
    manifestVerified: manifestResult !== null,
    manifestRefusal: "",
    models,
    svgNames,
    q5Families,
    statusLine: manifestResult ? `${statusLine} (spatial manifest verified)` : statusLine,
  };
}
