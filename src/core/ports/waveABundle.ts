/** Wave A adapter-bundle port: the core's only route to an AdapterBundle.
 * The composition root registers the bundle factory at startup (the app
 * entry registers createAdapters from src/adapters); core modules consume
 * bundles through this port and never import the adapter layer. Bundles
 * are memoized per pack, as the state adapter's own cache held them. */
import type { AdapterBundle } from "../domain/adapterTypes";

export type WaveABundleFactory = (packSha256: string) => AdapterBundle;

let bundleFactory: WaveABundleFactory | null = null;
const bundlesByPack = new Map<string, AdapterBundle>();

export function registerWaveABundleFactory(factory: WaveABundleFactory): void {
  bundleFactory = factory;
  bundlesByPack.clear();
}

export function getWaveABundle(packSha256: string): AdapterBundle {
  const key = packSha256 || "default";
  let bundle = bundlesByPack.get(key);
  if (!bundle) {
    if (!bundleFactory) {
      throw new Error(
        "Wave A adapter bundle factory is not registered; the composition root must register it at startup.",
      );
    }
    bundle = bundleFactory(key);
    bundlesByPack.set(key, bundle);
  }
  return bundle;
}
