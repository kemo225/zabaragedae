"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { getAdminHeroImage, uploadHeroImage } from "./api";

const heroQueryKey = ["admin", "hero-image"] as const;

export function useAdminHeroImageQuery() {
  return useQuery({
    queryKey: heroQueryKey,
    queryFn: getAdminHeroImage,
  });
}

export function useUploadHeroImageMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ file, replace }: { file: File; replace: boolean }) =>
      uploadHeroImage(file, replace),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: heroQueryKey });
      queryClient.invalidateQueries({ queryKey: ["hero-image"] });
    },
  });
}
