"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import ProjectGlyph from "@/components/projects/ProjectGlyph";
import { projectFilters, projects, type FilterId } from "@/lib/projects";
import { cn } from "@/lib/utils";

export default function WorkShowcase() {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<FilterId | null>(null);

  const shown = filter ? projects.filter((p) => p.filters.includes(filter)) : projects;
  const featuredCount = projects.filter((p) => p.featured).length;

  return (
    <section id="projects" className="relative scroll-mt-20 py-24 sm:py-36">
      <div className="mx-auto max-w-[1600px] px-[var(--edge)]">
        <SectionLabel
          index="03"
          label="Selected work"
          right={
            <span className="mono text-muted">
              {String(featuredCount).padStart(2, "0")} FLAGSHIP /{" "}
              {String(projects.length - featuredCount).padStart(2, "0")} MORE
            </span>
          }
        />

        <div className="mt-10 flex flex-col justify-between gap-6 lg:mt-14 lg:flex-row lg:items-end">
          <h2 className="display max-w-3xl text-[clamp(2rem,4.8vw,4.4rem)]">
            Systems in production.
            <br />
            <span className="text-ink/50">Not side-project screenshots.</span>
          </h2>
          <p className="max-w-xs text-[15px] leading-relaxed text-muted">
            Each project opens as a full case study: the problem, the architecture, the decisions, and what I
            actually built.
          </p>
        </div>

        {/* Project filter browser */}
        <div className="mt-10 flex flex-wrap items-center gap-1.5">
          <span className="mr-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">Filter</span>
          <button
            type="button"
            onClick={() => setFilter(null)}
            aria-pressed={filter === null}
            className={cn(
              "border px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.1em] transition-colors",
              filter === null
                ? "border-lime/60 bg-lime/10 text-lime"
                : "border-ink/15 text-muted hover:border-ink/35 hover:text-ink"
            )}
          >
            All ({projects.length})
          </button>
          {projectFilters.map((f) => {
            const count = projects.filter((p) => p.filters.includes(f.id)).length;
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                aria-pressed={active}
                className={cn(
                  "border px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.1em] transition-colors",
                  active
                    ? "border-lime/60 bg-lime/10 text-lime"
                    : "border-ink/15 text-muted hover:border-ink/35 hover:text-ink"
                )}
              >
                {f.label} ({count})
              </button>
            );
          })}
        </div>

        <div className="mt-6 border-b border-ink/10" aria-live="polite">
          {shown.length === 0 && (
            <p className="py-10 text-[14px] text-muted">No projects match this filter.</p>
          )}
          {shown.map((p, i) => {
            const previous = i > 0 ? shown[i - 1] : null;
            const showDivider = !filter && p.featured === false && (!previous || previous.featured);
            return (
              <div key={p.slug}>
                {showDivider && (
                  <div className="mt-10 flex items-center gap-3 pt-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                    <span className="h-px flex-1 bg-ink/10" />
                    Additional work
                    <span className="h-px flex-1 bg-ink/10" />
                  </div>
                )}
                <Reveal delay={Math.min(i * 0.03, 0.15)} as="div">
                  <Link
                    href={`/projects/${p.slug}`}
                    data-cursor="label"
                    data-cursor-label="VIEW"
                    className="group relative grid grid-cols-[auto_1fr] items-start gap-x-4 gap-y-6 border-t border-ink/10 py-8 transition-colors duration-500 hover:border-ink/25 sm:gap-x-8 md:grid-cols-[auto_1fr_280px] md:items-center md:py-10"
                  >
                    <span className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-lime/[0.055] via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                    <div className="flex items-center gap-3 pt-1 font-mono text-[10px] tracking-[0.16em] text-muted md:w-[76px] md:flex-col md:items-start md:gap-1">
                      <span className="text-lime/80">{p.index}</span>
                      <span className="hidden h-px w-8 bg-ink/15 transition-[width,background-color] duration-500 group-hover:w-12 group-hover:bg-lime/50 md:block" />
                      <span className="text-[9px]">{p.period}</span>
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                        <span>{p.category}</span>
                        <span className="h-1 w-1 rounded-full bg-ink/25" />
                        <span className="text-muted/70">{p.role}</span>
                        {p.relatedTo && (
                          <span className="border border-cyan/30 px-1.5 py-0.5 text-[8px] text-cyan">
                            RELATED PLATFORM
                          </span>
                        )}
                        {p.contributionPending && (
                          <span className="border border-ink/20 px-1.5 py-0.5 text-[8px] text-muted">
                            CONTRIBUTION VERIFICATION
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2 flex items-baseline gap-3 font-display text-[clamp(1.9rem,4.4vw,3.5rem)] leading-[1.02] tracking-[-0.04em] transition-colors duration-300 group-hover:text-lime">
                        {p.name}
                        <ArrowUpRight className="mb-1 h-[0.5em] w-[0.5em] shrink-0 text-muted transition-[transform,color] duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-lime" />
                      </h3>

                      <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-muted">{p.summary}</p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {p.tags.map((t) => (
                          <span
                            key={t}
                            className="border border-ink/10 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-muted/70"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="col-span-2 hidden h-[168px] w-full overflow-hidden border border-ink/10 bg-base-2/60 md:col-span-1 md:block">
                      <motion.div
                        className="h-full w-full"
                        whileHover={reduce ? undefined : { scale: 1.04 }}
                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <ProjectGlyph slug={p.slug} />
                      </motion.div>
                    </div>
                  </Link>
                </Reveal>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
          <span>Team scope and personal contribution are separated in every case study.</span>
          <span className="text-cyan/80">SMS Smart is presented as a related deployment</span>
        </div>
      </div>
    </section>
  );
}
