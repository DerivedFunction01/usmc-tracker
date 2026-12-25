/**
 * Scanner: header-actions
 * Rule: SHELL-HEADER-ACTIONS (docs/MAKING-PLAN.md §2.4).
 * Reads rendered geometry from evidence/header-actions.json (produced by
 * scripts/gates/e2e/capture_rendered_evidence.mjs over the built
 * artifact at the contract widths 390, 768, 1440) and convicts a
 * full-size button sharing a line with a section or page header. A
 * button is full-size when its rendered height meets the kit's standing
 * full-size floor, the default row height the kit Button stands at
 * (36px, --row-h-default in src/ui/primitives.css), and it carries
 * visible text; the compact toolbar form (28px) stands below the floor.
 * Sharing a line is geometric: the button's vertical band overlaps the
 * header's band by at least half the button's height, with horizontal
 * overlap. The pattern reads the components the shell actually renders
 * (kit Button, ToolbarButton, SegmentedControl options all render as
 * button elements with measured boxes), not source tag names. Fails
 * closed if the snapshot is missing.
 */
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { formatResult, makeFinding, readJsonSafe, runScannerCli, withTempDir, writeFile } from "../../common.mjs";

export const META = { name: "header-actions", rule: "SHELL-HEADER-ACTIONS" };
const SNAPSHOT_REL = "evidence/header-actions.json";
export const FULL_SIZE_FLOOR_PX = 36;

export function isFullSize(button) {
  const height = Number(button?.rect?.height || 0);
  const text = String(button?.text || "").trim();
  return height >= FULL_SIZE_FLOOR_PX && text.length > 0;
}

export function sharesLine(button, heading) {
  const b = button.rect;
  const h = heading.rect;
  if (!b || !h) return false;
  const vertOverlap = Math.min(b.bottom, h.bottom) - Math.max(b.top, h.top);
  const horizOverlap = Math.min(b.right, h.right) - Math.max(b.left, h.left);
  return vertOverlap >= b.height / 2 && horizOverlap > 0;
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
      detail: "Header actions check - FAIL_CLOSED: required rendered snapshot missing; generate and attach evidence/header-actions.json",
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
      detail: parsed.error || "invalid header-actions snapshot: readings[] missing",
    }));
    return formatResult({ name: META.name, population: { snapshot: 1, mode: "snapshot" }, findings });
  }
  const readings = parsed.data.readings;
  let headings = 0;
  let buttons = 0;
  for (const reading of readings) {
    const hs = Array.isArray(reading.headings) ? reading.headings : [];
    const bs = Array.isArray(reading.buttons) ? reading.buttons : [];
    headings += hs.length;
    buttons += bs.length;
    for (const button of bs) {
      if (!isFullSize(button)) continue;
      for (const heading of hs) {
        if (sharesLine(button, heading)) {
          findings.push(makeFinding({
            rule: META.rule,
            path: SNAPSHOT_REL,
            severity: "error",
            category: "full-size-button-on-header-line",
            detail: `full-size button "${String(button.name || button.text || "").slice(0, 60)}" (${Math.round(button.rect.height)}px) shares a line with the header "${String(heading.text || "").slice(0, 60)}" at width ${reading.width}`,
          }));
        }
      }
    }
  }
  return formatResult({
    name: META.name,
    population: { snapshot: 1, readings: readings.length, headings, buttons, mode: "snapshot" },
    findings,
  });
}

const rect = (top, left, width, height) => ({ top, left, width, height, bottom: top + height, right: left + width });
const snapshot = (readings) => JSON.stringify({ schema: "tracker-rendered-evidence-v1", scanner: "header-actions", readings });

export function selfTest() {
  return withTempDir("gate_hdract_", (dir) => {
    assert.equal(scan(dir).verdict, "FAIL");
    assert.equal(scan(dir).errors, 1);
    writeFile(dir, SNAPSHOT_REL, snapshot([
      {
        width: 1440,
        headings: [{ text: "Register", rect: rect(80, 24, 300, 28) }],
        buttons: [
          { name: "Search", text: "Search", classes: "ui-toolbar-btn", rect: rect(84, 900, 90, 28) },
          { name: "Export", text: "Export", classes: "ui-btn", rect: rect(140, 24, 90, 36) },
        ],
      },
    ]));
    assert.equal(scan(dir).verdict, "PASS");
    writeFile(dir, SNAPSHOT_REL, snapshot([
      {
        width: 390,
        headings: [{ text: "Register", rect: rect(80, 16, 200, 28) }],
        buttons: [
          { name: "Export", text: "Export", classes: "ui-btn", rect: rect(82, 180, 90, 36) },
        ],
      },
    ]));
    const convicted = scan(dir);
    assert.equal(convicted.verdict, "FAIL");
    assert.ok(convicted.findings.some((f) => f.category === "full-size-button-on-header-line"));
    return true;
  });
}

if (import.meta.url === `file://${process.argv[1]}`) runScannerCli(META, scan, selfTest);
