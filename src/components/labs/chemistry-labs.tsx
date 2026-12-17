"use client";

import { useEffect, useMemo, useState } from "react";
import type { LabUpdate } from "@/lib/lab-types";
import { clamp, fmt, linearRegression } from "@/lib/lab-math";
import { Badge, btnGhost, btnPrimary, inputClass, labelClass } from "@/components/ui";

const TITRATION_COLUMNS = ["NaOH added (mL)", "pH", "Colour", "Region"];
const KINETICS_COLUMNS = ["T (°C)", "Conc. (M)", "Catalyst", "V at 60 s (cm³)", "Initial rate (cm³/s)"];

const TRUE_CA = 0.0987;
const CB = 0.1;
const VA = 25;
const KA = 1.8e-5;

function computePH(acid: "strong" | "weak", added: number) {
  const nAcid = (TRUE_CA * VA) / 1000;
  const nBase = (CB * added) / 1000;
  const total = (VA + added) / 1000;
  if (acid === "strong") {
    if (nBase < nAcid - 1e-12) return clamp(-Math.log10((nAcid - nBase) / total), 0, 14);
    if (Math.abs(nBase - nAcid) <= 1e-12) return 7;
    return clamp(14 + Math.log10((nBase - nAcid) / total), 0, 14);
  }
  const pKa = -Math.log10(KA);
  if (nBase < nAcid - 1e-9) {
    return clamp(pKa + Math.log10(nBase / (nAcid - nBase)), 0, 14);
  }
  if (Math.abs(nBase - nAcid) <= 1e-9) {
    const saltConc = nAcid / total;
    const kb = 1e-14 / KA;
    const oh = Math.sqrt(kb * saltConc);
    return clamp(14 + Math.log10(oh), 0, 14);
  }
  return clamp(14 + Math.log10((nBase - nAcid) / total), 0, 14);
}

function indicatorColour(ph: number, indicator: "phenolphthalein" | "methylOrange") {
  if (indicator === "phenolphthalein") return ph >= 8.2 ? "Pink" : "Colourless";
  return ph <= 3.1 ? "Red" : ph >= 4.4 ? "Yellow" : "Orange";
}

/* ------------------------------ Titration ------------------------------ */

export function TitrationLab({ onUpdate }: { onUpdate: (u: LabUpdate) => void }) {
  const [acid, setAcid] = useState<"strong" | "weak">("strong");
  const [added, setAdded] = useState(0);
  const [indicator, setIndicator] = useState<"phenolphthalein" | "methylOrange">("phenolphthalein");
  const [readings, setReadings] = useState<Record<string, string | number>[]>([]);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  const ph = computePH(acid, added);
  const colour = indicatorColour(ph, indicator);
  const equivalence = (TRUE_CA * VA) / CB;
  const endpoint = acid === "strong" ? equivalence : equivalence;

  const graph = useMemo(
    () => ({
      title: "pH against volume of NaOH added",
      xLabel: "Volume of NaOH added (mL)",
      yLabel: "pH",
      series: [
        {
          name: "pH curve",
          color: "#34d399",
          points: Array.from({ length: 61 }, (_, index) => {
            const volume = index * 0.5;
            return { x: volume, y: Number(computePH(acid, volume).toFixed(2)) };
          }),
        },
        ...(readings.length > 0
          ? [
              {
                name: "Your readings",
                color: "#fbbf24",
                points: readings.map((r) => ({ x: Number(r["NaOH added (mL)"]), y: Number(r.pH) })),
              },
            ]
          : []),
      ],
      markers: [{ x: Number(equivalence.toFixed(2)), y: computePH(acid, equivalence), label: "equivalence" }],
    }),
    [acid, readings, equivalence],
  );

  useEffect(() => {
    onUpdate({
      columns: TITRATION_COLUMNS,
      readings,
      calcs: [
        { label: "Volume of NaOH added", value: `${added.toFixed(2)} mL` },
        { label: "pH of the mixture", value: fmt(ph, 2), formula: acid === "strong" ? "pH = −log[H⁺]" : "Henderson–Hasselbalch" },
        { label: "Indicator colour", value: colour, formula: indicator },
        { label: "Equivalence volume", value: `${equivalence.toFixed(2)} mL`, formula: "V_eq = C_a V_a / C_b" },
        { label: "Your calculated C_a", value: answer ? `${answer} M` : "not submitted", formula: "C_a = C_b V_eq / V_a" },
      ],
      status: `${added.toFixed(2)} mL added — pH ${fmt(ph, 2)}, solution is ${colour.toLowerCase()}.`,
      graph,
    });
  }, [onUpdate, readings, added, ph, colour, equivalence, answer, acid, indicator, graph]);

  function add(volume: number) {
    setAdded((prev) => Number(clamp(prev + volume, 0, 50).toFixed(2)));
  }

  function record() {
    setReadings((prev) => [
      ...prev,
      {
        "NaOH added (mL)": added,
        pH: Number(ph.toFixed(2)),
        Colour: colour,
        Region: ph < 6.5 ? "acidic" : ph > 7.5 ? "basic" : "neutral",
      },
    ]);
  }

  function check() {
    const value = Number(answer);
    if (!Number.isFinite(value) || value <= 0) {
      setFeedback("Enter a positive number for the acid concentration.");
      return;
    }
    const error = Math.abs((value - TRUE_CA) / TRUE_CA) * 100;
    setFeedback(
      error < 2
        ? `Excellent! ${value.toFixed(4)} M is within ${error.toFixed(2)}% of the true value (0.0987 M).`
        : `Not quite. You obtained ${value.toFixed(4)} M; the true value is 0.0987 M (${error.toFixed(1)}% error). Check that you used the end-point volume, not the equivalence volume from the graph.`,
    );
  }

  const liquidHeight = clamp(70 - added * 1.1, 12, 70);
  const liquidColour =
    indicator === "phenolphthalein"
      ? ph >= 8.2
        ? "#f472b6"
        : "rgba(226,232,240,0.35)"
      : ph <= 3.1
        ? "#ef4444"
        : ph >= 4.4
          ? "#facc15"
          : "#fb923c";

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <div>
          <span className={labelClass}>Acid in the flask</span>
          <select
            value={acid}
            onChange={(event) => setAcid(event.target.value as "strong" | "weak")}
            className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-sm text-slate-100"
          >
            <option value="strong">Unknown HCl (strong acid)</option>
            <option value="weak">Unknown CH₃COOH (weak acid)</option>
          </select>
        </div>
        <div>
          <span className={labelClass}>Indicator</span>
          <select
            value={indicator}
            onChange={(event) => setIndicator(event.target.value as "phenolphthalein" | "methylOrange")}
            className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-sm text-slate-100"
          >
            <option value="phenolphthalein">Phenolphthalein</option>
            <option value="methylOrange">Methyl orange</option>
          </select>
        </div>
        <div className="rounded-xl border border-white/10 bg-slate-950/40 p-3">
          <div className="flex justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            <span>Burette</span>
            <span className="text-emerald-200">{added.toFixed(2)} mL</span>
          </div>
          <input
            type="range"
            min={0}
            max={40}
            step={0.05}
            value={added}
            onChange={(event) => setAdded(Number(event.target.value))}
            className="mt-2 w-full accent-emerald-400"
            aria-label="Volume of NaOH added"
          />
        </div>
      </div>

      <div className="grid gap-3 lg:grid-cols-[220px_1fr]">
        <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-2">
          <svg viewBox="0 0 200 280" className="w-full">
            <rect x="86" y="10" width="28" height="90" rx="4" fill="rgba(148,163,184,0.15)" stroke="#64748b" />
            <rect x="88" y={100 - liquidHeight * 0.6} width="24" height={liquidHeight * 0.6} fill="#34d399" opacity={0.75} />
            <text x="100" y="118" textAnchor="middle" fontSize="9" fill="#0f172a" fontWeight="bold">
              NaOH
            </text>
            <path d="M100 100 L100 130" stroke="#64748b" strokeWidth={2} />
            <circle cx="100" cy="132" r="2.5" fill="#34d399" />
            <path d="M60 150 L140 150 L120 250 L80 250 Z" fill="rgba(148,163,184,0.10)" stroke="#94a3b8" strokeWidth={2} />
            <path d={`M${100 - (liquidHeight / 70) * 38} ${250 - liquidHeight} L${100 + (liquidHeight / 70) * 38} ${250 - liquidHeight} L120 250 L80 250 Z`} fill={liquidColour} opacity={0.85} />
            <text x="100" y="272" textAnchor="middle" fontSize="10" fill="#cbd5e1">
              pH {fmt(ph, 2)}
            </text>
            <text x="100" y="146" textAnchor="middle" fontSize="8" fill="#94a3b8">
              {colour}
            </text>
          </svg>
        </div>
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            <button type="button" className={btnPrimary} onClick={() => add(1)}>
              Add 1.00 mL
            </button>
            <button type="button" className={btnGhost} onClick={() => add(0.1)}>
              Add 0.10 mL
            </button>
            <button type="button" className={btnGhost} onClick={() => add(0.05)}>
              Add 1 drop
            </button>
            <button type="button" className={btnGhost} onClick={record}>
              ＋ Record reading
            </button>
            <button
              type="button"
              className={btnGhost}
              onClick={() => {
                setAdded(0);
                setReadings([]);
                setFeedback(null);
              }}
            >
              Refill burette
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <Mini label="Added" value={`${added.toFixed(2)} mL`} />
            <Mini label="pH" value={fmt(ph, 2)} />
            <Mini label="Colour" value={colour} />
            <Mini label="Equivalence" value={`${endpoint.toFixed(2)} mL`} />
          </div>
          <div className="rounded-xl border border-white/10 bg-slate-950/50 p-3">
            <label className={labelClass} htmlFor="ca-answer">
              Your calculated concentration of the unknown acid (M)
            </label>
            <div className="flex gap-2">
              <input
                id="ca-answer"
                className={inputClass}
                placeholder="e.g. 0.0984"
                value={answer}
                onChange={(event) => setAnswer(event.target.value)}
                inputMode="decimal"
              />
              <button type="button" className={btnGhost} onClick={check}>
                Check
              </button>
            </div>
            {feedback ? <p className="mt-2 text-xs text-emerald-200">{feedback}</p> : null}
          </div>
        </div>
      </div>
      <p className="text-xs text-slate-500">
        Tip: the true concentration is hidden until you submit. Use C_a = C_b × V_eq / V_a with V_a = 25.0 mL and C_b = 0.100 M.
      </p>
    </div>
  );
}

/* ------------------------------ Kinetics ------------------------------ */

const EA = 50000;
const R = 8.314;
const A0 = 0.05 / Math.exp(-EA / (R * 298));
const VMAX = 60;

export function KineticsLab({ onUpdate }: { onUpdate: (u: LabUpdate) => void }) {
  const [tempC, setTempC] = useState(25);
  const [conc, setConc] = useState(0.5);
  const [catalyst, setCatalyst] = useState(false);
  const [t, setT] = useState(0);
  const [running, setRunning] = useState(true);
  const [readings, setReadings] = useState<Record<string, string | number>[]>([]);

  const tempK = tempC + 273.15;
  const k = A0 * Math.exp(-EA / (R * tempK)) * conc * (catalyst ? 3 : 1);
  const volume = (time: number) => VMAX * (1 - Math.exp(-k * time));
  const rate = VMAX * k;

  useEffect(() => {
    if (!running) return;
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setT((prev) => (prev + dt > 60 ? 0 : prev + dt));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [running]);

  const curve = useMemo(
    () =>
      Array.from({ length: 25 }, (_, index) => ({
        x: index * 2.5,
        y: Number(volume(index * 2.5).toFixed(2)),
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [k],
  );

  const arrhenius = useMemo(() => {
    const points = readings
      .filter((r) => !r.Catalyst)
      .map((r) => ({ x: 1000 / (Number(r["T (°C)"]) + 273.15), y: Math.log(Number(r["Initial rate (cm³/s)"])) }));
    const { slope } = linearRegression(points);
    return { slope, ea: Math.abs(slope) * R * 1000 };
  }, [readings]);

  useEffect(() => {
    onUpdate({
      columns: KINETICS_COLUMNS,
      readings,
      calcs: [
        { label: "Rate constant k", value: `${k.toExponential(2)} s⁻¹`, formula: "k = A e^(−Ea/RT)" },
        { label: "Initial rate", value: `${fmt(rate, 3)} cm³/s`, formula: "rate = V_max × k" },
        { label: "Volume at 60 s", value: `${fmt(volume(60), 1)} cm³`, formula: "V = V_max(1 − e^(−kt))" },
        { label: "Activation energy (from graph)", value: `${fmt(arrhenius.ea / 1000, 1)} kJ/mol`, formula: "Ea = −gradient × R" },
        { label: "Temperature factor", value: `${fmt(Math.exp(-EA / (R * tempK)) / Math.exp(-EA / (R * 298)), 2)}×`, formula: "relative to 25 °C" },
      ],
      status: `${tempC} °C, ${conc} M HCl${catalyst ? " with MnO₂ catalyst" : ""} — ${fmt(volume(t), 1)} cm³ of H₂ collected after ${fmt(t, 1)} s.`,
      graph: {
        title: "Volume of hydrogen against time",
        xLabel: "Time (s)",
        yLabel: "Volume of H₂ (cm³)",
        series: [
          { name: "Model curve", color: "#fbbf24", points: curve },
          {
            name: "Recorded runs",
            color: "#f472b6",
            points: readings.map((r) => ({ x: 60, y: Number(r["V at 60 s (cm³)"]) })),
          },
        ],
      },
    });
  }, [onUpdate, readings, k, rate, arrhenius, tempC, conc, catalyst, t, curve]);

  function record() {
    setReadings((prev) => [
      ...prev,
      {
        "T (°C)": tempC,
        "Conc. (M)": conc,
        Catalyst: catalyst ? "MnO₂" : "none",
        "V at 60 s (cm³)": Number(volume(60).toFixed(1)),
        "Initial rate (cm³/s)": Number(rate.toFixed(3)),
      },
    ]);
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-slate-950/40 p-3">
          <div className="flex justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            <span>Temperature</span>
            <span className="text-amber-200">{tempC} °C</span>
          </div>
          <input
            type="range"
            min={10}
            max={60}
            step={1}
            value={tempC}
            onChange={(event) => setTempC(Number(event.target.value))}
            className="mt-2 w-full accent-amber-400"
            aria-label="Temperature"
          />
        </div>
        <div className="rounded-xl border border-white/10 bg-slate-950/40 p-3">
          <div className="flex justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            <span>HCl concentration</span>
            <span className="text-amber-200">{conc.toFixed(2)} M</span>
          </div>
          <input
            type="range"
            min={0.1}
            max={1}
            step={0.05}
            value={conc}
            onChange={(event) => setConc(Number(event.target.value))}
            className="mt-2 w-full accent-amber-400"
            aria-label="Concentration"
          />
        </div>
        <div>
          <span className={labelClass}>Catalyst</span>
          <button
            type="button"
            onClick={() => setCatalyst((c) => !c)}
            className={`w-full rounded-xl border px-3 py-2 text-sm font-semibold transition ${
              catalyst
                ? "border-amber-400/60 bg-amber-400/15 text-amber-100"
                : "border-white/10 bg-slate-950/50 text-slate-400"
            }`}
          >
            {catalyst ? "MnO₂ added" : "No catalyst"}
          </button>
        </div>
      </div>

      <div className="grid gap-3 lg:grid-cols-[1fr_240px]">
        <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-3">
          <svg viewBox="0 0 420 200" className="w-full">
            <rect x="30" y="30" width="360" height="140" rx="8" fill="rgba(251,191,36,0.05)" stroke="#334155" />
            <rect x="30" y={170 - (volume(t) / VMAX) * 140} width="360" height={(volume(t) / VMAX) * 140} fill="#fbbf24" opacity={0.22} />
            {Array.from({ length: 9 }).map((_, index) => (
              <line key={index} x1={30 + index * 45} y1="30" x2={30 + index * 45} y2="170" stroke="rgba(148,163,184,0.12)" />
            ))}
            <text x="40" y="50" fontSize="11" fill="#fde68a">
              Gas syringe — {fmt(volume(t), 1)} cm³ H₂
            </text>
            <text x="40" y="66" fontSize="10" fill="#94a3b8">
              t = {fmt(t, 1)} s · rate ≈ {fmt(rate, 2)} cm³/s
            </text>
            <circle cx="330" cy="150" r="10" fill="#f472b6" opacity={0.8}>
              {running ? <animate attributeName="cy" values="150;40;150" dur="2.4s" repeatCount="indefinite" /> : null}
            </circle>
          </svg>
        </div>
        <div className="space-y-2">
          <Mini label="Rate constant k" value={`${k.toExponential(2)} s⁻¹`} />
          <Mini label="Initial rate" value={`${fmt(rate, 3)} cm³/s`} />
          <Mini label="Ea from your data" value={`${fmt(arrhenius.ea / 1000, 1)} kJ/mol`} />
          <button type="button" className={btnPrimary} onClick={record}>
            ＋ Record run
          </button>
          <button
            type="button"
            className={btnGhost}
            onClick={() => {
              setReadings([]);
              setT(0);
            }}
          >
            Clear runs
          </button>
          <Badge tone="amber">{readings.length} runs</Badge>
        </div>
      </div>
      <p className="text-xs text-slate-500">
        Change one variable at a time. Record at least three temperatures (without catalyst) so the ln k against 1/T graph
        can give an activation energy.
      </p>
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
