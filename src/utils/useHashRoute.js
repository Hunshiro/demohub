import { useEffect, useState } from "react";

const DEFAULT_ROUTE = "landing";

function getRouteFromHash() {
  const hash = window.location.hash.replace("#", "");
  return hash || DEFAULT_ROUTE;
}

export function useHashRoute() {
  const [route, setRoute] = useState(getRouteFromHash);

  useEffect(() => {
    function handleHashChange() {
      setRoute(getRouteFromHash());
    }

    window.addEventListener("hashchange", handleHashChange);

    if (!window.location.hash) {
      window.location.hash = DEFAULT_ROUTE;
    }

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  return route;
}
