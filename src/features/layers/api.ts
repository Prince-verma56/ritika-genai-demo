import { api } from "@/services/api";
import type { LayerConfig } from '@/types/domain';

export async function fetchLayers(region: string, year: number) {
  const { data } = await api.get<LayerConfig[]>(`/layers/${region}/${year}`);
  return data;
}
