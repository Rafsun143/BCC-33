"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Badge, Card, ProgressBar, btnGhost, btnPrimary } from "@/components/ui";

export type PracticeQuestion = {
  id: number;
  questionText: string;
  options: string[];
  answerIndex: number | null;
  subject: string;
  institution: string;
  year: number;
};

export function PracticeMode({ questions }: { questions: PracticeQuestion[] }) {
  const pool = useMemo(
    () => questions.filter((question) => question.options.length >= 2 && question.answerIndex !== null),
    [questions],
  );
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => pool.map(() => null));
  const [finished, setFinished] = useState(false);
  const [saved, setSaved] = useState(false);

  const current = pool[index];
  const answered = answers.filter((answer) => answer !== null).length;
  const score = pool.reduce((sum, question, position) => (answers[position] === question.answerIndex ? sum + 1 : sum), 0);

  function choose(option: number) {
    setAnswers((prev) => prev.map((value, position) => (position === index ? option : value)));
  }

  async function finish() {
    setFinished(true);
    if (saved) return;
    setSaved(true);
    await fetch("/api/vault", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "attempt", mode: "vault", subject: "mixed", score, total: pool.length }),
    });
  }

  function restart() {
    setIndex(0);
    setAnswers(pool.map(() => null));
    setFinished(false);
    setSaved(false);
  }

  if (pool.length === 0) {
    return (
      <Card>
        <p className="text-sm text-slate-400">No MCQ questions are available yet. Seed the database and try again.</p>
      </Card>
    );
  }

  if (finished) {
    const percent = Math.round((score / pool.length) * 100);
    return (
      <div className="space-y-4">
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-cyan-300">Mock test complete</p>
              <p className="mt-1 text-3xl font-black text-white">
                {score} / {pool.length}
              </p>
              <p className="text-sm text-slate-400">{percent}% correct — saved to your practice history.</p>
            </div>
            <div className="flex gap-2">
              <button type="button" className={btnPrimary} onClick={restart}>
                Try again
              </button>
              <Link href="/vault" className={btnGhost}>
                Back to bank
              </Link>
            </div>
          </div>
          <div className="mt-4">
            <ProgressBar value={percent} tone={percent >= 70 ? "emerald" : "amber"} />
          </div>
        </Card>
        <div className="space-y-3">
          {pool.map((question, position) => {
            const correct = answers[position] === question.answerIndex;
            return (
              <Card key={question.id}>
                <div className="flex items-start gap-2">
                  <Badge tone={correct ? "emerald" : "rose"}>{correct ? "correct" : "review"}</Badge>
                  <p className="text-sm text-slate-100">{question.questionText}</p>
                </div>
                <ul className="mt-2 grid gap-1 text-xs sm:grid-cols-2">
                  {question.options.map((option, optionIndex) => (
                    <li
                      key={option}
                      className={`rounded-lg border px-2 py-1 ${
                        optionIndex === question.answerIndex
                          ? "border-emerald-400/50 bg-emerald-400/10 text-emerald-200"
                          : optionIndex === answers[position]
                            ? "border-rose-400/50 bg-rose-400/10 text-rose-200"
                            : "border-white/10 text-slate-400"
                      }`}
                    >
                      {String.fromCharCode(65 + optionIndex)}. {option}
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-[11px] text-slate-500">
                  {question.subject} · {question.institution} · {question.year}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge tone="violet">
            Question {index + 1} of {pool.length}
          </Badge>
          <span className="text-xs text-slate-400">{answered} answered</span>
        </div>
        <div className="mt-3">
          <ProgressBar value={((index + 1) / pool.length) * 100} />
        </div>
        <p className="mt-4 text-base font-semibold leading-relaxed text-white">{current.questionText}</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {current.options.map((option, optionIndex) => (
            <button
              key={option}
              type="button"
              onClick={() => choose(optionIndex)}
              className={`rounded-xl border px-3 py-2.5 text-left text-sm transition ${
                answers[index] === optionIndex
                  ? "border-cyan-400/60 bg-cyan-400/15 text-cyan-100"
                  : "border-white/10 bg-slate-950/40 text-slate-300 hover:border-white/25"
              }`}
            >
              <span className="mr-2 font-bold text-slate-500">{String.fromCharCode(65 + optionIndex)}.</span>
              {option}
            </button>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            className={btnGhost}
            onClick={() => setIndex((prev) => Math.max(0, prev - 1))}
            disabled={index === 0}
          >
            ← Previous
          </button>
          <button
            type="button"
            className={btnPrimary}
            onClick={() => setIndex((prev) => Math.min(pool.length - 1, prev + 1))}
            disabled={index === pool.length - 1}
          >
            Next →
          </button>
          <button type="button" className={btnGhost} onClick={finish}>
            Finish & see score
          </button>
        </div>
      </Card>
      <p className="text-xs text-slate-500">
        Tip: answers are revealed only after you finish, so treat this like a real timed test.
      </p>
    </div>
  );
}
