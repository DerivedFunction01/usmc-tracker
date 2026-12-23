#!/usr/bin/env python3
"""Strict CP016+ static scanner extensions extending the CB-0 constraint scanner pattern."""

from __future__ import annotations

from pathlib import Path

def _find_repo_root(start: Path) -> Path:
    cur = start.resolve()
    while cur != cur.parent:
        if (cur / 'package.json').exists():
            return cur
        cur = cur.parent
    return start.resolve()

import re
from typing import Any
import zipfile

SKIP_DIRS = {
    "node_modules",
    ".git",
    "__pycache__",
    ".pytest_cache",
    ".mypy_cache",
    ".ruff_cache",
    "dist",
    "dist-hosted",
    "evidence",
    "var",
}

# 1. Cross-pack leakage patterns loaded dynamically from packs/*/gate-rules.json
import json as _json


def load_pack_gate_rules(repo_root: Path) -> list[dict[str, Any]]:
    rules: list[dict[str, Any]] = []
    packs_dir = repo_root / "packs"
    if not packs_dir.is_dir():
        return rules
    for d in sorted(packs_dir.iterdir()):
        if not d.is_dir():
            continue
        rp = d / "gate-rules.json"
        if rp.is_file():
            try:
                rules.append(_json.loads(rp.read_text(encoding="utf-8")))
            except (OSError, ValueError):
                continue
    return rules


def build_leakage_literals(repo_root: Path) -> tuple[tuple[str, re.Pattern[str]], ...]:
    out: list[tuple[str, re.Pattern[str]]] = []
    for gr in load_pack_gate_rules(repo_root):
        for pair in gr.get("cross_pack_leak_patterns", []):
            if isinstance(pair, list) and len(pair) == 2:
                out.append((str(pair[0]), re.compile(str(pair[1]))))
    return tuple(out)


def build_xlsx_leak_tokens(repo_root: Path) -> tuple[str, ...]:
    out: list[str] = []
    seen: set[str] = set()
    for gr in load_pack_gate_rules(repo_root):
        for tok in gr.get("xlsx_leak_tokens", []):
            s = str(tok).strip()
            if s and s not in seen:
                seen.add(s)
                out.append(s)
    packs_dir = repo_root / "packs"
    if packs_dir.is_dir():
        for d in sorted(packs_dir.iterdir()):
            if not d.is_dir():
                continue
            for mf_name in ("manifest.json", "pack-manifest.json"):
                mf_path = d / mf_name
                if not mf_path.is_file():
                    continue
                try:
                    mf = _json.loads(mf_path.read_text(encoding="utf-8"))
                except (OSError, ValueError):
                    continue
                if isinstance(mf, dict):
                    for tok in mf.get("xlsx_leak_tokens", []):
                        s = str(tok).strip()
                        if s and s not in seen:
                            seen.add(s)
                            out.append(s)
    return tuple(out)


LEAKAGE_LITERALS: tuple[tuple[str, re.Pattern[str]], ...] = ()
XLSX_LEAK_TOKENS: tuple[str, ...] = ()

HARDCODED_UI_STATE_PATTERNS: tuple[tuple[str, str, re.Pattern[str]], ...] = (
    ("MroTriageCockpit.tsx", "hardcoded-initial-queue", re.compile(r"\bINITIAL_QUEUE\b")),
    ("WorkPackagesPanel.tsx", "hardcoded-initial-wp", re.compile(r"\bINITIAL_(?:WORK_PACKAGES|WP_REQUIREMENTS|WP_CATALOG)\b")),
    ("UnifiedApp.tsx", "hardcoded-initial-mmp-tasks", re.compile(r"\bINITIAL_MMP_TASKS\b")),
)

STATIC_PACK_IMPORT_RE = re.compile(
    r"""(?:^\s*import\b[^;]*?\bfrom\s*|require\s*\(\s*)['"][^'"]*packs/[^/'"]+/[^'"]*['"]""",
    re.MULTILINE,
)

WILDCARD_POSTMESSAGE_RE = re.compile(r"""postMessage\s*\([^,]+,\s*['"]\*['"]\s*\)""")

# 2. Optional/pack-specific columns that MUST be guarded by PRAGMA table_info(<table>)
OPTIONAL_ITEM_COLUMNS: tuple[str, ...] = (
    "qty_required_raw",
    "qty_on_hand_raw",
    "nsn",
    "part_number",
    "system_or_kit",
)

# Known schema mismatches observed in CP015 (table -> invalid_col -> canonical_col)
KNOWN_SCHEMA_MISMATCHES: dict[str, dict[str, str]] = {
    "shortfalls": {
        "class": "shortfall_class",
    },
}

# 3. Raw enum / SNAKE_CASE tokens that must NOT be rendered directly into JSX text nodes
RAW_ENUM_TOKENS: tuple[str, ...] = (
    "MECH_LEAD",
    "SUPPLY_CLK",
    "TOOL_CUST",
    "PLTSGT",
    "TURN_IN",
    "PART_SHORT",
    "CAL_EXPIRED",
    "CAL_EXPIRING",
    "military_nsn_verified",
    "IN_STOCK",
)

RAW_ENUM_RE = re.compile(r"\b(" + "|".join(re.escape(t) for t in RAW_ENUM_TOKENS) + r")\b")

UNMAPPED_JSX_EXPR_RE = re.compile(
    r"\{\s*[A-Za-z_$][\w$]*\.(?:owner_role|reason_code|shortfall_class|min_status|verification_status)\s*\}"
)

PLACEHOLDER_COPY_PATTERNS: tuple[tuple[str, re.Pattern[str]], ...] = (
    ("placeholder-not-set", re.compile(r"""["']Not set["']|>\s*Not set\s*<""")),
    ("truncated-settled-by", re.compile(r"""["']settled by\s*["']|settled by(?:\s*[\n.,;)<]|$)""")),
)

CREATE_TABLE_RE = re.compile(
    r"CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*\((.*?)\);",
    re.IGNORECASE | re.DOTALL,
)
PRAGMA_TABLE_INFO_RE = re.compile(
    r"PRAGMA\s+table_info\(\s*['\"]?([A-Za-z_][A-Za-z0-9_]*)['\"]?\s*\)",
    re.IGNORECASE,
)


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


def read_text_safe(path: Path) -> str | None:
    try:
        return path.read_text(encoding="utf-8")
    except (OSError, UnicodeDecodeError):
        return None


def walk_files(root: Path, suffixes: tuple[str, ...]) -> list[Path]:
    found: list[Path] = []
    if not root.exists():
        return found
    for path in sorted(root.rglob("*")):
        if not path.is_file():
            continue
        rel_parts = path.relative_to(root).parts
        if any(part in SKIP_DIRS for part in rel_parts[:-1]):
            continue
        if path.suffix.lower() in suffixes:
            found.append(path)
    return found


def _strip_comments_for_code_scan(line: str) -> str:
    stripped = line.strip()
    if stripped.startswith("//") or stripped.startswith("/*") or stripped.startswith("*"):
        return ""
    return line


def _parse_columns_from_body(body: str) -> set[str]:
    cols: set[str] = set()
    skip_prefixes = ("PRIMARY", "FOREIGN", "UNIQUE", "CHECK", "CONSTRAINT")
    for raw_line in body.splitlines():
        line = raw_line.split("--", 1)[0].strip().rstrip(",").strip()
        if not line:
            continue
        first_tok = line.split()[0].upper()
        if first_tok in skip_prefixes:
            continue
        col = line.split()[0].strip('`"[]')
        if re.fullmatch(r"[A-Za-z_][A-Za-z0-9_]*", col):
            cols.add(col)
    return cols


def parse_schema_tables(repo_root: Path) -> tuple[dict[str, set[str]], dict[str, set[str]], list[str]]:
    migration_tables: dict[str, set[str]] = {}
    fixture_tables: dict[str, set[str]] = {}
    parsed_sources: list[str] = []

    mig_dir = repo_root / "db" / "migrations"
    for sql_file in sorted(mig_dir.glob("*.sql")) if mig_dir.exists() else []:
        txt = read_text_safe(sql_file)
        if not txt:
            continue
        parsed_sources.append(str(sql_file.relative_to(repo_root)))
        for match in CREATE_TABLE_RE.finditer(txt):
            tname = match.group(1).lower()
            cols = _parse_columns_from_body(match.group(2))
            migration_tables.setdefault(tname, set()).update(cols)

    fixture_file = repo_root / "tools" / "roundtrip-fixture.mjs"
    if fixture_file.exists():
        txt = read_text_safe(fixture_file)
        if txt:
            parsed_sources.append(str(fixture_file.relative_to(repo_root)))
            for match in CREATE_TABLE_RE.finditer(txt):
                tname = match.group(1).lower()
                cols = _parse_columns_from_body(match.group(2))
                fixture_tables.setdefault(tname, set()).update(cols)

    return migration_tables, fixture_tables, parsed_sources


def check_cross_pack_leakage(repo_root: Path) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    """Flag hardcoded pack-specific strings, DEFAULT_ZONES leaks, hardcoded UI arrays, and static packs/<id>/ imports."""
    findings: list[dict[str, Any]] = []
    src_root = repo_root / "src"
    leakage_literals = build_leakage_literals(repo_root)
    xlsx_tokens = build_xlsx_leak_tokens(repo_root)
    files = walk_files(src_root, (".ts", ".tsx", ".js", ".jsx", ".css", ".json"))
    files_scanned = 0

    for fpath in files:
        txt = read_text_safe(fpath)
        if txt is None:
            continue
        files_scanned += 1
        rel = str(fpath.relative_to(repo_root))

        for m in STATIC_PACK_IMPORT_RE.finditer(txt):
            lineno = txt.count("\n", 0, m.start()) + 1
            findings.append(
                make_finding(
                    "cross_pack_leakage",
                    "static-pack-import",
                    "error",
                    rel,
                    f"Static import from packs/<id>/ inside shared src/: {m.group(0).strip()}",
                    lineno,
                )
            )

        for lineno, line in enumerate(txt.splitlines(), start=1):
            code = _strip_comments_for_code_scan(line)
            if not code:
                continue
            for rule_name, pat in leakage_literals:
                if pat.search(code):
                    findings.append(
                        make_finding(
                            "cross_pack_leakage",
                            rule_name,
                            "error",
                            rel,
                            f"Hardcoded pack-specific token ({rule_name}) in shared src/: {code.strip()[:140]}",
                            lineno,
                        )
                    )
            if fpath.name == "xlsxWriter.ts" and "DEFAULT_ZONES" in code:
                if xlsx_tokens and any(tok in code for tok in xlsx_tokens):
                    findings.append(
                        make_finding(
                            "cross_pack_leakage",
                            "xlsx-default-zones-pack-leak",
                            "error",
                            rel,
                            f"xlsxWriter.ts DEFAULT_ZONES leaks pack zone literals into multi-pack exports: {code.strip()[:140]}",
                            lineno,
                        )
                    )
            for target_name, rule_name, pat in HARDCODED_UI_STATE_PATTERNS:
                if fpath.name == target_name and pat.search(code):
                    findings.append(
                        make_finding(
                            "cross_pack_leakage",
                            rule_name,
                            "error",
                            rel,
                            f"Hardcoded pack UI state ({pat.pattern}) in {target_name}: {code.strip()[:140]}",
                            lineno,
                        )
                    )

    status = "PASS" if not findings else "FAIL"
    return status, findings, {"files_scanned": files_scanned, "findings_count": len(findings)}


def check_schema_sql_contract(repo_root: Path) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    """Parse migrations & roundtrip fixture schema, flag mismatched or unguarded optional SQL columns."""
    findings: list[dict[str, Any]] = []
    migration_tables, fixture_tables, parsed_sources = parse_schema_tables(repo_root)

    all_tables: dict[str, set[str]] = {}
    for src_map in (migration_tables, fixture_tables):
        for tname, cols in src_map.items():
            all_tables.setdefault(tname, set()).update(cols)

    src_root = repo_root / "src"
    files = walk_files(src_root, (".ts", ".tsx", ".js", ".jsx"))
    sql_files_checked = 0

    for fpath in files:
        txt = read_text_safe(fpath)
        if txt is None:
            continue
        rel = str(fpath.relative_to(repo_root))
        if not any(kw in txt for kw in ("SELECT ", "select ", "FROM ", "shortfalls", "qty_required_raw", "qty_on_hand_raw")):
            continue
        sql_files_checked += 1

        guarded_tables = {m.group(1).lower() for m in PRAGMA_TABLE_INFO_RE.finditer(txt)}
        lines = txt.splitlines()

        for lineno, line in enumerate(lines, start=1):
            code = _strip_comments_for_code_scan(line)
            if not code:
                continue

            ctx_window = "\n".join(lines[max(0, lineno - 3) : min(len(lines), lineno + 3)])
            for tname, mismatch_map in KNOWN_SCHEMA_MISMATCHES.items():
                tcols = fixture_tables.get(tname, set()) | migration_tables.get(tname, set())
                for bad_col, good_col in mismatch_map.items():
                    if bad_col in tcols and good_col not in tcols:
                        continue
                    qualified_re = re.compile(rf"\b{re.escape(tname)}\.{re.escape(bad_col)}\b", re.IGNORECASE)
                    bare_sql_re = re.compile(
                        rf"(?:SELECT|COALESCE\(|GROUP\s+BY|ORDER\s+BY|WHERE)\s*[^;\"']*\b{re.escape(bad_col)}\b",
                        re.IGNORECASE,
                    )
                    if qualified_re.search(code):
                        findings.append(
                            make_finding(
                                "schema_sql_contract",
                                f"column-mismatch-{tname}-{bad_col}",
                                "error",
                                rel,
                                f"Invalid column reference '{tname}.{bad_col}' (canonical schema column is '{good_col}').",
                                lineno,
                            )
                        )
                    elif bare_sql_re.search(code) and re.search(rf"\bFROM\s+{re.escape(tname)}\b", ctx_window, re.IGNORECASE):
                        if tname not in guarded_tables:
                            findings.append(
                                make_finding(
                                    "schema_sql_contract",
                                    f"unguarded-mismatch-{tname}-{bad_col}",
                                    "error",
                                    rel,
                                    f"SQL query on '{tname}' references '{bad_col}' instead of canonical '{good_col}' without PRAGMA table_info({tname}) guard.",
                                    lineno,
                                )
                            )

            for opt_col in OPTIONAL_ITEM_COLUMNS:
                # Match SQL projection context: qualified i.col or bare col inside a SELECT ... FROM items block
                sql_ref = re.search(rf"\bi\.{re.escape(opt_col)}\b", code) or (
                    re.search(rf"""["'`][^"'`]*\b{re.escape(opt_col)}\b[^"'`]*["'`]""", code)
                    and re.search(r"\bFROM\s+items\b|\bSELECT\s+", ctx_window, re.IGNORECASE)
                    and not re.search(r"PRAGMA\s+table_info|\.has\(|\.includes\(", code)
                )
                if not sql_ref:
                    continue
                has_pragma = "items" in guarded_tables
                has_col_guard = bool(
                    re.search(rf"\.has\(\s*['\"]{re.escape(opt_col)}['\"]\s*\)|\.includes\(\s*['\"]{re.escape(opt_col)}['\"]\s*\)", txt)
                )
                if not (has_pragma and has_col_guard):
                    findings.append(
                        make_finding(
                            "schema_sql_contract",
                            f"unguarded-optional-col-{opt_col}",
                            "error",
                            rel,
                            f"Unconditional SQL selection of optional column '{opt_col}' without PRAGMA table_info(items) guard.",
                            lineno,
                        )
                    )

    status = "PASS" if not findings else "FAIL"
    return (
        status,
        findings,
        {
            "schema_sources_parsed": parsed_sources,
            "tables_indexed": len(all_tables),
            "sql_files_checked": sql_files_checked,
            "findings_count": len(findings),
        },
    )


def check_ui_copy_and_raw_enums(repo_root: Path) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    """Flag raw enum/SNAKE_CASE tokens, unmapped JSX expressions, 'Not set', and truncated 'settled by '."""
    findings: list[dict[str, Any]] = []
    src_root = repo_root / "src"
    files = walk_files(src_root, (".tsx", ".jsx"))
    files_scanned = 0

    for fpath in files:
        txt = read_text_safe(fpath)
        if txt is None:
            continue
        files_scanned += 1
        rel = str(fpath.relative_to(repo_root))

        for lineno, line in enumerate(txt.splitlines(), start=1):
            code = _strip_comments_for_code_scan(line)
            if not code:
                continue

            for m in UNMAPPED_JSX_EXPR_RE.finditer(code):
                findings.append(
                    make_finding(
                        "ui_copy_raw_enum",
                        "unmapped-jsx-enum-expr",
                        "error",
                        rel,
                        f"Unmapped raw enum expression rendered directly in JSX: {m.group(0)}",
                        lineno,
                    )
                )

            is_type_or_logic = bool(
                re.search(r"^\s*(?:type|interface|const\s+ALLOWED_|export\s+type|export\s+const\s+\[|if\s*\(|else\s+if\s*\()", code)
            )
            if not is_type_or_logic:
                for jsx_text in re.finditer(r">([^<>{]+)<", code):
                    segment = jsx_text.group(1)
                    for em in RAW_ENUM_RE.finditer(segment):
                        findings.append(
                            make_finding(
                                "ui_copy_raw_enum",
                                f"raw-enum-jsx-text-{em.group(1)}",
                                "error",
                                rel,
                                f"Raw enum token '{em.group(1)}' rendered directly in JSX text node.",
                                lineno,
                            )
                        )
                if "themes/" in rel:
                    for em in RAW_ENUM_RE.finditer(code):
                        tok = em.group(1)
                        if re.search(rf"""\[\s*["']{re.escape(tok)}["']\s*,\s*["'][A-Z][a-z]""", code):
                            continue
                        if re.search(rf"""===\s*["']{re.escape(tok)}["']|!==\s*["']{re.escape(tok)}["']""", code):
                            continue
                        if re.search(rf"""active\.{re.escape(tok)}\b|{re.escape(tok)}\s*:\s*true|{re.escape(tok)}\s*:\s*false""", code):
                            continue
                        if re.search(rf"""type\s+\w+\s*=|setDraft|useState|min_status:\s*|owner_role:\s*["']{re.escape(tok)}["']""", code):
                            if "owner_role:" in code and tok == "TOOL_CUST":
                                findings.append(
                                    make_finding(
                                        "ui_copy_raw_enum",
                                        f"hardcoded-enum-default-{tok}",
                                        "error",
                                        rel,
                                        f"Hardcoded raw enum role '{tok}' in UI component (use humanLabels mapping).",
                                        lineno,
                                    )
                                )
                            continue
                        findings.append(
                            make_finding(
                                "ui_copy_raw_enum",
                                f"raw-enum-ui-literal-{tok}",
                                "error",
                                rel,
                                f"Raw enum token '{tok}' found in UI component: {code.strip()[:140]}",
                                lineno,
                            )
                        )

            for rule_name, pat in PLACEHOLDER_COPY_PATTERNS:
                if pat.search(code):
                    findings.append(
                        make_finding(
                            "ui_copy_raw_enum",
                            rule_name,
                            "error",
                            rel,
                            f"Forbidden placeholder/truncated UI copy ({rule_name}): {code.strip()[:140]}",
                            lineno,
                        )
                    )

    status = "PASS" if not findings else "FAIL"
    return status, findings, {"files_scanned": files_scanned, "findings_count": len(findings)}


def check_harness_exit_integrity(repo_root: Path) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    """Flag ESLint excluding server/src/ or api/, and swallowed CB-0 exit codes in verify-dual-target.mjs."""
    findings: list[dict[str, Any]] = []
    target = repo_root / "scripts" / "verify-dual-target.mjs"
    if not target.exists():
        return "PASS", findings, {"checked_file": "scripts/verify-dual-target.mjs", "present": False}

    txt = read_text_safe(target) or ""
    lines = txt.splitlines()
    rel = "scripts/verify-dual-target.mjs"

    for lineno, line in enumerate(lines, start=1):
        if "eslint.js" in line and "lintArgs" in line:
            if "server/src" not in line or '"api"' not in line:
                findings.append(
                    make_finding(
                        "harness_exit_integrity",
                        "eslint-excludes-backend",
                        "error",
                        rel,
                        "ESLint invocation in verify-dual-target.mjs excludes server/src/ and/or api/.",
                        lineno,
                    )
                )
        if "scan_pack_constraints.py" in line:
            window = "\n".join(lines[lineno - 1 : min(len(lines), lineno + 12)])
            if re.search(r"\bcatch\s*(?:\([^)]*\))?\s*\{\s*(?://[^\n]*)?\s*\}", window):
                findings.append(
                    make_finding(
                        "harness_exit_integrity",
                        "swallowed-cb0-exit-code",
                        "error",
                        rel,
                        "verify-dual-target.mjs swallows non-zero exit code from scripts/scan_pack_constraints.py in an empty catch block.",
                        lineno,
                    )
                )

    status = "PASS" if not findings else "FAIL"
    return status, findings, {"checked_file": rel, "present": True, "findings_count": len(findings)}


def check_backend_db_security(repo_root: Path) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    """Audit api/, scripts/migrate.mjs, db/migrations/, server/src/ for zero-trust P0/P1 flaws."""
    findings: list[dict[str, Any]] = []

    # 1. api/index.ts silent /tmp FileStateStore fallback in production
    api_index = repo_root / "api" / "index.ts"
    if api_index.exists():
        txt = read_text_safe(api_index) or ""
        rel = "api/index.ts"
        for lineno, line in enumerate(txt.splitlines(), start=1):
            if "FileStateStore(" in line and "/tmp/" in line:
                ctx = "\n".join(txt.splitlines()[max(0, lineno - 4) : lineno + 1])
                if re.search(r"\belse\b", ctx) and "NODE_ENV !== \"production\"" in txt:
                    findings.append(
                        make_finding(
                            "backend_db_security",
                            "prod-tmp-filestore-fallback",
                            "error",
                            rel,
                            "api/index.ts falls back to ephemeral /tmp FileStateStore in production when DATABASE_URL is unset.",
                            lineno,
                        )
                    )

    # 2. scripts/migrate.mjs hardcoding only 001_init.sql
    migrate = repo_root / "scripts" / "migrate.mjs"
    if migrate.exists():
        txt = read_text_safe(migrate) or ""
        rel = "scripts/migrate.mjs"
        if "001_init.sql" in txt and "readdirSync" not in txt and "readdir(" not in txt:
            lineno = next((i for i, l in enumerate(txt.splitlines(), 1) if "001_init.sql" in l), 1)
            findings.append(
                make_finding(
                    "backend_db_security",
                    "migrate-hardcoded-001-only",
                    "error",
                    rel,
                    "scripts/migrate.mjs hardcodes only 001_init.sql instead of discovering and running all db/migrations/*.sql.",
                    lineno,
                )
            )

    # 3. db/migrations/003_namp_tcp.sql tautological CHECK + single-column cross-pack FKs
    mig003 = repo_root / "db" / "migrations" / "003_namp_tcp.sql"
    if mig003.exists():
        txt = read_text_safe(mig003) or ""
        rel = "db/migrations/003_namp_tcp.sql"
        for lineno, line in enumerate(txt.splitlines(), start=1):
            if re.search(r"jsonb_array_length\(\s*bunos_sernos_searched\s*\)\s*>=\s*0", line):
                findings.append(
                    make_finding(
                        "backend_db_security",
                        "tautological-mtr-check-constraint",
                        "error",
                        rel,
                        "Tautological CHECK constraint: jsonb_array_length(bunos_sernos_searched) >= 0 allows empty arrays.",
                        lineno,
                    )
                )
            if re.search(r"REFERENCES\s+(?:missing_tool_reports|tool_custody_events)\(\s*(?:mtr_id|event_id)\s*\)", line, re.IGNORECASE):
                findings.append(
                    make_finding(
                        "backend_db_security",
                        "single-column-cross-pack-fk",
                        "error",
                        rel,
                        f"Single-column FK lacks pack_id composite scope (cross-pack leak): {line.strip()[:140]}",
                        lineno,
                    )
                )

    # 4. server/src/pgStore.ts nullable OCC bypass
    pg_store = repo_root / "server" / "src" / "pgStore.ts"
    if pg_store.exists():
        txt = read_text_safe(pg_store) or ""
        rel = "server/src/pgStore.ts"
        for lineno, line in enumerate(txt.splitlines(), start=1):
            if re.search(r"\$7::text\s+IS\s+NULL\s+OR\s+base_hash\s*=\s*\$7", line, re.IGNORECASE) or re.search(
                r"\$8::bigint\s+IS\s+NULL\s+OR\s+version\s*=\s*\$8", line, re.IGNORECASE
            ):
                findings.append(
                    make_finding(
                        "backend_db_security",
                        "nullable-occ-cas-bypass",
                        "error",
                        rel,
                        f"Nullable OCC CAS bypass allows unconditional overwrite: {line.strip()[:140]}",
                        lineno,
                    )
                )

    # 5. server/src/router.ts raw err.message in 500 catch + unvalidated `as` casts on POST /api/triage
    router = repo_root / "server" / "src" / "router.ts"
    if router.exists():
        txt = read_text_safe(router) or ""
        rel = "server/src/router.ts"
        lines = txt.splitlines()
        for lineno, line in enumerate(lines, start=1):
            if re.search(r"as\s+TriageHoldRecord\[", line):
                findings.append(
                    make_finding(
                        "backend_db_security",
                        "unvalidated-triage-enum-cast",
                        "error",
                        rel,
                        f"Unvalidated TypeScript 'as' enum cast on POST /api/triage: {line.strip()[:140]}",
                        lineno,
                    )
                )
            if "sendJson(res, 500," in line:
                ctx = "\n".join(lines[max(0, lineno - 3) : lineno + 1])
                if "err.message" in ctx or "{ error: message }" in line:
                    findings.append(
                        make_finding(
                            "backend_db_security",
                            "raw-error-message-in-500",
                            "error",
                            rel,
                            "Global 500 catch block leaks raw err.message to HTTP clients.",
                            lineno,
                        )
                    )

    # 6. server/src/packRegistry.ts silent unknown pack_id fallback to DEFAULT_PACK_ID
    pack_reg = repo_root / "server" / "src" / "packRegistry.ts"
    if pack_reg.exists():
        txt = read_text_safe(pack_reg) or ""
        rel = "server/src/packRegistry.ts"
        for lineno, line in enumerate(txt.splitlines(), start=1):
            if "DEFAULT_PACK_ID" in line and "resolvePackId" in txt:
                findings.append(
                    make_finding(
                        "backend_db_security",
                        "silent-unknown-pack-fallback",
                        "error",
                        rel,
                        "packRegistry.ts silently falls back unknown pack_id values to DEFAULT_PACK_ID instead of returning 400/404.",
                        lineno,
                    )
                )

    status = "PASS" if not findings else "FAIL"
    return status, findings, {"findings_count": len(findings)}


def check_wildcard_postmessage(repo_root: Path) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    """Flag window.postMessage(..., '*') wildcard targetOrigin calls in src/."""
    findings: list[dict[str, Any]] = []
    src_root = repo_root / "src"
    files = walk_files(src_root, (".ts", ".tsx", ".js", ".jsx"))
    for fpath in files:
        txt = read_text_safe(fpath)
        if txt is None:
            continue
        rel = str(fpath.relative_to(repo_root))
        for lineno, line in enumerate(txt.splitlines(), start=1):
            code = _strip_comments_for_code_scan(line)
            if code and WILDCARD_POSTMESSAGE_RE.search(code):
                findings.append(
                    make_finding(
                        "security_postmessage",
                        "wildcard-postmessage-origin",
                        "error",
                        rel,
                        f"Wildcard targetOrigin '*' in postMessage: {code.strip()[:140]}",
                        lineno,
                    )
                )
    status = "PASS" if not findings else "FAIL"
    return status, findings, {"files_scanned": len(files), "findings_count": len(findings)}


def scan_xlsx_for_cross_pack_leaks(
    xlsx_path: Path,
    repo_root: Path | None = None,
    xlsx_tokens: tuple[str, ...] | None = None,
) -> tuple[str, list[dict[str, Any]]]:
    """Unzip an exported .xlsx workbook and assert zero pack-specific leakage tokens in XML content."""
    findings: list[dict[str, Any]] = []
    resolved_root = repo_root or _find_repo_root(Path(__file__).parent)
    tokens = xlsx_tokens if xlsx_tokens is not None else build_xlsx_leak_tokens(resolved_root)
    try:
        with zipfile.ZipFile(xlsx_path, "r") as zf:
            for member in zf.namelist():
                if not member.endswith(".xml"):
                    continue
                data = zf.read(member).decode("utf-8", errors="replace")
                for tok in tokens:
                    if tok in data:
                        findings.append(
                            make_finding(
                                "xlsx_xml_leak",
                                f"xlsx-leak-{tok}",
                                "error",
                                f"{xlsx_path.name}!{member}",
                                f"Exported .xlsx XML contains leaked pack token '{tok}'.",
                                None,
                            )
                        )
    except (OSError, zipfile.BadZipFile) as exc:
        findings.append(
            make_finding(
                "xlsx_xml_leak",
                "xlsx-corrupt-or-unreadable",
                "error",
                xlsx_path.name,
                f"Failed to unzip/inspect .xlsx archive: {exc}",
                None,
            )
        )
    return ("PASS" if not findings else "FAIL"), findings
