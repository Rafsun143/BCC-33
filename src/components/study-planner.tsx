"use client";

import { useState } from "react";
import Link from "next/link";
import type { StudyPlan } from "@/lib/engine";
import { Badge, Card, ProgressBar, btnGhost, btnPrimary, inputClass, labelClass } from "@/components/ui";

type RecommendedQuestion = {
  id: number;
  institution: string;
  subject: string;
  year: number;
  questionText: string;
  marks: number;
  isImportant: boolean;
  paperTitle: string;
};

type RecommendedCourse = {
  slug: string;
  title: string;
  category: string;
  subject: string;
  description: string;
  durationMinutes: number;
};

export function StudyPlanner() {
  const [subject, setSubject] = useState("Physics");
  const [days, setDays] = useState("14");
  const [hours, setHours] = useState("2");
  const [level, setLevel] = useState("college");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [plan, setPlan] = useState<StudyPlan | null>(null);
  const [questions, setQuestions] = useState<RecommendedQuestion[]>([]);
  const [courses, setCourses] = useState<RecommendedCourse[]>([]);

  async function generate() {
    setLoading(true);
    setError(null);
    try {
      const [planResponse, recResponse] = await Promise.all([
        fetch("/api/ai", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "study-plan",
            subject,
            daysUntilExam: Number(days) || 14,
            hoursPerDay: Number(hours) || 2,
            level,
          }),
        }),
        fetch("/api/ai", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "recommend", subject, limit: 6 }),
        }),
      ]);
      if (!planResponse.ok || !recResponse.ok) throw new Error("The AI API could not build the plan.");
      const planData = (await planResponse.json()) as StudyPlan;
      const recData = (await recResponse.json()) as { questions: RecommendedQuestion[]; courses: RecommendedCourse[] };
      setPlan(planData);
      setQuestions(recData.questions ?? []);
      setCourses(recData.courses ?? []);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[340px_1fr]">
      <Card className="space-y-3">
        <div>
          <label className={labelClass} htmlFor="plan-subject">
            Subject / exam
          </label>
          <input
            id="plan-subject"
            className={inputClass}
            placeholder="e.g. Physics, Chemistry, CSE 1201"
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className={labelClass} htmlFor="plan-days">
              Days to exam
            </label>
            <input id="plan-days" className={inputClass} type="number" min={1} max={90} value={days} onChange={(e) => setDays(e.target.value)} />
          </div>
          <div>
            <label className={labelClass} htmlFor="plan-hours">
              Hours / day
            </label>
            <input
              id="plan-hours"
              className={inputClass}
              type="number"
              min={0.5}
              max={10}
              step={0.5}
              value={hours}
              onChange={(e) => setHours(e.target.value)}
            />
          </div>
        </div>
        <div>
          <label className={labelClass} htmlFor="plan-level">
            Level
          </label>
          <select id="plan-level" className={inputClass} value={level} onChange={(e) => setLevel(e.target.value)}>
            <option value="school">School (class 6–10)</option>
            <option value="college">College (HSC)</option>
            <option value="university">University</option>
          </select>
        </div>
        <button type="button" className={btnPrimary} onClick={() => void generate()} disabled={loading || !subject.trim()}>
          {loading ? "Building plan…" : "🗓️ Generate AI study plan"}
        </button>
        {error ? <p className="text-xs text-rose-300">{error}</p> : null}
        <div className="rounded-xl border border-white/10 bg-slate-950/40 p-3 text-[11px] leading-relaxed text-slate-400">
          <p className="font-bold text-slate-200">API used</p>
          <p className="mt-1 font-mono text-cyan-300">POST /api/ai</p>
          <p className="font-mono text-slate-500">{"{ action: 'study-plan', … }"}</p>
          <p className="mt-1">and <span className="font-mono text-cyan-300">{"{ action: 'recommend', … }"}</span> for matching questions and courses.</p>
        </div>
      </Card>

      <div className="space-y-4">
        {!plan ? (
          <Card>
            <p className="text-sm text-slate-400">
              Choose a subject and exam date — the AI API will build a day-by-day plan and pull matching past questions and
              free courses from the database.
            </p>
          </Card>
        ) : (
          <>
            <Card>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <Badge tone="amber">{plan.title}</Badge>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{plan.overview}</p>
                </div>
              </div>
              <div className="mt-3">
                <ProgressBar value={100} tone="amber" />
              </div>
            </Card>

            <Card>
              <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-cyan-300">Day-by-day plan</h2>
              <div className="space-y-1.5">
                {plan.days.map((day) => (
                  <details key={day.day} className="group rounded-xl border border-white/10 bg-slate-950/40 px-3 py-2">
                    <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-semibold text-slate-200">
                      <span>
                        Day {day.day} · {day.focus.replace(`${plan.subject} — `, "")}
                      </span>
                      <span className="text-[10px] text-slate-500">{day.minutes} min</span>
                    </summary>
                    <ul className="mt-2 space-y-1 border-t border-white/5 pt-2 pl-3 text-[11px] text-slate-400">
                      {day.tasks.map((task) => (
                        <li key={task}>• {task}</li>
                      ))}
                    </ul>
                  </details>
                ))}
              </div>
            </Card>

            <Card>
              <h2 className="mb-2 text-sm font-bold uppercase tracking-wider text-violet-300">Study tips</h2>
              <ul className="space-y-1 text-xs text-slate-300">
                {plan.tips.map((tip) => (
                  <li key={tip} className="flex gap-2">
                    <span className="text-violet-400">▸</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {questions.length > 0 ? (
              <Card>
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-300">
                    Recommended past questions ({plan.subject})
                  </h2>
                  <Link href="/vault" className={btnGhost}>
                    Open QuestionVault
                  </Link>
                </div>
                <div className="space-y-2">
                  {questions.map((question) => (
                    <div key={question.id} className="rounded-xl border border-white/10 bg-slate-950/40 p-3">
                      <div className="flex flex-wrap gap-1.5">
                        <Badge tone="slate">{question.institution}</Badge>
                        <Badge tone="slate">{question.year}</Badge>
                        {question.isImportant ? <Badge tone="amber">★ important</Badge> : null}
                      </div>
                      <p className="mt-1.5 text-xs text-slate-200">{question.questionText}</p>
                      <p className="mt-1 text-[10px] text-slate-500">
                        {question.subject} · {question.paperTitle} · {question.marks} marks
                      </p>
                    </div>
                  ))}
                </div>
              </Card>
            ) : null}

            {courses.length > 0 ? (
              <Card>
                <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-cyan-300">Free courses to pair with the plan</h2>
                <div className="grid gap-2 sm:grid-cols-2">
                  {courses.map((course) => (
                    <Link
                      key={course.slug}
                      href={`/learn/${course.slug}`}
                      className="rounded-xl border border-white/10 bg-slate-950/40 p-3 transition hover:border-emerald-400/40"
                    >
                      <p className="text-xs font-bold text-white">{course.title}</p>
                      <p className="mt-0.5 text-[11px] text-slate-400">{course.description}</p>
                      <p className="mt-1 text-[10px] text-slate-500">
                        {course.durationMinutes} min · free
                      </p>
                    </Link>
                  ))}
                </div>
              </Card>
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}
