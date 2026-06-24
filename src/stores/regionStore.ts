import { create } from "zustand";
import type { Region, Season } from "../types/domain";

interface RegionStore {
  regions: Region[];
  selectedRegion: Region | null;
  year: number;
  season: Season;
  setRegions: (regions: Region[]) => void;
  selectRegion: (region: Region) => void;
  setYear: (year: number) => void;
  setSeason: (season: Season) => void;
}

export const useRegionStore = create<RegionStore>((set) => ({
  regions: [],
  selectedRegion: null,
  year: 2024,
  season: "Annual",
  setRegions: (regions) => set((state) => ({
    regions,
    selectedRegion: state.selectedRegion ?? regions[0] ?? null
  })),
  selectRegion: (selectedRegion) => set({ selectedRegion }),
  setYear: (year) => set({ year }),
  setSeason: (season) => set({ season })
}));
