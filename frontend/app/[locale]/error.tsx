"use client";

import { useEffect } from "react";
import { reportError } from "@/features/error-monitoring";
import { ArrowLink } from "@/shared/ui/arrow-link";
import { outlineButtonClass } from "@/shared/ui/outline-button-link";
import { StatusPage } from "@/shared/ui/status-page";
import { useStatusCopy, type StatusCopy } from "@/shared/ui/status-copy";

// For a failure above the provider: English beats a crashing error page.
const FALLBACK_COPY: StatusCopy = {
  eyebrow: "Server error",
  headlineLead: "Our systems are ",
  headlineAccent: "recalibrating",
  subtext:
    "Something broke on our end — not yours. We've been alerted and are restoring service. Please try again in a moment.",
  backHome: "Back to home",
  tryAgain: "Try again",
  homeHref: "/",
};

// Route-segment error boundary (500). `reset` re-renders the segment; we also
// forward the error to monitoring.
//
// Next requires this file to be a Client Component, so it cannot read the locale
// the way the 404/403/401 do (`next/root-params`). Its copy is handed down by
// `StatusCopyProvider` from the server layout instead — see that module for why
// neither `useParams()` nor a second catalogue was the right trade.
//
// Imported from `shared/ui/status-copy`, never from `@/views/status`: that barrel
// reaches `messagesFor`. (Today the catalogues are already client-side for
// unrelated reasons — see the note in `shared/ui/status-copy` — so this is
// hygiene against a leak being fixed, not a saving being banked.)
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const copy = useStatusCopy() ?? FALLBACK_COPY;

  useEffect(() => {
    reportError(error);
  }, [error]);

  return (
    <StatusPage
      code="500"
      eyebrow={copy.eyebrow}
      headline={`${copy.headlineLead}${copy.headlineAccent}.`}
      subtext={copy.subtext}
    >
      <button type="button" onClick={reset} className={outlineButtonClass()}>
        <span className="type-nav">{copy.tryAgain}</span>
      </button>
      <ArrowLink href={copy.homeHref} className="min-h-11">
        {copy.backHome}
      </ArrowLink>
    </StatusPage>
  );
}
