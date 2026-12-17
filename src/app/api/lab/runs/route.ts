import { desc } from "drizzle-orm";
import { db } from "@/db";
import { labRuns } from "@/db/schema";

export const dynamic = "force-dynamic";

type Payload = {
  labSlug?: string;
  labTitle?: string;
  studentName?: string;
  readings?: Record<string, string | number>[];
  columns?: string[];
  calculations?: { label: string; value: string; formula?: string }[];
  conclusion?: string;
  status?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Payload;
    if (!body.labSlug || !body.labTitle) {
      return Response.json({ error: "labSlug and labTitle are required" }, { status: 400 });
    }
    const [row] = await db
      .insert(labRuns)
      .values({
        labSlug: body.labSlug,
        labTitle: body.labTitle,
        studentName: body.studentName?.trim() || "Guest student",
        readings: body.readings ?? [],
        columns: body.columns ?? [],
        calculations: body.calculations ?? [],
        conclusion: body.conclusion ?? "",
        status: body.status ?? "",
        score: Math.min(100, Math.round(((body.readings?.length ?? 0) / 6) * 100)),
      })
      .returning({ id: labRuns.id });
    return Response.json({ id: row?.id ?? null }, { status: 201 });
  } catch {
    return Response.json({ error: "Could not save the lab run" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const rows = await db.select().from(labRuns).orderBy(desc(labRuns.createdAt)).limit(25);
    return Response.json({ runs: rows });
  } catch {
    return Response.json({ runs: [] });
  }
}
