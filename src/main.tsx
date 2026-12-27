import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createAdapters, type AdapterBundle } from "./adapters/index";
import { api } from "./api";
import { store } from "./core/instance";
import { normalizePackKey } from "./core/packIsolation";
import { registerWaveABundleFactory } from "./core/ports/waveA/waveABundle";
import {
  AdapterMember, registerWorkingStateMembers,
} from "./core/workstate";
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
// The working-state composite's adapter member (CP-28, CP-30):
// the seam's storage member stands in the composite's selection
// path, registered here by the composition root.
registerWorkingStateMembers(() => [
  new AdapterMember(createAdapters("").storage),
]);
// A wave-a bundle's mos identity is the mounted pack's registry id when
// the requested lineage sha is the loaded records pack's own: the hosted
// server resolves registry ids, never lineage shas, and the sha itself
// rides the wave-a snapshot key (see waveAStateAdapter's partition form).
// The registry id is read from the loaded manifest itself (its
// population key, the identity the store's own mount paths key by),
// which stands atomically with the manifest; the store's active-pack
// field is assigned after the load and can still stand unset when the
// first wave-a call arrives inside the load window. Any other request
// (no pack mounted, the offline form) keeps the requested identity,
// which the offline adapter uses as a namespace only.
registerWaveABundleFactory((packSha256) => {
  const manifest = store.manifest;
  const mounted =
    manifest?.pack_id === packSha256
      ? store.activePackKey ?? normalizePackKey(manifest.population) ?? null
      : null;
  return createAdapters(mounted || packSha256);
});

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
