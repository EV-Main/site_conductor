import type { ReactNode } from "react";

import { SplitText } from "@/shared/ui/motion";

/** The eyebrow and the h2 that open every section under the hero. */
export function SectionTitle({
  eyebrow,
  id,
  children,
}: {
  eyebrow: string;
  id: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 lg:gap-5">
      <p className="type-label text-ink-soft">{eyebrow}</p>
      <h2 id={id} className="type-h2 text-ink">
        <SplitText inView>{children}</SplitText>
      </h2>
    </div>
  );
}
