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
  Info
} from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "react-query";
import { fetchNotifications, markNotificationAsRead } from "../../services/notifications";
import { useThemeStore } from "../../stores/themeStore";
import { useUiStore } from "../../stores/uiStore";
import { useToastStore } from "../../stores/toastStore";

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


  return (
    <>
      <header
        className="sticky top-0 z-[2000] w-full"
        style={{
          background: isDark
            ? "rgba(13, 17, 23, 0.82)"
            : "rgba(255, 255, 255, 0.82)",
          backdropFilter: "saturate(180%) blur(20px)",
          WebkitBackdropFilter: "saturate(180%) blur(20px)",
          borderBottom: isDark
            ? "1px solid rgba(255,255,255,0.06)"
            : "1px solid rgba(0,0,0,0.06)",
        }}
      >
        <div className="mx-auto flex h-[56px] max-w-[1440px] items-center justify-between px-4 lg:px-6">
          {/* ── Left: Logo ── */}
          <Link to="/" className="flex items-center gap-2.5">
            <div
              className="flex h-8 w-8 items-center justify-center rounded-lg"
              style={{
                background: "linear-gradient(135deg, #2563EB, #7C3AED)",
              }}
            >
              <Globe className="h-[18px] w-[18px] text-white" strokeWidth={2.2} />
            </div>
            <span
              className="text-[17px] font-bold tracking-tight"
              style={{ fontFamily: "'Space Grotesk', 'Inter', sans-serif" }}
            >
              <span style={{ color: isDark ? "#f8fafc" : "#0f172a" }}>Geo</span>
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

          {/* ── Center: Nav Links (desktop) ── */}
          <nav className="hidden items-center gap-0.5 md:flex">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.to;
              const Icon = link.icon;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className="relative flex items-center gap-1.5 rounded-lg px-3 py-[7px] text-[13px] font-medium transition-all duration-200"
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
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLAnchorElement).style.color = isDark
                        ? "#e5e7eb"
                        : "#1e293b";
                      (e.currentTarget as HTMLAnchorElement).style.background = isDark
                        ? "rgba(255,255,255,0.05)"
                        : "rgba(0,0,0,0.03)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLAnchorElement).style.color = isDark
                        ? "#8b949e"
                        : "#64748b";
                      (e.currentTarget as HTMLAnchorElement).style.background =
                        "transparent";
                    }
                  }}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {link.label}
                  {/* Active indicator dot */}
                  {isActive && (
                    <span
                      className="absolute bottom-0 left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full"
                      style={{
                        background: "linear-gradient(90deg, #2563EB, #7C3AED)",
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* ── Right: Actions ── */}
          <div className="flex items-center gap-1">
            {/* New Project */}
            <button
              onClick={() => setProjectModalOpen(true)}
              className="hidden items-center gap-1.5 rounded-lg px-3 text-[13px] font-semibold text-white transition-all duration-200 md:inline-flex"
              style={{
                height: "32px",
                background: "linear-gradient(135deg, #2563EB, #7C3AED)",
                boxShadow: "0 2px 8px rgba(37, 99, 235, 0.25)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow =
                  "0 4px 16px rgba(37, 99, 235, 0.4)";
                (e.currentTarget as HTMLButtonElement).style.transform =
                  "translateY(-0.5px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow =
                  "0 2px 8px rgba(37, 99, 235, 0.25)";
                (e.currentTarget as HTMLButtonElement).style.transform =
                  "translateY(0)";
              }}
            >
              <Plus className="h-3.5 w-3.5" />
              New
            </button>

            {/* Separator */}
            <div
              className="mx-1.5 hidden h-4 md:block"
              style={{
                width: "1px",
                background: isDark
                  ? "rgba(255,255,255,0.08)"
                  : "rgba(0,0,0,0.08)",
              }}
            />

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="relative flex h-8 w-8 items-center justify-center rounded-lg transition-all duration-200"
                style={{
                  background: isDark
                    ? "rgba(255,255,255,0.04)"
                    : "rgba(0,0,0,0.03)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = isDark
                    ? "rgba(255,255,255,0.10)"
                    : "rgba(0,0,0,0.06)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = isDark
                    ? "rgba(255,255,255,0.04)"
                    : "rgba(0,0,0,0.03)";
                }}
                aria-label="Notifications"
              >
                <Bell
                  className="h-4 w-4"
                  style={{ color: isDark ? "#8b949e" : "#64748b" }}
                />
                {unread > 0 && (
                  <span
                    className="absolute flex items-center justify-center rounded-full text-[9px] font-bold text-white"
                    style={{
                      top: "3px",
                      right: "3px",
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

              {notificationsOpen && (
                <>
                  <div className="fixed inset-0 z-[2090]" onClick={() => setNotificationsOpen(false)} />
                  <div
                    className="absolute right-0 mt-2 w-80 rounded-xl border shadow-xl p-2 z-[2100] transition-all duration-200"
                    style={{
                      background: isDark ? "rgba(18, 24, 38, 0.95)" : "rgba(255, 255, 255, 0.95)",
                      backdropFilter: "blur(12px)",
                      borderColor: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)",
                      color: isDark ? "#f8fafc" : "#0f172a",
                    }}
                  >
                    <div className="flex items-center justify-between px-3 py-2 border-b mb-2 text-slate-800 dark:text-slate-200" style={{ borderColor: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)" }}>
                      <span className="text-xs font-semibold">Notifications</span>
                      {unread > 0 && (
                        <button
                          onClick={() => {
                            markAllReadMutation.mutate();
                          }}
                          className="text-[10px] text-blue-500 hover:text-blue-600 font-medium"
                        >
                          Mark all read
                        </button>
                      )}
                    </div>
                    <div className="max-h-64 overflow-y-auto space-y-1">
                      {notifications.length === 0 ? (
                        <div className="text-center py-6 text-xs text-muted">No notifications</div>
                      ) : (
                        notifications.map((n) => {
                          let ItemIcon = Info;
                          let iconColor = "text-blue-500 bg-blue-500/10";
                          if (n.type === "success") {
                            ItemIcon = CheckCircle2;
                            iconColor = "text-emerald-500 bg-emerald-500/10";
                          } else if (n.type === "warning") {
                            ItemIcon = AlertTriangle;
                            iconColor = "text-amber-500 bg-amber-500/10";
                          } else if (n.type === "error") {
                            ItemIcon = AlertCircle;
                            iconColor = "text-rose-500 bg-rose-500/10";
                          }
                          return (
                            <button
                              key={n.id}
                              onClick={() => {
                                if (!n.isRead) {
                                  markReadMutation.mutate(n.id);
                                }
                              }}
                              className={`flex w-full items-start gap-2.5 p-2 rounded-lg text-left transition-colors ${!n.isRead ? 'hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer text-slate-900 dark:text-slate-100' : 'opacity-60 cursor-default text-slate-600 dark:text-slate-400'}`}
                              disabled={n.isRead}
                            >
                              <div className={`p-1.5 rounded-lg shrink-0 ${iconColor}`}>
                                <ItemIcon className="h-3.5 w-3.5" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className={`text-[11px] leading-normal ${!n.isRead ? 'font-semibold' : 'font-normal'}`}>
                                  {n.message}
                                </p>
                                <span className="text-[9px] text-muted block mt-0.5">
                                  {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                              </div>
                              {!n.isRead && (
                                <span className="h-1.5 w-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                              )}
                            </button>
                          );
                        })
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>


            {/* Theme Toggle */}
            <button
              onClick={toggle}
              className="flex h-8 w-8 items-center justify-center rounded-lg transition-all duration-200"
              style={{
                background: isDark
                  ? "rgba(255,255,255,0.04)"
                  : "rgba(0,0,0,0.03)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = isDark
                  ? "rgba(255,255,255,0.10)"
                  : "rgba(0,0,0,0.06)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = isDark
                  ? "rgba(255,255,255,0.04)"
                  : "rgba(0,0,0,0.03)";
              }}
              aria-label="Toggle theme"
            >
              {isDark ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4" style={{ color: "#64748b" }} />
              )}
            </button>

            {/* Profile */}
            <Link
              to="/profile"
              className="flex h-8 w-8 items-center justify-center rounded-lg transition-all duration-200"
              style={{
                background:
                  location.pathname === "/profile"
                    ? isDark
                      ? "rgba(255,255,255,0.10)"
                      : "rgba(0,0,0,0.06)"
                    : isDark
                      ? "rgba(255,255,255,0.04)"
                      : "rgba(0,0,0,0.03)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = isDark
                  ? "rgba(255,255,255,0.12)"
                  : "rgba(0,0,0,0.08)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background =
                  location.pathname === "/profile"
                    ? isDark
                      ? "rgba(255,255,255,0.10)"
                      : "rgba(0,0,0,0.06)"
                    : isDark
                      ? "rgba(255,255,255,0.04)"
                      : "rgba(0,0,0,0.03)";
              }}
              aria-label="Profile"
            >
              <UserCircle
                className="h-[18px] w-[18px]"
                style={{
                  color:
                    location.pathname === "/profile"
                      ? isDark
                        ? "#f8fafc"
                        : "#0f172a"
                      : isDark
                        ? "#8b949e"
                        : "#64748b",
                }}
              />
            </Link>

            {/* Mobile Hamburger */}
            <button
              className="flex h-8 w-8 items-center justify-center rounded-lg md:hidden"
              style={{
                background: isDark
                  ? "rgba(255,255,255,0.04)"
                  : "rgba(0,0,0,0.03)",
              }}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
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
