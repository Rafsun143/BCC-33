import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { questions } from "@/db/schema";
import { ensureSeeded } from "@/db/seed";
import { PracticeMode, type PracticeQuestion } from "@/components/practice-mode";
import { Badge } from "@/components/ui";

export const dynamic = "force-dynamic";

export const metadata = { title: "Practice mode — QuestionVault" };

export default async function PracticePage() {
  let pool: PracticeQuestion[] = [];
  try {
    await ensureSeeded();
    const rows = await db
      .select()
      .from(questions)
      .where(eq(questions.questionType, "mcq"))
      .orderBy(desc(questions.year))
      .limit(40);
    pool = rows.map((row) => ({
      id: row.id,
      questionText: row.questionText,
      options: row.options ?? [],
      answerIndex: row.answerIndex,
      subject: row.subject,
      institution: row.institution,
      year: row.year,
    }));
  } catch {
    pool = [];
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Badge tone="cyan">Practice mode</Badge>
          <h1 className="mt-2 text-2xl font-black text-white">Mock test from the question bank</h1>
          <p className="mt-1 text-sm text-slate-400">
            {pool.length} multiple-choice questions drawn from real past papers across schools, colleges and universities.
          </p>
        </div>
        <Link href="/vault" className="rounded-xl border border-white/15 px-4 py-2 text-xs font-bold text-slate-200">
          ← Back to the bank
        </Link>
      </div>
      <PracticeMode questions={pool} />
    </div>
  );
}
