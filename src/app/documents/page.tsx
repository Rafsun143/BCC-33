import { desc } from "drizzle-orm";
import { db } from "@/db";
import { documents } from "@/db/schema";
import { ensureSeeded } from "@/db/seed";
import { DocumentTool, type DocumentRecord } from "@/components/study-tools";
import { Badge } from "@/components/ui";

export const dynamic = "force-dynamic";

export const metadata = { title: "StudyMate AI — PDF, slide & lecture explainer" };

export default async function DocumentsPage() {
  let records: DocumentRecord[] = [];
  try {
    await ensureSeeded();
    const rows = await db.select().from(documents).orderBy(desc(documents.createdAt)).limit(20);
    records = rows.map((row) => ({
      id: row.id,
      fileName: row.fileName,
      fileType: row.fileType,
      pageCount: row.pageCount,
      summary: row.summary,
      slideNotes: row.slideNotes ?? [],
      keyTerms: row.keyTerms ?? [],
      formulas: row.formulas ?? [],
      mcqs: row.mcqs ?? [],
      shortQuestions: row.shortQuestions ?? [],
      audioScript: row.audioScript ?? [],
      text: row.text,
    }));
  } catch {
    records = [];
  }

  return (
    <div className="space-y-5">
      <header className="rounded-3xl border border-white/10 bg-gradient-to-br from-violet-500/15 via-transparent to-transparent p-6">
        <Badge tone="violet">StudyMate AI</Badge>
        <h1 className="mt-2 text-2xl font-black tracking-tight text-white sm:text-3xl">
          Understand any PDF, slide deck or lecture document
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300">
          Upload a PDF, PowerPoint or Word document (or paste its text). StudyMate explains every section in simple English
          and Bangla, highlights definitions and formulas, and generates MCQs, short questions and an audio script.
        </p>
      </header>
      <DocumentTool documents={records} />
    </div>
  );
}
