import Link from "next/link";
import { notFound } from "next/navigation";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { labRuns } from "@/db/schema";
import { getLab } from "@/lib/labs";
import { LabWorkspace } from "@/components/lab-workspace";
import { Badge, Card } from "@/components/ui";

export const dynamic = "force-dynamic";

export default async function LabDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lab = getLab(slug);
  if (!lab) notFound();

  let recentRuns: { id: number; studentName: string; createdAt: string; score: number }[] = [];
  try {
    const rows = await db
      .select({
        id: labRuns.id,
        studentName: labRuns.studentName,
        createdAt: labRuns.createdAt,
        score: labRuns.score,
      })
      .from(labRuns)
      .where(eq(labRuns.labSlug, slug))
      .orderBy(desc(labRuns.createdAt))
      .limit(5);
    recentRuns = rows.map((row) => ({ ...row, createdAt: row.createdAt.toISOString() }));
  } catch {
    recentRuns = [];
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
        <Link href="/lab" className="hover:text-cyan-300">
          Virtual Lab
        </Link>
        <span>/</span>
        <span className="text-slate-300">{lab.title}</span>
      </div>

      <header className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone={lab.subject === "physics" ? "violet" : lab.subject === "chemistry" ? "emerald" : "cyan"}>
                {lab.icon} {lab.subject}
              </Badge>
              <Badge tone="slate">{lab.level}</Badge>
              <Badge tone="slate">{lab.durationMinutes} min</Badge>
              <Badge tone="amber">{lab.difficulty}</Badge>
            </div>
            <h1 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl">{lab.title}</h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{lab.summary}</p>
          </div>
          <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-3 text-xs text-cyan-100">
            <p className="font-bold uppercase tracking-wider text-cyan-300">Aim</p>
            <p className="mt-1 max-w-xs leading-relaxed">{lab.objective}</p>
          </div>
        </div>
      </header>

      <LabWorkspace lab={lab} recentRuns={recentRuns} />

      <div className="grid gap-5 lg:grid-cols-3">
        <Card>
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-violet-300">Theory</h2>
          <ul className="space-y-2 text-xs leading-relaxed text-slate-300">
            {lab.theory.map((line) => (
              <li key={line} className="flex gap-2">
                <span className="text-violet-400">▸</span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-emerald-300">Apparatus & formulas</h2>
          <ul className="space-y-1.5 text-xs text-slate-300">
            {lab.apparatus.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-emerald-400">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 space-y-2 border-t border-white/10 pt-3">
            {lab.formulas.map((formula) => (
              <div key={formula.label} className="rounded-lg border border-white/10 bg-slate-950/50 px-2.5 py-1.5">
                <p className="font-mono text-xs font-bold text-cyan-200">{formula.expression}</p>
                <p className="text-[10px] text-slate-500">
                  {formula.label}
                  {formula.note ? ` — ${formula.note}` : ""}
                </p>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-amber-300">Safety & expected result</h2>
          <ul className="space-y-1.5 text-xs text-slate-300">
            {lab.safety.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-amber-400">⚠</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 rounded-xl border border-white/10 bg-slate-950/50 p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Expected conclusion</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">{lab.conclusion}</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
