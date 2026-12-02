import { FaqPage } from "@/src/features/faq/components/faq-page";
import { getPageMetadata } from "@/src/i18n/metadata";
import { isAppLocale } from "@/src/i18n/locales";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return isAppLocale(locale) ? getPageMetadata(locale, "faq", "/faq") : {};
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ open?: string | string[] }>;
}) {
  const { open } = await searchParams;

  return <FaqPage expandAllOnLoad={open === "all"} />;
}
