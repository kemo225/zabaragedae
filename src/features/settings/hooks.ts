"use client";

import { useQuery } from "@tanstack/react-query";

import { getPublicSetting } from "./api";

export function usePublicSettingQuery(key: string) {
  return useQuery({
    queryKey: ["public-setting", key],
    queryFn: () => getPublicSetting(key),
    staleTime: 1000 * 60 * 5,
  });
}
