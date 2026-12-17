import { desc } from "drizzle-orm";
import { db } from "@/db";
import { documents, doubts, lectures, notes, simplifications } from "@/db/schema";
import { ensureSeeded } from "@/db/seed";
import { runDocument, runDoubt, runNotes, runRecovery, runSimplify } from "@/lib/engine";

export const dynamic = "force-dynamic";

type Body = {
  tool?: string;
  text?: string;
  level?: string;
  language?: string;
  subject?: string;
  chapter?: string;
  depth?: "short" | "detailed";
  question?: string;
  fileName?: string;
  fileType?: string;
  pageCount?: number;
};

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const text = (body.text ?? "").trim();
  if (!text && body.tool !== "tutor") {
    return Response.json({ error: "Please provide some text to analyse." }, { status: 400 });
  }

  try {
    await ensureSeeded();

    if (body.tool === "simplify") {
      const result = runSimplify(text, body.level ?? "college");
      const [row] = await db
        .insert(simplifications)
        .values({
          original: text.slice(0, 20000),
          simplified: result.simplified,
          summary: result.summary,
          bangla: result.bangla,
          wordMeanings: result.wordMeanings,
          examples: result.examples,
          steps: result.steps,
          mcqs: result.mcqs,
          level: body.level ?? "college",
        })
        .returning({ id: simplifications.id });
      return Response.json({ id: row?.id ?? null, ...result });
    }

    if (body.tool === "notes") {
      const result = runNotes(text, body.subject ?? "General", body.chapter ?? "", body.depth ?? "detailed");
      const [row] = await db
        .insert(notes)
        .values({
          course: body.subject ?? "General",
          subject: body.subject ?? "General",
          chapter: body.chapter ?? "Chapter 1",
          title: result.title,
          summary: result.summary,
          content: result.content,
          importantPoints: result.importantPoints,
          formulas: result.formulas,
          examTopics: result.examTopics,
          mcqs: result.mcqs,
          shortQuestions: result.shortQuestions,
        })
        .returning({ id: notes.id });
      return Response.json({ id: row?.id ?? null, ...result });
    }

    if (body.tool === "tutor") {
      const question = (body.question ?? text).trim();
      if (!question) return Response.json({ error: "Type your doubt first." }, { status: 400 });
      const result = runDoubt(question, body.level ?? "university", body.language ?? "english");
      const [row] = await db
        .insert(doubts)
        .values({
          question,
          level: body.level ?? "university",
          language: body.language ?? "english",
          concept: result.concept,
          answer: result.answer,
          steps: result.steps,
          formulas: result.formulas,
          examples: result.examples,
          bangla: result.bangla,
          practice: result.practice,
          followUps: result.followUps,
        })
        .returning({ id: doubts.id });
      return Response.json({ id: row?.id ?? null, ...result });
    }

    if (body.tool === "replay") {
      const result = runRecovery(text, body.subject ?? "General");
      const [row] = await db
        .insert(lectures)
        .values({
          subject: body.subject ?? "General",
          title: `Recovered lecture — ${new Date().toLocaleDateString("en-GB")}`,
          lectureDate: new Date().toISOString().slice(0, 10),
          durationMinutes: Math.max(10, Math.round(text.split(/\s+/).length / 130)),
          transcript: text.slice(0, 20000),
          summary: result.summary,
          keyPoints: result.keyPoints,
          importantTopics: result.importantTopics,
          notes: result.notes,
          mcqs: result.mcqs,
          importantQuestions: result.importantQuestions,
          videoScript: result.videoScript,
        })
        .returning({ id: lectures.id });
      return Response.json({ id: row?.id ?? null, ...result });
    }

    if (body.tool === "document") {
      const result = runDocument(text);
      const [row] = await db
        .insert(documents)
        .values({
          fileName: body.fileName ?? "pasted-material.txt",
          fileType: body.fileType ?? "txt",
          pageCount: body.pageCount ?? Math.max(1, Math.round(text.length / 2200)),
          text: text.slice(0, 40000),
          summary: result.summary,
          slideNotes: result.slideNotes,
          keyTerms: result.keyTerms,
          formulas: result.formulas,
          mcqs: result.mcqs,
          shortQuestions: result.shortQuestions,
          audioScript: result.audioScript,
        })
        .returning({ id: documents.id });
      return Response.json({ id: row?.id ?? null, ...result });
    }

    return Response.json({ error: "Unknown tool" }, { status: 400 });
  } catch {
    return Response.json({ error: "The study engine could not process that input." }, { status: 500 });
  }
}

export async function GET(request: Request) {
  const tool = new URL(request.url).searchParams.get("tool") ?? "notes";
  try {
    await ensureSeeded();
    if (tool === "notes") {
      const rows = await db.select().from(notes).orderBy(desc(notes.createdAt)).limit(20);
      return Response.json({ items: rows });
    }
    if (tool === "doubts") {
      const rows = await db.select().from(doubts).orderBy(desc(doubts.createdAt)).limit(20);
      return Response.json({ items: rows });
    }
    if (tool === "documents") {
      const rows = await db.select().from(documents).orderBy(desc(documents.createdAt)).limit(20);
      return Response.json({ items: rows });
    }
    if (tool === "lectures") {
      const rows = await db.select().from(lectures).orderBy(desc(lectures.createdAt)).limit(20);
      return Response.json({ items: rows });
    }
    if (tool === "simplify") {
      const rows = await db.select().from(simplifications).orderBy(desc(simplifications.createdAt)).limit(20);
      return Response.json({ items: rows });
    }
    return Response.json({ items: [] });
  } catch {
    return Response.json({ items: [] });
  }
}
