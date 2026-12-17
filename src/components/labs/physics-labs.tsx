"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { LabUpdate } from "@/lib/lab-types";
import { MEDIA, PLANETS, clamp, fmt, linearThroughOrigin, percentError } from "@/lib/lab-math";
import { Badge, btnGhost, btnPrimary, labelClass } from "@/components/ui";

const PENDULUM_COLUMNS = ["L (m)", "g (m/s²)", "T theory (s)", "T measured (s)", "Error (%)", "T² (s²)"];
const REFRACTION_COLUMNS = ["i (°)", "r (°)", "sin i", "sin r", "n₁", "n₂", "n = sin i / sin r"];

/* ------------------------------ Pendulum ------------------------------ */

export function PendulumLab({ onUpdate }: { onUpdate: (u: LabUpdate) => void }) {
  const [length, setLength] = useState(0.8);
  const [planet, setPlanet] = useState<keyof typeof PLANETS>("earth");
  const [amplitude, setAmplitude] = useState(10);
  const [running, setRunning] = useState(true);
  const [t, setT] = useState(0);
  const [readings, setReadings] = useState<Record<string, string | number>[]>([]);
  const rafRef = useRef<number | null>(null);

  const g = PLANETS[planet].g;
  const tTheory = 2 * Math.PI * Math.sqrt(length / g);
  const tMeasured = useMemo(() => {
    const amp = (amplitude * Math.PI) / 180;
    const correction = 1 + (amp * amp) / 16;
    const jitter = 1 + 0.004 * Math.sin(length * 37.1);
    return tTheory * correction * jitter;
  }, [tTheory, amplitude, length]);

  useEffect(() => {
    if (!running) return;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setT((prev) => prev + dt);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [running]);

  const theta = amplitude * Math.cos((2 * Math.PI * t) / tTheory);

  const trace = useMemo(() => {
    const points: { x: number; y: number }[] = [];
    const window = 6;
    for (let k = 0; k <= 60; k += 1) {
      const tk = t - window + (window / 60) * k;
      if (tk < 0) continue;
      points.push({ x: Number(tk.toFixed(2)), y: Number((amplitude * Math.cos((2 * Math.PI * tk) / tTheory)).toFixed(2)) });
    }
    return points;
  }, [t, amplitude, tTheory]);

  const slope = useMemo(
    () => linearThroughOrigin(readings.map((r) => ({ x: Number(r["L (m)"]), y: Number(r["T² (s²)"]) }))),
    [readings],
  );
  const gExp = slope > 0 ? (4 * Math.PI * Math.PI) / slope : 0;

  useEffect(() => {
    onUpdate({
      columns: PENDULUM_COLUMNS,
      readings,
      calcs: [
        { label: "Theoretical period", value: `${fmt(tTheory, 3)} s`, formula: "T = 2π√(L/g)" },
        { label: "Measured period", value: `${fmt(tMeasured, 3)} s`, formula: "stopwatch / photogate" },
        { label: "Gradient of T²–L graph", value: `${fmt(slope, 3)} s²/m`, formula: "gradient = 4π²/g" },
        { label: "Experimental g", value: `${fmt(gExp, 2)} m/s²`, formula: "g = 4π² / gradient" },
        { label: "Accepted g", value: `${fmt(g, 2)} m/s²`, formula: `${PLANETS[planet].label}` },
        { label: "Percentage error", value: `${fmt(percentError(gExp, g), 2)} %` },
      ],
      status: `${PLANETS[planet].label}: length ${length.toFixed(2)} m, amplitude ${amplitude}°, T = ${fmt(tMeasured, 2)} s.`,
      graph: {
        title: "T² against length L",
        xLabel: "Length L (m)",
        yLabel: "T² (s²)",
        series: [
          {
            name: "Measured",
            color: "#a78bfa",
            points: readings.map((r) => ({ x: Number(r["L (m)"]), y: Number(r["T² (s²)"]) })),
          },
        ],
      },
    });
  }, [onUpdate, readings, tTheory, tMeasured, slope, gExp, g, planet, length, amplitude]);

  function record() {
    setReadings((prev) => [
      ...prev,
      {
        "L (m)": length,
        "g (m/s²)": g,
        "T theory (s)": Number(tTheory.toFixed(3)),
        "T measured (s)": Number(tMeasured.toFixed(3)),
        "Error (%)": Number(percentError(tMeasured, tTheory).toFixed(2)),
        "T² (s²)": Number((tMeasured * tMeasured).toFixed(3)),
      },
    ]);
  }

  function sweepLengths() {
    const rows = [0.3, 0.5, 0.8, 1.1, 1.5, 1.9].map((L) => {
      const theory = 2 * Math.PI * Math.sqrt(L / g);
      const amp = (amplitude * Math.PI) / 180;
      const measured = theory * (1 + (amp * amp) / 16) * (1 + 0.004 * Math.sin(L * 37.1));
      return {
        "L (m)": L,
        "g (m/s²)": g,
        "T theory (s)": Number(theory.toFixed(3)),
        "T measured (s)": Number(measured.toFixed(3)),
        "Error (%)": Number(percentError(measured, theory).toFixed(2)),
        "T² (s²)": Number((measured * measured).toFixed(3)),
      };
    });
    setReadings(rows);
  }

  const pivotX = 260;
  const pivotY = 40;
  const maxLen = 170;
  const px = pivotX + Math.sin((theta * Math.PI) / 180) * (length / 2) * maxLen;
  const py = pivotY + Math.cos((theta * Math.PI) / 180) * (length / 2) * maxLen;

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <div>
          <span className={labelClass}>Planet (local g)</span>
          <select
            value={planet}
            onChange={(event) => setPlanet(event.target.value as keyof typeof PLANETS)}
            className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-sm text-slate-100"
          >
            {Object.entries(PLANETS).map(([key, value]) => (
              <option key={key} value={key}>
                {value.label} — g = {value.g} m/s²
              </option>
            ))}
          </select>
        </div>
        <div className="rounded-xl border border-white/10 bg-slate-950/40 p-3">
          <div className="flex justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            <span>Length</span>
            <span className="text-violet-200">{length.toFixed(2)} m</span>
          </div>
          <input
            type="range"
            min={0.2}
            max={2}
            step={0.05}
            value={length}
            onChange={(event) => setLength(clamp(Number(event.target.value), 0.2, 2))}
            className="mt-2 w-full accent-violet-400"
            aria-label="Pendulum length"
          />
        </div>
        <div className="rounded-xl border border-white/10 bg-slate-950/40 p-3">
          <div className="flex justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            <span>Amplitude</span>
            <span className="text-violet-200">{amplitude}°</span>
          </div>
          <input
            type="range"
            min={2}
            max={60}
            step={1}
            value={amplitude}
            onChange={(event) => setAmplitude(clamp(Number(event.target.value), 2, 60))}
            className="mt-2 w-full accent-violet-400"
            aria-label="Amplitude"
          />
        </div>
      </div>

      <div className="grid gap-3 lg:grid-cols-[1.1fr_1fr]">
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950/60 p-2">
          <svg viewBox="0 0 520 260" className="w-full">
            <rect width="520" height="260" fill="rgba(2,6,23,0.4)" />
            <line x1="60" y1={pivotY} x2="460" y2={pivotY} stroke="#334155" strokeWidth={3} />
            <line x1={pivotX} y1={pivotY - 16} x2={pivotX} y2={pivotY + 6} stroke="#64748b" strokeWidth={2} />
            <path
              d={`M ${pivotX} ${pivotY} A 90 90 0 0 1 ${pivotX + 90 * Math.sin((amplitude * Math.PI) / 180)} ${
                pivotY + 90 * Math.cos((amplitude * Math.PI) / 180)
              }`}
              fill="none"
              stroke="#475569"
              strokeDasharray="3 4"
            />
            <line x1={pivotX} y1={pivotY} x2={px} y2={py} stroke="#e2e8f0" strokeWidth={2} />
            <circle cx={px} cy={py} r={16} fill="#a78bfa" opacity={0.9} />
            <circle cx={px} cy={py} r={16} fill="none" stroke="#ddd6fe" strokeWidth={2} />
            <text x={px + 22} y={py + 4} fontSize="11" fill="#ddd6fe">
              {theta.toFixed(1)}°
            </text>
            <text x={pivotX + 10} y={pivotY + 100} fontSize="10" fill="#94a3b8">
              L = {length.toFixed(2)} m
            </text>
            <text x="60" y="240" fontSize="10" fill="#64748b">
              {running ? "Timer running — photogate measures each pass" : "Timer paused"}
            </text>
          </svg>
        </div>
        <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-3">
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Angle θ against time</p>
          <svg viewBox="0 0 320 150" className="w-full">
            <line x1="30" y1="75" x2="310" y2="75" stroke="#334155" />
            <line x1="30" y1="10" x2="30" y2="140" stroke="#334155" />
            <path
              d={trace
                .map((p, i) => {
                  const x = 30 + ((p.x - (t - 6)) / 6) * 275;
                  const y = 75 - (p.y / Math.max(amplitude, 1)) * 58;
                  return `${i === 0 ? "M" : "L"}${clamp(x, 30, 308).toFixed(1)},${clamp(y, 8, 142).toFixed(1)}`;
                })
                .join(" ")}
              fill="none"
              stroke="#a78bfa"
              strokeWidth={2}
            />
            <text x="150" y="148" textAnchor="middle" fontSize="9" fill="#64748b">
              time (s)
            </text>
          </svg>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <Mini label="T theory" value={`${fmt(tTheory, 3)} s`} />
            <Mini label="T measured" value={`${fmt(tMeasured, 3)} s`} />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button type="button" className={btnPrimary} onClick={record}>
          ＋ Record reading
        </button>
        <button type="button" className={btnGhost} onClick={sweepLengths}>
          ⏱ Auto-sweep 6 lengths
        </button>
        <button type="button" className={btnGhost} onClick={() => setRunning((r) => !r)}>
          {running ? "Pause timer" : "Start timer"}
        </button>
        <button
          type="button"
          className={btnGhost}
          onClick={() => {
            setT(0);
            setReadings([]);
          }}
        >
          Reset
        </button>
        <Badge tone="violet">{readings.length} readings</Badge>
      </div>
    </div>
  );
}

/* ------------------------------ Refraction ------------------------------ */

export function RefractionLab({ onUpdate }: { onUpdate: (u: LabUpdate) => void }) {
  const [incidence, setIncidence] = useState(40);
  const [medium1, setMedium1] = useState<keyof typeof MEDIA>("air");
  const [medium2, setMedium2] = useState<keyof typeof MEDIA>("glass");
  const [readings, setReadings] = useState<Record<string, string | number>[]>([]);

  const n1 = MEDIA[medium1].n;
  const n2 = MEDIA[medium2].n;
  const sinI = Math.sin((incidence * Math.PI) / 180);
  const sinRRaw = (n1 * sinI) / n2;
  const tir = sinRRaw > 1;
  const refraction = tir ? 90 : (Math.asin(clamp(sinRRaw, -1, 1)) * 180) / Math.PI;
  const sinR = tir ? 1 : sinRRaw;
  const critical = n1 > n2 ? (Math.asin(clamp(n2 / n1, -1, 1)) * 180) / Math.PI : null;

  const slope = useMemo(
    () => linearThroughOrigin(readings.map((r) => ({ x: Number(r["sin r"]), y: Number(r["sin i"]) }))),
    [readings],
  );

  useEffect(() => {
    onUpdate({
      columns: REFRACTION_COLUMNS,
      readings,
      calcs: [
        { label: "Angle of incidence", value: `${incidence}°` },
        { label: "Angle of refraction", value: tir ? "Total internal reflection" : `${fmt(refraction, 1)}°`, formula: "n₁ sin i = n₂ sin r" },
        { label: "sin i / sin r", value: tir ? "—" : fmt(sinI / (sinR || 1), 3), formula: "= n₂ / n₁" },
        { label: "Gradient of sin i – sin r graph", value: `${fmt(slope, 3)}`, formula: "gradient = n₂ / n₁" },
        { label: "Critical angle", value: critical ? `${fmt(critical, 1)}°` : "not possible (n₁ < n₂)", formula: "sin C = n₂ / n₁" },
      ],
      status: tir
        ? `Total internal reflection: the ray cannot leave ${MEDIA[medium1].label.toLowerCase()} at ${incidence}°.`
        : `Ray bends ${refraction < incidence ? "towards" : "away from"} the normal — r = ${fmt(refraction, 1)}°.`,
      graph: {
        title: "sin i against sin r",
        xLabel: "sin r",
        yLabel: "sin i",
        series: [
          {
            name: "Measured",
            color: "#38bdf8",
            points: readings.map((r) => ({ x: Number(r["sin r"]), y: Number(r["sin i"]) })),
          },
        ],
      },
    });
  }, [onUpdate, readings, incidence, refraction, tir, sinI, sinR, slope, critical, medium1, medium2]);

  function record() {
    if (tir) return;
    setReadings((prev) => [
      ...prev,
      {
        "i (°)": incidence,
        "r (°)": Number(refraction.toFixed(1)),
        "sin i": Number(sinI.toFixed(3)),
        "sin r": Number(sinR.toFixed(3)),
        "n₁": n1,
        "n₂": n2,
        "n = sin i / sin r": Number((sinI / (sinR || 1)).toFixed(3)),
      },
    ]);
  }

  function sweep() {
    const rows = [10, 20, 30, 40, 50, 60, 70].map((angle) => {
      const si = Math.sin((angle * Math.PI) / 180);
      const srRaw = (n1 * si) / n2;
      const sr = srRaw > 1 ? 1 : srRaw;
      return {
        "i (°)": angle,
        "r (°)": Number(((Math.asin(clamp(srRaw, -1, 1)) * 180) / Math.PI).toFixed(1)),
        "sin i": Number(si.toFixed(3)),
        "sin r": Number(sr.toFixed(3)),
        "n₁": n1,
        "n₂": n2,
        "n = sin i / sin r": Number((si / (sr || 1)).toFixed(3)),
      };
    });
    setReadings(rows);
  }

  const cx = 260;
  const cy = 130;
  const len = 105;
  const rad = (deg: number) => (deg * Math.PI) / 180;
  const incidentEnd = { x: cx - Math.sin(rad(incidence)) * len, y: cy - Math.cos(rad(incidence)) * len };
  const refractedEnd = tir
    ? { x: cx + Math.sin(rad(incidence)) * len, y: cy - Math.cos(rad(incidence)) * len }
    : { x: cx + Math.sin(rad(refraction)) * len, y: cy + Math.cos(rad(refraction)) * len };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-slate-950/40 p-3">
          <div className="flex justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            <span>Angle of incidence</span>
            <span className="text-sky-200">{incidence}°</span>
          </div>
          <input
            type="range"
            min={0}
            max={85}
            step={1}
            value={incidence}
            onChange={(event) => setIncidence(Number(event.target.value))}
            className="mt-2 w-full accent-sky-400"
            aria-label="Angle of incidence"
          />
        </div>
        <div>
          <span className={labelClass}>First medium</span>
          <select
            value={medium1}
            onChange={(event) => setMedium1(event.target.value as keyof typeof MEDIA)}
            className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-sm text-slate-100"
          >
            {Object.entries(MEDIA).map(([key, value]) => (
              <option key={key} value={key}>
                {value.label} (n = {value.n})
              </option>
            ))}
          </select>
        </div>
        <div>
          <span className={labelClass}>Second medium</span>
          <select
            value={medium2}
            onChange={(event) => setMedium2(event.target.value as keyof typeof MEDIA)}
            className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-sm text-slate-100"
          >
            {Object.entries(MEDIA).map(([key, value]) => (
              <option key={key} value={key}>
                {value.label} (n = {value.n})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950/60 p-2">
        <svg viewBox="0 0 520 260" className="w-full">
          <rect x="0" y="0" width="520" height="130" fill="rgba(56,189,248,0.06)" />
          <rect x="0" y="130" width="520" height="130" fill={MEDIA[medium2].color} opacity={0.14} />
          <line x1="20" y1="130" x2="500" y2="130" stroke="#94a3b8" strokeWidth={2} />
          <line x1={cx} y1="20" x2={cx} y2="240" stroke="#64748b" strokeDasharray="5 5" />
          <text x={cx + 6} y="30" fontSize="10" fill="#94a3b8">
            normal
          </text>
          <line x1={incidentEnd.x} y1={incidentEnd.y} x2={cx} y2={cy} stroke="#fbbf24" strokeWidth={2.5} />
          <polygon
            points={`${incidentEnd.x},${incidentEnd.y} ${incidentEnd.x + 8},${incidentEnd.y + 4} ${incidentEnd.x + 4},${incidentEnd.y + 10}`}
            fill="#fbbf24"
          />
          {tir ? (
            <line x1={cx} y1={cy} x2={refractedEnd.x} y2={refractedEnd.y} stroke="#fb7185" strokeWidth={2.5} strokeDasharray="6 4" />
          ) : (
            <line x1={cx} y1={cy} x2={refractedEnd.x} y2={refractedEnd.y} stroke="#22d3ee" strokeWidth={2.5} />
          )}
          <path d={`M ${cx} ${cy - 46} A 46 46 0 0 0 ${cx - Math.sin(rad(incidence)) * 46} ${cy - Math.cos(rad(incidence)) * 46}`} fill="none" stroke="#fbbf24" strokeWidth={1.5} />
          <text x={cx - 62} y={cy - 52} fontSize="10" fill="#fbbf24">
            i = {incidence}°
          </text>
          {!tir ? (
            <>
              <path d={`M ${cx} ${cy + 46} A 46 46 0 0 1 ${cx + Math.sin(rad(refraction)) * 46} ${cy + Math.cos(rad(refraction)) * 46}`} fill="none" stroke="#22d3ee" strokeWidth={1.5} />
              <text x={cx + 20} y={cy + 62} fontSize="10" fill="#22d3ee">
                r = {fmt(refraction, 1)}°
              </text>
            </>
          ) : (
            <text x={cx + 20} y={cy + 62} fontSize="10" fill="#fb7185">
              total internal reflection
            </text>
          )}
          <text x="24" y="24" fontSize="11" fill="#7dd3fc">
            {MEDIA[medium1].label} — n₁ = {n1}
          </text>
          <text x="24" y="248" fontSize="11" fill={MEDIA[medium2].color}>
            {MEDIA[medium2].label} — n₂ = {n2}
          </text>
        </svg>
      </div>

      <div className="flex flex-wrap gap-2">
        <button type="button" className={btnPrimary} onClick={record} disabled={tir}>
          ＋ Record reading
        </button>
        <button type="button" className={btnGhost} onClick={sweep}>
          📐 Auto-sweep angles
        </button>
        <button type="button" className={btnGhost} onClick={() => setReadings([])}>
          Clear table
        </button>
        <Badge tone={tir ? "rose" : "sky"}>{tir ? "TIR" : `${readings.length} readings`}</Badge>
      </div>
    </div>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-slate-950/50 px-2.5 py-1.5">
      <p className="text-[10px] uppercase tracking-wider text-slate-500">{label}</p>
      <p className="font-mono text-xs font-bold text-white">{value}</p>
    </div>
  );
}
