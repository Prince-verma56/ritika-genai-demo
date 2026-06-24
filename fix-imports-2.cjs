const fs = require('fs');
const filesToFix = [
  'src/features/auth/api.ts',
  'src/features/layers/api.ts',
  'src/features/regions/api.ts'
];
filesToFix.forEach(f => {
  if (fs.existsSync(f)) {
    let content = fs.readFileSync(f, 'utf8');
    content = content.replace(/import \{ api \} from "\.\/api";/g, 'import { api } from "@/services/api";');
    fs.writeFileSync(f, content);
  }
});

if (fs.existsSync('src/app/router/AppRouter.tsx')) {
  let appRouter = fs.readFileSync('src/app/router/AppRouter.tsx', 'utf8');
  appRouter = appRouter.replace(/from '\.\/pages/g, "from '@/pages");
  appRouter = appRouter.replace(/from '\.\/components/g, "from '@/components");
  appRouter = appRouter.replace(/from '\.\/stores/g, "from '@/stores");
  fs.writeFileSync('src/app/router/AppRouter.tsx', appRouter);
}

if (fs.existsSync('src/components/Sidebar/DashboardSidebar.tsx')) {
  let sidebar = fs.readFileSync('src/components/Sidebar/DashboardSidebar.tsx', 'utf8');
  sidebar = sidebar.replace(/from '\.\/RegionList'/g, "from '@/features/regions/components/RegionList'");
  sidebar = sidebar.replace(/from '\.\/LayerToggles'/g, "from '@/features/layers/components/LayerToggles'");
  fs.writeFileSync('src/components/Sidebar/DashboardSidebar.tsx', sidebar);
}

if (fs.existsSync('src/features/layers/components/LayerToggles.tsx')) {
  let layerToggles = fs.readFileSync('src/features/layers/components/LayerToggles.tsx', 'utf8');
  layerToggles = layerToggles.replace(/from '\.\.\/shared\/Badge'/g, "from '@/components/shared/Badge'");
  fs.writeFileSync('src/features/layers/components/LayerToggles.tsx', layerToggles);
}

if (fs.existsSync('src/features/regions/components/RegionList.tsx')) {
  let regionList = fs.readFileSync('src/features/regions/components/RegionList.tsx', 'utf8');
  regionList = regionList.replace(/from '\.\.\/\.\.\/stores\/mapStore'/g, "from '@/stores/mapStore'");
  fs.writeFileSync('src/features/regions/components/RegionList.tsx', regionList);
}

// Fix Windows case-insensitivity issue with Map folder
if (fs.existsSync('src/components/Map')) {
  try {
    fs.renameSync('src/components/Map', 'src/components/map2');
    fs.renameSync('src/components/map2', 'src/components/map');
  } catch (e) {
    console.log(e);
  }
}
