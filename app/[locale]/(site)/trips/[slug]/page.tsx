import { TripDetailsPage } from "@/src/features/tours/components/single/trip-details-page";
import { extractIdFromSlug } from "@/src/features/tours/utils/slugify";
import { getApiUrl } from "@/src/shared/config/api";
import { getLanguageHeaders } from "@/src/shared/config/api";
import { getTranslations } from "next-intl/server";
import { isAppLocale } from "@/src/i18n/locales";
import { getPageMetadata } from "@/src/i18n/metadata";
import type { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ slug: string, locale: string }> }): Promise<Metadata> {
  const { slug, locale } = await params;
  if (!isAppLocale(locale)) return {};

  const fallback = await getPageMetadata(locale, "tripDetails", `/trips/${slug}`);
  const id = extractIdFromSlug(slug);
  if (!id) return fallback;

  try {
    const response = await fetch(getApiUrl(`/api/Trips/${id}`), {
      headers: getLanguageHeaders(locale),
      next: { revalidate: 3600 }
    });
    if (!response.ok) throw new Error("Failed to fetch trip");
    const trip = await response.json();
    const seo = await getTranslations({ locale, namespace: "SEO" });
    const title = `${trip.data.name} | ${seo("siteName")}`;
    const description = trip.data.description.replace(/<[^>]+>/g, "").trim().slice(0, 157) + "...";

    return {
      ...fallback,
      title,
      description,
      openGraph: {
        ...fallback.openGraph,
        title,
        description,
        images: trip.data.images?.[0] ? [{ url: trip.data.images[0].url }] : undefined,
      },
      twitter: { ...fallback.twitter, title, description },
    };
  } catch {
    return fallback;
  }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <TripDetailsPage slug={slug} />;
}
