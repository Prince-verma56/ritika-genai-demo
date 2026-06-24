# GeoVision AI - Refactor Plan & Migration Strategy

## 1. Migration Plan

The refactor will be executed incrementally to prevent breaking changes.
- **Phase 1 (Preparation)**: Create the new target directory structure (`src/app`, `src/features`, `src/components/layout`, etc.) without moving existing files.
- **Phase 2 (Foundation)**: Move configurations, types, and generic utilities into `src/config`, `src/types`, and `src/lib`. Update paths.
- **Phase 3 (UI & Design System)**: Apply the new Color System and Typography. Move generic UI components to `src/components/ui` and `src/components/shared`.
- **Phase 4 (Feature Slicing)**: Incrementally extract domain-specific logic (Hooks, Services, Stores) into their respective `src/features/[feature]/` modules.
- **Phase 5 (Routing & App Layer)**: Refactor `App.tsx` into `src/app/` logic.
- **Phase 6 (Cleanup)**: Remove old directories.

## 2. Safe Refactor Checklist

- [ ] Create new folder structure.
- [ ] Implement new Tailwind config (Color System, Typography, Backgrounds).
- [ ] Migrate primitive UI components (ShadCN, wrappers).
- [ ] Update import paths using absolute aliases (`@/components`, `@/features`).
- [ ] Migrate `Auth` feature.
- [ ] Migrate `Regions` feature.
- [ ] Migrate `Map` and `Earth` components.
- [ ] Migrate `Dashboard` layout and feature.
- [ ] Run linter and type-checker after every move.
- [ ] Verify functionality (Routing, Map Interaction, State Management) after each major domain migration.

## 3. Files to Move (Categorized)

**To Features (`src/features/`):**
- `src/stores/authStore.ts` -> `src/features/auth/store.ts`
- `src/services/auth.ts` -> `src/features/auth/api.ts`
- `src/components/shared/AuthGuard.tsx` -> `src/features/auth/components/AuthGuard.tsx`
- `src/stores/regionStore.ts` -> `src/features/regions/store.ts`
- `src/hooks/useRegions.ts` -> `src/features/regions/hooks.ts`
- *And similarly for layers, models, projects, reports, settings.*

**To App Layer (`src/app/`):**
- `src/App.tsx` -> `src/app/router/AppRouter.tsx`
- `src/main.tsx` -> `src/app/index.tsx`

**To Components (`src/components/`):**
- `src/components/Map/*` -> `src/components/map/`
- *Create* `src/components/earth/` for future 3D.
- `src/components/Navbar/*`, `src/components/Sidebar/*`, `src/components/RightPanel/*`, `src/components/BottomPanel/*` -> `src/components/layout/` and `src/components/dashboard/`.

## 4. Files to Remain Untouched (Temporary)
- `package.json`, `vite.config.ts`, `tsconfig.json` (except for path alias additions if not already perfect).
- External assets (if any in `public/`).

## 5. Potential Breaking Changes
- **Import Paths**: Deep relative imports will break during the move. We will utilize `@/` aliases to mitigate this.
- **Zustand Store Access**: Refactoring global stores into feature-based stores might require updating components that consume multiple domain states simultaneously.
- **CSS Specificity**: Introducing the new Design System (deep space theme) might conflict with hardcoded light mode classes (`bg-slate-50`). We will need to enforce the dark theme explicitly.
