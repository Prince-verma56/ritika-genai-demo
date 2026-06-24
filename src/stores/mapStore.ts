import { create } from "zustand";
import type { BaseLayer } from "../types/domain";

type Tool = "none" | "draw" | "measure" | "inspect";

interface MapStore {
  center: [number, number];
  zoom: number;
  baseLayer: BaseLayer;
  activeTool: Tool;
  splitView: boolean;
  timeYear: number;
  flyTo: (center: [number, number], zoom?: number) => void;
  setBaseLayer: (baseLayer: BaseLayer) => void;
  setTool: (activeTool: Tool) => void;
  toggleSplitView: () => void;
  setTimeYear: (year: number) => void;
}

export const useMapStore = create<MapStore>((set) => ({
  center: [22.9734, 78.6569],
  zoom: 5,
  baseLayer: "Satellite",
  activeTool: "inspect",
  splitView: false,
  timeYear: 2024,
  flyTo: (center, zoom = 11) => set({ center, zoom }),
  setBaseLayer: (baseLayer) => set({ baseLayer }),
  setTool: (activeTool) => set({ activeTool }),
  toggleSplitView: () => set((state) => ({ splitView: !state.splitView })),
  setTimeYear: (timeYear) => set({ timeYear })
}));
