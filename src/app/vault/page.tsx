import Link from "next/link";
import { asc, desc } from "drizzle-orm";
import { db } from "@/db";
import { bookmarks, questions } from "@/db/schema";
import { ensureSeeded } from "@/db/seed";
import { VaultExplorer } from "@/components/vault-explorer";
import { Badge, Card } from "@/components/ui";

export const dynamic = "force-dynamic";

export const metadata = { title: "QuestionVault — previous year question bank" };

export default async function VaultPage() {
  let initial: Awaited<ReturnType<typeof loadInitial>> = { items: [], facets: { institutions: [], departments: [], subjects: [], years: [] }, bookmarks: [] };
  try {
    await ensureSeeded();
    initial = await loadInitial();
  } catch {
    initial = { items: [], facets: { institutions: [], departments: [], subjects: [], years: [] }, bookmarks: [] };
  }

  return (
    <div className="space-y-6">
      <header className="rounded-3xl border border-white/10 bg-gradient-to-br from-violet-500/15 via-transparent to-transparent p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <Badge tone="violet">QuestionVault</Badge>
            <h1 className="mt-3 text-3xl font-black tracking-tight text-white">Every past paper, in one searchable place</h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Previous-year questions from schools, colleges and universities — filter by institution, department, subject
              and year. Save the important ones, download a paper as PDF, or jump into practice mode.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="rounded-xl border border-white/10 bg-slate-950/50 px-4 py-3">
              <p className="text-xl font-black text-white">{initial.items.length}</p>
              <p className="text-[10px] uppercase tracking-wider text-slate-500">questions</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-slate-950/50 px-4 py-3">
              <p className="text-xl font-black text-white">{initial.facets.institutions.length}</p>
              <p className="text-[10px] uppercase tracking-wider text-slate-500">institutions</p>
            </div>
          </div>
        </div>
      </header>

      <VaultExplorer initial={initial.items} initialFacets={initial.facets} initialBookmarks={initial.bookmarks} />

      <Card>
        <h2 className="text-sm font-bold uppercase tracking-wider text-cyan-300">How students use QuestionVault</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {[
            { title: "Revise by paper", body: "Open a past paper, read the questions and check the MCQ answers instantly." },
            { title: "Build a shortlist", body: "Bookmark the questions your teacher repeats every year." },
            { title: "Practise under time", body: "Practice mode serves MCQs one at a time and scores you at the end." },
          ].map((item) => (
            <div key={item.title} className="rounded-xl border border-white/10 bg-slate-950/40 p-3">
              <p className="text-xs font-bold text-white">{item.title}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-400">{item.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/vault/practice" className="rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-4 py-2 text-xs font-bold text-slate-950">
            Start a mock test →
          </Link>
          <Link href="/lab" className="rounded-xl border border-white/15 px-4 py-2 text-xs font-bold text-slate-200">
            Practise the experiment
          </Link>
        </div>
      </Card>
    </div>
  );
}

async function loadInitial() {
  const [items, saved, institutions, departments, subjects, years] = await Promise.all([
    db.select().from(questions).orderBy(desc(questions.year), desc(questions.isImportant), asc(questions.id)).limit(60),
    db.select({ questionId: bookmarks.questionId }).from(bookmarks),
    db.selectDistinct({ value: questions.institution }).from(questions).orderBy(asc(questions.institution)),
    db.selectDistinct({ value: questions.department }).from(questions).orderBy(asc(questions.department)),
    db.selectDistinct({ value: questions.subject }).from(questions).orderBy(asc(questions.subject)),
    db.selectDistinct({ value: questions.year }).from(questions).orderBy(desc(questions.year)),
  ]);
  return {
    items: items.map((row) => ({ ...row, options: row.options ?? [], tags: row.tags ?? [] })),
    facets: {
      institutions: institutions.map((row) => row.value),
      departments: departments.map((row) => row.value),
      subjects: subjects.map((row) => row.value),
      years: years.map((row) => row.value),
    },
    bookmarks: saved.map((row) => row.questionId),
  };
}
