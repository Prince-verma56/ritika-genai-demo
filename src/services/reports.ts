import { api } from "./api";
import type { Report } from "../types/domain";

export async function fetchReports() {
  const { data } = await api.get<Report[]>("/reports");
  return data;
}

export async function generateReport(jobId: string) {
  const { data } = await api.post<Report>("/reports/generate", { jobId });
  return data;
}

export async function downloadReport(id: string) {
  const { data } = await api.get<Blob>(`/reports/${id}/download`, { responseType: "blob" });
  return data;
}

