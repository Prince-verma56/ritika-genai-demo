export const lulcColors = {
  "Water Bodies": "#4FC3F7",
  "Dense Vegetation / Forest": "#66BB6A",
  "Agriculture / Cropland": "#FFF176",
  "Barren / Fallow Land": "#BCAAA4",
  "Built-up / Urban": "#EF5350",
  "Roads & Infrastructure": "#90A4AE"
} as const;

export const lulcDotClasses: Record<string, string> = {
  "Water Bodies": "bg-[#4FC3F7]",
  "Dense Vegetation / Forest": "bg-[#66BB6A]",
  "Agriculture / Cropland": "bg-[#FFF176]",
  "Barren / Fallow Land": "bg-[#BCAAA4]",
  "Built-up / Urban": "bg-[#EF5350]",
  "Roads & Infrastructure": "bg-[#90A4AE]"
};
