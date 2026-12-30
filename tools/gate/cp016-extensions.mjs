/**
 * CP016+ scanner extensions (port of
 * scripts/gates/scanner/scanner_extensions.py, port-cp016-trio).
 * Helper module for tools/gate/scanners/cp016-gate.mjs; lives outside
 * scanners/ so the registry does not discover it as a leg.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { readZipMembers } from "./zip-members.mjs";

export const SKIP_DIRS = new Set([
  "node_modules", ".git", "__pycache__", ".pytest_cache", ".mypy_cache",
  ".ruff_cache", "dist", "dist-hosted", "evidence", "var",
]);

export function makeFinding(checkId, rule, severity, path, message, line = null) {
  return { check_id: checkId, rule, severity, path, line, message };
}

const utf8Strict = new TextDecoder("utf-8", { fatal: true });
export function readTextSafe(path) {
  try {
    return utf8Strict.decode(readFileSync(path));
  } catch {
    return null;
  }
}

export function relPosix(root, p) {
  return relative(root, p).split(sep).join("/");
}

function suffixLower(p) {
  const name = p.split(sep).pop();
  const idx = name.lastIndexOf(".");
  if (idx <= 0) return "";
  return name.slice(idx).toLowerCase();
}

// Python rglob order (globally sorted) with the parent-parts skip
// rule: a file is excluded when any directory part of its relative
// path is a skip name; directories are pruned by name equivalently.
export function walkFilesBySuffix(root, suffixes) {
  const found = [];
  if (!existsSync(root)) return found;
  const visit = (dir) => {
    let entries;
    try {
      entries = readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const ent of entries) {
      const full = join(dir, ent.name);
      if (ent.isDirectory()) {
        if (!SKIP_DIRS.has(ent.name)) visit(full);
      } else if (ent.isFile() && suffixes.includes(suffixLower(full))) {
        found.push(full);
      }
    }
  };
  visit(root);
  return found.sort();
}

export function pySplitlines(text) {
  const B = new Set(["\n", "\r", "\v", "\f", "\x1c", "\x1d", "\x1e", "\x85", "\u2028", "\u2029"]);
  const lines = [];
  let cur = "";
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (B.has(ch)) {
      if (ch === "\r" && text[i + 1] === "\n") i += 1;
      lines.push(cur);
      cur = "";
    } else cur += ch;
  }
  if (cur.length > 0) lines.push(cur);
  return lines;
}

function stripCommentsForCodeScan(line) {
  const stripped = line.trim();
  if (stripped.startsWith("//") || stripped.startsWith("/*") || stripped.startsWith("*")) return "";
  return line;
}

// ---- Pack gate rules (leakage literals / xlsx tokens) ----

export function loadPackGateRules(repoRoot) {
  const rules = [];
  const packsDir = join(repoRoot, "packs");
  if (!existsSync(packsDir)) return rules;
  for (const name of readdirSync(packsDir).sort()) {
    const d = join(packsDir, name);
    if (!statSync(d).isDirectory()) continue;
    const rp = join(d, "gate-rules.json");
    if (existsSync(rp)) {
      try {
        rules.push(JSON.parse(readFileSync(rp, "utf8")));
      } catch { /* Python skips unreadable/invalid rule files */ }
    }
  }
  return rules;
}

export function buildLeakageLiterals(repoRoot) {
  const out = [];
  for (const gr of loadPackGateRules(repoRoot)) {
    for (const pair of gr.cross_pack_leak_patterns || []) {
      if (Array.isArray(pair) && pair.length === 2) {
        out.push([String(pair[0]), new RegExp(String(pair[1]))]);
      }
    }
  }
  return out;
}

export function buildXlsxLeakTokens(repoRoot) {
  const out = [];
  const seen = new Set();
  const add = (tok) => {
    const s = String(tok).trim();
    if (s && !seen.has(s)) {
      seen.add(s);
      out.push(s);
    }
  };
  for (const gr of loadPackGateRules(repoRoot)) {
    for (const tok of gr.xlsx_leak_tokens || []) add(tok);
  }
  const packsDir = join(repoRoot, "packs");
  if (existsSync(packsDir)) {
    for (const name of readdirSync(packsDir).sort()) {
      const d = join(packsDir, name);
      if (!statSync(d).isDirectory()) continue;
      for (const mfName of ["manifest.json", "pack-manifest.json"]) {
        const mfPath = join(d, mfName);
        if (!existsSync(mfPath)) continue;
        try {
          const mf = JSON.parse(readFileSync(mfPath, "utf8"));
          if (mf && typeof mf === "object" && !Array.isArray(mf)) {
            for (const tok of mf.xlsx_leak_tokens || []) add(tok);
          }
        } catch { /* skip invalid manifests */ }
      }
    }
  }
  return out;
}

// ---- 1. Cross-pack leakage ----

const HARDCODED_UI_STATE_PATTERNS = [
  ["MroTriageCockpit.tsx", "hardcoded-initial-queue", /\bINITIAL_QUEUE\b/],
  ["WorkPackagesPanel.tsx", "hardcoded-initial-wp", /\bINITIAL_(?:WORK_PACKAGES|WP_REQUIREMENTS|WP_CATALOG)\b/],
  ["UnifiedApp.tsx", "hardcoded-initial-mmp-tasks", /\bINITIAL_MMP_TASKS\b/],
];

const STATIC_PACK_IMPORT_RE = /(?:^\s*import\b[^;]*?\bfrom\s*|require\s*\(\s*)['"][^'"]*packs\/[^/'"]+\/[^'"]*['"]/gm;

export function checkCrossPackLeakage(repoRoot) {
  const findings = [];
  const srcRoot = join(repoRoot, "src");
  const leakageLiterals = buildLeakageLiterals(repoRoot);
  const xlsxTokens = buildXlsxLeakTokens(repoRoot);
  const absFiles = walkFilesBySuffix(srcRoot, [".ts", ".tsx", ".js", ".jsx", ".css", ".json"]);
  let filesScanned = 0;

  for (const fpath of absFiles) {
    const txt = readTextSafe(fpath);
    if (txt === null) continue;
    filesScanned += 1;
    const rel = relPosix(repoRoot, fpath);
    const fname = fpath.split(sep).pop();

    STATIC_PACK_IMPORT_RE.lastIndex = 0;
    let m;
    while ((m = STATIC_PACK_IMPORT_RE.exec(txt)) !== null) {
      const lineno = txt.slice(0, m.index).split("\n").length;
      findings.push(makeFinding(
        "cross_pack_leakage", "static-pack-import", "error", rel,
        `Static import from packs/<id>/ inside shared src/: ${m[0].trim()}`, lineno
      ));
    }

    pySplitlines(txt).forEach((line, i) => {
      const lineno = i + 1;
      const code = stripCommentsForCodeScan(line);
      if (!code) return;
      for (const [ruleName, pat] of leakageLiterals) {
        if (pat.test(code)) {
          findings.push(makeFinding(
            "cross_pack_leakage", ruleName, "error", rel,
            `Hardcoded pack-specific token (${ruleName}) in shared src/: ${code.trim().slice(0, 140)}`, lineno
          ));
        }
      }
      if (fname === "xlsxWriter.ts" && code.includes("DEFAULT_ZONES")) {
        if (xlsxTokens.length > 0 && xlsxTokens.some((tok) => code.includes(tok))) {
          findings.push(makeFinding(
            "cross_pack_leakage", "xlsx-default-zones-pack-leak", "error", rel,
            `xlsxWriter.ts DEFAULT_ZONES leaks pack zone literals into multi-pack exports: ${code.trim().slice(0, 140)}`, lineno
          ));
        }
      }
      for (const [targetName, ruleName, pat] of HARDCODED_UI_STATE_PATTERNS) {
        if (fname === targetName && pat.test(code)) {
          findings.push(makeFinding(
            "cross_pack_leakage", ruleName, "error", rel,
            `Hardcoded pack UI state (${pat.source}) in ${targetName}: ${code.trim().slice(0, 140)}`, lineno
          ));
        }
      }
    });
  }

  const status = findings.length === 0 ? "PASS" : "FAIL";
  return [status, findings, { files_scanned: filesScanned, findings_count: findings.length }];
}

// ---- 2. Schema / SQL contract ----

const OPTIONAL_ITEM_COLUMNS = ["qty_required_raw", "qty_on_hand_raw", "nsn", "part_number", "system_or_kit"];
const KNOWN_SCHEMA_MISMATCHES = { shortfalls: { class: "shortfall_class" } };
const CREATE_TABLE_RE = /CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*\((.*?)\);/gis;
const PRAGMA_TABLE_INFO_RE = /PRAGMA\s+table_info\(\s*['"]?([A-Za-z_][A-Za-z0-9_]*)['"]?\s*\)/gi;
// The guarded-column form's single owner (src/core/queries/index.ts)
// reads a table's columns through tableColumns(db, "<table>"),
// whose body is the PRAGMA table_info read, and selects an
// optional column only through guardedExpr(cols, "<qualifier>",
// "<column>") or a .has("<column>") gate on that set. A file that
// guards through the owner stands on the same evidence as a file
// carrying the literal PRAGMA text, so the guard recognition
// below takes the owner's forms as well as the literal ones.
const TABLE_COLUMNS_CALL_RE = /tableColumns\(\s*db\s*,\s*['"]([A-Za-z_][A-Za-z0-9_]*)['"]\s*\)/g;
const SQL_CONTEXT_RE = /\bSELECT\s|\bFROM\s|db\.query|queryOne\s*\(/;

function parseColumnsFromBody(body) {
  const cols = new Set();
  const skipPrefixes = new Set(["PRIMARY", "FOREIGN", "UNIQUE", "CHECK", "CONSTRAINT"]);
  for (const rawLine of pySplitlines(body)) {
    const line = rawLine.split("--")[0].trim().replace(/,+$/, "").trim();
    if (!line) continue;
    const firstTok = line.split(/\s+/)[0].toUpperCase();
    if (skipPrefixes.has(firstTok)) continue;
    const col = line.split(/\s+/)[0].replace(/^[`"[]+|[`"\]]+$/g, "");
    if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(col)) cols.add(col);
  }
  return cols;
}

export function parseSchemaTables(repoRoot) {
  const migrationTables = {};
  const fixtureTables = {};
  const parsedSources = [];
  const addTables = (txt, map) => {
    CREATE_TABLE_RE.lastIndex = 0;
    let m;
    while ((m = CREATE_TABLE_RE.exec(txt)) !== null) {
      const tname = m[1].toLowerCase();
      const cols = parseColumnsFromBody(m[2]);
      if (!map[tname]) map[tname] = new Set();
      for (const c of cols) map[tname].add(c);
    }
  };

  const migDir = join(repoRoot, "db", "migrations");
  if (existsSync(migDir)) {
    for (const name of readdirSync(migDir).sort()) {
      if (!name.endsWith(".sql")) continue;
      const sqlFile = join(migDir, name);
      const txt = readTextSafe(sqlFile);
      if (!txt) continue;
      parsedSources.push(relPosix(repoRoot, sqlFile));
      addTables(txt, migrationTables);
    }
  }
  const fixtureFile = join(repoRoot, "tools", "roundtrip-fixture.mjs");
  if (existsSync(fixtureFile)) {
    const txt = readTextSafe(fixtureFile);
    if (txt) {
      parsedSources.push(relPosix(repoRoot, fixtureFile));
      addTables(txt, fixtureTables);
    }
  }
  return [migrationTables, fixtureTables, parsedSources];
}

export function checkSchemaSqlContract(repoRoot) {
  const findings = [];
  const [migrationTables, fixtureTables, parsedSources] = parseSchemaTables(repoRoot);
  const allTables = {};
  for (const srcMap of [migrationTables, fixtureTables]) {
    for (const [tname, cols] of Object.entries(srcMap)) {
      if (!allTables[tname]) allTables[tname] = new Set();
      for (const c of cols) allTables[tname].add(c);
    }
  }

  const srcRoot = join(repoRoot, "src");
  const files = walkFilesBySuffix(srcRoot, [".ts", ".tsx", ".js", ".jsx"]);
  let sqlFilesChecked = 0;

  for (const fpath of files) {
    const txt = readTextSafe(fpath);
    if (txt === null) continue;
    const rel = relPosix(repoRoot, fpath);
    if (!["SELECT ", "select ", "FROM ", "shortfalls", "qty_required_raw", "qty_on_hand_raw"].some((kw) => txt.includes(kw))) continue;
    sqlFilesChecked += 1;

    const guardedTables = new Set();
    PRAGMA_TABLE_INFO_RE.lastIndex = 0;
    let pm;
    while ((pm = PRAGMA_TABLE_INFO_RE.exec(txt)) !== null) guardedTables.add(pm[1].toLowerCase());
    TABLE_COLUMNS_CALL_RE.lastIndex = 0;
    let tm;
    while ((tm = TABLE_COLUMNS_CALL_RE.exec(txt)) !== null) guardedTables.add(tm[1].toLowerCase());
    const lines = pySplitlines(txt);

    lines.forEach((line, i) => {
      const lineno = i + 1;
      const code = stripCommentsForCodeScan(line);
      if (!code) return;
      const ctxWindow = lines.slice(Math.max(0, lineno - 3), Math.min(lines.length, lineno + 3)).join("\n");

      for (const [tname, mismatchMap] of Object.entries(KNOWN_SCHEMA_MISMATCHES)) {
        const tcols = new Set([...(fixtureTables[tname] || []), ...(migrationTables[tname] || [])]);
        for (const [badCol, goodCol] of Object.entries(mismatchMap)) {
          if (tcols.has(badCol) && !tcols.has(goodCol)) continue;
          const qualifiedRe = new RegExp(`\\b${tname}\\.${badCol}\\b`, "i");
          const bareSqlRe = new RegExp(`(?:SELECT|COALESCE\\(|GROUP\\s+BY|ORDER\\s+BY|WHERE)\\s*[^;"']*\\b${badCol}\\b`, "i");
          if (qualifiedRe.test(code)) {
            findings.push(makeFinding(
              "schema_sql_contract", `column-mismatch-${tname}-${badCol}`, "error", rel,
              `Invalid column reference '${tname}.${badCol}' (canonical schema column is '${goodCol}').`, lineno
            ));
          } else if (bareSqlRe.test(code) && new RegExp(`\\bFROM\\s+${tname}\\b`, "i").test(ctxWindow)) {
            if (!guardedTables.has(tname)) {
              findings.push(makeFinding(
                "schema_sql_contract", `unguarded-mismatch-${tname}-${badCol}`, "error", rel,
                `SQL query on '${tname}' references '${badCol}' instead of canonical '${goodCol}' without PRAGMA table_info(${tname}) guard.`, lineno
              ));
            }
          }
        }
      }

      for (const optCol of OPTIONAL_ITEM_COLUMNS) {
        const quotedRe = new RegExp(`["'\`][^"'\`]*\\b${optCol}\\b[^"'\`]*["'\`]`);
        // The i.<column> limb reads SQL alias references only:
        // without SQL evidence in the surrounding window the same
        // shape is a plain script member access on a served row,
        // which selects nothing.
        const aliasRef = new RegExp(`\\bi\\.${optCol}\\b`).test(code) && SQL_CONTEXT_RE.test(ctxWindow);
        const sqlRef = aliasRef || (
          quotedRe.test(code) &&
          /\bFROM\s+items\b|\bSELECT\s+/i.test(ctxWindow) &&
          !/PRAGMA\s+table_info|\.has\(|\.includes\(/.test(code)
        );
        if (!sqlRef) continue;
        const hasPragma = guardedTables.has("items");
        const hasColGuard = new RegExp(`\\.has\\(\\s*['"]${optCol}['"]\\s*\\)|\\.includes\\(\\s*['"]${optCol}['"]\\s*\\)|guardedExpr\\([^)]*['"]${optCol}['"]\\s*\\)`).test(txt);
        if (!(hasPragma && hasColGuard)) {
          findings.push(makeFinding(
            "schema_sql_contract", `unguarded-optional-col-${optCol}`, "error", rel,
            `Unconditional SQL selection of optional column '${optCol}' without PRAGMA table_info(items) guard.`, lineno
          ));
        }
      }
    });
  }

  const status = findings.length === 0 ? "PASS" : "FAIL";
  return [status, findings, {
    schema_sources_parsed: parsedSources,
    tables_indexed: Object.keys(allTables).length,
    sql_files_checked: sqlFilesChecked,
    findings_count: findings.length,
  }];
}

// ---- 3. UI copy and raw enums ----

const RAW_ENUM_TOKENS = [
  "MECH_LEAD", "SUPPLY_CLK", "TOOL_CUST", "PLTSGT", "TURN_IN",
  "PART_SHORT", "CAL_EXPIRED", "CAL_EXPIRING", "military_nsn_verified", "IN_STOCK",
];
const RAW_ENUM_RE = new RegExp(`\\b(${RAW_ENUM_TOKENS.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`, "g");
const UNMAPPED_JSX_EXPR_RE = /\{\s*[A-Za-z_$][\w$]*\.(?:owner_role|reason_code|shortfall_class|min_status|verification_status)\s*\}/g;
const PLACEHOLDER_COPY_PATTERNS = [
  ["placeholder-not-set", /["']Not set["']|>\s*Not set\s*</],
  ["truncated-settled-by", /["']settled by\s*["']|settled by(?:\s*[\n.,;)<]|$)/],
];

export function checkUiCopyAndRawEnums(repoRoot) {
  const findings = [];
  const srcRoot = join(repoRoot, "src");
  const files = walkFilesBySuffix(srcRoot, [".tsx", ".jsx"]);
  let filesScanned = 0;

  for (const fpath of files) {
    const txt = readTextSafe(fpath);
    if (txt === null) continue;
    filesScanned += 1;
    const rel = relPosix(repoRoot, fpath);

    pySplitlines(txt).forEach((line, i) => {
      const lineno = i + 1;
      const code = stripCommentsForCodeScan(line);
      if (!code) return;

      UNMAPPED_JSX_EXPR_RE.lastIndex = 0;
      let m;
      while ((m = UNMAPPED_JSX_EXPR_RE.exec(code)) !== null) {
        findings.push(makeFinding(
          "ui_copy_raw_enum", "unmapped-jsx-enum-expr", "error", rel,
          `Unmapped raw enum expression rendered directly in JSX: ${m[0]}`, lineno
        ));
      }

      const isTypeOrLogic = /^\s*(?:type|interface|const\s+ALLOWED_|export\s+type|export\s+const\s+\[|if\s*\(|else\s+if\s*\()/.test(code);
      if (!isTypeOrLogic) {
        for (const jsxText of code.matchAll(/>([^<>{]+)</g)) {
          const segment = jsxText[1];
          RAW_ENUM_RE.lastIndex = 0;
          let em;
          while ((em = RAW_ENUM_RE.exec(segment)) !== null) {
            findings.push(makeFinding(
              "ui_copy_raw_enum", `raw-enum-jsx-text-${em[1]}`, "error", rel,
              `Raw enum token '${em[1]}' rendered directly in JSX text node.`, lineno
            ));
          }
        }
        if (rel.includes("themes/")) {
          RAW_ENUM_RE.lastIndex = 0;
          let em;
          while ((em = RAW_ENUM_RE.exec(code)) !== null) {
            const tok = em[1];
            const esc = tok.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            if (new RegExp(`\\[\\s*["']${esc}["']\\s*,\\s*["'][A-Z][a-z]`).test(code)) continue;
            if (new RegExp(`===\\s*["']${esc}["']|!==\\s*["']${esc}["']`).test(code)) continue;
            if (new RegExp(`active\\.${esc}\\b|${esc}\\s*:\\s*true|${esc}\\s*:\\s*false`).test(code)) continue;
            if (new RegExp(`type\\s+\\w+\\s*=|setDraft|useState|min_status:\\s*|owner_role:\\s*["']${esc}["']`).test(code)) {
              if (code.includes("owner_role:") && tok === "TOOL_CUST") {
                findings.push(makeFinding(
                  "ui_copy_raw_enum", `hardcoded-enum-default-${tok}`, "error", rel,
                  `Hardcoded raw enum role '${tok}' in UI component (use humanLabels mapping).`, lineno
                ));
              }
              continue;
            }
            findings.push(makeFinding(
              "ui_copy_raw_enum", `raw-enum-ui-literal-${tok}`, "error", rel,
              `Raw enum token '${tok}' found in UI component: ${code.trim().slice(0, 140)}`, lineno
            ));
          }
        }
      }

      for (const [ruleName, pat] of PLACEHOLDER_COPY_PATTERNS) {
        if (pat.test(code)) {
          findings.push(makeFinding(
            "ui_copy_raw_enum", ruleName, "error", rel,
            `Forbidden placeholder/truncated UI copy (${ruleName}): ${code.trim().slice(0, 140)}`, lineno
          ));
        }
      }
    });
  }

  const status = findings.length === 0 ? "PASS" : "FAIL";
  return [status, findings, { files_scanned: filesScanned, findings_count: findings.length }];
}

// ---- 4. Harness exit integrity ----

export function checkHarnessExitIntegrity(repoRoot) {
  const findings = [];
  const target = join(repoRoot, "scripts", "verify-dual-target.mjs");
  const rel = "scripts/verify-dual-target.mjs";
  if (!existsSync(target)) {
    return ["PASS", findings, { checked_file: rel, present: false }];
  }
  const txt = readTextSafe(target) || "";
  const lines = pySplitlines(txt);
  lines.forEach((line, i) => {
    const lineno = i + 1;
    if (line.includes("eslint.js") && line.includes("lintArgs")) {
      if (!line.includes("server/src") || !line.includes('"api"')) {
        findings.push(makeFinding(
          "harness_exit_integrity", "eslint-excludes-backend", "error", rel,
          "ESLint invocation in verify-dual-target.mjs excludes server/src/ and/or api/.", lineno
        ));
      }
    }
    if (line.includes("scan_pack_constraints.py")) {
      const window = lines.slice(lineno - 1, Math.min(lines.length, lineno + 12)).join("\n");
      if (/\bcatch\s*(?:\([^)]*\))?\s*\{\s*(?:\/\/[^\n]*)?\s*\}/.test(window)) {
        findings.push(makeFinding(
          "harness_exit_integrity", "swallowed-cb0-exit-code", "error", rel,
          "verify-dual-target.mjs swallows non-zero exit code from scripts/scan_pack_constraints.py in an empty catch block.", lineno
        ));
      }
    }
  });
  const status = findings.length === 0 ? "PASS" : "FAIL";
  return [status, findings, { checked_file: rel, present: true, findings_count: findings.length }];
}

// ---- 5. Backend DB security ----

export function checkBackendDbSecurity(repoRoot) {
  const findings = [];

  const apiIndex = join(repoRoot, "api", "index.ts");
  if (existsSync(apiIndex)) {
    const txt = readTextSafe(apiIndex) || "";
    const rel = "api/index.ts";
    const allLines = pySplitlines(txt);
    allLines.forEach((line, i) => {
      const lineno = i + 1;
      if (line.includes("FileStateStore(") && line.includes("/" + "tmp" + "/")) {
        const ctx = allLines.slice(Math.max(0, lineno - 4), lineno + 1).join("\n");
        if (/\belse\b/.test(ctx) && txt.includes('NODE_ENV !== "production"')) {
          findings.push(makeFinding(
            "backend_db_security", "prod-tmp-filestore-fallback", "error", rel,
            "api/index.ts falls back to ephemeral /tmp FileStateStore in production when DATABASE_URL is unset.", lineno
          ));
        }
      }
    });
  }

  const migrate = join(repoRoot, "scripts", "migrate.mjs");
  if (existsSync(migrate)) {
    const txt = readTextSafe(migrate) || "";
    const rel = "scripts/migrate.mjs";
    if (txt.includes("001_init.sql") && !txt.includes("readdirSync") && !txt.includes("readdir(")) {
      const lineno = pySplitlines(txt).findIndex((l) => l.includes("001_init.sql")) + 1 || 1;
      findings.push(makeFinding(
        "backend_db_security", "migrate-hardcoded-001-only", "error", rel,
        "scripts/migrate.mjs hardcodes only 001_init.sql instead of discovering and running all db/migrations/*.sql.", lineno
      ));
    }
  }

  const mig003 = join(repoRoot, "db", "migrations", "003_namp_tcp.sql");
  if (existsSync(mig003)) {
    const txt = readTextSafe(mig003) || "";
    const rel = "db/migrations/003_namp_tcp.sql";
    pySplitlines(txt).forEach((line, i) => {
      const lineno = i + 1;
      if (/jsonb_array_length\(\s*bunos_sernos_searched\s*\)\s*>=\s*0/.test(line)) {
        findings.push(makeFinding(
          "backend_db_security", "tautological-mtr-check-constraint", "error", rel,
          "Tautological CHECK constraint: jsonb_array_length(bunos_sernos_searched) >= 0 allows empty arrays.", lineno
        ));
      }
      if (/REFERENCES\s+(?:missing_tool_reports|tool_custody_events)\(\s*(?:mtr_id|event_id)\s*\)/i.test(line)) {
        findings.push(makeFinding(
          "backend_db_security", "single-column-cross-pack-fk", "error", rel,
          `Single-column FK lacks pack_id composite scope (cross-pack leak): ${line.trim().slice(0, 140)}`, lineno
        ));
      }
    });
  }

  const pgStore = join(repoRoot, "server", "src", "pgStore.ts");
  if (existsSync(pgStore)) {
    const txt = readTextSafe(pgStore) || "";
    const rel = "server/src/pgStore.ts";
    pySplitlines(txt).forEach((line, i) => {
      const lineno = i + 1;
      if (/\$7::text\s+IS\s+NULL\s+OR\s+base_hash\s*=\s*\$7/i.test(line)
        || /\$8::bigint\s+IS\s+NULL\s+OR\s+version\s*=\s*\$8/i.test(line)) {
        findings.push(makeFinding(
          "backend_db_security", "nullable-occ-cas-bypass", "error", rel,
          `Nullable OCC CAS bypass allows unconditional overwrite: ${line.trim().slice(0, 140)}`, lineno
        ));
      }
    });
  }

  const router = join(repoRoot, "server", "src", "router.ts");
  if (existsSync(router)) {
    const txt = readTextSafe(router) || "";
    const rel = "server/src/router.ts";
    const lines = pySplitlines(txt);
    lines.forEach((line, i) => {
      const lineno = i + 1;
      if (/as\s+TriageHoldRecord\[/.test(line)) {
        findings.push(makeFinding(
          "backend_db_security", "unvalidated-triage-enum-cast", "error", rel,
          `Unvalidated TypeScript 'as' enum cast on POST /api/triage: ${line.trim().slice(0, 140)}`, lineno
        ));
      }
      if (line.includes("sendJson(res, 500,")) {
        const ctx = lines.slice(Math.max(0, lineno - 3), lineno + 1).join("\n");
        if (ctx.includes("err.message") || line.includes("{ error: message }")) {
          findings.push(makeFinding(
            "backend_db_security", "raw-error-message-in-500", "error", rel,
            "Global 500 catch block leaks raw err.message to HTTP clients.", lineno
          ));
        }
      }
    });
  }

  const packReg = join(repoRoot, "server", "src", "packRegistry.ts");
  if (existsSync(packReg)) {
    const txt = readTextSafe(packReg) || "";
    const rel = "server/src/packRegistry.ts";
    pySplitlines(txt).forEach((line, i) => {
      const lineno = i + 1;
      if (line.includes("DEFAULT_PACK_ID") && txt.includes("resolvePackId")) {
        findings.push(makeFinding(
          "backend_db_security", "silent-unknown-pack-fallback", "error", rel,
          "packRegistry.ts silently falls back unknown pack_id values to DEFAULT_PACK_ID instead of returning 400/404.", lineno
        ));
      }
    });
  }

  const status = findings.length === 0 ? "PASS" : "FAIL";
  return [status, findings, { findings_count: findings.length }];
}

// ---- 6. Wildcard postMessage ----

const WILDCARD_POSTMESSAGE_RE = /postMessage\s*\([^,]+,\s*['"]\*['"]\s*\)/;

export function checkWildcardPostmessage(repoRoot) {
  const findings = [];
  const srcRoot = join(repoRoot, "src");
  const files = walkFilesBySuffix(srcRoot, [".ts", ".tsx", ".js", ".jsx"]);
  for (const fpath of files) {
    const txt = readTextSafe(fpath);
    if (txt === null) continue;
    const rel = relPosix(repoRoot, fpath);
    pySplitlines(txt).forEach((line, i) => {
      const code = stripCommentsForCodeScan(line);
      if (code && WILDCARD_POSTMESSAGE_RE.test(code)) {
        findings.push(makeFinding(
          "security_postmessage", "wildcard-postmessage-origin", "error", rel,
          `Wildcard targetOrigin '*' in postMessage: ${code.trim().slice(0, 140)}`, i + 1
        ));
      }
    });
  }
  const status = findings.length === 0 ? "PASS" : "FAIL";
  return [status, findings, { files_scanned: files.length, findings_count: findings.length }];
}

// ---- xlsx leak scan (ZIP reading lives in tools/gate/zip-members.mjs) ----

export function scanXlsxForCrossPackLeaks(xlsxPath, repoRoot, xlsxTokens = null) {
  const findings = [];
  const tokens = xlsxTokens !== null ? xlsxTokens : buildXlsxLeakTokens(repoRoot);
  const baseName = xlsxPath.split(sep).pop();
  try {
    const members = readZipMembers(readFileSync(xlsxPath));
    for (const member of members) {
      if (!member.name.endsWith(".xml")) continue;
      const data = member.data.toString("utf8");
      for (const tok of tokens) {
        if (data.includes(tok)) {
          findings.push(makeFinding(
            "xlsx_xml_leak", `xlsx-leak-${tok}`, "error",
            `${baseName}!${member.name}`,
            `Exported .xlsx XML contains leaked pack token '${tok}'.`, null
          ));
        }
      }
    }
  } catch (exc) {
    findings.push(makeFinding(
      "xlsx_xml_leak", "xlsx-corrupt-or-unreadable", "error", baseName,
      `Failed to unzip/inspect .xlsx archive: ${exc.message}`, null
    ));
  }
  return [findings.length === 0 ? "PASS" : "FAIL", findings];
}

export { sha256File } from "../../scripts/derive-manifest-evidence.mjs";
