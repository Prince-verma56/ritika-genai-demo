import { api } from "./api";
import type { AnalysisJob, ChartBundle, Season } from "../types/domain";

export interface AnalyzePayload {
  region: string;
  year: number;
  season: Season;
  model: string;
  aoi?: GeoJSON.Geometry;
}

export async function startAnalysis(payload: AnalyzePayload) {
  const { data } = await api.post<AnalysisJob>("/analyze", payload);
  return data;
}

export async function fetchAnalysis(jobId: string) {
  const { data } = await api.get<AnalysisJob>(`/analyze/${jobId}`);
  return data;
}

export async function fetchCharts(region: string) {
  const { data } = await api.get<ChartBundle>(`/charts/${region}`);
  return data;
}
