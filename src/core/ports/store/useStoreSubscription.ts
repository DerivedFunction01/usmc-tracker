/** Shared reactive subscription hook over TrackerStore (G1). */
import { useSyncExternalStore } from "react";
import { store } from "../../instance";

export function useStoreVersion(): number {
  return useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
}

export function initStore(): void {
  void store.init();
}

export function useInitStore(): void {
  void store.init();
}
