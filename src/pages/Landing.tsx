import { ArrowRight, BarChart3, Brain, Download, Layers3, MapPinned, Radar, ShieldCheck, type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { EarthVisual } from "../components/Map/EarthVisual";
import { Button } from "../components/shared/Button";
import { Card } from "../components/shared/Card";
import { Badge } from "../components/shared/Badge";

const features: Array<[string, LucideIcon, string]> = [
  ["City AOI", MapPinned, "Region-first geospatial workspaces."],
  ["Mock ML", Brain, "Plug-in-ready prediction contracts."],
  ["Layer Studio", Layers3, "Satellite, vector, and index overlays."],
  ["Charts", BarChart3, "Decision-grade city metrics."],
  ["Reports", Download, "PDF, CSV, GeoJSON, GeoTIFF flows."],
  ["Secure API", ShieldCheck, "JWT-backed REST architecture."]
];

export function Landing() {
  return (
    <div>
      <main>
        <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2 lg:px-10">
          <div className="flex flex-col justify-center">
            <Badge tone="teal">GeoAI for Indian cities</Badge>
            <h1 className="mt-6 font-heading text-5xl font-bold leading-tight lg:text-[56px]">Operational geospatial intelligence, without the friction.</h1>
            <p className="mt-5 max-w-xl text-xl text-muted">Analyze land cover, urban expansion, flood signals, and spectral indices from a dashboard built for real teams.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/dashboard"><Button>Launch Dashboard <ArrowRight className="h-5 w-5" /></Button></Link>
              <Link to="/login"><Button variant="outline">View Demo</Button></Link>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-4">
              {[["7", "Cities"], ["2020-24", "Series"], ["94%", "Accuracy"]].map(([value, label]) => (
                <div key={label}><div className="font-heading text-3xl">{value}</div><div className="text-sm text-muted">{label}</div></div>
              ))}
            </div>
          </div>
          <EarthVisual />
        </section>
        <section className="border-y border-border py-6">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-8 px-6 text-sm font-semibold text-muted">
            {["React", "Leaflet", "MongoDB", "Express", "Mongoose", "Recharts", "Zustand"].map((tech) => <span key={tech}>{tech}</span>)}
          </div>
        </section>
        <section id="features" className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-4 md:grid-cols-3">
            {features.map(([title, Icon, copy]) => (
              <Card key={title} className="min-h-40">
                <Icon className="h-6 w-6 text-secondary" />
                <h3 className="mt-6 font-heading text-xl">{title}</h3>
                <p className="mt-2 text-sm text-muted">{copy}</p>
              </Card>
            ))}
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-6 pb-20">
          <div className="overflow-hidden rounded-card border border-border bg-card shadow-panel">
            <div className="grid h-[460px] grid-cols-[280px_1fr_320px]">
              <div className="border-r border-border p-5"><Radar className="h-6 w-6 text-secondary" /><div className="mt-6 space-y-3">{["Haridwar", "Nagpur", "Varanasi", "Katihar"].map((city) => <div key={city} className="rounded-2xl bg-slate-50 dark:bg-white/5 p-4">{city}</div>)}</div></div>
              <div className="relative bg-slate-900"><div className="absolute inset-10 rounded-full border border-secondary/30" /><div className="absolute left-1/3 top-1/3 h-24 w-32 rounded-full bg-success/30" /><div className="absolute bottom-24 right-28 h-28 w-44 rounded-full bg-primary/30" /></div>
              <div className="border-l border-border p-5"><h3 className="font-heading text-xl">Nagpur</h3><div className="mt-6 space-y-4">{["Urban 31%", "Forest 22%", "Water 9%"].map((stat) => <div key={stat} className="rounded-2xl bg-slate-50 dark:bg-white/5 p-4 mono-value">{stat}</div>)}</div></div>
            </div>
          </div>
        </section>
        <section id="workflow" className="mx-auto grid max-w-5xl gap-4 px-6 pb-20 md:grid-cols-3">
          {["Select Region", "Analyze", "Export Report"].map((step, index) => <Card key={step}><div className="mono-value text-secondary">0{index + 1}</div><h3 className="mt-6 font-heading text-2xl">{step}</h3></Card>)}
        </section>
        <section className="px-6 pb-20 text-center">
          <h2 className="font-heading text-4xl">Start with the dashboard.</h2>
          <div className="mt-6 flex justify-center gap-3"><Link to="/dashboard"><Button>Launch Dashboard</Button></Link><Link to="/reports"><Button variant="outline">View Reports</Button></Link></div>
        </section>
      </main>
      <footer className="border-t border-border px-6 py-8 text-center text-sm text-muted">GeoVision AI Portal © 2026</footer>
    </div>
  );
}
