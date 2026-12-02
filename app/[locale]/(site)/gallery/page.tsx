import { GallerySection } from "@/src/features/gallery/components/gallery-section";
import { getPageMetadata } from "@/src/i18n/metadata";
import { isAppLocale } from "@/src/i18n/locales";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return isAppLocale(locale) ? getPageMetadata(locale, "gallery", "/gallery") : {};
}

export default function GalleryPage() {
  return <GallerySection />;
}
