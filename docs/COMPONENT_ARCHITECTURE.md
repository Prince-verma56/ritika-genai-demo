# GeoVision AI - Component Architecture

## 1. Principles
- **Smart vs. Dumb Components:** `pages` and `features` hold "Smart" components (connected to Zustand/API). `components/ui` and `components/shared` are "Dumb" components driven entirely by props.
- **Composition over Inheritance:** UI should be built by composing primitives (e.g., using ShadCN `Card` with `CardHeader`, `CardContent` instead of one monolithic `Widget` component).

## 2. Dashboard Architecture
The Dashboard is transitioning to a **Mission Control Center**.

- **Layout Structure:**
  - Uses `Resizable Panels` to manage complex layouts.
  - **Left Panel:** Navigation, Layer Controls, Model Controls, Region List.
  - **Center Area:** Primary visualization (Leaflet Map currently, transitioning to a split view or toggle with 3D EarthContainer).
  - **Right Panel:** Intelligence Panel (Analytics, Model details, active region stats).
  - **Bottom Console:** Analysis Console (Timeseries charts, data tables).

## 3. 3D Earth Preparation
To prepare for the `react-three-fiber` migration without breaking existing code, we will establish:
- `components/earth/EarthContainer.tsx`: Wrapper for the Three.js Canvas.
- `components/earth/EarthScene.tsx`: The actual 3D scene holding the sphere and lighting.
- `components/earth/EarthControls.tsx`: UI overlays specific to manipulating the 3D globe.

*Note: Initial implementation will just be wireframes or placeholders, keeping React Leaflet as the primary map engine until the 3D features are fully built.*

## 4. Landing Page Architecture
The landing page will be refactored from a simple entry point into a comprehensive platform showcase:
1. **Hero**: High-impact 3D Earth placeholder background with call-to-actions.
2. **Live Metrics**: Ticker or animated stats for global data processed.
3. **Platform Capabilities**: Grid showcasing AI, mapping, and reports.
4. **Regions Showcase**: Interactive carousel of supported global regions.
5. **AI Models**: Detailed cards explaining the prediction architectures.
6. **Change Detection**: Before/After slider implementation.
7. **Dashboard Preview**: High-fidelity mockup or interactive embed of the Mission Control.
8. **CTA**: Final push for registration.
