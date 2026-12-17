"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { DocumentResult, DoubtResult, Mcq, NoteResult, RecoveryResult, SimplifyResult } from "@/lib/engine";
import { SAMPLE_DOCUMENTS } from "@/lib/samples";
import { Badge, Card, btnGhost, btnPrimary, inputClass, labelClass } from "@/components/ui";

/* ----------------------------- shared bits ----------------------------- */

function Panel({ title, tone = "cyan", children }: { title: string; tone?: string; children: React.ReactNode }) {
  const toneClass =
    tone === "emerald"
      ? "text-emerald-300"
      : tone === "violet"
        ? "text-violet-300"
        : tone === "amber"
          ? "text-amber-300"
          : tone === "sky"
            ? "text-sky-300"
            : "text-cyan-300";
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <h3 className={`mb-2 text-[11px] font-bold uppercase tracking-wider ${toneClass}`}>{title}</h3>
      {children}
    </div>
  );
}

function Bullets({ items, tone = "text-slate-300" }: { items: string[]; tone?: string }) {
  return (
    <ul className={`space-y-1.5 text-xs leading-relaxed ${tone}`}>
      {items.map((item, index) => (
        <li key={`${index}-${item.slice(0, 12)}`} className="flex gap-2">
          <span className="text-cyan-400">▸</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function McqReview({ mcqs }: { mcqs: Mcq[] }) {
  const [open, setOpen] = useState<number[]>([]);
  if (mcqs.length === 0) return <p className="text-xs text-slate-500">No questions generated.</p>;
  return (
    <div className="space-y-2">
      {mcqs.map((mcq, index) => {
        const revealed = open.includes(index);
        return (
          <div key={index} className="rounded-xl border border-white/10 bg-slate-950/40 p-3">
            <p className="text-xs font-semibold text-slate-100">
              {index + 1}. {mcq.question}
            </p>
            <ul className="mt-1.5 grid gap-1 text-[11px] sm:grid-cols-2">
              {mcq.options.map((option, optionIndex) => (
                <li
                  key={option}
                  className={`rounded border px-2 py-0.5 ${
                    revealed && optionIndex === mcq.answerIndex
                      ? "border-emerald-400/50 bg-emerald-400/10 text-emerald-200"
                      : "border-white/10 text-slate-400"
                  }`}
                >
                  {String.fromCharCode(65 + optionIndex)}. {option}
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setOpen((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]))}
              className="mt-2 text-[11px] font-bold text-cyan-300"
            >
              {revealed ? "Hide answer" : "Show answer"}
            </button>
            {revealed ? <p className="mt-1 text-[11px] text-slate-400">{mcq.explanation}</p> : null}
          </div>
        );
      })}
    </div>
  );
}

function Loading({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/5 px-3 py-2 text-xs text-cyan-200">
      <span className="h-2 w-2 animate-ping rounded-full bg-cyan-300" />
      {label}
    </div>
  );
}

/* ----------------------------- EasyLearn ----------------------------- */

const SAMPLE_PASSAGE = `Photosynthesis is a biochemical process that occurs predominantly in the chloroplasts of plant cells. During this process, light energy is utilized to convert carbon dioxide and water into glucose and oxygen. The overall reaction can be represented as follows: 6CO2 + 6H2O -> C6H12O6 + 6O2. Chlorophyll, which is a green pigment, absorbs light energy, primarily in the red and blue regions of the visible spectrum. Consequently, the rate of photosynthesis is significantly influenced by light intensity, carbon dioxide concentration and temperature. In order to maximize the rate, it is essential to ensure that none of these factors becomes limiting.`;

export function SimplifyTool() {
  const [text, setText] = useState(SAMPLE_PASSAGE);
  const [level, setLevel] = useState("college");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SimplifyResult | null>(null);
  const [tab, setTab] = useState<"simple" | "bangla" | "words" | "steps" | "mcq">("simple");
  const [error, setError] = useState<string | null>(null);

  async function run() {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/study", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tool: "simplify", text, level }),
      });
      const payload = (await response.json()) as SimplifyResult & { error?: string };
      if (!response.ok) throw new Error(payload.error ?? "Could not simplify");
      setResult(payload);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="space-y-3">
        <div>
          <label className={labelClass} htmlFor="simplify-text">
            Paste difficult English study material
          </label>
          <textarea
            id="simplify-text"
            className={`${inputClass} min-h-[220px] font-mono text-xs`}
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
        </div>
        <div className="flex flex-wrap items-end gap-2">
          <div className="min-w-[140px] flex-1">
            <label className={labelClass} htmlFor="simplify-level">
              Student level
            </label>
            <select id="simplify-level" className={inputClass} value={level} onChange={(event) => setLevel(event.target.value)}>
              <option value="school">School (class 6–10)</option>
              <option value="college">College (HSC)</option>
              <option value="university">University</option>
            </select>
          </div>
          <button type="button" className={btnPrimary} onClick={run} disabled={loading || text.trim().length < 20}>
            {loading ? "Working…" : "🪄 Simplify & explain"}
          </button>
          <button type="button" className={btnGhost} onClick={() => setText(SAMPLE_PASSAGE)}>
            Sample
          </button>
        </div>
        {error ? <p className="text-xs text-rose-300">{error}</p> : null}
        {loading ? <Loading label="Simplifying sentences and building the Bangla explanation…" /> : null}
        {result ? (
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-lg border border-white/10 bg-slate-950/50 p-2 text-center">
              <p className="text-lg font-black text-white">{result.stats.words}</p>
              <p className="text-[10px] uppercase text-slate-500">words in</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-slate-950/50 p-2 text-center">
              <p className="text-lg font-black text-white">{result.stats.sentences}</p>
              <p className="text-[10px] uppercase text-slate-500">sentences</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-slate-950/50 p-2 text-center">
              <p className="text-lg font-black text-emerald-300">{result.stats.reduction}%</p>
              <p className="text-[10px] uppercase text-slate-500">simpler</p>
            </div>
          </div>
        ) : null}
      </Card>

      <Card className="space-y-3">
        {!result ? (
          <p className="text-xs text-slate-500">
            Your simplified text, Bangla explanation, word meanings, examples and practice MCQs will appear here.
          </p>
        ) : (
          <>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ["simple", "Simple English"],
                  ["bangla", "বাংলা ব্যাখ্যা"],
                  ["words", "Word meanings"],
                  ["steps", "Step by step"],
                  ["mcq", "MCQs"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTab(key)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                    tab === key ? "bg-cyan-400 text-slate-950" : "border border-white/10 text-slate-400 hover:text-white"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            {tab === "simple" ? (
              <div className="space-y-3">
                <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-100">{result.simplified}</p>
                <Panel title="Short summary" tone="emerald">
                  <p className="text-xs leading-relaxed text-slate-300">{result.summary}</p>
                </Panel>
              </div>
            ) : null}
            {tab === "bangla" ? (
              <pre className="whitespace-pre-wrap rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-3 font-sans text-xs leading-relaxed text-emerald-100">
                {result.bangla}
              </pre>
            ) : null}
            {tab === "words" ? (
              <div className="space-y-1.5">
                {result.wordMeanings.map((entry) => (
                  <div key={entry.term} className="rounded-lg border border-white/10 bg-slate-950/40 px-3 py-2">
                    <p className="text-xs font-bold text-white">
                      {entry.term} <span className="text-emerald-300">— {entry.bangla}</span>
                    </p>
                    <p className="text-[11px] leading-relaxed text-slate-400">{entry.meaning}</p>
                  </div>
                ))}
              </div>
            ) : null}
            {tab === "steps" ? (
              <ol className="space-y-2">
                {result.steps.map((step, index) => (
                  <li key={step.title} className="flex gap-2 rounded-lg border border-white/10 bg-slate-950/40 p-2.5">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-cyan-400 text-[10px] font-black text-slate-950">
                      {index + 1}
                    </span>
                    <p className="text-xs leading-relaxed text-slate-300">{step.detail}</p>
                  </li>
                ))}
              </ol>
            ) : null}
            {tab === "mcq" ? <McqReview mcqs={result.mcqs} /> : null}
            <Panel title="Examples to try" tone="violet">
              <Bullets items={result.examples} />
            </Panel>
          </>
        )}
      </Card>
    </div>
  );
}

/* ----------------------------- NoteGen ----------------------------- */

const COURSES = ["Physics", "Chemistry", "Biology", "Mathematics", "Electronics", "Programming", "Statistics"];
const CHAPTERS = ["Chapter 1 — Basics", "Chapter 2 — Laws & Principles", "Chapter 3 — Applications", "Chapter 4 — Numerical Practice"];

const SAMPLE_TOPIC = `Ohm's law states that the current flowing through a conductor is directly proportional to the potential difference across it, provided the temperature remains constant. The constant of proportionality is the resistance of the conductor. Mathematically, V = IR, where V is the potential difference in volts, I is the current in amperes and R is the resistance in ohms. In a series circuit the same current flows through each component and the equivalent resistance is the sum of the individual resistances. In a parallel circuit the voltage across each branch is the same and the reciprocal of the equivalent resistance equals the sum of the reciprocals. Power dissipated in a resistor is given by P = VI = I squared R. A graph of V against I for an ohmic conductor is a straight line through the origin whose gradient equals the resistance.`;

export function NotesTool() {
  const [subject, setSubject] = useState("Physics");
  const [chapter, setChapter] = useState(CHAPTERS[0]);
  const [semester, setSemester] = useState("Semester 1");
  const [depth, setDepth] = useState<"short" | "detailed">("detailed");
  const [text, setText] = useState(SAMPLE_TOPIC);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<NoteResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function run() {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/study", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tool: "notes", text, subject, chapter: `${semester} · ${chapter}`, depth }),
      });
      const payload = (await response.json()) as NoteResult & { error?: string };
      if (!response.ok) throw new Error(payload.error ?? "Could not generate notes");
      setResult(payload);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_1.4fr]">
      <Card className="space-y-3">
        <div className="grid gap-2 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="note-subject">
              Subject
            </label>
            <select id="note-subject" className={inputClass} value={subject} onChange={(event) => setSubject(event.target.value)}>
              {COURSES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="note-semester">
              Semester
            </label>
            <select id="note-semester" className={inputClass} value={semester} onChange={(event) => setSemester(event.target.value)}>
              {["Semester 1", "Semester 2", "Semester 3", "Semester 4", "Semester 5", "Semester 6", "Semester 7", "Semester 8"].map(
                (item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ),
              )}
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="note-chapter">
              Chapter
            </label>
            <select id="note-chapter" className={inputClass} value={chapter} onChange={(event) => setChapter(event.target.value)}>
              {CHAPTERS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <span className={labelClass}>Note depth</span>
          <div className="flex gap-2">
            {(["short", "detailed"] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setDepth(option)}
                className={`flex-1 rounded-xl border px-3 py-2 text-xs font-bold capitalize transition ${
                  depth === option
                    ? "border-amber-400/60 bg-amber-400/15 text-amber-100"
                    : "border-white/10 bg-slate-950/50 text-slate-400"
                }`}
              >
                {option} notes
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className={labelClass} htmlFor="note-text">
            Class material / topic text
          </label>
          <textarea
            id="note-text"
            className={`${inputClass} min-h-[200px] font-mono text-xs`}
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className={btnPrimary} onClick={run} disabled={loading || text.trim().length < 20}>
            {loading ? "Generating…" : "📘 Generate notes"}
          </button>
          <button type="button" className={btnGhost} onClick={() => setText(SAMPLE_TOPIC)}>
            Sample
          </button>
          {result ? (
            <button type="button" className={btnGhost} onClick={() => window.print()}>
              ⬇ Download PDF
            </button>
          ) : null}
        </div>
        {error ? <p className="text-xs text-rose-300">{error}</p> : null}
        {loading ? <Loading label="Organising definitions, formulas and exam topics…" /> : null}
      </Card>

      <Card className="space-y-3 print-plain">
        {!result ? (
          <p className="text-xs text-slate-500">
            Generated notes will include a summary, key points, important definitions, formulas, likely exam topics, MCQs and
            short questions.
          </p>
        ) : (
          <>
            <div>
              <Badge tone="amber">{subject}</Badge>
              <h2 className="mt-2 text-lg font-black text-white">{result.title}</h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">{result.summary}</p>
            </div>
            <Panel title="Note body" tone="amber">
              <Bullets items={result.content} />
            </Panel>
            <div className="grid gap-3 sm:grid-cols-2">
              <Panel title="Important definitions" tone="emerald">
                <Bullets items={result.importantPoints} />
              </Panel>
              <Panel title="Formulas" tone="cyan">
                {result.formulas.length === 0 ? (
                  <p className="text-xs text-slate-500">No formulas detected in this text.</p>
                ) : (
                  <div className="space-y-1.5">
                    {result.formulas.map((formula) => (
                      <div key={formula.label + formula.expression} className="rounded-lg border border-white/10 bg-slate-950/50 px-2 py-1">
                        <p className="font-mono text-[11px] font-bold text-cyan-200">{formula.expression}</p>
                        <p className="text-[10px] text-slate-500">{formula.label}</p>
                      </div>
                    ))}
                  </div>
                )}
              </Panel>
            </div>
            <Panel title="Likely exam topics" tone="violet">
              <Bullets items={result.examTopics} />
            </Panel>
            <Panel title="Practice MCQs" tone="sky">
              <McqReview mcqs={result.mcqs} />
            </Panel>
            <Panel title="Short questions" tone="amber">
              <Bullets items={result.shortQuestions} />
            </Panel>
          </>
        )}
      </Card>
    </div>
  );
}

/* ----------------------------- AskMyTutor ----------------------------- */

export function TutorTool() {
  const [question, setQuestion] = useState("Why does the period of a simple pendulum not depend on the mass of the bob?");
  const [level, setLevel] = useState("university");
  const [language, setLanguage] = useState("english");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DoubtResult | null>(null);
  const [asked, setAsked] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  async function ask(next?: string) {
    const value = (next ?? question).trim();
    if (!value) return;
    setLoading(true);
    setError(null);
    setAsked(value);
    try {
      const response = await fetch("/api/study", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tool: "tutor", question: value, level, language }),
      });
      const payload = (await response.json()) as DoubtResult & { error?: string };
      if (!response.ok) throw new Error(payload.error ?? "Could not answer that");
      setResult(payload);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_1.5fr]">
      <Card className="space-y-3">
        <div>
          <label className={labelClass} htmlFor="tutor-question">
            Ask your doubt
          </label>
          <textarea
            id="tutor-question"
            className={`${inputClass} min-h-[140px]`}
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="e.g. How do I find the activation energy from a graph?"
          />
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="tutor-level">
              My level
            </label>
            <select id="tutor-level" className={inputClass} value={level} onChange={(event) => setLevel(event.target.value)}>
              <option value="school">School</option>
              <option value="college">College</option>
              <option value="university">University</option>
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="tutor-language">
              Explanation language
            </label>
            <select id="tutor-language" className={inputClass} value={language} onChange={(event) => setLanguage(event.target.value)}>
              <option value="english">English</option>
              <option value="bangla">Bangla + English</option>
            </select>
          </div>
        </div>
        <button type="button" className={btnPrimary} onClick={() => void ask()} disabled={loading || question.trim().length < 5}>
          {loading ? "Thinking…" : "🎓 Explain step by step"}
        </button>
        {error ? <p className="text-xs text-rose-300">{error}</p> : null}
        {loading ? <Loading label="AskMyTutor is working through the concept…" /> : null}
        <Panel title="Try one of these" tone="violet">
          <div className="flex flex-wrap gap-1.5">
            {[
              "Why is the equivalence pH above 7 for a weak acid?",
              "How do I calculate the refractive index from a graph?",
              "What is the activation energy and how is it measured?",
              "Why does a catalyst speed up a reaction?",
            ].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setQuestion(item);
                  void ask(item);
                }}
                className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-slate-300 hover:border-cyan-400/40 hover:text-white"
              >
                {item}
              </button>
            ))}
          </div>
        </Panel>
      </Card>

      <Card className="space-y-3">
        {!result ? (
          <p className="text-xs text-slate-500">
            AskMyTutor explains the concept, not just the answer — with steps, formulas, a Bangla gloss and practice questions.
          </p>
        ) : (
          <>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="sky">concept: {result.concept}</Badge>
              <Badge tone="slate">{level}</Badge>
            </div>
            <p className="rounded-xl border border-white/10 bg-slate-950/50 p-3 text-xs leading-relaxed text-slate-200">
              {asked}
            </p>
            <Panel title="Answer" tone="cyan">
              <p className="whitespace-pre-wrap text-xs leading-relaxed text-slate-200">{result.answer}</p>
            </Panel>
            <Panel title="Step-by-step explanation" tone="emerald">
              <ol className="space-y-2">
                {result.steps.map((step) => (
                  <li key={step.title} className="rounded-lg border border-white/10 bg-slate-950/40 p-2.5">
                    <p className="text-[11px] font-bold text-emerald-200">{step.title}</p>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-slate-300">{step.detail}</p>
                  </li>
                ))}
              </ol>
            </Panel>
            <div className="grid gap-3 sm:grid-cols-2">
              <Panel title="Formulas" tone="amber">
                {result.formulas.length === 0 ? (
                  <p className="text-xs text-slate-500">No formula needed for this question.</p>
                ) : (
                  <div className="space-y-1.5">
                    {result.formulas.map((formula) => (
                      <div key={formula.label + formula.expression} className="rounded-lg border border-white/10 bg-slate-950/50 px-2 py-1">
                        <p className="font-mono text-[11px] font-bold text-amber-200">{formula.expression}</p>
                        <p className="text-[10px] text-slate-500">{formula.label}</p>
                      </div>
                    ))}
                  </div>
                )}
              </Panel>
              <Panel title="Examples" tone="violet">
                <Bullets items={result.examples} />
              </Panel>
            </div>
            <Panel title="বাংলায় ব্যাখ্যা" tone="emerald">
              <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-emerald-100">{result.bangla}</pre>
            </Panel>
            <Panel title="Practice questions" tone="sky">
              <McqReview mcqs={result.practice} />
            </Panel>
            <Panel title="Ask a follow-up" tone="cyan">
              <div className="flex flex-wrap gap-1.5">
                {result.followUps.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setQuestion(item);
                      void ask(item);
                    }}
                    className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-slate-300 hover:border-cyan-400/40 hover:text-white"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </Panel>
          </>
        )}
      </Card>
    </div>
  );
}

/* ----------------------------- ClassReplay ----------------------------- */

export type LectureRecord = {
  id: number;
  subject: string;
  title: string;
  lectureDate: string;
  durationMinutes: number;
  summary: string;
  keyPoints: string[];
  importantTopics: string[];
  notes: string[];
  mcqs: Mcq[];
  importantQuestions: string[];
  videoScript: { time: string; narration: string }[];
  transcript: string;
};

export function ReplayTool({ lectures }: { lectures: LectureRecord[] }) {
  const router = useRouter();
  const [tab, setTab] = useState<"recover" | "saved">("saved");
  const [subject, setSubject] = useState("Physics");
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RecoveryResult | null>(null);
  const [openId, setOpenId] = useState<number | null>(lectures[0]?.id ?? null);
  const [error, setError] = useState<string | null>(null);

  async function run() {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/study", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tool: "replay", text, subject }),
      });
      const payload = (await response.json()) as RecoveryResult & { error?: string };
      if (!response.ok) throw new Error(payload.error ?? "Could not recover the lecture");
      setResult(payload);
      setTab("saved");
      router.refresh();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  const active = lectures.find((lecture) => lecture.id === openId) ?? lectures[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => setTab("saved")} className={tab === "saved" ? btnPrimary : btnGhost}>
          🎬 Missed lectures ({lectures.length})
        </button>
        <button type="button" onClick={() => setTab("recover")} className={tab === "recover" ? btnPrimary : btnGhost}>
          ＋ Recover a new lecture
        </button>
      </div>

      {tab === "recover" ? (
        <Card className="space-y-3">
          <div className="grid gap-2 sm:grid-cols-[200px_1fr]">
            <div>
              <label className={labelClass} htmlFor="replay-subject">
                Subject
              </label>
              <select id="replay-subject" className={inputClass} value={subject} onChange={(event) => setSubject(event.target.value)}>
                {["Physics", "Chemistry", "Biology", "Mathematics", "Electronics"].map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="replay-text">
                Paste the lecture transcript or notes
              </label>
              <textarea
                id="replay-text"
                className={`${inputClass} min-h-[160px] font-mono text-xs`}
                placeholder="Paste what the teacher said, or your rough class notes…"
                value={text}
                onChange={(event) => setText(event.target.value)}
              />
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={btnPrimary} onClick={run} disabled={loading || text.trim().length < 40}>
              {loading ? "Recovering…" : "🎬 Generate recovery pack"}
            </button>
            <button
              type="button"
              className={btnGhost}
              onClick={() => setText(lectures[0]?.transcript ?? "")}
              disabled={!lectures[0]}
            >
              Use a sample transcript
            </button>
          </div>
          {error ? <p className="text-xs text-rose-300">{error}</p> : null}
          {result ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <Panel title="Summary" tone="cyan">
                <p className="text-xs leading-relaxed text-slate-300">{result.summary}</p>
              </Panel>
              <Panel title="Important topics" tone="amber">
                <Bullets items={result.importantTopics} />
              </Panel>
              <Panel title="Short video script" tone="violet">
                <div className="space-y-1">
                  {result.videoScript.map((line) => (
                    <p key={line.time} className="text-[11px] text-slate-300">
                      <span className="mr-1 font-mono text-violet-300">{line.time}</span>
                      {line.narration}
                    </p>
                  ))}
                </div>
              </Panel>
              <Panel title="Important questions" tone="emerald">
                <Bullets items={result.importantQuestions} />
              </Panel>
            </div>
          ) : null}
        </Card>
      ) : (
        <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
          <div className="space-y-2">
            {lectures.map((lecture) => (
              <button
                key={lecture.id}
                type="button"
                onClick={() => setOpenId(lecture.id)}
                className={`w-full rounded-xl border px-3 py-2 text-left transition ${
                  active?.id === lecture.id
                    ? "border-rose-400/50 bg-rose-400/10"
                    : "border-white/10 bg-slate-950/40 hover:border-white/25"
                }`}
              >
                <p className="text-[10px] font-bold uppercase tracking-wider text-rose-300">{lecture.subject}</p>
                <p className="text-xs font-semibold text-slate-100">{lecture.title}</p>
                <p className="text-[10px] text-slate-500">
                  {lecture.lectureDate} · {lecture.durationMinutes} min
                </p>
              </button>
            ))}
          </div>
          {active ? (
            <Card className="space-y-3">
              <div>
                <Badge tone="rose">missed class recovery</Badge>
                <h2 className="mt-2 text-lg font-black text-white">{active.title}</h2>
                <p className="text-xs text-slate-400">
                  {active.subject} · {active.lectureDate} · {active.durationMinutes} minutes
                </p>
              </div>
              <Panel title="Short summary" tone="cyan">
                <p className="text-xs leading-relaxed text-slate-300">{active.summary}</p>
              </Panel>
              <div className="grid gap-3 sm:grid-cols-2">
                <Panel title="Key points" tone="emerald">
                  <Bullets items={active.keyPoints} />
                </Panel>
                <Panel title="Lecture-wise notes" tone="amber">
                  <Bullets items={active.notes} />
                </Panel>
              </div>
              <Panel title="Short explanatory video script" tone="violet">
                <div className="space-y-1">
                  {active.videoScript.map((line) => (
                    <p key={line.time} className="text-[11px] text-slate-300">
                      <span className="mr-1 font-mono text-violet-300">{line.time}</span>
                      {line.narration}
                    </p>
                  ))}
                </div>
              </Panel>
              <Panel title="Lecture-wise MCQs" tone="sky">
                <McqReview mcqs={active.mcqs} />
              </Panel>
              <Panel title="Important questions from this class" tone="rose">
                <Bullets items={active.importantQuestions} />
              </Panel>
              <details className="rounded-xl border border-white/10 bg-slate-950/40 p-3">
                <summary className="cursor-pointer text-xs font-bold text-slate-300">Original transcript</summary>
                <p className="mt-2 whitespace-pre-wrap text-[11px] leading-relaxed text-slate-400">{active.transcript}</p>
              </details>
            </Card>
          ) : null}
        </div>
      )}
    </div>
  );
}

/* ----------------------------- StudyMate AI ----------------------------- */

export type DocumentRecord = {
  id: number;
  fileName: string;
  fileType: string;
  pageCount: number;
  summary: string;
  slideNotes: { heading: string; simple: string; bangla: string }[];
  keyTerms: { term: string; meaning: string; bangla: string }[];
  formulas: { label: string; expression: string }[];
  mcqs: Mcq[];
  shortQuestions: string[];
  audioScript: { time: string; narration: string }[];
  text: string;
};

export function DocumentTool({ documents }: { documents: DocumentRecord[] }) {
  const router = useRouter();
  const [tab, setTab] = useState<"upload" | "saved">("saved");
  const [text, setText] = useState("");
  const [fileName, setFileName] = useState("pasted-material.txt");
  const [fileType, setFileType] = useState("txt");
  const [notice, setNotice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DocumentResult | null>(null);
  const [openId, setOpenId] = useState<number | null>(documents[0]?.id ?? null);
  const [error, setError] = useState<string | null>(null);

  const active = documents.find((document) => document.id === openId) ?? documents[0];

  async function handleFile(file: File) {
    const name = file.name.toLowerCase();
    const extension = name.split(".").pop() ?? "txt";
    if (["txt", "md", "csv", "json", "html"].includes(extension)) {
      const content = await file.text();
      setText(content);
      setFileName(file.name);
      setFileType(extension);
      setNotice(`${file.name} loaded (${content.split(/\s+/).length} words). Press Analyse to explain it.`);
      return;
    }
    setFileName(file.name);
    setFileType(extension);
    setNotice(
      `${extension.toUpperCase()} binary parsing is not available in this prototype. Paste the text of the document, or load one of the sample documents below.`,
    );
  }

  async function analyse() {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/study", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tool: "document", text, fileName, fileType }),
      });
      const payload = (await response.json()) as DocumentResult & { error?: string };
      if (!response.ok) throw new Error(payload.error ?? "Could not analyse the document");
      setResult(payload);
      setTab("saved");
      router.refresh();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => setTab("saved")} className={tab === "saved" ? btnPrimary : btnGhost}>
          📄 My documents ({documents.length})
        </button>
        <button type="button" onClick={() => setTab("upload")} className={tab === "upload" ? btnPrimary : btnGhost}>
          ⬆ Upload / paste
        </button>
      </div>

      {tab === "upload" ? (
        <Card className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="cursor-pointer rounded-xl border border-dashed border-white/20 bg-slate-950/40 p-4 text-center text-xs text-slate-400 hover:border-cyan-400/50">
              <span className="block text-lg">📎</span>
              Choose a PDF, PPTX, DOCX, TXT or MD file
              <input
                type="file"
                accept=".pdf,.ppt,.pptx,.doc,.docx,.txt,.md,.csv,.json,.html"
                className="hidden"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) void handleFile(file);
                }}
              />
            </label>
            <div>
              <label className={labelClass} htmlFor="doc-text">
                …or paste the document text
              </label>
              <textarea
                id="doc-text"
                className={`${inputClass} min-h-[120px] font-mono text-xs`}
                value={text}
                onChange={(event) => setText(event.target.value)}
                placeholder="Paste lecture slides, PDF text or notes here"
              />
            </div>
          </div>
          {notice ? <p className="text-xs text-amber-200">{notice}</p> : null}
          <div className="flex flex-wrap gap-2">
            <button type="button" className={btnPrimary} onClick={analyse} disabled={loading || text.trim().length < 40}>
              {loading ? "Analysing…" : "🧠 Explain this document"}
            </button>
            {SAMPLE_DOCUMENTS.map((sample) => (
              <button
                key={sample.fileName}
                type="button"
                className={btnGhost}
                onClick={() => {
                  setText(sample.text);
                  setFileName(sample.fileName);
                  setFileType(sample.fileType);
                  setNotice(`${sample.fileName} loaded — press “Explain this document”.`);
                }}
              >
                Sample: {sample.fileType.toUpperCase()}
              </button>
            ))}
          </div>
          {error ? <p className="text-xs text-rose-300">{error}</p> : null}
          {result ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <Panel title="Summary" tone="cyan">
                <p className="text-xs leading-relaxed text-slate-300">{result.summary}</p>
              </Panel>
              <Panel title="Key terms" tone="emerald">
                <Bullets items={result.keyTerms.map((term) => `${term.term} — ${term.bangla}`)} />
              </Panel>
            </div>
          ) : null}
        </Card>
      ) : (
        <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
          <div className="space-y-2">
            {documents.map((document) => (
              <button
                key={document.id}
                type="button"
                onClick={() => setOpenId(document.id)}
                className={`w-full rounded-xl border px-3 py-2 text-left transition ${
                  active?.id === document.id
                    ? "border-violet-400/50 bg-violet-400/10"
                    : "border-white/10 bg-slate-950/40 hover:border-white/25"
                }`}
              >
                <p className="text-[10px] font-bold uppercase tracking-wider text-violet-300">{document.fileType}</p>
                <p className="truncate text-xs font-semibold text-slate-100">{document.fileName}</p>
                <p className="text-[10px] text-slate-500">{document.pageCount} pages</p>
              </button>
            ))}
          </div>
          {active ? (
            <Card className="space-y-3">
              <div>
                <Badge tone="violet">AI document explainer</Badge>
                <h2 className="mt-2 text-lg font-black text-white">{active.fileName}</h2>
                <p className="text-xs text-slate-400">
                  {active.fileType.toUpperCase()} · {active.pageCount} pages · {active.slideNotes.length} sections explained
                </p>
                <button type="button" className={`${btnGhost} mt-2`} onClick={() => window.print()}>
                  ⬇ Download notes as PDF
                </button>
              </div>
              <Panel title="Document summary" tone="cyan">
                <p className="text-xs leading-relaxed text-slate-300">{active.summary}</p>
              </Panel>
              <Panel title="Slide-by-slide explanation" tone="violet">
                <div className="space-y-2">
                  {active.slideNotes.map((slide) => (
                    <div key={slide.heading} className="rounded-lg border border-white/10 bg-slate-950/40 p-2.5">
                      <p className="text-[11px] font-bold text-violet-200">{slide.heading}</p>
                      <p className="mt-1 text-[11px] leading-relaxed text-slate-300">{slide.simple}</p>
                      <p className="mt-1 whitespace-pre-wrap text-[11px] leading-relaxed text-emerald-200/90">{slide.bangla}</p>
                    </div>
                  ))}
                </div>
              </Panel>
              <div className="grid gap-3 sm:grid-cols-2">
                <Panel title="Key terms & definitions" tone="emerald">
                  <div className="space-y-1">
                    {active.keyTerms.map((term) => (
                      <p key={term.term} className="text-[11px] text-slate-300">
                        <span className="font-bold text-white">{term.term}</span> — {term.bangla}
                      </p>
                    ))}
                  </div>
                </Panel>
                <Panel title="Formulas highlighted" tone="amber">
                  {active.formulas.length === 0 ? (
                    <p className="text-xs text-slate-500">No formulas found.</p>
                  ) : (
                    <div className="space-y-1">
                      {active.formulas.map((formula) => (
                        <p key={formula.expression} className="font-mono text-[11px] text-amber-200">
                          {formula.expression}
                        </p>
                      ))}
                    </div>
                  )}
                </Panel>
              </div>
              <Panel title="Audio explanation script" tone="sky">
                <div className="space-y-1">
                  {active.audioScript.map((line) => (
                    <p key={line.time} className="text-[11px] text-slate-300">
                      <span className="mr-1 font-mono text-sky-300">{line.time}</span>
                      {line.narration}
                    </p>
                  ))}
                </div>
              </Panel>
              <Panel title="Viva questions" tone="rose">
                <Bullets
                  items={[
                    ...active.keyTerms.slice(0, 3).map((term) => `What is ${term.term}? Explain in one minute.`),
                    "Summarise this document in three sentences.",
                    ...active.shortQuestions.slice(0, 2),
                  ]}
                />
              </Panel>
              <Panel title="MCQs from this document" tone="cyan">
                <McqReview mcqs={active.mcqs} />
              </Panel>
              <Panel title="Short questions" tone="amber">
                <Bullets items={active.shortQuestions} />
              </Panel>
            </Card>
          ) : null}
        </div>
      )}
    </div>
  );
}
