import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "react-query";
import { Download, FilePlus2, Loader2, X } from "lucide-react";
import { Badge } from "../components/shared/Badge";
import { Button } from "../components/shared/Button";
import { Card } from "../components/shared/Card";
import { Skeleton } from "../components/shared/Skeleton";
import { fetchReports, generateReport, downloadReport } from "../services/reports";
import { useToastStore } from "../stores/toastStore";

export function Reports() {
  const queryClient = useQueryClient();
  const addToast = useToastStore((state) => state.addToast);
  const { data = [], isLoading } = useQuery(["reports"], fetchReports);

  const [exportingId, setExportingId] = useState<string | null>(null);
  const [generateOpen, setGenerateOpen] = useState(false);

  // Modal form states
  const [region, setRegion] = useState("Nagpur Urban");
  const [year, setYear] = useState("2024");
  const [model, setModel] = useState("Random Forest");

  const generateMutation = useMutation((jobId: string) => generateReport(jobId), {
    onSuccess: (newReport) => {
      queryClient.setQueryData<any[]>(["reports"], (old) => {
        if (!old) return [newReport];
        return [newReport, ...old];
      });
      addToast("New report generated successfully!", "success");
      setGenerateOpen(false);
    },
    onError: () => {
      addToast("Failed to generate report.", "error");
    }
  });

  const handleExport = async (reportId: string, title: string) => {
    try {
      setExportingId(reportId);
      const blob = await downloadReport(reportId);
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `${title.replace(/\s+/g, "_")}_${reportId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.parentNode?.removeChild(link);
      addToast("PDF report downloaded.", "success");
    } catch (err) {
      addToast("Failed to download PDF report.", "error");
    } finally {
      setExportingId(null);
    }
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const jobId = `job-${Date.now()}`;
    generateMutation.mutate(jobId);
  };

  return (
    <div>
      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="font-heading text-4xl">Reports</h1>
            <p className="text-muted text-sm mt-1">Generated city classification packs and regional audits.</p>
          </div>
          <Button onClick={() => setGenerateOpen(true)}>
            <FilePlus2 className="h-5 w-5 mr-1.5" />
            Generate New Report
          </Button>
        </div>

        {isLoading ? (
          <Skeleton className="mt-8 h-72" />
        ) : (
          <div className="mt-8 space-y-4">
            {data.length === 0 ? (
              <Card className="text-center py-12 text-muted">
                No reports generated yet. Click "Generate New Report" to start.
              </Card>
            ) : (
              data.map((report) => (
                <Card key={report.id} className="grid gap-4 md:grid-cols-[160px_1fr_auto] items-center">
                  <div className="h-28 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-border flex items-center justify-center text-xs text-muted font-mono font-semibold">
                    PREVIEW
                  </div>
                  <div>
                    <h3 className="font-heading text-xl">{report.title}</h3>
                    <p className="mt-1.5 text-sm text-muted">
                      {report.region} • {report.year} • {report.model}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Badge tone="green">{report.accuracy}% accuracy</Badge>
                      <Badge>PDF</Badge>
                      <Badge>CSV</Badge>
                      <Badge>GeoJSON</Badge>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    onClick={() => handleExport(report.id, report.title)}
                    disabled={exportingId === report.id}
                  >
                    {exportingId === report.id ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin mr-1.5" />
                        Exporting...
                      </>
                    ) : (
                      <>
                        <Download className="h-4 w-4 mr-1.5" />
                        Export
                      </>
                    )}
                  </Button>
                </Card>
              ))
            )}
          </div>
        )}
      </main>

      {/* Generate Report Dialog Modal */}
      {generateOpen && (
        <div className="fixed inset-0 z-[5000] grid place-items-center bg-black/70 p-4">
          <div className="w-full max-w-[440px] rounded-2xl bg-white dark:bg-slate-950 p-6 shadow-2xl border border-border">
            <div className="flex items-center justify-between border-b border-border pb-3 mb-4">
              <h2 className="font-heading text-xl font-bold">Generate Audit Pack</h2>
              <button
                type="button"
                onClick={() => setGenerateOpen(false)}
                className="rounded-lg p-1 text-muted hover:bg-slate-100 dark:hover:bg-white/5"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-4">
              <div className="grid gap-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted">Region Slug</label>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full rounded-xl border border-border bg-slate-50 dark:bg-white/5 px-4 py-2.5 text-sm outline-none"
                >
                  <option value="Nagpur Urban">Nagpur Urban Area</option>
                  <option value="Bengaluru Development">Bengaluru Dev Zone</option>
                  <option value="Pune Growth Center">Pune Growth Area</option>
                </select>
              </div>

              <div className="grid gap-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted">Aquisition Year</label>
                <select
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="w-full rounded-xl border border-border bg-slate-50 dark:bg-white/5 px-4 py-2.5 text-sm outline-none"
                >
                  <option value="2024">2024 (Latest)</option>
                  <option value="2023">2023</option>
                  <option value="2022">2022</option>
                </select>
              </div>

              <div className="grid gap-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted">Classifier Engine</label>
                <select
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="w-full rounded-xl border border-border bg-slate-50 dark:bg-white/5 px-4 py-2.5 text-sm outline-none"
                >
                  <option value="Random Forest">Random Forest (Fast Classifier)</option>
                  <option value="U-Net">U-Net Segmentation model</option>
                  <option value="DeepLabV3+">DeepLabV3+ (Semantic segmentation)</option>
                </select>
              </div>

              <div className="border-t border-border pt-4 mt-6 flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setGenerateOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={generateMutation.isLoading}>
                  {generateMutation.isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin mr-1.5" />
                      Generating...
                    </>
                  ) : (
                    "Create Report"
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
