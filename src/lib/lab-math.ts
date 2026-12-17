export function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function fmt(value: number, digits = 2) {
  if (!Number.isFinite(value)) return "—";
  return value.toFixed(digits);
}

export function linearThroughOrigin(points: { x: number; y: number }[]) {
  if (points.length === 0) return 0;
  const num = points.reduce((sum, p) => sum + p.x * p.y, 0);
  const den = points.reduce((sum, p) => sum + p.x * p.x, 0);
  return den === 0 ? 0 : num / den;
}

export function linearRegression(points: { x: number; y: number }[]) {
  const n = points.length;
  if (n < 2) return { slope: 0, intercept: points[0]?.y ?? 0 };
  const sumX = points.reduce((s, p) => s + p.x, 0);
  const sumY = points.reduce((s, p) => s + p.y, 0);
  const sumXY = points.reduce((s, p) => s + p.x * p.y, 0);
  const sumXX = points.reduce((s, p) => s + p.x * p.x, 0);
  const den = n * sumXX - sumX * sumX;
  const slope = den === 0 ? 0 : (n * sumXY - sumX * sumY) / den;
  const intercept = (sumY - slope * sumX) / n;
  return { slope, intercept };
}

export function percentError(measured: number, accepted: number) {
  if (accepted === 0) return 0;
  return Math.abs((measured - accepted) / accepted) * 100;
}

export const PLANETS: Record<string, { g: number; label: string }> = {
  moon: { g: 1.62, label: "Moon" },
  earth: { g: 9.81, label: "Earth" },
  jupiter: { g: 24.79, label: "Jupiter" },
};

export const MEDIA: Record<string, { n: number; label: string; color: string }> = {
  air: { n: 1.0, label: "Air", color: "#38bdf8" },
  water: { n: 1.33, label: "Water", color: "#22d3ee" },
  glass: { n: 1.5, label: "Glass", color: "#a78bfa" },
  diamond: { n: 2.42, label: "Diamond", color: "#f472b6" },
};
