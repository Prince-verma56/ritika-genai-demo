import { useState } from "react";
import { Bell, Moon, Plus, Search, Sun, UserCircle, Command } from "lucide-react";
import { Link } from "react-router-dom";
import { useQuery } from "react-query";
import { fetchNotifications } from "../../services/notifications";
import { fetchRegions } from "../../services/regions";
import { useThemeStore } from "../../stores/themeStore";
import { useUiStore } from "../../stores/uiStore";
import { useRegionStore } from "../../stores/regionStore";
import { useMapStore } from "../../stores/mapStore";

export function AppNavbar() {
  const mode = useThemeStore((state) => state.mode);
  const toggle = useThemeStore((state) => state.toggle);
  const setProjectModalOpen = useUiStore((state) => state.setProjectModalOpen);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);

  const selectRegion = useRegionStore((state) => state.selectRegion);
  const flyTo = useMapStore((state) => state.flyTo);

  const { data = [] } = useQuery(["notifications"], fetchNotifications);
  const { data: regions = [] } = useQuery(["regions"], fetchRegions);
  const unread = data.filter((item) => !item.isRead).length;

  const suggestions = searchQuery.trim()
    ? regions.filter((r) => r.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  const iconBtnStyle = {
    background: mode === "dark" ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.03)",
  };

  const iconBtnHover = {
    background: mode === "dark" ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.06)",
  };

  return (
    <header
      className="sticky top-0 z-[2000] flex h-[56px] items-center gap-3 px-4"
      style={{
        background:
          mode === "dark"
            ? "rgba(13, 17, 23, 0.80)"
            : "rgba(255, 255, 255, 0.80)",
        backdropFilter: "saturate(180%) blur(20px)",
        WebkitBackdropFilter: "saturate(180%) blur(20px)",
        borderBottom:
          mode === "dark"
            ? "1px solid rgba(255,255,255,0.06)"
            : "1px solid rgba(0,0,0,0.06)",
      }}
    >
      {/* Logo */}
      <Link to="/" className="mr-1 flex items-center gap-2">
        <div
          className="flex h-7 w-7 items-center justify-center rounded-md"
          style={{ background: "linear-gradient(135deg, #2563EB, #7C3AED)" }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M2 12h20" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
          </svg>
        </div>
        <span
          className="hidden text-[15px] font-bold tracking-tight sm:inline"
          style={{
            fontFamily: "'Space Grotesk', 'Inter', sans-serif",
            color: mode === "dark" ? "#f8fafc" : "#0f172a",
          }}
        >
          Geo
          <span
            style={{
              background: "linear-gradient(135deg, #2563EB, #7C3AED)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Vision
          </span>
        </span>
      </Link>

      {/* Separator */}
      <div
        className="hidden h-5 sm:block"
        style={{
          width: "1px",
          background:
            mode === "dark"
              ? "rgba(255,255,255,0.08)"
              : "rgba(0,0,0,0.08)",
        }}
      />

      {/* Search Bar */}
      <div className="relative hidden flex-1 md:block" style={{ maxWidth: "480px" }}>
        <div
          className="flex items-center gap-2 rounded-xl px-3 transition-all duration-200"
          style={{
            height: "36px",
            background: mode === "dark" ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)",
            border: searchFocused
              ? "1px solid rgba(37, 99, 235, 0.5)"
              : mode === "dark"
                ? "1px solid rgba(255,255,255,0.06)"
                : "1px solid rgba(0,0,0,0.06)",
            boxShadow: searchFocused ? "0 0 0 3px rgba(37, 99, 235, 0.1)" : "none",
          }}
        >
          <Search
            className="h-3.5 w-3.5 flex-shrink-0"
            style={{ color: mode === "dark" ? "#6b7280" : "#9ca3af" }}
          />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => {
              setSearchFocused(false);
              setTimeout(() => setSearchQuery(""), 200);
            }}
            className="w-full bg-transparent text-[13px] outline-none placeholder:font-normal"
            style={{
              color: mode === "dark" ? "#f8fafc" : "#0f172a",
            }}
            placeholder="Search region, landmark, lat,lng…"
          />
          {!searchFocused && !searchQuery && (
            <div className="flex items-center gap-1">
              <kbd
                className="flex h-5 items-center rounded px-1.5 text-[10px] font-medium"
                style={{
                  background:
                    mode === "dark"
                      ? "rgba(255,255,255,0.08)"
                      : "rgba(0,0,0,0.06)",
                  color: mode === "dark" ? "#6b7280" : "#9ca3af",
                  border:
                    mode === "dark"
                      ? "1px solid rgba(255,255,255,0.06)"
                      : "1px solid rgba(0,0,0,0.06)",
                }}
              >
                <Command className="mr-0.5 h-2.5 w-2.5" />K
              </kbd>
            </div>
          )}
        </div>

        {/* Search Suggestions Dropdown */}
        {suggestions.length > 0 && (
          <div
            className="absolute left-0 right-0 top-full z-[3000] mt-2 rounded-xl p-1.5"
            style={{
              background:
                mode === "dark"
                  ? "rgba(22, 27, 34, 0.96)"
                  : "rgba(255, 255, 255, 0.96)",
              backdropFilter: "blur(20px)",
              border:
                mode === "dark"
                  ? "1px solid rgba(255,255,255,0.08)"
                  : "1px solid rgba(0,0,0,0.06)",
              boxShadow:
                mode === "dark"
                  ? "0 16px 48px rgba(0,0,0,0.5)"
                  : "0 16px 48px rgba(0,0,0,0.1)",
            }}
          >
            <div
              className="mb-1.5 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider"
              style={{ color: mode === "dark" ? "#6b7280" : "#9ca3af" }}
            >
              Regions
            </div>
            {suggestions.map((region) => (
              <button
                key={region.id}
                onClick={() => {
                  selectRegion(region);
                  flyTo(region.center);
                  setSearchQuery("");
                }}
                className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] transition-all duration-150"
                style={{
                  color: mode === "dark" ? "#e5e7eb" : "#374151",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background =
                    mode === "dark" ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.04)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                }}
              >
                <div
                  className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-md"
                  style={{
                    background:
                      mode === "dark"
                        ? "rgba(37, 99, 235, 0.15)"
                        : "rgba(37, 99, 235, 0.08)",
                  }}
                >
                  <Search className="h-3 w-3" style={{ color: "#2563EB" }} />
                </div>
                <span className="font-medium">{region.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Spacer */}
      <div className="flex-1 md:hidden" />

      {/* Right Actions */}
      <div className="flex items-center gap-1.5">
        {/* Notifications */}
        <button
          className="relative flex h-8 w-8 items-center justify-center rounded-lg transition-all duration-200"
          style={iconBtnStyle}
          onMouseEnter={(e) => {
            Object.assign((e.currentTarget as HTMLButtonElement).style, iconBtnHover);
          }}
          onMouseLeave={(e) => {
            Object.assign((e.currentTarget as HTMLButtonElement).style, iconBtnStyle);
          }}
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" style={{ color: mode === "dark" ? "#9ca3af" : "#6b7280" }} />
          {unread > 0 && (
            <span
              className="absolute flex items-center justify-center rounded-full text-[9px] font-bold text-white"
              style={{
                top: "4px",
                right: "4px",
                width: "14px",
                height: "14px",
                background: "linear-gradient(135deg, #EF4444, #F97316)",
                boxShadow: "0 2px 4px rgba(239, 68, 68, 0.3)",
              }}
            >
              {unread > 9 ? "9+" : unread}
            </span>
          )}
        </button>

        {/* Theme Toggle */}
        <button
          className="flex h-8 w-8 items-center justify-center rounded-lg transition-all duration-200"
          style={iconBtnStyle}
          onMouseEnter={(e) => {
            Object.assign((e.currentTarget as HTMLButtonElement).style, iconBtnHover);
          }}
          onMouseLeave={(e) => {
            Object.assign((e.currentTarget as HTMLButtonElement).style, iconBtnStyle);
          }}
          onClick={toggle}
          aria-label="Toggle theme"
        >
          {mode === "dark" ? (
            <Sun className="h-4 w-4 text-amber-400" />
          ) : (
            <Moon className="h-4 w-4" style={{ color: "#6b7280" }} />
          )}
        </button>

        {/* Separator */}
        <div
          className="mx-1 hidden h-5 sm:block"
          style={{
            width: "1px",
            background:
              mode === "dark"
                ? "rgba(255,255,255,0.06)"
                : "rgba(0,0,0,0.06)",
          }}
        />

        {/* New Project Button */}
        <button
          className="hidden items-center gap-1.5 rounded-lg px-3 text-[13px] font-semibold text-white transition-all duration-200 md:inline-flex"
          style={{
            height: "32px",
            background: "linear-gradient(135deg, #2563EB, #7C3AED)",
            boxShadow: "0 2px 8px rgba(37, 99, 235, 0.25)",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.boxShadow =
              "0 4px 14px rgba(37, 99, 235, 0.4)";
            (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-0.5px)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.boxShadow =
              "0 2px 8px rgba(37, 99, 235, 0.25)";
            (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)";
          }}
          onClick={() => setProjectModalOpen(true)}
        >
          <Plus className="h-3.5 w-3.5" />
          New Project
        </button>

        {/* Profile */}
        <Link
          to="/profile"
          className="flex h-8 w-8 items-center justify-center rounded-lg transition-all duration-200"
          style={iconBtnStyle}
          onMouseEnter={(e) => {
            Object.assign((e.currentTarget as HTMLAnchorElement).style, iconBtnHover);
          }}
          onMouseLeave={(e) => {
            Object.assign((e.currentTarget as HTMLAnchorElement).style, iconBtnStyle);
          }}
          aria-label="Profile"
        >
          <UserCircle className="h-[18px] w-[18px]" style={{ color: mode === "dark" ? "#9ca3af" : "#6b7280" }} />
        </Link>
      </div>
    </header>
  );
}
