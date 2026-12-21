"""Strict CP016+ release-integrity checks (DV-034 manifest parity, DV-035 offline Drive URLs)."""

from __future__ import annotations

import hashlib
import json
from pathlib import Path
import re
from typing import Any

from scanner_extensions import make_finding

DRIVE_URL_RE = re.compile(
    r"(?:https?://)?(?:drive|docs)\.google\.com[^\s\"\'<>`)]*",
    re.IGNORECASE,
)


def _sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(1 << 16), b""):
            h.update(chunk)
    return h.hexdigest()


def check_offline_artifact_no_drive_urls(
    repo_root: Path,
) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    """Fail strictly if dist/tracker-app.html contains any Google Drive/Docs URL."""
    findings: list[dict[str, Any]] = []
    offline_html = repo_root / "dist" / "tracker-app.html"
    if not offline_html.is_file():
        findings.append(
            make_finding(
                "offline_artifact_no_drive_urls",
                "DV-035_OFFLINE_URL",
                "error",
                "dist/tracker-app.html",
                "Missing offline bundle dist/tracker-app.html",
            )
        )
        return "FAIL", findings, {"offline_bundle_present": False, "drive_url_hits": 0}

    text = offline_html.read_text(encoding="utf-8", errors="replace")
    hits = sorted(set(DRIVE_URL_RE.findall(text)))
    for hit in hits:
        findings.append(
            make_finding(
                "offline_artifact_no_drive_urls",
                "DV-035_OFFLINE_URL",
                "error",
                "dist/tracker-app.html",
                f"Prohibited Google Drive/Docs URL in offline artifact: {hit}",
            )
        )

    status = "PASS" if not findings else "FAIL"
    return status, findings, {
        "offline_bundle_present": True,
        "offline_bundle_bytes": offline_html.stat().st_size,
        "drive_url_hits": len(hits),
        "sample_hits": hits[:5],
    }


def check_manifest_version_matches_release(
    repo_root: Path,
) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    """Fail strictly if RELEASE-MANIFEST.json version/hashes/release_id drift from the repo."""
    findings: list[dict[str, Any]] = []
    manifest_path = repo_root / "RELEASE-MANIFEST.json"
    pkg_path = repo_root / "package.json"
    router_path = repo_root / "server" / "src" / "router.ts"

    if not manifest_path.is_file():
        findings.append(
            make_finding(
                "manifest_version_matches_release",
                "DV-034_MANIFEST_PARITY",
                "error",
                "RELEASE-MANIFEST.json",
                "Missing RELEASE-MANIFEST.json",
            )
        )
        return "FAIL", findings, {"manifest_present": False}

    try:
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    except Exception as exc:
        findings.append(
            make_finding(
                "manifest_version_matches_release",
                "DV-034_MANIFEST_PARITY",
                "error",
                "RELEASE-MANIFEST.json",
                f"Invalid JSON in RELEASE-MANIFEST.json: {exc}",
            )
        )
        return "FAIL", findings, {"manifest_present": True, "valid_json": False}

    manifest_version = str(manifest.get("version", "")).strip()
    release_id = str(manifest.get("release_id", "")).strip()
    checkpoint = str(manifest.get("checkpoint", "")).strip()

    pkg_version = ""
    if pkg_path.is_file():
        pkg_version = str(json.loads(pkg_path.read_text(encoding="utf-8")).get("version", "")).strip()
        if not manifest_version or manifest_version != pkg_version:
            findings.append(
                make_finding(
                    "manifest_version_matches_release",
                    "DV-034_MANIFEST_PARITY",
                    "error",
                    "RELEASE-MANIFEST.json",
                    f"Manifest version {manifest_version!r} != package.json version {pkg_version!r}",
                )
            )

    router_version = ""
    if router_path.is_file():
        m = re.search(r'export\s+const\s+VERSION\s*=\s*"([^"]+)"', router_path.read_text(encoding="utf-8"))
        if m:
            router_version = m.group(1)
            if manifest_version and manifest_version != router_version:
                findings.append(
                    make_finding(
                        "manifest_version_matches_release",
                        "DV-034_MANIFEST_PARITY",
                        "error",
                        "RELEASE-MANIFEST.json",
                        f"Manifest version {manifest_version!r} != server router VERSION {router_version!r}",
                    )
                )

    if checkpoint and checkpoint not in release_id:
        findings.append(
            make_finding(
                "manifest_version_matches_release",
                "DV-034_MANIFEST_PARITY",
                "error",
                "RELEASE-MANIFEST.json",
                f"release_id {release_id!r} does not contain checkpoint {checkpoint!r}",
            )
        )

    # Check artifact SHA-256 & byte size parity when declared
    artifacts = manifest.get("artifacts", {})
    if isinstance(artifacts, dict):
        for rel_path, meta in artifacts.items():
            if not isinstance(meta, dict):
                continue
            target_file = repo_root / rel_path
            if not target_file.is_file():
                continue
            expected_sha = str(meta.get("sha256", "")).strip()
            expected_bytes = meta.get("bytes")
            actual_sha = _sha256_file(target_file)
            actual_bytes = target_file.stat().st_size
            if expected_sha and expected_sha != actual_sha:
                findings.append(
                    make_finding(
                        "manifest_version_matches_release",
                        "DV-034_MANIFEST_PARITY",
                        "error",
                        "RELEASE-MANIFEST.json",
                        f"Artifact {rel_path} sha256 mismatch: manifest={expected_sha[:12]}... actual={actual_sha[:12]}...",
                    )
                )
            if isinstance(expected_bytes, int) and expected_bytes != actual_bytes:
                findings.append(
                    make_finding(
                        "manifest_version_matches_release",
                        "DV-034_MANIFEST_PARITY",
                        "error",
                        "RELEASE-MANIFEST.json",
                        f"Artifact {rel_path} bytes mismatch: manifest={expected_bytes} actual={actual_bytes}",
                    )
                )

    # Check for self-graded PASS in candidate manifests
    verdict = str(manifest.get("status", manifest.get("blind_critic_verdict", ""))).strip()
    if verdict == "PASS" and "candidate" in release_id.lower():
        findings.append(
            make_finding(
                "manifest_version_matches_release",
                "DV-034_MANIFEST_PARITY",
                "error",
                "RELEASE-MANIFEST.json",
                "Candidate manifest must not self-grade PASS (use CANDIDATE_READY_FOR_EVAL)",
            )
        )

    status = "PASS" if not findings else "FAIL"
    return status, findings, {
        "manifest_version": manifest_version,
        "package_version": pkg_version,
        "router_version": router_version,
        "release_id": release_id,
        "checkpoint": checkpoint,
    }
