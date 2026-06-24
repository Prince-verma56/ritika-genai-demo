# GeoVision AI - Current Architecture

## 1. Routing
Routing is handled centrally in `src/App.tsx` using `react-router-dom`. It utilizes a simple `Routes` mapping with a basic `AuthGuard` for protected routes (`/dashboard`, `/projects`, `/reports`, `/settings`, `/profile`).

## 2. State Management (Zustand)
The application relies heavily on Zustand, with 11 distinct stores. While functional, the stores are globally accessible and not modularized by feature, increasing coupling.
- `mapStore.ts`: Map UI state (center, zoom, baseLayer, splitView).
- `regionStore.ts`: Selected region and temporal variables (year, season).
- `authStore.ts`: User authentication state.
- `themeStore.ts`: Dark/Light mode toggle.

## 3. Data Fetching & Services
- Custom hooks (`useLayers.ts`, `useRegions.ts`) wrap service calls.
- API logic is separated into the `src/services/` directory using Axios.

## 4. Map Implementation
- The mapping engine is `react-leaflet`.
- `LeafletMap.tsx` is a monolithic component handling tile layers, synchronizers, pixel inspectors, and controls.
- Controls are floating absolute UI elements layered on top of the map container.

## 5. Component Hierarchy
- **Pages**: Top-level containers (e.g., `Dashboard.tsx`).
- **Layouts**: Currently implicit within Pages or `App.tsx` (Navbar conditionally rendered).
- **UI Components**: A mix of custom shared components (`Button`, `Card`, `Skeleton`) and ShadCN UI components inside `ui/`.

## 6. Styling
- Managed via TailwindCSS (`styles.css` and `tailwind.config.ts`).
- Uses `class-variance-authority` and `tailwind-merge` for component variant management (`utils/cn.ts`).
- Currently employs a generic light/dark theme toggle rather than a cohesive "Mission Control" aesthetic.
