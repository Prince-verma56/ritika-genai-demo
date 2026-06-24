import { create } from "zustand";

interface UiStore {
  sidebarCollapsed: boolean;
  activeBottomTab: string;
  modelModalOpen: boolean;
  projectModalOpen: boolean;
  toggleSidebar: () => void;
  setBottomTab: (tab: string) => void;
  setModelModalOpen: (open: boolean) => void;
  setProjectModalOpen: (open: boolean) => void;
}

export const useUiStore = create<UiStore>((set) => ({
  sidebarCollapsed: false,
  activeBottomTab: "Overview",
  modelModalOpen: false,
  projectModalOpen: false,
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setBottomTab: (activeBottomTab) => set({ activeBottomTab }),
  setModelModalOpen: (modelModalOpen) => set({ modelModalOpen }),
  setProjectModalOpen: (projectModalOpen) => set({ projectModalOpen })
}));
