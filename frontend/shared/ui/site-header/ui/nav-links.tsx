"use client";

// A client leaf only for `aria-current`: a server layout cannot read the path.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { splitLocalePath } from "@evinvest/i18n";

export type NavItem = { path: string; href: string; label: string };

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
  return (
    <ul className={className}>
      {items.map(item => (
        <li key={item.path}>
          <Link
            href={item.href}
            onClick={onNavigate}
            aria-current={
              current === item.path || current.startsWith(`${item.path}/`)
                ? "page"
                : undefined
            }
            className={linkClassName}
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
