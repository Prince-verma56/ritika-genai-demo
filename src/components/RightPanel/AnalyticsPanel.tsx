import { Calendar, Database, PlayCircle } from "lucide-react";
import type { Region } from "../../types/domain";
import { useAnalysis } from "../../hooks/useAnalysis";
import { useAnalysisStore } from "../../stores/analysisStore";
import { useRegionStore } from "../../stores/regionStore";
import { formatArea, formatNumber, formatPercent } from "../../utils/formatters";
import { lulcDotClasses } from "../../utils/lulcColors";
import { Button } from "../shared/Button";
import { Card } from "../shared/Card";
import { ProgressBar } from "../shared/ProgressBar";

export function AnalyticsPanel({ region }: { region: Region | null }) {
  const year = useRegionStore((state) => state.year);
  const season = useRegionStore((state) => state.season);
  const activeJob = useAnalysisStore((state) => state.activeJob);
  const { runAnalysis, running } = useAnalysis(region?.slug);

  if (!region) {
    return <aside className="hidden xl:block h-[500px] w-[360px]"><Card className="h-full flex items-center justify-center text-muted">Select a region from the sidebar to view analytics.</Card></aside>;
  }

  return (
    <aside className="hidden xl:block h-[500px] w-[360px] overflow-y-auto pr-1 bg-background scrollbar-thin">
      <div className="space-y-4">
        <Card>
          <h3 className="font-heading text-xl">Region Information</h3>
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <Info label="Area" value={formatArea(region.area)} />
            <Info label="Population" value={formatNumber(region.population)} />
            <Info label="Center" value={region.coordinates} />
            <Info label="Year" value={String(year)} />
          </div>
        </Card>
        <Card>
          <h3 className="font-heading text-xl">Statistics</h3>
          <div className="mt-4 space-y-3">
            {region.stats.map((item) => (
              <div key={item.className}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="flex items-center gap-2"><span className={`h-2.5 w-2.5 rounded-full ${lulcDotClasses[item.className] ?? "bg-muted"}`} />{item.className}</span>
                  <span className="mono-value">{formatPercent(item.percent)}</span>
                </div>
                <ProgressBar value={item.percent} />
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h3 className="font-heading text-xl">Metadata</h3>
          <div className="mt-4 space-y-3 text-sm text-muted">
            <p><Calendar className="mr-2 inline h-4 w-4" /> {region.metadata.imageryDate}</p>
            <p><Database className="mr-2 inline h-4 w-4" /> {region.metadata.satellite} • {region.metadata.resolution}</p>
          </div>
        </Card>
        <Card>
          <h3 className="font-heading text-xl">Active Model</h3>
          <p className="mt-2 text-sm text-muted">Random Forest classification</p>
          <div className="mt-4"><ProgressBar value={activeJob?.result?.accuracy ?? 94} /></div>
          <p className="mt-3 mono-value">Kappa {activeJob?.result?.kappa ?? 0.89}</p>
        </Card>
        <Card>
          <h3 className="font-heading text-xl">Prediction</h3>
          <p className="mt-2 text-sm text-muted">Mock endpoint now. ML service later.</p>
          <Button className="mt-4 w-full" disabled={running} onClick={() => runAnalysis({ region: region.slug, year, season, model: "Random Forest" })}>
            <PlayCircle className="h-5 w-5" /> {running ? "Running" : "Run Analysis"}
          </Button>
        </Card>
      </div>
    </aside>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-slate-100 p-3 dark:bg-white/5">
      <div className="text-xs text-muted">{label}</div>
      <div className="mt-1 mono-value">{value}</div>
    </div>
  );
}
