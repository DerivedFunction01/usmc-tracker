// The blocking gate's checks-module legs, ported gate for gate.
// Release hygiene, plan integrity, and persona fields stand here;
// the pack-name leak and autodiscovery legs stand in the packs module.
import {
  existsSync, lstatSync, readdirSync, readFileSync, statSync,
} from "node:fs";
import { extname, join } from "node:path";
import {
  ERO_MLSR_RE, GPS_RE, PAR12_OBJ_RE, RESTRICTED_ITEM_RE, SKIP_DIRS,
  makeFinding, readTarMembers, readTextSafe, relPosix,
  sha256Buffer, sha256File, splitLines, walkFiles,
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
    findings.push(makeFinding("PER-000", "ERROR", `BOUNDED-DISCOVERY-PERSONAS.md not found: ${personasPath}`));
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
