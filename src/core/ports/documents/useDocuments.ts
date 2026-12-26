/** Headless port for the documents corpus: the mounted packs'
 * carried publications (the pack manifest's source_manuals
 * catalogue, parsed at packio) segmented and searched through the
 * domain corpus. Scoped like the media corpus, by the packs the
 * population mounts.
 *
 * Carriage, by build target. The offline single-file build embeds
 * each pack's texts in the document, and the corpus stands at
 * module load. The hosted build carries neither the texts nor the
 * catalogue in the document (RP-308): the catalogue stands in the
 * split's served data file and resolves on first use of this
 * port, the texts stand as files in each pack's served tree, and
 * this port fetches them on first use, caches them in the asset
 * cache (the store's standing payload cache), and builds the
 * corpus when they land, so no load of the document pays the
 * corpus's decode and parse. Until a lazy pack's texts stand, its catalogue and
 * anchors stand with no sections, the domain's own absence form;
 * the port's status names the load's state for the surfaces. */
import { useEffect, useMemo, useSyncExternalStore } from "react";
import documentsRawByPack from "virtual:pack-documents";
import { useLazyPackData } from "../../lazyPackData";
import { getAllowedPackIds, normalizePackKey } from "../../packIsolation";
import { parseSourceManuals, type SourceManual } from "../../packio";
import { openAssetCache, type AssetCache } from "../../assets";
import {
  buildDocumentsCorpus,
  proceduresForFigure,
  proceduresForItem,
  searchDocuments,
  type AnchoredProcedure,
  type DocumentSearchHit,
  type DocumentsCorpus,
} from "../../domain/documents";

export type { AnchoredProcedure, DocumentSearchHit };

interface PackDocumentsPayload {
  manuals: unknown[];
  texts: Record<string, string>;
  lazy?: boolean;
}

const EMPTY_PAYLOADS_BY_PACK: Record<string, PackDocumentsPayload> = {};

/** The load state of one lazy pack's texts. A pack whose payload
 * carries its texts inline never enters this map. */
type PackTextsState = "loading" | "ready" | "failed";

const packTextsState = new Map<string, PackTextsState>();
const loadedTextsByPack = new Map<string, Record<string, string>>();
const loaderListeners = new Set<() => void>();
let loaderVersion = 0;

function emitLoaderChange(): void {
  loaderVersion += 1;
  for (const listener of [...loaderListeners]) listener();
}

function subscribeLoader(listener: () => void): () => void {
  loaderListeners.add(listener);
  return () => {
    loaderListeners.delete(listener);
  };
}

function getLoaderVersion(): number {
  return loaderVersion;
}

let textsCachePromise: Promise<AssetCache | null> | null = null;

function textsCache(): Promise<AssetCache | null> {
  if (!textsCachePromise) {
    textsCachePromise = openAssetCache().catch(() => null);
  }
  return textsCachePromise;
}

const TEXTS_KEY_PREFIX = "documents:";

/** Fetch one lazy pack's carried texts, cache-first: a text the
 * asset cache already holds is read from it; a text it does not
 * hold is fetched from the pack's served tree and put into the
 * cache. A text that neither stands in the cache nor answers is
 * left out of the map, the corpus's per-entry absence form; the
 * pack reads failed only when no text stands at all. */
async function loadPackTexts(
  packId: string,
  PAYLOADS_BY_PACK: Record<string, PackDocumentsPayload>,
): Promise<void> {
  const payload = PAYLOADS_BY_PACK[packId];
  if (!payload || !payload.lazy) return;
  const standing = packTextsState.get(packId);
  if (standing === "loading" || standing === "ready") return;
  packTextsState.set(packId, "loading");
  emitLoaderChange();
  const manuals = parseSourceManuals(payload.manuals);
  const texts: Record<string, string> = {};
  const cache = await textsCache();
  await Promise.all(
    manuals.map(async (manual) => {
      const path = manual.file.path;
      const cacheKey = `${TEXTS_KEY_PREFIX}${packId}:${path}`;
      if (cache) {
        const held = await cache.get(cacheKey).catch(() => null);
        if (held) {
          texts[path] = new TextDecoder().decode(held);
          return;
        }
      }
      try {
        const res = await fetch(`packs/${packId}/${path}`);
        if (!res.ok) return;
        const text = await res.text();
        texts[path] = text;
        if (cache) {
          await cache.put(cacheKey, new TextEncoder().encode(text)).catch(() => undefined);
        }
      } catch {
        // The text does not stand on this face; the catalogue
        // entry carries its citation with no sections.
      }
    }),
  );
  loadedTextsByPack.set(packId, texts);
  packTextsState.set(packId, Object.keys(texts).length > 0 ? "ready" : "failed");
  emitLoaderChange();
}

function collectScopedCorpus(
  populationKey: string,
  PAYLOADS_BY_PACK: Record<string, PackDocumentsPayload>,
): DocumentsCorpus {
  const manuals: SourceManual[] = [];
  const texts: Record<string, string> = {};
  for (const id of getAllowedPackIds(populationKey)) {
    const payload = PAYLOADS_BY_PACK[id];
    if (!payload) continue;
    manuals.push(...parseSourceManuals(payload.manuals));
    const carried = payload.lazy ? (loadedTextsByPack.get(id) ?? {}) : payload.texts;
    for (const [path, text] of Object.entries(carried ?? {})) {
      if (!(path in texts)) texts[path] = text;
    }
  }
  return buildDocumentsCorpus(manuals, texts);
}

/** The corpus load's state over the scoped packs: absent where no
 * scoped pack carries a catalogue, loading while a lazy pack's
 * texts are in flight, unavailable where a pack's texts could not
 * be stood at all, ready otherwise. */
export type DocumentsLoadStatus = "ready" | "loading" | "absent" | "unavailable";

function scopedLoadStatus(
  populationKey: string,
  PAYLOADS_BY_PACK: Record<string, PackDocumentsPayload>,
): DocumentsLoadStatus {
  let needed = 0;
  let loading = false;
  let failed = false;
  for (const id of getAllowedPackIds(populationKey)) {
    const payload = PAYLOADS_BY_PACK[id];
    if (!payload) continue;
    if (parseSourceManuals(payload.manuals).length === 0) continue;
    needed += 1;
    if (!payload.lazy) continue;
    const state = packTextsState.get(id);
    if (state === "ready") continue;
    if (state === "failed") failed = true;
    else loading = true;
  }
  if (needed === 0) return "absent";
  if (loading) return "loading";
  if (failed) return "unavailable";
  return "ready";
}

export interface DocumentsPort {
  populationKey: string;
  /** The corpus load's state over the scoped packs. */
  status: DocumentsLoadStatus;
  /** The catalogue's publications standing in scope. */
  manuals: SourceManual[];
  /** Sections across the scoped corpus, front sections included. */
  sectionCount: number;
  /** Full-text search over the scoped corpus, ranked as the domain
   * search ranks it. */
  search: (query: string) => DocumentSearchHit[];
  /** The procedures the catalogue anchors to one register item. */
  proceduresForItem: (itemId: string) => AnchoredProcedure[];
  /** The procedures the catalogue anchors to one register figure. */
  proceduresForFigure: (plateId: string) => AnchoredProcedure[];
}

export function useDocuments(population: string): DocumentsPort {
  const populationKey = normalizePackKey(population) || "unloaded";
  const version = useSyncExternalStore(subscribeLoader, getLoaderVersion, getLoaderVersion);
  // The catalogue rides the per-destination split (RP-308): on the
  // hosted face it stands in the served data file and resolves on
  // first use of this port, before the pack texts' own lazy fetch.
  const payloadsByPack = useLazyPackData(
    (documentsRawByPack ?? {}) as unknown as Record<string, PackDocumentsPayload>,
    EMPTY_PAYLOADS_BY_PACK,
  );

  useEffect(() => {
    for (const id of getAllowedPackIds(populationKey)) {
      void loadPackTexts(id, payloadsByPack);
    }
  }, [populationKey, payloadsByPack]);

  return useMemo(() => {
    const corpus = collectScopedCorpus(populationKey, payloadsByPack);
    return {
      populationKey,
      status: scopedLoadStatus(populationKey, payloadsByPack),
      manuals: corpus.books.map((b) => b.manual),
      sectionCount: corpus.books.reduce((n, b) => n + b.sections.length, 0),
      search: (query: string) => searchDocuments(corpus, query),
      proceduresForItem: (itemId: string) => proceduresForItem(corpus, itemId),
      proceduresForFigure: (plateId: string) => proceduresForFigure(corpus, plateId),
    };
  }, [populationKey, version, payloadsByPack]);
}
