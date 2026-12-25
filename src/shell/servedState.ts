/* The deployment's served state, client side. On the hosted
 * face the maintenance board's tasks stand in the deployment's
 * own store behind /api/state, so work recorded on the board
 * reads back on a cold opening in any browser, not only the one
 * that wrote it. The standalone face, and any origin the API
 * cannot reach, keeps the local store alone: a refused or
 * unreachable write never discards the local standing, and the
 * sync claims nothing it did not read back. */
import type { MmpTask } from "../core/domain/plan/mmpSchema";
import { WRITE_TOKEN_STORAGE_KEY } from "../core/ports/facades/packScope";

const STATE_KEY = "mmp-tasks";
const WRITE_TOKEN_KEY = WRITE_TOKEN_STORAGE_KEY;

/** The operator write token a guarded deployment requires
 * before a state write stands: it stands in the browser's
 * local store alone, is solicited on the board surface at
 * the write act a guarded deployment refuses for it, and
 * is presented only on state writes; reads never carry
 * it. Empty when none stands, and a tokenless write on a
 * guarded deployment is refused, the local store keeping
 * the board. */
export function loadOperatorWriteToken(): string {
  try {
    return window.localStorage.getItem(WRITE_TOKEN_KEY) ?? "";
  } catch {
    return "";
  }
}

export function saveOperatorWriteToken(token: string): void {
  try {
    if (token) window.localStorage.setItem(WRITE_TOKEN_KEY, token);
    else window.localStorage.removeItem(WRITE_TOKEN_KEY);
  } catch { /* localStorage may not stand on this origin */ }
}

interface ServedStateRecord {
  base_hash: string;
  version: number;
  state: Record<string, unknown>;
}

export interface ServedMmpTasks {
  /** The tasks standing in the served doc, or null when the doc
   * carries none yet (the local restore stands, and pushes arm
   * against the doc's hash). */
  tasks: MmpTask[] | null;
  baseHash: string;
  doc: Record<string, unknown>;
}

/** The sync stands only where the deployment serves its API
 * beside the face: the hosted build over http(s). */
export function servedStateReachable(): boolean {
  if (typeof window === "undefined" || typeof fetch === "undefined") return false;
  if (!/^https?:$/.test(window.location.protocol)) return false;
  return typeof __BUILD_TARGET__ !== "undefined" && __BUILD_TARGET__ === "hosted-web";
}

async function getServedDoc(packId: string): Promise<ServedStateRecord | null> {
  try {
    const res = await fetch(
      `api/state?pack_id=${encodeURIComponent(packId)}&key=${encodeURIComponent(STATE_KEY)}`
    );
    if (!res.ok) return null;
    const record = (await res.json()) as ServedStateRecord;
    if (!record || typeof record.base_hash !== "string" || !record.state) return null;
    return record;
  } catch {
    return null;
  }
}

/** Read the board's served doc for a pack. Null when the served
 * state cannot be reached; the caller keeps its local standing. */
export async function loadServedMmpTasks(packId: string): Promise<ServedMmpTasks | null> {
  const record = await getServedDoc(packId);
  if (!record) return null;
  const raw = record.state.mmp_tasks;
  return {
    tasks: Array.isArray(raw) ? (raw as MmpTask[]) : null,
    baseHash: record.base_hash,
    doc: record.state,
  };
}

export interface ServedWriteOutcome {
  /** The standing hash after the write, or null when the
   * write did not stand. */
  hash: string | null;
  /** The deployment refused the write for the operator
   * write token (a guarded deployment's 403): the board
   * surface solicits the token at this act. */
  refused: boolean;
}

/** Write the board's tasks into the served doc, preserving the
 * doc's standing fields, under the API's optimistic-concurrency
 * precondition. A conflict re-reads the doc and retries once
 * against its fresh hash. The outcome names the standing hash
 * after the write, or null when the write did not stand (a
 * second conflict, an unreachable API), and whether the
 * refusal was the guarded deployment's token refusal. */
export async function saveServedMmpTasks(
  packId: string,
  tasks: MmpTask[],
  baseHash: string,
  doc: Record<string, unknown>
): Promise<ServedWriteOutcome> {
  let hash = baseHash;
  let standing = doc;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      const token = loadOperatorWriteToken();
      if (token) headers.Authorization = `Bearer ${token}`;
      const res = await fetch("api/state", {
        method: "PUT",
        headers,
        body: JSON.stringify({
          pack_id: packId,
          key: STATE_KEY,
          base_hash: hash,
          actor: "hosted-web",
          state: { ...standing, mmp_tasks: tasks },
        }),
      });
      if (res.ok) {
        const record = (await res.json()) as ServedStateRecord;
        return {
          hash: typeof record?.base_hash === "string" ? record.base_hash : null,
          refused: false,
        };
      }
      if (res.status === 403) return { hash: null, refused: true };
      if (res.status !== 409) return { hash: null, refused: false };
      const fresh = await getServedDoc(packId);
      if (!fresh) return { hash: null, refused: false };
      hash = fresh.base_hash;
      standing = fresh.state;
    } catch {
      return { hash: null, refused: false };
    }
  }
  return { hash: null, refused: false };
}
