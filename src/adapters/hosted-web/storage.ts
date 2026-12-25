import type {
  StagingDiffEnvelope,
  StateSnapshotEnvelope,
  StorageAdapter,
  StorageSaveResult,
} from "../types";
import type { HostedWebConfig } from "./config";

interface ApiStateResponse<TState> {
  mos_id: string;
  base_hash: string;
  etag?: string;
  updated_at: string;
  state: TState;
}

interface ApiConflictResponse {
  error: string;
  base_hash: string;
  etag?: string;
  staging_diff?: StagingDiffEnvelope;
}

export class HostedWebStorageAdapter implements StorageAdapter {
  readonly kind = "hosted-web" as const;
  readonly mosId: string;
  readonly backendLabel: string;
  private readonly apiBaseUrl: string;
  private authToken: string | null = null;

  constructor(config: HostedWebConfig) {
    this.mosId = config.mosId;
    this.apiBaseUrl = config.apiBaseUrl;
    this.backendLabel = `HTTP API (${this.apiBaseUrl}/state)`;
  }

  setAuthToken(token: string | null): void {
    this.authToken = token;
  }

  private headers(extra?: Record<string, string>): Record<string, string> {
    const h: Record<string, string> = {
      Accept: "application/json",
      "X-MOS-ID": this.mosId,
      ...extra,
    };
    if (this.authToken) h.Authorization = `Bearer ${this.authToken}`;
    return h;
  }

  async loadSnapshot<TState = Record<string, unknown>>(
    key = "default",
  ): Promise<StateSnapshotEnvelope<TState> | null> {
    const url = `${this.apiBaseUrl}/state?mos_id=${encodeURIComponent(this.mosId)}&key=${encodeURIComponent(key)}`;
    const res = await fetch(url, { method: "GET", headers: this.headers() });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`HTTP ${res.status} loading state from ${url}`);
    const body = (await res.json()) as ApiStateResponse<TState>;
    return {
      mosId: body.mos_id,
      baseHash: body.base_hash,
      etag: res.headers.get("ETag") ?? body.etag,
      updatedAt: body.updated_at,
      state: body.state,
    };
  }

  async saveSnapshot<TState = Record<string, unknown>>(
    snapshot: StateSnapshotEnvelope<TState>,
    key = "default",
  ): Promise<StorageSaveResult> {
    const url = `${this.apiBaseUrl}/state?mos_id=${encodeURIComponent(this.mosId)}&key=${encodeURIComponent(key)}`;
    const extra: Record<string, string> = { "Content-Type": "application/json" };
    if (snapshot.etag) extra["If-Match"] = snapshot.etag;
    const res = await fetch(url, {
      method: "PUT",
      headers: this.headers(extra),
      body: JSON.stringify({
        mos_id: this.mosId,
        key,
        base_hash: snapshot.baseHash,
        state: snapshot.state,
      }),
    });
    if (res.status === 409) {
      const conflict = (await res.json()) as ApiConflictResponse;
      return {
        ok: false,
        conflict: true,
        baseHash: conflict.base_hash,
        etag: res.headers.get("ETag") ?? conflict.etag,
        serverDiff: conflict.staging_diff,
        message: "409 Conflict: server state changed; review staging diff.",
      };
    }
    if (!res.ok) {
      let detail = "";
      try {
        const body = (await res.json()) as { error?: string; code?: string };
        if (body.error) {
          detail = `: ${body.error}${body.code ? ` (${body.code})` : ""}`;
        }
      } catch {
        // A refusal with no readable body still reports its status.
      }
      return {
        ok: false,
        baseHash: snapshot.baseHash,
        message: `HTTP ${res.status} saving state${detail}.`,
      };
    }
    const saved = (await res.json()) as ApiStateResponse<TState>;
    return {
      ok: true,
      baseHash: saved.base_hash,
      etag: res.headers.get("ETag") ?? saved.etag,
      message: "Synced to hosted API.",
    };
  }

  async listKeys(): Promise<string[]> {
    return ["default"];
  }

  async exportBytes(key = "default"): Promise<Uint8Array | null> {
    const snap = await this.loadSnapshot(key);
    if (!snap) return null;
    return new TextEncoder().encode(JSON.stringify(snap));
  }
}
