"use client";

import { btnGhost } from "@/components/ui";

export function PrintButton({ label = "🖨 Print / Save as PDF" }: { label?: string }) {
  return (
    <button type="button" className={btnGhost} onClick={() => window.print()}>
      {label}
    </button>
  );
}
