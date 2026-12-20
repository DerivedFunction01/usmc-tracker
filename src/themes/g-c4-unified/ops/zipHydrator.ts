/** Headless client-side .zip unpacker & hydrator (G-C4 v2.1, UX-S10 / closes v1.8 P2-2).
 * Pure offline JS: parses ZIP Central Directory + decompresses via native
 * DecompressionStream('deflate-raw') with pure-JS fflate.inflateSync fallback.
 * Zero CDN, zero local server, zero sibling fetch(). Compatible with both:
 *   - eaf-spatial-assets-v2.1.zip (62 OBJs / 79 SVGs / 2 JSONs)
 *   - Queue 5 eaf-q5-grouped-tools-v1.zip (11 OBJs / 11 SVGs / manifest.json)
 */
import { inflateSync } from "fflate";
import type { EmbeddedMesh } from "./viewerMath";

export interface ZipEntryMeta {
  name: string;
  method: number;
  compSize: number;
  uncompSize: number;
  localOffset: number;
}

export interface Q5InstanceRow {
  id: string;
  n: string;
  k: string;
  e: string;
  s: string;
  st: string;
  l: string;
}

export interface Q5FamilyRecord {
  family_id: string;
  code: string;
  name: string;
  short_name: string;
  obj_archetype: string;
  svg_archetype: string;
  mesh_stats: { vertices: number; faces: number; triangles: number };
  instance_count: number;
  kit_breakdown: Record<string, number>;
  instances: Q5InstanceRow[];
}

export interface HydratedZipResult {
  fileName: string;
  byteLength: number;
  entryCount: number;
  objCount: number;
  svgCount: number;
  jsonCount: number;
  packKind: "spatial-assets" | "q5-grouped-tools" | "generic-zip";
  models: EmbeddedMesh[];
  svgNames: string[];
  q5Families: Q5FamilyRecord[] | null;
  statusLine: string;
}

function findEocdOffset(view: DataView): number {
  const minOffset = Math.max(0, view.byteLength - 65557);
  for (let i = view.byteLength - 22; i >= minOffset; i--) {
    if (view.getUint32(i, true) === 0x06054b50) return i;
  }
  return -1;
}

export function listZipEntries(buffer: ArrayBuffer): ZipEntryMeta[] {
  const view = new DataView(buffer);
  const bytes = new Uint8Array(buffer);
  const eocd = findEocdOffset(view);
  if (eocd < 0) throw new Error("Invalid .zip archive (missing EOCD signature)");

  const totalEntries = view.getUint16(eocd + 10, true);
  const cdOffset = view.getUint32(eocd + 16, true);
  const decoder = new TextDecoder("utf-8");
  const entries: ZipEntryMeta[] = [];

  let pos = cdOffset;
  for (let i = 0; i < totalEntries; i++) {
    if (pos + 46 > view.byteLength || view.getUint32(pos, true) !== 0x02014b50) break;
    const method = view.getUint16(pos + 10, true);
    const compSize = view.getUint32(pos + 20, true);
    const uncompSize = view.getUint32(pos + 24, true);
    const nameLen = view.getUint16(pos + 28, true);
    const extraLen = view.getUint16(pos + 30, true);
    const commentLen = view.getUint16(pos + 32, true);
    const localOffset = view.getUint32(pos + 42, true);
    const name = decoder.decode(bytes.subarray(pos + 46, pos + 46 + nameLen));
    entries.push({ name, method, compSize, uncompSize, localOffset });
    pos += 46 + nameLen + extraLen + commentLen;
  }
  return entries;
}

async function decompressEntryBytes(buffer: ArrayBuffer, entry: ZipEntryMeta): Promise<Uint8Array> {
  const view = new DataView(buffer);
  const bytes = new Uint8Array(buffer);
  const loc = entry.localOffset;
  if (loc + 30 > view.byteLength || view.getUint32(loc, true) !== 0x04034b50) {
    throw new Error(`Corrupt local header for ${entry.name}`);
  }
  const nameLen = view.getUint16(loc + 26, true);
  const extraLen = view.getUint16(loc + 28, true);
  const dataStart = loc + 30 + nameLen + extraLen;
  const rawSlice = bytes.subarray(dataStart, dataStart + entry.compSize);

  if (entry.method === 0) return rawSlice;
  if (entry.method !== 8) throw new Error(`Unsupported compression method ${entry.method} in ${entry.name}`);

  // Prefer native DecompressionStream('deflate-raw') when available, fallback to pure-JS fflate.
  if (typeof DecompressionStream !== "undefined") {
    try {
      const ds = new DecompressionStream("deflate-raw");
      const stream = new Blob([rawSlice]).stream().pipeThrough(ds);
      const outBuf = await new Response(stream).arrayBuffer();
      return new Uint8Array(outBuf);
    } catch {
      return inflateSync(rawSlice);
    }
  }
  return inflateSync(rawSlice);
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
  const buffer = await file.arrayBuffer();
  const entries = listZipEntries(buffer).filter((e) => !e.name.endsWith("/") && !e.name.startsWith("__MACOSX/"));
  const decoder = new TextDecoder("utf-8");

  const models: EmbeddedMesh[] = [];
  const svgNames: string[] = [];
  let q5Families: Q5FamilyRecord[] | null = null;
  let objCount = 0;
  let svgCount = 0;
  let jsonCount = 0;
  let packKind: HydratedZipResult["packKind"] = "generic-zip";

  for (const entry of entries) {
    const low = entry.name.toLowerCase();
    if (low.endsWith(".obj")) {
      objCount++;
      const bytes = await decompressEntryBytes(buffer, entry);
      const parsed = parseObjToEmbeddedMesh(entry.name, decoder.decode(bytes));
      if (parsed) models.push(parsed);
    } else if (low.endsWith(".svg")) {
      svgCount++;
      svgNames.push(entry.name);
    } else if (low.endsWith(".json")) {
      jsonCount++;
      if (low === "manifest.json" || low.endsWith("/manifest.json")) {
        const bytes = await decompressEntryBytes(buffer, entry);
        try {
          const parsed = JSON.parse(decoder.decode(bytes)) as Record<string, unknown>;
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
                    s: typeof inst.parsed_size === "object" && inst.parsed_size !== null ? [((inst.parsed_size as Record<string, unknown>).drive_in ? `${String((inst.parsed_size as Record<string, unknown>).drive_in)}" dr` : ""), String((inst.parsed_size as Record<string, unknown>).size_label || "")].filter(Boolean).join(" · ") || String(inst.name || inst.n || "") : String(inst.parsed_size || inst.s || inst.name || ""),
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

  if (packKind === "generic-zip" && (file.name.toLowerCase().includes("spatial-assets") || objCount > 20)) {
    packKind = "spatial-assets";
  }

  const label = packKind === "q5-grouped-tools" ? "Q5 Grouped" : `${entries.length} entries`;
  const statusLine = `hydrated ${file.name} · ${objCount} OBJ / ${svgCount} SVG / ${jsonCount} JSON (${label})`;

  return {
    fileName: file.name,
    byteLength: buffer.byteLength,
    entryCount: entries.length,
    objCount,
    svgCount,
    jsonCount,
    packKind,
    models,
    svgNames,
    q5Families,
    statusLine,
  };
}
