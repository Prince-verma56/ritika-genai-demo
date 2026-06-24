import { Brain, ChartNoAxesCombined, FlaskConical, Lock, Play, type LucideIcon } from "lucide-react";
import { useMutation } from "react-query";
import { startAnalysis } from "../../services/analysis";
import { useAnalysisStore } from "../../stores/analysisStore";
import { useRegionStore } from '@/features/regions/store';
import { useUiStore } from "../../stores/uiStore";
import { Button } from "../shared/Button";
import { ProgressBar } from "../shared/ProgressBar";

const models = [
  { name: "Random Forest", accuracy: 94, kappa: 0.89, time: "1.8s" },
  { name: "CART", accuracy: 88, kappa: 0.81, time: "1.2s" },
  { name: "SVM", accuracy: 91, kappa: 0.85, time: "2.4s" },
  { name: "Naive Bayes", accuracy: 84, kappa: 0.76, time: "0.9s" },
  { name: "XGBoost", accuracy: 95, kappa: 0.91, time: "2.1s" },
  { name: "CNN", accuracy: 0, kappa: 0, time: "Future" }
];

export function ModelPanel() {
  const selectedRegion = useRegionStore((state) => state.selectedRegion);
  const year = useRegionStore((state) => state.year);
  const season = useRegionStore((state) => state.season);
  const setActiveJob = useAnalysisStore((state) => state.setActiveJob);
  const setModelModalOpen = useUiStore((state) => state.setModelModalOpen);
  const mutation = useMutation(startAnalysis, { onSuccess: setActiveJob });

  return (
    <section className="space-y-4">
      <div className="grid grid-cols-4 rounded-2xl border border-border p-1 text-xs text-muted">
        {([
          ["Class", Brain],
          ["Change", ChartNoAxesCombined],
          ["Index", FlaskConical],
          ["Forecast", Lock]
        ] as Array<[string, LucideIcon]>).map(([label, Icon]) => (
          <button key={String(label)} className="rounded-xl px-2 py-2 hover:bg-slate-100 dark:hover:bg-white/5">
            <Icon className="mx-auto mb-1 h-4 w-4" />
            {String(label)}
          </button>
        ))}
      </div>
      <div className="space-y-3">
        {models.map((model) => (
          <article key={model.name} className="rounded-2xl border border-border p-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="text-sm font-semibold">{model.name}</h4>
                <p className="text-xs text-muted">Kappa {model.kappa || "locked"} • {model.time}</p>
              </div>
              {model.name === "CNN" ? <Lock className="h-5 w-5 text-muted" /> : null}
            </div>
            {model.name !== "CNN" ? <div className="mt-3"><ProgressBar value={model.accuracy} /></div> : null}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Button
                disabled={model.name === "CNN" || !selectedRegion || mutation.isLoading}
                onClick={() => selectedRegion && mutation.mutate({
                  region: selectedRegion.slug,
                  year,
                  season,
                  model: model.name
                })}
              >
                <Play className="h-4 w-4" /> Run
              </Button>
              <Button variant="outline" onClick={() => setModelModalOpen(true)}>Details</Button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
