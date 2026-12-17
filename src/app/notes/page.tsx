import { NotesTool } from "@/components/study-tools";
import { Badge } from "@/components/ui";

export const metadata = { title: "NoteGen — AI class notes generator" };

export default function NotesPage() {
  return (
    <div className="space-y-5">
      <header className="rounded-3xl border border-white/10 bg-gradient-to-br from-amber-500/15 via-transparent to-transparent p-6">
        <Badge tone="amber">NoteGen</Badge>
        <h1 className="mt-2 text-2xl font-black tracking-tight text-white sm:text-3xl">
          Chapter-wise notes, ready for the exam
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300">
          Choose your subject and chapter, paste the class material and NoteGen organises it into short or detailed notes
          with important definitions, formulas, likely exam topics, MCQs and short questions. Download the result as a PDF.
        </p>
      </header>
      <NotesTool />
    </div>
  );
}
