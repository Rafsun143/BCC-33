"use client";

import { useEffect, useMemo, useState } from "react";
import { Badge, Card, btnGhost, btnPrimary, inputClass, labelClass } from "@/components/ui";

export type ScholarshipRecord = {
  id: number;
  title: string;
  provider: string;
  scope: string;
  country: string;
  level: string;
  subjectArea: string;
  amount: string;
  deadline: string;
  eligibility: string;
  documents: string[];
  link: string;
  summary: string;
  verified: boolean;
  daysLeft: number;
  status: "upcoming" | "closing" | "expired";
};

const FAV_KEY = "virtuallab.scholarship.favorites";

export function ScholarshipFinder({ items }: { items: ScholarshipRecord[] }) {
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("");
  const [level, setLevel] = useState("");
  const [scope, setScope] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState<"deadline" | "title">("deadline");
  const [favorites, setFavorites] = useState<number[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(FAV_KEY);
      if (raw) setFavorites(JSON.parse(raw) as number[]);
    } catch {
      setFavorites([]);
    }
  }, []);

  function toggleFavorite(id: number) {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        window.localStorage.setItem(FAV_KEY, JSON.stringify(next));
      } catch {
        /* ignore storage errors */
      }
      return next;
    });
  }

  const countries = useMemo(() => [...new Set(items.map((item) => item.country))].sort(), [items]);
  const levels = useMemo(() => [...new Set(items.map((item) => item.level))].sort(), [items]);

  const filtered = useMemo(() => {
    const list = items.filter((item) => {
      if (query) {
        const haystack = `${item.title} ${item.provider} ${item.subjectArea} ${item.summary} ${item.country}`.toLowerCase();
        if (!haystack.includes(query.toLowerCase())) return false;
      }
      if (country && item.country !== country) return false;
      if (level && item.level !== level) return false;
      if (scope && item.scope !== scope) return false;
      if (status && item.status !== status) return false;
      return true;
    });
    return list.sort((a, b) =>
      sort === "title" ? a.title.localeCompare(b.title) : a.daysLeft - b.daysLeft,
    );
  }, [items, query, country, level, scope, status, sort]);

  function addToCalendar(item: ScholarshipRecord) {
    const start = item.deadline.replace(/-/g, "");
    const end = start;
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//VirtualLab//ScholarshipHub//EN",
      "BEGIN:VEVENT",
      `UID:scholarship-${item.id}@virtuallab`,
      `DTSTAMP:${start}T090000Z`,
      `DTSTART;VALUE=DATE:${start}`,
      `DTEND;VALUE=DATE:${end}`,
      `SUMMARY:Deadline — ${item.title}`,
      `DESCRIPTION:${item.summary.replace(/,/g, "\\,")} Apply: ${item.link}`,
      "BEGIN:VALARM",
      "TRIGGER:-P7D",
      "ACTION:DISPLAY",
      "DESCRIPTION:Scholarship deadline in 7 days",
      "END:VALARM",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `scholarship-${item.id}.ics`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-4">
      <Card className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="scholarship-search">
              Search scholarships
            </label>
            <input
              id="scholarship-search"
              className={inputClass}
              placeholder="e.g. Chevening, engineering, Germany…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="scholarship-country">
              Country
            </label>
            <select id="scholarship-country" className={inputClass} value={country} onChange={(event) => setCountry(event.target.value)}>
              <option value="">All countries</option>
              {countries.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="scholarship-level">
              Academic level
            </label>
            <select id="scholarship-level" className={inputClass} value={level} onChange={(event) => setLevel(event.target.value)}>
              <option value="">All levels</option>
              {levels.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="scholarship-scope">
              Scope
            </label>
            <select id="scholarship-scope" className={inputClass} value={scope} onChange={(event) => setScope(event.target.value)}>
              <option value="">National + international</option>
              <option value="national">National (Bangladesh)</option>
              <option value="international">International</option>
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="scholarship-status">
              Deadline status
            </label>
            <select id="scholarship-status" className={inputClass} value={status} onChange={(event) => setStatus(event.target.value)}>
              <option value="">All</option>
              <option value="upcoming">Upcoming</option>
              <option value="closing">Closing soon</option>
              <option value="expired">Expired</option>
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="scholarship-sort">
              Sort by
            </label>
            <select
              id="scholarship-sort"
              className={inputClass}
              value={sort}
              onChange={(event) => setSort(event.target.value as "deadline" | "title")}
            >
              <option value="deadline">Deadline (soonest)</option>
              <option value="title">Title (A–Z)</option>
            </select>
          </div>
          <div className="flex items-end">
            <button
              type="button"
              className={btnGhost}
              onClick={() => {
                setQuery("");
                setCountry("");
                setLevel("");
                setScope("");
                setStatus("");
              }}
            >
              Reset filters
            </button>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
          <Badge tone="amber">{filtered.length} scholarships</Badge>
          <Badge tone="emerald">{favorites.length} saved</Badge>
          <Badge tone="rose">{items.filter((item) => item.status === "expired").length} expired</Badge>
          <Badge tone="cyan">{items.filter((item) => item.status === "closing").length} closing soon</Badge>
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((item) => {
          const saved = favorites.includes(item.id);
          return (
            <Card key={item.id} className="flex h-full flex-col">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge tone={item.scope === "international" ? "sky" : "emerald"}>{item.scope}</Badge>
                    <Badge tone="slate">{item.country}</Badge>
                    <Badge tone="slate">{item.level}</Badge>
                    {item.verified ? <Badge tone="cyan">✓ verified</Badge> : null}
                  </div>
                  <h3 className="mt-2 text-sm font-bold text-white">{item.title}</h3>
                  <p className="text-[11px] text-slate-500">{item.provider}</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleFavorite(item.id)}
                  className={saved ? btnPrimary : btnGhost}
                  aria-label="Save scholarship"
                >
                  {saved ? "★" : "☆"}
                </button>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-slate-300">{item.summary}</p>

              <div className="mt-3 grid grid-cols-2 gap-2 text-[11px]">
                <div className="rounded-lg border border-white/10 bg-slate-950/50 px-2 py-1.5">
                  <p className="text-[9px] uppercase tracking-wider text-slate-500">Award</p>
                  <p className="font-semibold text-emerald-200">{item.amount}</p>
                </div>
                <div className="rounded-lg border border-white/10 bg-slate-950/50 px-2 py-1.5">
                  <p className="text-[9px] uppercase tracking-wider text-slate-500">Deadline</p>
                  <p
                    className={`font-semibold ${
                      item.status === "expired" ? "text-rose-300" : item.status === "closing" ? "text-amber-300" : "text-cyan-200"
                    }`}
                  >
                    {item.deadline} · {item.status === "expired" ? "expired" : `${item.daysLeft} days left`}
                  </p>
                </div>
              </div>

              <div className="mt-3 space-y-2 text-[11px] text-slate-400">
                <p>
                  <span className="font-bold text-slate-200">Eligibility: </span>
                  {item.eligibility}
                </p>
                <p>
                  <span className="font-bold text-slate-200">Documents: </span>
                  {item.documents.join(", ")}
                </p>
                <p>
                  <span className="font-bold text-slate-200">Subject area: </span>
                  {item.subjectArea}
                </p>
              </div>

              <div className="mt-auto flex flex-wrap gap-2 pt-3">
                <a href={item.link} target="_blank" rel="noreferrer" className={btnPrimary}>
                  Official application ↗
                </a>
                <button type="button" className={btnGhost} onClick={() => addToCalendar(item)}>
                  ⏰ Remind me
                </button>
              </div>
            </Card>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <Card>
          <p className="text-sm text-slate-400">No scholarships match those filters. Try widening the search.</p>
        </Card>
      ) : null}
    </div>
  );
}
