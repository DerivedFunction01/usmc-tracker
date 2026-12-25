/** Headless port for the documents corpus: the mounted packs'
 * carried publications (the pack manifest's source_manuals
 * catalogue, parsed at packio) segmented and searched through the
 * domain corpus. Scoped like the media corpus, by the packs the
 * population mounts. The corpus stands at build time from the
 * packs' own files; nothing here reads a store or a database. */
import { useMemo } from "react";
import documentsRawByPack from "virtual:pack-documents";
import { getAllowedPackIds, normalizePackKey } from "../../packIsolation";
import { parseSourceManuals, type SourceManual } from "../../packio";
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
}

const PAYLOADS_BY_PACK = (documentsRawByPack ?? {}) as unknown as Record<string, PackDocumentsPayload>;

function collectScopedCorpus(populationKey: string): DocumentsCorpus {
  const manuals: SourceManual[] = [];
  const texts: Record<string, string> = {};
  for (const id of getAllowedPackIds(populationKey)) {
    const payload = PAYLOADS_BY_PACK[id];
    if (!payload) continue;
    manuals.push(...parseSourceManuals(payload.manuals));
    for (const [path, text] of Object.entries(payload.texts ?? {})) {
      if (!(path in texts)) texts[path] = text;
    }
  }
  return buildDocumentsCorpus(manuals, texts);
}

export interface DocumentsPort {
  populationKey: string;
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
  return useMemo(() => {
    const corpus = collectScopedCorpus(populationKey);
    return {
      populationKey,
      manuals: corpus.books.map((b) => b.manual),
      sectionCount: corpus.books.reduce((n, b) => n + b.sections.length, 0),
      search: (query: string) => searchDocuments(corpus, query),
      proceduresForItem: (itemId: string) => proceduresForItem(corpus, itemId),
      proceduresForFigure: (plateId: string) => proceduresForFigure(corpus, plateId),
    };
  }, [populationKey]);
}
