import { useEffect } from "react";
import { DashboardSidebar } from "../components/Sidebar/DashboardSidebar";
import { LeafletMap } from '@/components/map/LeafletMap';
import { AnalyticsPanel } from "../components/RightPanel/AnalyticsPanel";
import { DashboardBottomPanel } from "../components/BottomPanel/DashboardBottomPanel";
import { ConfusionMatrix } from "../components/Modals/ConfusionMatrix";
import { Skeleton } from "../components/shared/Skeleton";
import { useLayers } from '@/features/layers/hooks/useLayers';
import { useRegions } from '@/features/regions/hooks/useRegions';
import { useRegionStore } from '@/features/regions/store';

export function Dashboard() {
  const { data: regions = [], isLoading } = useRegions();
  const selectedRegion = useRegionStore((state) => state.selectedRegion);
  const year = useRegionStore((state) => state.year);
  useLayers(selectedRegion?.slug, year);

  useEffect(() => {
    document.title = "GeoVision Dashboard";
  }, []);

  return (
    <div className="flex h-screen flex-col bg-background overflow-hidden">
      {isLoading ? (
        <div className="grid flex-1 place-items-center p-6"><Skeleton className="h-[70vh] w-full" /></div>
      ) : (
        <div className="flex flex-1 overflow-hidden">
          <DashboardSidebar regions={regions} />
          <main className="flex-1 overflow-y-auto p-6 space-y-6">
            <div className="grid gap-6 xl:grid-cols-[1fr_360px] items-start">
              <LeafletMap />
              <AnalyticsPanel region={selectedRegion} />
            </div>
            <DashboardBottomPanel region={selectedRegion} />
          </main>
          <ConfusionMatrix />
        </div>
      )}
    </div>
  );
}
