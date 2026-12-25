/* Purpose-built renderer ingest for the media substrate (OH-04).
 *
 * Ingests a rendered source document (a PDF) into a pack as first-class
 * media, in the substrate's standing forms:
 *   - the document itself is carried content-addressed as a payload
 *     (the pdf_key every media asset record may name); the carried
 *     copy is a lossless qpdf re-wrap of the acquired source, whose
 *     own hash the document asset's notes record,
 *   - each selected page is rendered to a view rendition and a
 *     thumbnail, carried under content-addressed keys,
 *   - each page's text stands as a text-layer payload in the standing
 *     pdf-text-layer-v1 form the media port resolves: the document's
 *     native text where a native layer stands, and, where none stands,
 *     text read by OCR over the rendered page (the OCR leg). The layer
 *     records which source it came from.
 *
 * Writes, all in the pack's standing forms:
 *   - loose payload files under assets/plates/ (page renditions and
 *     text layers) and documents/ (the carried document),
 *   - the payloads carried in the pack's asset zip, its
 *     assets-manifest restated (pack_id carried unchanged),
 *   - asset and mapping records in data/media-mappings.json (a re-run
 *     replaces this document's prior ingested records in place),
 *   - the document's files[] entry in pack-manifest.json.
 *
 * Rendering and extraction ride the machine's standing document tools
 * (pdftoppm, pdftotext, qpdf; tesseract for the OCR leg). The ingest
 * preflights every engine a run needs and fails before writing when
 * one does not stand. Zip members the ingest does not touch are
 * carried byte-for-byte, and a re-run drops the payloads its replaced
 * records used to bind.
 */
import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";
import { unzipSync, zipSync } from "fflate";

function arg(name, fallback = null) {
  const i = process.argv.indexOf("--" + name);
  return i >= 0 ? process.argv[i + 1] : fallback;
}
function argsAll(name) {
  const out = [];
  process.argv.forEach((a, i) => {
    if (a === "--" + name) out.push(process.argv[i + 1]);
  });
  return out;
}
function fail(msg) {
  console.error(`media-ingest: ${msg}`);
  process.exit(2);
}
function sha256(bytes) {
  return createHash("sha256").update(bytes).digest("hex");
}
function keyFor(bytes, ext) {
  const h = sha256(bytes);
  return { hash: h, key: `${h.slice(0, 2)}/${h}.${ext}` };
}
function toolStands(name) {
  return spawnSync("which", [name], { encoding: "utf-8" }).status === 0;
}
function run(cmd, argv, opts = {}) {
  return execFileSync(cmd, argv, { maxBuffer: 1 << 28, ...opts });
}
function pngSize(bytes) {
  return {
    width: bytes.readUInt32BE(16),
    height: bytes.readUInt32BE(20),
  };
}
const round5 = (n) => Math.round(n * 1e5) / 1e5;

/* Native text layer from pdftotext -bbox: word boxes in points,
 * top-left origin, converted to normalized [0,1] spans. */
function nativeLayer(pdf, page, docId, plateId) {
  const html = run("pdftotext", ["-f", String(page), "-l", String(page), "-bbox", pdf, "-"], {
    encoding: "utf-8",
  });
  const pageM = html.match(/<page width="([\d.]+)" height="([\d.]+)"/);
  const pw = pageM ? Number(pageM[1]) : 612;
  const ph = pageM ? Number(pageM[2]) : 792;
  const spans = [];
  const words = [];
  const re = /<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">([^<]*)<\/word>/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    const text = m[5].replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
    if (!text.trim()) continue;
    const [x0, y0, x1, y1] = [Number(m[1]), Number(m[2]), Number(m[3]), Number(m[4])];
    words.push(text);
    spans.push({
      str: text,
      x: round5(Math.max(0, Math.min(1, x0 / pw))),
      y: round5(Math.max(0, Math.min(1, y0 / ph))),
      w: round5(Math.max(0.001, Math.min(1, (x1 - x0) / pw))),
      h: round5(Math.max(0.001, Math.min(1, (y1 - y0) / ph))),
    });
  }
  return {
    schema: "pdf-text-layer-v1",
    doc_id: docId,
    ...(plateId ? { plate_id: plateId } : {}),
    page_num: page,
    width_pt: pw,
    height_pt: ph,
    has_text_layer: spans.length > 0,
    text_source: "native",
    full_text: words.join(" "),
    spans,
  };
}

/* OCR leg: word boxes from tesseract TSV over the rendered page
 * raster, in the same span form as a native layer. */
function ocrLayer(pngPath, page, docId, plateId, widthPt, heightPt, psm) {
  const tsv = run("tesseract", [pngPath, "stdout", "--psm", String(psm), "tsv"], {
    encoding: "utf-8",
  });
  const lines = tsv.split("\n").filter((l) => l.trim());
  const head = lines[0].split("\t");
  const col = (name) => head.indexOf(name);
  const [cLevel, cLeft, cTop, cW, cH, cText] = [
    col("level"),
    col("left"),
    col("top"),
    col("width"),
    col("height"),
    col("text"),
  ];
  const img = pngSize(readFileSync(pngPath));
  const spans = [];
  const words = [];
  for (const line of lines.slice(1)) {
    const cells = line.split("\t");
    if (Number(cells[cLevel]) !== 5) continue;
    const text = (cells[cText] ?? "").trim();
    if (!text) continue;
    const [l, t, w, h] = [Number(cells[cLeft]), Number(cells[cTop]), Number(cells[cW]), Number(cells[cH])];
    words.push(text);
    spans.push({
      str: text,
      x: round5(Math.max(0, Math.min(1, l / img.width))),
      y: round5(Math.max(0, Math.min(1, t / img.height))),
      w: round5(Math.max(0.001, Math.min(1, w / img.width))),
      h: round5(Math.max(0.001, Math.min(1, h / img.height))),
    });
  }
  return {
    schema: "pdf-text-layer-v1",
    doc_id: docId,
    ...(plateId ? { plate_id: plateId } : {}),
    page_num: page,
    width_pt: widthPt,
    height_pt: heightPt,
    has_text_layer: spans.length > 0,
    text_source: "ocr",
    full_text: words.join(" "),
    spans,
  };
}

function renderPage(pdf, page, dpi, tmp, stem) {
  run("pdftoppm", ["-f", String(page), "-l", String(page), "-r", String(dpi), "-png", pdf, join(tmp, stem)]);
  const viewName = readdirSync(tmp).find((f) => f.startsWith(stem) && f.endsWith(".png"));
  if (!viewName) fail(`pdftoppm produced no page image for page ${page}`);
  run("pdftoppm", [
    "-f", String(page), "-l", String(page), "-png",
    "-scale-to-x", "320", "-scale-to-y", "-1", pdf, join(tmp, stem + "-thumb"),
  ]);
  const thumbName = readdirSync(tmp).find((f) => f.startsWith(stem + "-thumb") && f.endsWith(".png"));
  if (!thumbName) fail(`pdftoppm produced no thumbnail for page ${page}`);
  return {
    view: readFileSync(join(tmp, viewName)),
    thumb: readFileSync(join(tmp, thumbName)),
  };
}

function main() {
  const packDir = arg("pack");
  const pdf = arg("pdf");
  const docId = arg("doc-id");
  const docTitle = arg("doc-title", "");
  const docSlug = arg("doc-slug");
  const dpi = Number(arg("dpi", "150"));
  const ocrMode = arg("ocr", "auto");
  const ocrPsm = Number(arg("ocr-psm", "6"));
  const exporter = arg("exporter", "media-ingest");
  const binds = argsAll("bind").map((spec) => {
    const [page, figureRef, plateId] = String(spec).split(":");
    return { page: Number(page), figureRef: figureRef || null, plateId: plateId || null };
  });
  if (!packDir || !pdf || !docId || !docSlug || binds.length === 0) {
    fail("required: --pack, --pdf, --doc-id, --doc-slug, and at least one --bind <page>:<figure>:<plate>");
  }
  if (!existsSync(pdf)) fail(`source PDF not found: ${pdf}`);
  if (!["auto", "always", "never"].includes(ocrMode)) fail(`--ocr must be auto, always, or never`);
  for (const t of ["pdftoppm", "pdftotext", "pdfinfo", "qpdf"]) {
    if (!toolStands(t)) fail(`required document tool does not stand: ${t}`);
  }
  const packId = basename(packDir.replace(/\/+$/, ""));
  const mappingsPath = join(packDir, "data", "media-mappings.json");
  const packManifestPath = join(packDir, "pack-manifest.json");
  const zipPath = join(packDir, `asset-pack-${packId}.zip`);
  for (const p of [mappingsPath, packManifestPath, zipPath]) {
    if (!existsSync(p)) fail(`pack file not found: ${p}`);
  }

  const info = run("pdfinfo", [pdf], { encoding: "utf-8" });
  const pageCount = Number((info.match(/^Pages:\s+(\d+)/m) || [])[1]);
  const sizeM = info.match(/^Page size:\s+([\d.]+) x ([\d.]+) pts/);
  const pageWpt = sizeM ? Number(sizeM[1]) : 612;
  const pageHpt = sizeM ? Number(sizeM[2]) : 792;
  if (!pageCount) fail("pdfinfo read no page count");

  /* The asset-id prefix is the pack's own declaration: the pack
   * manifest's short_label, uppercased (the form the standing asset
   * ids in every pack's media mappings carry). No pack is named here. */
  const packManifestDoc = JSON.parse(readFileSync(packManifestPath, "utf-8"));
  const assetPrefix = String(packManifestDoc.short_label || packId).toUpperCase();

  const mappingsDoc = JSON.parse(readFileSync(mappingsPath, "utf-8"));
  const plateAssetByPlate = new Map();
  for (const a of mappingsDoc.assets) {
    if (!a.plate_id || a.asset_kind !== "manual_page") continue;
    const prior = plateAssetByPlate.get(a.plate_id);
    if (!prior || (!prior.title && a.title)) plateAssetByPlate.set(a.plate_id, a);
  }
  const docToken = docSlug.toUpperCase();
  const docAssetId = `AST-${assetPrefix}-${docToken}-PDF`;
  const pageAssetId = (page) =>
    `AST-${assetPrefix}-${docToken}-P${String(page).padStart(4, "0")}`;

  /* Phase 1: render and extract everything before any write. */
  const tmp = mkdtempSync(join(tmpdir(), "media-ingest-"));
  const pdfBytes = readFileSync(pdf);
  const acquiredHash = sha256(pdfBytes);
  /* The carried copy is a lossless qpdf re-wrap of the acquired source
   * (object streams generated, stream data compressed): renders are
   * byte-identical to the source's, and the re-wrap keeps the pack's
   * asset zip inside the host's single-file size limit. The acquired
   * source's own hash is recorded on the document asset's notes. */
  const rewrapPath = join(tmp, "carried.pdf");
  run("qpdf", ["--deterministic-id", "--object-streams=generate", "--stream-data=compress", pdf, rewrapPath]);
  const carriedPdfBytes = readFileSync(rewrapPath);
  const prepared = [];
  let ocrNeeded = false;
  try {
    for (const bind of binds) {
      if (bind.page < 1 || bind.page > pageCount) fail(`page ${bind.page} outside the document (1..${pageCount})`);
      const { view, thumb } = renderPage(pdf, bind.page, dpi, tmp, `p${bind.page}`);
      let layer = nativeLayer(pdf, bind.page, docId, bind.plateId);
      let layerSource = "native";
      if (ocrMode === "always" || (ocrMode === "auto" && !layer.has_text_layer)) {
        ocrNeeded = true;
        layerSource = "ocr";
      }
      prepared.push({ bind, view, thumb, layer, layerSource, viewPath: join(tmp, `p${bind.page}`) });
    }
    if (ocrNeeded && !toolStands("tesseract")) {
      fail("the OCR leg needs tesseract, which does not stand on this machine; no files were written");
    }
    for (const p of prepared) {
      if (p.layerSource !== "ocr") continue;
      const pngPath = join(tmp, `ocr-${p.bind.page}.png`);
      writeFileSync(pngPath, p.view);
      p.layer = ocrLayer(pngPath, p.bind.page, docId, p.bind.plateId, pageWpt, pageHpt, ocrPsm);
    }
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }

  /* Phase 2: payloads, loose files, records. */
  const newCarried = [];
  const carriedKeys = new Set();
  function carry(bytes, ext, kind, sourcePath) {
    const { hash, key } = keyFor(bytes, ext);
    if (!carriedKeys.has(key)) {
      carriedKeys.add(key);
      newCarried.push({ bytes, entry: { storage_key: key, source_path: sourcePath, sha256: hash, byte_size: bytes.length, kind } });
    }
    return { hash, key };
  }

  const platesDir = join(packDir, "assets", "plates", docSlug);
  const textDir = join(packDir, "assets", "plates", "text");
  mkdirSync(platesDir, { recursive: true });
  mkdirSync(textDir, { recursive: true });
  mkdirSync(join(packDir, "documents"), { recursive: true });

  const pdfLoose = join(packDir, "documents", `${docSlug}.pdf`);
  writeFileSync(pdfLoose, carriedPdfBytes);
  const pdfCarried = carry(carriedPdfBytes, "pdf", "pdf", `documents/${docSlug}.pdf`);

  const newAssets = [];
  const newMappings = [];
  const plateSlug = (plateId) => plateId.toLowerCase();
  for (const p of prepared) {
    const { bind, view, thumb, layer } = p;
    const stem = bind.plateId ? `${plateSlug(bind.plateId)}-p${bind.page}` : `${docSlug}-p${bind.page}`;
    const viewLoose = join(platesDir, `${stem}.png`);
    const thumbLoose = join(platesDir, `${stem}-thumb.png`);
    const layerLoose = join(textDir, `${stem}.text_layer.json`);
    writeFileSync(viewLoose, view);
    writeFileSync(thumbLoose, thumb);
    const layerBytes = Buffer.from(JSON.stringify(layer) + "\n", "utf-8");
    writeFileSync(layerLoose, layerBytes);
    const viewC = carry(view, "png", "png", `assets/plates/${docSlug}/${stem}.png`);
    const thumbC = carry(thumb, "png", "png", `assets/plates/${docSlug}/${stem}-thumb.png`);
    const layerC = carry(layerBytes, "json", "json", `assets/plates/text/${stem}.text_layer.json`);
    const size = pngSize(view);
    const plateAsset = bind.plateId ? plateAssetByPlate.get(bind.plateId) : undefined;
    const title = plateAsset?.title ?? `${docId} p. ${bind.page}`;
    newAssets.push({
      asset_id: pageAssetId(bind.page),
      population: packId,
      title,
      asset_kind: "manual_page",
      source_grade: "own",
      rendition_grade: "own",
      rendition_state: "complete",
      photo_stand_in: false,
      provisional_proxy: false,
      sha256: viewC.hash,
      byte_size: view.length,
      mime_type: "image/png",
      width_px: size.width,
      height_px: size.height,
      view_key: viewC.key,
      thumb_key: thumbC.key,
      text_layer_key: layerC.key,
      pdf_key: pdfCarried.key,
      doc_style: "scan",
      source_pack: `asset-pack-${packId}`,
      plate_id: bind.plateId,
      system: plateAsset?.system ?? null,
      end_item_ref: null,
      verification_status: null,
      notes:
        `Rendered source page of ${docId} (PDF p. ${bind.page}) carried by the media ingest; ` +
        (p.layerSource === "ocr"
          ? "no native text layer stands on this page, so its text layer was read by OCR over the rendered page."
          : "text layer extracted from the document's native text."),
      manual: {
        doc_id: docId,
        doc_title: plateAsset?.manual?.doc_title ?? docTitle,
        page_num: bind.page,
        page_count: pageCount,
        figure_ref: bind.figureRef,
        section_ref: plateAsset?.system ?? null,
        has_text_layer: layer.has_text_layer,
        text_layer_key: layerC.key,
        pdf_key: pdfCarried.key,
      },
    });
  }

  const anyNative = prepared.some((p) => p.layerSource === "native" && p.layer.has_text_layer);
  newAssets.unshift({
    asset_id: docAssetId,
    population: packId,
    title: docTitle || docId,
    asset_kind: "pdf",
    source_grade: "own",
    rendition_grade: "own",
    rendition_state: "complete",
    photo_stand_in: false,
    provisional_proxy: false,
    sha256: pdfCarried.hash,
    byte_size: carriedPdfBytes.length,
    mime_type: "application/pdf",
    view_key: null,
    thumb_key: null,
    text_layer_key: null,
    pdf_key: pdfCarried.key,
    doc_style: "scan",
    source_pack: `asset-pack-${packId}`,
    plate_id: null,
    system: null,
    end_item_ref: null,
    verification_status: null,
    notes: `Source document carried whole by the media ingest as a lossless qpdf re-wrap of the acquired source (acquired sha256 ${acquiredHash}, ${pdfBytes.length} bytes); its rendered pages stand as this document's page assets.`,
    manual: {
      doc_id: docId,
      doc_title: docTitle || docId,
      page_num: 1,
      page_count: pageCount,
      figure_ref: null,
      section_ref: null,
      has_text_layer: anyNative,
      text_layer_key: null,
      pdf_key: pdfCarried.key,
    },
  });

  /* Replace this document's prior ingested records before continuing the
     mapping sequence, so a re-run reissues the same mapping ids. */
  const newIds = new Set(newAssets.map((a) => a.asset_id));
  const replacedKeys = new Set();
  for (const a of mappingsDoc.assets) {
    if (!newIds.has(a.asset_id)) continue;
    for (const k of [a.view_key, a.thumb_key, a.text_layer_key, a.pdf_key, a.manual?.text_layer_key, a.manual?.pdf_key]) {
      if (k) replacedKeys.add(k);
    }
  }
  mappingsDoc.assets = mappingsDoc.assets.filter((a) => !newIds.has(a.asset_id));
  mappingsDoc.media_mappings = mappingsDoc.media_mappings.filter((m) => !newIds.has(m.asset_id));
  /* Page assets of this document that an earlier run ingested and this
   * run does not replace follow the document's carried key, so no
   * standing record names a payload the restatement dropped. */
  const pagePrefix = `${docAssetId.slice(0, -3)}P`;
  for (const a of mappingsDoc.assets) {
    if (!a.asset_id.startsWith(pagePrefix)) continue;
    a.pdf_key = pdfCarried.key;
    if (a.manual) a.manual.pdf_key = pdfCarried.key;
  }

  /* Mapping ids continue the standing sequence in its own prefix. */
  let mapPrefix = "MAP-";
  let mapNext = 0;
  for (const m of mappingsDoc.media_mappings) {
    const mm = String(m.mapping_id || "").match(/^(.*?)(\d+)$/);
    if (mm) {
      if (Number(mm[2]) >= mapNext) {
        mapNext = Number(mm[2]);
        mapPrefix = mm[1];
      }
    }
  }
  for (const p of prepared) {
    if (!p.bind.plateId) continue;
    mapNext += 1;
    newMappings.push({
      mapping_id: `${mapPrefix}${String(mapNext).padStart(3, "0")}`,
      population: packId,
      asset_id: pageAssetId(p.bind.page),
      entity_kind: "plate",
      entity_id: p.bind.plateId,
      relation: "documents",
      region: { x: 0, y: 0, w: 1, h: 1 },
      page_num: p.bind.page,
      figure_ref: p.bind.figureRef,
      photo_stand_in: false,
      provisional_proxy: false,
      rendition_grade: "own",
      note: `${docId} Fig. ${p.bind.figureRef} rendered source page documents ${p.bind.plateId}`,
      kind: "documents",
    });
  }

  /* Append the replacement records. */
  mappingsDoc.assets.push(...newAssets);
  mappingsDoc.media_mappings.push(...newMappings);
  writeFileSync(mappingsPath, JSON.stringify(mappingsDoc, null, 1) + "\n");

  /* files[] entry for the carried document. */
  const packManifest = JSON.parse(readFileSync(packManifestPath, "utf-8"));
  const docPath = `documents/${docSlug}.pdf`;
  const existing = packManifest.files.findIndex((f) => f.path === docPath);
  const docEntry = { path: docPath, bytes: carriedPdfBytes.length, sha256: pdfCarried.hash };
  if (existing >= 0) packManifest.files[existing] = docEntry;
  else {
    const lastDoc = packManifest.files.map((f) => f.path).lastIndexOf(
      [...packManifest.files.map((f) => f.path)].filter((p) => p.startsWith("documents/")).pop(),
    );
    packManifest.files.splice(lastDoc + 1, 0, docEntry);
  }
  /* The pack manifest stands in its compact single-line form (the
   * form the packs' manifests carry); write it back in that form so
   * an ingest never re-expands it past the line cap. */
  writeFileSync(packManifestPath, JSON.stringify(packManifest));

  /* Asset zip: restate the manifest, add the new payloads, carry the
   * rest byte-for-byte. */
  const entries = unzipSync(new Uint8Array(readFileSync(zipPath)));
  const manifestRaw = new TextDecoder().decode(entries["assets-manifest.json"]);
  const assetManifest = JSON.parse(manifestRaw);
  const newKeys = new Set(newCarried.map((c) => c.entry.storage_key));
  for (const k of replacedKeys) {
    if (!newKeys.has(k)) delete entries[`assets/${k}`];
  }
  assetManifest.carried = assetManifest.carried.filter((c) => !newKeys.has(c.storage_key) && !replacedKeys.has(c.storage_key));
  for (const c of newCarried) {
    assetManifest.carried.push(c.entry);
    entries[`assets/${c.entry.storage_key}`] = c.bytes;
  }
  assetManifest.exporter = exporter;
  assetManifest.exported_at = new Date().toISOString().replace(/\.\d+Z$/, "Z");
  entries["assets-manifest.json"] = new TextEncoder().encode(
    JSON.stringify(assetManifest, null, 2) + (manifestRaw.endsWith("\n") ? "\n" : ""),
  );
  writeFileSync(zipPath, zipSync(entries));

  /* Self-verification: every new record's keys resolve in the zip
   * with matching hashes. */
  const check = unzipSync(new Uint8Array(readFileSync(zipPath)));
  const checkManifest = JSON.parse(new TextDecoder().decode(check["assets-manifest.json"]));
  const carriedByKey = new Map(checkManifest.carried.map((c) => [c.storage_key, c]));
  const problems = [];
  for (const c of newCarried) {
    const held = carriedByKey.get(c.entry.storage_key);
    if (!held) problems.push(`${c.entry.storage_key}: not carried`);
    else if (held.sha256 !== c.entry.sha256) problems.push(`${c.entry.storage_key}: manifest hash mismatch`);
    const payload = check[`assets/${c.entry.storage_key}`];
    if (!payload) problems.push(`${c.entry.storage_key}: payload absent`);
    else if (sha256(payload) !== c.entry.sha256) problems.push(`${c.entry.storage_key}: payload hash mismatch`);
  }
  if (problems.length) fail(`post-write verification failed: ${problems.join("; ")}`);

  console.log(
    JSON.stringify(
      {
        pack: packId,
        doc_asset: docAssetId,
        pdf_key: pdfCarried.key,
        pages: prepared.map((p) => ({
          page: p.bind.page,
          asset_id: pageAssetId(p.bind.page),
          plate_id: p.bind.plateId,
          layer_source: p.layerSource,
          spans: p.layer.spans.length,
          has_text_layer: p.layer.has_text_layer,
        })),
        assets_total: mappingsDoc.assets.length,
        mappings_total: mappingsDoc.media_mappings.length,
        carried_added: newCarried.length,
        carried_total: checkManifest.carried.length,
      },
      null,
      2,
    ),
  );
}

main();
