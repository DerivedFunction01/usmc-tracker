// The blocking gate's checks-module legs, ported gate for gate.
// Release hygiene, plan integrity, persona fields, and the UI
// typographic separator check stand here;
// the pack-name leak and autodiscovery legs stand in the packs module.
import {
  existsSync, lstatSync, readdirSync, readFileSync, statSync,
} from "node:fs";
import { extname, join } from "node:path";
import {
  BANNED_CHARS, ERO_MLSR_RE, GLYPH_HACK_PATTERNS, GPS_RE, PAR12_OBJ_RE,
  RESTRICTED_ITEM_RE, SKIP_DIRS, UI_SEPARATOR_SUFFIXES,
  countOccurrences, isCommentLine, isTestPath, makeFinding, readTarMembers,
  readTextSafe, relPosix, resolvePath, sha256Buffer, sha256File, splitLines,
  walkFiles,
} from "./blocking-gate-lib.mjs";

function loadManifest(root) {
  const manifestPath = join(root, "RELEASE-MANIFEST.json");
  if (existsSync(manifestPath)) {
    return JSON.parse(readFileSync(manifestPath, "utf8"));
  }
  return {};
}

function walkAllEntries(root) {
  const out = [];
  const visit = (dir) => {
    let entries;
    try {
      entries = readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const ent of entries) {
      // RP-269, carried into the JS form at the union: SKIP_DIRS are
      // install/generated state, never bundle content; the sweep
      // prunes them exactly as the cured Python form, so the verdict
      // is install-invariant and a symlink outside them still convicts.
      if (SKIP_DIRS.has(ent.name)) continue;
      const full = join(dir, ent.name);
      out.push(full);
      if (ent.isSymbolicLink()) continue;
      if (ent.isDirectory()) visit(full);
    }
  };
  visit(root);
  return out;
}

export function checkReleaseBundleHygiene(
  root,
  { tarballPath = null, prevTarballPath = null, readyForAuditPath = null, driveListingPath = null } = {},
) {
  const findings = [];
  const meta = {};
  const manifest = loadManifest(root);
  const version = String(manifest.version ?? "").trim();

  let symlinkCount = 0;
  if (tarballPath && existsSync(tarballPath)) {
    const tarSha = sha256File(tarballPath);
    meta.tarball_sha256 = tarSha;
    meta.tarball_bytes = statSync(tarballPath).size;
    const members = readTarMembers(tarballPath);
    for (const member of members) {
      if (member.typeflag === "1" || member.typeflag === "2") {
        symlinkCount += 1;
        findings.push(makeFinding(
          "REL-004", "ERROR",
          `Symlink/hardlink inside tarball: ${member.name} -> ${member.linkname}`,
          tarballPath.split("/").pop(),
        ));
      }
      if (PAR12_OBJ_RE.test(member.name)) {
        findings.push(makeFinding(
          "REL-005", "ERROR",
          `PAR-12 .obj asset forbidden in bundle: ${member.name}`,
          tarballPath.split("/").pop(),
        ));
      }
    }
    // Cured at the union: the Python source read base_checkpoint as a
    // mapping and raised when it stands as a string. A string names a
    // checkpoint and carries no tarball SHA, so the REL-001 comparison
    // reads a SHA only from a mapping form.
    const baseCheckpoint = manifest.base_checkpoint;
    const baseSha = (baseCheckpoint && typeof baseCheckpoint === "object" && !Array.isArray(baseCheckpoint))
      ? baseCheckpoint.tarball_sha256
      : undefined;
    if (baseSha && tarSha === baseSha) {
      findings.push(makeFinding(
        "REL-001", "ERROR",
        `DV-031 FAIL: candidate tarball SHA-256 matches base_checkpoint N-1 (${tarSha.slice(0, 16)})`,
        tarballPath.split("/").pop(),
      ));
    }
    if (prevTarballPath && existsSync(prevTarballPath)) {
      const prevSha = sha256File(prevTarballPath);
      if (tarSha === prevSha) {
        findings.push(makeFinding(
          "REL-001", "ERROR",
          `DV-031 FAIL: candidate tarball SHA-256 identical to --prev-tarball (${tarSha.slice(0, 16)})`,
          tarballPath.split("/").pop(),
        ));
      }
      const prevMembers = readTarMembers(prevTarballPath);
      const pngHashes = (list) => {
        const map = new Map();
        for (const m of list) {
          if ((m.typeflag === "0" || m.typeflag === "") && m.name.includes("evidence/loaded/") && m.name.endsWith(".png")) {
            map.set(m.name.split("/").pop(), sha256Buffer(m.data));
          }
        }
        return map;
      };
      const prevPngs = pngHashes(prevMembers);
      const curPngs = pngHashes(members);
      const samePngs = [...curPngs.keys()].filter((k) => prevPngs.get(k) === curPngs.get(k));
      meta.png_total = curPngs.size;
      meta.png_diff_count = curPngs.size - samePngs.length;
      if (samePngs.length) {
        findings.push(makeFinding(
          "REL-001", "ERROR",
          `DV-031 FAIL: ${samePngs.length} evidence/loaded PNGs byte-identical to N-1: ${samePngs.join(", ")}`,
        ));
      }
    }
  }

  for (const p of walkAllEntries(root)) {
    if (lstatSync(p).isSymbolicLink()) {
      symlinkCount += 1;
      findings.push(makeFinding("REL-004", "ERROR", `Symlink in extracted tree: ${relPosix(root, p)}`));
    }
  }
  meta.symlink_count = symlinkCount;

  if (readyForAuditPath) {
    if (!existsSync(readyForAuditPath)) {
      findings.push(makeFinding("REL-002", "ERROR", `DV-043 FAIL: READY_FOR_AUDIT.json missing at ${readyForAuditPath}`));
    } else {
      const rfa = JSON.parse(readFileSync(readyForAuditPath, "utf8"));
      const reqKeys = ["schema", "release_id", "uploaded_last_at", "tarball", "artifact_count", "screenshots_count"];
      for (const k of reqKeys) {
        if (!(k in rfa)) {
          findings.push(makeFinding("REL-002", "ERROR", `DV-043 FAIL: READY_FOR_AUDIT.json missing key '${k}'`));
        }
      }
      if (tarballPath && existsSync(tarballPath) && "tarball_sha256" in meta) {
        const tbField = rfa.tarball;
        const rfaSha = tbField && typeof tbField === "object" && !Array.isArray(tbField)
          ? tbField.sha256
          : rfa.tarball_sha256;
        if (rfaSha && rfaSha !== meta.tarball_sha256) {
          findings.push(makeFinding(
            "REL-002", "ERROR",
            `DV-043 FAIL: READY_FOR_AUDIT tarball SHA-256 mismatch (${String(rfaSha).slice(0, 12)} != ${meta.tarball_sha256.slice(0, 12)})`,
          ));
        }
      }
    }
  }

  if (driveListingPath && existsSync(driveListingPath)) {
    const dl = JSON.parse(readFileSync(driveListingPath, "utf8"));
    const files = Array.isArray(dl) ? dl : dl.files || [];
    let rfaTime = null;
    let maxOtherTime = null;
    let maxOtherName = null;
    for (const f of files) {
      const mt = String(f.mimeType ?? "");
      const title = String(f.title ?? "");
      if (mt === "application/vnd.google-apps.document") {
        findings.push(makeFinding(
          "REL-003", "ERROR",
          `Google Doc stub found where raw binary/markdown MIME required: ${title}`,
          title,
        ));
      }
      const mod = String(f.modifiedTime || f.createdTime || "");
      if (title === "READY_FOR_AUDIT.json") {
        rfaTime = mod;
      } else if (mod) {
        if (maxOtherTime === null || mod > maxOtherTime) {
          maxOtherTime = mod;
          maxOtherName = title;
        }
      }
    }
    if (rfaTime && maxOtherTime && rfaTime < maxOtherTime) {
      findings.push(makeFinding(
        "REL-002", "ERROR",
        `DV-043 FAIL: READY_FOR_AUDIT.json (${rfaTime}) uploaded before ${maxOtherName} (${maxOtherTime})`,
      ));
    }
  }

  for (const sub of ["packs", "src"]) {
    const base = join(root, sub);
    if (!existsSync(base)) continue;
    for (const p of walkFiles(base, new Set([".json", ".ts", ".tsx", ".md", ".obj"]))) {
      const rel = relPosix(root, p);
      if (PAR12_OBJ_RE.test(rel)) {
        findings.push(makeFinding("REL-005", "ERROR", `PAR-12 .obj asset forbidden: ${rel}`, rel));
      }
      if ([".json", ".md"].includes(extname(p).toLowerCase())) {
        const txt = readTextSafe(p) || "";
        const lines = splitLines(txt);
        for (let i = 0; i < lines.length; i += 1) {
          const line = lines[i];
          if (GPS_RE.test(line)) {
            findings.push(makeFinding(
              "REL-005", "ERROR",
              "Potential GPS coordinate pair detected (privacy exclusion)",
              rel, i + 1, line.trim(),
            ));
          }
          const mRes = RESTRICTED_ITEM_RE.exec(line);
          const lower = line.toLowerCase();
          if (mRes && !lower.includes("exclud") && !lower.includes("omit") && !lower.includes("restrict")) {
            findings.push(makeFinding(
              "REL-005", "WARNING",
              `Possible reference to restricted item #${mRes[1]}: verify privacy exclusion`,
              rel, i + 1, line.trim(),
            ));
          }
        }
      }
    }
  }

  for (const sub of ["src", "server/src", "api"]) {
    const base = join(root, sub);
    if (!existsSync(base)) continue;
    for (const p of walkFiles(base, new Set([".ts", ".tsx", ".js", ".jsx", ".mjs"]))) {
      if (statSync(p).size === 0) {
        findings.push(makeFinding(
          "REL-006", "ERROR",
          `DV-041 FAIL: zero-byte source file detected: ${relPosix(root, p)}`,
          relPosix(root, p),
        ));
      }
    }
  }
  const routerJs = join(root, "server", "dist", "server", "src", "router.js");
  if (!existsSync(routerJs) || statSync(routerJs).size === 0) {
    findings.push(makeFinding(
      "REL-006", "ERROR",
      "DV-041 FAIL: compiled server output server/dist/server/src/router.js missing or zero bytes",
    ));
  }

  const apiIndex = join(root, "api", "index.ts");
  if (existsSync(apiIndex) && version) {
    const headLines = splitLines(readTextSafe(apiIndex) || "").slice(0, 5);
    for (let i = 0; i < headLines.length; i += 1) {
      const vm = /G-C4\s+v(\d+\.\d+\.\d+(?:-[a-z0-9-]+)?)/.exec(headLines[i]);
      if (vm && vm[1] !== version) {
        findings.push(makeFinding(
          "REL-007", "ERROR",
          `DV-042 FAIL: api/index.ts header version v${vm[1]} does not match release version v${version}`,
          "api/index.ts", i + 1, headLines[i].trim(),
        ));
      }
    }
  }

  const discoveredPackDirs = [];
  for (const baseRel of ["packs", "dist-hosted/packs"]) {
    const baseDir = join(root, baseRel);
    if (existsSync(baseDir) && statSync(baseDir).isDirectory()) {
      const children = readdirSync(baseDir, { withFileTypes: true })
        .filter((e) => e.isDirectory())
        .map((e) => e.name)
        .sort();
      for (const name of children) discoveredPackDirs.push(join(baseDir, name));
    }
  }
  for (const pdir of discoveredPackDirs) {
    const packPrefix = relPosix(root, pdir);
    const thP = join(pdir, "triage_holds.json");
    const invP = join(pdir, "inventory_seed.json");
    const wpP = join(pdir, "work_packages.json");
    if (!(existsSync(thP) && existsSync(invP) && existsSync(wpP))) continue;
    const findIds = (p) => new Set((readTextSafe(p) || "").match(new RegExp(ERO_MLSR_RE.source, "g")) || []);
    const thIds = findIds(thP);
    const invIds = findIds(invP);
    const wpIds = findIds(wpP);
    const refIds = new Set([...invIds, ...wpIds]);
    const missingInRefs = [...thIds].filter((x) => !refIds.has(x)).sort();
    if (missingInRefs.length) {
      findings.push(makeFinding(
        "REL-008", "ERROR",
        `Cross-file ID mismatch in ${packPrefix}: ${missingInRefs.length} triage_holds ID(s) not found verbatim in inventory_seed/work_packages (e.g. ${missingInRefs.slice(0, 5).join(", ")})`,
        `${packPrefix}/triage_holds.json`,
      ));
    }
    for (const tid of [...thIds].sort()) {
      if (!tid.startsWith("SYN-") && refIds.has(`SYN-${tid}`)) {
        findings.push(makeFinding(
          "REL-008", "ERROR",
          `Prefix mismatch in ${packPrefix}: triage_holds uses '${tid}' while inventory_seed/work_packages uses 'SYN-${tid}'`,
          `${packPrefix}/triage_holds.json`,
        ));
      }
    }
    const metaKey = `rel008_${packPrefix.replace(/\//g, "_")}`;
    meta[`${metaKey}_triage_ids`] = thIds.size;
    meta[`${metaKey}_missing`] = missingInRefs.length;
  }

  const blockingCount = findings.filter((f) => f.severity === "ERROR").length;
  const status = blockingCount ? "FAIL" : "PASS";
  meta.blocking_hits = blockingCount;
  meta.warning_hits = findings.length - blockingCount;
  return [status, findings, meta];
}

// The plan leg's range check is cured at the union: the Python
// source read a per-file map that was never assigned (seen_ids for
// row_ids), so the check never completed over a non-erratum file;
// it reads rowIds below, the map this function builds.
export function checkPlanAndRegisterIntegrity(planPaths) {
  const findings = [];
  let filesChecked = 0;

  for (const p of planPaths) {
    if (!existsSync(p)) continue;
    filesChecked += 1;
    const txt = readTextSafe(p) || "";
    const lines = splitLines(txt);
    const name = p.split("/").pop();

    const rowIds = new Map();
    for (let i = 0; i < lines.length; i += 1) {
      const m = /^\|\s*`?((?:RP|DV|[A-Z]{2,4}G|MT|ZP|CB)-\d+)`?\s*\|/.exec(lines[i].trim());
      if (m) {
        if (!rowIds.has(m[1])) rowIds.set(m[1], []);
        rowIds.get(m[1]).push(i + 1);
      }
    }
    for (const [rid, lnos] of rowIds) {
      if (lnos.length > 1) {
        findings.push(makeFinding(
          "PLN-001", "ERROR",
          `Duplicate/colliding register ID '${rid}' appears on lines [${lnos.join(", ")}]`,
          name, lnos[0],
        ));
      }
    }

    const upperName = name.toUpperCase();
    const isErratum = upperName.includes("ERRATUM") || upperName.includes("CHALLENGE") || upperName.includes("DISAMBIGUATION");
    if (!isErratum) {
      const standingNums = new Set(
        [...txt.matchAll(/standing[- ]whole[^\d\n]{0,12}(\d+)/gi)].map((m) => m[1]),
      );
      for (let i = 0; i < lines.length; i += 1) {
        for (const mOpen of lines[i].matchAll(/\b(\d+)\s+open\s+rows\b/gi)) {
          const num = mOpen[1];
          if (standingNums.has(num)) {
            findings.push(makeFinding(
              "PLN-002", "ERROR",
              `Arithmetic/vocabulary mismatch: '${num} open rows' conflates standing-whole (${num}) with open count`,
              name, i + 1, lines[i].trim(),
            ));
          }
        }
      }
      for (const [seriesPrefix, minItems] of [["IP", 4], ["OH", 4]]) {
        const seriesPrices = new Map();
        const pat = seriesPrefix === "IP"
          ? /(?:^|\|)\s*`?(IP-\d{1,2})`?\b[^\n]{0,60}?\b(\d+(?:\.\d+)?)\s*(?:lane|pts|points)/gm
          : /(?:^|\|)\s*`?(OH-\d{1,2})`?\b[^\n]{0,60}?\b(\d+(?:\.\d+)?)\s*(?:lane|pts|points)/gm;
        for (const m of txt.matchAll(pat)) {
          if (!seriesPrices.has(m[1])) {
            const val = Number.parseFloat(m[2]);
            if (!Number.isNaN(val)) seriesPrices.set(m[1], val);
          }
        }
        if (seriesPrices.size >= minItems) {
          const calcSum = Math.round([...seriesPrices.values()].reduce((a, b) => a + b, 0) * 100) / 100;
          const totPat = seriesPrefix === "IP"
            ? /IP-\d{1,2}\s+(?:to|\.\.|-)\s+IP-\d{1,2}\s+(?:total|at)\s+(\d+(?:\.\d+)?)/gi
            : /OH-\d{1,2}\s+(?:to|\.\.|-)\s+OH-\d{1,2}\s+(?:total|at)\s+(\d+(?:\.\d+)?)/gi;
          for (const mTot of txt.matchAll(totPat)) {
            const stated = Number.parseFloat(mTot[1]);
            if (Math.abs(stated - calcSum) > 0.01) {
              findings.push(makeFinding(
                "PLN-002", "ERROR",
                `${seriesPrefix} series extracted sum (${calcSum}) differs from stated total (${stated})`,
                name,
              ));
              break;
            }
          }
        }
      }
    }
    if (!isErratum) {
      // Dynamic duplicate-ID range check: flag un-disambiguated range
      // references that overlap any colliding register IDs.
      const dupIds = new Set(
        [...rowIds].filter(([, lnos]) => lnos.length > 1).map(([rid]) => rid),
      );
      for (const mRng of txt.matchAll(/\b([A-Z]{2,5})-(\d{1,4})\s*(?:to|\.\.|-)\s*(?:\1-)?(\d{1,4})\b/g)) {
        const startN = Number.parseInt(mRng[2], 10);
        const endN = Number.parseInt(mRng[3], 10);
        if (endN - startN > 0 && endN - startN <= 50) {
          const colliding = [];
          for (let n = startN; n <= endN; n += 1) {
            const id = `${mRng[1]}-${n}`;
            if (dupIds.has(id)) colliding.push(id);
          }
          colliding.sort();
          if (colliding.length) {
            findings.push(makeFinding(
              "PLN-001", "ERROR",
              `Un-disambiguated range reference '${mRng[0]}' overlaps colliding ID(s): ${colliding.slice(0, 5).join(", ")}`,
              name,
            ));
          }
        }
      }
    }
  }

  const blockingCount = findings.filter((f) => f.severity === "ERROR").length;
  const status = blockingCount ? "FAIL" : "PASS";
  return [status, findings, { files_checked: filesChecked, blocking_hits: blockingCount }];
}

const PERSONA_REQUIRED_CHECKS = [
  ["PER-001", "Elapsed lead time on incumbents", /elapsed\s+lead\s+time/i],
  ["PER-002", "Build-side scroll / lead-time / wait-share", /scroll.*wait[- ]share|build[- ]side.*(scroll|lead[- ]time|wait)/i],
  ["PER-003", "Handoff C&A (coordination / approval)", /handoff\s+(?:c&a|point|and\s+approval|coordination)/i],
  ["PER-004", "Failure-mode cause", /failure[- ]mode\s+cause|cause\s+of\s+failure|fail\s+point/i],
  ["PER-005", "Per-run / cycle counts and costs", /per[- ]run|cycle\s+(?:count|cost)|clicks\s+and\s+scrolls/i],
  ["PER-006", "Waste-prompt coverage", /waste\s+prompt/i],
  ["PER-007", "Migration cost", /migration\s+cost/i],
];

export function checkPersonaDiscoveryFields(personasPath) {
  const findings = [];
  if (personasPath === null || personasPath === undefined || !existsSync(personasPath)) {
    findings.push(makeFinding("PER-000", "ERROR", `${personasPath.split("/").pop()} not found: ${personasPath}`));
    return ["FAIL", findings, { present: 0, required: PERSONA_REQUIRED_CHECKS.length }];
  }
  const name = personasPath.split("/").pop();
  const txt = readTextSafe(personasPath) || "";
  let present = 0;
  for (const [ruleId, label, pat] of PERSONA_REQUIRED_CHECKS) {
    if (pat.test(txt)) {
      present += 1;
    } else {
      findings.push(makeFinding(
        ruleId, "ERROR",
        `Missing required persona_discovery field in ${name}: ${label}`,
        name,
      ));
    }
  }
  const personaBlocks = txt.split(/^##+\s+(?=.*?\bP[123]\b)/m);
  let pChecked = 0;
  for (const blk of personaBlocks.slice(1)) {
    const blkLines = splitLines(blk);
    const hdr = blkLines.length ? blkLines[0].trim() : "unknown";
    if (/\b(P1|P2|P3)\b/.test(hdr)) {
      pChecked += 1;
      if (!/(elapsed\s+lead\s+time|minutes?|min\b|rc-0\d|unmeasured|unsupported)/i.test(blk)) {
        findings.push(makeFinding(
          "PER-001", "ERROR",
          `Persona section '${hdr.slice(0, 60)}' lacks elapsed lead time (or explicit unmeasured/RC marker)`,
          name,
        ));
      }
    }
  }
  const status = findings.length ? "FAIL" : "PASS";
  return [status, findings, {
    present,
    required: PERSONA_REQUIRED_CHECKS.length,
    persona_sections_checked: pChecked,
  }];
}

// SEP-004 source-of-record reading, in the family of the FAKE-004
// reading above and the typographic scanner's SEP-004: a banned
// separator glyph that stands as carried source text is not an
// authored separator. Coverage is mechanical and narrow, one surface
// with its form:
//   a pack's plate text layer (packs/<pack>/assets/plates/text/
//   <name>.text_layer.json, and its dist-hosted mirror): the file
//   parses as a pdf-text-layer-v1 record, and the glyph occurrence
//   stands inside the raw span of a carried page-text value on its
//   line, i.e. the value of a "full_text" or "str" entry. Those
//   values are the source page's own text as extracted from its
//   native layer or read by OCR: a printed arrow reads as an em
//   dash, a printed table rule as a pipe. A glyph anywhere else in
//   that file (any other entry's value), in a text-layer path whose
//   record declares any other schema or does not parse, or in any
//   other file still convicts, and the SEP-002 escape-detection leg
//   is never covered by the reading: an escape sequence is an
//   authored encoding, never source text.
const SEP004_TEXT_LAYER_PATH_RE = /^(?:dist-hosted\/)?packs\/[^/]+\/assets\/plates\/text\/[^/]+\.text_layer\.json$/;
const SEP004_ENTRY_RE = /"(?:full_text|str)"\s*:\s*"/g;

function sep004Active(rel, txt) {
  if (!SEP004_TEXT_LAYER_PATH_RE.test(rel)) return false;
  try {
    const rec = JSON.parse(txt);
    return rec !== null && typeof rec === "object" && rec.schema === "pdf-text-layer-v1";
  } catch {
    return false;
  }
}

// Raw [start, end) spans of the carried page-text values on one line.
function sep004CoveredSpans(line) {
  const spans = [];
  SEP004_ENTRY_RE.lastIndex = 0;
  let m;
  while ((m = SEP004_ENTRY_RE.exec(line)) !== null) {
    const start = m.index + m[0].length;
    let i = start;
    while (i < line.length) {
      if (line[i] === "\\") { i += 2; continue; }
      if (line[i] === "\"") break;
      i += 1;
    }
    spans.push([start, i]);
  }
  return spans;
}

function sep004Covered(spans, idx, len) {
  return spans.some(([a, b]) => idx >= a && idx + len <= b);
}
const UI_SEPARATOR_DIRS = [
  "src", "packs", "public", "dist-hosted", "server", "shared", "router", "ui", "components",
];

export function checkUiSeparatorsAndHacks(root) {
  const findings = [];
  const counts = new Map();
  const bump = (k, n) => counts.set(k, (counts.get(k) || 0) + n);
  const sorCounts = new Map();
  const bumpSor = (k, n) => sorCounts.set(k, (sorCounts.get(k) || 0) + n);
  const seen = new Set();
  const filesToScan = [];

  if (!existsSync(root) || !statSync(root).isDirectory()) {
    findings.push(makeFinding(
      "SEP-000", "ERROR",
      `FAIL_CLOSED: target directory does not exist: ${root}`,
    ));
    return ["FAIL", findings, { files_scanned: 0, separator_counts: {}, sor_counts: {}, total_hits: 1 }];
  }

  let foundSubdir = false;
  for (const sub of UI_SEPARATOR_DIRS) {
    const base = join(root, sub);
    if (existsSync(base) && statSync(base).isDirectory()) {
      foundSubdir = true;
      for (const p of walkFiles(base, UI_SEPARATOR_SUFFIXES)) {
        const rp = resolvePath(p);
        if (!seen.has(rp)) {
          seen.add(rp);
          filesToScan.push(p);
        }
      }
    }
  }
  const rootEntries = readdirSync(root, { withFileTypes: true })
    .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
  for (const ent of rootEntries) {
    if (!ent.isFile()) continue;
    const full = join(root, ent.name);
    const suffix = extname(ent.name).toLowerCase();
    if (!UI_SEPARATOR_SUFFIXES.has(suffix)) continue;
    const rp = resolvePath(full);
    if (!seen.has(rp)) {
      seen.add(rp);
      filesToScan.push(full);
    }
  }
  if (!foundSubdir) {
    for (const p of walkFiles(root, UI_SEPARATOR_SUFFIXES)) {
      const rp = resolvePath(p);
      if (!seen.has(rp)) {
        seen.add(rp);
        filesToScan.push(p);
      }
    }
  }

  const REACT_DOM_XML_ATTR = "\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040";
  let filesScanned = 0;
  for (const p of filesToScan) {
    const rel = relPosix(root, p);
    if (isTestPath(rel)) continue;
    const txt = readTextSafe(p);
    if (txt === null) continue;
    filesScanned += 1;
    const suffix = extname(p).toLowerCase();
    const sorActive = suffix === ".json" && sep004Active(rel, txt);
    const lines = splitLines(txt);
    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i];
      const idx = i + 1;
      if (isCommentLine(line, suffix)) continue;
      const sorSpans = sorActive ? sep004CoveredSpans(line) : null;
      for (const [ch, name] of BANNED_CHARS) {
        if (!line.includes(ch)) continue;
        let coveredCount = 0;
        let uncoveredCount = 0;
        if (sorSpans) {
          let at = line.indexOf(ch);
          while (at >= 0) {
            if (sep004Covered(sorSpans, at, ch.length)) coveredCount += 1;
            else uncoveredCount += 1;
            at = line.indexOf(ch, at + ch.length);
          }
        } else {
          uncoveredCount = countOccurrences(line, ch);
        }
        if (coveredCount > 0) bumpSor(name, coveredCount);
        if (uncoveredCount > 0) {
          bump(name, uncoveredCount);
          findings.push(makeFinding(
            "SEP-001", "ERROR",
            `Banned UI typographic separator (${name}) found`,
            rel, idx, line.trim(),
          ));
        }
      }
      if (suffix === ".json" && line.includes(" | ")) {
        let coveredCount = 0;
        let uncoveredCount = 0;
        if (sorSpans) {
          let at = line.indexOf(" | ");
          while (at >= 0) {
            if (sep004Covered(sorSpans, at, 3)) coveredCount += 1;
            else uncoveredCount += 1;
            at = line.indexOf(" | ", at + 3);
          }
        } else {
          uncoveredCount = countOccurrences(line, " | ");
        }
        if (coveredCount > 0) bumpSor("pipe", coveredCount);
        if (uncoveredCount > 0) {
          bump("pipe", uncoveredCount);
          findings.push(makeFinding(
            "SEP-001", "ERROR",
            "Banned pipe separator (' | ') found in JSON value",
            rel, idx, line.trim(),
          ));
        }
      } else if ([".svg", ".html"].includes(suffix) && (line.includes(" | ") || />\s*\|\s*</.test(line))) {
        bump("pipe", 1);
        findings.push(makeFinding(
          "SEP-001", "ERROR",
          `Banned pipe separator (' | ') found in ${suffix.toUpperCase()}`,
          rel, idx, line.trim(),
        ));
      } else if (suffix === ".css" && /content\s*:\s*['"][^'"]*\|/.test(line)) {
        bump("pipe", 1);
        findings.push(makeFinding(
          "SEP-001", "ERROR",
          "Banned pipe separator (' | ') found in CSS content string",
          rel, idx, line.trim(),
        ));
      } else if ([".tsx", ".jsx"].includes(suffix)) {
        const jsxPipe = />[^<{]*\s\|\s[^<}]*</.exec(line);
        const strPipe = /(?<![\w\s])"[^"]*\s\|\s[^"]*"|'[^']*\s\|\s[^']*'/.exec(line);
        const isTypeUnion = /^\s*(?:export\s+)?(?:type|interface)\s+/.test(line)
          || /useState<[^>]*\|[^>]*>/.test(line);
        if ((jsxPipe || strPipe) && !isTypeUnion) {
          if (jsxPipe || (strPipe && strPipe[0].includes(" | "))) {
            if (jsxPipe || !/['"]\s*\|\s*['"]/.test(strPipe[0])) {
              bump("pipe", 1);
              findings.push(makeFinding(
                "SEP-001", "ERROR",
                "Banned pipe separator (' | ') found in TSX/JSX rendered string",
                rel, idx, line.trim(),
              ));
            }
          }
        }
      }
      const scanLine = line.includes(REACT_DOM_XML_ATTR)
        ? line.split(REACT_DOM_XML_ATTR).join("REACT_DOM_XML_ATTR")
        : line;
      for (const [pat, hackName] of GLYPH_HACK_PATTERNS) {
        if (pat.test(scanLine)) {
          bump(hackName, 1);
          findings.push(makeFinding(
            "SEP-002", "ERROR",
            `Glyph substitution hack (${hackName}) violates UI-BAN-EMDASH-MIDDOT-PIPE`,
            rel, idx, line.trim(),
          ));
        }
      }
    }
  }

  if (filesScanned === 0) {
    findings.push(makeFinding(
      "SEP-000", "ERROR",
      "FAIL_CLOSED: 0 UI/source files scanned for typographic separators",
    ));
  }
  const status = findings.length ? "FAIL" : "PASS";
  return [status, findings, {
    files_scanned: filesScanned,
    separator_counts: Object.fromEntries(counts),
    sor_counts: Object.fromEntries(sorCounts),
    total_hits: findings.length,
  }];
}
