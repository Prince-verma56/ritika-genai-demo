import { X } from "lucide-react";
import { useAnalysisStore } from "../../stores/analysisStore";
import { useUiStore } from "../../stores/uiStore";
import { Button } from "../shared/Button";
import { Card } from "../shared/Card";
import { ProgressBar } from "../shared/ProgressBar";

const fallbackMatrix = [
  [92, 3, 2, 1],
  [5, 88, 3, 2],
  [2, 4, 91, 3],
  [1, 2, 4, 93]
];

export function ConfusionMatrix() {
  const open = useUiStore((state) => state.modelModalOpen);
  const setOpen = useUiStore((state) => state.setModelModalOpen);
  const result = useAnalysisStore((state) => state.activeJob?.result);
  const matrix = result?.confusionMatrix ?? fallbackMatrix;
  const metrics = result?.f1ByClass ?? [
    { label: "Water", value: 96 },
    { label: "Forest", value: 92 },
    { label: "Urban", value: 94 }
  ];

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[3000] grid place-items-center bg-black/60 p-4">
      <Card className="max-h-[90vh] w-full max-w-3xl overflow-y-auto">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-heading text-2xl">Model Details</h2>
            <p className="text-sm text-muted">Confusion matrix and class metrics</p>
          </div>
          <Button variant="ghost" onClick={() => setOpen(false)}><X className="h-5 w-5" /></Button>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="grid grid-cols-4 gap-2">
            {matrix.flatMap((row, rowIndex) => row.map((value, colIndex) => (
              <div key={`${rowIndex}-${colIndex}`} className={`rounded-xl p-4 text-center mono-value ${rowIndex === colIndex ? "bg-success/20 text-success" : "bg-slate-100 dark:bg-white/5"}`}>{value}</div>
            )))}
          </div>
          <div className="space-y-4">
            {metrics.map((metric) => (
              <div key={metric.label}>
                <div className="mb-2 flex justify-between text-sm"><span>{metric.label}</span><span className="mono-value">{metric.value}%</span></div>
                <ProgressBar value={metric.value} />
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
