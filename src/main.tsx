import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createAdapters, type AdapterBundle } from "./adapters/index";
import { api } from "./api";
import { UnifiedApp } from "./themes/g-c4-unified/UnifiedApp";
import tokensCss from "./themes/g-c4-unified/tokens.css";
import uiCss from "./ui/ui.css";
import uiPart2Css from "./ui/ui-part2.css";
import gc4Css from "./themes/g-c4-unified/gc4.css";

declare global {
  interface Window {
    TrackerApp?: typeof api;
    TrackerAdapters?: AdapterBundle;
  }
}

window.TrackerApp = api;
window.TrackerAdapters = createAdapters("");

function injectStyle(id: string, css: string) {
  if (document.getElementById(id)) return;
  const el = document.createElement("style");
  el.id = id;
  el.textContent = css;
  document.head.appendChild(el);
}

injectStyle("gc4-tokens-css", tokensCss);
injectStyle("gc4-ui-kit-css", uiCss);
injectStyle("gc4-ui-kit-part2-css", uiPart2Css);
injectStyle("gc4-unified-css", gc4Css);

const rootEl = document.getElementById("root") ?? document.body.appendChild(document.createElement("div"));
rootEl.id = "root";
createRoot(rootEl).render(
  <StrictMode>
    <UnifiedApp />
  </StrictMode>
);
