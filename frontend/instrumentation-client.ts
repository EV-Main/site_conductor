import { announceRouteStart } from "@/shared/lib/route-start";

/** Next calls it when a client navigation starts, before the page is ready. */
export function onRouterTransitionStart(url: string) {
  announceRouteStart(url);
}
