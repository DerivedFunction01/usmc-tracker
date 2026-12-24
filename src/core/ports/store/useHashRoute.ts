/** Reactive hash route hook compatible with file:// single-file HTML builds. */
import { useCallback, useEffect, useState } from "react";
import {
  navigateHash,
  readCurrentRoute,
  type ParsedRoute,
  type ViewKey,
} from "../../routing";

export interface HashRoutePort {
  route: ParsedRoute;
  view: ViewKey;
  param: string | null;
  navigate: (view: ViewKey, param?: string | null) => void;
}

export function useHashRoute(): HashRoutePort {
  const [route, setRoute] = useState<ParsedRoute>(() => readCurrentRoute());

  useEffect(() => {
    const onHashChange = () => setRoute(readCurrentRoute());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigate = useCallback((view: ViewKey, param?: string | null) => {
    navigateHash(view, param);
    setRoute({ view, param: param ?? null });
  }, []);

  return { route, view: route.view, param: route.param, navigate };
}
