"use client";

import { ViewTransition, type ReactNode } from "react";
import { usePathname } from "next/navigation";

import { publicPath } from "@/shared/lib/route-path";

/**
 * Cross-fades the page when the path changes; the look is in redesign.css.
 *
 * Keyed, because a layout persists between its pages and a change inside a
 * persistent boundary would also animate filters and search. `default="none"`
 * keeps those still.
 */
export function RouteTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition
      key={publicPath(usePathname())}
      enter="page-enter"
      exit="page-exit"
      default="none"
    >
      {/* One box: the boundary would animate each section of a page by itself. */}
      <div>{children}</div>
    </ViewTransition>
  );
}
