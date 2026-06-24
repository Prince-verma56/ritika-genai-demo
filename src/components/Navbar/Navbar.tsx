import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Bell,
  Globe,
  Home,
  LayoutDashboard,
  FolderKanban,
  FileBarChart,
  Settings,
  UserCircle,
  Moon,
  Sun,
  Menu,
  X,
  Plus,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  Info,
  ArrowRight
} from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "react-query";
import { fetchNotifications, markNotificationAsRead } from "../../services/notifications";
import { useThemeStore } from "../../stores/themeStore";
import { useUiStore } from "../../stores/uiStore";
import { useToastStore } from "../../stores/toastStore";
import SlideTextButton from "../kokonutui/slide-text-button";

const navLinks = [
  { label: "Home", to: "/", icon: Home },
  { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
  { label: "Projects", to: "/projects", icon: FolderKanban },
  { label: "Reports", to: "/reports", icon: FileBarChart },
  { label: "Settings", to: "/settings", icon: Settings },
];

export function Navbar() {
  const mode = useThemeStore((state) => state.mode);
  const toggle = useThemeStore((state) => state.toggle);
  const setProjectModalOpen = useUiStore((state) => state.setProjectModalOpen);
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const queryClient = useQueryClient();
  const addToast = useToastStore((state) => state.addToast);

  const { data: notifications = [] } = useQuery(["notifications"], fetchNotifications);
  const unread = notifications.filter((n) => !n.isRead).length;

  const markReadMutation = useMutation((id: string) => markNotificationAsRead(id), {
    onSuccess: (updated) => {
      queryClient.setQueryData<any[]>(["notifications"], (old) => {
        if (!old) return [];
        return old.map((n) => (n.id === updated.id ? { ...n, isRead: true } : n));
      });
      addToast("Notification marked as read", "success");
    },
    onError: () => {
      addToast("Failed to update notification", "error");
    }
  });

  const markAllReadMutation = useMutation(
    async () => {
      const unreadNotifications = notifications.filter(n => !n.isRead);
      await Promise.all(unreadNotifications.map(n => markNotificationAsRead(n.id)));
    },
    {
      onSuccess: () => {
        queryClient.setQueryData<any[]>(["notifications"], (old) => {
          if (!old) return [];
          return old.map((n) => ({ ...n, isRead: true }));
        });
        addToast("All notifications marked as read", "success");
      },
      onError: () => {
        addToast("Failed to mark all as read", "error");
      }
    }
  );

  const isDark = mode === "dark";


  const isLanding = location.pathname === "/";

  return (
    <>
      <header
        className={`top-0 z-[2000] w-full ${isLanding ? "absolute" : "sticky"}`}
        style={{
          background: isLanding ? "transparent" : isDark
            ? "rgba(13, 17, 23, 0.82)"
            : "rgba(255, 255, 255, 0.82)",
          backdropFilter: isLanding ? "none" : "saturate(180%) blur(20px)",
          WebkitBackdropFilter: isLanding ? "none" : "saturate(180%) blur(20px)",
          borderBottom: isLanding ? "none" : isDark
            ? "1px solid rgba(255,255,255,0.06)"
            : "1px solid rgba(0,0,0,0.06)",
        }}
      >
        <div className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between px-6 lg:px-12">
          {/* ── Left: Logo ── */}
          <Link to="/" className="flex items-center gap-3">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-xl shadow-[0_0_15px_rgba(37,99,235,0.3)]"
              style={{
                background: "linear-gradient(135deg, #3B82F6, #6366F1)",
              }}
            >
              <Globe className="h-[20px] w-[20px] text-white" strokeWidth={2.5} />
            </div>
            <span
              className="text-[20px] font-bold tracking-tight"
              style={{ fontFamily: "'Space Grotesk', 'Inter', sans-serif" }}
            >
              <span style={{ color: isLanding || isDark ? "#f8fafc" : "#0f172a" }}>Geo</span>
              <span
                style={{
                  background: "linear-gradient(135deg, #60A5FA, #818CF8)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Vision AI
              </span>
            </span>
          </Link>

          {/* ── Center: Nav Links (desktop) ── */}
          <nav className="hidden items-center gap-6 lg:flex">
            {isLanding ? (
              // LANDING PAGE LINKS
              ["Platform", "Solutions", "Technology", "Regions", "Resources", "Pricing"].map((label) => (
                <a
                  key={label}
                  href={`#${label.toLowerCase()}`}
                  className="text-[13px] font-medium text-slate-300 hover:text-white transition-colors"
                >
                  {label} {['Platform', 'Solutions', 'Resources'].includes(label) && <span className="text-[10px] ml-0.5 opacity-50">▼</span>}
                </a>
              ))
            ) : (
              // DASHBOARD LINKS
              navLinks.map((link) => {
                const isActive = location.pathname === link.to;
                const Icon = link.icon;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="relative flex items-center gap-1.5 rounded-lg px-3 py-[7px] text-[13px] font-medium transition-all duration-200"
                    style={{
                      color: isActive
                        ? isDark ? "#f8fafc" : "#0f172a"
                        : isDark ? "#8b949e" : "#64748b",
                      background: isActive
                        ? isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)"
                        : "transparent",
                    }}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {link.label}
                    {isActive && (
                      <span
                        className="absolute bottom-0 left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full"
                        style={{ background: "linear-gradient(90deg, #2563EB, #7C3AED)" }}
                      />
                    )}
                  </Link>
                );
              })
            )}
          </nav>

          {/* ── Right: Actions ── */}
          <div className="flex items-center gap-3">
            {isLanding ? (
              // LANDING PAGE ACTIONS
              <div className="hidden lg:flex items-center gap-3">
                <SlideTextButton
                  text="Launch Dashboard"
                  hoverText="Enter Platform →"
                  href="/dashboard"
                  variant="primary"
                  className="h-10 px-5 md:min-w-[180px] text-[13px]"
                />
                <SlideTextButton
                  text="Sign In"
                  hoverText="Login Now"
                  href="/login"
                  variant="outline"
                  className="h-10 px-5 md:min-w-[120px] text-[13px]"
                />
              </div>
            ) : (
              // DASHBOARD ACTIONS
              <>
                <button
                  onClick={() => setProjectModalOpen(true)}
                  className="hidden items-center gap-1.5 rounded-lg px-3 text-[13px] font-semibold text-white transition-all duration-200 md:inline-flex h-[32px]"
                  style={{ background: "linear-gradient(135deg, #2563EB, #7C3AED)" }}
                >
                  <Plus className="h-3.5 w-3.5" /> New
                </button>
                <div className="mx-1.5 hidden h-4 md:block w-px bg-white/10" />
                <button aria-label="Notifications" className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 text-slate-400">
                  <Bell className="h-4 w-4" />
                </button>
                <button onClick={toggle} className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 text-slate-400">
                  {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
                </button>
                <Link to="/profile" className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 text-slate-400">
                  <UserCircle className="h-[18px] w-[18px]" />
                </Link>
              </>
            )}

            {/* Mobile Hamburger */}
            <button
              className="flex h-8 w-8 items-center justify-center rounded-lg lg:hidden bg-white/5"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="h-4 w-4 text-white" /> : <Menu className="h-4 w-4 text-white" />}
            </button>
          </div>
        </div>

        {/* ── Mobile Dropdown ── */}
        {mobileOpen && (
          <div
            className="border-t px-3 pb-3 pt-1 md:hidden"
            style={{
              borderColor: isDark
                ? "rgba(255,255,255,0.06)"
                : "rgba(0,0,0,0.06)",
              animation: "navSlideDown 0.2s ease-out",
            }}
          >
            <nav className="flex flex-col gap-0.5">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.to;
                const Icon = link.icon;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-[14px] font-medium transition-all"
                    style={{
                      color: isActive
                        ? isDark
                          ? "#f8fafc"
                          : "#0f172a"
                        : isDark
                          ? "#8b949e"
                          : "#64748b",
                      background: isActive
                        ? isDark
                          ? "rgba(255,255,255,0.08)"
                          : "rgba(0,0,0,0.05)"
                        : "transparent",
                    }}
                    onClick={() => setMobileOpen(false)}
                  >
                    <Icon className="h-4 w-4" />
                    {link.label}
                  </Link>
                );
              })}
              <Link
                to="/profile"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-[14px] font-medium transition-all"
                style={{
                  color:
                    location.pathname === "/profile"
                      ? isDark
                        ? "#f8fafc"
                        : "#0f172a"
                      : isDark
                        ? "#8b949e"
                        : "#64748b",
                  background:
                    location.pathname === "/profile"
                      ? isDark
                        ? "rgba(255,255,255,0.08)"
                        : "rgba(0,0,0,0.05)"
                      : "transparent",
                }}
                onClick={() => setMobileOpen(false)}
              >
                <UserCircle className="h-4 w-4" />
                Profile
              </Link>
            </nav>
            <div className="mt-2 border-t pt-3" style={{ borderColor: isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)" }}>
              <button
                className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white"
                style={{
                  background: "linear-gradient(135deg, #2563EB, #7C3AED)",
                }}
                onClick={() => {
                  setProjectModalOpen(true);
                  setMobileOpen(false);
                }}
              >
                <Plus className="h-4 w-4" />
                New Project
              </button>
            </div>
          </div>
        )}
      </header>

      <style>{`
        @keyframes navSlideDown {
          from { opacity: 0; transform: translateY(-4px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
}
