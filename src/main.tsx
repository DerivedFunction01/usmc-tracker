import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createAdapters, type AdapterBundle } from "./adapters/index";
import { api } from "./api";
import { registerWaveABundleFactory } from "./core/ports/waveA/waveABundle";
import { App } from "./shell/App";
import tokensCss from "./ui/tokens.css";
import primitivesCss from "./ui/primitives.css";
import layoutCss from "./ui/layout.css";
import overlaysCss from "./ui/overlays.css";
import mediaCss from "./ui/media.css";
import viewsCss from "./ui/views.css";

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

injectStyle("kit-tokens-css", tokensCss);
injectStyle("kit-primitives-css", primitivesCss);
injectStyle("kit-layout-css", layoutCss);
injectStyle("kit-overlays-css", overlaysCss);
injectStyle("kit-media-css", mediaCss);
injectStyle("views-css", viewsCss);

const rootEl = document.getElementById("root") ?? document.body.appendChild(document.createElement("div"));
rootEl.id = "root";
createRoot(rootEl).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
