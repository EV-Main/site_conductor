import Link from "next/link";
import type { ComponentProps } from "react";

import { cn } from "@/shared/lib/utils";

import { FOCUS_RING } from "./focus";

export type ArrowLinkProps = ComponentProps<typeof Link>;

/** Figma "Link v2 / Arrow": an accent-underlined link with a trailing arrow. */
export function ArrowLink({ className, children, ...props }: ArrowLinkProps) {
  return (
    <Link
      {...props}
      className={cn(
        "inline-flex w-fit items-center gap-2.5 border-b border-primary-ink pb-1.5 type-nav text-ink",
        FOCUS_RING,
        className
      )}
    >
      {children}
      <span aria-hidden>→</span>
    </Link>
  );
}
