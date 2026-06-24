import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Dashboard } from "@/pages/Dashboard";
import { Landing } from "@/pages/Landing";
import { Login } from "@/pages/Login";
import { Register } from "@/pages/Register";
import { Projects } from "@/pages/Projects";
import { Reports } from "@/pages/Reports";
import { Settings } from "@/pages/Settings";
import { Profile } from "@/pages/Profile";
import { Navbar } from "@/components/Navbar/Navbar";
import { CreateProjectModal } from "@/components/Modals/CreateProjectModal";
import { useThemeStore } from "@/stores/themeStore";
import { AuthGuard } from '@/features/auth/components/AuthGuard';
import { ToastContainer } from "@/components/shared/ToastContainer";

const HIDE_NAVBAR_ROUTES = ["/login", "/register"];

export function App() {
  const mode = useThemeStore((state) => state.mode);
  const location = useLocation();

  useEffect(() => {
    if (mode === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [mode]);

  const showNavbar = !HIDE_NAVBAR_ROUTES.includes(location.pathname);

  return (
    <div className={mode === "dark" ? "dark" : ""}>
      <div className="min-h-screen bg-slate-50 text-slate-950 transition-colors dark:bg-background dark:text-foreground">
        {showNavbar && <Navbar />}
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login mode="login" />} />
          <Route path="/register" element={<Register />} />
          
          {/* Protected Routes */}
          <Route element={<AuthGuard />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/profile" element={<Profile />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <CreateProjectModal />
        <ToastContainer />
      </div>
    </div>
  );
}


