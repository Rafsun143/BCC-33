"use client";

import { useEffect, useState } from "react";
import { Badge, Card, ProgressBar, btnGhost, btnPrimary } from "@/components/ui";

export type PlayerLesson = {
  id: number;
  position: number;
  title: string;
  summary: string;
  keyPoints: string[];
  durationMinutes: number;
  quiz: { question: string; options: string[]; answerIndex: number; explanation: string }[];
};

export function CoursePlayer({
  courseSlug,
  lessons,
  initialCompleted,
}: {
  courseSlug: string;
  lessons: PlayerLesson[];
  initialCompleted: number[];
}) {
  const [completed, setCompleted] = useState<number[]>(initialCompleted);
  const [activeIndex, setActiveIndex] = useState(() => {
    const firstIncomplete = lessons.findIndex((lesson) => !initialCompleted.includes(lesson.id));
    return firstIncomplete === -1 ? 0 : firstIncomplete;
  });
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [saved, setSaved] = useState(false);

  const active = lessons[activeIndex];
  const percent = lessons.length === 0 ? 0 : Math.round((completed.length / lessons.length) * 100);

  useEffect(() => {
    if (!saved) return;
    const timer = setTimeout(() => setSaved(false), 1800);
    return () => clearTimeout(timer);
  }, [saved]);

  async function persist(nextCompleted: number[], quiz?: { score: number; total: number }) {
    await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        courseSlug,
        completedLessons: nextCompleted,
        quizScore: quiz?.score ?? 0,
        quizTotal: quiz?.total ?? 0,
      }),
    });
    setSaved(true);
  }

  function toggleComplete(id: number) {
    const next = completed.includes(id) ? completed.filter((item) => item !== id) : [...completed, id];
    setCompleted(next);
    void persist(next);
  }

  const quizScore = active
    ? active.quiz.reduce((sum, question, index) => (answers[index] === question.answerIndex ? sum + 1 : sum), 0)
    : 0;
  const quizAnswered = active ? Object.keys(answers).length : 0;

  return (
    <div className="space-y-4">
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">Your progress</p>
            <p className="text-lg font-black text-white">
              {completed.length} / {lessons.length} lessons complete
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge tone={percent === 100 ? "emerald" : "cyan"}>{percent}%</Badge>
            {saved ? <span className="text-[11px] text-emerald-300">saved ✓</span> : null}
          </div>
        </div>
        <div className="mt-3">
          <ProgressBar value={percent} tone={percent === 100 ? "emerald" : "cyan"} />
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <div className="space-y-2">
          {lessons.map((lesson, index) => {
            const done = completed.includes(lesson.id);
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => {
                  setActiveIndex(index);
                  setAnswers({});
                }}
                className={`w-full rounded-xl border px-3 py-2 text-left transition ${
                  activeIndex === index
                    ? "border-emerald-400/50 bg-emerald-400/10"
                    : "border-white/10 bg-slate-950/40 hover:border-white/25"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Lesson {index + 1}</p>
                  {done ? <span className="text-[11px] text-emerald-300">✓ done</span> : null}
                </div>
                <p className="text-xs font-semibold text-slate-100">{lesson.title}</p>
                <p className="text-[10px] text-slate-500">{lesson.durationMinutes} min</p>
              </button>
            );
          })}
        </div>

        {active ? (
          <Card className="space-y-3">
            <div>
              <Badge tone="emerald">free lesson</Badge>
              <h2 className="mt-2 text-lg font-black text-white">{active.title}</h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">{active.summary}</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-slate-950/40 p-3">
              <p className="text-[11px] font-bold uppercase tracking-wider text-cyan-300">Key points</p>
              <ul className="mt-1.5 space-y-1 text-xs text-slate-300">
                {active.keyPoints.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="text-cyan-400">▸</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-white/10 bg-slate-950/40 p-3">
              <p className="text-[11px] font-bold uppercase tracking-wider text-violet-300">
                Practice quiz {quizAnswered > 0 ? `(${quizScore}/${active.quiz.length} correct)` : ""}
              </p>
              <div className="mt-2 space-y-2">
                {active.quiz.map((question, index) => (
                  <div key={question.question}>
                    <p className="text-xs font-semibold text-slate-100">
                      {index + 1}. {question.question}
                    </p>
                    <div className="mt-1 grid gap-1 sm:grid-cols-2">
                      {question.options.map((option, optionIndex) => {
                        const chosen = answers[index] === optionIndex;
                        const answered = answers[index] !== undefined;
                        const isCorrect = optionIndex === question.answerIndex;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setAnswers((prev) => ({ ...prev, [index]: optionIndex }))}
                            className={`rounded-lg border px-2 py-1 text-left text-[11px] transition ${
                              answered && isCorrect
                                ? "border-emerald-400/50 bg-emerald-400/10 text-emerald-200"
                                : chosen
                                  ? "border-rose-400/50 bg-rose-400/10 text-rose-200"
                                  : "border-white/10 text-slate-400 hover:border-white/25"
                            }`}
                          >
                            {String.fromCharCode(65 + optionIndex)}. {option}
                          </button>
                        );
                      })}
                    </div>
                    {answers[index] !== undefined ? (
                      <p className="mt-1 text-[10px] text-slate-500">{question.explanation}</p>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button type="button" className={btnPrimary} onClick={() => toggleComplete(active.id)}>
                {completed.includes(active.id) ? "↺ Mark as not complete" : "✓ Mark lesson complete"}
              </button>
              <button
                type="button"
                className={btnGhost}
                onClick={() => void persist(completed, { score: quizScore, total: active.quiz.length })}
              >
                Save quiz score
              </button>
              <button
                type="button"
                className={btnGhost}
                onClick={() => {
                  setActiveIndex((prev) => Math.min(lessons.length - 1, prev + 1));
                  setAnswers({});
                }}
                disabled={activeIndex === lessons.length - 1}
              >
                Next lesson →
              </button>
            </div>
          </Card>
        ) : null}
      </div>
    </div>
  );
}
