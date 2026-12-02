import { getApiUrl } from "@/src/shared/config/api";

import type { HeroImage } from "./types";

type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};

export function getHeroImageUrl(imageUrl: string) {
  if (!imageUrl) return "";
  if (/^https?:\/\//i.test(imageUrl)) return imageUrl;
  return getApiUrl(imageUrl);
}

export async function getHeroImage(): Promise<ApiResponse<HeroImage>> {
  const response = await fetch(getApiUrl("/api/v1/hero-image"));
  if (!response.ok) throw new Error("Unable to load hero image.");
  return response.json();
}
