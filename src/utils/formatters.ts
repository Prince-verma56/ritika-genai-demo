export function formatNumber(value: number) {
  return new Intl.NumberFormat("en-IN").format(value);
}

export function formatArea(value: number) {
  return `${formatNumber(value)} km²`;
}

export function formatPercent(value: number) {
  return `${value.toFixed(1)}%`;
}
