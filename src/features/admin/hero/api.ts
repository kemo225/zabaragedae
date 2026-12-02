import { adminFetch, parseApiResponse } from "@/src/features/admin/auth/api";

import type { ApiResponse, HeroImage } from "./types";

export async function getAdminHeroImage() {
  const response = await adminFetch("/api/v1/hero-image", {
    headers: { Accept: "application/json, text/plain, */*" },
  });
  return parseApiResponse<ApiResponse<HeroImage>>(
    response,
    "Unable to load hero image.",
  );
}

export async function uploadHeroImage(file: File, replace: boolean) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await adminFetch("/api/v1/hero-image", {
    method: replace ? "PUT" : "POST",
    headers: { Accept: "application/json, text/plain, */*" },
    body: formData,
  });

  return parseApiResponse<ApiResponse<HeroImage>>(
    response,
    replace ? "Unable to replace hero image." : "Unable to upload hero image.",
  );
}
