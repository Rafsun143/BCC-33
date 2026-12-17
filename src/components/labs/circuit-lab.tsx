"use client";

import { useEffect, useMemo, useState } from "react";
import type { LabUpdate } from "@/lib/lab-types";
import { clamp, fmt, linearThroughOrigin } from "@/lib/lab-math";
import { Badge, btnGhost, btnPrimary, inputClass, labelClass } from "@/components/ui";

const COLUMNS = ["V (V)", "R1 (Ω)", "R2 (Ω)", "Network", "R_eq (Ω)", "I (A)", "V1 (V)", "P (W)"];

type Topology = "series" | "parallel";

export function CircuitLab({ onUpdate }: { onUpdate: (u: LabUpdate) => void }) {
  const [topology, setTopology] = useState<Topology>("series");
  const [voltage, setVoltage] = useState(6);
  const [r1, setR1] = useState(100);
  const [r2, setR2] = useState(220);
  const [closed, setClosed] = useState(true);
  const [readings, setReadings] = useState<Record<string, string | number>[]>([]);

  const req = topology === "series" ? r1 + r2 : (r1 * r2) / (r1 + r2);
  const current = closed ? voltage / req : 0;
  const v1 = topology === "series" ? current * r1 : voltage;
  const power = voltage * current;

  const gradient = useMemo(
    () =>
      linearThroughOrigin(
        readings.map((r) => ({ x: Number(r["V (V)"]), y: Number(r["I (A)"]) })),
      ),
    [readings],
  );

  useEffect(() => {
    onUpdate({
      columns: COLUMNS,
      readings,
      calcs: [
        { label: "Equivalent resistance", value: `${fmt(req, 1)} Ω`, formula: topology === "series" ? "R_eq = R1 + R2" : "R_eq = R1R2/(R1+R2)" },
        { label: "Circuit current", value: `${fmt(current * 1000, 1)} mA`, formula: "I = V / R_eq" },
        { label: "Voltage across R1", value: `${fmt(v1, 2)} V`, formula: topology === "series" ? "V1 = I × R1" : "V1 = V (parallel)" },
        { label: "Power dissipated", value: `${fmt(power * 1000, 1)} mW`, formula: "P = V × I" },
        { label: "V–I gradient (from readings)", value: `${fmt(gradient, 1)} Ω`, formula: "gradient = ΣVI / ΣV²" },
      ],
      status: closed
        ? `Switch closed — ${fmt(current * 1000, 1)} mA flowing through the ${topology} network.`
        : "Switch open — the circuit is broken and no current flows.",
      graph: {
        title: "Current against applied voltage",
        xLabel: "Applied voltage V (V)",
        yLabel: "Current I (A)",
        series: [
          {
            name: "Measured readings",
            color: "#22d3ee",
            points: readings.map((r) => ({ x: Number(r["V (V)"]), y: Number(r["I (A)"]) })),
          },
        ],
      },
    });
  }, [onUpdate, readings, closed, current, req, topology, voltage, r1, r2, v1, power, gradient]);

  function record() {
    if (!closed) return;
    setReadings((prev) => [
      ...prev,
      {
        "V (V)": voltage,
        "R1 (Ω)": r1,
        "R2 (Ω)": r2,
        Network: topology,
        "R_eq (Ω)": Number(req.toFixed(1)),
        "I (A)": Number(current.toFixed(4)),
        "V1 (V)": Number(v1.toFixed(2)),
        "P (W)": Number(power.toFixed(4)),
      },
    ]);
  }

  function sweep() {
    const rows = [2, 4, 6, 8, 10].map((v) => {
      const i = v / req;
      return {
        "V (V)": v,
        "R1 (Ω)": r1,
        "R2 (Ω)": r2,
        Network: topology,
        "R_eq (Ω)": Number(req.toFixed(1)),
        "I (A)": Number(i.toFixed(4)),
        "V1 (V)": Number((topology === "series" ? i * r1 : v).toFixed(2)),
        "P (W)": Number((v * i).toFixed(4)),
      };
    });
    setReadings(rows);
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <span className={labelClass}>Network topology</span>
          <div className="flex gap-2">
            {(["series", "parallel"] as Topology[]).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setTopology(option)}
                className={`flex-1 rounded-xl border px-3 py-2 text-sm font-semibold capitalize transition ${
                  topology === option
                    ? "border-cyan-400/60 bg-cyan-400/15 text-cyan-100"
                    : "border-white/10 bg-slate-950/50 text-slate-400 hover:text-slate-200"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
        <div>
          <span className={labelClass}>Knife switch</span>
          <button
            type="button"
            onClick={() => setClosed((c) => !c)}
            className={`w-full rounded-xl border px-3 py-2 text-sm font-bold transition ${
              closed
                ? "border-emerald-400/50 bg-emerald-400/15 text-emerald-200"
                : "border-rose-400/40 bg-rose-400/10 text-rose-200"
            }`}
          >
            {closed ? "● Closed — current flows" : "○ Open — circuit broken"}
          </button>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Slider label="Supply voltage" value={voltage} min={1} max={12} step={0.5} unit="V" onChange={setVoltage} />
        <Slider label="Resistor R1" value={r1} min={10} max={1000} step={10} unit="Ω" onChange={setR1} />
        <Slider label="Resistor R2" value={r2} min={10} max={1000} step={10} unit="Ω" onChange={setR2} />
      </div>

      <CircuitSvg topology={topology} closed={closed} current={current} voltage={voltage} v1={v1} r1={r1} r2={r2} />

      <div className="flex flex-wrap gap-2">
        <button type="button" className={btnPrimary} onClick={record} disabled={!closed}>
          ＋ Record reading
        </button>
        <button type="button" className={btnGhost} onClick={sweep}>
          ⚡ Auto-sweep 2–10 V
        </button>
        <button type="button" className={btnGhost} onClick={() => setReadings([])}>
          Clear table
        </button>
        <Badge tone={closed ? "emerald" : "rose"}>{readings.length} readings</Badge>
      </div>

      <div className="grid gap-2 sm:grid-cols-3">
        <Readout label="R equivalent" value={`${fmt(req, 1)} Ω`} />
        <Readout label="Current" value={`${fmt(current * 1000, 1)} mA`} />
        <Readout label="Voltage on R1" value={`${fmt(v1, 2)} V`} />
      </div>
    </div>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  unit,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (value: number) => void;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-slate-950/40 p-3">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">{label}</span>
        <span className="text-sm font-bold text-cyan-200">
          {value} {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(clamp(Number(event.target.value), min, max))}
        className="mt-2 w-full accent-cyan-400"
        aria-label={label}
      />
    </div>
  );
}

function Readout({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-slate-950/50 px-3 py-2">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">{label}</p>
      <p className="font-mono text-sm font-bold text-white">{value}</p>
    </div>
  );
}

function zigzag(x1: number, x2: number, y: number, amp = 8, teeth = 6) {
  const step = (x2 - x1) / teeth;
  let d = `M${x1},${y}`;
  for (let i = 0; i < teeth; i += 1) {
    d += ` L${(x1 + step * i + step / 2).toFixed(1)},${y + (i % 2 === 0 ? -amp : amp)}`;
  }
  return `${d} L${x2},${y}`;
}

function CircuitSvg({
  topology,
  closed,
  current,
  voltage,
  v1,
  r1,
  r2,
}: {
  topology: Topology;
  closed: boolean;
  current: number;
  voltage: number;
  v1: number;
  r1: number;
  r2: number;
}) {
  const wire = closed ? "#22d3ee" : "#475569";
  const flow = closed ? "current-flow" : "";
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950/60 p-2">
      <svg viewBox="0 0 520 240" className="w-full">
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" fill="none" stroke="rgba(148,163,184,0.10)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="520" height="240" fill="url(#grid)" />
        {/* main loop */}
        <path d="M60 60 H460 V190 H60 Z" fill="none" stroke={wire} strokeWidth={2.5} className={flow} />
        {/* battery */}
        <g>
          <line x1="60" y1="112" x2="60" y2="138" stroke="#f8fafc" strokeWidth={3} />
          <line x1="46" y1="118" x2="74" y2="118" stroke="#f8fafc" strokeWidth={3} />
          <line x1="52" y1="132" x2="68" y2="132" stroke="#f8fafc" strokeWidth={5} />
          <text x="86" y="130" fontSize="11" fill="#e2e8f0">
            {voltage.toFixed(1)} V
          </text>
        </g>
        {topology === "series" ? (
          <g>
            <path d={zigzag(160, 240, 60)} fill="none" stroke="#a78bfa" strokeWidth={2.5} />
            <path d={zigzag(300, 380, 60)} fill="none" stroke="#a78bfa" strokeWidth={2.5} />
            <text x="176" y="40" fontSize="10" fill="#c4b5fd">
              R1 = {r1} Ω
            </text>
            <text x="316" y="40" fontSize="10" fill="#c4b5fd">
              R2 = {r2} Ω
            </text>
            <line x1="200" y1="60" x2="200" y2="96" stroke="#64748b" strokeDasharray="3 3" />
            <line x1="200" y1="96" x2="340" y2="96" stroke="#64748b" strokeDasharray="3 3" />
            <line x1="340" y1="96" x2="340" y2="60" stroke="#64748b" strokeDasharray="3 3" />
          </g>
        ) : (
          <g>
            <path d={zigzag(160, 240, 40)} fill="none" stroke="#a78bfa" strokeWidth={2.5} />
            <path d={zigzag(160, 240, 92)} fill="none" stroke="#a78bfa" strokeWidth={2.5} />
            <line x1="160" y1="40" x2="160" y2="92" stroke={wire} strokeWidth={2.5} />
            <line x1="240" y1="40" x2="240" y2="92" stroke={wire} strokeWidth={2.5} />
            <text x="150" y="26" fontSize="10" fill="#c4b5fd">
              R1 = {r1} Ω
            </text>
            <text x="150" y="112" fontSize="10" fill="#c4b5fd">
              R2 = {r2} Ω
            </text>
          </g>
        )}
        {/* ammeter on right wire */}
        <circle cx="460" cy="125" r="17" fill="#020617" stroke="#22d3ee" strokeWidth={2} />
        <text x="460" y="130" textAnchor="middle" fontSize="12" fill="#22d3ee" fontWeight="bold">
          A
        </text>
        <text x="460" y="160" textAnchor="middle" fontSize="9" fill="#94a3b8">
          {(current * 1000).toFixed(1)} mA
        </text>
        {/* voltmeter across R1 */}
        <circle cx="200" cy="150" r="16" fill="#020617" stroke="#fbbf24" strokeWidth={2} />
        <text x="200" y="155" textAnchor="middle" fontSize="12" fill="#fbbf24" fontWeight="bold">
          V
        </text>
        <text x="200" y="180" textAnchor="middle" fontSize="9" fill="#94a3b8">
          {v1.toFixed(2)} V
        </text>
        <text x="60" y="215" fontSize="10" fill="#64748b">
          {closed ? "Current direction shown by moving dashes" : "Open switch — no current"}
        </text>
      </svg>
    </div>
  );
}

export function useDebouncedValue<T>(value: T, delay = 250) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

export { inputClass };
