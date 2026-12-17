import { SimplifyTool } from "@/components/study-tools";
import { Badge } from "@/components/ui";

export const metadata = { title: "EasyLearn AI — simplify English, explain in Bangla" };

export default function SimplifyPage() {
  return (
    <div className="space-y-5">
      <header className="rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-500/15 via-transparent to-transparent p-6">
        <Badge tone="emerald">EasyLearn AI</Badge>
        <h1 className="mt-2 text-2xl font-black tracking-tight text-white sm:text-3xl">
          Difficult English → simple English → বাংলা ব্যাখ্যা
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300">
          Paste any paragraph from your textbook or lecture slides. EasyLearn rewrites it in simple English, explains the
          idea in Bangla, lists word meanings, gives examples and generates practice MCQs — for school, college and
          university students.
        </p>
      </header>
      <SimplifyTool />
    </div>
  );
}
