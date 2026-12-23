"use client";

// A client leaf only for `aria-current`: a server layout cannot read the path.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { splitLocalePath } from "@evinvest/i18n";

import type { NavItem } from "@/shared/config/navigation";
import { publicPath } from "@/shared/lib/route-path";
import { cn } from "@/shared/lib/utils";

export function NavLinks({
  items,
  className,
  linkClassName,
  sliding = false,
  onNavigate,
}: {
  items: NavItem[];
  className?: string;
  linkClassName: string;
  /** The rule under the current page slides to the next one on navigation. */
  sliding?: boolean;
  onNavigate?: () => void;
}) {
  // splitLocalePath strips only the non-default locales.
  const current = publicPath(splitLocalePath(usePathname()).path);
  // Only the closest match: "Strategy" is a page under "Publications".
  const [active] = items
    .map(item => item.path)
    .filter(path => current === path || current.startsWith(`${path}/`))
    .sort((a, b) => b.length - a.length);
  return (
    <ul className={className}>
      {items.map(item => (
        // Two entries can share a target, so the path is not a key.
        <li key={item.label}>
          <Link
            href={item.href}
            onClick={onNavigate}
            aria-current={item.path === active ? "page" : undefined}
            className={linkClassName}
          >
            <span
              className={cn(
                sliding && item.path === active
                  ? "nav-current relative pb-0.5"
                  : "link-line"
              )}
            >
              {item.label}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
