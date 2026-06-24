import type { ReactElement } from "react";
import { Area, AreaChart, Bar, BarChart, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { ChartBundle, Region } from "../../types/domain";
import { useAnalysis } from "../../hooks/useAnalysis";
import { useUiStore } from "../../stores/uiStore";
import { formatPercent } from "../../utils/formatters";
import { Badge } from "../shared/Badge";
import { Card } from "../shared/Card";
import { Skeleton } from "../shared/Skeleton";

const tabs = ["Overview", "Statistics", "Charts", "Reports", "Layers", "Metadata", "Future Predictions"];

export function DashboardBottomPanel({ region }: { region: Region | null }) {
  const activeTab = useUiStore((state) => state.activeBottomTab);
  const setBottomTab = useUiStore((state) => state.setBottomTab);
  const { charts } = useAnalysis(region?.slug);

  return (
    <section className="border-t border-border bg-background p-4">
      <div className="mb-4 flex gap-2 overflow-x-auto">
        {tabs.map((tab) => (
          <button key={tab} className={`shrink-0 rounded-xl px-4 py-2 text-sm ${activeTab === tab ? "bg-primary text-white" : "bg-slate-100 hover:bg-slate-200 dark:bg-white/5 text-slate-600 dark:text-muted"}`} onClick={() => setBottomTab(tab)}>{tab}</button>
        ))}
      </div>
      {!region ? <Skeleton className="h-44" /> : null}
      {region && activeTab === "Overview" ? <Overview region={region} /> : null}
      {region && activeTab === "Statistics" ? <StatsTable region={region} /> : null}
      {region && activeTab === "Charts" ? <Charts data={charts.data} loading={charts.isLoading} /> : null}
      {region && !["Overview", "Statistics", "Charts"].includes(activeTab) ? <ComingSoon tab={activeTab} /> : null}
    </section>
  );
}

function Overview({ region }: { region: Region }) {
  const cards = [
    ["Total Area", `${region.area.toLocaleString("en-IN")} km²`, "+2.1%"],
    ["Water", formatPercent(region.stats[0]?.percent ?? 0), "-0.4%"],
    ["Forest", formatPercent(region.stats[1]?.percent ?? 0), "+1.6%"],
    ["Urban", formatPercent(region.stats[4]?.percent ?? 0), "+4.8%"],
    ["Barren", formatPercent(region.stats[3]?.percent ?? 0), "-1.2%"]
  ];
  return (
    <div className="grid gap-4 md:grid-cols-5">
      {cards.map(([label, value, change]) => (
        <Card key={label} className="p-4">
          <div className="text-sm text-muted">{label}</div>
          <div className="mt-2 font-heading text-2xl">{value}</div>
          <Badge tone={change.startsWith("+") ? "green" : "amber"}>{change} YoY</Badge>
        </Card>
      ))}
    </div>
  );
}

function StatsTable({ region }: { region: Region }) {
  return (
    <Card className="overflow-hidden p-0">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-muted">
          <tr><th className="p-4">Class</th><th>Area</th><th>Share</th></tr>
        </thead>
        <tbody>
          {region.stats.map((row) => (
            <tr key={row.className} className="border-t border-border">
              <td className="p-4 font-semibold">{row.className}</td>
              <td>{row.area.toLocaleString("en-IN")} km²</td>
              <td className="mono-value">{formatPercent(row.percent)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

function Charts({ data, loading }: { data?: ChartBundle; loading: boolean }) {
  if (loading || !data) {
    return <Skeleton className="h-72" />;
  }

  return (
    <div className="grid gap-4 lg:grid-cols-4">
      <ChartCard title="LULC Distribution">
        <PieChart><Pie data={data.lulcDistribution} dataKey="percent" nameKey="className" innerRadius={45}>{data.lulcDistribution.map((entry) => <Cell key={entry.className} fill={entry.color} />)}</Pie><Tooltip /></PieChart>
      </ChartCard>
      <ChartCard title="Regional Comparison">
        <BarChart data={data.regionalComparison}><XAxis dataKey="region" /><YAxis /><Tooltip /><Bar dataKey="Urban" fill="#EF5350" /><Bar dataKey="Forest" fill="#66BB6A" /></BarChart>
      </ChartCard>
      <ChartCard title="NDVI Trend">
        <AreaChart data={data.ndviTrend}><XAxis dataKey="label" /><YAxis /><Tooltip /><Area dataKey="value" fill="#14B8A6" stroke="#14B8A6" /></AreaChart>
      </ChartCard>
      <ChartCard title="Urban Expansion">
        <LineChart data={data.urbanExpansion}><XAxis dataKey="label" /><YAxis /><Tooltip /><Line dataKey="value" stroke="#2563EB" strokeWidth={2} /></LineChart>
      </ChartCard>
    </div>
  );
}

function ChartCard({ title, children }: { title: string; children: ReactElement }) {
  return (
    <Card className="h-72">
      <h3 className="mb-4 text-sm font-semibold">{title}</h3>
      <ResponsiveContainer width="100%" height="85%">{children}</ResponsiveContainer>
    </Card>
  );
}

function ComingSoon({ tab }: { tab: string }) {
  return (
    <Card className="flex h-44 items-center justify-center text-center">
      <div>
        <h3 className="font-heading text-2xl">{tab}</h3>
        <p className="mt-2 text-sm text-muted">Mock-ready surface for export, metadata, and future ML workflows.</p>
      </div>
    </Card>
  );
}
