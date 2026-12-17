import Link from "next/link";
import { LABS, SUBJECT_LABEL } from "@/lib/labs";
import { Badge, Card, SectionHeading } from "@/components/ui";

export const metadata = {
  title: "Virtual Lab — Physics, Chemistry & Electronics experiments",
};

const SUBJECTS = ["physics", "chemistry", "electronics"] as const;

export default function LabIndexPage() {
  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/10 via-violet-500/10 to-transparent p-6 sm:p-10">
        <div className="grid-lines absolute inset-0 opacity-40" />
        <div className="relative max-w-3xl">
          <Badge tone="cyan">Virtual University Lab Simulator</Badge>
          <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
            Practise real experiments — any time, anywhere
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Six fully interactive experiments across physics, chemistry and electronics. Change the variables, watch the
            instruments respond, record readings in a virtual observation table and export a lab report as PDF.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs">
            {[
              "Interactive equipment",
              "Live calculations",
              "Auto-generated graphs",
              "Observation tables",
              "PDF lab reports",
              "Viva Q&A",
            ].map((item) => (
              <span key={item} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-slate-300">
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {SUBJECTS.map((subject) => {
        const labs = LABS.filter((lab) => lab.subject === subject);
        if (labs.length === 0) return null;
        return (
          <section key={subject}>
            <SectionHeading
              eyebrow={`${labs.length} experiment${labs.length > 1 ? "s" : ""}`}
              title={`${SUBJECT_LABEL[subject]} lab`}
              description={
                subject === "physics"
                  ? "Mechanics and optics experiments with real measurement uncertainty."
                  : subject === "chemistry"
                    ? "Volumetric and kinetic experiments with live pH and rate calculations."
                    : "Circuit building, meter readings and network analysis."
              }
            />
            <div className="grid gap-4 md:grid-cols-2">
              {labs.map((lab) => (
                <Link key={lab.slug} href={`/lab/${lab.slug}`} className="group">
                  <Card className="h-full transition group-hover:-translate-y-0.5 group-hover:border-cyan-400/40">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-2xl">{lab.icon}</p>
                        <h3 className="mt-2 text-lg font-bold text-white">{lab.title}</h3>
                        <p className="mt-1 text-sm text-slate-400">{lab.summary}</p>
                      </div>
                      <Badge tone={lab.subject === "physics" ? "violet" : lab.subject === "chemistry" ? "emerald" : "cyan"}>
                        {lab.difficulty}
                      </Badge>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
                      <span className="rounded-full border border-white/10 px-2 py-0.5">{lab.level}</span>
                      <span className="rounded-full border border-white/10 px-2 py-0.5">{lab.durationMinutes} min</span>
                      <span className="rounded-full border border-white/10 px-2 py-0.5">{lab.viva.length} viva Qs</span>
                      <span className="ml-auto font-semibold text-cyan-300 group-hover:text-cyan-200">Open bench →</span>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
