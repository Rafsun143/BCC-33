import Link from "next/link";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { labRuns } from "@/db/schema";
import { getLab } from "@/lib/labs";
import { PrintButton } from "@/components/print-button";

export const dynamic = "force-dynamic";

export default async function LabReportPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ run?: string }>;
}) {
  const { slug } = await params;
  const { run } = await searchParams;
  const lab = getLab(slug);

  let record: typeof labRuns.$inferSelect | null = null;
  if (run) {
    try {
      const [row] = await db.select().from(labRuns).where(eq(labRuns.id, Number(run))).limit(1);
      record = row ?? null;
    } catch {
      record = null;
    }
  }

  if (!lab || !record) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-white/10 bg-white/[0.04] p-8 text-center">
        <p className="text-lg font-bold text-white">No saved run found</p>
        <p className="mt-2 text-sm text-slate-400">
          Record at least one reading on the lab bench, then press “Generate PDF lab report”.
        </p>
        <Link
          href={`/lab/${slug}`}
          className="mt-4 inline-flex rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-4 py-2 text-sm font-bold text-slate-950"
        >
          Back to the bench
        </Link>
      </div>
    );
  }

  const columns = record.columns ?? [];
  const readings = record.readings ?? [];
  const calculations = record.calculations ?? [];

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 no-print">
        <Link href={`/lab/${slug}`} className="text-xs font-semibold text-slate-400 hover:text-cyan-300">
          ← Back to the bench
        </Link>
        <PrintButton />
      </div>

      <article className="print-plain space-y-6 rounded-3xl border border-white/10 bg-white p-8 text-slate-900 shadow-2xl">
        <header className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-slate-900 pb-4">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-700">VirtualLab</p>
            <h1 className="mt-1 text-2xl font-black">{lab.title}</h1>
            <p className="text-sm text-slate-600">
              {lab.subject.toUpperCase()} · {lab.level} · {lab.difficulty}
            </p>
          </div>
          <div className="text-right text-xs text-slate-600">
            <p>
              <span className="font-bold text-slate-900">Student:</span> {record.studentName}
            </p>
            <p>
              <span className="font-bold text-slate-900">Date:</span>{" "}
              {new Date(record.createdAt).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}
            </p>
            <p>
              <span className="font-bold text-slate-900">Run ID:</span> #{record.id}
            </p>
            <p>
              <span className="font-bold text-slate-900">Completeness:</span> {record.score}%
            </p>
          </div>
        </header>

        <section>
          <h2 className="text-sm font-black uppercase tracking-wider text-slate-700">1. Aim</h2>
          <p className="mt-1 text-sm leading-relaxed">{lab.objective}</p>
        </section>

        <section>
          <h2 className="text-sm font-black uppercase tracking-wider text-slate-700">2. Apparatus</h2>
          <ul className="mt-1 grid gap-1 text-sm sm:grid-cols-2">
            {lab.apparatus.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-sm font-black uppercase tracking-wider text-slate-700">3. Observation table</h2>
          <table className="mt-2 w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-400">
                <th className="py-1 pr-2">#</th>
                {columns.map((column) => (
                  <th key={column} className="py-1 pr-2 font-bold">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {readings.map((row, index) => (
                <tr key={index} className="border-b border-slate-200">
                  <td className="py-1 pr-2">{index + 1}</td>
                  {columns.map((column) => (
                    <td key={column} className="py-1 pr-2 font-mono">
                      {String(row[column] ?? "—")}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section>
          <h2 className="text-sm font-black uppercase tracking-wider text-slate-700">4. Calculations</h2>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {calculations.map((calc) => (
              <div key={calc.label} className="rounded-lg border border-slate-300 px-3 py-2 text-xs">
                <p className="font-bold">{calc.label}</p>
                <p className="font-mono text-slate-800">{calc.value}</p>
                {calc.formula ? <p className="text-[10px] text-slate-500">{calc.formula}</p> : null}
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-sm font-black uppercase tracking-wider text-slate-700">5. Result & conclusion</h2>
          <p className="mt-1 text-sm leading-relaxed">{record.conclusion || lab.conclusion}</p>
          {record.status ? <p className="mt-2 text-xs italic text-slate-600">Live status: {record.status}</p> : null}
        </section>

        <section>
          <h2 className="text-sm font-black uppercase tracking-wider text-slate-700">6. Viva questions</h2>
          <ol className="mt-1 space-y-2 text-xs">
            {lab.viva.slice(0, 4).map((item, index) => (
              <li key={item.q}>
                <p className="font-bold">
                  Q{index + 1}. {item.q}
                </p>
                <p className="text-slate-700">{item.a}</p>
              </li>
            ))}
          </ol>
        </section>

        <footer className="flex items-end justify-between border-t border-slate-300 pt-4 text-xs text-slate-600">
          <p>Precautions: {lab.safety[0]}</p>
          <p className="text-right">
            Signature of student
            <span className="mt-6 block w-40 border-t border-slate-400" />
          </p>
        </footer>
      </article>

      <p className="text-center text-xs text-slate-500 no-print">
        Tip: choose “Save as PDF” in the print dialog to download this report.
      </p>
    </div>
  );
}
