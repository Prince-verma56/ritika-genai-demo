import { useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "react-query";
import { Sliders, Map, Bell, Key, Save, Loader2 } from "lucide-react";
import { Card } from "../components/shared/Card";
import { Button } from "../components/shared/Button";
import { Skeleton } from "../components/shared/Skeleton";
import { fetchSettings, updateSettings, SettingsData } from "../services/settings";
import { useThemeStore } from "../stores/themeStore";
import { useToastStore } from "../stores/toastStore";

export function Settings() {
  const queryClient = useQueryClient();
  const addToast = useToastStore((state) => state.addToast);
  const globalTheme = useThemeStore((state) => state.mode);
  const setGlobalTheme = useThemeStore((state) => state.setMode);

  const [activeTab, setActiveTab] = useState<"general" | "map" | "notifications" | "api">("general");

  // Form State
  const [theme, setTheme] = useState("dark");
  const [notifications, setNotifications] = useState(true);
  const [defaultRegion, setDefaultRegion] = useState("nagpur");
  const [defaultBaseLayer, setDefaultBaseLayer] = useState("Satellite");
  const [coordinateFormat, setCoordinateFormat] = useState("DD");
  const [measurementUnits, setMeasurementUnits] = useState("metric");
  const [geeKey, setGeeKey] = useState("");
  const [mlServiceKey, setMlServiceKey] = useState("");

  const { data, isLoading } = useQuery(["settings"], fetchSettings, {
    onSuccess: (settings) => {
      setTheme(settings.theme);
      setNotifications(settings.notifications);
      setDefaultRegion(settings.defaultRegion);
      setDefaultBaseLayer(settings.defaultBaseLayer);
      setCoordinateFormat(settings.coordinateFormat);
      setMeasurementUnits(settings.measurementUnits);
      setGeeKey(settings.apiKeys?.gee ?? "");
      setMlServiceKey(settings.apiKeys?.mlService ?? "");
    }
  });

  const saveMutation = useMutation((updated: Partial<SettingsData>) => updateSettings(updated), {
    onSuccess: (newSettings) => {
      queryClient.setQueryData(["settings"], newSettings);
      // Sync global theme store with saved setting
      if (newSettings.theme === "dark" || newSettings.theme === "light") {
        setGlobalTheme(newSettings.theme);
      }
      addToast("Settings saved successfully!", "success");
    },
    onError: () => {
      addToast("Failed to save settings.", "error");
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveMutation.mutate({
      theme,
      notifications,
      defaultRegion,
      defaultBaseLayer,
      coordinateFormat,
      measurementUnits,
      apiKeys: {
        gee: geeKey,
        mlService: mlServiceKey
      }
    });
  };

  const tabs = [
    { id: "general", label: "General & Theme", icon: Sliders },
    { id: "map", label: "Map & GIS", icon: Map },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "api", label: "API Integrations", icon: Key }
  ] as const;

  return (
    <div>
      <main className="mx-auto max-w-6xl px-6 py-10">
        <div>
          <h1 className="font-heading text-4xl">Settings</h1>
          <p className="text-muted text-sm mt-1">Configure and manage workspace settings and API credentials.</p>
        </div>

        {isLoading ? (
          <div className="mt-8 grid gap-6 md:grid-cols-[240px_1fr]">
            <Skeleton className="h-48" />
            <Skeleton className="h-96" />
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-[240px_1fr] items-start">
            {/* Sidebar Tabs */}
            <div className="flex md:flex-col overflow-x-auto md:overflow-x-visible gap-1 pb-2 md:pb-0 border-b md:border-b-0 border-border">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-medium transition-all shrink-0 md:shrink-1 ${
                      isActive
                        ? "bg-primary text-white shadow-md shadow-primary/20"
                        : "text-muted hover:bg-slate-100 dark:hover:bg-white/5"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Config Content Panel */}
            <form onSubmit={handleSubmit}>
              <Card className="p-6">
                {activeTab === "general" && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold">General & Theme Settings</h3>
                      <p className="text-xs text-muted">Customize your UI interface preferences.</p>
                    </div>

                    <div className="space-y-4">
                      {/* Theme Radio Selector */}
                      <div className="space-y-2">
                        <label className="text-xs font-semibold uppercase tracking-wider text-muted">Theme</label>
                        <div className="grid grid-cols-2 gap-4 max-w-md">
                          {[
                            { id: "light", name: "Light Mode", desc: "Default clean style" },
                            { id: "dark", name: "Dark Mode", desc: "Premium developer visual style" }
                          ].map((t) => (
                            <label
                              key={t.id}
                              className={`flex flex-col p-4 rounded-xl border cursor-pointer transition-all ${
                                theme === t.id
                                  ? "border-primary bg-primary/5 text-primary"
                                  : "border-border hover:bg-slate-50 dark:hover:bg-white/5 text-slate-700 dark:text-slate-300"
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-sm font-semibold">{t.name}</span>
                                <input
                                  type="radio"
                                  name="theme"
                                  value={t.id}
                                  checked={theme === t.id}
                                  onChange={(e) => setTheme(e.target.value)}
                                  className="accent-primary"
                                />
                              </div>
                              <span className="text-[11px] text-muted mt-1">{t.desc}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      {/* Coordinates Format */}
                      <div className="grid gap-2 max-w-md">
                        <label className="text-xs font-semibold uppercase tracking-wider text-muted">Coordinate Format</label>
                        <select
                          value={coordinateFormat}
                          onChange={(e) => setCoordinateFormat(e.target.value)}
                          className="w-full rounded-xl border border-border bg-slate-100 dark:bg-white/5 px-4 py-2.5 text-sm outline-none"
                        >
                          <option value="DD">Decimal Degrees (e.g. 21.1458, 79.0882)</option>
                          <option value="DMS">Degrees, Minutes, Seconds (e.g. 21°8'44" N)</option>
                        </select>
                      </div>

                      {/* Measurement Units */}
                      <div className="grid gap-2 max-w-md">
                        <label className="text-xs font-semibold uppercase tracking-wider text-muted">Measurement Units</label>
                        <select
                          value={measurementUnits}
                          onChange={(e) => setMeasurementUnits(e.target.value)}
                          className="w-full rounded-xl border border-border bg-slate-100 dark:bg-white/5 px-4 py-2.5 text-sm outline-none"
                        >
                          <option value="metric">Metric (Meters, Kilometers, Hectares)</option>
                          <option value="imperial">Imperial (Feet, Miles, Acres)</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "map" && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold">Map & GIS Preferences</h3>
                      <p className="text-xs text-muted">Set up defaults for spatial visualization dashboard.</p>
                    </div>

                    <div className="space-y-4">
                      {/* Default Region */}
                      <div className="grid gap-2 max-w-md">
                        <label className="text-xs font-semibold uppercase tracking-wider text-muted">Default Startup Region</label>
                        <select
                          value={defaultRegion}
                          onChange={(e) => setDefaultRegion(e.target.value)}
                          className="w-full rounded-xl border border-border bg-slate-100 dark:bg-white/5 px-4 py-2.5 text-sm outline-none"
                        >
                          <option value="nagpur">Nagpur Urban Area</option>
                          <option value="bengaluru">Bengaluru Development</option>
                          <option value="pune">Pune Growth Center</option>
                        </select>
                      </div>

                      {/* Default Base Layer */}
                      <div className="grid gap-2 max-w-md">
                        <label className="text-xs font-semibold uppercase tracking-wider text-muted">Default Base Layer</label>
                        <select
                          value={defaultBaseLayer}
                          onChange={(e) => setDefaultBaseLayer(e.target.value)}
                          className="w-full rounded-xl border border-border bg-slate-100 dark:bg-white/5 px-4 py-2.5 text-sm outline-none"
                        >
                          <option value="Satellite">Satellite Imagery (High-Resolution)</option>
                          <option value="Terrain">Topographic Terrain Map</option>
                          <option value="Streets">OpenStreetMap Navigation</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "notifications" && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold">Notifications Center Settings</h3>
                      <p className="text-xs text-muted">Manage system alert channels and dispatch triggers.</p>
                    </div>

                    <div className="space-y-4">
                      <label className="flex items-start gap-3 p-4 rounded-xl border border-border hover:bg-slate-50 dark:hover:bg-white/5 cursor-pointer max-w-xl transition-all">
                        <input
                          type="checkbox"
                          checked={notifications}
                          onChange={(e) => setNotifications(e.target.checked)}
                          className="accent-primary mt-1"
                        />
                        <div>
                          <span className="text-sm font-semibold block">Email Alerts</span>
                          <span className="text-xs text-muted block mt-0.5">
                            Send dispatch alerts when urban classification reports and model jobs complete.
                          </span>
                        </div>
                      </label>
                    </div>
                  </div>
                )}

                {activeTab === "api" && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold">API Integrations</h3>
                      <p className="text-xs text-muted">Securely manage credentials for third-party mapping services.</p>
                    </div>

                    <div className="space-y-4 max-w-xl">
                      {/* GEE Key */}
                      <div className="grid gap-2">
                        <label className="text-xs font-semibold uppercase tracking-wider text-muted">Google Earth Engine Key</label>
                        <input
                          type="password"
                          placeholder="Enter GEE Service Account JWT or Key"
                          value={geeKey}
                          onChange={(e) => setGeeKey(e.target.value)}
                          className="w-full rounded-xl border border-border bg-slate-100 dark:bg-white/5 px-4 py-2.5 text-sm outline-none"
                        />
                        <p className="text-[10px] text-muted">Requires authorization to read sentinel-2 public image buckets.</p>
                      </div>

                      {/* ML Service Key */}
                      <div className="grid gap-2">
                        <label className="text-xs font-semibold uppercase tracking-wider text-muted">ML Classification Service Key</label>
                        <input
                          type="password"
                          placeholder="Enter AI Service API Token"
                          value={mlServiceKey}
                          onChange={(e) => setMlServiceKey(e.target.value)}
                          className="w-full rounded-xl border border-border bg-slate-100 dark:bg-white/5 px-4 py-2.5 text-sm outline-none"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Footer Save Button */}
                <div className="mt-8 border-t border-border pt-5 flex justify-end">
                  <Button type="submit" disabled={saveMutation.isLoading}>
                    {saveMutation.isLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin mr-1.5" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="h-4 w-4 mr-1.5" />
                        Save Changes
                      </>
                    )}
                  </Button>
                </div>
              </Card>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
