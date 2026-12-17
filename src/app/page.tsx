import Link from "next/link";
import { count } from "drizzle-orm";
import { db } from "@/db";
import { courses, labRuns, lectures, questions, scholarships } from "@/db/schema";
import { ensureSeeded } from "@/db/seed";
import { LABS } from "@/lib/labs";
import { Badge, Card } from "@/components/ui";

export const dynamic = "force-dynamic";

const TOOLS = [
  {
    href: "/lab",
    name: "VirtualLab",
    tagline: "Virtual physics, chemistry & electronics labs",
    description: "Interactive equipment, live calculations, graphs, observation tables and PDF lab reports.",
    tone: "cyan",
    icon: "🧪",
  },
  {
    href: "/vault",
    name: "QuestionVault",
    tagline: "Previous year question bank",
    description: "Search by institution, department, subject and year. Bookmark, download papers and take mock tests.",
    tone: "violet",
    icon: "🗂️",
  },
  {
    href: "/simplify",
    name: "EasyLearn AI",
    tagline: "English → simple English + Bangla",
    description: "Paste any passage to simplify it, get Bangla explanations, word meanings, examples and MCQs.",
    tone: "emerald",
    icon: "🪄",
  },
  {
    href: "/notes",
    name: "NoteGen",
    tagline: "Chapter-wise AI class notes",
    description: "Choose course, semester and chapter to generate short or detailed notes with formulas and MCQs.",
    tone: "amber",
    icon: "📘",
  },
  {
    href: "/tutor",
    name: "AskMyTutor",
    tagline: "Friendly AI doubt solver",
    description: "Ask anything and get a step-by-step explanation, Bangla gloss, formulas and practice questions.",
    tone: "sky",
    icon: "🎓",
  },
  {
    href: "/replay",
    name: "ClassReplay",
    tagline: "Missed class recovery",
    description: "Turn a lecture transcript into a summary, notes, important topics, MCQs and a short video script.",
    tone: "rose",
    icon: "🎬",
  },
  {
    href: "/learn",
    name: "OpenLearn",
    tagline: "100% free courses & quizzes",
    description: "School, college, university and programming courses with progress tracking. No subscription.",
    tone: "emerald",
    icon: "🌱",
  },
  {
    href: "/scholarships",
    name: "ScholarshipHub",
    tagline: "Verified scholarship finder",
    description: "Search government and international scholarships by country, level and subject with deadlines.",
    tone: "amber",
    icon: "🏅",
  },
  {
    href: "/documents",
    name: "StudyMate AI",
    tagline: "PDF, slide & lecture explainer",
    description: "Upload or paste a document to get slide-by-slide explanations, notes, key terms, MCQs and audio script.",
    tone: "violet",
    icon: "📄",
  },
  {
    href: "/planner",
    name: "AI Planner",
    tagline: "Day-by-day exam plan from the AI API",
    description: "POST /api/ai with action study-plan returns a personalised plan plus recommended questions and courses.",
    tone: "cyan",
    icon: "🗓️",
  },
];

export default async function HomePage() {
  let stats = { questions: 0, courses: 0, scholarships: 0, lectures: 0, runs: 0 };
  try {
    await ensureSeeded();
    const [q, c, s, l, r] = await Promise.all([
      db.select({ value: count() }).from(questions),
      db.select({ value: count() }).from(courses),
      db.select({ value: count() }).from(scholarships),
      db.select({ value: count() }).from(lectures),
      db.select({ value: count() }).from(labRuns),
    ]);
    stats = {
      questions: q[0]?.value ?? 0,
      courses: c[0]?.value ?? 0,
      scholarships: s[0]?.value ?? 0,
      lectures: l[0]?.value ?? 0,
      runs: r[0]?.value ?? 0,
    };
  } catch {
    stats = { questions: 0, courses: 0, scholarships: 0, lectures: 0, runs: 0 };
  }

  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/15 via-violet-500/10 to-transparent p-6 sm:p-12">
        <div className="grid-lines absolute inset-0 opacity-40" />
        <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <Badge tone="cyan">Free · Offline-friendly · Built for Bangladeshi students</Badge>
            <h1 className="mt-4 text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl">
              The whole university lab,
              <span className="bg-gradient-to-r from-cyan-300 to-violet-300 bg-clip-text text-transparent"> in your browser.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              VirtualLab is a complete study suite: run real physics, chemistry and electronics experiments, revise with a
              previous-year question bank, simplify hard English into Bangla, generate class notes, solve doubts, recover
              missed lectures, learn free courses and track scholarships — all in one place.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/lab"
                className="rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
              >
                Enter the virtual lab →
              </Link>
              <Link
                href="/vault"
                className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-bold text-slate-100 transition hover:bg-white/10"
              >
                Browse question bank
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Lab experiments", value: LABS.length },
              { label: "Past questions", value: stats.questions },
              { label: "Free courses", value: stats.courses },
              { label: "Scholarships", value: stats.scholarships },
              { label: "Lecture recoveries", value: stats.lectures },
              { label: "Lab reports saved", value: stats.runs },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
                <p className="text-2xl font-black text-white">{item.value}</p>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300/80">One platform, ten tools</p>
            <h2 className="mt-1 text-2xl font-bold text-white">Everything a student needs</h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Every tool is functional — data is stored in PostgreSQL, so your bookmarks, notes and progress persist.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((tool) => (
            <Link key={tool.href} href={tool.href} className="group">
              <Card className="h-full transition group-hover:-translate-y-0.5 group-hover:border-cyan-400/40">
                <div className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-lg">
                    {tool.icon}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-white">{tool.name}</h3>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-cyan-300/80">{tool.tagline}</p>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-400">{tool.description}</p>
                <p className="mt-3 text-[11px] font-bold text-cyan-300 opacity-0 transition group-hover:opacity-100">
                  Open tool →
                </p>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-300/80">Featured experiments</p>
            <h2 className="mt-1 text-2xl font-bold text-white">Start with these three benches</h2>
          </div>
          <Link href="/lab" className="text-xs font-bold text-cyan-300 hover:text-cyan-200">
            All {LABS.length} experiments →
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {LABS.slice(0, 3).map((lab) => (
            <Link key={lab.slug} href={`/lab/${lab.slug}`} className="group">
              <Card className="h-full transition group-hover:-translate-y-0.5 group-hover:border-violet-400/40">
                <p className="text-2xl">{lab.icon}</p>
                <h3 className="mt-2 text-base font-bold text-white">{lab.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">{lab.summary}</p>
                <div className="mt-3 flex items-center gap-2">
                  <Badge tone={lab.subject === "physics" ? "violet" : lab.subject === "chemistry" ? "emerald" : "cyan"}>
                    {lab.subject}
                  </Badge>
                  <span className="text-[11px] text-slate-500">{lab.durationMinutes} min</span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          {
            title: "1. Practise the experiment",
            body: "Pick a lab, change the variables and watch the instruments respond. Every reading lands in a virtual observation table.",
          },
          {
            title: "2. Check the physics",
            body: "Automatic calculations, error analysis and a live graph show whether your result agrees with theory.",
          },
          {
            title: "3. Export and revise",
            body: "Generate a PDF lab report, then revise the same topic with viva questions, notes and past-year questions.",
          },
        ].map((step) => (
          <Card key={step.title}>
            <h3 className="text-sm font-bold text-white">{step.title}</h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">{step.body}</p>
          </Card>
        ))}
      </section>
    </div>
  );
}
