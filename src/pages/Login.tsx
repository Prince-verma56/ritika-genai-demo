import { FormEvent, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { EarthVisual } from '@/components/map/EarthVisual';
import { Button } from "../components/shared/Button";
import { useAuth } from "../hooks/useAuth";
import { useAuthStore } from '@/features/auth/store';

export function Login({ mode }: { mode: "login" | "register" }) {
  const [name, setName] = useState("Demo Analyst");
  const [email, setEmail] = useState("analyst@geovision.ai");
  const [password, setPassword] = useState("password123");
  const [showGoogleChooser, setShowGoogleChooser] = useState(false);
  const [customEmail, setCustomEmail] = useState("");
  const [isGsiLoaded, setIsGsiLoaded] = useState(false);
  const navigate = useNavigate();
  const { loginMutation, registerMutation, googleLoginMutation } = useAuth();
  const isRegister = mode === "register";
  
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    if (token && user) {
      navigate("/dashboard");
    }
  }, [token, user, navigate]);

  useEffect(() => {

    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
    const hasClientId = clientId && clientId !== "your-google-client-id.apps.googleusercontent.com";
    
    const checkGsi = () => {
      if ((window as any).google?.accounts?.id && hasClientId) {
        setIsGsiLoaded(true);
        try {
          (window as any).google.accounts.id.initialize({
            client_id: clientId,
            callback: (response: any) => {
              googleLoginMutation.mutate({ token: response.credential }, {
                onSuccess: () => navigate("/dashboard")
              });
            }
          });
          setTimeout(() => {
            const container = document.getElementById("google-signin-button");
            if (container) {
              (window as any).google.accounts.id.renderButton(
                container,
                { theme: "outline", size: "large", width: 356 }
              );
            }
          }, 100);
        } catch (err) {
          console.error("GSI initialization error:", err);
        }
      }
    };

    checkGsi();
    // Add load listener as backup
    const handleLoad = () => checkGsi();
    window.addEventListener("load", handleLoad);
    return () => window.removeEventListener("load", handleLoad);
  }, [googleLoginMutation, navigate]);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (isRegister) {
      registerMutation.mutate({ name, email, password }, { onSuccess: () => navigate("/dashboard") });
      return;
    }
    loginMutation.mutate({ email, password }, { onSuccess: () => navigate("/dashboard") });
  }

  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <section className="hidden bg-background p-10 lg:block">
        <EarthVisual />
        <h1 className="mt-10 font-heading text-4xl">GeoAI workflows for city-scale decisions.</h1>
      </section>
      <section className="grid place-items-center p-6">
        <form onSubmit={onSubmit} className="panel w-full max-w-[420px] p-8">
          <Link to="/" className="font-heading text-2xl font-bold">GeoVision</Link>
          <h1 className="mt-8 font-heading text-3xl">{isRegister ? "Create account" : "Welcome back"}</h1>
          <div className="mt-6 space-y-4">
            {isRegister ? <input className="w-full rounded-xl border border-border bg-slate-100 dark:bg-white/5 px-4 py-3 outline-none" value={name} onChange={(event) => setName(event.target.value)} placeholder="Name" /> : null}
            <input className="w-full rounded-xl border border-border bg-slate-100 dark:bg-white/5 px-4 py-3 outline-none" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" />
            <input className="w-full rounded-xl border border-border bg-slate-100 dark:bg-white/5 px-4 py-3 outline-none" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Password" type="password" />
          </div>
          <div className="mt-4 flex items-center justify-between text-sm text-muted">
            <label className="flex items-center gap-2"><input type="checkbox" className="accent-primary" /> Remember me</label>
            <a href="#forgot">Forgot password?</a>
          </div>
          <Button className="mt-6 w-full" disabled={loginMutation.isLoading || registerMutation.isLoading}>{isRegister ? "Create account" : "Login"}</Button>
          <div className="my-6 flex items-center gap-3 text-xs text-muted"><span className="h-px flex-1 bg-border" /> OR <span className="h-px flex-1 bg-border" /></div>
          
          <div className="grid gap-3">
            {isGsiLoaded ? (
              <div id="google-signin-button" className="flex justify-center w-full min-h-[40px]" />
            ) : (
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowGoogleChooser(true)}
                className="w-full border border-border/60 hover:bg-slate-50 dark:hover:bg-white/5"
              >
                <svg className="h-5 w-5 mr-1" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22c-.81-2.5-3.25-4.43-6.19-4.43z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                </svg>
                Continue with Google
              </Button>
            )}
          </div>
          
          <p className="mt-6 text-center text-sm text-muted">{isRegister ? "Already onboarded?" : "New here?"} <Link className="text-secondary" to={isRegister ? "/login" : "/register"}>{isRegister ? "Login" : "Register"}</Link></p>
        </form>
      </section>

      {/* Simulated Google Account Chooser Modal */}
      {showGoogleChooser && (
        <div className="fixed inset-0 z-[4000] grid place-items-center bg-black/70 p-4">
          <div className="w-full max-w-[400px] rounded-2xl bg-white p-6 shadow-2xl text-slate-900 border border-slate-200">
            <div className="text-center">
              <svg className="mx-auto h-8 w-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22c-.81-2.5-3.25-4.43-6.19-4.43z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
              </svg>
              <h2 className="mt-3 font-heading text-xl font-bold text-slate-800">Sign in with Google</h2>
              <p className="text-xs text-slate-500 mt-1">to continue to <span className="font-bold text-slate-700">GeoVision</span></p>
            </div>

            <div className="mt-6 space-y-2">
              {[
                { name: "Demo Analyst", email: "analyst@geovision.ai", desc: "Signed in recently" },
                { name: "Lead City Planner", email: "planner@geovision.ai", desc: "" }
              ].map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  onClick={() => {
                    googleLoginMutation.mutate({ token: "mock-google-token", email: acc.email, name: acc.name }, {
                      onSuccess: () => navigate("/dashboard")
                    });
                    setShowGoogleChooser(false);
                  }}
                  className="flex w-full items-center gap-3 rounded-xl border border-slate-200 p-3 text-left hover:bg-slate-50 transition-all bg-white"
                >
                  <div className="grid h-8 w-8 place-items-center rounded-full bg-slate-100 font-bold text-slate-600 text-sm">{acc.name[0]}</div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-slate-800">{acc.name}</div>
                    <div className="text-xs text-slate-500">{acc.email}</div>
                  </div>
                  {acc.desc && <span className="text-[10px] text-slate-400 font-medium">{acc.desc}</span>}
                </button>
              ))}
            </div>

            <div className="mt-4 border-t border-slate-100 pt-4">
              <div className="text-xs font-semibold text-slate-500 mb-2">Use another account</div>
              <input
                type="email"
                placeholder="Enter custom Google email"
                value={customEmail}
                onChange={(e) => setCustomEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none text-slate-800 bg-slate-50 hover:bg-slate-100 focus:bg-white focus:border-blue-500 transition-all"
              />
              <Button
                type="button"
                onClick={() => {
                  if (!customEmail.includes("@")) return;
                  const parts = customEmail.split("@");
                  const inferredName = parts[0].split(/[._-]/).map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
                  googleLoginMutation.mutate({ token: "mock-google-token", email: customEmail, name: inferredName }, {
                    onSuccess: () => navigate("/dashboard")
                  });
                  setShowGoogleChooser(false);
                }}
                disabled={!customEmail.trim().includes("@") || googleLoginMutation.isLoading}
                className="mt-3 w-full bg-blue-600 hover:bg-blue-700 text-white text-xs py-2.5 font-bold"
              >
                {googleLoginMutation.isLoading ? "Logging in..." : "Continue"}
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setShowGoogleChooser(false)}
              className="mt-4 w-full text-center text-xs text-slate-500 hover:text-slate-800 transition-all font-semibold"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
