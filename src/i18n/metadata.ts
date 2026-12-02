import { locales, type AppLocale } from "./locales";
export type { AppLocale };
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export const siteOrigin = new URL("https://sunnyside-tours.com");

const openGraphLocaleByAppLocale: Record<AppLocale, string> = {
  en: "en_US",
  fr: "fr_FR",
  de: "de_DE",
  pl: "pl_PL",
};

export function getOpenGraphLocale(locale: AppLocale) {
  return openGraphLocaleByAppLocale[locale];
}

export function getAlternateOpenGraphLocales(locale: AppLocale) {
  return locales
    .filter((candidate) => candidate !== locale)
    .map((candidate) => openGraphLocaleByAppLocale[candidate]);
}

export function getLocalizedAlternates(locale: AppLocale, pathname: string) {
  const cleanPath = pathname.split("/").filter(Boolean).join("/");
  const normalizedPath = cleanPath ? `/${cleanPath}` : "";
  const localizedPath = (candidate: AppLocale) => `/${candidate}${normalizedPath}`;

  return {
    canonical: localizedPath(locale),
    languages: {
      ...Object.fromEntries(locales.map((candidate) => [candidate, localizedPath(candidate)])),
      "x-default": localizedPath("en"),
    },
  };
}

export type SeoPage =
  | "home"
  | "about"
  | "destinations"
  | "trips"
  | "tripDetails"
  | "blogs"
  | "blogDetails"
  | "gallery"
  | "contact"
  | "faq"
  | "cart"
  | "checkout"
  | "checkoutSuccess";

export async function getPageMetadata(
  locale: AppLocale,
  page: SeoPage,
  pathname: string,
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "SEO" });
  const title = t(`pages.${page}.title`);
  const description = t(`pages.${page}.description`);
  const alternates = getLocalizedAlternates(locale, pathname);
  const canonicalUrl = new URL(alternates.canonical, siteOrigin);

  return {
    title,
    description,
    alternates,
    openGraph: {
      type: "website",
      locale: getOpenGraphLocale(locale),
      alternateLocale: getAlternateOpenGraphLocales(locale),
      url: canonicalUrl,
      siteName: t("siteName"),
      title,
      description,
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: t("openGraphImageAlt"),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.jpg"],
    },
  };
}
