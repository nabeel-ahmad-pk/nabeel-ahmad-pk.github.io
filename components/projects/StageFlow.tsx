"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { Stage } from "@/lib/case-studies";
import { cn } from "@/lib/utils";
import { EASE } from "@/lib/animations";

export default function StageFlow({
  stages,
  title,
  caption,
  layout = "linear",
  startIndex = 0,
}: {
  stages: Stage[];
  title: string;
  caption?: string;
  layout?: "linear" | "vertical" | "map";
  startIndex?: number;
}) {
  const [activeId, setActiveId] = useState(stages[startIndex]?.id ?? stages[0]?.id);
  const active = stages.find((s) => s.id === activeId) ?? stages[0];
  const reduce = useReducedMotion();

  return (
    <div className="border border-ink/10 bg-base-2/40">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-lime" />
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/80">{title}</span>
        </div>
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted/70">Select a stage</span>
      </div>

      <div className="p-4 sm:p-6">
        {layout === "linear" && (
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-stretch">
            {stages.map((s, i) => (
              <div key={s.id} className="flex flex-1 items-center gap-2 sm:min-w-[124px]">
                <button
                  type="button"
                  onClick={() => setActiveId(s.id)}
                  aria-pressed={s.id === activeId}
                  className={cn(
                    "group relative flex flex-1 flex-col gap-1.5 border px-3 py-3 text-left transition-colors",
                    s.id === activeId
                      ? "border-lime/60 bg-lime/[0.08]"
                      : "border-ink/12 bg-base/60 hover:border-ink/30"
                  )}
                >
                  <span className={cn("font-mono text-[8px] tracking-[0.16em]", s.id === activeId ? "text-lime" : "text-muted/70")}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={cn("text-[12px] leading-tight", s.id === activeId ? "text-ink" : "text-ink/70")}>
                    {s.label}
                  </span>
                  <span className={cn("absolute right-2 top-2 h-1 w-1 rounded-full", s.id === activeId ? "bg-lime" : "bg-ink/25")} />
                </button>
                {i < stages.length - 1 && (
                  <span aria-hidden className="hidden font-mono text-[10px] text-muted/70 sm:block">→</span>
                )}
              </div>
            ))}
          </div>
        )}

        {layout === "vertical" && (
          <div className="relative flex flex-col gap-1.5">
            <span aria-hidden className="absolute left-[18px] top-2 bottom-2 w-px bg-ink/12" />
            {stages.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveId(s.id)}
                aria-pressed={s.id === activeId}
                className={cn(
                  "relative flex items-center gap-3 border py-2.5 pl-3 pr-3 text-left transition-colors",
                  s.id === activeId
                    ? "border-lime/50 bg-lime/[0.06]"
                    : "border-transparent hover:border-ink/15"
                )}
              >
                <span
                  className={cn(
                    "z-10 grid h-[13px] w-[13px] shrink-0 place-items-center rounded-full border bg-base",
                    s.id === activeId ? "border-lime" : "border-ink/25"
                  )}
                >
                  <span className={cn("h-[3px] w-[3px] rounded-full", s.id === activeId ? "bg-lime" : "bg-ink/40")} />
                </span>
                <span className="flex-1 text-[12.5px] text-ink/80">{s.label}</span>
                <span className="font-mono text-[8px] text-muted/70">{String(i + 1).padStart(2, "0")}</span>
              </button>
            ))}
          </div>
        )}

        {layout === "map" && (
          <div>
            <div className="mx-auto w-full max-w-[180px] border border-lime/40 bg-lime/[0.06] px-3 py-2.5 text-center">
              <div className="font-mono text-[8px] uppercase tracking-[0.16em] text-lime/80">Entry</div>
              <div className="mt-1 text-[12px]">{stages[0].label}</div>
            </div>
            <div className="mx-auto h-5 w-px bg-lime/30" aria-hidden />
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {stages.slice(1).map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveId(s.id)}
                  aria-pressed={s.id === activeId}
                  className={cn(
                    "border px-3 py-3 text-left transition-colors",
                    s.id === activeId
                      ? "border-lime/60 bg-lime/[0.08]"
                      : "border-ink/12 bg-base/60 hover:border-ink/30"
                  )}
                >
                  <div className="font-mono text-[8px] tracking-[0.14em] text-muted/70">
                    SVC {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="mt-1.5 text-[12px] leading-tight text-ink/80">{s.label}</div>
                </button>
              ))}
            </div>
            <div className="mt-2 flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.14em] text-muted/70">
              <span className="h-px flex-1 bg-ink/10" /> data + cache layer <span className="h-px flex-1 bg-ink/10" />
            </div>
          </div>
        )}

        {caption && <p className="mt-4 font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] text-muted/70">{caption}</p>}

        <div className="mt-5 border-t border-ink/10 pt-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: EASE }}
              className="grid gap-4 sm:grid-cols-[1.3fr_1fr]"
            >
              <div>
                <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-lime">
                  <ChevronDown className="h-3 w-3" aria-hidden /> {active.label}
                </div>
                <p className="mt-2 text-[13.5px] leading-relaxed text-ink/75">{active.responsibility}</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <div className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted/70">Input</div>
                  <div className="mt-1 text-[12px] leading-snug text-ink/70">{active.input}</div>
                </div>
                <div>
                  <div className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted/70">Output</div>
                  <div className="mt-1 text-[12px] leading-snug text-ink/70">{active.output}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {active.tech.map((t) => (
              <span key={t} className="border border-ink/12 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em] text-muted/70">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
