import { useMutation, useQuery } from "react-query";
import { fetchAnalysis, fetchCharts, startAnalysis, type AnalyzePayload } from "../services/analysis";
import { useAnalysisStore } from "../stores/analysisStore";

export function useAnalysis(region?: string) {
  const activeJob = useAnalysisStore((state) => state.activeJob);
  const setActiveJob = useAnalysisStore((state) => state.setActiveJob);
  const charts = useQuery(["charts", region], () => fetchCharts(region ?? ""), { enabled: Boolean(region) });
  const job = useQuery(["analysis", activeJob?.jobId], () => fetchAnalysis(activeJob?.jobId ?? ""), {
    enabled: Boolean(activeJob?.jobId) && activeJob?.status !== "done",
    refetchInterval: (data) => (data?.status === "done" ? false : 1200),
    onSuccess: setActiveJob
  });
  const mutation = useMutation((payload: AnalyzePayload) => startAnalysis(payload), {
    onSuccess: setActiveJob
  });

  return { charts, job, runAnalysis: mutation.mutate, running: mutation.isLoading || job.isFetching };
}
