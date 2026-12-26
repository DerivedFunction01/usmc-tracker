/**
 * Scanner: chrome-membership
 * Rule: SHELL-CHROME (docs/MAKING-PLAN.md §2.4).
 * Reads the rendered chrome inventory from evidence/chrome-membership.json
 * (produced by scripts/gates/e2e/capture_rendered_evidence.mjs over the
 * built artifact) and classifies every persistent chrome member against
 * the fixed global set: identity, primary navigation, search, one create
 * act, the utility set. A settings control rendering in chrome before a
 * settings surface opens is an error (the settings-in-chrome bar), and
 * the chrome inventory must be identical across two sections modulo the
 * active indicator and the title. Fails closed if the snapshot is missing.
 */
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { formatResult, makeFinding, readJsonSafe, runScannerCli, withTempDir, writeFile } from "../../common.mjs";

export const META = { name: "chrome-membership", rule: "SHELL-CHROME" };
const SNAPSHOT_REL = "evidence/chrome-membership.json";
export const GLOBAL_SET = ["identity", "primary-navigation", "search", "create", "utility"];
const SETTINGS_NAME_RE = /\b(day|dusk|nvg|polarity|motion|appearance|theme|operator|settings)\b/i;

export function classifyMember(member) {
  const name = String(member.name || "").trim();
  const text = String(member.text || "").trim();
  const form = String(member.form || "");
  const classes = String(member.classes || "");
  const testid = String(member.testid || "");
  if (form === "segmented" || form === "switch" || form === "input") return "settings";
  if (SETTINGS_NAME_RE.test(name) || SETTINGS_NAME_RE.test(text) || (Array.isArray(member.options) && member.options.some((o) => SETTINGS_NAME_RE.test(String(o))))) return "settings";
  if (testid === "pack-status-pill" || /(^|\s)ui-app-pack(\s|$)/.test(classes)) return "identity";
  if (/^menu\b/i.test(name) || /(^|\s)ui-app-navtoggle(\s|$)/.test(classes)) return "primary-navigation";
  if (/\bsearch\b/i.test(name) || /\bsearch\b/i.test(text)) return "search";
  if (/^(new|create|add)\b/i.test(name)) return "create";
  if (member.control) return "utility";
  return "unclassified";
}

function normalizeName(name) {
  return String(name || "")
    .replace(/,?\s*current destination .*$/i, "")
    .replace(/\(\s*[\d,]+\s+items?\s*\)/gi, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

export function signature(members) {
  return members
    .map((m) => `${classifyMember(m)}|${String(m.form || "")}|${normalizeName(m.name)}`)
    .sort()
    .join("\n");
}

export function scan(root) {
  const sp = path.join(root, SNAPSHOT_REL);
  const findings = [];
  if (!fs.existsSync(sp)) {
    findings.push(makeFinding({
      rule: META.rule,
      path: SNAPSHOT_REL,
      severity: "error",
      category: "missing-snapshot",
      detail: "Chrome membership check - FAIL_CLOSED: required rendered snapshot missing; generate and attach evidence/chrome-membership.json",
    }));
    return formatResult({ name: META.name, population: { snapshot: 0, mode: "missing-snapshot" }, findings });
  }
  const parsed = readJsonSafe(sp);
  if (!parsed.ok || !parsed.data || !Array.isArray(parsed.data.readings)) {
    findings.push(makeFinding({
      rule: META.rule,
      path: SNAPSHOT_REL,
      severity: "error",
      category: "invalid-snapshot",
      detail: parsed.error || "invalid chrome-membership snapshot: readings[] missing",
    }));
    return formatResult({ name: META.name, population: { snapshot: 1, mode: "snapshot" }, findings });
  }
  const readings = parsed.data.readings;
  let members = 0;
  const byWidthSection = new Map();
  for (const reading of readings) {
    const where = `width ${reading.width}, section ${reading.section}`;
    const list = Array.isArray(reading.members) ? reading.members : [];
    members += list.length;
    for (const member of list) {
      const kind = classifyMember(member);
      if (kind === "settings") {
        findings.push(makeFinding({
          rule: META.rule,
          path: SNAPSHOT_REL,
          severity: "error",
          category: "settings-in-chrome",
          detail: `settings control renders in chrome before a settings surface opens (${where}): ${member.tag || "control"} "${String(member.name || "").slice(0, 60)}"`,
        }));
      } else if (!GLOBAL_SET.includes(kind)) {
        findings.push(makeFinding({
          rule: META.rule,
          path: SNAPSHOT_REL,
          severity: "error",
          category: "chrome-member-outside-set",
          detail: `chrome member classifies outside the fixed global set (${where}): ${member.tag || "element"} "${String(member.name || "").slice(0, 60)}"`,
        }));
      }
    }
    byWidthSection.set(`${reading.width}|${reading.pack || "standalone"}|${reading.section}`, signature(list));
  }
  const widthPacks = [...new Set(readings.map((r) => `${r.width}|${r.pack || "standalone"}`))];
  for (const widthPack of widthPacks) {
    const [width] = widthPack.split("|");
    const home = byWidthSection.get(`${widthPack}|home`);
    const register = byWidthSection.get(`${widthPack}|register`);
    if (home !== undefined && register !== undefined && home !== register) {
      findings.push(makeFinding({
        rule: META.rule,
        path: SNAPSHOT_REL,
        severity: "error",
        category: "chrome-differs-across-sections",
        detail: `chrome inventory at width ${width} differs between the home and register sections beyond the active indicator and the title`,
      }));
    }
  }
  return formatResult({ name: META.name, population: { snapshot: 1, readings: readings.length, members, mode: "snapshot" }, findings });
}

const CLEAN_MEMBERS = [
  { tag: "button", form: "button", control: true, classes: "ui-btn ui-btn-ghost ui-app-navtoggle", name: "Menu, current destination Home", testid: "" },
  { tag: "span", form: "static", control: false, classes: "ui-app-pack", name: "Inventory Tracker", testid: "" },
  { tag: "span", form: "static", control: false, classes: "ui-muted", name: "No pack mounted", testid: "pack-status-pill" },
  { tag: "button", form: "button", control: true, classes: "ui-toolbar-btn", name: "Open command palette", text: "Search", testid: "" },
  { tag: "button", form: "button", control: true, classes: "ui-toolbar-btn", name: "Packs Offline", text: "Packs Offline", testid: "" },
];
const snapshot = (homeMembers, registerMembers) => JSON.stringify({
  schema: "tracker-rendered-evidence-v1",
  scanner: "chrome-membership",
  readings: [
    { width: 1440, section: "home", members: homeMembers },
    { width: 1440, section: "register", members: registerMembers },
  ],
});

export function selfTest() {
  return withTempDir("gate_chrome_", (dir) => {
    assert.equal(scan(dir).verdict, "FAIL");
    assert.equal(scan(dir).errors, 1);
    writeFile(dir, SNAPSHOT_REL, snapshot(CLEAN_MEMBERS, CLEAN_MEMBERS));
    assert.equal(scan(dir).verdict, "PASS");
    const withSettings = [
      ...CLEAN_MEMBERS,
      { tag: "div", form: "segmented", control: true, classes: "ui-segmented", name: "DAY DUSK NVG", testid: "", options: ["DAY", "DUSK", "NVG"] },
    ];
    writeFile(dir, SNAPSHOT_REL, snapshot(withSettings, withSettings));
    const settingsResult = scan(dir);
    assert.equal(settingsResult.verdict, "FAIL");
    assert.ok(settingsResult.findings.some((f) => f.category === "settings-in-chrome"));
    const withOutsider = [
      ...CLEAN_MEMBERS,
      { tag: "span", form: "static", control: false, classes: "ui-mystery", name: "Mystery text", testid: "" },
    ];
    writeFile(dir, SNAPSHOT_REL, snapshot(withOutsider, withOutsider));
    const outsiderResult = scan(dir);
    assert.equal(outsiderResult.verdict, "FAIL");
    assert.ok(outsiderResult.findings.some((f) => f.category === "chrome-member-outside-set"));
    const drifted = CLEAN_MEMBERS.slice(0, 4);
    writeFile(dir, SNAPSHOT_REL, snapshot(CLEAN_MEMBERS, drifted));
    const driftResult = scan(dir);
    assert.equal(driftResult.verdict, "FAIL");
    assert.ok(driftResult.findings.some((f) => f.category === "chrome-differs-across-sections"));
    return true;
  });
}

if (import.meta.url === `file://${process.argv[1]}`) runScannerCli(META, scan, selfTest);
