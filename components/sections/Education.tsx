"use client";

import { GraduationCap, BadgeCheck } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import Scramble from "@/components/ui/Scramble";
import { certifications, education } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="relative scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-[1600px] px-[var(--edge)]">
        <SectionLabel
          index="05"
          label="Education & certifications"
          right={<Scramble text="ARCHIVE / ACADEMIC" className="mono text-muted/70" />}
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <Reveal>
            <div className="relative border border-ink/10 bg-base-2/50 p-7 sm:p-9">
              <div className="grid-lines pointer-events-none absolute inset-0 opacity-25" aria-hidden />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <GraduationCap className="h-5 w-5 text-lime" aria-hidden />
                  <span className="mono text-[9px] text-muted/70">2017 — 2021</span>
                </div>
                <div className="mt-10 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">Degree</div>
                <h3 className="mt-3 max-w-sm font-display text-2xl leading-[1.15] tracking-tight sm:text-3xl">
                  {education.degree}
                </h3>
                <div className="mt-4 text-sm text-ink/70">{education.school}</div>
                <div className="mt-6 flex items-center gap-3 border-t border-ink/10 pt-4 font-mono text-[9px] uppercase tracking-[0.16em] text-muted/70">
                  <span className="h-1 w-1 rounded-full bg-lime" />
                  {education.period}
                </div>
              </div>
            </div>
          </Reveal>

          <div>
            <div className="mono mb-4 text-[9px] text-muted/70">Certifications</div>
            <ul className="border-t border-ink/10">
              {certifications.map((c, i) => (
                <Reveal as="li" key={c.name} delay={i * 0.04}>
                  <div className="group flex items-start justify-between gap-6 border-b border-ink/10 py-4">
                    <div className="flex gap-4">
                      <span className="mt-1 font-mono text-[9px] text-muted/70">{String(i + 1).padStart(2, "0")}</span>
                      <div>
                        <div className="text-[15px] text-ink/85 transition-colors group-hover:text-lime">{c.name}</div>
                        <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted/70">{c.issuer}</div>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted/70">{c.date}</span>
                      <BadgeCheck className="h-4 w-4 text-lime/40 transition-colors group-hover:text-lime" aria-hidden />
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
