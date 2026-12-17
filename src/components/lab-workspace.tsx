"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import type { LabDefinition, LabUpdate } from "@/lib/lab-types";
import { LineChart } from "@/components/chart";
import { Accordion, Badge, Card, btnGhost, btnPrimary, inputClass, labelClass } from "@/components/ui";
import { CircuitLab } from "@/components/labs/circuit-lab";
import { PendulumLab, RefractionLab } from "@/components/labs/physics-labs";
import { KineticsLab, TitrationLab } from "@/components/labs/chemistry-labs";

const LAB_COMPONENTS: Record<string, (props: { onUpdate: (u: LabUpdate) => void }) => React.ReactElement> = {
  "ohms-law-circuit": CircuitLab,
  "simple-pendulum": PendulumLab,
  "refraction-snell": RefractionLab,
  "acid-base-titration": TitrationLab,
  "reaction-rate-kinetics": KineticsLab,
  "series-parallel-network": CircuitLab,
};

export function LabWorkspace({
  lab,
  recentRuns,
}: {
  lab: LabDefinition;
  recentRuns: { id: number; studentName: string; createdAt: string; score: number }[];
}) {
  const router = useRouter();
  const [update, setUpdate] = useState<LabUpdate | null>(null);
  const [completed, setCompleted] = useState<number[]>([]);
  const [studentName, setStudentName] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleUpdate = useCallback((next: LabUpdate) => setUpdate(next), []);
  const LabComponent = LAB_COMPONENTS[lab.slug] ?? CircuitLab;

  async function save() {
    setSaving(true);
    setError(null);
    try {
      const response = await fetch("/api/lab/runs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          labSlug: lab.slug,
          labTitle: lab.title,
          studentName: studentName || "Guest student",
          readings: update?.readings ?? [],
          columns: update?.columns ?? [],
          calculations: update?.calcs ?? [],
          conclusion: lab.conclusion,
          status: update?.status ?? "",
        }),
      });
      const payload = (await response.json()) as { id?: number; error?: string };
      if (!response.ok || !payload.id) throw new Error(payload.error ?? "Could not save the run");
      router.push(`/lab/${lab.slug}/report?run=${payload.id}`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save the run");
    } finally {
      setSaving(false);
    }
  }

  const readings = update?.readings ?? [];
  const columns = update?.columns ?? [];

  return (
    <div className="space-y-5">
      <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
        <Card className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-cyan-300">Interactive bench</h2>
            <Badge tone="emerald">{update?.status ? "live" : "ready"}</Badge>
          </div>
          <LabComponent onUpdate={handleUpdate} />
          <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 px-3 py-2 text-xs text-cyan-100">
            {update?.status ?? "Adjust the controls to begin."}
          </div>
        </Card>

        <div className="space-y-5">
          <Card>
            <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-violet-300">Guided procedure</h2>
            <ol className="space-y-2">
              {lab.procedure.map((step, index) => {
                const done = completed.includes(index);
                return (
                  <li key={step.title}>
                    <button
                      type="button"
                      onClick={() =>
                        setCompleted((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]))
                      }
                      className={`flex w-full items-start gap-2.5 rounded-xl border px-3 py-2 text-left transition ${
                        done
                          ? "border-emerald-400/40 bg-emerald-400/10"
                          : "border-white/10 bg-slate-950/40 hover:border-white/20"
                      }`}
                    >
                      <span
                        className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-bold ${
                          done ? "bg-emerald-400 text-slate-950" : "bg-white/10 text-slate-300"
                        }`}
                      >
                        {done ? "✓" : index + 1}
                      </span>
                      <span>
                        <span className={`block text-xs font-bold ${done ? "text-emerald-200" : "text-slate-100"}`}>
                          {step.title}
                        </span>
                        <span className="block text-[11px] leading-snug text-slate-400">{step.detail}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </Card>

          <Card>
            <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-emerald-300">Automatic calculations</h2>
            <div className="space-y-2">
              {(update?.calcs ?? []).map((calc) => (
                <div key={calc.label} className="rounded-lg border border-white/10 bg-slate-950/40 px-3 py-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[11px] text-slate-400">{calc.label}</span>
                    <span className="font-mono text-xs font-bold text-emerald-200">{calc.value}</span>
                  </div>
                  {calc.formula ? <p className="mt-0.5 font-mono text-[10px] text-slate-500">{calc.formula}</p> : null}
                </div>
              ))}
              {(update?.calcs ?? []).length === 0 ? (
                <p className="text-xs text-slate-500">Calculations appear as you change the controls.</p>
              ) : null}
            </div>
          </Card>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
        <Card>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-cyan-300">Virtual observation table</h2>
            <Badge tone="cyan">{readings.length} rows</Badge>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="px-2 py-2 font-semibold text-slate-500">#</th>
                  {columns.map((column) => (
                    <th key={column} className="px-2 py-2 font-semibold text-slate-400">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {readings.map((row, index) => (
                  <tr key={index} className="border-b border-white/5 text-slate-300">
                    <td className="px-2 py-1.5 text-slate-500">{index + 1}</td>
                    {columns.map((column) => (
                      <td key={column} className="px-2 py-1.5 font-mono">
                        {String(row[column] ?? "—")}
                      </td>
                    ))}
                  </tr>
                ))}
                {readings.length === 0 ? (
                  <tr>
                    <td colSpan={columns.length + 1} className="px-2 py-6 text-center text-slate-500">
                      No readings yet — press “Record reading” on the bench.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </Card>

        <Card>
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-violet-300">Graph</h2>
          {update?.graph ? (
            <LineChart graph={update.graph} height={230} />
          ) : (
            <p className="text-xs text-slate-500">The graph is generated automatically from your readings.</p>
          )}
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_1fr]">
        <Card>
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-amber-300">Viva questions & answers</h2>
          <Accordion items={lab.viva} />
        </Card>

        <Card className="space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-300">Save & export</h2>
          <div>
            <label className={labelClass} htmlFor="student-name">
              Your name (printed on the report)
            </label>
            <input
              id="student-name"
              className={inputClass}
              placeholder="e.g. Ayesha Rahman"
              value={studentName}
              onChange={(event) => setStudentName(event.target.value)}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={btnPrimary} onClick={save} disabled={saving || readings.length === 0}>
              {saving ? "Saving…" : "📄 Generate PDF lab report"}
            </button>
            <button type="button" className={btnGhost} onClick={() => window.print()}>
              Print this page
            </button>
          </div>
          {readings.length === 0 ? (
            <p className="text-xs text-amber-200/80">Record at least one reading before generating the report.</p>
          ) : null}
          {error ? <p className="text-xs text-rose-300">{error}</p> : null}
          <div className="rounded-xl border border-white/10 bg-slate-950/40 p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Recent saved runs</p>
            {recentRuns.length === 0 ? (
              <p className="mt-1 text-xs text-slate-500">No saved runs yet for this experiment.</p>
            ) : (
              <ul className="mt-2 space-y-1.5">
                {recentRuns.slice(0, 4).map((run) => (
                  <li key={run.id}>
                    <a
                      href={`/lab/${lab.slug}/report?run=${run.id}`}
                      className="flex items-center justify-between rounded-lg border border-white/10 px-2.5 py-1.5 text-xs text-slate-300 hover:border-cyan-400/40 hover:text-white"
                    >
                      <span className="truncate">{run.studentName}</span>
                      <span className="text-slate-500">{new Date(run.createdAt).toLocaleDateString()}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
