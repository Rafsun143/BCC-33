import Link from "next/link";
import { notFound } from "next/navigation";
import { and, asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { courses, lessons, progress } from "@/db/schema";
import { ensureSeeded } from "@/db/seed";
import { CoursePlayer } from "@/components/course-player";
import { Badge } from "@/components/ui";

export const dynamic = "force-dynamic";

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let course: typeof courses.$inferSelect | null = null;
  let lessonRows: (typeof lessons.$inferSelect)[] = [];
  let saved: typeof progress.$inferSelect | null = null;

  try {
    await ensureSeeded();
    const [courseRow] = await db.select().from(courses).where(eq(courses.slug, slug)).limit(1);
    course = courseRow ?? null;
    if (course) {
      lessonRows = await db.select().from(lessons).where(eq(lessons.courseSlug, slug)).orderBy(asc(lessons.position));
      const [progressRow] = await db
        .select()
        .from(progress)
        .where(and(eq(progress.courseSlug, slug), eq(progress.learner, "Guest student")))
        .limit(1);
      saved = progressRow ?? null;
    }
  } catch {
    course = null;
  }

  if (!course) notFound();

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
        <Link href="/learn" className="hover:text-emerald-300">
          OpenLearn
        </Link>
        <span>/</span>
        <span className="text-slate-300">{course.title}</span>
      </div>

      <header className="rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-500/10 via-transparent to-transparent p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="emerald">free course</Badge>
          <Badge tone="slate">{course.level}</Badge>
          <Badge tone="slate">{course.language}</Badge>
        </div>
        <h1 className="mt-2 text-2xl font-black tracking-tight text-white sm:text-3xl">{course.title}</h1>
        <p className="mt-1 max-w-3xl text-sm leading-relaxed text-slate-300">{course.description}</p>
        <p className="mt-2 text-xs text-slate-500">
          Instructor: {course.instructor} · {lessonRows.length} lessons · {course.durationMinutes} minutes total
        </p>
      </header>

      <CoursePlayer
        courseSlug={course.slug}
        lessons={lessonRows.map((lesson) => ({
          id: lesson.id,
          position: lesson.position,
          title: lesson.title,
          summary: lesson.summary,
          keyPoints: lesson.keyPoints ?? [],
          durationMinutes: lesson.durationMinutes,
          quiz: lesson.quiz ?? [],
        }))}
        initialCompleted={saved?.completedLessons ?? []}
      />
    </div>
  );
}
