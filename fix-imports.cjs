const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(function(file) {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else {
      if (file.endsWith('.ts') || file.endsWith('.tsx')) {
        results.push(file);
      }
    }
  });
  return results;
}

const files = walk('./src');
files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  const original = content;

  // App.tsx -> AppRouter.tsx
  content = content.replace(/['"].{0,2}\/App['"]/g, "'@/app/router/AppRouter'");

  // Auth
  content = content.replace(/['"].*?\/stores\/authStore['"]/g, "'@/features/auth/store'");
  content = content.replace(/['"].*?\/services\/auth['"]/g, "'@/features/auth/api'");
  content = content.replace(/['"].*?\/components\/shared\/AuthGuard['"]/g, "'@/features/auth/components/AuthGuard'");

  // Regions
  content = content.replace(/['"].*?\/stores\/regionStore['"]/g, "'@/features/regions/store'");
  content = content.replace(/['"].*?\/hooks\/useRegions['"]/g, "'@/features/regions/hooks/useRegions'");
  content = content.replace(/['"].*?\/services\/regions['"]/g, "'@/features/regions/api'");
  content = content.replace(/['"].*?\/components\/Sidebar\/RegionList['"]/g, "'@/features/regions/components/RegionList'");

  // Layers
  content = content.replace(/['"].*?\/stores\/layerStore['"]/g, "'@/features/layers/store'");
  content = content.replace(/['"].*?\/hooks\/useLayers['"]/g, "'@/features/layers/hooks/useLayers'");
  content = content.replace(/['"].*?\/services\/layers['"]/g, "'@/features/layers/api'");
  content = content.replace(/['"].*?\/components\/Sidebar\/LayerToggles['"]/g, "'@/features/layers/components/LayerToggles'");

  // Map
  content = content.replace(/['"].*?\/components\/Map\/LeafletMap['"]/g, "'@/components/map/LeafletMap'");
  content = content.replace(/['"].*?\/components\/Map\/EarthVisual['"]/g, "'@/components/map/EarthVisual'");

  // Utils
  content = content.replace(/['"](\.\.\/)+utils\/formatters['"]/g, "'@/utils/formatters'");
  content = content.replace(/['"](\.\.\/)+utils\/cn['"]/g, "'@/utils/cn'");
  content = content.replace(/['"](\.\.\/)+utils\/lulcColors['"]/g, "'@/utils/lulcColors'");

  // Types
  content = content.replace(/['"](\.\.\/)+types\/domain['"]/g, "'@/types/domain'");

  if (content !== original) {
    fs.writeFileSync(file, content);
    console.log('Updated: ' + file);
  }
});
