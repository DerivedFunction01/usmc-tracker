/**
 * Scanner: nav-form
 * Rule: SHELL-NAV (docs/MAKING-PLAN.md §2.4).
 * Reads the rendered navigation form from evidence/nav-form.json
 * (produced by scripts/gates/e2e/capture_rendered_evidence.mjs over the
 * built artifact at the contract widths 390, 768, 1440, in the closed
 * and nav-open states). Convicts: more than one primary navigation
 * region visible in any rendered state; a mode whose states never stand
 * a primary region; horizontal scroll in a primary nav container at a
 * contract width; and item sets that differ between the forms in use
 * (the rail form and the drawer form publish the same destination
 * model, so their counts and labels must agree). The comparisons
 * are scoped per pack state: different pack states publish
 * different served counts in the same model's rows, and pooling
 * the states would convict the model for the population's
 * identity. Fails closed if the snapshot is missing.
 */
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { formatResult, makeFinding, readJsonSafe, runScannerCli, withTempDir, writeFile } from "../../common.mjs";

export const META = { name: "nav-form", rule: "SHELL-NAV" };
const SNAPSHOT_REL = "evidence/nav-form.json";

function isPrimaryNav(nav) {
  // The primary navigation region is the shell's own destination
  // navigation (the rail and the drawer forms). A destination index
  // rendered inside a surface's <main> is content navigation, not the
  // primary region, and is excluded on that structural fact.
  if (nav.inMain) return false;
  const classes = String(nav.classes || "");
  const label = String(nav.label || "");
  return /(^|\s)ui-destnav(\s|$)/.test(classes) || label === "Destinations";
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
      detail: "Navigation form check - FAIL_CLOSED: required rendered snapshot missing; generate and attach evidence/nav-form.json",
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
      detail: parsed.error || "invalid nav-form snapshot: readings[] missing",
    }));
    return formatResult({ name: META.name, population: { snapshot: 1, mode: "snapshot" }, findings });
  }
  const readings = parsed.data.readings;
  let navs = 0;
  // The comparisons are scoped per pack state: the rail form and
  // the drawer form in use within one state publish the same
  // destination model, while different pack states publish
  // different served counts in the same model's rows. Pooling the
  // states would convict the model for the population's identity.
  const visibleByWidthPack = new Map();
  const itemSetsByPack = new Map();
  for (const reading of readings) {
    const pack = reading.pack || "standalone";
    const where = `width ${reading.width}, state ${reading.state}, pack ${pack}`;
    const list = (Array.isArray(reading.navs) ? reading.navs : []).filter(isPrimaryNav);
    navs += list.length;
    const visible = list.filter((n) => n.visible);
    if (visible.length > 1) {
      findings.push(makeFinding({
        rule: META.rule,
        path: SNAPSHOT_REL,
        severity: "error",
        category: "multiple-primary-nav-regions",
        detail: `${visible.length} primary navigation regions stand visible in one rendered state (${where})`,
      }));
    }
    if (visible.length > 0) {
      const widthKey = `${reading.width}|${pack}`;
      visibleByWidthPack.set(widthKey, (visibleByWidthPack.get(widthKey) || 0) + visible.length);
      if (!itemSetsByPack.has(pack)) itemSetsByPack.set(pack, new Map());
      const itemSets = itemSetsByPack.get(pack);
      for (const nav of visible) {
        const key = (Array.isArray(nav.itemNames) ? nav.itemNames : []).join("|");
        itemSets.set(key, (Array.isArray(nav.itemNames) ? nav.itemNames : []).length);
      }
    }
    for (const nav of list) {
      const overflow = Number(nav.scrollWidth || 0) - Number(nav.clientWidth || 0);
      if (nav.visible && overflow > 1) {
        findings.push(makeFinding({
          rule: META.rule,
          path: SNAPSHOT_REL,
          severity: "error",
          category: "nav-horizontal-scroll",
          detail: `primary nav container carries ${overflow}px of horizontal scroll (${where})`,
        }));
      }
    }
  }
  const widthPacks = [...new Set(readings.map((r) => `${r.width}|${r.pack || "standalone"}`))];
  for (const widthPack of widthPacks) {
    if (!visibleByWidthPack.get(widthPack)) {
      const [width, pack] = widthPack.split("|");
      findings.push(makeFinding({
        rule: META.rule,
        path: SNAPSHOT_REL,
        severity: "error",
        category: "no-primary-nav-region",
        detail: `no primary navigation region stands in any rendered state at width ${width} in pack state ${pack}`,
      }));
    }
  }
  const allCounts = [];
  for (const [pack, itemSets] of itemSetsByPack) {
    allCounts.push(...itemSets.values());
    if (itemSets.size > 1) {
      findings.push(makeFinding({
        rule: META.rule,
        path: SNAPSHOT_REL,
        severity: "error",
        category: "nav-item-set-mismatch",
        detail: `the navigation forms in use in pack state ${pack} publish different item sets (counts: ${[...itemSets.values()].join(", ")})`,
      }));
    }
  }
  return formatResult({
    name: META.name,
    population: { snapshot: 1, readings: readings.length, navs, item_counts: allCounts, mode: "snapshot" },
    findings,
  });
}

const nav = (items, extra = {}) => ({
  label: "Destinations",
  classes: "ui-destnav ui-destnav-list",
  inMain: false,
  visible: true,
  scrollWidth: 200,
  clientWidth: 200,
  itemNames: items,
  ...extra,
});
const ITEMS = ["Home", "Register", "Settings"];
const snapshot = (readings) => JSON.stringify({ schema: "tracker-rendered-evidence-v1", scanner: "nav-form", readings });

export function selfTest() {
  return withTempDir("gate_nav_", (dir) => {
    assert.equal(scan(dir).verdict, "FAIL");
    assert.equal(scan(dir).errors, 1);
    writeFile(dir, SNAPSHOT_REL, snapshot([
      { width: 1440, state: "closed", navs: [nav(ITEMS)] },
      { width: 390, state: "closed", navs: [nav(ITEMS, { visible: false })] },
      { width: 390, state: "nav-open", navs: [nav(ITEMS)] },
    ]));
    assert.equal(scan(dir).verdict, "PASS");
    writeFile(dir, SNAPSHOT_REL, snapshot([
      { width: 1440, state: "closed", navs: [nav(ITEMS), nav(ITEMS)] },
    ]));
    const twoRegions = scan(dir);
    assert.equal(twoRegions.verdict, "FAIL");
    assert.ok(twoRegions.findings.some((f) => f.category === "multiple-primary-nav-regions"));
    writeFile(dir, SNAPSHOT_REL, snapshot([
      { width: 1440, state: "closed", navs: [nav(ITEMS, { scrollWidth: 320 })] },
    ]));
    const scrolled = scan(dir);
    assert.equal(scrolled.verdict, "FAIL");
    assert.ok(scrolled.findings.some((f) => f.category === "nav-horizontal-scroll"));
    writeFile(dir, SNAPSHOT_REL, snapshot([
      { width: 390, state: "closed", navs: [nav(ITEMS, { visible: false })] },
      { width: 390, state: "nav-open", navs: [nav(ITEMS, { visible: false })] },
    ]));
    const unreachable = scan(dir);
    assert.equal(unreachable.verdict, "FAIL");
    assert.ok(unreachable.findings.some((f) => f.category === "no-primary-nav-region"));
    writeFile(dir, SNAPSHOT_REL, snapshot([
      { width: 1440, state: "closed", navs: [nav(ITEMS)] },
      { width: 390, state: "nav-open", navs: [nav(["Home", "Register"])] },
    ]));
    const mismatch = scan(dir);
    assert.equal(mismatch.verdict, "FAIL");
    assert.ok(mismatch.findings.some((f) => f.category === "nav-item-set-mismatch"));
    // Different pack states publish different served counts in the
    // same model's rows: not a mismatch. Two forms within one pack
    // state disagreeing is.
    writeFile(dir, SNAPSHOT_REL, snapshot([
      { width: 1440, state: "closed", pack: "eaf", navs: [nav(["Home", "Register 149", "Settings"])] },
      { width: 1440, state: "closed", pack: "motor-t", navs: [nav(["Home", "Register 612", "Settings"])] },
    ]));
    assert.equal(scan(dir).verdict, "PASS");
    writeFile(dir, SNAPSHOT_REL, snapshot([
      { width: 1440, state: "closed", pack: "eaf", navs: [nav(ITEMS)] },
      { width: 390, state: "nav-open", pack: "eaf", navs: [nav(["Home", "Register"])] },
    ]));
    const packMismatch = scan(dir);
    assert.equal(packMismatch.verdict, "FAIL");
    assert.ok(packMismatch.findings.some((f) => f.category === "nav-item-set-mismatch"));
    return true;
  });
}

if (import.meta.url === `file://${process.argv[1]}`) runScannerCli(META, scan, selfTest);
