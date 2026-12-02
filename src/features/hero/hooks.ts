"use client";

import { useQuery } from "@tanstack/react-query";

import { getHeroImage } from "./api";

export function useHeroImageQuery() {
  return useQuery({
    queryKey: ["hero-image"],
    queryFn: getHeroImage,
    staleTime: 1000 * 60 * 5,
  });
}
