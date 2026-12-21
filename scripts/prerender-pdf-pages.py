#!/usr/bin/env python3
"""Offline PDF Manual-Page Pack Builder with Selectable Text Layer (checkpoint-010).

Produces a content-addressed, STORE-compressed asset pack supporting **full text selection,
copy, and in-page search** even offline (zero runtime PDF.js WASM bloat in tracker-app.raw.html):
  - Original native PDF:     assets/pdfs/<sha256[0:2]>/<sha256>.pdf  (for live pdfjs-dist canvas + textLayer)
  - 320px WebP thumbnails:   assets/thumbs/<sha256[0:2]>/<sha256>.webp
  - 1600px WebP/PNG sheets:  assets/pages/<sha256[0:2]>/<sha256>.<ext> (instant offline fallback canvas)
  - Text-layer geometry JSON: assets/text/<sha256[0:2]>/<sha256>.text.json
      { doc_id, page_num, width_pt, height_pt, full_text, spans: [{ str, x, y, w, h, font_size }] }
      Normalized [0, 1] top-left coordinates for 1:1 transparent DOM overlay over the page.
  - SHA-256 manifest JSON:   assets-manifest.json (compatible with store.loadAssetPack())
  - Optional uncompressed (ZIP_STORED, level 0) asset-pack .zip

Guarantees:
  - Hard privacy exclusions (#18 / 230200, #33 / 230217, #36 / 230220) enforced.
  - EXIF / ICC / XMP / tEXt metadata stripped from all output raster images.
  - Zero PII metadata copied into manifest.

Usage:
  python3 scripts/prerender-pdf-pages.py \
    --pdf path/to/manual.pdf \
    --doc-id TM-9-2320-280-24P \
    --out-dir build/manual-pack \
    --format webp \
    --include-pdf \
    --zip-out build/manual-pack-v1.zip
"""
from __future__ import annotations

import argparse
import datetime as dt
import hashlib
import io
import json
import re
import sys
import zipfile
from pathlib import Path
from typing import Any

HARD_EXCLUDED_RE = re.compile(
    r"(?:^|[^0-9])(230200|230217|230220)(?:[^0-9]|$)|(?:#18|#33|#36)\b",
    re.IGNORECASE,
)

THUMB_MAX_W = 320
VIEW_MAX_W = 1600


def _assert_not_excluded(label: str, extra_excludes: list[str]) -> None:
    if HARD_EXCLUDED_RE.search(label):
        raise ValueError(
            f"Hard privacy exclusion triggered for '{label}' "
            "(excluded refs: #18/230200, #33/230217, #36/230220)"
        )
    low = label.lower()
    for exc in extra_excludes:
        if exc and exc.lower() in low:
            raise ValueError(f"Custom privacy exclusion '{exc}' triggered for '{label}'")


def _sha256_bytes(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def _strip_metadata_and_encode(img: Any, fmt: str, quality: int) -> tuple[bytes, str]:
    """Copy raw pixel buffer into a clean Image so zero EXIF/ICC/XMP/tEXt chunks survive."""
    from PIL import Image

    if img.mode not in ("RGB", "L"):
        img = img.convert("RGB")
    clean = Image.new(img.mode, img.size)
    clean.paste(img)

    buf = io.BytesIO()
    fmt_low = fmt.lower()
    if fmt_low == "webp":
        clean.save(buf, format="WEBP", quality=quality, method=6)
        return buf.getvalue(), "image/webp"
    if fmt_low == "png":
        clean.save(buf, format="PNG", optimize=True)
        return buf.getvalue(), "image/png"
    raise ValueError(f"Unsupported output format: {fmt} (expected 'webp' or 'png')")


def _resize_to_width(img: Any, max_width: int) -> Any:
    from PIL import Image

    w, h = img.size
    if w <= max_width:
        return img.copy()
    new_h = max(1, round(h * (max_width / float(w))))
    resample = getattr(Image, "Resampling", Image).LANCZOS
    return img.resize((max_width, new_h), resample)


def _extract_page_text_layer(page: Any, doc_id: str, page_num: int) -> dict[str, Any]:
    """Extract normalized [0,1] top-left word/span boxes + full_text via pypdfium2."""
    pw, ph = page.get_size()
    pw = float(pw) or 1.0
    ph = float(ph) or 1.0
    spans: list[dict[str, Any]] = []
    full_text = ""

    try:
        tp = page.get_textpage()
        raw_text = tp.get_text_range() or ""
        full_text = " ".join(raw_text.split())
        char_count = tp.count_chars()

        # Group consecutive non-whitespace characters into word/token spans with tight boxes
        buf_chars: list[str] = []
        bx0 = by0 = float("inf")
        bx1 = by1 = float("-inf")

        def flush_word() -> None:
            nonlocal buf_chars, bx0, by0, bx1, by1
            word = "".join(buf_chars).strip()
            if word and bx1 > bx0 and by1 > by0:
                # PDF coordinate space has origin at bottom-left -> convert to top-left [0,1]
                nx = max(0.0, min(1.0, bx0 / pw))
                ny = max(0.0, min(1.0, (ph - by1) / ph))
                nw = max(0.001, min(1.0 - nx, (bx1 - bx0) / pw))
                nh = max(0.001, min(1.0 - ny, (by1 - by0) / ph))
                spans.append(
                    {
                        "str": word,
                        "x": round(nx, 5),
                        "y": round(ny, 5),
                        "w": round(nw, 5),
                        "h": round(nh, 5),
                    }
                )
            buf_chars = []
            bx0 = by0 = float("inf")
            bx1 = by1 = float("-inf")

        for ci in range(char_count):
            ch = tp.get_text_range(ci, 1)
            if not ch or ch.isspace() or ch in ("\r", "\n"):
                flush_word()
                continue
            try:
                left, bottom, right, top = tp.get_charbox(ci)
            except Exception:
                buf_chars.append(ch)
                continue
            # Start new span if character jumps horizontally to a different line/column
            if buf_chars and (abs(bottom - by0) > max(4.0, (by1 - by0) * 0.9) or left - bx1 > 12.0):
                flush_word()
            buf_chars.append(ch)
            bx0 = min(bx0, left)
            by0 = min(by0, bottom)
            bx1 = max(bx1, right)
            by1 = max(by1, top)
        flush_word()
    except Exception:
        # Scanned image-only PDF without embedded text layer
        pass

    return {
        "schema": "eaf-pdf-text-layer-v1",
        "doc_id": doc_id,
        "page_num": page_num,
        "width_pt": round(pw, 2),
        "height_pt": round(ph, 2),
        "has_text_layer": bool(spans),
        "full_text": full_text,
        "spans": spans,
    }


def _render_pdf_with_text(pdf_path: Path, doc_id: str, dpi: int) -> list[tuple[Any, dict[str, Any]]]:
    """Render PDF pages + extract selectable text layer geometry using pypdfium2 (primary)."""
    try:
        import pypdfium2 as pdfium  # type: ignore

        pdf = pdfium.PdfDocument(str(pdf_path))
        scale = dpi / 72.0
        out: list[tuple[Any, dict[str, Any]]] = []
        for idx in range(len(pdf)):
            page = pdf[idx]
            bitmap = page.render(scale=scale)
            pil_img = bitmap.to_pil()
            text_layer = _extract_page_text_layer(page, doc_id=doc_id, page_num=idx + 1)
            out.append((pil_img, text_layer))
        return out
    except ImportError:
        import subprocess
        import tempfile
        from PIL import Image

        with tempfile.TemporaryDirectory(prefix="eaf_pdf_render_") as td:
            prefix = Path(td) / "page"
            subprocess.run(
                ["pdftoppm", "-r", str(dpi), "-png", str(pdf_path), str(prefix)],
                check=True,
                capture_output=True,
            )
            rendered = []
            for p_idx, p in enumerate(sorted(Path(td).glob("page-*.png")), start=1):
                with Image.open(p) as im:
                    rendered.append(
                        (
                            im.copy(),
                            {
                                "schema": "eaf-pdf-text-layer-v1",
                                "doc_id": doc_id,
                                "page_num": p_idx,
                                "width_pt": 0,
                                "height_pt": 0,
                                "has_text_layer": False,
                                "full_text": "",
                                "spans": [],
                            },
                        )
                    )
            return rendered


def prerender_pdfs(
    pdf_paths: list[Path],
    doc_ids: list[str],
    out_dir: Path,
    view_format: str = "webp",
    dpi: int = 150,
    thumb_width: int = THUMB_MAX_W,
    view_width: int = VIEW_MAX_W,
    thumb_quality: int = 78,
    view_quality: int = 84,
    doc_title: str = "",
    section_ref: str = "",
    include_pdf: bool = True,
    extra_excludes: list[str] | None = None,
    zip_out: Path | None = None,
) -> dict[str, Any]:
    excludes = extra_excludes or []
    assets_dir = out_dir / "assets"
    for sub in ("thumbs", "pages", "text", "pdfs"):
        (assets_dir / sub).mkdir(parents=True, exist_ok=True)

    carried: list[dict[str, Any]] = []
    pages_index: list[dict[str, Any]] = []
    zip_entries: list[tuple[str, bytes]] = []
    seen_keys: set[str] = set()

    for pdf_idx, pdf_path in enumerate(pdf_paths):
        _assert_not_excluded(pdf_path.name, excludes)
        doc_id = (
            doc_ids[pdf_idx]
            if pdf_idx < len(doc_ids)
            else re.sub(r"[^A-Za-z0-9._-]+", "-", pdf_path.stem).strip("-")
        )
        _assert_not_excluded(doc_id, excludes)

        pdf_storage_key = None
        pdf_sha = None
        if include_pdf:
            pdf_bytes = pdf_path.read_bytes()
            pdf_sha = _sha256_bytes(pdf_bytes)
            pdf_storage_key = f"pdfs/{pdf_sha[:2]}/{pdf_sha}.pdf"
            if pdf_storage_key not in seen_keys:
                pdf_out = assets_dir / pdf_storage_key
                pdf_out.parent.mkdir(parents=True, exist_ok=True)
                pdf_out.write_bytes(pdf_bytes)
                zip_entries.append((f"assets/{pdf_storage_key}", pdf_bytes))
                seen_keys.add(pdf_storage_key)
                carried.append(
                    {
                        "id": f"{doc_id}-PDF",
                        "storage_key": pdf_storage_key,
                        "sha256": pdf_sha,
                        "byte_size": len(pdf_bytes),
                        "media_type": "application/pdf",
                        "tier": "original",
                        "doc_style": "scan",
                        "privacy_checked": True,
                        "exif_stripped": False,
                        "manual": {
                            "doc_id": doc_id,
                            "doc_title": doc_title or pdf_path.stem,
                            "section_ref": section_ref or None,
                        },
                    }
                )

        rendered_pages = _render_pdf_with_text(pdf_path, doc_id=doc_id, dpi=dpi)
        page_count = len(rendered_pages)

        for p_idx, (pil_page, text_layer) in enumerate(rendered_pages, start=1):
            # 1. Thumbnail (320w WebP)
            thumb_img = _resize_to_width(pil_page, thumb_width)
            thumb_bytes, thumb_mime = _strip_metadata_and_encode(thumb_img, "webp", thumb_quality)
            thumb_sha = _sha256_bytes(thumb_bytes)
            thumb_key = f"thumbs/{thumb_sha[:2]}/{thumb_sha}.webp"
            if thumb_key not in seen_keys:
                thumb_out = assets_dir / thumb_key
                thumb_out.parent.mkdir(parents=True, exist_ok=True)
                thumb_out.write_bytes(thumb_bytes)
                zip_entries.append((f"assets/{thumb_key}", thumb_bytes))
                seen_keys.add(thumb_key)

            # 2. View sheet (1600w WebP or PNG fallback canvas)
            view_img = _resize_to_width(pil_page, view_width)
            view_bytes, view_mime = _strip_metadata_and_encode(view_img, view_format, view_quality)
            view_sha = _sha256_bytes(view_bytes)
            view_ext = "png" if view_format.lower() == "png" else "webp"
            view_key = f"pages/{view_sha[:2]}/{view_sha}.{view_ext}"
            if view_key not in seen_keys:
                view_out = assets_dir / view_key
                view_out.parent.mkdir(parents=True, exist_ok=True)
                view_out.write_bytes(view_bytes)
                zip_entries.append((f"assets/{view_key}", view_bytes))
                seen_keys.add(view_key)

            # 3. Selectable text-layer geometry JSON (normalized [0,1] spans)
            text_bytes = (json.dumps(text_layer, ensure_ascii=False, separators=(",", ":")) + "\n").encode("utf-8")
            text_sha = _sha256_bytes(text_bytes)
            text_key = f"text/{text_sha[:2]}/{text_sha}.text.json"
            if text_key not in seen_keys:
                text_out = assets_dir / text_key
                text_out.parent.mkdir(parents=True, exist_ok=True)
                text_out.write_bytes(text_bytes)
                zip_entries.append((f"assets/{text_key}", text_bytes))
                seen_keys.add(text_key)

            base_id = f"{doc_id}-P{p_idx:03d}"
            manual_meta = {
                "doc_id": doc_id,
                "doc_title": doc_title or pdf_path.stem,
                "page_num": p_idx,
                "page_count": page_count,
                "section_ref": section_ref or None,
                "dpi": dpi,
                "has_text_layer": bool(text_layer.get("has_text_layer")),
                "text_layer_key": text_key,
                "pdf_key": pdf_storage_key,
            }

            carried.append(
                {
                    "id": f"{base_id}-THUMB",
                    "storage_key": thumb_key,
                    "sha256": thumb_sha,
                    "byte_size": len(thumb_bytes),
                    "media_type": thumb_mime,
                    "width_px": thumb_img.size[0],
                    "height_px": thumb_img.size[1],
                    "tier": "thumb",
                    "doc_style": "scan",
                    "privacy_checked": True,
                    "exif_stripped": True,
                    "manual": manual_meta,
                }
            )
            carried.append(
                {
                    "id": f"{base_id}-VIEW",
                    "storage_key": view_key,
                    "sha256": view_sha,
                    "byte_size": len(view_bytes),
                    "media_type": view_mime,
                    "width_px": view_img.size[0],
                    "height_px": view_img.size[1],
                    "tier": "view",
                    "doc_style": "scan",
                    "privacy_checked": True,
                    "exif_stripped": True,
                    "manual": manual_meta,
                }
            )
            carried.append(
                {
                    "id": f"{base_id}-TEXT",
                    "storage_key": text_key,
                    "sha256": text_sha,
                    "byte_size": len(text_bytes),
                    "media_type": "application/json",
                    "tier": "view",
                    "doc_style": "scan",
                    "privacy_checked": True,
                    "exif_stripped": True,
                    "manual": manual_meta,
                }
            )

            pages_index.append(
                {
                    "asset_id": base_id,
                    "asset_kind": "manual_page",
                    "doc_id": doc_id,
                    "page_num": p_idx,
                    "page_count": page_count,
                    "pdf_key": pdf_storage_key,
                    "pdf_sha256": pdf_sha,
                    "thumb_key": thumb_key,
                    "thumb_sha256": thumb_sha,
                    "view_key": view_key,
                    "view_sha256": view_sha,
                    "text_layer_key": text_key,
                    "text_layer_sha256": text_sha,
                    "has_text_layer": bool(text_layer.get("has_text_layer")),
                    "span_count": len(text_layer.get("spans", [])),
                    "mime_type": view_mime,
                    "width_px": view_img.size[0],
                    "height_px": view_img.size[1],
                    "byte_size": len(view_bytes),
                    "privacy_checked": True,
                    "exif_stripped": True,
                }
            )

    manifest: dict[str, Any] = {
        "schema": "eaf-manual-asset-pack-v1",
        "pack_kind": "assets",
        "generated_at": dt.datetime.now(dt.timezone.utc).isoformat(),
        "zip_compression": "STORE",
        "exif_stripped": True,
        "text_layer_included": True,
        "native_pdf_included": include_pdf,
        "privacy_exclusions_enforced": ["#18", "#33", "#36"],
        "thumb_max_width_px": thumb_width,
        "view_max_width_px": view_width,
        "view_format": view_format.lower(),
        "carried": carried,
        "pages": pages_index,
        "totals": {
            "documents": len(pdf_paths),
            "pages": len(pages_index),
            "carried_blobs": len(seen_keys),
            "text_spans": sum(p["span_count"] for p in pages_index),
            "total_bytes": sum(len(b) for _, b in zip_entries),
        },
    }

    manifest_bytes = (json.dumps(manifest, indent=2) + "\n").encode("utf-8")
    (out_dir / "assets-manifest.json").write_bytes(manifest_bytes)

    if zip_out is not None:
        zip_out.parent.mkdir(parents=True, exist_ok=True)
        with zipfile.ZipFile(zip_out, mode="w", compression=zipfile.ZIP_STORED) as zf:
            zf.writestr("assets-manifest.json", manifest_bytes)
            for arcname, data in sorted(zip_entries, key=lambda t: t[0]):
                zf.writestr(arcname, data)

    return manifest


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    p = argparse.ArgumentParser(
        description="Build STORE manual asset pack with native PDF, 320w WebP thumbs, 1600w sheets, and selectable text-layer JSON."
    )
    p.add_argument("--pdf", action="append", required=True, help="Input PDF path (repeatable).")
    p.add_argument("--doc-id", action="append", default=[], help="Document ID aligned with --pdf.")
    p.add_argument("--doc-title", default="", help="Optional human-readable document title.")
    p.add_argument("--section-ref", default="", help="Optional WP/section reference.")
    p.add_argument("--out-dir", required=True, help="Output directory for assets/ and manifest.")
    p.add_argument("--format", choices=["webp", "png"], default="webp", help="Fallback sheet format.")
    p.add_argument("--dpi", type=int, default=150, help="Rasterization DPI (default: 150).")
    p.add_argument("--thumb-width", type=int, default=THUMB_MAX_W)
    p.add_argument("--view-width", type=int, default=VIEW_MAX_W)
    p.add_argument("--thumb-quality", type=int, default=78)
    p.add_argument("--view-quality", type=int, default=84)
    p.add_argument("--no-include-pdf", action="store_true", help="Omit raw PDF bytes from pack.")
    p.add_argument("--exclude-id", action="append", default=[], help="Additional privacy exclusion.")
    p.add_argument("--zip-out", default="", help="Optional output path for STORE-compressed .zip pack.")
    return p.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    args = parse_args(argv)
    pdfs = [Path(x) for x in args.pdf]
    for pdf in pdfs:
        if not pdf.is_file():
            print(f"ERROR: input PDF not found: {pdf}", file=sys.stderr)
            return 2

    zip_out = Path(args.zip_out) if args.zip_out else None
    try:
        manifest = prerender_pdfs(
            pdf_paths=pdfs,
            doc_ids=args.doc_id,
            out_dir=Path(args.out_dir),
            view_format=args.format,
            dpi=args.dpi,
            thumb_width=args.thumb_width,
            view_width=args.view_width,
            thumb_quality=args.thumb_quality,
            view_quality=args.view_quality,
            doc_title=args.doc_title,
            section_ref=args.section_ref,
            include_pdf=not args.no_include_pdf,
            extra_excludes=args.exclude_id,
            zip_out=zip_out,
        )
    except ValueError as exc:
        print(f"PRIVACY_EXCLUSION_ABORT: {exc}", file=sys.stderr)
        return 3

    print(json.dumps(manifest["totals"], indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
