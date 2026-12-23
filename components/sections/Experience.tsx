"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import { Reveal, SplitReveal } from "@/components/ui/Reveal";
import Scramble from "@/components/ui/Scramble";
import { experience } from "@/lib/data";
import { projects } from "@/lib/projects";

export default function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-20 py-24 sm:py-36">
      <div className="mx-auto max-w-[1600px] px-[var(--edge)]">
        <SectionLabel
          index="04"
          label="Professional journey"
          right={<Scramble text="4+ YEARS / 2 TEAMS" className="mono text-muted/70" />}
        />

        <div className="mt-10 grid gap-12 lg:mt-16 lg:grid-cols-[0.7fr_1.6fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="display text-[clamp(2rem,4.2vw,3.8rem)]">
              <SplitReveal text="Four years of" />
              <br />
              <span className="text-lime">
                <SplitReveal text="shipping." delay={0.06} />
              </span>
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
              Two teams, one throughline: take ambiguous requirements, design the system, and stay accountable
              until it runs in production.
            </p>
            <div className="mt-8 hidden font-mono text-[9px] uppercase tracking-[0.16em] text-muted/70 lg:block">
              <div className="flex items-center gap-2">
                <span className="h-px w-6 bg-lime/50" /> present
              </div>
              <div className="mt-2 flex items-center gap-2">
                <span className="h-px w-6 bg-ink/20" /> completed
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute bottom-0 left-[7px] top-2 w-px bg-gradient-to-b from-lime/50 via-ink/15 to-transparent sm:left-[9px]" aria-hidden />
            {experience.map((job, i) => (
              <Reveal key={job.company} delay={i * 0.05} className="relative pb-14 pl-9 sm:pl-12">
                <span
                  className={`absolute left-0 top-2 grid h-[15px] w-[15px] place-items-center rounded-full border sm:h-[19px] sm:w-[19px] ${
                    job.current ? "border-lime bg-lime/15" : "border-ink/30 bg-base"
                  }`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${job.current ? "bg-lime pulse-dot" : "bg-ink/40"}`} />
                </span>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.16em]">
                  <span className={job.current ? "text-lime" : "text-muted"}>{job.period}</span>
                  {job.current && (
                    <span className="flex items-center gap-1.5 border border-lime/25 px-2 py-0.5 text-[9px] text-lime">
                      <span className="h-1 w-1 rounded-full bg-lime" /> current
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-display text-[clamp(1.6rem,3vw,2.6rem)] leading-tight tracking-tight">
                  {job.role}
                </h3>
                <div className="mt-1 flex items-center gap-2 text-lg text-ink/70">
                  {job.company}
                  <ArrowUpRight className="h-4 w-4 text-muted" aria-hidden />
                </div>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">{job.summary}</p>

                <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-2.5 text-[13px] leading-relaxed text-ink/70">
                      <span className="mt-[7px] h-1 w-1 shrink-0 bg-lime/70" />
                      {p}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-2">
                  {job.stack.map((s) => (
                    <span key={s} className="border border-ink/12 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-muted/70">
                      {s}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-ink/10 pt-4 font-mono text-[9px] uppercase tracking-[0.14em] text-muted/70">
                  <span>Selected work</span>
                  {job.work.map((name) => {
                    const target = projects.find((p) => p.name === name);
                    return target ? (
                      <Link key={name} href={`/projects/${target.slug}`} className="link-underline text-ink/75 hover:text-lime">
                        {name}
                      </Link>
                    ) : (
                      <span key={name} className="text-muted/70">{name}</span>
                    );
                  })}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
