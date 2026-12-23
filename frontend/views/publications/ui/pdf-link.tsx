import type { ReactNode } from "react";
import { FileDown } from "lucide-react";

import { cn } from "@/shared/lib/utils";
import { FOCUS_RING } from "@/shared/ui/focus";

export function PdfLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      download
      className={cn(
        "inline-flex min-h-11 items-center gap-2.5 type-nav text-ink-mid hover:text-ink active:text-ink-soft",
        FOCUS_RING
      )}
    >
      <FileDown aria-hidden strokeWidth={1.5} className="size-4" />
      <span className="link-line">{children}</span>
    </a>
  );
}
