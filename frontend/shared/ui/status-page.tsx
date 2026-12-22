import type { ReactNode } from "react";
import { Container, Section } from "@evinvest/uikit";

interface StatusPageProps {
  code: string;
  eyebrow: string;
  /** Keeps its trailing space: the accent follows it on the same line. */
  headlineLead: string;
  headlineAccent: string;
  subtext: string;
  /** The buttons under the text. */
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
  headlineLead,
  headlineAccent,
  subtext,
  children,
}: StatusPageProps) {
  return (
    <Section className="px-0">
      <Container>
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <p className="type-label text-ink-soft">{eyebrow}</p>
          <p className="mt-4 type-display text-ink">{code}</p>
          <h1 className="mt-4 type-h1 text-ink">
            {headlineLead}
            <span className="italic text-primary-ink">{headlineAccent}</span>.
          </h1>
          <p className="mt-5 max-w-md type-lead text-ink-mid">{subtext}</p>
          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
            {children}
          </div>
        </div>
      </Container>
    </Section>
  );
}
