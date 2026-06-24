import { create } from "zustand";
import type { LayerConfig } from "../types/domain";

interface LayerStore {
  layers: LayerConfig[];
  setLayers: (layers: LayerConfig[]) => void;
  setOpacity: (id: string, opacity: number) => void;
  toggleLayer: (id: string) => void;
}

export const useLayerStore = create<LayerStore>((set) => ({
  layers: [],
  setLayers: (layers) => set({ layers }),
  setOpacity: (id, opacity) => set((state) => ({
    layers: state.layers.map((layer) => (layer.id === id ? { ...layer, opacity } : layer))
  })),
  toggleLayer: (id) => set((state) => ({
    layers: state.layers.map((layer) => (
      layer.id === id ? { ...layer, visible: !layer.visible } : layer
    ))
  }))
}));
