import { create } from "zustand";
import { persist } from "zustand/middleware";

type ThemeMode = "dark" | "light";

interface ThemeStore {
  mode: ThemeMode;
  toggle: () => void;
  setMode: (mode: ThemeMode) => void;
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      mode: "dark",
      toggle: () => set((state) => ({ mode: state.mode === "dark" ? "light" : "dark" })),
      setMode: (mode) => set({ mode }),
    }),
    {
      name: "geovision-theme",
    }
  )
);


