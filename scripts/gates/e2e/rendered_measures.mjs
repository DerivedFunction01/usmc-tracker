/**
 * The in-page rendered measures the evidence producers run. One
 * home for every measure body, so the standalone drive and the
 * pack-loaded hosted drive read the face with the same
 * instruments: dom-extras (badge overlap, painted-invisible,
 * target floors), the shell measure (chrome, nav, headings,
 * buttons), text-fit (control label fit facts), the credential
 * census, and the compact-bar content reading.
 */

export function domExtrasMeasure(cfg) {
  const isVisible = (el) => {
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  const describe = (el) => {
    const id = el.id ? `#${el.id}` : "";
    const cls = typeof el.className === "string" && el.className ? `.${el.className.trim().split(/\s+/).slice(0, 2).join(".")}` : "";
    return `${el.tagName.toLowerCase()}${id}${cls}`;
  };
  // Badge overlap (dom_geometry_gate DOM-00x form).
  const badges = [...document.querySelectorAll(".ui-mv-region-idx, .ui-mv-badge, [data-testid^='region-badge']")]
    .filter(isVisible)
    .map((el) => ({ el, rect: el.getBoundingClientRect(), text: (el.textContent || "").trim().slice(0, 24) }));
  let badgeOverlaps = 0;
  const badgeViolations = [];
  for (let i = 0; i < badges.length; i++) {
    for (let j = i + 1; j < badges.length; j++) {
      const a = badges[i].rect;
      const b = badges[j].rect;
      const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left);
      const oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (ox > 1 && oy > 1) {
        badgeOverlaps += 1;
        badgeViolations.push(`Badge overlap between '${badges[i].text}' and '${badges[j].text}' (${Math.round(ox)}x${Math.round(oy)}px)`);
      }
    }
  }
  // Painted-invisible (appearance_probe_gate form): direct text
  // painted at a contrast ratio under 1.5 against its effective
  // background.
  const parseRGB = (s) => {
    const m = /rgba?\(([^)]+)\)/.exec(s || "");
    if (!m) return null;
    const parts = m[1].split(",").map((x) => parseFloat(x));
    return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 };
  };
  const luminance = ({ r, g, b }) => {
    const f = (c) => {
      const s = c / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const effectiveBg = (el) => {
    let cur = el;
    while (cur) {
      const bg = parseRGB(getComputedStyle(cur).backgroundColor);
      if (bg && bg.a > 0) return bg;
      cur = cur.parentElement;
    }
    return { r: 255, g: 255, b: 255, a: 1 };
  };
  const paintedInvisible = [];
  for (const el of document.body.querySelectorAll("*")) {
    if (el.namespaceURI && el.namespaceURI.includes("svg")) continue;
    const ownText = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent || "").join("").trim();
    if (!ownText) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) === 0) continue;
    const fg = parseRGB(cs.color);
    if (!fg) continue;
    const bg = effectiveBg(el);
    const l1 = luminance(fg);
    const l2 = luminance(bg);
    const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    if (ratio < 1.5) {
      paintedInvisible.push(`${describe(el)} "${ownText.slice(0, 40)}" contrast=${Math.round(ratio * 100) / 100}`);
    }
  }
  // Target-size floors (appearance_probe_gate form): the 24px
  // floor everywhere; the 44px floor on touch viewports.
  const INTERACTIVE = "a[href], button, input, select, textarea, summary, [role='button'], [role='link']";
  const targetBox = (el) => {
    const rect = el.getBoundingClientRect();
    if (el instanceof HTMLInputElement && (el.type === "checkbox" || el.type === "radio")) {
      const label = el.closest("label");
      if (label) {
        const lr = label.getBoundingClientRect();
        if (lr.width >= rect.width && lr.height >= rect.height) return lr;
      }
    }
    return rect;
  };
  const sub24 = [];
  const sub44 = [];
  let targetsChecked = 0;
  for (const el of document.querySelectorAll(INTERACTIVE)) {
    if (el.disabled || el.closest('[aria-hidden="true"]') || !isVisible(el)) continue;
    targetsChecked += 1;
    const box = targetBox(el);
    if (box.width < 23.5 || box.height < 23.5) sub24.push(`${describe(el)} ${Math.round(box.width)}x${Math.round(box.height)}px`);
    else if (box.width < 43.5 || box.height < 43.5) sub44.push(`${describe(el)} ${Math.round(box.width)}x${Math.round(box.height)}px`);
  }
  return {
    badgesChecked: badges.length,
    badgeOverlaps,
    badgeViolations,
    paintedInvisible,
    targetsChecked,
    sub24,
    sub44,
    isTouch: cfg.isTouch,
  };
}

export function shellMeasure() {
  const visible = (el) => {
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  const nameOf = (el) => (el.getAttribute("aria-label") || el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 120);
  const rectOf = (el) => {
    const r = el.getBoundingClientRect();
    const round = (n) => Math.round(n * 10) / 10;
    return { top: round(r.top), left: round(r.left), width: round(r.width), height: round(r.height), bottom: round(r.bottom), right: round(r.right) };
  };
  const topbar = document.querySelector("header.ui-app-topbar") || document.querySelector("header");
  const chromeMembers = [];
  if (topbar) {
    const segRoots = [...topbar.querySelectorAll("[role='tablist'], [role='radiogroup'], .ui-segmented")].filter(visible);
    const segInner = new Set();
    for (const root of segRoots) {
      const options = [...root.querySelectorAll("button")].filter(visible);
      options.forEach((b) => segInner.add(b));
      chromeMembers.push({
        tag: root.tagName.toLowerCase(), form: "segmented", control: true,
        classes: typeof root.className === "string" ? root.className : "",
        name: nameOf(root), options: options.map(nameOf), testid: root.getAttribute("data-testid") || "",
      });
    }
    const controls = [...topbar.querySelectorAll("button, input, select, textarea, [role='switch']")].filter(visible).filter((el) => !segInner.has(el));
    for (const el of controls) {
      const form = el.getAttribute("role") === "switch" ? "switch"
        : el.tagName === "INPUT" ? "input"
        : el.tagName === "SELECT" ? "select"
        : el.tagName === "TEXTAREA" ? "input" : "button";
      chromeMembers.push({
        tag: el.tagName.toLowerCase(), form, control: true,
        classes: typeof el.className === "string" ? el.className : "",
        name: nameOf(el), text: (el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 120),
        testid: el.getAttribute("data-testid") || "",
      });
    }
    for (const el of [...topbar.querySelectorAll(".ui-app-pack, [data-testid='pack-status-pill']")].filter(visible)) {
      chromeMembers.push({
        tag: el.tagName.toLowerCase(), form: "static", control: false,
        classes: typeof el.className === "string" ? el.className : "",
        name: nameOf(el), testid: el.getAttribute("data-testid") || "",
      });
    }
  }
  const navs = [...document.querySelectorAll("nav")].map((n) => ({
    label: n.getAttribute("aria-label") || "",
    classes: typeof n.className === "string" ? n.className : "",
    inMain: Boolean(n.closest("main")),
    visible: visible(n),
    scrollWidth: n.scrollWidth,
    clientWidth: n.clientWidth,
    itemNames: [...n.querySelectorAll("button, a")].filter(visible).map(nameOf),
  }));
  const headings = [...document.querySelectorAll("h1, h2, .ui-view-title")].filter(visible)
    .map((h) => ({ text: nameOf(h), rect: rectOf(h) }));
  const buttons = [...document.querySelectorAll("button")].filter(visible)
    .map((b) => ({ name: nameOf(b), text: (b.textContent || "").replace(/\s+/g, " ").trim(), classes: typeof b.className === "string" ? b.className : "", rect: rectOf(b) }));
  return { chromeMembers, navs, headings, buttons };
}

// Text-fit facts for every labelled control under a root: the
// label's rendered line count (Range rects over the control's own
// text), its scroll/client geometry, and its overflow form. The
// text-fit leg classifies; this measure only reads.
export function textFitMeasure(rootSelector) {
  const root = rootSelector === "body" ? document.body : document.querySelector(rootSelector);
  if (!root) return { root_found: false, controls: [] };
  const visible = (el) => {
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  const CONTROLS = "button, a[href], select, summary, [role='button'], [role='tab'], [role='switch'], [role='menuitem']";
  const controls = [];
  for (const el of root.querySelectorAll(CONTROLS)) {
    if (el.disabled || !visible(el)) continue;
    const label = (el.getAttribute("aria-label") || el.textContent || el.value || "").replace(/\s+/g, " ").trim();
    if (!label) continue;
    let lines = null;
    const range = document.createRange();
    let hasText = false;
    for (const node of el.childNodes) {
      if (node.nodeType === 3 && node.textContent.trim()) { hasText = true; break; }
    }
    if (hasText) {
      range.selectNodeContents(el);
      const tops = new Set();
      for (const rect of range.getClientRects()) {
        if (rect.width > 0 && rect.height > 0) tops.add(Math.round(rect.top));
      }
      lines = tops.size;
    }
    const cs = getComputedStyle(el);
    controls.push({
      tag: el.tagName.toLowerCase(),
      role: el.getAttribute("role") || "",
      label: label.slice(0, 80),
      lines,
      scrollWidth: el.scrollWidth,
      clientWidth: el.clientWidth,
      scrollHeight: el.scrollHeight,
      clientHeight: el.clientHeight,
      overflowX: cs.overflowX,
      whiteSpace: cs.whiteSpace,
    });
  }
  return { root_found: true, controls };
}

// The credential census over a root: every password input and
// every input whose name, label, or placeholder names a token,
// password, credential, or secret, with its placement facts.
export function credentialMeasure(rootSelector) {
  const root = rootSelector === "body" ? document.body : document.querySelector(rootSelector);
  if (!root) return { root_found: false, inputs: [] };
  const visible = (el) => {
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  const CRED_RE = /token|password|credential|secret|api[- ]?key/i;
  const inputs = [];
  for (const el of root.querySelectorAll("input")) {
    if (!visible(el)) continue;
    const labelText = el.id ? (document.querySelector(`label[for="${el.id}"]`)?.textContent || "") : "";
    const named = [el.getAttribute("aria-label") || "", el.getAttribute("placeholder") || "", el.name || "", el.id || "", labelText].join(" ");
    const kind = el.type === "password" ? "password" : (CRED_RE.test(named) ? "credential-named" : null);
    if (!kind) continue;
    const form = el.closest("form");
    let formHasSubmit = false;
    let formTestid = "";
    if (form) {
      formTestid = form.getAttribute("data-testid") || form.id || "";
      formHasSubmit = Boolean(form.querySelector("button[type='submit'], input[type='submit'], button:not([type])"));
    }
    inputs.push({
      kind,
      label: (el.getAttribute("aria-label") || labelText || el.getAttribute("placeholder") || "").replace(/\s+/g, " ").trim().slice(0, 80),
      in_form: Boolean(form),
      form_testid: formTestid,
      form_has_submit: formHasSubmit,
    });
  }
  return { root_found: true, inputs };
}

// The compact bar's content reading at phone form: the bar's own
// visible texts, and the current destination's name as the shell
// itself states it (the nav toggle's aria-label form, else the
// active nav item, else the view title).
export function compactBarMeasure() {
  const visible = (el) => {
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  const topbar = document.querySelector("header.ui-app-topbar") || document.querySelector("header");
  const barTexts = [];
  if (topbar) {
    for (const el of topbar.querySelectorAll("*")) {
      if (!visible(el)) continue;
      const own = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent || "").join("").replace(/\s+/g, " ").trim();
      if (own) barTexts.push(own.slice(0, 80));
      const aria = (el.getAttribute("aria-label") || "").trim();
      if (aria && el.children.length === 0) barTexts.push(aria.slice(0, 80));
    }
  }
  let destinationName = "";
  let destinationSource = "";
  const toggle = [...document.querySelectorAll("header button")].find((b) => /current destination/i.test(b.getAttribute("aria-label") || ""));
  if (toggle) {
    const m = /current destination\s+(.+)$/i.exec(toggle.getAttribute("aria-label") || "");
    if (m) { destinationName = m[1].trim(); destinationSource = "nav-toggle-label"; }
  }
  if (!destinationName) {
    const active = document.querySelector("nav [aria-current='page'], nav [aria-current='true'], nav .is-active, nav [data-active='true']");
    if (active) { destinationName = (active.textContent || "").replace(/\s+/g, " ").trim(); destinationSource = "nav-active-item"; }
  }
  if (!destinationName) {
    const title = document.querySelector(".ui-view-title, h1");
    if (title) { destinationName = (title.textContent || "").replace(/\s+/g, " ").trim(); destinationSource = "view-title"; }
  }
  return { bar_texts: [...new Set(barTexts)], destination_name: destinationName, destination_source: destinationSource };
}
