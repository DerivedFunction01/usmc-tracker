/** Optional lazy PDF.js renderer adapter (hosted-web build only).
 *
 * Strictly gated behind __BUILD_TARGET__ === "hosted-web" so offline-file
 * builds (tracker-app.raw.html) carry ZERO pdfjs-dist / WASM worker bytes
 * and ZERO runtime fetch() calls.
 *
 * In offline-file mode, MediaViewer falls back seamlessly to the pack's
 * normalized [0,1] selectable text-layer JSON overlay on top of the
 * pre-rendered page sheet so text selection, copy, and in-page search
 * remain 100% functional without network or WASM bloat.
 */
import type { MediaTextSpan, PdfEngineAdapter } from "./MediaViewer";

interface PdfJsViewport {
  width: number;
  height: number;
  transform: number[];
}

interface PdfJsTextItem {
  str?: string;
  transform?: number[];
  width?: number;
  height?: number;
}

interface PdfJsPage {
  getViewport: (opts: { scale: number }) => PdfJsViewport;
  render: (opts: {
    canvasContext: CanvasRenderingContext2D;
    viewport: PdfJsViewport;
  }) => { promise: Promise<void> };
  getTextContent: () => Promise<{ items: PdfJsTextItem[] }>;
}

interface PdfJsDocument {
  getPage: (pageNumber: number) => Promise<PdfJsPage>;
}

interface PdfJsModule {
  getDocument: (src: string | { url: string }) => { promise: Promise<PdfJsDocument> };
  GlobalWorkerOptions?: { workerSrc: string };
}

let cachedModule: Promise<PdfJsModule> | null = null;

async function loadPdfJs(workerSrc?: string): Promise<PdfJsModule> {
  if (!cachedModule) {
    // Dynamic string variable prevents esbuild from bundling pdfjs-dist into offline-file
    const spec = "pdfjs-dist";
    cachedModule = (import(/* @vite-ignore */ spec) as Promise<unknown>).then((mod) => {
      const pdfjs = mod as PdfJsModule;
      if (workerSrc && pdfjs.GlobalWorkerOptions) {
        pdfjs.GlobalWorkerOptions.workerSrc = workerSrc;
      }
      return pdfjs;
    });
  }
  return cachedModule;
}

export function createHostedPdfEngine(workerSrc?: string): PdfEngineAdapter | null {
  if (__BUILD_TARGET__ !== "hosted-web") {
    return null;
  }
  return {
    async renderPageToCanvas({ pdfUrl, pageNum, canvas, scale }) {
      const pdfjs = await loadPdfJs(workerSrc);
      const doc = await pdfjs.getDocument(pdfUrl).promise;
      const page = await doc.getPage(Math.max(1, pageNum));
      const viewport = page.getViewport({ scale });
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas 2D context unavailable");
      await page.render({ canvasContext: ctx, viewport }).promise;

      const textContent = await page.getTextContent();
      const spans: MediaTextSpan[] = [];
      const words: string[] = [];
      for (const item of textContent.items) {
        const str = (item.str ?? "").trim();
        if (!str || !item.transform) continue;
        words.push(str);
        const tx = item.transform[4] * scale;
        const ty = viewport.height - item.transform[5] * scale;
        const h = Math.max(8, (item.height ?? Math.abs(item.transform[3]) ?? 10) * scale);
        const w = Math.max(4, (item.width ?? str.length * h * 0.5) * scale);
        spans.push({
          str,
          x: Math.max(0, Math.min(1, tx / viewport.width)),
          y: Math.max(0, Math.min(1, (ty - h) / viewport.height)),
          w: Math.max(0.002, Math.min(1, w / viewport.width)),
          h: Math.max(0.005, Math.min(1, h / viewport.height)),
        });
      }
      return {
        width: canvas.width,
        height: canvas.height,
        spans,
        fullText: words.join(" "),
      };
    },
  };
}
