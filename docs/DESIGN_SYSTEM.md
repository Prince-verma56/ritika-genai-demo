# GeoVision AI - Design System

## 1. Core Identity
**Theme:** Earth Intelligence Platform
**Vibe:** Premium, Scientific, Futuristic, Geospatial, Aerospace, Mission Control.
*(Avoid: Basic cards, flat dashboards, template appearances, excessive rounded corners, random gradients)*

## 2. Color System
The platform uses a dark-mode first approach, tuned for high-contrast data visualization.

- **Primary Background:** `#050816`
- **Secondary Surface:** `#0B1020`
- **Card Surface:** `#111827`
- **Elevated Surface:** `#182235`
- **Primary Accent:** `#00E5FF` (Cyan/Neon)
- **Secondary Accent:** `#6D5DFD` (Purple/Blue)
- **Success:** `#00D084`
- **Warning:** `#FFB547`
- **Danger:** `#FF5F6D`
- **Text Primary:** `#F8FAFC`
- **Text Secondary:** `#94A3B8`
- **Border:** `rgba(255,255,255,0.08)`

## 3. Background System
The application background should consist of layered CSS techniques:
- **Layer 1:** Deep space gradient (radial dark blues to `#050816`).
- **Layer 2:** Noise texture overlay for a matte, premium feel.
- **Layer 3:** Subtle grid overlay (transparent borders).
- **Layer 4:** Subtle CSS animated stars (parallax).
- **Layer 5:** Atmospheric glow around key visual components (like the 3D Earth or Map).

## 4. Typography
- **Font Family:** Clean, minimal sans-serif (e.g., Geist or Inter).
- **Headings:** Bold, High Contrast.
- **Body:** Clean, Minimal.

### Scale:
- **Hero:** `72px`
- **H1:** `56px`
- **H2:** `40px`
- **H3:** `32px`
- **Body:** `16px`
- **Small:** `14px`

## 5. UI Component Guidelines (ShadCN)
We heavily utilize ShadCN but customize the CSS variables to match our precise color system. 
- **Preferred Components:** Card, Tabs, Dialog, Sheet, Hover Card, Command, Tooltip, Accordion, Data Table, Scroll Area, Resizable Panels.
- **Styling Directives:** 
  - Reduced border radius (more angular, scientific feel).
  - Use `rgba(255,255,255,0.08)` for subtle borders.
  - Interactive elements should use `Primary Accent` with subtle glows (box-shadow).
  - Background blurs (`backdrop-blur`) are encouraged for floating panels over the map.
