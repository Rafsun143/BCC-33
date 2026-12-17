import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { progress } from "@/db/schema";

export const dynamic = "force-dynamic";

const LEARNER = "Guest student";

export async function GET(request: Request) {
  const courseSlug = new URL(request.url).searchParams.get("course") ?? "";
  try {
    if (!courseSlug) return Response.json({ progress: null });
    const [row] = await db
      .select()
      .from(progress)
      .where(and(eq(progress.learner, LEARNER), eq(progress.courseSlug, courseSlug)))
      .limit(1);
    return Response.json({ progress: row ?? null });
  } catch {
    return Response.json({ progress: null });
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      courseSlug?: string;
      completedLessons?: number[];
      quizScore?: number;
      quizTotal?: number;
    };
    if (!body.courseSlug) return Response.json({ error: "courseSlug is required" }, { status: 400 });

    const values = {
      learner: LEARNER,
      courseSlug: body.courseSlug,
      completedLessons: body.completedLessons ?? [],
      quizScore: body.quizScore ?? 0,
      quizTotal: body.quizTotal ?? 0,
      updatedAt: new Date(),
    };

    const [existing] = await db
      .select()
      .from(progress)
      .where(and(eq(progress.learner, LEARNER), eq(progress.courseSlug, body.courseSlug)))
      .limit(1);

    if (existing) {
      const [row] = await db.update(progress).set(values).where(eq(progress.id, existing.id)).returning();
      return Response.json({ progress: row });
    }
    const [row] = await db.insert(progress).values(values).returning();
    return Response.json({ progress: row }, { status: 201 });
  } catch {
    return Response.json({ error: "Could not save progress" }, { status: 500 });
  }
}
