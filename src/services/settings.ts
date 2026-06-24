import { api } from "./api";

export interface SettingsData {
  theme: string;
  notifications: boolean;
  defaultRegion: string;
  defaultBaseLayer: string;
  coordinateFormat: string;
  measurementUnits: string;
  apiKeys: {
    gee: string;
    mlService: string;
  };
}

export async function fetchSettings() {
  const { data } = await api.get<SettingsData>("/settings");
  return data;
}

export async function updateSettings(settings: Partial<SettingsData>) {
  const { data } = await api.put<SettingsData>("/settings", settings);
  return data;
}
