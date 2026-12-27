import type { ComponentType } from "react";
import type { Metadata } from "next";
import type { Locale } from "@evinvest/i18n";
import { localeMetadata } from "@/shared/seo/locale-metadata";
import { canonicalLocale } from "@/shared/seo/hreflang";
import { metaCopy, type MetaNamespace } from "@/shared/seo/meta-copy";
import { PageGraph } from "@/shared/seo/page-graph";
import { LEGAL_CONTENT_LOCALES } from "@/shared/config/site";
import { isDraftLegalPath } from "./model/indexing";

// The three legal routes (/terms, /privacy, /risk) are pure Next.js ceremony
// around one View each: resolve the route locale, render the View, and expose a
// generateMetadata whose canonical carries the locale prefix while the
// alternates stay pinned to LEGAL_CONTENT_LOCALES (the body is English-only).
// Only the namespace and the View differ, so the ceremony lives here once
// rather than as three copies that drift — and qlty stops flagging the routes
// as duplicated. Each page.tsx re-exports the two members App Router requires as
// its own module exports.

type LegalView = ComponentType<{ locale: Locale }>;

// The namespace doubles as the locale-free path: /terms, /privacy, /risk.
export function legalRoute(
  ns: Extract<MetaNamespace, "terms" | "privacy" | "risk">,
  View: LegalView
) {
  const path = `/${ns}`;
  const baseMetadata = localeMetadata(ns, path, LEGAL_CONTENT_LOCALES);

  async function generateMetadata(props: {
    params: Promise<{ locale: string }>;
  }): Promise<Metadata> {
    const metadata = await baseMetadata(props);
    return isDraftLegalPath(path)
      ? { ...metadata, robots: { index: false, follow: true } }
      : metadata;
  }

  async function Page({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const resolved = locale as Locale;
    const { title, description } = metaCopy(
      canonicalLocale(resolved, LEGAL_CONTENT_LOCALES),
      ns
    );
    return (
      <>
        <PageGraph
          path={path}
          locale={resolved}
          contentLocales={LEGAL_CONTENT_LOCALES}
          name={title}
          description={description}
          trail={[{ name: title, path }]}
        />
        <View locale={resolved} />
      </>
    );
  }

  return { generateMetadata, Page };
}
