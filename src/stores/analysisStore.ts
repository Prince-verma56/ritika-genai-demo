import { create } from "zustand";
import type { AnalysisJob } from "../types/domain";

interface AnalysisStore {
  activeJob: AnalysisJob | null;
  setActiveJob: (job: AnalysisJob | null) => void;
}

export const useAnalysisStore = create<AnalysisStore>((set) => ({
  activeJob: null,
  setActiveJob: (activeJob) => set({ activeJob })
}));
