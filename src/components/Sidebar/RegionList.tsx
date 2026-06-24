import { Building2, MapPin } from "lucide-react";
import type { Region } from "../../types/domain";
import { useMapStore } from "../../stores/mapStore";
import { useRegionStore } from "../../stores/regionStore";
import { formatArea } from "../../utils/formatters";

interface RegionListProps {
  regions: Region[];
}

export function RegionList({ regions }: RegionListProps) {
  const selected = useRegionStore((state) => state.selectedRegion);
  const selectRegion = useRegionStore((state) => state.selectRegion);
  const flyTo = useMapStore((state) => state.flyTo);

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">Regions</h3>
        <MapPin className="h-5 w-5 text-muted" />
      </div>
      <div className="grid gap-2">
        {regions.map((region) => (
          <button
            key={region.id}
            className={`rounded-2xl border p-3 text-left transition ${
              selected?.id === region.id ? "border-primary bg-primary/10" : "border-border hover:bg-slate-50 dark:hover:bg-white/5"
            }`}
            onClick={() => {
              selectRegion(region);
              flyTo(region.center);
            }}
          >
            <div className="flex items-center gap-2 font-semibold">
              <Building2 className="h-5 w-5 text-secondary" />
              {region.name}
            </div>
            <div className="mt-1 text-xs text-muted">{formatArea(region.area)}</div>
          </button>
        ))}
      </div>
    </section>
  );
}
