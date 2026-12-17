import { and, asc, desc, eq, ilike, or, sql } from "drizzle-orm";
import { db } from "@/db";
import { bookmarks, practiceAttempts, questions } from "@/db/schema";
import { ensureSeeded } from "@/db/seed";

export const dynamic = "force-dynamic";

export type VaultQuestion = {
  id: number;
  institution: string;
  institutionType: string;
  department: string;
  subject: string;
  year: number;
  paperTitle: string;
  questionText: string;
  questionType: string;
  options: string[];
  answerIndex: number | null;
  marks: number;
  difficulty: string;
  isImportant: boolean;
  tags: string[];
  downloads: number;
};

export type VaultFacets = {
  institutions: string[];
  departments: string[];
  subjects: string[];
  years: number[];
};

export type VaultResponse = {
  questions: VaultQuestion[];
  facets: VaultFacets;
  bookmarkedIds: number[];
  total: number;
};

async function loadFacets(): Promise<VaultFacets> {
  const [institutions, departments, subjects, years] = await Promise.all([
    db.selectDistinct({ value: questions.institution }).from(questions).orderBy(asc(questions.institution)),
    db.selectDistinct({ value: questions.department }).from(questions).orderBy(asc(questions.department)),
    db.selectDistinct({ value: questions.subject }).from(questions).orderBy(asc(questions.subject)),
    db.selectDistinct({ value: questions.year }).from(questions).orderBy(desc(questions.year)),
  ]);
  return {
    institutions: institutions.map((row) => row.value),
    departments: departments.map((row) => row.value),
    subjects: subjects.map((row) => row.value),
    years: years.map((row) => row.value),
  };
}

export async function GET(request: Request) {
  try {
    await ensureSeeded();
    const params = new URL(request.url).searchParams;
    const institution = params.get("institution") ?? "";
    const type = params.get("type") ?? "";
    const department = params.get("department") ?? "";
    const subject = params.get("subject") ?? "";
    const year = params.get("year") ?? "";
    const query = params.get("q") ?? "";
    const important = params.get("important") === "1";
    const bookmarkedOnly = params.get("bookmarks") === "1";
    const limit = Math.min(Number(params.get("limit") ?? 60), 200);

    const conditions = [];
    if (institution) conditions.push(eq(questions.institution, institution));
    if (type) conditions.push(eq(questions.institutionType, type));
    if (department) conditions.push(eq(questions.department, department));
    if (subject) conditions.push(eq(questions.subject, subject));
    if (year) conditions.push(eq(questions.year, Number(year)));
    if (important) conditions.push(eq(questions.isImportant, true));
    if (query) {
      const like = `%${query}%`;
      conditions.push(
        or(
          ilike(questions.questionText, like),
          ilike(questions.subject, like),
          ilike(questions.institution, like),
          ilike(questions.paperTitle, like),
          sql`${questions.tags}::text ilike ${like}`,
        ),
      );
    }

    const saved = await db.select({ questionId: bookmarks.questionId }).from(bookmarks);
    const bookmarkedIds = saved.map((row) => row.questionId);
    if (bookmarkedOnly) {
      if (bookmarkedIds.length === 0) {
        return Response.json({ questions: [], facets: await loadFacets(), bookmarkedIds, total: 0 } satisfies VaultResponse);
      }
      conditions.push(sql`${questions.id} in ${bookmarkedIds}`);
    }

    const rows = await db
      .select()
      .from(questions)
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .orderBy(desc(questions.year), desc(questions.isImportant), asc(questions.id))
      .limit(limit);

    const payload: VaultResponse = {
      questions: rows.map((row) => ({
        ...row,
        options: row.options ?? [],
        tags: row.tags ?? [],
      })),
      facets: await loadFacets(),
      bookmarkedIds,
      total: rows.length,
    };
    return Response.json(payload);
  } catch {
    return Response.json({ questions: [], facets: { institutions: [], departments: [], subjects: [], years: [] }, bookmarkedIds: [], total: 0 });
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      action?: string;
      questionId?: number;
      mode?: string;
      subject?: string;
      score?: number;
      total?: number;
      institution?: string;
      institutionType?: string;
      department?: string;
      year?: number;
      paperTitle?: string;
      questionText?: string;
      questionType?: string;
      marks?: number;
      tags?: string[];
    };

    if (body.action === "toggle" && body.questionId) {
      const existing = await db.select().from(bookmarks).where(eq(bookmarks.questionId, body.questionId)).limit(1);
      if (existing.length > 0) {
        await db.delete(bookmarks).where(eq(bookmarks.questionId, body.questionId));
        return Response.json({ bookmarked: false });
      }
      await db.insert(bookmarks).values({ questionId: body.questionId });
      return Response.json({ bookmarked: true });
    }

    if (body.action === "create") {
      const text = (body.questionText ?? "").trim();
      if (!text || !body.institution || !body.subject) {
        return Response.json({ error: "Institution, subject and question text are required" }, { status: 400 });
      }
      const [row] = await db
        .insert(questions)
        .values({
          institution: body.institution,
          institutionType: body.institutionType ?? "university",
          department: body.department ?? "General",
          subject: body.subject,
          year: body.year ?? new Date().getFullYear(),
          paperTitle: body.paperTitle ?? "Contributed question",
          questionText: text,
          questionType: body.questionType ?? "short",
          options: [],
          answerIndex: null,
          marks: body.marks ?? 5,
          difficulty: "medium",
          isImportant: false,
          tags: body.tags ?? ["contributed"],
          downloads: 0,
        })
        .returning({ id: questions.id });
      return Response.json({ id: row?.id ?? null, created: true }, { status: 201 });
    }

    if (body.action === "attempt") {
      await db.insert(practiceAttempts).values({
        mode: body.mode ?? "vault",
        subject: body.subject ?? "general",
        score: body.score ?? 0,
        total: body.total ?? 0,
      });
      return Response.json({ ok: true });
    }

    return Response.json({ error: "Unknown action" }, { status: 400 });
  } catch {
    return Response.json({ error: "Request failed" }, { status: 500 });
  }
}
