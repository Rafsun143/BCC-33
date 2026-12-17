import { TutorTool } from "@/components/study-tools";
import { Badge } from "@/components/ui";

export const metadata = { title: "AskMyTutor — friendly AI doubt solver" };

export default function TutorPage() {
  return (
    <div className="space-y-5">
      <header className="rounded-3xl border border-white/10 bg-gradient-to-br from-sky-500/15 via-transparent to-transparent p-6">
        <Badge tone="sky">AskMyTutor</Badge>
        <h1 className="mt-2 text-2xl font-black tracking-tight text-white sm:text-3xl">
          A tutor that explains, not just answers
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300">
          Ask any doubt in English or Bangla. AskMyTutor breaks the concept into steps, shows the formulas, gives a Bangla
          gloss, works through an example and finishes with practice questions — at your academic level.
        </p>
      </header>
      <TutorTool />
    </div>
  );
}
