import { useState } from "react";
import { BarChart3, CloudDownload, Compass, Database, Folder, Home, Layers, Map, Menu, Settings, SlidersHorizontal, type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import type { Region } from '@/types/domain';
import { useRegionStore } from '@/features/regions/store';
import { useUiStore } from "@/stores/uiStore";
import { Button } from "@/components/shared/Button";
import { RegionList } from "@/features/regions/components/RegionList";
import { LayerToggles } from "@/features/layers/components/LayerToggles";
import { ModelPanel } from "./ModelPanel";

const items: Array<[string, LucideIcon, string]> = [
  ["Dashboard", Home, "D"],
  ["Explore", Compass, "E"],
  ["Analytics", BarChart3, "A"],
  ["Projects", Folder, "P"],
  ["Reports", CloudDownload, "R"],
  ["Downloads", Database, "X"],
  ["Models", SlidersHorizontal, "M"],
  ["Layers", Layers, "L"],
  ["AOI Manager", Map, "O"],
  ["Settings", Settings, ","]
];

export function DashboardSidebar({ regions }: { regions: Region[] }) {
  const collapsed = useUiStore((state) => state.sidebarCollapsed);
  const toggleSidebar = useUiStore((state) => state.toggleSidebar);
  const year = useRegionStore((state) => state.year);
  const season = useRegionStore((state) => state.season);
  const setYear = useRegionStore((state) => state.setYear);
  const setSeason = useRegionStore((state) => state.setSeason);
  
  const [activeTab, setActiveTab] = useState<"regions" | "layers" | "models">("regions");
  const [menuOpen, setMenuOpen] = useState(false);

  if (collapsed) {
    return (
      <aside className="w-20 hidden shrink-0 overflow-y-auto border-r border-border bg-white/95 dark:bg-surface/80 p-4 transition-all lg:block">
        <div className="mb-6 flex justify-center">
          <Button variant="ghost" onClick={toggleSidebar}><Menu className="h-5 w-5" /></Button>
        </div>
        <nav className="flex flex-col gap-3 items-center">
          {items.map(([label, Icon]) => {
            let toPath = "#";
            if (label === "Dashboard") toPath = "/dashboard";
            if (label === "Projects") toPath = "/projects";
            if (label === "Reports") toPath = "/reports";
            if (label === "Settings") toPath = "/settings";

            return (
              <Link 
                key={String(label)} 
                to={toPath}
                title={label}
                onClick={(e) => {
                  if (label === "Models") {
                    e.preventDefault();
                    toggleSidebar();
                    setActiveTab("models");
                  } else if (label === "Layers") {
                    e.preventDefault();
                    toggleSidebar();
                    setActiveTab("layers");
                  } else if (label === "Explore") {
                    e.preventDefault();
                    toggleSidebar();
                    setActiveTab("regions");
                  } else if (label === "Dashboard") {
                    setActiveTab("regions");
                  } else if (toPath === "#") {
                    e.preventDefault();
                    alert(`${label} feature is coming soon in the production version!`);
                  }
                }}
                className="flex h-10 w-10 items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 border border-transparent hover:border-slate-200 dark:hover:border-border/20 transition-all"
              >
                <Icon className="h-5 w-5 text-muted hover:text-foreground" />
              </Link>
            );
          })}
        </nav>
      </aside>
    );
  }

  return (
    <aside className="w-80 hidden shrink-0 overflow-y-auto border-r border-border bg-white/95 dark:bg-surface/80 p-4 transition-all lg:block">
      {/* Sidebar Top Header */}
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm font-semibold text-muted">Command Center</span>
        <Button variant="ghost" onClick={toggleSidebar}><Menu className="h-5 w-5" /></Button>
      </div>

      {/* Collapsible Navigation Grid */}
      <div className="mb-4">
        <button 
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex w-full items-center justify-between rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/5 px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-muted hover:text-slate-900 dark:hover:text-foreground transition-all border border-slate-200/50 dark:border-border/10"
        >
          <span className="flex items-center gap-2">
            <SlidersHorizontal className="h-3.5 w-3.5 text-primary" />
            <span>Navigation Menu</span>
          </span>
          <span className="text-[10px] text-muted-foreground">{menuOpen ? "▲" : "▼"}</span>
        </button>
        
        {menuOpen && (
          <nav className="grid grid-cols-2 gap-2 mt-2 p-1.5 bg-slate-100/50 dark:bg-background/40 rounded-xl border border-slate-200 dark:border-border/20">
            {items.map(([label, Icon]) => {
              let toPath = "#";
              if (label === "Dashboard") toPath = "/dashboard";
              if (label === "Projects") toPath = "/projects";
              if (label === "Reports") toPath = "/reports";
              if (label === "Settings") toPath = "/settings";

              return (
                <Link 
                  key={String(label)} 
                  to={toPath}
                  onClick={(e) => {
                    if (label === "Models") {
                      e.preventDefault();
                      setActiveTab("models");
                      setMenuOpen(false);
                    } else if (label === "Layers") {
                      e.preventDefault();
                      setActiveTab("layers");
                      setMenuOpen(false);
                    } else if (label === "Explore") {
                      e.preventDefault();
                      setActiveTab("regions");
                      setMenuOpen(false);
                    } else if (label === "Dashboard") {
                      setActiveTab("regions");
                      setMenuOpen(false);
                    } else if (toPath === "#") {
                      e.preventDefault();
                      alert(`${label} feature is coming soon in the production version!`);
                    }
                  }}
                  className="flex flex-col items-center justify-center rounded-xl p-2 text-center text-[11px] hover:bg-slate-100 dark:hover:bg-white/5 border border-slate-200/50 dark:border-border/10 bg-slate-100/50 dark:bg-background/20 transition-all hover:scale-[1.02]"
                >
                  <Icon className="h-4.5 w-4.5 text-muted mb-1" />
                  <span className="font-semibold text-foreground/90">{label}</span>
                </Link>
              );
            })}
          </nav>
        )}
      </div>

      {/* Active Tab System */}
      <div className="flex border-b border-border mb-4">
        {[
          { id: "regions", label: "Regions" },
          { id: "layers", label: "Layers" },
          { id: "models", label: "Models" }
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id as any)}
            className={`flex-1 pb-2 text-xs font-bold border-b-2 transition-all ${
              activeTab === t.id
                ? "border-primary text-foreground"
                : "border-transparent text-muted hover:text-foreground"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab Panels */}
      {activeTab === "regions" && (
        <div className="space-y-4">
          <RegionList regions={regions} />
          <div>
            <span className="text-[10px] font-bold text-muted uppercase tracking-wider block mb-2">Select Year</span>
            <div className="grid grid-cols-5 gap-2">
              {[2020, 2021, 2022, 2023, 2024].map((value) => (
                <button
                  key={value}
                  className={`rounded-xl py-2 text-xs font-semibold transition-all ${
                    year === value ? "bg-primary text-white shadow-sm" : "bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 dark:text-foreground"
                  }`}
                  onClick={() => setYear(value)}
                >
                  {value}
                </button>
              ))}
            </div>
          </div>
          <div>
            <span className="text-[10px] font-bold text-muted uppercase tracking-wider block mb-2">Select Season</span>
            <div className="grid grid-cols-3 gap-2">
              {(["Kharif", "Rabi", "Annual"] as const).map((value) => (
                <button
                  key={value}
                  className={`rounded-xl py-2 text-xs font-semibold transition-all ${
                    season === value ? "bg-secondary text-slate-950 shadow-sm" : "bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 dark:text-foreground"
                  }`}
                  onClick={() => setSeason(value)}
                >
                  {value}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      {activeTab === "layers" && <LayerToggles />}
      {activeTab === "models" && <ModelPanel />}
    </aside>
  );
}
