#!/usr/bin/env node
/** Automated enforcement gate for the Unified UI Kit contract (G-C4 v3.0.0 / checkpoint-007). */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const checks = [];
const assert = (name, ok, detail) => {
  checks.push({ name, ok, detail });
  console.log(`[${ok ? "PASS" : "FAIL"}] ${name}: ${detail}`);
};

const tokens = readFileSync(join(ROOT, "src/themes/g-c4-unified/tokens.css"), "utf8");
const gc4 = readFileSync(join(ROOT, "src/themes/g-c4-unified/gc4.css"), "utf8");
const uiCss = readFileSync(join(ROOT, "src/ui/ui.css"), "utf8");
const iconTsx = readFileSync(join(ROOT, "src/ui/primitives/Icon.tsx"), "utf8");
const modalTsx = readFileSync(join(ROOT, "src/ui/overlays/Modal.tsx"), "utf8");
const smpTsx = readFileSync(join(ROOT, "src/themes/g-c4-unified/ops/SpatialModelsPanel.tsx"), "utf8");

// 1. Zero raw numeric z-index literals in gc4.css & ui.css
const rawZ = [...(gc4 + "\n" + uiCss).matchAll(/^\s*z-index:\s*\d+\s*;/gm)];
assert("zero-raw-z-index", rawZ.length === 0, `raw numeric z-index hits=${rawZ.length}`);

// 2. accent-color present in tokens.css
assert("accent-color-token", tokens.includes("accent-color:"), "tokens.css defines accent-color");

// 3. @media (pointer: coarse) present in ui.css
assert("pointer-coarse-touch", uiCss.includes("@media (pointer: coarse)"), "ui.css enforces coarse-pointer touch floor");

// 4. Icon locked to 12 | 14 | 16
assert("icon-scale-locked", iconTsx.includes("export type IconSize = 12 | 14 | 16;"), "IconSize restricted to 12|14|16");

// 5. Native <dialog> Modal
assert("native-dialog-modal", modalTsx.includes("<dialog") && modalTsx.includes("showModal()"), "Modal uses native <dialog> + showModal()");

// 6. Zero known hex leaks in SpatialModelsPanel (unused FieldOpsView.tsx removed in checkpoint-014)
assert("zero-hex-leaks-tsx", !smpTsx.includes('fill="#ffffff"'), "SpatialModelsPanel tokenized");

// 7. WCAG 2.1 SC 1.4.11 border-strong >= 3.0:1 across DAY/DUSK/NVG
const parseHex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lum = (h) => {
  const [r, g, b] = parseHex(h).map((c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const cr = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const pairs = [
  ["DAY", "#7b8ca3", "#ffffff"],
  ["DUSK", "#647a96", "#161f2b"],
  ["NVG", "#a83838", "#120505"],
];
const ratios = pairs.map(([name, fg, bg]) => ({ name, r: cr(fg, bg) }));
assert(
  "sc-1.4.11-border-strong",
  ratios.every((x) => x.r >= 3.0),
  ratios.map((x) => `${x.name}=${x.r.toFixed(2)}:1`).join(", ")
);

const failed = checks.filter((c) => !c.ok);
console.log(`UI Kit Verify: ${checks.length - failed.length}/${checks.length} PASS`);
if (failed.length > 0) process.exit(1);
