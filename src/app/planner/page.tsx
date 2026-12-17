import { StudyPlanner } from "@/components/study-planner";
import { Badge } from "@/components/ui";

export const metadata = { title: "AI Study Planner — VirtualLab AI API" };

export default function PlannerPage() {
  return (
    <div className="space-y-5">
      <header className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/15 via-violet-500/10 to-transparent p-6">
        <Badge tone="cyan">VirtualLab AI API · POST /api/ai</Badge>
        <h1 className="mt-2 text-2xl font-black tracking-tight text-white sm:text-3xl">AI study planner</h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300">
          Tell the AI API your subject and exam date and it returns a complete day-by-day plan plus recommended past
          questions and free courses. You can also call the same API yourself — <code className="text-cyan-300">GET /api/ai</code> lists
          every action (simplify, summarize, explain, quiz, flashcards, viva, notes, doubt, chat, document, study-plan,
          recommend).
        </p>
      </header>
      <StudyPlanner />
    </div>
  );
}
