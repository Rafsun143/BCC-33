import { desc } from "drizzle-orm";
import { db } from "@/db";
import { lectures } from "@/db/schema";
import { ensureSeeded } from "@/db/seed";
import { ReplayTool, type LectureRecord } from "@/components/study-tools";
import { Badge } from "@/components/ui";

export const dynamic = "force-dynamic";

export const metadata = { title: "ClassReplay — recover missed lectures" };

export default async function ReplayPage() {
  let records: LectureRecord[] = [];
  try {
    await ensureSeeded();
    const rows = await db.select().from(lectures).orderBy(desc(lectures.createdAt)).limit(20);
    records = rows.map((row) => ({
      id: row.id,
      subject: row.subject,
      title: row.title,
      lectureDate: row.lectureDate,
      durationMinutes: row.durationMinutes,
      summary: row.summary,
      keyPoints: row.keyPoints ?? [],
      importantTopics: row.importantTopics ?? [],
      notes: row.notes ?? [],
      mcqs: row.mcqs ?? [],
      importantQuestions: row.importantQuestions ?? [],
      videoScript: row.videoScript ?? [],
      transcript: row.transcript,
    }));
  } catch {
    records = [];
  }

  return (
    <div className="space-y-5">
      <header className="rounded-3xl border border-white/10 bg-gradient-to-br from-rose-500/15 via-transparent to-transparent p-6">
        <Badge tone="rose">ClassReplay</Badge>
        <h1 className="mt-2 text-2xl font-black tracking-tight text-white sm:text-3xl">
          Missed a class? Understand it in five minutes
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300">
          Paste the transcript of a missed lecture and ClassReplay builds a short summary, easy notes, the important topics,
          a short video script, lecture-wise MCQs and the questions most likely to be asked.
        </p>
      </header>
      <ReplayTool lectures={records} />
    </div>
  );
}
