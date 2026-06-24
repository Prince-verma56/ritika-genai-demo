import { ArrowRight, BarChart3, Brain, Download, Layers3, MapPinned, Radar, ShieldCheck, type LucideIcon, Satellite, ChevronRight, Activity, Database } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/shared/Button";
import { Badge } from "@/components/shared/Badge";
import SlideTextButton from "../components/kokonutui/slide-text-button";

const features: Array<[string, LucideIcon, string]> = [
  ["Land Monitoring", MapPinned, "Track land cover, vegetation, and environmental changes."],
  ["Urban Intelligence", Brain, "Monitor urban expansion and infrastructure growth."],
  ["Disaster Management", ShieldCheck, "Detect floods, fires, and natural disasters in near real-time."],
  ["Change Detection", Layers3, "Compare areas over time and detect critical changes."],
  ["AI Model Studio", Database, "Build, train, and deploy custom geospatial AI models."],
  ["Decision Analytics", Activity, "Turn raw pixels into executive-level dashboard metrics."]
];

import { Globe3D, GlobeMarker } from "../components/ui/3d-globe";

const sampleMarkers: GlobeMarker[] = [
  { lat: 40.7128, lng: -74.006, src: "https://assets.aceternity.com/avatars/1.webp", label: "New York" },
  { lat: 51.5074, lng: -0.1278, src: "https://assets.aceternity.com/avatars/2.webp", label: "London" },
  { lat: 35.6762, lng: 139.6503, src: "https://assets.aceternity.com/avatars/3.webp", label: "Tokyo" },
  { lat: -33.8688, lng: 151.2093, src: "https://assets.aceternity.com/avatars/4.webp", label: "Sydney" },
  { lat: 48.8566, lng: 2.3522, src: "https://assets.aceternity.com/avatars/5.webp", label: "Paris" },
  { lat: 28.6139, lng: 77.209, src: "https://assets.aceternity.com/avatars/6.webp", label: "New Delhi" },
  { lat: 55.7558, lng: 37.6173, src: "https://assets.aceternity.com/avatars/7.webp", label: "Moscow" },
  { lat: -22.9068, lng: -43.1729, src: "https://assets.aceternity.com/avatars/8.webp", label: "Rio de Janeiro" },
  { lat: 31.2304, lng: 121.4737, src: "https://assets.aceternity.com/avatars/9.webp", label: "Shanghai" },
  { lat: 25.2048, lng: 55.2708, src: "https://assets.aceternity.com/avatars/10.webp", label: "Dubai" }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 24 }
  }
};

export function Landing() {
  return (
    <div className="bg-[#020617] min-h-screen text-slate-50 overflow-hidden selection:bg-blue-500/30 font-sans">

      <main className="relative z-10 flex flex-col w-full">

        {/* HERO SECTION WRAPPER */}
        <div className="relative w-full lg:h-screen min-h-screen flex items-center overflow-hidden pt-[72px]">

          {/* LAYER 1: Background Video (Scoped to Hero) */}
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="absolute inset-0 w-full h-full object-cover z-0 opacity-40 mix-blend-screen pointer-events-none"
          >
            <source src="/videos/Landingvideo1.mp4" type="video/mp4" />
          </video>

          {/* LAYER 2: Gradients to darken/blend the image */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            {/* Dark overlay to ensure text readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/80 via-[#020617]/30 to-[#020617]" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#020617]/90 via-[#020617]/40 to-transparent" />

            {/* Ambient Glow behind content */}
            <div className="absolute top-1/4 -left-32 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[100px]" />

            {/* Ambient Glow behind 3D Model - REDUCED BLUR */}
            <div className="absolute top-1/2 right-10 w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-[40px] -translate-y-1/2" />
          </div>

          {/* HERO SECTION CONTENT */}
          <section className="relative z-10 flex flex-col lg:flex-row items-center px-6 lg:px-20 mx-auto w-full max-w-[1800px] h-full py-10 lg:py-0">

            {/* LAYER 3: Main Content (Left 45%) */}
            <motion.div
              className="w-full lg:w-[45%] max-w-[700px] z-20 pb-10"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-[10px] font-bold uppercase tracking-widest mb-6 shadow-[0_0_15px_rgba(16,185,129,0.15)]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400"></span>
                </span>
                AI Powered Geointelligence
              </motion.div>

              <motion.h1 variants={itemVariants} className="font-heading text-4xl md:text-5xl lg:text-[72px] font-bold leading-[1.1] tracking-tight text-white">
                Earth Intelligence <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">for a Smarter Future</span>
              </motion.h1>

              <motion.p variants={itemVariants} className="mt-4 md:mt-6 text-base md:text-lg text-slate-300 max-w-[500px] leading-relaxed">
                Leverage satellite imagery, AI models, and advanced analytics to monitor land, detect changes, and make data-driven decisions with confidence.
              </motion.p>

              <motion.div variants={itemVariants} className="mt-8 md:mt-10 flex flex-wrap items-center gap-4">
                <SlideTextButton
                  text="Launch Dashboard"
                  hoverText="Enter Platform →"
                  href="/dashboard"
                  variant="primary"
                />
                <SlideTextButton
                  text="View Live Demo"
                  hoverText="See It In Action"
                  href="/login"
                  variant="outline"
                />
              </motion.div>

              {/* Statistics */}
              <motion.div variants={itemVariants} className="mt-12 md:mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-slate-800/60 pt-8 lg:pr-10">
                {[
                  ["7", "Regions", MapPinned],
                  ["1.2M+", "Satellite Images", Layers3],
                  ["94.2%", "Model Accuracy", Activity],
                  ["7+", "AI Models", Brain]
                ].map(([value, label, Icon]: any) => (
                  <div key={label} className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-emerald-400" />
                      <div className="font-heading text-xl md:text-2xl font-bold text-white">{value}</div>
                    </div>
                    <div className="text-[10px] md:text-[11px] text-slate-400 font-medium whitespace-nowrap">{label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* LAYER 4: 3D Model Showcase Area (Right 55%) */}
            {/* To shift the globe UP or DOWN on the Y-axis, adjust the lg:top-[-5%] or add a -translate-y value below */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
              className="w-full h-[50vh] min-h-[400px] lg:h-auto lg:absolute lg:right-[-10%] lg:top-[-5%] lg:bottom-[-20%] lg:w-[65%] -translate-y-12 lg:-translate-y-24 pointer-events-auto z-10 flex items-center justify-center"
            >
              <Globe3D
                className="w-[120%] h-[120%] sm:w-[100%] sm:h-[100%]"
                markers={[]} // <-- Removed the avatar markers by passing an empty array
                config={{

                  atmosphereColor: "#4C75F2",
                  atmosphereIntensity: 25,
                  bumpScale: 5,
                  autoRotateSpeed: 1.3,
                  

                  // 👇 ADD THESE TWO LINES TO MANAGE LIGHTING:
                  ambientIntensity: 2.2,     // Controls the base "glow in the dark" lighting (0 to 1)
                  pointLightIntensity: 4.5   // Controls the main "Sun" directional light brightness
                }}
              />
            </motion.div>
          </section>
        </div>

        {/* FEATURES GRID SECTION - SECOND SECTION */}
        <section className="relative z-30 mx-auto w-full max-w-[1800px] px-6 lg:px-20 py-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-heading font-bold text-white mb-4">Comprehensive Geospatial Capabilities</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Everything you need to extract actionable insights from satellite imagery, packaged into a single intuitive platform.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map(([title, Icon, copy]) => (
              <div key={title} className="group relative overflow-hidden rounded-2xl bg-[#0B1121]/80 border border-slate-800/60 backdrop-blur-xl p-8 transition-all duration-300 hover:-translate-y-1 hover:bg-[#0f172a]/90 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] cursor-pointer">
                {/* Shiny hover effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full" />

                <div className="h-12 w-12 rounded-xl bg-slate-800/80 border border-slate-700/50 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-blue-500/30 transition-all">
                  <Icon className="h-6 w-6 text-blue-400" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-white mb-3">{title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-6">{copy}</p>
                <div className="mt-auto flex items-center text-[13px] font-semibold text-blue-400 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0">
                  <ArrowRight className="h-4 w-4 mr-1.5" /> Learn more
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* TRUSTED BY LOGOS */}
        <section className="relative z-30 pb-20 px-6">
          <div className="mx-auto max-w-[1400px] text-center bg-[#0B1121]/50 border border-slate-800/30 rounded-2xl py-10 backdrop-blur-sm">
            <h4 className="text-xs font-bold tracking-[0.2em] text-slate-500 uppercase mb-8">Trusted by Researchers, Governments & Enterprises</h4>
            <div className="flex flex-wrap items-center justify-center gap-12 lg:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
              <span className="font-heading text-2xl font-bold tracking-tight text-white">ISRO</span>
              <span className="font-heading text-2xl font-bold tracking-tight text-white">NASA</span>
              <span className="font-heading text-2xl font-bold tracking-tight text-white">ESRI</span>
              <span className="font-heading text-2xl font-bold tracking-tight text-white">AIRBUS</span>
              <span className="font-heading text-2xl font-bold tracking-tight text-white">PLANET</span>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
