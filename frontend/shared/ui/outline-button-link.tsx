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
      "h-auto min-h-11 rounded-none border-ink-soft px-5.5 py-3 text-ink shadow-none duration-200 hover:border-ink hover:bg-ink hover:text-background active:border-ink-mid active:bg-ink-mid active:text-background focus-visible:ring-2 focus-visible:ring-ring",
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
