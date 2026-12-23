import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createAdapters, type AdapterBundle } from "./adapters/index";
import { api } from "./api";
import { registerWaveABundleFactory } from "./core/ports/waveABundle";
import { UnifiedApp } from "./shell/UnifiedApp";
import tokensCss from "./shell/tokens.css";
import uiCss from "./ui/ui.css";
import gc4Css from "./shell/gc4.css";

declare global {
  interface Window {
    TrackerApp?: typeof api;
    TrackerAdapters?: AdapterBundle;
  }
}

window.TrackerApp = api;
window.TrackerAdapters = createAdapters("");
registerWaveABundleFactory((packSha256) => createAdapters(packSha256));

function injectStyle(id: string, css: string) {
  if (document.getElementById(id)) return;
  const el = document.createElement("style");
  el.id = id;
  el.textContent = css;
  document.head.appendChild(el);
}

injectStyle("gc4-tokens-css", tokensCss);
injectStyle("gc4-ui-kit-css", uiCss);
injectStyle("gc4-unified-css", gc4Css);

const rootEl = document.getElementById("root") ?? document.body.appendChild(document.createElement("div"));
rootEl.id = "root";
createRoot(rootEl).render(
  <StrictMode>
    <UnifiedApp />
  </StrictMode>
);
