import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, Moon, Sun, X, ArrowRight } from "lucide-react";
import { useThemeStore } from "../../stores/themeStore";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Workflow", href: "#workflow" },
  { label: "Projects", to: "/projects" },
  { label: "Reports", to: "/reports" },
];

export function MarketingNavbar() {
  const mode = useThemeStore((state) => state.mode);
  const toggle = useThemeStore((state) => state.toggle);
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header
        className="sticky top-0 z-[2000] w-full"
        style={{ padding: "12px 24px 0" }}
      >
        <div
          className="mx-auto flex h-[60px] max-w-6xl items-center justify-between rounded-2xl px-5"
          style={{
            background:
              mode === "dark"
                ? "rgba(22, 27, 34, 0.72)"
                : "rgba(255, 255, 255, 0.72)",
            backdropFilter: "saturate(180%) blur(20px)",
            WebkitBackdropFilter: "saturate(180%) blur(20px)",
            border:
              mode === "dark"
                ? "1px solid rgba(255,255,255,0.08)"
                : "1px solid rgba(0,0,0,0.06)",
            boxShadow:
              mode === "dark"
                ? "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)"
                : "0 8px 32px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.8)",
          }}
        >
          {/* Logo */}
          <Link to="/" className="group flex items-center gap-2">
            <div
              className="flex h-8 w-8 items-center justify-center rounded-lg"
              style={{
                background: "linear-gradient(135deg, #2563EB, #7C3AED)",
              }}
            >
              <svg
                width="18"
                height="18"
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
              className="text-lg font-bold tracking-tight"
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

          {/* Desktop Nav Links */}
          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const isActive = link.to && location.pathname === link.to;
              const commonClasses = `
                relative px-3.5 py-2 text-[13px] font-medium rounded-lg
                transition-all duration-200 ease-out
              `;
              const colorClasses = isActive
                ? mode === "dark"
                  ? "text-white bg-white/10"
                  : "text-slate-900 bg-slate-100"
                : mode === "dark"
                  ? "text-slate-400 hover:text-white hover:bg-white/[0.06]"
                  : "text-slate-500 hover:text-slate-900 hover:bg-slate-50";

              if (link.to) {
                return (
                  <Link
                    key={link.label}
                    to={link.to}
                    className={`${commonClasses} ${colorClasses}`}
                  >
                    {link.label}
                  </Link>
                );
              }
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={`${commonClasses} ${colorClasses}`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              className="flex h-9 w-9 items-center justify-center rounded-xl transition-all duration-200"
              style={{
                background:
                  mode === "dark"
                    ? "rgba(255,255,255,0.06)"
                    : "rgba(0,0,0,0.04)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  mode === "dark"
                    ? "rgba(255,255,255,0.12)"
                    : "rgba(0,0,0,0.08)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  mode === "dark"
                    ? "rgba(255,255,255,0.06)"
                    : "rgba(0,0,0,0.04)";
              }}
            >
              {mode === "dark" ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-slate-500" />
              )}
            </button>

            {/* Launch Dashboard CTA */}
            <Link to="/dashboard" className="hidden md:block">
              <button
                className="group flex items-center gap-2 rounded-xl px-4 py-2 text-[13px] font-semibold text-white transition-all duration-300 hover:shadow-lg"
                style={{
                  background: "linear-gradient(135deg, #2563EB, #7C3AED)",
                  boxShadow: "0 4px 14px rgba(37, 99, 235, 0.3)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.boxShadow =
                    "0 6px 20px rgba(37, 99, 235, 0.45)";
                  (e.currentTarget as HTMLButtonElement).style.transform =
                    "translateY(-1px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.boxShadow =
                    "0 4px 14px rgba(37, 99, 235, 0.3)";
                  (e.currentTarget as HTMLButtonElement).style.transform =
                    "translateY(0)";
                }}
              >
                Launch Dashboard
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </Link>

            {/* Mobile Hamburger */}
            <button
              className="flex h-9 w-9 items-center justify-center rounded-xl md:hidden"
              style={{
                background:
                  mode === "dark"
                    ? "rgba(255,255,255,0.06)"
                    : "rgba(0,0,0,0.04)",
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

        {/* Mobile Dropdown */}
        {mobileOpen && (
          <div
            className="mx-auto mt-2 max-w-6xl rounded-2xl p-3 md:hidden"
            style={{
              background:
                mode === "dark"
                  ? "rgba(22, 27, 34, 0.92)"
                  : "rgba(255, 255, 255, 0.92)",
              backdropFilter: "saturate(180%) blur(20px)",
              WebkitBackdropFilter: "saturate(180%) blur(20px)",
              border:
                mode === "dark"
                  ? "1px solid rgba(255,255,255,0.08)"
                  : "1px solid rgba(0,0,0,0.06)",
              boxShadow:
                mode === "dark"
                  ? "0 16px 48px rgba(0,0,0,0.5)"
                  : "0 16px 48px rgba(0,0,0,0.08)",
              animation: "mobileMenuIn 0.2s ease-out",
            }}
          >
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const cls = `block rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                  mode === "dark"
                    ? "text-slate-300 hover:bg-white/[0.06] hover:text-white"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`;
                if (link.to) {
                  return (
                    <Link
                      key={link.label}
                      to={link.to}
                      className={cls}
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </Link>
                  );
                }
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    className={cls}
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>
            <div className="mt-2 border-t border-border pt-3">
              <Link to="/dashboard" onClick={() => setMobileOpen(false)}>
                <button
                  className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white"
                  style={{
                    background: "linear-gradient(135deg, #2563EB, #7C3AED)",
                  }}
                >
                  Launch Dashboard
                  <ArrowRight className="h-4 w-4" />
                </button>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Keyframe for mobile menu animation */}
      <style>{`
        @keyframes mobileMenuIn {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
}
