import { useMemo, useState } from "react";
import { CircleMarker, MapContainer, Marker, Popup, Rectangle, TileLayer, useMap, useMapEvents } from "react-leaflet";
import L from "leaflet";
import { Crosshair, LocateFixed, Maximize2, MousePointer2, RefreshCw, Ruler, SquarePen, SplitSquareHorizontal, Upload, Plus, Minus, type LucideIcon } from "lucide-react";
import { useMapStore } from "../../stores/mapStore";
import { useRegionStore } from "../../stores/regionStore";
import type { BaseLayer } from "../../types/domain";

const tileLayers: Record<BaseLayer, string> = {
  Satellite: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
  Terrain: "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
  Street: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
};

const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

function MapSynchronizer() {
  const center = useMapStore((state) => state.center);
  const zoom = useMapStore((state) => state.zoom);
  const map = useMap();
  map.flyTo(center, zoom, { duration: 0.8 });
  return null;
}

function PixelInspector() {
  const [point, setPoint] = useState<[number, number] | null>(null);
  useMapEvents({
    click(event) {
      setPoint([event.latlng.lat, event.latlng.lng]);
    }
  });
  return point ? (
    <CircleMarker center={point} radius={7} pathOptions={{ color: "#14B8A6" }}>
      <Popup>
        <div className="space-y-1 text-sm">
          <strong>Pixel Inspector</strong>
          <div>LULC: Built-up / Urban</div>
          <div>Confidence: 92.4%</div>
          <div>NDVI: 0.42 • NDWI: 0.18</div>
          <div>B4 0.21 • B8 0.49</div>
        </div>
      </Popup>
    </CircleMarker>
  ) : null;
}

function MapControls() {
  const map = useMap();
  const selectedRegion = useRegionStore((state) => state.selectedRegion);
  const year = useRegionStore((state) => state.year);
  const season = useRegionStore((state) => state.season);
  const baseLayer = useMapStore((state) => state.baseLayer);
  const setBaseLayer = useMapStore((state) => state.setBaseLayer);
  const splitView = useMapStore((state) => state.splitView);
  const toggleSplitView = useMapStore((state) => state.toggleSplitView);
  const [activeTool, setActiveTool] = useState<string | null>(null);

  const tools = [
    { id: "zoom-in", icon: Plus, tooltip: "Zoom In", action: () => map.zoomIn() },
    { id: "zoom-out", icon: Minus, tooltip: "Zoom Out", action: () => map.zoomOut() },
    { id: "locate", icon: LocateFixed, tooltip: "Locate Me", action: () => {
      map.locate({ setView: true, maxZoom: 16 });
    }},
    { id: "fullscreen", icon: Maximize2, tooltip: "Toggle Fullscreen", action: () => {
      const el = map.getContainer();
      if (!document.fullscreenElement) {
        el.requestFullscreen().catch(err => console.log(err));
      } else {
        document.exitFullscreen();
      }
    }},
    { id: "draw", icon: SquarePen, tooltip: "Draw Area" },
    { id: "measure", icon: Ruler, tooltip: "Measure Distance" },
    { id: "inspect", icon: MousePointer2, tooltip: "Pixel Inspector" }
  ];

  return (
    <>
      {/* Top-Left Region Info Pill */}
      <div 
        className="absolute left-4 top-4 z-[500] flex items-center gap-2 pointer-events-auto select-none"
        onMouseDown={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 rounded-xl bg-white/95 dark:bg-background/95 px-3.5 py-2 text-xs font-semibold border border-slate-200/50 dark:border-border/50 backdrop-blur-md shadow-md">
          <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-foreground">{selectedRegion?.name ?? "Region"}</span>
          <span className="text-muted-foreground/50">•</span>
          <span className="text-muted-foreground">{year}</span>
          <span className="text-muted-foreground/50">•</span>
          <span className="text-muted-foreground">{season}</span>
        </div>
      </div>

      {/* Left-Side Vertical GIS Toolbar */}
      <div 
        className="absolute left-4 top-16 z-[500] flex flex-col gap-1 rounded-xl bg-white/95 dark:bg-background/95 p-1.5 shadow-lg border border-slate-200/50 dark:border-border/50 backdrop-blur-md pointer-events-auto"
        onMouseDown={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
      >
        {tools.map((t) => {
          const Icon = t.icon;
          const isActive = activeTool === t.id;
          return (
            <button
              key={t.id}
              title={t.tooltip}
              onClick={() => {
                if (t.action) {
                  t.action();
                } else {
                  setActiveTool(isActive ? null : t.id);
                }
              }}
              className={`flex h-9 w-9 items-center justify-center rounded-lg transition-all ${
                isActive 
                  ? "bg-primary text-primary-foreground shadow-md font-bold scale-[1.03]" 
                  : "hover:bg-slate-100 dark:hover:bg-white/5 text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="h-5 w-5" />
            </button>
          );
        })}
      </div>

      {/* Top-Right Map Controls / Utilities Toolbar */}
      <div 
        className="absolute right-4 top-4 z-[500] flex flex-wrap items-center gap-2 pointer-events-auto"
        onMouseDown={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Base Layer Selector */}
        <div className="flex items-center gap-1 rounded-xl bg-white/95 dark:bg-background/95 p-1 border border-slate-200/50 dark:border-border/50 backdrop-blur-md shadow-md">
          {(["Satellite", "Terrain", "Street"] as const).map((layer) => (
            <button
              key={layer}
              onClick={() => setBaseLayer(layer)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                baseLayer === layer
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "hover:bg-slate-100 dark:hover:bg-white/5 text-muted-foreground hover:text-foreground"
              }`}
            >
              {layer}
            </button>
          ))}
        </div>

        {/* Utility Action Buttons */}
        <div className="flex items-center gap-1 rounded-xl bg-white/95 dark:bg-background/95 p-1 border border-slate-200/50 dark:border-border/50 backdrop-blur-md shadow-md">
          {[
            ["Compare", SplitSquareHorizontal, toggleSplitView, splitView],
            ["Refresh", RefreshCw, () => undefined, false],
            ["Export", Upload, () => undefined, false]
          ].map(([label, Icon, action, isActive]) => {
            const IconComp = Icon as LucideIcon;
            return (
              <button
                key={label as string}
                title={label as string}
                onClick={action as () => void}
                className={`flex h-8 items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "hover:bg-slate-100 dark:hover:bg-white/5 text-muted-foreground hover:text-foreground"
                }`}
              >
                <IconComp className="h-4 w-4" />
                <span>{label as string}</span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}

export function LeafletMap() {
  const selectedRegion = useRegionStore((state) => state.selectedRegion);
  const splitView = useMapStore((state) => state.splitView);
  const timeYear = useMapStore((state) => state.timeYear);
  const setTimeYear = useMapStore((state) => state.setTimeYear);
  const baseLayer = useMapStore((state) => state.baseLayer);
  const center = selectedRegion?.center ?? useMapStore.getState().center;
  const bounds = useMemo(() => selectedRegion?.bounds ?? [[20, 74], [25, 82]] as [[number, number], [number, number]], [selectedRegion]);

  return (
    <section className="relative h-[500px] flex-1 overflow-hidden bg-surface">
      {splitView ? <div className="pointer-events-none absolute inset-y-0 left-1/2 z-[450] w-1 bg-secondary shadow-panel" /> : null}
      <MapContainer center={center} zoom={selectedRegion ? 11 : 5} scrollWheelZoom zoomControl={false} className="h-full">
        <TileLayer url={tileLayers[baseLayer]} />
        <MapSynchronizer />
        <PixelInspector />
        <MapControls />
        {selectedRegion ? (
          <>
            <Marker position={selectedRegion.center} icon={markerIcon}>
              <Popup>{selectedRegion.name}</Popup>
            </Marker>
            <Rectangle bounds={bounds} pathOptions={{ color: "#2563EB", weight: 1 }} />
          </>
        ) : null}
      </MapContainer>
      <div className="absolute bottom-0 left-0 right-0 z-[500] glass flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs">
        <div className="flex items-center gap-2"><Crosshair className="h-4 w-4 text-secondary" /> Live coordinates • EPSG:4326</div>
        <input className="w-72 accent-primary" type="range" min={2018} max={2025} value={timeYear} onChange={(event) => setTimeYear(Number(event.target.value))} />
        <span className="mono-value">{timeYear}</span>
      </div>
    </section>
  );
}
