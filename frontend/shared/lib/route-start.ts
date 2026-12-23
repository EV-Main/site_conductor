// The bridge from Next's router hook, which runs outside React
// (instrumentation-client.ts), to the progress line inside it.

const ROUTE_START = "ev:route-start";

export function announceRouteStart(url: string) {
  window.dispatchEvent(new CustomEvent(ROUTE_START, { detail: url }));
}

/** Calls back with the path a navigation goes to. Returns the unsubscribe. */
export function onRouteStart(listener: (path: string) => void): () => void {
  const handle = (event: Event) => {
    if (!(event instanceof CustomEvent)) return;
    listener(new URL(String(event.detail), window.location.href).pathname);
  };
  window.addEventListener(ROUTE_START, handle);
  return () => window.removeEventListener(ROUTE_START, handle);
}
