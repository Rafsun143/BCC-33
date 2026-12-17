"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { VaultFacets, VaultQuestion, VaultResponse } from "@/app/api/vault/route";
import { Badge, Card, btnGhost, btnPrimary, inputClass, labelClass } from "@/components/ui";

const EMPTY_FACETS: VaultFacets = { institutions: [], departments: [], subjects: [], years: [] };

export function VaultExplorer({
  initial,
  initialFacets,
  initialBookmarks,
}: {
  initial: VaultQuestion[];
  initialFacets: VaultFacets;
  initialBookmarks: number[];
}) {
  const [items, setItems] = useState<VaultQuestion[]>(initial);
  const [facets, setFacets] = useState<VaultFacets>(initialFacets ?? EMPTY_FACETS);
  const [bookmarks, setBookmarks] = useState<number[]>(initialBookmarks ?? []);
  const [loading, setLoading] = useState(false);
  const [onlyBookmarks, setOnlyBookmarks] = useState(false);
  const [revealed, setRevealed] = useState<number[]>([]);
  const router = useRouter();
  const [showForm, setShowForm] = useState(false);
  const [formMsg, setFormMsg] = useState<string | null>(null);
  const [form, setForm] = useState({
    institution: "",
    institutionType: "university",
    department: "",
    subject: "",
    year: String(new Date().getFullYear()),
    questionText: "",
    marks: "5",
  });
  const [filters, setFilters] = useState({
    q: "",
    institution: "",
    type: "",
    department: "",
    subject: "",
    year: "",
    important: false,
  });

  const load = useCallback(
    async (next: typeof filters, bookmarksOnly: boolean) => {
      setLoading(true);
      const params = new URLSearchParams();
      if (next.q) params.set("q", next.q);
      if (next.institution) params.set("institution", next.institution);
      if (next.type) params.set("type", next.type);
      if (next.department) params.set("department", next.department);
      if (next.subject) params.set("subject", next.subject);
      if (next.year) params.set("year", next.year);
      if (next.important) params.set("important", "1");
      if (bookmarksOnly) params.set("bookmarks", "1");
      try {
        const response = await fetch(`/api/vault?${params.toString()}`);
        const payload = (await response.json()) as VaultResponse;
        setItems(payload.questions ?? []);
        setFacets(payload.facets ?? EMPTY_FACETS);
        setBookmarks(payload.bookmarkedIds ?? []);
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      void load(filters, onlyBookmarks);
    }, 220);
    return () => clearTimeout(timer);
  }, [filters, onlyBookmarks, load]);

  async function toggleBookmark(id: number) {
    setBookmarks((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
    await fetch("/api/vault", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "toggle", questionId: id }),
    });
  }

  const downloadIds = useMemo(() => items.map((item) => item.id).join(","), [items]);

  return (
    <div className="space-y-5">
      <Card className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="vault-search">
              Search questions
            </label>
            <input
              id="vault-search"
              className={inputClass}
              placeholder="e.g. titration, Kirchhoff, photosynthesis…"
              value={filters.q}
              onChange={(event) => setFilters((prev) => ({ ...prev, q: event.target.value }))}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="vault-type">
              Level
            </label>
            <select
              id="vault-type"
              className={inputClass}
              value={filters.type}
              onChange={(event) => setFilters((prev) => ({ ...prev, type: event.target.value }))}
            >
              <option value="">All levels</option>
              <option value="school">School</option>
              <option value="college">College</option>
              <option value="university">University</option>
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="vault-year">
              Year
            </label>
            <select
              id="vault-year"
              className={inputClass}
              value={filters.year}
              onChange={(event) => setFilters((prev) => ({ ...prev, year: event.target.value }))}
            >
              <option value="">Any year</option>
              {facets.years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="vault-institution">
              Institution
            </label>
            <select
              id="vault-institution"
              className={inputClass}
              value={filters.institution}
              onChange={(event) => setFilters((prev) => ({ ...prev, institution: event.target.value }))}
            >
              <option value="">All institutions</option>
              {facets.institutions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="vault-department">
              Department
            </label>
            <select
              id="vault-department"
              className={inputClass}
              value={filters.department}
              onChange={(event) => setFilters((prev) => ({ ...prev, department: event.target.value }))}
            >
              <option value="">All departments</option>
              {facets.departments.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="vault-subject">
              Subject
            </label>
            <select
              id="vault-subject"
              className={inputClass}
              value={filters.subject}
              onChange={(event) => setFilters((prev) => ({ ...prev, subject: event.target.value }))}
            >
              <option value="">All subjects</option>
              {facets.subjects.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-end gap-2">
            <button
              type="button"
              onClick={() => setFilters((prev) => ({ ...prev, important: !prev.important }))}
              className={`flex-1 rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                filters.important
                  ? "border-amber-400/60 bg-amber-400/15 text-amber-100"
                  : "border-white/10 bg-slate-950/50 text-slate-400"
              }`}
            >
              ★ Important only
            </button>
            <button
              type="button"
              onClick={() =>
                setFilters({ q: "", institution: "", type: "", department: "", subject: "", year: "", important: false })
              }
              className={btnGhost}
            >
              Reset
            </button>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
          <Badge tone="violet">{items.length} questions</Badge>
          <Badge tone="emerald">{bookmarks.length} bookmarked</Badge>
          {loading ? <span className="text-xs text-cyan-300">searching…</span> : null}
          <div className="ml-auto flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setOnlyBookmarks((prev) => !prev)}
              className={onlyBookmarks ? btnPrimary : btnGhost}
            >
              ★ My bookmarks
            </button>
            <Link href={`/vault/paper?ids=${downloadIds}`} className={btnGhost}>
              ⬇ Download {items.length} as PDF
            </Link>
            <Link href="/vault/practice" className={btnPrimary}>
              🎯 Practice mode
            </Link>
          </div>
        </div>
      </Card>

      <Card className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold text-white">Share a question with other students</h2>
            <p className="text-[11px] text-slate-400">
              Add a question from your own institution — it appears in the bank for everyone immediately.
            </p>
          </div>
          <button type="button" className={showForm ? btnGhost : btnPrimary} onClick={() => setShowForm((value) => !value)}>
            {showForm ? "Close form" : "＋ Contribute a question"}
          </button>
        </div>
        {showForm ? (
          <form
            className="grid gap-2 sm:grid-cols-2"
            onSubmit={async (event) => {
              event.preventDefault();
              setFormMsg(null);
              const response = await fetch("/api/vault", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  action: "create",
                  institution: form.institution,
                  institutionType: form.institutionType,
                  department: form.department || "General",
                  subject: form.subject,
                  year: Number(form.year),
                  questionText: form.questionText,
                  marks: Number(form.marks),
                  questionType: "short",
                }),
              });
              if (response.ok) {
                setFormMsg("Thanks! Your question is now in the bank.");
                setForm({ ...form, questionText: "" });
                setShowForm(false);
                void load(filters, onlyBookmarks);
                router.refresh();
              } else {
                setFormMsg("Could not save the question. Check the required fields.");
              }
            }}
          >
            <div>
              <label className={labelClass} htmlFor="contrib-institution">
                Institution
              </label>
              <input
                id="contrib-institution"
                className={inputClass}
                required
                placeholder="e.g. Dhaka College"
                value={form.institution}
                onChange={(event) => setForm({ ...form, institution: event.target.value })}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="contrib-level">
                Level
              </label>
              <select
                id="contrib-level"
                className={inputClass}
                value={form.institutionType}
                onChange={(event) => setForm({ ...form, institutionType: event.target.value })}
              >
                <option value="school">School</option>
                <option value="college">College</option>
                <option value="university">University</option>
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="contrib-department">
                Department
              </label>
              <input
                id="contrib-department"
                className={inputClass}
                placeholder="e.g. Physics"
                value={form.department}
                onChange={(event) => setForm({ ...form, department: event.target.value })}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="contrib-subject">
                Subject
              </label>
              <input
                id="contrib-subject"
                className={inputClass}
                required
                placeholder="e.g. Physics 1st Paper"
                value={form.subject}
                onChange={(event) => setForm({ ...form, subject: event.target.value })}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="contrib-year">
                Year
              </label>
              <input
                id="contrib-year"
                className={inputClass}
                type="number"
                min={1990}
                max={2100}
                value={form.year}
                onChange={(event) => setForm({ ...form, year: event.target.value })}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="contrib-marks">
                Marks
              </label>
              <input
                id="contrib-marks"
                className={inputClass}
                type="number"
                min={1}
                max={50}
                value={form.marks}
                onChange={(event) => setForm({ ...form, marks: event.target.value })}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="contrib-question">
                Question
              </label>
              <textarea
                id="contrib-question"
                className={`${inputClass} min-h-[80px]`}
                required
                placeholder="Type the question exactly as it appeared in the paper"
                value={form.questionText}
                onChange={(event) => setForm({ ...form, questionText: event.target.value })}
              />
            </div>
            <div className="sm:col-span-2">
              <button type="submit" className={btnPrimary}>
                Publish question
              </button>
            </div>
          </form>
        ) : null}
        {formMsg ? <p className="text-xs text-emerald-300">{formMsg}</p> : null}
      </Card>

      <div className="space-y-3">
        {items.map((item) => {
          const saved = bookmarks.includes(item.id);
          const showAnswer = revealed.includes(item.id);
          return (
            <Card key={item.id} className="print-break">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge tone={item.institutionType === "university" ? "violet" : item.institutionType === "college" ? "cyan" : "emerald"}>
                      {item.institutionType}
                    </Badge>
                    <Badge tone="slate">{item.institution}</Badge>
                    <Badge tone="slate">{item.year}</Badge>
                    <Badge tone="slate">{item.department}</Badge>
                    <Badge tone="slate">{item.subject}</Badge>
                    {item.isImportant ? <Badge tone="amber">★ important</Badge> : null}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-100">{item.questionText}</p>
                  {item.options.length > 0 ? (
                    <ul className="mt-2 grid gap-1 text-xs text-slate-400 sm:grid-cols-2">
                      {item.options.map((option, index) => (
                        <li
                          key={option}
                          className={`rounded-lg border px-2 py-1 ${
                            showAnswer && index === item.answerIndex
                              ? "border-emerald-400/50 bg-emerald-400/10 text-emerald-200"
                              : "border-white/10"
                          }`}
                        >
                          {String.fromCharCode(65 + index)}. {option}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  <p className="mt-2 text-[11px] text-slate-500">
                    {item.paperTitle} · {item.marks} marks · {item.difficulty} · {item.downloads} downloads
                  </p>
                </div>
                <div className="flex shrink-0 flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => void toggleBookmark(item.id)}
                    className={saved ? btnPrimary : btnGhost}
                  >
                    {saved ? "★ Saved" : "☆ Save"}
                  </button>
                  {item.questionType === "mcq" ? (
                    <button
                      type="button"
                      className={btnGhost}
                      onClick={() =>
                        setRevealed((prev) => (prev.includes(item.id) ? prev.filter((id) => id !== item.id) : [...prev, item.id]))
                      }
                    >
                      {showAnswer ? "Hide answer" : "Show answer"}
                    </button>
                  ) : null}
                  <Link href={`/vault/paper?ids=${item.id}`} className={btnGhost}>
                    ⬇ PDF
                  </Link>
                </div>
              </div>
            </Card>
          );
        })}
        {items.length === 0 && !loading ? (
          <Card>
            <p className="text-sm text-slate-400">
              No questions match these filters. Try clearing the search or choosing a different institution.
            </p>
          </Card>
        ) : null}
      </div>
    </div>
  );
}
