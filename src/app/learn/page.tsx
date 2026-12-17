import Link from "next/link";
import { asc } from "drizzle-orm";
import { db } from "@/db";
import { courses, lessons, progress } from "@/db/schema";
import { ensureSeeded } from "@/db/seed";
import { Badge, Card, ProgressBar } from "@/components/ui";

export const dynamic = "force-dynamic";

export const metadata = { title: "OpenLearn — free courses, notes and quizzes" };

const CATEGORY_LABEL: Record<string, string> = {
  school: "School",
  college: "College",
  university: "University",
  programming: "Programming",
};

export default async function LearnPage() {
  let rows: (typeof courses.$inferSelect)[] = [];
  let lessonCounts: Record<string, number> = {};
  let progressRows: (typeof progress.$inferSelect)[] = [];
  try {
    await ensureSeeded();
    const [courseRows, lessonRows, progressRowsRaw] = await Promise.all([
      db.select().from(courses).orderBy(asc(courses.id)),
      db.select({ courseSlug: lessons.courseSlug, id: lessons.id }).from(lessons),
      db.select().from(progress),
    ]);
    rows = courseRows;
    progressRows = progressRowsRaw;
    lessonCounts = lessonRows.reduce<Record<string, number>>((accumulator, lesson) => {
      accumulator[lesson.courseSlug] = (accumulator[lesson.courseSlug] ?? 0) + 1;
      return accumulator;
    }, {});
  } catch {
    rows = [];
  }

  const categories = ["all", "school", "college", "university", "programming"];

  return (
    <div className="space-y-6">
      <header className="rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-500/15 via-transparent to-transparent p-6 sm:p-8">
        <Badge tone="emerald">OpenLearn · 100% free</Badge>
        <h1 className="mt-3 text-3xl font-black tracking-tight text-white">Learn anything, pay nothing</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
          Beginner-friendly courses for school, college and university students — plus programming tracks. Every lesson has
          notes, key points and a practice quiz, and your progress is saved automatically.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {categories.map((category) => (
            <span
              key={category}
              className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold capitalize text-slate-300"
            >
              {category === "all" ? "All levels" : CATEGORY_LABEL[category]}
            </span>
          ))}
        </div>
      </header>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {rows.map((course) => {
          const total = lessonCounts[course.slug] ?? 0;
          const saved = progressRows.find((row) => row.courseSlug === course.slug);
          const done = saved?.completedLessons?.length ?? 0;
          const percent = total === 0 ? 0 : Math.round((done / total) * 100);
          return (
            <Link key={course.slug} href={`/learn/${course.slug}`} className="group">
              <Card className="h-full transition group-hover:-translate-y-0.5 group-hover:border-emerald-400/40">
                <div className="flex items-start justify-between gap-2">
                  <Badge tone={course.accent}>{CATEGORY_LABEL[course.category] ?? course.category}</Badge>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">{course.level}</span>
                </div>
                <h2 className="mt-2 text-base font-bold text-white">{course.title}</h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">{course.description}</p>
                <p className="mt-2 text-[11px] text-slate-500">
                  {course.instructor} · {total} lessons · {course.durationMinutes} min · {course.language}
                </p>
                <div className="mt-3">
                  <div className="mb-1 flex justify-between text-[10px] text-slate-500">
                    <span>Progress</span>
                    <span>{percent}%</span>
                  </div>
                  <ProgressBar value={percent} tone={percent === 100 ? "emerald" : "cyan"} />
                </div>
                <p className="mt-2 text-[11px] font-bold text-emerald-300">Open course →</p>
              </Card>
            </Link>
          );
        })}
      </div>

      <Card>
        <h2 className="text-sm font-bold uppercase tracking-wider text-cyan-300">Why OpenLearn is free</h2>
        <p className="mt-2 text-xs leading-relaxed text-slate-400">
          There is no subscription, no locked lesson and no paywall. Courses are written for self-study: read the key points,
          attempt the quiz, mark the lesson complete and move on. Your progress is stored in PostgreSQL so you can return any
          time.
        </p>
      </Card>
    </div>
  );
}
