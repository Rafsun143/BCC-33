import { db } from "@/db";
import { courses, documents, doubts, notes, questions } from "@/db/schema";
import { ensureSeeded } from "@/db/seed";
import {
  generateMcqs,
  runChat,
  runDocument,
  runDoubt,
  runFlashcards,
  runNotes,
  runSimplify,
  runStudyPlan,
  runViva,
  summarize,
  type ChatMessage,
} from "@/lib/engine";

export const dynamic = "force-dynamic";

/* ------------------------------------------------------------------ *
 * VirtualLab AI API                                                   *
 *                                                                     *
 * GET  /api/ai            → machine-readable list of actions & docs    *
 * POST /api/ai            → { "action": "...", ...payload }          *
 *                                                                     *
 * Actions:                                                            *
 *   simplify    { text, level? }            → simple English + Bangla *
 *   summarize   { text, sentences? }        → short summary           *
 *   explain     { text, level?, language? } → step-by-step teaching    *
 *   quiz        { text, count? }            → MCQs with answers       *
 *   flashcards  { text, count? }            → flip cards              *
 *   viva        { text, count? }            → viva Q&A                *
 *   notes       { text, subject?, chapter?, depth? } → class notes  *
 *   doubt       { question, level?, language? } → tutor answer       *
 *   chat        { messages: [{role,content}], level?, language? }   *
 *   document    { text, fileName?, fileType? } → PDF/slide explainer *
 *   study-plan  { subject, daysUntilExam, level?, hoursPerDay? }    *
 *   recommend   { subject?, limit? }         → related questions &    *
 *                                              courses             *
 * ------------------------------------------------------------------ */

const ACTIONS = [
  { action: "simplify", description: "Rewrite difficult English in simple English with a Bangla explanation, word meanings, examples and MCQs.", payload: { text: "string", level: "school | college | university" } },
  { action: "summarize", description: "Extract the most important sentences into a short summary.", payload: { text: "string", sentences: "number (optional)" } },
  { action: "explain", description: "Explain a topic step by step for a given academic level, in English or Bangla.", payload: { text: "string", level: "string", language: "english | bangla" } },
  { action: "quiz", description: "Generate multiple-choice questions from any text.", payload: { text: "string", count: "number (optional, default 5)" } },
  { action: "flashcards", description: "Generate study flashcards (front / back / Bangla) from any text.", payload: { text: "string", count: "number (optional, default 8)" } },
  { action: "viva", description: "Generate viva (oral exam) questions and answers from any text.", payload: { text: "string", count: "number (optional, default 5)" } },
  { action: "notes", description: "Generate organised short/detailed class notes with formulas, exam topics, MCQs and short questions.", payload: { text: "string", subject: "string", chapter: "string", depth: "short | detailed" } },
  { action: "doubt", description: "Answer a student doubt step by step, with formulas, examples, Bangla gloss, practice questions and follow-ups. Saved to the database.", payload: { question: "string", level: "string", language: "english | bangla" } },
  { action: "chat", description: "Multi-turn tutoring chat. Sends the whole conversation and answers the latest question in context. Saved to the database.", payload: { messages: [{ role: "user | assistant", content: "string" }], level: "string", language: "english | bangla" } },
  { action: "document", description: "Analyse a pasted PDF / PPTX / DOCX text: slide-by-slide explanation, key terms, formulas, audio script, MCQs. Saved to the database.", payload: { text: "string", fileName: "string", fileType: "string" } },
  { action: "study-plan", description: "Generate a day-by-day exam preparation plan.", payload: { subject: "string", daysUntilExam: "number", level: "string", hoursPerDay: "number (optional)" } },
  { action: "recommend", description: "Recommend related past questions and free courses for a subject.", payload: { subject: "string", limit: "number (optional, default 6)" } },
];

export async function GET() {
  return Response.json({
    service: "VirtualLab AI API",
    version: 1,
    baseUrl: "/api/ai",
    method: "POST",
    bodyExample: { action: "doubt", question: "Why does a pendulum's period not depend on mass?", level: "college", language: "english" },
    actions: ACTIONS,
  });
}

function badRequest(message: string) {
  return Response.json({ error: message }, { status: 400 });
}

function requireText(body: Record<string, unknown>): string | null {
  const text = typeof body.text === "string" ? body.text.trim() : "";
  if (text.length < 10) return null;
  return text;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return badRequest("Request body must be JSON.");
  }

  const action = typeof body.action === "string" ? body.action : "";
  const level = typeof body.level === "string" ? body.level : "university";
  const language = typeof body.language === "string" ? body.language : "english";

  try {
    await ensureSeeded();

    switch (action) {
      case "simplify": {
        const text = requireText(body);
        if (!text) return badRequest("Provide at least 10 characters of text.");
        return Response.json({ action, ...runSimplify(text, level) });
      }

      case "summarize": {
        const text = requireText(body);
        if (!text) return badRequest("Provide at least 10 characters of text.");
        const sentences = Math.max(1, Math.min(10, Number(body.sentences ?? 4) || 4));
        return Response.json({ action, summary: summarize(text, sentences), keyPoints: summarize(text, 6).split(/(?<=\.)\s+/) });
      }

      case "explain": {
        const text = requireText(body);
        if (!text) return badRequest("Provide at least 10 characters of text.");
        const doubt = runDoubt(text, level, language);
        return Response.json({ action, answer: doubt.answer, steps: doubt.steps, formulas: doubt.formulas, examples: doubt.examples, bangla: doubt.bangla });
      }

      case "quiz": {
        const text = requireText(body);
        if (!text) return badRequest("Provide at least 10 characters of text.");
        const count = Math.max(1, Math.min(10, Number(body.count ?? 5) || 5));
        return Response.json({ action, mcqs: generateMcqs(text, count) });
      }

      case "flashcards": {
        const text = requireText(body);
        if (!text) return badRequest("Provide at least 10 characters of text.");
        const count = Math.max(1, Math.min(20, Number(body.count ?? 8) || 8));
        return Response.json({ action, flashcards: runFlashcards(text, count) });
      }

      case "viva": {
        const text = requireText(body);
        if (!text) return badRequest("Provide at least 10 characters of text.");
        const count = Math.max(1, Math.min(10, Number(body.count ?? 5) || 5));
        return Response.json({ action, viva: runViva(text, count) });
      }

      case "notes": {
        const text = requireText(body);
        if (!text) return badRequest("Provide at least 10 characters of text.");
        const result = runNotes(
          text,
          typeof body.subject === "string" ? body.subject : "General",
          typeof body.chapter === "string" ? body.chapter : "",
          body.depth === "short" ? "short" : "detailed",
        );
        const [row] = await db
          .insert(notes)
          .values({
            course: typeof body.subject === "string" ? body.subject : "General",
            subject: typeof body.subject === "string" ? body.subject : "General",
            chapter: typeof body.chapter === "string" ? body.chapter : "Chapter 1",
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
        return Response.json({ action, id: row?.id ?? null, ...result });
      }

      case "doubt": {
        const question = typeof body.question === "string" ? body.question.trim() : "";
        if (!question) return badRequest("Provide a question.");
        const result = runDoubt(question, level, language);
        const [row] = await db
          .insert(doubts)
          .values({
            question,
            level,
            language,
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
        return Response.json({ action, id: row?.id ?? null, ...result });
      }

      case "chat": {
        const raw = Array.isArray(body.messages) ? body.messages : [];
        const messages = raw
          .filter(
            (message): message is ChatMessage =>
              !!message &&
              typeof message === "object" &&
              (message.role === "user" || message.role === "assistant") &&
              typeof message.content === "string" &&
              message.content.trim().length > 0,
          )
          .slice(-14);
        if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
          return badRequest("messages must be a non-empty array ending with a user message.");
        }
        const result = runChat(messages, level, language);
        const [row] = await db
          .insert(doubts)
          .values({
            question: messages[messages.length - 1].content,
            level,
            language,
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
        return Response.json({ action, id: row?.id ?? null, ...result });
      }

      case "document": {
        const text = requireText(body);
        if (!text) return badRequest("Provide at least 10 characters of document text.");
        const result = runDocument(text);
        const [row] = await db
          .insert(documents)
          .values({
            fileName: typeof body.fileName === "string" ? body.fileName : "api-input.txt",
            fileType: typeof body.fileType === "string" ? body.fileType : "txt",
            pageCount: Math.max(1, Math.round(text.length / 2200)),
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
        return Response.json({ action, id: row?.id ?? null, ...result });
      }

      case "study-plan": {
        const subject = typeof body.subject === "string" ? body.subject.trim() : "";
        const days = Number(body.daysUntilExam ?? body.days ?? 7);
        if (!subject) return badRequest("Provide a subject.");
        if (!Number.isFinite(days) || days < 1) return badRequest("daysUntilExam must be a positive number.");
        const hours = Number(body.hoursPerDay ?? 2);
        return Response.json({ action, ...runStudyPlan(subject, days, level, Number.isFinite(hours) ? hours : 2) });
      }

      case "recommend": {
        const subject = typeof body.subject === "string" ? body.subject.trim().toLowerCase() : "";
        const limit = Math.max(1, Math.min(20, Number(body.limit ?? 6) || 6));
        const [allQuestions, allCourses] = await Promise.all([db.select().from(questions), db.select().from(courses)]);
        const matchedQuestions = (subject
          ? allQuestions.filter(
              (q) =>
                q.subject.toLowerCase().includes(subject) ||
                q.department.toLowerCase().includes(subject) ||
                (q.tags ?? []).some((tag) => tag.toLowerCase().includes(subject)),
            )
          : allQuestions.filter((q) => q.isImportant)
        )
          .sort((a, b) => b.year - a.year || Number(b.isImportant) - Number(a.isImportant))
          .slice(0, limit)
          .map((q) => ({
            id: q.id,
            institution: q.institution,
            subject: q.subject,
            year: q.year,
            questionText: q.questionText,
            questionType: q.questionType,
            options: q.options ?? [],
            answerIndex: q.answerIndex,
            marks: q.marks,
            isImportant: q.isImportant,
            paperTitle: q.paperTitle,
          }));
        const matchedCourses = (subject
          ? allCourses.filter(
              (c) =>
                c.subject.toLowerCase().includes(subject) ||
                c.title.toLowerCase().includes(subject) ||
                (c.tags ?? []).some((tag) => tag.toLowerCase().includes(subject)),
            )
          : allCourses
        ).slice(0, limit);
        return Response.json({ action, questions: matchedQuestions, courses: matchedCourses });
      }

      default:
        return Response.json(
          { error: `Unknown action "${action}". GET /api/ai lists all supported actions.`, actions: ACTIONS.map((a) => a.action) },
          { status: 400 },
        );
    }
  } catch {
    return Response.json({ error: "The AI engine could not process that request." }, { status: 500 });
  }
}
