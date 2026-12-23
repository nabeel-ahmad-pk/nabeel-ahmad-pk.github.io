"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import Scramble from "@/components/ui/Scramble";
import { domains } from "@/lib/data";
import { cn } from "@/lib/utils";
import { EASE } from "@/lib/animations";

const RADIUS = 39; // percent of the container

function polar(angle: number) {
  const rad = (angle * Math.PI) / 180;
  return { x: 50 + Math.cos(rad) * RADIUS, y: 50 + Math.sin(rad) * RADIUS };
}

export default function Expertise() {
  const [activeId, setActiveId] = useState(domains[2].id);
  const [activeTech, setActiveTech] = useState<string | null>(null);
  const active = domains.find((d) => d.id === activeId) ?? domains[0];
  const reduce = useReducedMotion();

  const nodes = useMemo(() => domains.map((d) => ({ ...d, ...polar(d.angle) })), []);

  return (
    <section id="expertise" className="relative scroll-mt-20 overflow-hidden py-24 sm:py-36">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(194,243,107,0.06),transparent_60%)]" />
      </div>

      <div className="mx-auto max-w-[1600px] px-[var(--edge)]">
        <SectionLabel
          index="02"
          label="Technical ecosystem"
          right={<Scramble text="6 DOMAINS / 51 CAPABILITIES" className="mono text-muted/70" />}
        />

        <div className="mt-10 flex flex-col justify-between gap-6 lg:mt-14 lg:flex-row lg:items-end">
          <h2 className="display max-w-3xl text-[clamp(2rem,4.8vw,4.4rem)]">
            Engineering across the{"\u00A0"}
            <span className="text-lime">entire stack.</span>
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            Select a domain to see what it includes. Every capability below comes from shipped work — no
            proficiency scores, no invented years.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          {/* orbital map */}
          <div className="relative hidden aspect-square w-full max-w-[620px] select-none justify-self-center lg:block">
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
              <defs>
                <radialGradient id="coreGlow">
                  <stop offset="0%" stopColor="#c2f36b" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#c2f36b" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(242,244,247,0.06)" strokeWidth="0.15" />
              <ellipse cx="50" cy="50" rx={RADIUS} ry={RADIUS} fill="none" stroke="rgba(242,244,247,0.1)" strokeWidth="0.18" />
              <ellipse cx="50" cy="50" rx={RADIUS} ry={RADIUS * 0.52} fill="none" stroke="rgba(120,221,240,0.12)" strokeWidth="0.15" transform="rotate(-18 50 50)" />
              <ellipse cx="50" cy="50" rx={RADIUS * 0.55} ry={RADIUS} fill="none" stroke="rgba(194,243,107,0.1)" strokeWidth="0.15" transform="rotate(24 50 50)" />
              <circle cx="50" cy="50" r="26" fill="url(#coreGlow)" />
              {nodes.map((n) => (
                <line
                  key={n.id}
                  x1="50"
                  y1="50"
                  x2={n.x}
                  y2={n.y}
                  stroke={n.id === activeId ? "rgba(194,243,107,0.6)" : "rgba(242,244,247,0.12)"}
                  strokeWidth={n.id === activeId ? "0.3" : "0.16"}
                  strokeDasharray={n.id === activeId ? "1.2 0.8" : "0"}
                  className={n.id === activeId ? "animate-dash" : undefined}
                />
              ))}
              <circle cx="50" cy="50" r="7.5" fill="#0b0e12" stroke="rgba(194,243,107,0.45)" strokeWidth="0.25" />
            </svg>

            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
              <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">Core</div>
              <div className="mt-1 font-display text-lg leading-tight tracking-tight">Engineering<br />Stack</div>
              <div className="mt-1 font-mono text-[9px] text-lime">{String(domains.length).padStart(2, "0")} domains</div>
            </div>

            {nodes.map((n) => {
              const isActive = n.id === activeId;
              return (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => {
                    setActiveId(n.id);
                    setActiveTech(null);
                  }}
                  aria-pressed={isActive}
                  data-cursor="label"
                  data-cursor-label="SELECT"
                  className="absolute -translate-x-1/2 -translate-y-1/2 text-left"
                  style={{ left: `${n.x}%`, top: `${n.y}%` }}
                >
                  <span
                    className={cn(
                      "flex items-center gap-2.5 border px-3 py-2 backdrop-blur-sm transition-[color,border-color,background-color] duration-300",
                      isActive
                        ? "border-lime/70 bg-lime/10 text-ink"
                        : "border-ink/15 bg-base/70 text-muted hover:border-ink/35 hover:text-ink"
                    )}
                  >
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full transition-colors",
                        isActive ? "bg-lime" : "bg-ink/30"
                      )}
                    />
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em]">{n.short}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* mobile selector */}
          <div className="-mx-[var(--edge)] flex gap-2 overflow-x-auto px-[var(--edge)] pb-2 lg:hidden">
            {domains.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => {
                  setActiveId(d.id);
                  setActiveTech(null);
                }}
                aria-pressed={d.id === activeId}
                className={cn(
                  "shrink-0 border px-3.5 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors",
                  d.id === activeId
                    ? "border-lime bg-lime/10 text-lime"
                    : "border-ink/15 text-muted"
                )}
              >
                {d.short}
              </button>
            ))}
          </div>

          {/* detail panel */}
          <div className="relative border-t border-ink/10 pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  <span>Domain / {String(domains.findIndex((d) => d.id === active.id) + 1).padStart(2, "0")}</span>
                  <span className="text-lime">{active.items.length} capabilities</span>
                </div>
                <h3 className="mt-4 font-display text-[clamp(1.6rem,2.6vw,2.4rem)] leading-none tracking-tight">
                  {active.title}
                </h3>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted">{active.summary}</p>

                <ul className="mt-7 flex flex-wrap gap-2">
                  {active.items.map((item) => (
                    <li key={item.name}>
                      <button
                        type="button"
                        onMouseEnter={() => setActiveTech(item.name)}
                        onFocus={() => setActiveTech(item.name)}
                        onClick={() => setActiveTech(item.name)}
                        className={cn(
                          "border px-2.5 py-1.5 font-mono text-[10px] tracking-[0.06em] transition-colors",
                          activeTech === item.name
                            ? "border-lime/60 bg-lime/10 text-lime"
                            : "border-ink/12 bg-ink/[0.02] text-ink/75 hover:border-ink/30"
                        )}
                      >
                        {item.name}
                        {item.core && <span className="ml-1.5 text-lime/70">*</span>}
                      </button>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 min-h-[68px] border-l-2 border-lime/30 pl-4">
                  <div className="mono text-[9px] text-muted/70">
                    {activeTech ? "How it is used" : "Hover a capability"}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink/80">
                    {activeTech
                      ? active.items.find((i) => i.name === activeTech)?.note
                      : "* marks the capabilities used most in current work."}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            <Reveal className="mt-8 flex items-center gap-3 border-t border-ink/10 pt-5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted/70">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              Selected for production work, not collected for a CV
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
