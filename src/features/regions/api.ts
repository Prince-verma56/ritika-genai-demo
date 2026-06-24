import { api } from "@/services/api";
import type { Region } from '@/types/domain';

export async function fetchRegions() {
  const { data } = await api.get<Region[]>("/regions");
  return data;
}

export async function fetchRegion(id: string) {
  const { data } = await api.get<Region>(`/regions/${id}`);
  return data;
}
