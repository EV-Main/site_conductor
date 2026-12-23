"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import { publicPath } from "@/shared/lib/route-path";
import { onRouteStart } from "@/shared/lib/route-start";

/** A faster page needs no sign that it is on its way. */
const SHOW_AFTER_MS = 300;

function Line({ path }: { path: string }) {
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    let timer = 0;
    const stop = onRouteStart(next => {
      window.clearTimeout(timer);
      setSlow(false);
      // A hash or a query on the same page brings no new path to end the line.
      if (publicPath(next) === path) return;
      // The timer also takes the update out of the navigation's own transition,
      // which would hold it back until the page is ready.
      timer = window.setTimeout(() => setSlow(true), SHOW_AFTER_MS);
    });
    return () => {
      window.clearTimeout(timer);
      stop();
    };
  }, [path]);
  if (!slow) return null;
  return <div aria-hidden className="route-progress" />;
}

/** The line at the top of the window while a slow page loads. */
export function RouteProgress() {
  const path = publicPath(usePathname());
  return <Line key={path} path={path} />;
}
