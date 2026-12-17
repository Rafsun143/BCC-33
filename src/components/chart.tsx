import type { LabGraph } from "@/lib/lab-types";

const PALETTE = ["#22d3ee", "#a78bfa", "#34d399", "#fbbf24", "#fb7185", "#60a5fa"];

export function LineChart({
  graph,
  height = 240,
  showLegend = true,
}: {
  graph: LabGraph;
  height?: number;
  showLegend?: boolean;
}) {
  const width = 640;
  const pad = { top: 18, right: 18, bottom: 34, left: 46 };
  const allPoints = graph.series.flatMap((s) => s.points);
  if (allPoints.length === 0) {
    return (
      <div className="grid h-40 place-items-center rounded-xl border border-dashed border-white/15 text-sm text-slate-500">
        Collect readings to plot the graph
      </div>
    );
  }
  const xs = allPoints.map((p) => p.x);
  const ys = allPoints.map((p) => p.y);
  const minX = Math.min(...xs, 0);
  const maxX = Math.max(...xs, 1);
  const minY = Math.min(...ys, 0);
  const maxY = Math.max(...ys, 1);
  const spanX = maxX - minX || 1;
  const spanY = maxY - minY || 1;
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const sx = (x: number) => pad.left + ((x - minX) / spanX) * plotW;
  const sy = (y: number) => pad.top + plotH - ((y - minY) / spanY) * plotH;

  const xTicks = 5;
  const yTicks = 4;

  return (
    <div>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full" role="img" aria-label={graph.title}>
        <rect x={0} y={0} width={width} height={height} rx={14} fill="rgba(2,6,23,0.55)" />
        {Array.from({ length: yTicks + 1 }).map((_, i) => {
          const y = pad.top + (plotH / yTicks) * i;
          const value = maxY - (spanY / yTicks) * i;
          return (
            <g key={`y${i}`}>
              <line x1={pad.left} y1={y} x2={width - pad.right} y2={y} stroke="rgba(148,163,184,0.16)" strokeWidth={1} />
              <text x={pad.left - 8} y={y + 4} textAnchor="end" fontSize={10} fill="#94a3b8">
                {formatTick(value)}
              </text>
            </g>
          );
        })}
        {Array.from({ length: xTicks + 1 }).map((_, i) => {
          const x = pad.left + (plotW / xTicks) * i;
          const value = minX + (spanX / xTicks) * i;
          return (
            <g key={`x${i}`}>
              <line x1={x} y1={pad.top} x2={x} y2={pad.top + plotH} stroke="rgba(148,163,184,0.1)" strokeWidth={1} />
              <text x={x} y={height - 14} textAnchor="middle" fontSize={10} fill="#94a3b8">
                {formatTick(value)}
              </text>
            </g>
          );
        })}
        <line x1={pad.left} y1={pad.top + plotH} x2={width - pad.right} y2={pad.top + plotH} stroke="rgba(148,163,184,0.4)" />
        <line x1={pad.left} y1={pad.top} x2={pad.left} y2={pad.top + plotH} stroke="rgba(148,163,184,0.4)" />
        <text x={width / 2} y={height - 1} textAnchor="middle" fontSize={10} fill="#cbd5e1">
          {graph.xLabel}
        </text>
        <text x={12} y={pad.top + plotH / 2} textAnchor="middle" fontSize={10} fill="#cbd5e1" transform={`rotate(-90 12 ${pad.top + plotH / 2})`}>
          {graph.yLabel}
        </text>
        {graph.series.map((series, index) => {
          const color = series.color || PALETTE[index % PALETTE.length];
          const points = [...series.points].sort((a, b) => a.x - b.x);
          const path = points.map((p, i) => `${i === 0 ? "M" : "L"}${sx(p.x).toFixed(1)},${sy(p.y).toFixed(1)}`).join(" ");
          return (
            <g key={series.name}>
              {points.length > 1 ? <path d={path} fill="none" stroke={color} strokeWidth={2.2} strokeLinejoin="round" /> : null}
              {points.map((p, i) => (
                <circle key={i} cx={sx(p.x)} cy={sy(p.y)} r={3.4} fill="#020617" stroke={color} strokeWidth={2} />
              ))}
            </g>
          );
        })}
        {(graph.markers ?? []).map((marker, index) => (
          <g key={`m${index}`}>
            <line
              x1={sx(marker.x)}
              y1={pad.top}
              x2={sx(marker.x)}
              y2={pad.top + plotH}
              stroke="#fbbf24"
              strokeDasharray="4 4"
              strokeWidth={1.4}
            />
            <text x={sx(marker.x) + 5} y={pad.top + 12} fontSize={10} fill="#fbbf24">
              {marker.label}
            </text>
          </g>
        ))}
      </svg>
      {showLegend && graph.series.length > 1 ? (
        <div className="mt-2 flex flex-wrap gap-3">
          {graph.series.map((series, index) => (
            <span key={series.name} className="flex items-center gap-1.5 text-[11px] text-slate-400">
              <span
                className="inline-block h-2 w-4 rounded-full"
                style={{ background: series.color || PALETTE[index % PALETTE.length] }}
              />
              {series.name}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function formatTick(value: number) {
  if (Math.abs(value) >= 1000) return `${(value / 1000).toFixed(1)}k`;
  if (Math.abs(value) >= 10) return value.toFixed(0);
  if (Math.abs(value) >= 1) return value.toFixed(1);
  return value.toFixed(2);
}
