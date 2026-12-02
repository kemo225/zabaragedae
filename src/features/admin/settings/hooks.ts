"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { deleteSetting, getSettingByKey, getSettings, updateSetting } from "./api";
import type { Setting } from "./types";

const settingsQueryKey = ["admin", "settings"] as const;

export function useSettingsQuery(pageNumber = 1, pageSize = 20) {
  return useQuery({
    queryKey: [...settingsQueryKey, pageNumber, pageSize],
    queryFn: () => getSettings(pageNumber, pageSize),
  });
}

export function useSettingQuery(key: string | null) {
  return useQuery({
    enabled: Boolean(key),
    queryKey: [...settingsQueryKey, "detail", key],
    queryFn: () => getSettingByKey(key as string),
  });
}

export function useUpdateSettingMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (setting: Setting) => updateSetting(setting),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: settingsQueryKey });
    },
  });
}

export function useDeleteSettingMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteSetting(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: settingsQueryKey });
    },
  });
}
