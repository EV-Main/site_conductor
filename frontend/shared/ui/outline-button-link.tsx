import Link from "next/link";
import type { ComponentProps } from "react";
import { buttonVariants } from "@evinvest/uikit";

export type OutlineButtonLinkProps = ComponentProps<typeof Link>;

/** The "Button v2 / Outline" look, for the link below and for real buttons. */
export const outlineButtonClass = (className?: string) =>
  buttonVariants({
    variant: "outline",
    size: "touch",
    className: [
      "h-auto min-h-11 rounded-none border-ink-soft px-5.5 py-3 text-ink shadow-none",
      className,
    ]
      .filter(Boolean)
      .join(" "),
  });

/** Figma "Button v2 / Outline" as a navigation: the uikit look on next/link. */
export function OutlineButtonLink({
  className,
  children,
  ...props
}: OutlineButtonLinkProps) {
  return (
    <Link {...props} className={outlineButtonClass(className)}>
      {/* On a child: tailwind-merge does not know `type-nav`, so on the link
          itself it would compete with the button's own `text-sm`. */}
      <span className="type-nav">{children}</span>
    </Link>
  );
}
