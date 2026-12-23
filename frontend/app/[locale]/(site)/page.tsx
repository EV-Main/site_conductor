import type { Locale } from "@evinvest/i18n";
import { fontSourceSerif } from "@/application/styles/fonts/source-serif";
import { HomeView } from "@/views/home";
import { localeMetadata } from "@/shared/seo/locale-metadata";

export const generateMetadata = localeMetadata("home", "/");

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <HomeView
      locale={locale as Locale}
      fontClassName={fontSourceSerif.variable}
    />
  );
}
