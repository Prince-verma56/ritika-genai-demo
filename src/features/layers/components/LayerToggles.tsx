import { Layers, CheckCircle2 } from "lucide-react";
import { useLayerStore } from '@/features/layers/store';
import { Badge } from "@/components/shared/Badge";
import { cn } from "@/utils/cn";

export function LayerToggles() {
  const layers = useLayerStore((state) => state.layers);
  const toggleLayer = useLayerStore((state) => state.toggleLayer);
  const setOpacity = useLayerStore((state) => state.setOpacity);

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">Layers</h3>
        <Layers className="h-5 w-5 text-muted" />
      </div>
      <div className="space-y-3">
        {layers.map((layer) => (
          <div key={layer.id} className="rounded-2xl border border-border p-3">
            <div className="flex items-center justify-between gap-3">
              <button className="text-left text-sm font-semibold" onClick={() => toggleLayer(layer.id)}>{layer.name}</button>
              <Badge tone={layer.visible ? "green" : "slate"}>{layer.visible ? "ON" : "OFF"}</Badge>
            </div>
            {layer.visible && (
              <div className="mt-3 space-y-1.5">
                <div className="flex items-center justify-between text-[10px] text-muted font-bold uppercase tracking-wider">
                  <span>Opacity</span>
                  <span className="mono-value">{Math.round(layer.opacity * 100)}%</span>
                </div>
                <input
                  aria-label={`${layer.name} opacity`}
                  className="w-full accent-primary h-1 bg-slate-200 dark:bg-white/10 rounded-lg cursor-pointer"
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={layer.opacity}
                  onChange={(event) => setOpacity(layer.id, Number(event.target.value))}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
