import { FormEvent, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { X } from "lucide-react";
import { useUiStore } from "../../stores/uiStore";
import { createProject } from "../../services/projects";
import { fetchRegions } from "../../services/regions";
import { Button } from "../shared/Button";
import { Card } from "../shared/Card";

export function CreateProjectModal() {
  const open = useUiStore((state) => state.projectModalOpen);
  const setOpen = useUiStore((state) => state.setProjectModalOpen);
  const queryClient = useQueryClient();

  const { data: regions = [] } = useQuery(["regions"], fetchRegions);

  const [name, setName] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("");
  const [year, setYear] = useState(2024);
  const [season, setSeason] = useState<"Kharif" | "Rabi" | "Annual">("Annual");

  const mutation = useMutation(createProject, {
    onSuccess: () => {
      queryClient.invalidateQueries(["projects"]);
      setName("");
      setSelectedRegion("");
      setYear(2024);
      setSeason("Annual");
      setOpen(false);
    }
  });

  if (!open) {
    return null;
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!name.trim() || !selectedRegion) return;

    mutation.mutate({
      name: name.trim(),
      region: selectedRegion,
      year,
      season,
      thumbnail: "",
      isFavorite: false
    });
  }

  return (
    <div className="fixed inset-0 z-[3000] grid place-items-center bg-black/60 p-4">
      <Card className="w-full max-w-[480px] p-6">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div>
            <h2 className="font-heading text-2xl">New Project</h2>
            <p className="text-sm text-muted">Create a new geospatial workspace</p>
          </div>
          <Button variant="ghost" onClick={() => setOpen(false)} aria-label="Close modal">
            <X className="h-5 w-5" />
          </Button>
        </div>

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">Project Name</label>
            <input
              required
              type="text"
              placeholder="e.g. Nagpur Urban Development Plan"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-border bg-slate-100 dark:bg-white/5 px-4 py-3 text-sm outline-none text-slate-900 dark:text-foreground placeholder-slate-400"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">Region / Area of Interest</label>
            <select
              required
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="w-full rounded-xl border border-border bg-slate-100 dark:bg-white/5 px-4 py-3 text-sm outline-none text-slate-900 dark:text-foreground"
            >
              <option value="" className="text-slate-900 dark:text-slate-900">Select Region</option>
              {regions.map((region) => (
                <option key={region.id} value={region.name} className="text-slate-900 dark:text-slate-900">
                  {region.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">Analysis Year</label>
              <select
                value={year}
                onChange={(e) => setYear(Number(e.target.value))}
                className="w-full rounded-xl border border-border bg-slate-100 dark:bg-white/5 px-4 py-3 text-sm outline-none text-slate-900 dark:text-foreground"
              >
                {[2020, 2021, 2022, 2023, 2024].map((y) => (
                  <option key={y} value={y} className="text-slate-900 dark:text-slate-900">
                    {y}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">Season</label>
              <select
                value={season}
                onChange={(e) => setSeason(e.target.value as any)}
                className="w-full rounded-xl border border-border bg-slate-100 dark:bg-white/5 px-4 py-3 text-sm outline-none text-slate-900 dark:text-foreground"
              >
                {["Kharif", "Rabi", "Annual"].map((s) => (
                  <option key={s} value={s} className="text-slate-900 dark:text-slate-900">
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-4 flex justify-end gap-3 border-t border-border mt-6">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={mutation.isLoading || !name.trim() || !selectedRegion}>
              {mutation.isLoading ? "Creating..." : "Create Project"}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
