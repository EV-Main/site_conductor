import Link from "next/link";
import type { ComponentProps } from "react";

import { cn } from "@/shared/lib/utils";

import { FOCUS_RING } from "./focus";

const TONES = {
  accent:
    "border-primary-ink text-ink group-hover/link:border-ink group-active/link:text-ink-mid",
  quiet:
    "border-border text-ink-mid group-hover/link:border-ink-soft group-hover/link:text-ink group-active/link:text-ink",
};

export type ArrowLinkProps = ComponentProps<typeof Link> & {
  /** `quiet` is the second link of a pair. */
  tone?: keyof typeof TONES;
};

/** Figma "Link v2 / Arrow": an accent-underlined link with a trailing arrow. */
export function ArrowLink({
  tone = "accent",
  className,
  children,
  ...props
}: ArrowLinkProps) {
  return (
    // The box is the 44px hit area; the underline stays close to the label.
    <Link
      {...props}
      className={cn(
        "group/link inline-flex min-h-11 w-fit items-center",
        FOCUS_RING,
        className
      )}
    >
      <span
        className={cn(
          "inline-flex items-center gap-2.5 border-b pt-1.5 pb-1.5 type-nav transition-colors",
          TONES[tone]
        )}
      >
        {children}
        <span aria-hidden data-arrow>
          →
        </span>
      </span>
    </Link>
  );
}
