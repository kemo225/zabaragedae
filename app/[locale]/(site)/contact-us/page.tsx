import { ContactSection } from "@/src/features/contact/components/contact-section";
import { getPageMetadata } from "@/src/i18n/metadata";
import { isAppLocale } from "@/src/i18n/locales";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return isAppLocale(locale) ? getPageMetadata(locale, "contact", "/contact-us") : {};
}

export default function ContactUsPage() {
  return <ContactSection />;
}
