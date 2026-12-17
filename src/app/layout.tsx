import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";
import { AiAssistant } from "@/components/ai-assistant";

export const metadata: Metadata = {
  title: "VirtualLab — Virtual University Lab Simulator & Study Suite",
  description:
    "Practise physics, chemistry and electronics experiments virtually, then revise with a question bank, AI study tools, free courses and scholarship alerts.",
};

const NAV = [
  { href: "/lab", label: "Virtual Lab" },
  { href: "/vault", label: "QuestionVault" },
  { href: "/simplify", label: "EasyLearn" },
  { href: "/notes", label: "NoteGen" },
  { href: "/tutor", label: "AskMyTutor" },
  { href: "/replay", label: "ClassReplay" },
  { href: "/learn", label: "OpenLearn" },
  { href: "/scholarships", label: "Scholarships" },
  { href: "/documents", label: "StudyMate" },
  { href: "/planner", label: "AI Planner" },
];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#04060f] text-slate-100 antialiased">
        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#04060f]/85 backdrop-blur-xl no-print">
          <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
            <Link href="/" className="flex shrink-0 items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500 text-lg font-black text-slate-950">
                V
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-black tracking-tight text-white">VirtualLab</span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-300/70">
                  University Lab Simulator
                </span>
              </span>
            </Link>
            <nav className="no-scrollbar ml-auto flex max-w-full items-center gap-1 overflow-x-auto">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[12.5px] font-semibold text-slate-400 transition hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-8">{children}</main>
        <AiAssistant />
        <footer className="mt-16 border-t border-white/10 px-4 py-8 no-print">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
            <p>
              <span className="font-bold text-slate-300">VirtualLab</span> — a free, offline-friendly learning suite for
              Bangladeshi students.
            </p>
            <p>Physics · Chemistry · Electronics · Question bank · AI study tools</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
