import { useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";

import type {
  TourCategory,
  TourCategoryResponseItem,
  TourCategoryTripsResponse,
} from "@/src/features/categories/types/tour-category";
import type { TripTypesResponse } from "@/src/features/categories/types/trip-type";
import { generateSlug } from "@/src/features/tours/utils/slugify";
import type { AppLocale } from "@/src/i18n/locales";
import {
  getApiUrl,
  getImageUrl,
  getLanguageHeaders,
} from "@/src/shared/config/api";

const FALLBACK_IMAGE_URL = "/Hero/RedSea.png";

async function fetchTourDescription(
  categoryId: number,
  locale: AppLocale,
): Promise<string> {
  const searchParams = new URLSearchParams({
    PageNumber: "1",
    PageSize: "1",
    TypeId: String(categoryId),
  });
  const response = await fetch(
    getApiUrl(`/api/Trips?${searchParams.toString()}`),
    { headers: getLanguageHeaders(locale) },
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch tours for category ${categoryId}`);
  }

  const json: TourCategoryTripsResponse = await response.json();

  if (!json.success) {
    throw new Error(json.message || "Failed to load category tours");
  }

  return json.data[0]?.description?.trim() ?? "";
}

async function fetchTourCategories(locale: AppLocale): Promise<TourCategory[]> {
  const response = await fetch(getApiUrl("/api/TripTypes"), {
    headers: getLanguageHeaders(locale),
  });

  if (!response.ok) {
    throw new Error("Failed to fetch tour categories");
  }

  const json: TripTypesResponse = await response.json();

  if (!json.success) {
    throw new Error(json.message || "Failed to load tour categories");
  }

  const categoryItems: TourCategoryResponseItem[] = json.data;
  const categories = await Promise.all(
    categoryItems.map(async (category) => {
      const title = category.title?.trim() || category.name.trim();
      const description =
        category.description?.trim() ||
        (await fetchTourDescription(category.id, locale));

      return {
        id: category.id,
        slug: category.slug?.trim() || generateSlug(category.id, title),
        badge:
          category.badge?.trim() ||
          category.tag?.trim() ||
          title,
        title,
        description,
        imageUrl: getImageUrl(category.imageUrl) || FALLBACK_IMAGE_URL,
      };
    }),
  );

  return categories;
}

export function useTourCategoriesQuery() {
  const locale = useLocale() as AppLocale;

  return useQuery({
    queryKey: ["tour-categories", locale],
    queryFn: () => fetchTourCategories(locale),
    staleTime: 1000 * 60 * 5,
  });
}
