"use client";

import { useEffect, useRef, useState } from "react";
import type { ChatResult, DoubtResult, Flashcard, Mcq, SimplifyResult, StudyPlan, VivaItem } from "@/lib/engine";
import { Badge, inputClass, labelClass } from "@/components/ui";

type Mode = "chat" | "simplify" | "quiz" | "flashcards" | "viva" | "plan";

type ChatTurn = { role: "user" | "assistant"; content: string; result?: ChatResult };

const MODES: { id: Mode; label: string; icon: string; placeholder: string }[] = [
  { id: "chat", label: "Ask", icon: "🎓", placeholder: "Ask any doubt — e.g. Why is the equivalence pH above 7 for a weak acid?" },
  { id: "simplify", label: "Simplify", icon: "🪄", placeholder: "Paste difficult English text to simplify…" },
  { id: "quiz", label: "Quiz", icon: "📝", placeholder: "Paste any study text — I will turn it into MCQs…" },
  { id: "flashcards", label: "Cards", icon: "🃏", placeholder: "Paste any topic text — I will make flashcards…" },
  { id: "viva", label: "Viva", icon: "🎤", placeholder: "Paste notes — I will generate viva questions…" },
  { id: "plan", label: "Plan", icon: "🗓️", placeholder: "Subject for the study plan, e.g. Physics" },
];

const SUGGESTIONS = [
  "Explain Ohm's law like I am in class 10",
  "Why does the pendulum period not depend on mass?",
  "How do I find g from a T²–L graph?",
  "What happens at the critical angle?",
];

export function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<Mode>("chat");
  const [level, setLevel] = useState("college");
  const [language, setLanguage] = useState("english");
  const [input, setInput] = useState("");
  const [days, setDays] = useState("14");
  const [hours, setHours] = useState("2");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const [simplify, setSimplify] = useState<SimplifyResult | null>(null);
  const [mcqs, setMcqs] = useState<Mcq[]>([]);
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [viva, setViva] = useState<VivaItem[]>([]);
  const [plan, setPlan] = useState<StudyPlan | null>(null);
  const [revealed, setRevealed] = useState<number[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [turns, loading, simplify, mcqs, cards, viva, plan]);

  function resetOutputs() {
    setSimplify(null);
    setMcqs([]);
    setCards([]);
    setViva([]);
    setPlan(null);
    setRevealed([]);
    setFlipped([]);
    setError(null);
  }

  async function callApi(payload: Record<string, unknown>) {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as Record<string, unknown> & { error?: string };
      if (!response.ok) throw new Error(data.error ?? "The AI API returned an error.");
      return data;
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Something went wrong.");
      return null;
    } finally {
      setLoading(false);
    }
  }

  async function send() {
    const value = input.trim();
    if (!value || loading) return;

    if (mode === "chat") {
      const nextTurns: ChatTurn[] = [...turns, { role: "user", content: value }];
      setTurns(nextTurns);
      setInput("");
      const messages = nextTurns.map((turn) => ({ role: turn.role, content: turn.content }));
      const data = await callApi({ action: "chat", messages, level, language });
      if (data) {
        const result = data as unknown as ChatResult;
        setTurns([...nextTurns, { role: "assistant", content: result.answer, result }]);
      }
      return;
    }

    if (mode === "simplify") {
      resetOutputs();
      const data = await callApi({ action: "simplify", text: value, level });
      if (data) setSimplify(data as unknown as SimplifyResult);
      return;
    }

    if (mode === "quiz") {
      resetOutputs();
      const data = await callApi({ action: "quiz", text: value, count: 5 });
      if (data) setMcqs((data.mcqs as Mcq[]) ?? []);
      return;
    }

    if (mode === "flashcards") {
      resetOutputs();
      const data = await callApi({ action: "flashcards", text: value, count: 8 });
      if (data) setCards((data.flashcards as Flashcard[]) ?? []);
      return;
    }

    if (mode === "viva") {
      resetOutputs();
      const data = await callApi({ action: "viva", text: value, count: 6 });
      if (data) setViva((data.viva as VivaItem[]) ?? []);
      return;
    }

    if (mode === "plan") {
      resetOutputs();
      const data = await callApi({
        action: "study-plan",
        subject: value,
        daysUntilExam: Number(days) || 14,
        hoursPerDay: Number(hours) || 2,
        level,
      });
      if (data) setPlan(data as unknown as StudyPlan);
    }
  }

  return (
    <div className="no-print fixed bottom-5 right-5 z-50 flex w-[min(92vw,400px)] flex-col items-end">
      {open ? (
        <div className="mb-3 flex h-[560px] w-full flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#070b18]/95 shadow-2xl shadow-black/60 backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-white/10 px-3.5 py-2.5">
            <div className="flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-cyan-400 to-violet-500 text-sm font-black text-slate-950">
                AI
              </span>
              <div>
                <p className="text-xs font-bold text-white">VirtualLab AI Assistant</p>
                <p className="text-[10px] text-slate-500">Powered by <code className="text-cyan-300">POST /api/ai</code></p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg px-2 py-1 text-sm text-slate-400 hover:bg-white/10 hover:text-white"
              aria-label="Close assistant"
            >
              ✕
            </button>
          </div>

          <div className="flex gap-1 overflow-x-auto border-b border-white/10 px-2 py-1.5 no-scrollbar">
            {MODES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setMode(item.id);
                  resetOutputs();
                }}
                className={`whitespace-nowrap rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                  mode === item.id ? "bg-cyan-400 text-slate-950" : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.icon} {item.label}
              </button>
            ))}
          </div>

          <div ref={scrollRef} className="flex-1 space-y-2 overflow-y-auto px-3 py-3">
            {mode === "chat" ? (
              <>
                {turns.length === 0 ? (
                  <div className="space-y-2">
                    <p className="text-[11px] text-slate-400">
                      Hi! I am your tutor. Ask anything — I explain step by step, in English or Bangla.
                    </p>
                    {SUGGESTIONS.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => {
                          setInput(suggestion);
                        }}
                        className="block w-full rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-left text-[11px] text-slate-300 hover:border-cyan-400/40"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                ) : null}
                {turns.map((turn, index) => (
                  <div key={index} className={turn.role === "user" ? "ml-8 text-right" : "mr-8 text-left"}>
                    <div
                      className={`inline-block rounded-xl px-3 py-2 text-[11px] leading-relaxed ${
                        turn.role === "user"
                          ? "bg-cyan-400/15 text-cyan-100"
                          : "border border-white/10 bg-white/[0.04] text-slate-200"
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{turn.content}</p>
                      {turn.result ? (
                        <div className="mt-2 space-y-2 border-t border-white/10 pt-2 text-left">
                          {turn.result.steps.length > 0 ? (
                            <ol className="space-y-1">
                              {turn.result.steps.map((step) => (
                                <li key={step.title} className="text-[10px] text-slate-400">
                                  <span className="font-bold text-emerald-300">{step.title}</span> {step.detail}
                                </li>
                              ))}
                            </ol>
                          ) : null}
                          {turn.result.formulas.length > 0 ? (
                            <div className="flex flex-wrap gap-1">
                              {turn.result.formulas.slice(0, 4).map((formula) => (
                                <span key={formula.expression} className="rounded border border-amber-400/30 bg-amber-400/10 px-1.5 py-0.5 font-mono text-[10px] text-amber-200">
                                  {formula.expression.slice(0, 60)}
                                </span>
                              ))}
                            </div>
                          ) : null}
                          {language === "bangla" || turn.result.bangla ? (
                            <p className="whitespace-pre-wrap rounded-lg bg-emerald-400/5 p-1.5 text-[10px] text-emerald-200/90">
                              {turn.result.bangla.split("\n").slice(0, 3).join(" · ")}
                            </p>
                          ) : null}
                          {turn.result.followUps.length > 0 ? (
                            <div className="flex flex-wrap gap-1">
                              {turn.result.followUps.map((followUp) => (
                                <button
                                  key={followUp}
                                  type="button"
                                  onClick={() => setInput(followUp)}
                                  className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] text-slate-400 hover:border-cyan-400/40 hover:text-cyan-200"
                                >
                                  {followUp}
                                </button>
                              ))}
                            </div>
                          ) : null}
                        </div>
                      ) : null}
                    </div>
                  </div>
                ))}
                {loading ? <p className="text-[11px] text-cyan-300">Thinking…</p> : null}
              </>
            ) : null}

            {mode === "simplify" && simplify ? (
              <div className="space-y-2">
                <Panel title="Simple English">
                  <p className="whitespace-pre-wrap text-[11px] leading-relaxed text-slate-100">{simplify.simplified}</p>
                </Panel>
                <Panel title="Summary">
                  <p className="text-[11px] text-slate-300">{simplify.summary}</p>
                </Panel>
                <Panel title="বাংলা">
                  <p className="whitespace-pre-wrap text-[11px] leading-relaxed text-emerald-200/90">{simplify.bangla}</p>
                </Panel>
                <Panel title="Word meanings">
                  <div className="space-y-1">
                    {simplify.wordMeanings.slice(0, 6).map((word) => (
                      <p key={word.term} className="text-[10px] text-slate-400">
                        <span className="font-bold text-white">{word.term}</span> — <span className="text-emerald-300">{word.bangla}</span>
                      </p>
                    ))}
                  </div>
                </Panel>
              </div>
            ) : null}

            {mode === "quiz" && mcqs.length > 0 ? (
              <div className="space-y-2">
                {mcqs.map((mcq, index) => (
                  <div key={index} className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
                    <p className="text-[11px] font-semibold text-slate-100">
                      {index + 1}. {mcq.question}
                    </p>
                    <ul className="mt-1 space-y-0.5">
                      {mcq.options.map((option, optionIndex) => (
                        <li
                          key={option}
                          className={`rounded border px-1.5 py-0.5 text-[10px] ${
                            revealed.includes(index) && optionIndex === mcq.answerIndex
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
                      className="mt-1 text-[10px] font-bold text-cyan-300"
                      onClick={() =>
                        setRevealed((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]))
                      }
                    >
                      {revealed.includes(index) ? "Hide answer" : "Show answer"}
                    </button>
                  </div>
                ))}
              </div>
            ) : null}

            {mode === "flashcards" && cards.length > 0 ? (
              <div className="grid gap-2">
                {cards.map((card, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setFlipped((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]))}
                    className={`rounded-xl border p-2.5 text-left transition ${
                      flipped.includes(index) ? "border-emerald-400/40 bg-emerald-400/10" : "border-white/10 bg-white/[0.03]"
                    }`}
                  >
                    <p className="text-[11px] font-semibold text-slate-100">
                      {flipped.includes(index) ? `✅ ${card.back.slice(0, 120)}` : card.front}
                    </p>
                    {flipped.includes(index) ? (
                      <p className="mt-1 text-[10px] text-emerald-200/90">{card.bangla}</p>
                    ) : (
                      <p className="mt-1 text-[10px] text-slate-500">tap to flip · {card.bangla}</p>
                    )}
                  </button>
                ))}
              </div>
            ) : null}

            {mode === "viva" && viva.length > 0 ? (
              <div className="space-y-2">
                {viva.map((item, index) => (
                  <details key={index} className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
                    <summary className="cursor-pointer text-[11px] font-semibold text-slate-100">
                      Q{index + 1}. {item.q}
                    </summary>
                    <p className="mt-1 text-[10px] leading-relaxed text-slate-400">{item.a}</p>
                  </details>
                ))}
              </div>
            ) : null}

            {mode === "plan" && plan ? (
              <div className="space-y-2">
                <div className="rounded-xl border border-amber-400/30 bg-amber-400/10 p-2.5">
                  <p className="text-xs font-bold text-amber-200">{plan.title}</p>
                  <p className="mt-1 text-[10px] leading-relaxed text-slate-300">{plan.overview}</p>
                </div>
                <div className="space-y-1.5">
                  {plan.days.slice(0, 21).map((day) => (
                    <details key={day.day} className="rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1.5">
                      <summary className="cursor-pointer text-[11px] font-semibold text-slate-200">
                        Day {day.day} — {day.focus.replace(`${plan.subject} — `, "")}
                      </summary>
                      <ul className="mt-1 space-y-0.5 pl-3 text-[10px] text-slate-400">
                        {day.tasks.map((task) => (
                          <li key={task}>• {task}</li>
                        ))}
                      </ul>
                    </details>
                  ))}
                  {plan.days.length > 21 ? <p className="text-[10px] text-slate-500">…and {plan.days.length - 21} more days.</p> : null}
                </div>
                <Panel title="Tips">
                  <ul className="space-y-0.5 text-[10px] text-slate-400">
                    {plan.tips.map((tip) => (
                      <li key={tip}>• {tip}</li>
                    ))}
                  </ul>
                </Panel>
              </div>
            ) : null}

            {error ? <p className="text-[11px] text-rose-300">{error}</p> : null}
          </div>

          <div className="space-y-2 border-t border-white/10 p-2.5">
            {mode === "plan" ? (
              <div className="flex gap-2">
                <div className="flex-1">
                  <label className={labelClass} htmlFor="ai-days">
                    Days to exam
                  </label>
                  <input id="ai-days" className={inputClass} type="number" min={1} max={90} value={days} onChange={(e) => setDays(e.target.value)} />
                </div>
                <div className="flex-1">
                  <label className={labelClass} htmlFor="ai-hours">
                    Hours / day
                  </label>
                  <input id="ai-hours" className={inputClass} type="number" min={0.5} max={10} step={0.5} value={hours} onChange={(e) => setHours(e.target.value)} />
                </div>
              </div>
            ) : null}
            <div className="flex gap-2">
              <div className="w-24">
                <select className={inputClass} value={level} onChange={(e) => setLevel(e.target.value)} aria-label="Level">
                  <option value="school">School</option>
                  <option value="college">College</option>
                  <option value="university">Uni</option>
                </select>
              </div>
              <div className="w-24">
                <select className={inputClass} value={language} onChange={(e) => setLanguage(e.target.value)} aria-label="Language">
                  <option value="english">English</option>
                  <option value="bangla">বাংলা</option>
                </select>
              </div>
            </div>
            <div className="flex gap-2">
              <input
                className={inputClass}
                placeholder={MODES.find((m) => m.id === mode)?.placeholder ?? "Ask…"}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    void send();
                  }
                }}
              />
              <button
                type="button"
                onClick={() => void send()}
                disabled={loading || !input.trim()}
                className="shrink-0 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-3.5 text-xs font-bold text-slate-950 disabled:opacity-50"
              >
                {loading ? "…" : "Send"}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-4 py-3 text-sm font-bold text-slate-950 shadow-xl shadow-cyan-500/25 transition hover:brightness-110"
      >
        {open ? "✕ Close" : "🤖 AI Assistant"}
        {!open ? <Badge tone="slate" className="border-slate-900/20 bg-slate-900/10 text-slate-900">beta</Badge> : null}
      </button>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
      <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-cyan-300">{title}</p>
      {children}
    </div>
  );
}
