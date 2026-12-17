import { asc } from "drizzle-orm";
import { db } from "@/db";
import { scholarships } from "@/db/schema";
import { ensureSeeded } from "@/db/seed";
import { ScholarshipFinder, type ScholarshipRecord } from "@/components/scholarship-finder";
import { Badge } from "@/components/ui";

export const dynamic = "force-dynamic";

export const metadata = { title: "ScholarshipHub — verified scholarship finder" };

function daysUntil(deadline: string) {
  const target = new Date(`${deadline}T23:59:59`).getTime();
  const now = Date.now();
  return Math.ceil((target - now) / (1000 * 60 * 60 * 24));
}

export default async function ScholarshipsPage() {
  let records: ScholarshipRecord[] = [];
  try {
    await ensureSeeded();
    const rows = await db.select().from(scholarships).orderBy(asc(scholarships.deadline));
    records = rows.map((row) => {
      const daysLeft = daysUntil(row.deadline);
      return {
        ...row,
        documents: row.documents ?? [],
        daysLeft,
        status: daysLeft < 0 ? "expired" : daysLeft <= 30 ? "closing" : "upcoming",
      } satisfies ScholarshipRecord;
    });
  } catch {
    records = [];
  }

  const upcoming = records.filter((item) => item.status !== "expired").length;

  return (
    <div className="space-y-5">
      <header className="rounded-3xl border border-white/10 bg-gradient-to-br from-amber-500/15 via-transparent to-transparent p-6 sm:p-8">
        <Badge tone="amber">ScholarshipHub</Badge>
        <h1 className="mt-3 text-3xl font-black tracking-tight text-white">Never miss a scholarship deadline again</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
          Government and private scholarships from Bangladesh and abroad, with eligibility, required documents, deadlines
          and a direct link to the official application portal. Save favourites and add a calendar reminder in one click.
        </p>
        <div className="mt-4 flex flex-wrap gap-2 text-[11px]">
          <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-emerald-200">
            {upcoming} open opportunities
          </span>
          <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-slate-300">
            {records.length} verified listings
          </span>
          <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-slate-300">
            Expired listings are clearly marked
          </span>
        </div>
      </header>

      <ScholarshipFinder items={records} />
    </div>
  );
}
