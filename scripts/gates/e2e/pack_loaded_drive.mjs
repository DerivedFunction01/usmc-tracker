/**
 * The pack-loaded hosted drive: the capture producer's second
 * drive, beside its standalone file:// drive. It serves the
 * built hosted artifact locally (the hosted serve form), performs
 * the pack import act against that serve for both pack states,
 * and reads the standing instruments over the loaded states at
 * the contract widths: the dom-extras pass and the shell family
 * readings (RP-320's population cure), the standing panels and
 * drawers opened for the text-fit population (RP-321) and the
 * credential census (RP-323), and the compact bar's content
 * reading at phone form (RP-322).
 */
import { existsSync } from "node:fs";
import { join } from "node:path";
import { startHostedServe } from "./hosted_serve.mjs";
import { compactBarMeasure, credentialMeasure, domExtrasMeasure, shellMeasure, textFitMeasure } from "./rendered_measures.mjs";

// The hosted face works at mount (its auto-mount ingest and data
// reads churn the main thread), and a locator click against a
// busy renderer waits out its whole timeout. The drive waits for
// the thread to answer two cheap evaluations promptly in a row
// before it acts, the responsiveness standing for settled.
async function waitForResponsive(page, budgetMs = 90000) {
  const start = Date.now();
  let prompt = 0;
  while (Date.now() - start < budgetMs) {
    const answered = await Promise.race([
      page.evaluate(() => 1).then(() => true).catch(() => false),
      new Promise((r) => setTimeout(() => r(false), 2500)),
    ]);
    prompt = answered ? prompt + 1 : 0;
    if (prompt >= 2) return true;
    await page.waitForTimeout(400);
  }
  return false;
}

// The Packs open is actuated in-page: against the hosted serve a
// locator click's dispatch waits out its timeout on this face
// (the renderer's input pipeline stays busy under the loaded
// state's paint mass while evaluations answer promptly), and the
// producer's own nav acts already use the in-page form. The
// import act's substance is the file input receiving the zip.
async function clickPacksOpen(page) {
  const clicked = await page.evaluate(() => {
    const b = [...document.querySelectorAll("button")].find((x) => (x.getAttribute("aria-label") || x.textContent || "").trim().startsWith("Packs"));
    if (b) { b.click(); return true; }
    return false;
  });
  if (!clicked) throw new Error("pack-loaded drive: the Packs open did not stand on the face");
}

async function stands(page, selector, timeoutMs = 6000) {
  return page.waitForFunction(
    (sel) => Boolean(document.querySelector(sel)),
    selector,
    { timeout: timeoutMs },
  ).then(() => true).catch(() => false);
}

async function importPack(page, pack) {
  const zipPath = pack.zip;
  await waitForResponsive(page);
  // The open act can land inside a re-render and be lost; the
  // drive retries the open until the drawer's file input stands.
  let opened = false;
  for (let attempt = 0; attempt < 3 && !opened; attempt++) {
    await clickPacksOpen(page);
    opened = await stands(page, 'input[type="file"]', 6000);
  }
  if (!opened) throw new Error("pack-loaded drive: the Packs drawer did not open for the import act");
  await page.locator('input[type="file"]').first().setInputFiles(zipPath);
  // The hosted face auto-mounts a pack at load, so an items count
  // on the pill proves nothing about this import: the wait is for
  // the pill to name the imported pack itself.
  const mounted = await page.waitForFunction(
    (packId) => {
      const pill = document.querySelector('[data-testid="pack-status-pill"]');
      return pill && (pill.textContent || "").toLowerCase().includes(packId);
    },
    pack.id,
    { timeout: 30000 },
  ).then(() => true).catch(() => false);
  await waitForResponsive(page);
  await page.waitForTimeout(800);
  const pill = await page.locator('[data-testid="pack-status-pill"]').innerText().catch(() => "");
  if (!mounted) throw new Error(`pack-loaded drive: the import did not mount (pill: "${pill.trim()}")`);
  return pill.trim();
}

async function measureSurface(page, surface, surfaceKind, rootSelector) {
  const fit = await page.evaluate(textFitMeasure, rootSelector);
  const cred = await page.evaluate(credentialMeasure, rootSelector);
  return { surface, surfaceKind, fit, cred };
}

export async function runPackLoadedDrive({ browser, hostedDir, packs }) {
  const { server, baseUrl } = await startHostedServe(hostedDir);
  const out = {
    mounts: [],
    domExtras: { counts: { badges_checked: 0, badge_overlaps: 0, painted_invisible: 0, targets_checked: 0, sub24: 0, sub44_touch: 0, sub44_desktop: 0 }, violations: [], warnings: [] },
    shell: { chromeReadings: [], navReadings: [], headerReadings: [] },
    textFitReadings: [],
    requiredContentReadings: [],
    credentialReadings: [],
  };
  try {
    for (const pack of packs) {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await context.newPage();
      const pageErrors = [];
      page.on("pageerror", (e) => pageErrors.push(String(e)));
      await page.goto(`${baseUrl}/`, { waitUntil: "domcontentloaded", timeout: 30000 });
      await page.waitForTimeout(1200);
      const pill = await importPack(page, pack);
      out.mounts.push({ pack: pack.id, pill });
      await page.keyboard.press("Escape");
      await page.waitForTimeout(300);

      const widths = [
        { name: "desktop_1440x900", width: 1440, height: 900, isTouch: false },
        { name: "tablet_768x1024", width: 768, height: 1024, isTouch: true },
        { name: "mobile_390x844", width: 390, height: 844, isTouch: true },
      ];
      for (const vp of widths) {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await page.waitForTimeout(400);
        // dom-extras over the loaded state (RP-320 / RP-245).
        const res = await page.evaluate(domExtrasMeasure, { isTouch: vp.isTouch });
        const tag = `[hosted:${pack.id} ${vp.name}]`;
        out.domExtras.counts.badges_checked += res.badgesChecked;
        out.domExtras.counts.badge_overlaps += res.badgeOverlaps;
        out.domExtras.counts.painted_invisible += res.paintedInvisible.length;
        out.domExtras.counts.targets_checked += res.targetsChecked;
        out.domExtras.counts.sub24 += res.sub24.length;
        for (const v of res.badgeViolations) out.domExtras.violations.push(`${tag} ${v}`);
        for (const v of res.paintedInvisible) out.domExtras.violations.push(`${tag} Painted-invisible text: ${v}`);
        for (const v of res.sub24) out.domExtras.violations.push(`${tag} Interactive target under the 24px floor: ${v}`);
        if (res.isTouch) {
          out.domExtras.counts.sub44_touch += res.sub44.length;
          for (const v of res.sub44) out.domExtras.violations.push(`${tag} Interactive target under the 44px touch floor: ${v}`);
        } else {
          out.domExtras.counts.sub44_desktop += res.sub44.length;
          for (const v of res.sub44) out.domExtras.warnings.push(`${tag} Interactive target under 44px on a non-touch viewport: ${v}`);
        }
        // Shell family readings over the loaded state.
        const m = await page.evaluate(shellMeasure);
        out.shell.navReadings.push({ width: vp.width, state: "closed", pack: pack.id, navs: m.navs });
        out.shell.headerReadings.push({ width: vp.width, pack: pack.id, headings: m.headings, buttons: m.buttons });
        if (vp.width === 1440 || vp.width === 390) {
          out.shell.chromeReadings.push({ width: vp.width, section: "home", pack: pack.id, members: m.chromeMembers });
        }
        const toggled = await page.evaluate(() => {
          const b = [...document.querySelectorAll("header button")].find((x) => (x.getAttribute("aria-label") || "").startsWith("Menu"));
          if (b) { b.click(); return true; }
          return false;
        });
        if (toggled) {
          await page.waitForTimeout(400);
          const mOpen = await page.evaluate(shellMeasure);
          out.shell.navReadings.push({ width: vp.width, state: "nav-open", pack: pack.id, navs: mOpen.navs });
          await page.keyboard.press("Escape");
          await page.waitForTimeout(200);
        }
        if (vp.width === 390) {
          const bar = await page.evaluate(compactBarMeasure);
          out.requiredContentReadings.push({ pack: pack.id, width: vp.width, form: "compact-bar", ...bar });
        }
        if (vp.width === 1440 || vp.width === 390) {
          await page.evaluate(() => { window.location.hash = "#/register"; });
          await page.waitForTimeout(700);
          const mReg = await page.evaluate(shellMeasure);
          out.shell.chromeReadings.push({ width: vp.width, section: "register", pack: pack.id, members: mReg.chromeMembers });
          await page.evaluate(() => { window.location.hash = "#/home"; });
          await page.waitForTimeout(500);
        }
      }

      // Opened surfaces at desktop and phone: the text-fit
      // population (RP-321) and the credential census (RP-323).
      for (const vp of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await page.evaluate(() => { window.location.hash = "#/home"; });
        await page.waitForTimeout(500);
        const home = await measureSurface(page, "page:home", "page", "main");
        out.textFitReadings.push({ pack: pack.id, width: vp.width, surface: home.surface, root_found: home.fit.root_found, controls: home.fit.controls });
        out.credentialReadings.push({ pack: pack.id, width: vp.width, surface: home.surface, surface_kind: home.surfaceKind, root_found: home.cred.root_found, inputs: home.cred.inputs });
        // Packs drawer (the kit Drawer form: an overlay panel
        // titled Packs).
        await clickPacksOpen(page);
        await stands(page, '.ui-overlay-panel[aria-label="Packs"]', 6000);
        await page.waitForTimeout(400);
        const drawer = await measureSurface(page, "packs-drawer", "panel", '.ui-overlay-panel[aria-label="Packs"]');
        out.textFitReadings.push({ pack: pack.id, width: vp.width, surface: drawer.surface, root_found: drawer.fit.root_found, controls: drawer.fit.controls });
        out.credentialReadings.push({ pack: pack.id, width: vp.width, surface: drawer.surface, surface_kind: drawer.surfaceKind, root_found: drawer.cred.root_found, inputs: drawer.cred.inputs });
        await page.keyboard.press("Escape");
        await page.waitForTimeout(300);
        // Nav drawer at phone form.
        if (vp.width === 390) {
          const opened = await page.evaluate(() => {
            const b = [...document.querySelectorAll("header button")].find((x) => (x.getAttribute("aria-label") || "").startsWith("Menu"));
            if (b) { b.click(); return true; }
            return false;
          });
          if (opened) {
            await page.waitForTimeout(700);
            const navDrawer = await measureSurface(page, "nav-drawer", "panel", '.ui-overlay-panel[aria-label="Destinations"]');
            out.textFitReadings.push({ pack: pack.id, width: vp.width, surface: navDrawer.surface, root_found: navDrawer.fit.root_found, controls: navDrawer.fit.controls });
            out.credentialReadings.push({ pack: pack.id, width: vp.width, surface: navDrawer.surface, surface_kind: navDrawer.surfaceKind, root_found: navDrawer.cred.root_found, inputs: navDrawer.cred.inputs });
            await page.keyboard.press("Escape");
            await page.waitForTimeout(300);
          }
        }
        // Settings surface.
        await page.evaluate(() => { window.location.hash = "#/settings"; });
        await page.waitForTimeout(600);
        const settings = await measureSurface(page, "settings", "settings", "main");
        out.textFitReadings.push({ pack: pack.id, width: vp.width, surface: settings.surface, root_found: settings.fit.root_found, controls: settings.fit.controls });
        out.credentialReadings.push({ pack: pack.id, width: vp.width, surface: settings.surface, surface_kind: "settings-surface", root_found: settings.cred.root_found, inputs: settings.cred.inputs });
        await page.evaluate(() => { window.location.hash = "#/home"; });
        await page.waitForTimeout(400);
      }
      // The MMP page at desktop: the board write-token form's
      // standing surface for the credential census.
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.evaluate(() => { window.location.hash = "#/mmp"; });
      await page.waitForTimeout(700);
      const mmp = await measureSurface(page, "page:mmp", "page", "main");
      out.textFitReadings.push({ pack: pack.id, width: 1440, surface: mmp.surface, root_found: mmp.fit.root_found, controls: mmp.fit.controls });
      out.credentialReadings.push({ pack: pack.id, width: 1440, surface: mmp.surface, surface_kind: mmp.surfaceKind, root_found: mmp.cred.root_found, inputs: mmp.cred.inputs });
      if (pageErrors.length) {
        out.mounts[out.mounts.length - 1].page_errors = pageErrors.length;
      }
      await context.close();
    }
  } finally {
    server.close();
  }
  return out;
}

export function defaultPacks(repoRoot) {
  const packs = [];
  const eafZip = join(repoRoot, "packs", "eaf", "records-pack-eaf.zip");
  const mtZip = join(repoRoot, "packs", "motor-t", "records-pack-motor-t.zip");
  if (existsSync(eafZip)) packs.push({ id: "eaf", zip: eafZip });
  if (existsSync(mtZip)) packs.push({ id: "motor-t", zip: mtZip });
  return packs;
}
