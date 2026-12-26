/** Headless port for PacksPanel (import/export + storage status). */
import { useCallback, useEffect, useState } from "react";
import { store } from "../../instance";
import { countItems } from "../../queries";
import { download, type RecordsManifest } from "../../packio";
import type { PackDivergence, RequiredAsset, StorageReport } from "../../store";
import type { Sentinel } from "../../workstate";
import { getRegisteredPacks, normalizePackKey } from "../../packIsolation";
import { useStoreVersion } from "../store/useStoreSubscription";

export interface PacksPort {
  ready: boolean;
  manifest: RecordsManifest | null;
  population: string;
  itemCount: number;
  storageForm: string;
  workingStateForm: string;
  report: StorageReport;
  sentinel: Sentinel | null;
  divergence: PackDivergence | null;
  missing: RequiredAsset[];
  messages: string[];
  availablePacks: RegisteredStarterPack[];
  activePackKey: string | null;
  missingPackId: string | null;
  switchPack: (packId: string) => Promise<void>;
  unloadPack: () => Promise<void>;
  importRecordsPack: (file: File) => Promise<void>;
  importAssetPack: (file: File) => Promise<void>;
  exportRecordsPack: (operator: string) => Promise<void>;
  exportAssetDelta: (operator: string) => Promise<void>;
}

export function usePacks(): PacksPort {
  const version = useStoreVersion();
  const [messages, setMessages] = useState<string[]>([]);
  const [missing, setMissing] = useState<RequiredAsset[]>([]);

  const note = useCallback((text: string) => {
    setMessages((m) => [text, ...m].slice(0, 6));
  }, []);

  useEffect(() => {
    let live = true;
    void store.missingAssets().then((rows) => {
      if (live) setMissing(rows);
    });
    return () => {
      live = false;
    };
  }, [version]);

  const switchPack = useCallback(async (packId: string) => {
    try {
      const report = await store.mountStarterPack(packId);
      note(`switched to ${normalizePackKey(packId)}: ${report.detail}`);
    } catch (err) {
      note(`switch refused: ${err instanceof Error ? err.message : String(err)}`);
    }
  }, [note]);

  const unloadPack = useCallback(async () => {
    try {
      await store.unloadPack();
      note("pack unloaded");
    } catch (err) {
      note(`unload refused: ${err instanceof Error ? err.message : String(err)}`);
    }
  }, [note]);

  const importRecordsPack = useCallback(async (file: File) => {
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const report = await store.loadRecordsPack(bytes);
      note(`${report.kind} pack imported: ${report.detail}`);
    } catch (err) {
      note(`import refused: ${err instanceof Error ? err.message : String(err)}`);
    }
  }, [note]);

  const importAssetPack = useCallback(async (file: File) => {
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const report = await store.loadAssetPack(bytes);
      note(`${report.kind} pack imported: ${report.detail}`);
    } catch (err) {
      note(`import refused: ${err instanceof Error ? err.message : String(err)}`);
    }
  }, [note]);

  const exportRecordsPack = useCallback(async (operator: string) => {
    try {
      const { bytes, manifest } = await store.exportRecordsPack(operator || "operator");
      download(bytes, `records-pack-${manifest.population}-export.zip`);
      note(`records pack exported: ${bytes.length} bytes, pack ${manifest.pack_id.slice(0, 12)}…`);
    } catch (err) {
      note(`export failed: ${err instanceof Error ? err.message : String(err)}`);
    }
  }, [note]);

  const exportAssetDelta = useCallback(async (operator: string) => {
    const bytes = await store.exportAssetDelta(operator || "operator");
    if (!bytes) {
      note("no new asset payloads this session; no asset-delta pack to export");
      return;
    }
    download(bytes, "asset-delta-pack.zip");
    note(`asset-delta pack exported: ${bytes.length} bytes, new payloads only`);
  }, [note]);

  const itemCount = store.db
    ? countItems(store.db)
    : Number(store.manifest?.counts?.items ?? 0);

  return {
    ready: Boolean(store.db),
    manifest: store.manifest,
    population: store.population,
    itemCount,
    storageForm: store.storageForm,
    workingStateForm: store.workingStateForm,
    report: store.report,
    sentinel: store.sentinel,
    divergence: store.divergence,
    missing,
    messages,
    availablePacks: getRegisteredPacks(),
    activePackKey: store.activePackKey ?? (normalizePackKey(store.population) || null),
    missingPackId: store.missingPackId,
    switchPack,
    unloadPack,
    importRecordsPack,
    importAssetPack,
    exportRecordsPack,
    exportAssetDelta,
  };
}
