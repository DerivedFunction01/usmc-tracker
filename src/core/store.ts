/* The application store: the working state behind the surfaces. */
import { TrackerDb, type Row } from "./db";
import { openAssetCache, type AssetCache } from "./assets";
import {
  openWorkingState, type CompositeWorkingState, type Sentinel,
  type MemberSelection,
} from "./workstate";
import { sha256Hex } from "./hash";
import {
  createTombstone, signatureLine, stampAct,
  type SessionIdentity, type TombstoneRecord,
} from "./domain/persistence";
import starterRecordsByPack from "virtual:starter-records";
import { lazyPackDataKey } from "./lazyPackData";
import {
  decodeBase64ToBytes,
  getAllowedPackIds,
  getDefaultStarterPackId,
  getPackDescriptor,
  SENTINEL_STORAGE_KEY,
  UNLOADED_STORAGE_KEY,
  normalizePackKey,
  packStorageKey,
  resolvePackIdFromUrl,
} from "./packIsolation";
import {
  readPack, readPackAsync, readManifest, writeRecordsPack, writeAssetPack, PACK_MANIFEST_NAME,
  readWaveAState,
  type RecordsManifest, type AssetManifest,
} from "./packio";
import { ServedPayloadResolver } from "./store/servedPayloads";
import { loadWaveAState, saveWaveAState } from "./waveA/waveAStateAdapter";
import type { WaveAState } from "./domain/waveATypes";

/** Yield the main thread between mount stages (RP-407): no single
 * task carries a whole stage of the records mount. */
export function yieldTask(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

export type {
  ImportReport, RequiredAsset, PackDivergence, StorageReport,
} from "./store/storeTypes";
import type {
  ImportReport as ImportReportT, RequiredAsset as RequiredAssetT,
  PackDivergence as PackDivergenceT, StorageReport as StorageReportT,
} from "./store/storeTypes";

export class TrackerStore {
  db: TrackerDb | null = null;
  cache: AssetCache | null = null;
  workState: CompositeWorkingState | null = null;
  sentinel: Sentinel | null = null;
  report: StorageReportT = {
    persisted: null, usageBytes: null, opfsAvailable: null,
    fileSystemAccess: false, restoredFromStorage: false,
    localStorageSentinel: null, workingStateSelection: null,
  };
  manifest: RecordsManifest | null = null;
  divergence: PackDivergenceT | null = null;
  missingPackId: string | null = null;
  activePackKey: string | null = null;
  private initStarted = false;
  sessionAssets = new Map<string, { assetId: string; storageKey: string; bytes: Uint8Array; sha256: string; byteSize: number; kind: string; renditionOf: string | null }>();
  private objectUrls = new Map<string, string>();
  private persistRequested = false;
  private listeners = new Set<() => void>();
  private version = 0;
  /** The content epoch of the standing database: it advances on a
   * records mutation and on a database replacement whose identity
   * differs, and stands still across a re-mount of the same
   * database, so projections keyed on it (RP-407 part 3) reuse
   * their standing form instead of re-running over the population. */
  private contentEpoch = 0;
  private servedPayloads = new ServedPayloadResolver({
    getCache: () => this.cache,
    getPopulation: () => this.population,
    sessionBytes: (key) => this.sessionAssets.get(key)?.bytes ?? null,
  });

  /** The standing database's identity (RP-407 part 3): population
   * plus store lineage (the pack id and its lineage chain). */
  get databaseIdentity(): string {
    return `${this.population}|${this.manifest?.pack_id ?? ""}|${(this.manifest?.lineage ?? []).join(">")}`;
  }

  /** The key the served projections stand on: the database
   * identity plus its content epoch, never the version counter. */
  get projectionKey(): string {
    return `${this.databaseIdentity}|${this.contentEpoch}`;
  }
  private starterRecordsBytesCache = new Map<string, Promise<Uint8Array | null>>();

  /** The starter records' bytes for one pack, by carriage form.
   * Where the build embeds them (the standalone forms), the
   * module's base64 zip decodes in place. On the hosted face the
   * module is a per-destination split marker (RP-308) and the
   * pack's records zip is fetched as bytes from the served packs
   * tree, single-encoded: the zip itself, carried once, never a
   * base64 payload inside a JSON payload. Null where the pack
   * carries no records zip on this face. */
  private starterRecordsBytes(packId: string): Promise<Uint8Array | null> {
    const key = normalizePackKey(packId);
    if (!key) return Promise.resolve(null);
    const cached = this.starterRecordsBytesCache.get(key);
    if (cached) return cached;
    const promise = (async (): Promise<Uint8Array | null> => {
      const embedded = (starterRecordsByPack ?? {}) as unknown as Record<string, unknown>;
      const carried = embedded[key];
      if (typeof carried === "string" && carried) {
        return decodeBase64ToBytes(carried);
      }
      if (!lazyPackDataKey(starterRecordsByPack)) return null;
      const desc = getPackDescriptor(key);
      if (!desc?.records_pack_file) return null;
      try {
        const res = await fetch(`packs/${key}/${desc.records_pack_file}`);
        if (!res.ok) return null;
        return new Uint8Array(await res.arrayBuffer());
      } catch {
        return null;
      }
    })();
    this.starterRecordsBytesCache.set(key, promise);
    return promise;
  }

  /** Reactive subscription interface for headless ports (G1). */
  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => { this.listeners.delete(listener); };
  };

  getSnapshot = (): number => this.version;

  private emit(): void {
    this.version += 1;
    for (const listener of [...this.listeners]) {
      listener();
    }
  }

  notify(): void {
    this.emit();
  }

  async init(): Promise<void> {
    if (this.initStarted) return;
    this.initStarted = true;
    if (!this.cache) this.cache = await openAssetCache();
    if (!this.workState) {
      this.workState = await openWorkingState();
      this.report.workingStateSelection = this.workState.selection;
      await this.detectStorage();
      const requested = resolvePackIdFromUrl();
      if (requested) {
        const desc = getPackDescriptor(requested);
        if (!desc) {
          // Fail closed: explicit missing-pack state, zero cross-pack fallback.
          this.missingPackId = requested;
          this.activePackKey = null;
          this.emit();
          return;
        }
        this.missingPackId = null;
        await this.restoreWorkingState();
        if (this.db && normalizePackKey(this.population) === normalizePackKey(desc.pack_id)) {
          this.activePackKey = normalizePackKey(desc.pack_id);
          this.emit();
          return;
        }
        const starterBytes = await this.starterRecordsBytes(desc.pack_id);
        if (starterBytes) {
          await this.loadRecordsPackInternal(starterBytes);
          this.activePackKey = normalizePackKey(desc.pack_id);
          this.emit();
          return;
        }
        this.missingPackId = normalizePackKey(desc.pack_id);
        this.emit();
        return;
      }
      await this.restoreWorkingState();
      if (this.db) {
        this.activePackKey = normalizePackKey(this.population);
        this.emit();
        return;
      }
      // Fresh load with no ?pack= param and no surviving working
      // state. The hosted face opens on the served default (the
      // registry rule the server states its default by), unless a
      // deliberate unload stands on this origin: the unload marker
      // outlives the open that follows it, and only a mount act
      // clears it. The standalone face opens unloaded: its first
      // face is the no-pack form, and a population stands only by
      // an act.
      let unloadStands = false;
      try {
        unloadStands = localStorage.getItem(UNLOADED_STORAGE_KEY) === "1";
      } catch { /* localStorage may not stand on this origin */ }
      if (!unloadStands && typeof __BUILD_TARGET__ !== "undefined" && __BUILD_TARGET__ === "hosted-web") {
        const defaultId = getDefaultStarterPackId();
        const starterBytes = defaultId ? await this.starterRecordsBytes(defaultId) : null;
        if (defaultId && starterBytes) {
          await this.loadRecordsPackInternal(starterBytes);
          this.activePackKey = defaultId;
        }
      }
      this.emit();
    }
  }

  /** Sentinel read-back, persisted(), estimate() usage, and the
   * feature probes, run at every open before any act is offered. */
  private async detectStorage(): Promise<void> {
    try {
      if (navigator.storage?.persisted) {
        this.report.persisted = await navigator.storage.persisted();
      }
      if (navigator.storage?.estimate) {
        const estimate = await navigator.storage.estimate();
        this.report.usageBytes = estimate.usage ?? null;
      }
    } catch { /* the report carries nulls; the surface says so */ }
    try {
      if (navigator.storage?.getDirectory) {
        await navigator.storage.getDirectory();
        this.report.opfsAvailable = true;
      }
    } catch {
      this.report.opfsAvailable = false;
    }
    this.report.fileSystemAccess =
      typeof (window as unknown as { showSaveFilePicker?: unknown }).showSaveFilePicker === "function";
    try {
      this.report.localStorageSentinel = localStorage.getItem(SENTINEL_STORAGE_KEY);
    } catch {
      this.report.localStorageSentinel = null;
    }
  }

  /** A working state whose sentinel survived is restored as the
   * working copy; its lineage is the sentinel's. Absence is the
   * normal wiped/fresh case: the app opens to the import act. */
  private async restoreWorkingState(): Promise<void> {
    if (this.db || !this.workState) return;
    const held = await this.workState.load();
    if (!held) return;
    this.db = await TrackerDb.open(held.dbBytes);
    this.contentEpoch += 1;
    this.resetServedIndex();
    this.sentinel = held.sentinel;
    const counts = this.served<Record<string, number>>("counts") ?? {};
    this.manifest = {
      pack_kind: "records",
      pack_id: held.sentinel.packId,
      parent_pack_id: held.sentinel.parentPackId,
      lineage: held.sentinel.lineage,
      exporter: held.sentinel.exporter,
      exported_at: held.sentinel.exportedAt,
      population: held.sentinel.population,
      db_file: "tracker.db",
      db_sha256: held.sentinel.packId,
      db_bytes: held.dbBytes.length,
      counts,
      served_as_of: "",
      served_derivations: [],
    };
    this.report.restoredFromStorage = true;
  }

  /** Write the working database and its sentinel back at a save
   * point (import, a mutating act's close, export). */
  private async persistWorking(): Promise<void> {
    if (!this.db || !this.manifest || !this.workState || !this.sentinel) return;
    try {
      // RP-407: the export-bytes stage stands apart from the save
      // stage, yielded between, never fused into the mount's task.
      await yieldTask();
      const dbBytes = this.db.exportBytes();
      await yieldTask();
      await this.workState.save({
        dbBytes,
        sentinel: this.sentinel,
      });
    } catch { /* storage loss is detected at the next open, by the sentinel */ }
    try {
      // The secondary probe surface: a value here that does not
      // survive is itself a detection result, never a store.
      const sentinelKey = packStorageKey(this.sentinel.population, "sentinel");
      const sentinelPayload = JSON.stringify({ packId: this.sentinel.packId, population: this.sentinel.population, savedAt: new Date().toISOString() });
      localStorage.setItem(sentinelKey, sentinelPayload);
      localStorage.setItem(SENTINEL_STORAGE_KEY, sentinelPayload);
    } catch { /* localStorage on file:// is undefined behavior; tolerated */ }
  }

  /* A records-mutating act has landed: the working state is */
  async afterMutation(): Promise<void> {
    if (this.sentinel) this.sentinel.dirty = true;
    this.contentEpoch += 1;
    this.emit();
    if (!this.persistRequested && navigator.storage?.persist) {
      this.persistRequested = true;
      try {
        this.report.persisted = await navigator.storage.persist();
      } catch { /* the standing result stands as not granted */ }
    }
    await this.persistWorking();
    this.emit();
  }

  get storageForm(): string {
    return this.cache ? this.cache.form : "not opened";
  }

  get workingStateForm(): string {
    return this.workState ? this.workState.form : "not opened";
  }

  get population(): string {
    return this.manifest?.population ?? "";
  }

  get packId(): string | null {
    return this.manifest?.pack_id ?? null;
  }

  /** Assets whose payloads the open records require: local,
   * stored, not an original (originals travel by hash only), one
   * entry per storage key (a range shares its parent's key). */
  requiredAssets(): RequiredAssetT[] {
    if (!this.db) return [];
    return this.db.query(
      `SELECT id, storage_key, sha256, byte_size, kind FROM assets
        WHERE scheme = 'local'
          AND COALESCE(status, 'stored') != 'payload_removed'
          AND rendition_state IS NULL
          AND storage_key != ''
        GROUP BY storage_key ORDER BY id`
    ) as unknown as RequiredAssetT[];
  }

  /** Remove an asset's payload (CP-27): the removal writes a
   * tombstone record carrying the payload's content address and
   * the session identity's act stamp (CP-32), drops the held
   * payload, and marks the asset removed, so the removal stands
   * proven and travels with the pack. Returns the tombstone, or
   * null where the asset does not stand in the records. */
  removeAssetPayload(
    assetId: string,
    identity: SessionIdentity,
    reason: string,
    at: string,
  ): TombstoneRecord | null {
    if (!this.db) return null;
    const row = this.db.queryOne(
      "SELECT id, storage_key, sha256, byte_size FROM assets WHERE id = ?",
      [assetId],
    );
    if (!row) return null;
    const tombstone = createTombstone(
      {
        id: String(row.id),
        storageKey: String(row.storage_key ?? ""),
        sha256: String(row.sha256 ?? ""),
        byteSize: Number(row.byte_size ?? 0),
      },
      stampAct(identity, at),
      reason,
    );
    this.db.recordTombstone(tombstone);
    this.sessionAssets.delete(tombstone.storageKey);
    this.emit();
    return tombstone;
  }

  /** The pack's tombstone records, served ready for the surfaces
   * and for pack export. */
  tombstones(): TombstoneRecord[] {
    if (!this.db) return [];
    return this.db.tombstoneRows().map((r) => ({
      schema: "tracker-tombstone-v1",
      assetId: String(r.asset_id),
      storageKey: String(r.storage_key ?? ""),
      sha256: String(r.sha256 ?? ""),
      byteSize: Number(r.byte_size ?? 0),
      removedAt: String(r.removed_at ?? ""),
      removedBy: JSON.parse(String(r.removed_by ?? "{}")) as TombstoneRecord["removedBy"],
      reason: String(r.reason ?? ""),
    }));
  }

  async missingAssets(): Promise<RequiredAssetT[]> {
    if (!this.cache) return this.requiredAssets();
    const missing: RequiredAssetT[] = [];
    for (const asset of this.requiredAssets()) {
      if (this.sessionAssets.has(asset.storage_key)) continue;
      if (!(await this.cache.has(asset.storage_key))) missing.push(asset);
    }
    if (missing.length && this.servedStanding()) {
      // A payload the served index carries stands held: it is
      // fetched on use, so it is not wanted from an asset pack.
      const index = await this.loadServedIndex();
      return missing.filter((asset) => !index.has(asset.storage_key));
    }
    return missing;
  }

  async mountStarterPack(packId: string): Promise<ImportReportT> {
    await this.init();
    const key = normalizePackKey(packId);
    const desc = getPackDescriptor(key);
    const starterBytes = desc ? await this.starterRecordsBytes(desc.pack_id) : null;
    if (desc && !starterBytes) {
      // A registered pack with no records of its own stands as the
      // library its served record declares: an empty records
      // standing under its own name, its assets the population.
      return this.mountLibraryPack(desc);
    }
    if (!desc || !starterBytes) {
      this.missingPackId = key || "unknown";
      this.db?.close();
      this.db = null;
      this.manifest = null;
      this.activePackKey = null;
      this.emit();
      throw new Error(`starter pack unavailable: ${key}`);
    }
    this.missingPackId = null;
    const report = await this.loadRecordsPackInternal(starterBytes);
    this.activePackKey = normalizePackKey(desc.pack_id);
    if (typeof window !== "undefined") {
      try {
        const url = new URL(window.location.href);
        url.searchParams.set("pack", this.activePackKey);
        window.history.replaceState(window.history.state, "", url.toString());
      } catch {
        // file:// fallback
      }
    }
    this.emit();
    return report;
  }

  /** Stand a records-less registered pack as a library: the
   * records schema empty under the pack's own manifest identity,
   * so every surface renders the population its served record
   * states (an asset library, no register rows). */
  private async mountLibraryPack(desc: RegisteredStarterPack): Promise<ImportReportT> {
    this.clearUnloadMarker();
    const key = normalizePackKey(desc.pack_id);
    this.missingPackId = null;
    this.db?.close();
    this.db = await TrackerDb.emptyWithRecordsSchema();
    const now = new Date().toISOString();
    this.manifest = {
      pack_kind: "records",
      pack_id: key,
      parent_pack_id: null,
      lineage: [key],
      exporter: "library",
      exported_at: now,
      population: key,
      display_name: desc.display_name,
      db_file: "tracker.db",
      db_sha256: key,
      db_bytes: 0,
      counts: { items: 0, locations: 0, plates: 0, assets: Number(desc.counts?.assets ?? 0) },
      served_as_of: "",
      served_derivations: [],
    };
    this.resetServedIndex();
    this.sentinel = {
      packId: key,
      parentPackId: null,
      lineage: [key],
      exporter: "library",
      exportedAt: now,
      population: key,
      lastExportPackId: null,
      lastExportAt: null,
      dirty: false,
    };
    this.activePackKey = key;
    await this.persistWorking();
    this.emit();
    return { kind: "library", detail: `${desc.display_name}: asset library, no records` };
  }

  /** Unload the standing population entire: the working state is
   * cleared with it, so the no-pack form stands now and at the
   * next open, until a pack is mounted or imported again. */
  async unloadPack(): Promise<void> {
    await this.init();
    this.db?.close();
    this.db = null;
    this.manifest = null;
    this.sentinel = null;
    this.divergence = null;
    this.missingPackId = null;
    this.activePackKey = null;
    this.sessionAssets.clear();
    this.resetServedIndex();
    if (this.workState) {
      try {
        await this.workState.clear();
      } catch { /* the in-memory standing is already down */ }
    }
    try {
      localStorage.removeItem(SENTINEL_STORAGE_KEY);
      localStorage.setItem(UNLOADED_STORAGE_KEY, "1");
    } catch { /* localStorage may not stand on this origin */ }
    this.report.restoredFromStorage = false;
    this.emit();
  }

  /** A population stands by an act: the unload marker clears. */
  private clearUnloadMarker(): void {
    try {
      localStorage.removeItem(UNLOADED_STORAGE_KEY);
    } catch { /* localStorage may not stand on this origin */ }
  }

  async loadRecordsPack(bytes: Uint8Array): Promise<ImportReportT> {
    await this.init();
    this.missingPackId = null;
    const report = await this.loadRecordsPackInternal(bytes);
    this.activePackKey = normalizePackKey(this.population) || null;
    this.emit();
    return report;
  }

  private async loadRecordsPackInternal(bytes: Uint8Array): Promise<ImportReportT> {
    this.clearUnloadMarker();
    const previousIdentity = this.databaseIdentity;
    // RP-407 part 1: the mount stages stand apart, each yielded
    // around: the pack read is the asynchronous unzip form, the
    // database hash is the async subtle form, and the database
    // open yields at its own seams in TrackerDb.open.
    const files = await readPackAsync(bytes);
    await yieldTask();
    const manifest = readManifest<RecordsManifest>(files, PACK_MANIFEST_NAME, "records-manifest.json");
    const dbBytes = files[manifest.db_file];
    if (!dbBytes) throw new Error(`records pack carries no ${manifest.db_file}`);
    await yieldTask();
    const digest = await sha256Hex(dbBytes);
    await yieldTask();
    if (digest !== manifest.db_sha256) {
      throw new Error(
        "records pack refused: the database hash does not match its manifest (integrity check failed)"
      );
    }
    if (this.manifest && !manifest.lineage.includes(this.manifest.pack_id)) {
      this.divergence = {
        standingPackId: this.manifest.pack_id,
        importedPackId: manifest.pack_id,
        standingItems: Number(this.manifest.counts?.items ?? NaN) || null,
        importedItems: Number(manifest.counts?.items ?? NaN) || null,
      };
    } else {
      this.divergence = null;
    }
    this.db?.close();
    this.db = await TrackerDb.open(dbBytes);
    this.manifest = manifest;
    if (this.databaseIdentity !== previousIdentity) this.contentEpoch += 1;
    // A records pack carrying its wave-a record sets (CP-29)
    // restores them through the snapshot seam on import.
    const carriedWaveA = readWaveAState<WaveAState>(files);
    if (carriedWaveA) {
      await saveWaveAState(manifest.pack_id, carriedWaveA);
    }
    this.resetServedIndex();
    await yieldTask();
    await this.restorePackedWaveAState(manifest);
    await yieldTask();
    this.sentinel = {
      packId: manifest.pack_id,
      parentPackId: manifest.parent_pack_id,
      lineage: manifest.lineage,
      exporter: manifest.exporter,
      exportedAt: manifest.exported_at,
      population: manifest.population,
      lastExportPackId: null,
      lastExportAt: null,
      dirty: false,
    };
    await this.persistWorking();
    this.sessionAssets.clear();
    this.emit();
    return {
      kind: "records",
      detail: `${manifest.counts.items ?? "?"} items`,
    };
  }

  /** The standing database carries the loaded pack's own records
   * only (RP-367): a declared mounts closure never merges another
   * pack's records rows (items, locations, plates, assets) into
   * the standing population. Mounted packs serve through the
   * pack-data seams that scope by the closure themselves (grouped
   * families, overlays, models, media, and the carriage index
   * below), each carrying its own population tagging; the records
   * faces (Register, Place, Print, Readiness, Plates) read the
   * standing database, so it stands as the one pack's own. */

  /** The carriage index for the standing population (payload
   * carriage design D-2, act M1): on the hosted face the API
   * serves each in-scope pack's carriage index (storage key to
   * object URL in the content-addressed form, and the manifest's
   * declared hash), derived server-side from the pack's asset
   * manifest. The adapter resolution is cache-first: a payload
   * the AssetCache holds is never fetched; a miss resolves
   * through the index, is fetched per payload from its object
   * URL, and is verified against its declared hash on use
   * before it is cached or returned. The index is read once,
   * on first payload use, never at mount. A pack outside the
   * carriage scope has no index and contributes no served
   * payloads; anywhere the API cannot be reached, payloads
   * stand by the import act alone. */

  /** The wave-a state a records pack carries inside its database
   * (the served_derivations row named wave-a-state, written at
   * export) stands back up in the wave-a side store under the
   * imported pack's identity, so the record sets a pack carries
   * round-trip with the pack itself (DV-001's pack-level leg;
   * RP-411's turnover record among them). A pack carrying no such
   * row restores nothing; a restore the storage boundary refuses
   * never refuses the pack import itself. */
  private async restorePackedWaveAState(manifest: RecordsManifest): Promise<void> {
    const carried = this.served<WaveAState>("wave-a-state");
    if (!carried) return;
    try {
      await saveWaveAState(manifest.pack_id, {
        ...carried,
        packSha256: manifest.pack_id,
      } as WaveAState);
    } catch { /* the side store's refusal is read at its own surface */ }
  }
  private servedStanding(): boolean {
    return this.servedPayloads.standing();
  }

  private resetServedIndex(): void {
    this.servedPayloads.reset();
  }

  private async loadServedIndex(): Promise<Map<string, { url: string; sha256: string }>> {
    return this.servedPayloads.loadIndex();
  }

  async loadAssetPack(bytes: Uint8Array): Promise<ImportReportT> {
    await this.init();
    return this.ingestAssetPack(bytes);
  }

  private async ingestAssetPack(bytes: Uint8Array): Promise<ImportReportT> {
    const files = await readPackAsync(bytes);
    const manifest = readManifest<AssetManifest>(files, PACK_MANIFEST_NAME, "assets-manifest.json");
    let added = 0;
    for (const entry of manifest.carried) {
      const payload = files[`assets/${entry.storage_key}`];
      if (!payload) throw new Error(`asset pack names ${entry.storage_key} but does not carry it`);
      const digest = await sha256Hex(payload);
      if (digest !== entry.sha256) {
        throw new Error(`asset pack refused at ${entry.id}: payload hash does not match its manifest entry`);
      }
      if (this.sessionAssets.has(entry.storage_key) || (await this.cache!.has(entry.storage_key))) {
        continue;
      }
      await this.cache!.put(entry.storage_key, payload);
      added += 1;
    }
    this.emit();
    return {
      kind: manifest.pack_kind,
      detail: `${added} payload(s) imported`,
    };
  }

  async payloadFor(storageKey: string): Promise<Uint8Array | null> {
    return this.servedPayloads.payloadFor(storageKey);
  }

  async assetUrl(storageKey: string, mediaType: string): Promise<string | null> {
    const held = this.objectUrls.get(storageKey);
    if (held) return held;
    const bytes = await this.payloadFor(storageKey);
    if (!bytes) return null;
    const url = URL.createObjectURL(new Blob([bytes as BlobPart], { type: mediaType || "image/jpeg" }));
    this.objectUrls.set(storageKey, url);
    return url;
  }

  /* The display form of a plate's depicts media: a rendition */
  plateImages(plateId: string): Row[] {
    if (!this.db) return [];
    return this.db.query(
      `SELECT a.id AS asset_id, a.kind, a.storage_key, a.media_type,
              a.grade, a.caption,
              r.storage_key AS rendition_key, r.media_type AS rendition_type
         FROM media_mappings m
         JOIN assets a ON a.id = m.asset_id
         LEFT JOIN assets r ON r.rendition_of = a.id AND r.rendition_role = 'display'
        WHERE m.entity_kind = 'plate' AND m.entity_id = ?
          AND m.coverage_kind = 'depicts'
        ORDER BY a.id`,
      [plateId]
    );
  }

  served<T>(name: string): T | null {
    if (!this.db) return null;
    const row = this.db.queryOne(
      "SELECT payload FROM served_derivations WHERE name = ?", [name]);
    return row ? (JSON.parse(String(row.payload)) as T) : null;
  }

  /** Export the records pack. Authorship is the session
   * identity's act stamp (CP-32): the exporter face on the
   * manifest, the lineage, and the sentinel derives from the
   * stamp, never from a free-text argument. */
  async exportRecordsPack(identity: SessionIdentity): Promise<{ bytes: Uint8Array; manifest: RecordsManifest }> {
    if (!this.db || !this.manifest) throw new Error("no records pack is open");
    const now = new Date().toISOString();
    const exporter = signatureLine(stampAct(identity, now));
    this.db.run(
      "INSERT INTO pack_lineage (parent_pack_id, exporter, exported_at, note) VALUES (?, ?, ?, ?)",
      [this.manifest.pack_id, exporter, now, "exported from the static app"]
    );
    // DV-001 / RP-411 / RP-416: the wave-a record sets ride the
    // records pack inside its database, as a served_derivations
    // row, never as a pack entry of their own: the exported pack
    // carries records entries only (tracker.db and its manifest),
    // and the side-store closure is satisfied at pack level on
    // the round trip (loadRecordsPackInternal restores the row).
    try {
      const waveAState = await loadWaveAState(this.manifest.pack_id);
      const carriesRecords = [
        waveAState.triageDecisions, waveAState.custodyEvents,
        waveAState.turnoverSnapshots, waveAState.lifecycleActs,
        waveAState.queueResolutions, waveAState.locationMovements,
        waveAState.placements, waveAState.savedViews,
        waveAState.downtimePeriods ?? [],
      ].some((set) => Array.isArray(set) && set.length > 0);
      if (carriesRecords) {
        this.db.run(
          "INSERT OR REPLACE INTO served_derivations (name, as_of, payload) VALUES (?, ?, ?)",
          ["wave-a-state", now, JSON.stringify(waveAState)]
        );
      }
    } catch { /* no registered storage boundary: the pack exports records alone */ }
    await yieldTask();
    const dbBytes = this.db.exportBytes();
    const packId = await sha256Hex(dbBytes);
    const manifest: RecordsManifest = {
      ...this.manifest,
      pack_id: packId,
      parent_pack_id: this.manifest.pack_id,
      lineage: [packId, ...this.manifest.lineage],
      exporter,
      exported_at: now,
      db_sha256: packId,
      db_bytes: dbBytes.length,
    };
    // The wave-a record sets ride the records pack (CP-29).
    const waveAState = await loadWaveAState(this.manifest.pack_id).catch(() => null);
    const bytes = writeRecordsPack(dbBytes, manifest, waveAState);
    this.manifest = manifest;
    if (this.sentinel) {
      this.sentinel = {
        ...this.sentinel,
        packId,
        parentPackId: this.sentinel.packId,
        lineage: manifest.lineage,
        exporter,
        exportedAt: now,
        lastExportPackId: packId,
        lastExportAt: now,
        dirty: false,
      };
    }
    await this.persistWorking();
    this.emit();
    return { bytes, manifest };
  }

  async exportAssetDelta(identity: SessionIdentity): Promise<Uint8Array | null> {
    if (!this.sessionAssets.size) return null;
    const exporter = signatureLine(
      stampAct(identity, new Date().toISOString()));
    const carried = [...this.sessionAssets.values()].map((a) => ({
      id: a.assetId,
      storage_key: a.storageKey,
      sha256: a.sha256,
      byte_size: a.byteSize,
      kind: a.kind,
      rendition_of: a.renditionOf,
    }));
    const manifest: AssetManifest = {
      pack_kind: "assets-delta",
      exporter,
      exported_at: new Date().toISOString(),
      carried,
      not_carried_in_package: [],
      base_records_pack: this.manifest?.pack_id,
    };
    return writeAssetPack(
      [...this.sessionAssets.values()].map((a) => ({ storage_key: a.storageKey, bytes: a.bytes })),
      manifest
    );
  }
}
