export type Season = "Kharif" | "Rabi" | "Annual";
export type AnalysisStatus = "queued" | "running" | "done" | "failed";
export type BaseLayer = "Satellite" | "Terrain" | "Street";

export interface Region {
  id: string;
  name: string;
  slug: string;
  center: [number, number];
  bounds: [[number, number], [number, number]];
  area: number;
  population: number;
  coordinates: string;
  metadata: RegionMetadata;
  stats: ClassArea[];
}

export interface RegionMetadata {
  imageryDate: string;
  satellite: string;
  resolution: string;
  cloudCover: number;
}

export interface ClassArea {
  className: string;
  area: number;
  percent: number;
  color: string;
}

export interface LayerConfig {
  id: string;
  name: string;
  category: string;
  visible: boolean;
  opacity: number;
  status: "ready" | "placeholder";
  tileUrl: string;
}

export interface AnalysisResult {
  accuracy: number;
  kappa: number;
  inferenceTime: string;
  f1ByClass: MetricRow[];
  confusionMatrix: number[][];
  classAreas: ClassArea[];
  featureImportance: MetricRow[];
}

export interface MetricRow {
  label: string;
  value: number;
}

export interface AnalysisJob {
  jobId: string;
  status: AnalysisStatus;
  result?: AnalysisResult;
}

export interface ChartBundle {
  lulcDistribution: ClassArea[];
  regionalComparison: Array<Record<string, number | string>>;
  ndviTrend: MetricRow[];
  urbanExpansion: MetricRow[];
}

export interface Project {
  id: string;
  name: string;
  region: string;
  year: number;
  season: Season;
  thumbnail: string;
  isFavorite: boolean;
  updatedAt: string;
}

export interface Report {
  id: string;
  title: string;
  region: string;
  year: number;
  model: string;
  createdAt: string;
  accuracy: number;
}

export interface NotificationItem {
  id: string;
  type: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
}
