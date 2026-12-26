/** The MediaViewer's standing types: the page, its
 * regions and text spans, the PDF engine adapter, and the
 * viewer's props. */
export interface MediaRegionBox {
  id: string;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  /** The depicted entity, where the region is a named point on one:
   * the region's act lands on this entity on the consuming surface. */
  entityKind?: string;
  entityId?: string;
}

export interface MediaTextSpan {
  str: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface MediaViewerPage {
  id: string;
  title: string;
  sha256: string;
  pageNum: number;
  figureRef?: string | null;
  sectionRef?: string | null;
  mimeType?: string;
  docStyle?: "scan" | "photo";
  storageKey?: string;
  thumbKey?: string;
  textLayerKey?: string;
  pdfKey?: string | null;
  renditionGrade?: string;
  sourceGrade?: string | null;
  /** The page's bytes stand under a key a pack or the carriage
   * carries (a view key or a PDF key on the record). Where no key
   * stands, no load act can render the page, and the stage states
   * the absence instead of naming a remedy. */
  heldBytes?: boolean;
  photoStandIn?: boolean;
  provisionalProxy?: boolean;
  regions?: MediaRegionBox[];
  textSpans?: MediaTextSpan[];
  fullText?: string;
}

export interface PdfEngineAdapter {
  /** Optional lazy PDF.js renderer injected by hosted-web build only (never bundled in offline-file). */
  renderPageToCanvas: (args: {
    pdfUrl: string;
    pageNum: number;
    canvas: HTMLCanvasElement;
    scale: number;
  }) => Promise<{ width: number; height: number; spans: MediaTextSpan[]; fullText: string }>;
}

export interface MediaViewerProps {
  pages: MediaViewerPage[];
  activeIndex: number;
  onPageChange: (index: number) => void;
  /** Resolves a storageKey to an object URL or CDN URL. Return null when pack is not yet loaded. */
  resolveAssetUrl?: (storageKey: string, mediaType: string) => Promise<string | null>;
  /** Optional loader for normalized [0,1] offline text-layer JSON sidecar. */
  resolveTextLayer?: (textLayerKey: string) => Promise<{ spans: MediaTextSpan[]; fullText: string } | null>;
  /** Optional hosted-only lazy PDF.js renderer. */
  pdfEngine?: PdfEngineAdapter | null;
  /** Triggered when user clicks Load Media Pack on the empty/unloaded frame. */
  onRequestLoadPack?: () => void;
  /** A region's act: the named point was selected on the image or in
   * its legend; the consuming surface lands on the depicted entity. */
  onRegionSelect?: (region: MediaRegionBox) => void;
  /** Override visual polarity for manual pages; otherwise follows document data-theme/data-polarity. */
  polarityOverride?: "day" | "dusk" | "nvg";
  className?: string;
}
