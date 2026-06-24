# GeoVision AI - Folder Structure

The target architectural layout implements a Feature-Sliced Design to maintain scalability.

```
src/
├── app/                  # Application core
│   ├── router/           # React Router configuration
│   ├── providers/        # Global context providers (Theme, Store contexts if any)
│   ├── layouts/          # Global layouts (e.g., MainLayout, AuthLayout)
│   └── config/           # App-wide configurations and constants
│
├── components/           # Shared and global UI components
│   ├── ui/               # ShadCN primitive components
│   ├── layout/           # Reusable layout shells (Sidebar, Navbar)
│   ├── earth/            # 3D Earth (react-three-fiber, drei)
│   ├── map/              # 2D Map (react-leaflet)
│   ├── analytics/        # Shared analytic panels
│   ├── charts/           # Reusable Recharts wrappers
│   ├── reports/          # Report generators
│   ├── dashboard/        # Dashboard specific composition widgets
│   └── shared/           # Common components (Cards, Buttons, Guards)
│
├── features/             # Domain-specific modules
│   ├── auth/             # Login, Registration, JWT management
│   ├── regions/          # Region selection and management
│   ├── layers/           # Map layers and temporal controls
│   ├── models/           # AI Model selection and execution
│   ├── predictions/      # Inference results and visualization
│   ├── reports/          # Report generation domain logic
│   ├── projects/         # Workspace and project management
│   └── settings/         # User and app settings
│
├── hooks/                # Generic custom hooks (non-domain specific)
│
├── services/             # Core API wrappers and integrations
│   ├── api/              # Axios instance and interceptors
│   ├── auth/             
│   ├── geo/              
│   ├── prediction/       
│   └── reports/          
│
├── store/                # Global generic stores (or aggregated slices)
│
├── lib/                  # Third-party wrappers and core utilities (e.g., utils.ts)
│
├── types/                # Global TypeScript declarations
│
├── constants/            # Global enums and static variables
│
├── assets/               # Images, icons, and static assets
│
├── pages/                # Route entry components (composing features)
│
└── styles/               # Global CSS (Tailwind entry, custom animations)
```
