import { getApiUrl } from "@/src/shared/config/api";

export type PublicSetting = {
  id: number;
  key: string;
  value: string;
};

type PublicSettingResponse = {
  success: boolean;
  message: string;
  data: PublicSetting;
};

export async function getPublicSetting(key: string): Promise<PublicSetting> {
  const response = await fetch(
    getApiUrl(`/api/v1/Settings/${encodeURIComponent(key)}`),
    {
      headers: {
        Accept: "application/json, text/plain, */*",
      },
    },
  );

  if (!response.ok) {
    throw new Error(`Unable to load ${key} setting.`);
  }

  const json: PublicSettingResponse = await response.json();
  if (!json.success) {
    throw new Error(json.message || `Unable to load ${key} setting.`);
  }

  return json.data;
}
