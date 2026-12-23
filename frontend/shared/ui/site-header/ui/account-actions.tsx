import Link from "next/link";

import type { NavItem } from "@/shared/config/navigation";
import { cn } from "@/shared/lib/utils";

import { FOCUS_RING } from "../../focus";
import { OutlineButtonLink } from "../../outline-button-link";

/** The desktop bar's account links; below lg they are in the menu. */
export function AccountActions({
  login,
  openAccount,
}: {
  login?: NavItem;
  openAccount?: NavItem;
}) {
  return (
    <>
      {login ? (
        // Below xl the bar has no room for it; the footer still links it.
        <Link
          href={login.href}
          className={cn(
            "hidden py-2 type-nav whitespace-nowrap text-ink active:text-ink-mid xl:inline-block",
            FOCUS_RING
          )}
        >
          <span className="link-line">{login.label}</span>
        </Link>
      ) : null}
      {openAccount ? (
        <OutlineButtonLink
          href={openAccount.href}
          className="hidden lg:inline-flex"
        >
          {openAccount.label}
        </OutlineButtonLink>
      ) : null}
    </>
  );
}
