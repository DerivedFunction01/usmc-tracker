/* The documents corpus: a pack's carried publications (the pack
 * manifest's source_manuals catalogue, parsed at packio) standing as
 * searchable text beside the pack's other corpora. Segmentation is
 * the books' own structure: a numbered paragraph heading opens a
 * section, a Figure heading opens one in the parts books, and a
 * repeated heading for the same paragraph (the running head and the
 * continuation head the printed page carries) continues the section
 * it names rather than opening a new one. Search is a token match
 * over title and text, ranked with the title's own naming first: a
 * task named for the searched assembly stands above a page that
 * mentions it. Anchored procedures resolve through the catalogue's
 * anchors: a task anchor names the register figures and items it
 * services, and the section it opens is the book's own text at that
 * paragraph. */
import type { SourceManual } from "../packio";

export interface DocumentSection {
  /** The paragraph the section stands at ("6-26", "Figure 144");
   * null for the front section ahead of the first heading. */
  para: string | null;
  /** The heading's title as printed; the manual's own title for the
   * front section. */
  title: string;
  /** The section's whole text, its heading line first. */
  text: string;
}

export interface DocumentBook {
  manual: SourceManual;
  sections: DocumentSection[];
}

export interface DocumentsCorpus {
  books: DocumentBook[];
}

const PARA_HEADING = /^(\d+)-(\d+)\.\s+(\S.*)$/;
const FIGURE_HEADING = /^Figure\s+(\d+)\.\s+(\S.*)$/;

function headingOf(line: string): { para: string; title: string } | null {
  const para = PARA_HEADING.exec(line);
  if (para) {
    const title = cleanTitle(para[3]);
    return title ? { para: `${para[1]}-${para[2]}`, title } : null;
  }
  const figure = FIGURE_HEADING.exec(line);
  if (figure) {
    const title = cleanTitle(figure[2]);
    return title ? { para: `Figure ${figure[1]}`, title } : null;
  }
  return null;
}

/** A heading's title stands only where it names something: the
 * books' own contents listings carry the same paragraph numbers
 * against dotted leaders and page numbers, and those lines are not
 * headings. */
function cleanTitle(raw: string): string | null {
  const title = raw.trim().replace(/\.$/, "").trim();
  const letters = title.replace(/[^A-Za-z]/g, "").length;
  if (letters < 3) return null;
  return title;
}

/** Split one carried document text into its sections. A heading for
 * a paragraph that already stands continues that section wherever
 * it recurs, so a task's text reads whole across its continuation
 * pages. */
export function segmentDocumentText(text: string, frontTitle: string): DocumentSection[] {
  const sections: DocumentSection[] = [];
  const byPara = new Map<string, DocumentSection>();
  let current: DocumentSection = { para: null, title: frontTitle, text: "" };
  sections.push(current);
  const lines = text.split(/\r?\n/);
  for (const line of lines) {
    const heading = headingOf(line);
    if (heading) {
      const standing = byPara.get(heading.para);
      if (standing) {
        current = standing;
        current.text += `\n${line}`;
        continue;
      }
      current = { para: heading.para, title: heading.title, text: line };
      byPara.set(heading.para, current);
      sections.push(current);
      continue;
    }
    current.text += current.text ? `\n${line}` : line;
  }
  return sections.map((s) => ({ ...s, text: s.text.replace(/\s+$/, "") }));
}

/** Build the corpus from the catalogue and the carried texts, keyed
 * by each entry's file path. A catalogue entry whose text does not
 * stand in the map carries its citation with no sections. */
export function buildDocumentsCorpus(
  manuals: SourceManual[],
  textsByPath: Readonly<Record<string, string>>,
): DocumentsCorpus {
  const books = manuals.map((manual) => {
    const text = textsByPath[manual.file.path];
    return {
      manual,
      sections: typeof text === "string" ? segmentDocumentText(text, manual.title) : [],
    };
  });
  return { books };
}

function wordsOf(text: string): string[] {
  return text.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
}

function tokenHits(words: string[], token: string): number {
  let hits = 0;
  for (const word of words) {
    if (word === token || (token.length >= 3 && word.startsWith(token))) hits += 1;
  }
  return hits;
}

export interface DocumentSearchHit {
  tm: string;
  manualTitle: string;
  kind: string;
  para: string | null;
  title: string;
  /** The first matching passage, whitespace collapsed. */
  snippet: string;
  /** Occurrences of the query's tokens across the section. */
  matches: number;
  /** The section's whole text. */
  text: string;
}

/** Full-text search over the corpus: a section stands where every
 * query token stands in its title or text. Ranking names the
 * section's own title first (the phrase whole, then its tokens),
 * then the phrase in the text, then token matches by count. */
export function searchDocuments(corpus: DocumentsCorpus, query: string): DocumentSearchHit[] {
  const tokens = wordsOf(query);
  if (tokens.length === 0) return [];
  const phrase = tokens.join(" ");
  const hits: Array<DocumentSearchHit & { rank: number }> = [];
  for (const book of corpus.books) {
    for (const section of book.sections) {
      const titleWords = wordsOf(section.title);
      const textWords = wordsOf(section.text);
      const allWords = titleWords.concat(textWords);
      let matches = 0;
      let stands = true;
      for (const token of tokens) {
        const count = tokenHits(allWords, token);
        if (count === 0) {
          stands = false;
          break;
        }
        matches += count;
      }
      if (!stands) continue;
      const titlePhrase = titleWords.join(" ").includes(phrase);
      const titleTokens = tokens.every((t) => tokenHits(titleWords, t) > 0);
      const textPhrase = textWords.join(" ").includes(phrase);
      const rank = titlePhrase ? 4 : titleTokens ? 3 : textPhrase ? 2 : 1;
      hits.push({
        tm: book.manual.tm,
        manualTitle: book.manual.title,
        kind: book.manual.kind,
        para: section.para,
        title: section.title,
        snippet: snippetOf(section.text, tokens),
        matches,
        text: section.text,
        rank,
      });
    }
  }
  hits.sort((a, b) => b.rank - a.rank || b.matches - a.matches);
  return hits.map(({ rank: _rank, ...hit }) => hit);
}

function snippetOf(text: string, tokens: string[]): string {
  const flat = text.replace(/\s+/g, " ").trim();
  const lower = flat.toLowerCase();
  let at = -1;
  for (const token of tokens) {
    const idx = lower.indexOf(token);
    if (idx >= 0 && (at < 0 || idx < at)) at = idx;
  }
  if (at < 0) return flat.slice(0, 240);
  const start = Math.max(0, at - 80);
  const end = Math.min(flat.length, at + 180);
  return `${start > 0 ? "..." : ""}${flat.slice(start, end)}${end < flat.length ? "..." : ""}`;
}

export interface AnchoredProcedure {
  tm: string;
  manualTitle: string;
  para: string;
  title: string;
  /** The task's whole text from the carried book, where the corpus
   * carries the section; null where the anchor stands ahead of the
   * text. */
  text: string | null;
}

function proceduresWhere(
  corpus: DocumentsCorpus,
  binds: (figures: string[] | undefined, items: string[] | undefined) => boolean,
): AnchoredProcedure[] {
  const out: AnchoredProcedure[] = [];
  const seen = new Set<string>();
  for (const book of corpus.books) {
    for (const task of book.manual.anchors?.tasks ?? []) {
      if (!binds(task.register_figures, task.register_items)) continue;
      const key = `${book.manual.tm}:${task.para}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const section = book.sections.find((s) => s.para === task.para);
      out.push({
        tm: book.manual.tm,
        manualTitle: book.manual.title,
        para: task.para,
        title: task.title,
        text: section ? section.text : null,
      });
    }
  }
  return out;
}

/** The procedures the catalogue anchors to one register item. */
export function proceduresForItem(corpus: DocumentsCorpus, itemId: string): AnchoredProcedure[] {
  return proceduresWhere(corpus, (_figures, items) => (items ?? []).includes(itemId));
}

/** The procedures the catalogue anchors to one register figure. */
export function proceduresForFigure(corpus: DocumentsCorpus, plateId: string): AnchoredProcedure[] {
  return proceduresWhere(corpus, (figures) => (figures ?? []).includes(plateId));
}
