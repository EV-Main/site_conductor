import type { ReactNode } from "react";
import { Container } from "@evinvest/uikit";

interface StatusPageProps {
  code: string;
  eyebrow: string;
  headline: string;
  subtext: string;
  /** The links and buttons under the text. */
  children: ReactNode;
}

/**
 * The 404 / 403 / 401 / 500 body. Not the uikit `StatusScreen`: that one has no
 * styling hook, and it draws its own logo under the site header. No directive
 * and no translator, so the client error boundary can render it too.
 */
export function StatusPage({
  code,
  eyebrow,
  headline,
  subtext,
  children,
}: StatusPageProps) {
  return (
    <section className="pt-12 pb-16 lg:py-30">
      <Container className="flex flex-col items-start gap-5 lg:gap-8">
        <p className="type-label text-ink-soft">{eyebrow}</p>
        <p className="type-figure text-ink-soft">{code}</p>
        <h1 className="title-rise type-h1 break-words text-ink">{headline}</h1>
        <p className="max-w-180 type-lead text-ink-mid">{subtext}</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {children}
        </div>
      </Container>
    </section>
  );
}
