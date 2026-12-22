"use client";

// A client leaf only for `aria-current`: a server layout cannot read the path.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { splitLocalePath } from "@evinvest/i18n";

export type NavItem = { path: string; href: string; label: string };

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
  // Stripped, because a rewritten English URL reads `/en/…` on the server and
  // unprefixed in the browser.
  const current = splitLocalePath(usePathname()).path;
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
