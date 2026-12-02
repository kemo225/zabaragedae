import { adminFetch, parseApiResponse } from "@/src/features/admin/auth/api";

import type { ApiResponse, Setting } from "./types";

function getHeaders() {
  return {
    Accept: "application/json, text/plain, */*",
  };
}

export async function getSettings(pageNumber = 1, pageSize = 20) {
  const params = new URLSearchParams({
    PageNumber: String(pageNumber),
    PageSize: String(pageSize),
  });
  const response = await adminFetch(`/api/v1/Settings?${params}`, {
    headers: getHeaders(),
  });
  return parseApiResponse<ApiResponse<Setting[]>>(response, "Unable to load settings.");
}

export async function getSettingByKey(key: string) {
  const response = await adminFetch(
    `/api/v1/Settings/${encodeURIComponent(key)}`,
    { headers: getHeaders() },
  );
  return parseApiResponse<ApiResponse<Setting>>(response, "Unable to load setting.");
}

export async function updateSetting(setting: Setting) {
  const response = await adminFetch(`/api/v1/Settings/${setting.id}`, {
    method: "PUT",
    headers: {
      ...getHeaders(),
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      id: setting.id,
      key: setting.key,
      value: setting.value,
    }),
  });
  return parseApiResponse<ApiResponse<Setting>>(response, "Unable to update setting.");
}

export async function deleteSetting(id: number) {
  const response = await adminFetch(`/api/v1/Settings/${id}`, {
    method: "DELETE",
    headers: getHeaders(),
  });
  return parseApiResponse<ApiResponse<string>>(response, "Unable to delete setting.");
}
