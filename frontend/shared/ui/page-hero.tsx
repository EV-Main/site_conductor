import type { ReactNode } from "react";
import { Container } from "@evinvest/uikit";

/** The opening band of a page: its one h1 and the lead under it. */
export function PageHero({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children?: ReactNode;
}) {
  return (
    <section className="pt-12 pb-16 lg:py-30">
      <Container className="flex flex-col gap-5 lg:gap-8">
        {/* Long translated titles must wrap on a phone, not overflow it. */}
        <h1 className="title-rise type-display break-words hyphens-auto text-ink">
          {title}
        </h1>
        <p className="max-w-180 type-lead text-ink-mid">{intro}</p>
        {children}
      </Container>
    </section>
  );
}
