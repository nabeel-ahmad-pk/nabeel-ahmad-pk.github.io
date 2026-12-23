"use client";

import { motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import { Reveal, SplitReveal } from "@/components/ui/Reveal";
import Counter from "@/components/ui/Counter";
import Scramble from "@/components/ui/Scramble";
import { profile } from "@/lib/data";

const MARQUEE = [
  "TypeScript",
  "React",
  "Next.js",
  "Python",
  "Django",
  "FastAPI",
  "NestJS",
  "PostgreSQL",
  "pgvector",
  "Redis",
  "AWS",
  "Docker",
  "RAG",
  "System Design",
];

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-20 py-24 sm:py-36">
      <div className="mx-auto max-w-[1600px] px-[var(--edge)]">
        <SectionLabel
          index="01"
          label="Introduction"
          right={<Scramble text="LAT 31.5204 / LON 74.3587" className="mono text-muted/70" />}
        />

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[0.72fr_1.6fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <div className="relative aspect-[4/5] w-full max-w-[320px] overflow-hidden border border-ink/10 bg-base-2">
                <div className="grid-lines absolute inset-0 opacity-40" aria-hidden />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(194,243,107,0.16),transparent_60%)]" aria-hidden />
                <div className="absolute inset-0 flex flex-col justify-between p-5">
                  <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                    <span>Profile / 01</span>
                    <span className="text-lime">●</span>
                  </div>
                  <div>
                    <div className="font-display text-[64px] leading-none tracking-tight text-ink/90">NA</div>
                    <div className="mt-4 h-px w-full bg-ink/10" />
                    <div className="mt-3 space-y-1 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                      <div>Full Stack Engineer</div>
                      <div>AI / LLM Engineer</div>
                      <div>Technical Team Lead</div>
                    </div>
                  </div>
                  <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted/70">
                    Lahore, PK — 31.52°N 74.35°E
                  </div>
                </div>
                <div className="absolute right-3 top-1/2 h-24 w-px bg-ink/10" aria-hidden />
              </div>
            </Reveal>
          </div>

          <div>
            <h2 className="display text-[clamp(2rem,4.6vw,4.2rem)]">
              <SplitReveal text="Engineering beyond" />
              <br />
              <span className="text-lime">
                <SplitReveal text="the interface." delay={0.08} />
              </span>
            </h2>

            <div className="mt-9 max-w-2xl space-y-5">
              <Reveal>
                <p className="text-lg leading-relaxed text-ink/85 sm:text-xl">{profile.intro}</p>
              </Reveal>
              {profile.introBody.map((p, i) => (
                <Reveal key={i} delay={0.05 * i}>
                  <p className="text-[16px] leading-relaxed text-muted">{p}</p>
                </Reveal>
              ))}
            </div>

            <div className="mt-12 grid grid-cols-2 border-t border-ink/10 sm:grid-cols-4">
              {profile.stats.map((s, i) => (
                <Reveal key={s.label} delay={0.06 * i} className="border-b border-ink/10 py-6 pr-4 sm:border-b-0 sm:border-r sm:pl-5 sm:first:pl-0 sm:last:border-r-0">
                  <div className="font-display text-[clamp(2rem,3vw,2.9rem)] leading-none tracking-tight text-ink">
                    {"display" in s && s.display ? (
                      <span className="text-[clamp(1.1rem,1.9vw,1.7rem)] leading-tight">{s.display}</span>
                    ) : (
                      <Counter value={s.value} suffix={s.suffix} />
                    )}
                  </div>
                  <div className="mt-3 max-w-[150px] font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-muted">
                    {s.label}
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.14em] text-muted/70">
              Only documented facts are shown. User, revenue and client metrics stay hidden until verified.
            </p>
          </div>
        </div>
      </div>

      <div className="relative mt-20 overflow-hidden border-y border-ink/10 py-4 sm:mt-28">
        <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap">
          {[...MARQUEE, ...MARQUEE].map((t, i) => (
            <span key={`${t}-${i}`} className="flex items-center gap-8 font-mono text-[11px] uppercase tracking-[0.2em] text-muted/70">
              {t}
              <span className="h-1 w-1 rounded-full bg-lime/50" />
            </span>
          ))}
        </div>
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-base to-transparent"
        />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-base to-transparent" />
      </div>
    </section>
  );
}
