import "dotenv/config";
import { count } from "drizzle-orm";
import { db } from "./index";
import { courses, documents, lectures, lessons, questions, scholarships } from "./schema";
import { SEED_COURSES, SEED_LECTURES, SEED_QUESTIONS, SEED_SCHOLARSHIPS } from "./seed-data";
import { SAMPLE_DOCUMENTS } from "../lib/samples";
import { runDocument } from "../lib/engine";

let seedPromise: Promise<void> | null = null;

async function countRows(table: typeof questions | typeof scholarships | typeof courses | typeof lectures | typeof documents): Promise<number> {
  const [row] = await db.select({ value: count() }).from(table);
  return row?.value ?? 0;
}

async function runSeed(): Promise<void> {
  if ((await countRows(questions)) === 0) {
    await db.insert(questions).values(
      SEED_QUESTIONS.map((q) => ({
        institution: q.institution,
        institutionType: q.institutionType,
        department: q.department,
        subject: q.subject,
        year: q.year,
        paperTitle: q.paperTitle,
        questionText: q.questionText,
        questionType: q.questionType,
        options: q.options ?? [],
        answerIndex: q.answerIndex ?? null,
        marks: q.marks,
        difficulty: q.difficulty,
        isImportant: q.isImportant,
        tags: q.tags,
        downloads: q.downloads,
      })),
    );
  }

  if ((await countRows(scholarships)) === 0) {
    await db.insert(scholarships).values(SEED_SCHOLARSHIPS);
  }

  if ((await countRows(courses)) === 0) {
    for (const course of SEED_COURSES) {
      await db.insert(courses).values({
        slug: course.slug,
        title: course.title,
        category: course.category,
        subject: course.subject,
        level: course.level,
        language: "Bangla + English",
        description: course.description,
        instructor: course.instructor,
        durationMinutes: course.durationMinutes,
        accent: course.accent,
        tags: course.tags,
      });
      await db.insert(lessons).values(
        course.lessons.map((lesson, index) => ({
          courseSlug: course.slug,
          position: index,
          title: lesson.title,
          summary: lesson.summary,
          keyPoints: lesson.keyPoints,
          durationMinutes: lesson.durationMinutes,
          quiz: lesson.quiz,
        })),
      );
    }
  }

  if ((await countRows(lectures)) === 0) {
    await db.insert(lectures).values(SEED_LECTURES);
  }

  if ((await countRows(documents)) === 0) {
    for (const sample of SAMPLE_DOCUMENTS) {
      const analysis = runDocument(sample.text);
      await db.insert(documents).values({
        fileName: sample.fileName,
        fileType: sample.fileType,
        pageCount: sample.pageCount,
        text: sample.text,
        summary: analysis.summary,
        slideNotes: analysis.slideNotes,
        keyTerms: analysis.keyTerms,
        formulas: analysis.formulas,
        mcqs: analysis.mcqs,
        shortQuestions: analysis.shortQuestions,
        audioScript: analysis.audioScript,
      });
    }
  }
}

/** Idempotent, process-wide seeding so a fresh database always has content. */
export function ensureSeeded(): Promise<void> {
  if (!seedPromise) {
    seedPromise = runSeed().catch((error) => {
      seedPromise = null;
      throw error;
    });
  }
  return seedPromise;
}

async function main() {
  await ensureSeeded();
  console.log("Seed complete.");
  process.exit(0);
}

const isMain = process.argv[1]?.includes("seed");
if (isMain) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
