import { motion } from "framer-motion";
import { Activity, Satellite, ShieldCheck } from "lucide-react";

export function EarthVisual() {
  return (
    <div className="relative min-h-[420px] overflow-hidden rounded-card border border-border bg-card p-8 shadow-panel">
      <motion.div
        className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-secondary/40 bg-slate-900"
        animate={{ rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute left-12 top-16 h-16 w-28 rounded-full bg-secondary/30" />
        <div className="absolute bottom-14 right-8 h-20 w-24 rounded-full bg-primary/40" />
        <div className="absolute left-24 top-28 h-24 w-16 rounded-full bg-success/30" />
      </motion.div>
      <div className="absolute inset-x-8 top-8 flex items-center justify-between">
        <span className="mono-value text-secondary">INSAT-3D • LIVE</span>
        <Satellite className="h-5 w-5 text-muted" />
      </div>
      <div className="absolute bottom-8 left-8 grid gap-3">
        <div className="glass rounded-2xl px-4 py-3">
          <div className="flex items-center gap-2 text-sm font-semibold"><Activity className="h-5 w-5 text-success" /> 94.2% accuracy</div>
        </div>
        <div className="glass rounded-2xl px-4 py-3">
          <div className="flex items-center gap-2 text-sm font-semibold"><ShieldCheck className="h-5 w-5 text-primary" /> 7 city models</div>
        </div>
      </div>
    </div>
  );
}
