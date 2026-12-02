import { AboutPage } from "@/src/features/about/components/about-page";
import { getPageMetadata } from "@/src/i18n/metadata";
import { isAppLocale } from "@/src/i18n/locales";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return isAppLocale(locale) ? getPageMetadata(locale, "about", "/About") : {};
}

export default function Page() {
  return <AboutPage />;
}
