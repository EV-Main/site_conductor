"use client";

// A client leaf only for `aria-current`: a server layout cannot read the path.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { splitLocalePath } from "@evinvest/i18n";

import type { NavItem } from "@/shared/config/navigation";

const DEFAULT_LOCALE_PREFIX = "/en";

function withoutDefaultLocale(path: string): string {
  if (path === DEFAULT_LOCALE_PREFIX) return "/";
  return path.startsWith(`${DEFAULT_LOCALE_PREFIX}/`)
    ? path.slice(DEFAULT_LOCALE_PREFIX.length)
    : path;
}

export function NavLinks({
  items,
  className,
  linkClassName,
  onNavigate,
}: {
  items: NavItem[];
  className?: string;
  linkClassName: string;
  onNavigate?: () => void;
}) {
  // An unprefixed English URL is rewritten onto `/en/…`, and usePathname
  // reports the rewritten path. splitLocalePath strips only the non-default
  // locales, so the default prefix is stripped here.
  const current = withoutDefaultLocale(splitLocalePath(usePathname()).path);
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
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
