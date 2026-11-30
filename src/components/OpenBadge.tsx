"use client";

import { useEffect, useState } from "react";
import type { Hours } from "@/lib/content";
import { openState, type OpenState } from "@/lib/hours";

/** Open/gesloten wordt pas in de browser berekend (statische pagina's mogen niet verouderen). */
export function OpenBadge({ hours, label = "Bezorgen", className = "" }: { hours?: Hours; label?: string; className?: string }) {
  const [s, setS] = useState<OpenState | null>(null);
  useEffect(() => {
    setS(openState(hours));
    const t = setInterval(() => setS(openState(hours)), 60_000);
    return () => clearInterval(t);
  }, [hours]);
  if (!s) return <span className={`inline-block h-6 ${className}`} aria-hidden />;
  return (
    <span className={`inline-flex items-center gap-1.5 text-sm font-semibold ${className}`}>
      <span className={`h-2 w-2 rounded-full ${s.open ? "bg-wasabi" : "bg-grijs"}`} aria-hidden />
      {label}: {s.label}
    </span>
  );
}
