import { create } from "zustand";
import type { Report } from "../types/domain";

interface ReportStore {
  reports: Report[];
  setReports: (reports: Report[]) => void;
}

export const useReportStore = create<ReportStore>((set) => ({
  reports: [],
  setReports: (reports) => set({ reports })
}));
