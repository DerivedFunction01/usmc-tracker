#!/usr/bin/env python3
"""Standalone deterministic constraint scanner for USMC EAF Inventory Tracker bundles.

Enforces rules consolidated from DerivedFunction01/spec-driven-starter, EAF
MASTER-PLAN.md (G1/D2/D3), Round 11/12 release requirements, and Fiesta
bash/script-hygiene rules.

Hard boundaries:
- Python stdlib only; zero third-party dependencies.
- Read-only against scanned directories and zip archives.
- Zero network calls; offline deterministic verification only.
- Self-compliant with Fiesta bash/script-hygiene rules (zero inline Python flags,
  zero heredocs, zero pipes, zero && chaining, zero bare git commands).

Usage:
    python3 scan_eaf_constraints.py --target path/to/bundle.zip --out-json report.json
    python3 scan_eaf_constraints.py --target path/to/unpacked_dir --label G-C2-v1.3
    python3 scan_eaf_constraints.py --self-check --out-json self_check.json
"""

from __future__ import annotations

import argparse
from datetime import datetime, timezone
import hashlib
from html.parser import HTMLParser
import json
import xml.etree.ElementTree as ET
from pathlib import Path
import re
import shutil
import sys
import tempfile
from typing import Any
import zipfile

SCHEMA_VERSION = "eaf-constraint-scan-v1.2"
BUNDLE_MAX_BYTES = 10 * 1024 * 1024  # 10 MiB hard cap
DIST_HTML_MAX_BYTES = 5 * 1024 * 1024  # 5 MiB advisory/hard cap
FILE_MAX_LINES = 800
FILE_CREEP_LINES = 700
FOLDER_MAX_FILES = 20
FOLDER_CREEP_FILES = 16
MIN_BUNDLED_PNGS = 10

FROZEN_BASELINES: dict[str, dict[str, Any]] = {
    "eaf-inventory-tracker-handoff.zip": {
        "label": "c326688",
        "size_bytes": 6406599,
        "md5": "472b7bddf43bc706ff61c477aabc765e",
    },
    "eaf-inventory-tracker-handoff-phase0-g1.zip": {
        "label": "phase0-g1",
        "size_bytes": 6422166,
        "md5": "143e23352198b7e1a8ba094f46dd8d64",
    },
}

BANNED_CORE_IMPORTS = (
    "core/store",
    "core/db",
    "core/instance",
    "core/queries",
    "core/sessions",
    "core/packio",
    "core/workstate",
    "core/assets",
    "core/hash",
    "core/routing",
)

ALLOWED_EXTERNAL_SUBSTRINGS = (
    "http://www.w3.org/",
    "https://www.w3.org/",
    "https://reactjs.org/",
    "https://react.dev/",
    "https://fb.me/",
    "http://fb.me/",
    "https://developer.mozilla.org/",
    "https://sql.js.org/",
    "https://github.com/sql-js/",
    "https://tc39.es/",
    "http://localhost",
    "http://127.0.0.1",
)

SKIP_DIRS = {
    "node_modules",
    ".git",
    "__pycache__",
    ".pytest_cache",
    ".mypy_cache",
    ".ruff_cache",
    "var",
}

# Build regex patterns dynamically where needed so self-scanning does not flag
# this file's own rule definitions as script-hygiene violations.
_PY_DASH_C = re.compile(r"\bpython3?\s+-c\b")
_HEREDOC_RE = re.compile(r"<<-?\s*['\"]?[A-Za-z_][A-Za-z0-9_]*['\"]?")
_BARE_GIT_RE = re.compile(r"^\s*git\s+(?:clone|fetch|pull|push|checkout|switch|status|diff|commit|add|reset|clean|bundle|archive|worktree|rev-parse|ls-files|show)\b")
_SHELL_CHAIN_RE = re.compile(r"\s&&\s")
_SHELL_PIPE_RE = re.compile(r"\s\|\s")
_NETWORK_CALL_RE = re.compile(r"\b(?:fetch|XMLHttpRequest)\s*\(\s*['\"]https?://")
_EXT_TAG_RE = re.compile(r"""<(?:script|link|img|iframe)\b[^>]*\b(?:src|href)\s*=\s*['"]https?://[^'"]+['"]""", re.IGNORECASE)
_URL_RE = re.compile(r"https?://[^\s'\"<>\\)]+")
_SW_PATTERNS = (
    ("sw-register", re.compile(r"serviceWorker\.register\s*\(")),
    ("sw-navigator", re.compile(r"navigator\.serviceWorker\b")),
    ("workbox-ref", re.compile(r"\bworkbox\b", re.IGNORECASE)),
    ("manifest-link", re.compile(r"""<link\b[^>]*rel\s*=\s*['"]manifest['"]""", re.IGNORECASE)),
)
_SECURITY_PATTERNS = (
    ("eval-call", re.compile(r"\beval\s*\(")),
    ("exec-call", re.compile(r"\bexec\s*\(")),
    ("pickle-load", re.compile(r"\bpickle\.loads?\s*\(")),
    ("marshal-load", re.compile(r"\bmarshal\.loads?\s*\(")),
    ("os-system", re.compile(r"\bos\.system\s*\(")),
    ("shell-true", re.compile(r"\bshell\s*=\s*True\b")),
)
_LITERAL_PATTERNS = (
    ("ssn-shaped", re.compile(r"\b\d{3}-\d{2}-\d{4}\b")),
    ("github-token", re.compile(r"ghp_[A-Za-z0-9]{20,}")),
)
_CRED_RE = re.compile(
    r"""(?i)\b(password|passwd|secret|token|api_key|apikey)\b\s*=\s*["']([^"']+)["']"""
)
_PLACEHOLDER_MARKERS = (
    "example", "placeholder", "changeme", "change-me", "xxxx",
    "dummy", "sample", "test", "fake", "none", "null",
)


def utc_now_iso() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def file_hashes(path: Path) -> dict[str, Any]:
    sha = hashlib.sha256()
    md5 = hashlib.md5()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(65536), b""):
            sha.update(chunk)
            md5.update(chunk)
    return {
        "size_bytes": path.stat().st_size,
        "sha256": sha.hexdigest(),
        "md5": md5.hexdigest(),
    }


def make_finding(
    check_id: str,
    rule: str,
    severity: str,
    path: str,
    message: str,
    line: int | None = None,
) -> dict[str, Any]:
    return {
        "check_id": check_id,
        "rule": rule,
        "severity": severity,
        "path": path,
        "line": line,
        "message": message,
    }


def walk_repo_files(root: Path, suffixes: tuple[str, ...] | None = None) -> list[Path]:
    found: list[Path] = []
    for path in sorted(root.rglob("*")):
        if not path.is_file():
            continue
        rel_parts = path.relative_to(root).parts
        if any(part in SKIP_DIRS for part in rel_parts[:-1]):
            continue
        if suffixes is None or path.suffix.lower() in suffixes:
            found.append(path)
    return found


def read_text_safe(path: Path) -> str | None:
    try:
        return path.read_text(encoding="utf-8")
    except (OSError, UnicodeDecodeError):
        return None


def _is_placeholder(val: str) -> bool:
    low = val.strip().lower()
    if len(low) < 4 or len(set(low)) == 1:
        return True
    return any(m in low for m in _PLACEHOLDER_MARKERS)


class _LangHTMLParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.has_lang = False
        self.has_viewport = False
        self.positive_tabindex = 0

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr = dict(attrs)
        if tag == "html" and attr.get("lang"):
            self.has_lang = True
        if tag == "meta" and (attr.get("name") or "").lower() == "viewport":
            self.has_viewport = True
        ti = attr.get("tabindex")
        if ti is not None:
            try:
                if int(ti) > 0:
                    self.positive_tabindex += 1
            except ValueError:
                pass


