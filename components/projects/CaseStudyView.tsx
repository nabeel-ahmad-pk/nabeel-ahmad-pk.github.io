import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, CircleAlert, Minus } from "lucide-react";
import { Reveal, SplitReveal } from "@/components/ui/Reveal";
import Scramble from "@/components/ui/Scramble";
import ProjectGlyph from "@/components/projects/ProjectGlyph";
import ProjectVisual from "@/components/projects/ProjectVisual";
import Mockup from "@/components/projects/Mockup";
import { type CaseStudy } from "@/lib/case-studies";
import { projects, type Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { id: "overview", label: "Context" },
  { id: "problem", label: "Problem" },
  { id: "role", label: "My role" },
  { id: "architecture", label: "Architecture" },
  { id: "implementation", label: "Implementation" },
  { id: "decisions", label: "Trade-offs" },
  { id: "challenges", label: "Challenges" },
  { id: "results", label: "Results" },
  { id: "stack", label: "Stack" },
];

function Heading({ index, title }: { index: string; title: string }) {
  return (
    <div className="mb-6 flex items-center gap-4">
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-lime">{index}</span>
      <span className="h-px w-6 bg-lime/40" />
      <span className="eyebrow">{title}</span>
    </div>
  );
}

export default function CaseStudyView({
  project,
  study,
  next,
}: {
  project: Project;
  study: CaseStudy;
  next: Project;
}) {
  return (
    <article>
      {/* hero */}
      <header className="relative overflow-hidden border-b border-ink/10 pb-10 pt-28 sm:pb-12 sm:pt-36">
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
          <div className="grid-lines edge-fade absolute inset-0 opacity-40" />
          <div className="absolute right-[-10%] top-10 h-[520px] w-[520px] opacity-[0.13] sm:right-[-2%]">
            <ProjectGlyph slug={project.slug} />
          </div>
                    <div className={cn(
              "absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full blur-2xl",
              project.accent === "lime"
                ? "bg-[radial-gradient(ellipse,rgba(194,243,107,0.1),transparent_65%)]"
                : "bg-[radial-gradient(ellipse,rgba(120,221,240,0.1),transparent_65%)]"
            )}
          />
        </div>

        <div className="mx-auto max-w-[1600px] px-[var(--edge)]">
          <div className="flex items-center justify-between">
            <Link
              href="/#projects"
              className="group inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-lime"
            >
              <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-0.5" />
              All projects
            </Link>
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted/70">
              Case study {project.index} / {String(projects.length).padStart(2, "0")}
            </span>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.16em]">
            <span className="text-lime">{project.category}</span>
            <span className="h-1 w-1 rounded-full bg-ink/30" />
            <span className="text-muted">{project.role}</span>
            {project.relatedTo && (
              <span className="border border-cyan/30 px-2 py-0.5 text-[8px] text-cyan">RELATED PLATFORM</span>
            )}
            {project.contributionPending && (
              <span className="border border-ink/20 px-2 py-0.5 text-[8px] text-muted">
                CONTRIBUTION VERIFICATION IN PROGRESS
              </span>
            )}
            {project.placeholder && (
              <span className="border border-ink/20 px-2 py-0.5 text-[8px] text-muted/70">PLACEHOLDER CONTENT</span>
            )}
          </div>

          <h1 className="mt-5 display text-[clamp(2.6rem,9vw,8rem)] leading-[0.88]">
            <SplitReveal text={project.name.toUpperCase()} immediately delay={0.1} />
            <span className="text-lime">.</span>
          </h1>

          <p className="mt-6 max-w-2xl font-display text-[clamp(1.15rem,2.4vw,1.9rem)] leading-tight tracking-tight text-ink/70">
            {study.headline}
          </p>

          <div className="mt-10 grid gap-6 border-t border-ink/10 pt-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="mono text-[8px] text-muted/70">Period</div>
              <div className="mt-1.5 text-sm text-ink/80">{project.period}</div>
            </div>
            <div>
              <div className="mono text-[8px] text-muted/70">Role</div>
              <div className="mt-1.5 text-sm text-ink/80">{project.role}</div>
            </div>
            <div>
              <div className="mono text-[8px] text-muted/70">Category</div>
              <div className="mt-1.5 text-sm text-ink/80">{project.category}</div>
            </div>
            <div>
              <div className="mono text-[8px] text-muted/70">Stack size</div>
              <div className="mt-1.5 text-sm text-ink/80">{project.stack.length} technologies</div>
            </div>
          </div>
        </div>
      </header>

      {/* body */}
      <div className="mx-auto max-w-[1600px] px-[var(--edge)]">
        <div className="grid gap-12 py-14 lg:grid-cols-[210px_1fr] lg:gap-20 lg:py-20">
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <div className="mono text-[8px] text-muted/70">Contents</div>
              <nav className="mt-4 border-l border-ink/10" aria-label="Case study sections">
                {SECTIONS.map((s, i) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="group flex items-center gap-3 border-l border-transparent py-1.5 pl-3 text-[11px] text-muted transition-colors hover:border-lime hover:text-ink"
                  >
                    <span className="font-mono text-[8px] text-muted/70 group-hover:text-lime/70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {s.label}
                  </a>
                ))}
              </nav>
              <div className="mt-8 border border-ink/10 p-3">
                <div className="mono text-[8px] text-muted/70">Scope note</div>
                <p className="mt-2 text-[11px] leading-relaxed text-muted/70">
                  {project.scopeNote ??
                    "Individual contributions are listed separately from platform scope."}
                </p>
              </div>
            </div>
          </aside>

          <div className="min-w-0 space-y-16 sm:space-y-20">
            <section id="overview" className="scroll-mt-24">
              <Heading index="01" title="Context" />
              <div className="max-w-2xl space-y-4">
                {study.context.map((p, i) => (
                  <Reveal key={i} delay={i * 0.03}>
                    <p className={i === 0 ? "text-[16.5px] leading-relaxed text-ink/85 sm:text-[17px]" : "text-[16px] leading-relaxed text-muted"}>
                      {p}
                    </p>
                  </Reveal>
                ))}
              </div>
              {project.scopeNote && (
                <Reveal className="mt-6 flex max-w-2xl gap-3 border-l-2 border-lime/40 pl-4">
                  <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-muted/70">
                    {project.scopeNote}
                  </p>
                </Reveal>
              )}
            </section>

            <section id="problem" className="scroll-mt-24">
              <Heading index="02" title="Business problem" />
              <div className="grid gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-3">
                {study.problem.map((p, i) => (
                  <Reveal key={p.title} delay={i * 0.05} className="bg-base p-5">
                    <div className="font-mono text-[8px] text-lime/60">P{String(i + 1).padStart(2, "0")}</div>
                    <h3 className="mt-3 text-[15px] leading-snug text-ink/85">{p.title}</h3>
                    <p className="mt-2.5 text-[15.5px] leading-relaxed text-muted">{p.body}</p>
                  </Reveal>
                ))}
              </div>
            </section>

            <section id="role" className="scroll-mt-24">
              <Heading index="03" title="My role" />
              <ul className="grid gap-x-10 gap-y-0 sm:grid-cols-2">
                {study.responsibilities.map((r) => (
                  <li key={r} className="flex gap-3 border-b border-ink/[0.07] py-3">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lime/70" aria-hidden />
                    <span className="text-[15.5px] leading-relaxed text-ink/75">{r}</span>
                  </li>
                ))}
              </ul>
              {project.contributionPending && (
                <div className="mt-5 flex max-w-2xl gap-3 border-l-2 border-cyan/50 pl-4">
                  <p className="text-[14px] leading-relaxed text-muted">
                    Personal contribution is still being verified against repository history, issue assignments and
                    code ownership. Until then, the items above describe the documented platform and team scope,
                    not individual authorship.
                  </p>
                </div>
              )}
            </section>

            <section id="architecture" className="scroll-mt-24">
              <Heading index="04" title="Architecture" />
              <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                <h2 className="display max-w-lg text-[clamp(1.6rem,3vw,2.4rem)]">{study.architecture.title}</h2>
                <Scramble text="INTERACTIVE / CLICK A NODE" className="mono hidden text-[9px] text-muted/70 sm:block" />
              </div>
              <p className="mb-7 max-w-2xl text-[16px] leading-relaxed text-muted">{study.architecture.body}</p>
              <Reveal>
                <ProjectVisual study={study} name={project.name} />
              </Reveal>
            </section>

            <section id="implementation" className="scroll-mt-24">
              <Heading index="05" title="Technical implementation" />
              <div className="grid gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-2">
                {study.implementation.map((b, i) => (
                  <Reveal key={b.title} delay={i * 0.04} className="bg-base p-5 sm:p-6">
                    <div className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted/70">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <h3 className="mt-3 text-[15px] leading-snug text-ink/90">{b.title}</h3>
                    <p className="mt-2.5 text-[15.5px] leading-relaxed text-muted">{b.body}</p>
                  </Reveal>
                ))}
              </div>
            </section>

            {(study.decisions.length > 0 || study.challenges.length > 0) && (
              <section id="decisions" className="scroll-mt-24">
                <Heading index="06" title="Decisions & trade-offs" />
                <div className="border-t border-ink/10">
                  {study.decisions.map((d) => (
                    <div key={d.decision} className="grid gap-3 border-b border-ink/10 py-5 sm:grid-cols-[1fr_1.1fr] sm:gap-8">
                      <div className="flex gap-3">
                        <Minus className="mt-1 h-3.5 w-3.5 shrink-0 text-lime/60" aria-hidden />
                        <div className="text-[15.5px] leading-snug text-ink/85">{d.decision}</div>
                      </div>
                      <p className="pl-6 text-[15px] leading-relaxed text-muted sm:pl-0">{d.tradeoff}</p>
                    </div>
                  ))}
                </div>

                {study.challenges.length > 0 && (
                  <div id="challenges" className="mt-14 scroll-mt-24">
                    <Heading index="07" title="Challenges" />
                    <div className="grid gap-3">
                      {study.challenges.map((c, i) => (
                        <Reveal key={c.problem} delay={i * 0.04} className="border border-ink/10 bg-base-2/30 p-5">
                          <div className="flex items-start gap-3">
                            <CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-cyan/70" aria-hidden />
                            <div>
                              <div className="text-[15.5px] text-ink/85">{c.problem}</div>
                              <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{c.solution}</p>
                            </div>
                          </div>
                        </Reveal>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            )}

            <section id="results" className="scroll-mt-24">
              <Heading index="08" title="Results" />
              <div className="space-y-3">
                {study.results.map((r, i) => (
                  <div key={i} className="flex flex-col gap-2 border border-ink/10 p-5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="max-w-2xl text-[15.5px] leading-relaxed text-ink/75">{r.body}</p>
                    <span
                      className={cn(
                        "shrink-0 self-start border px-2 py-1 font-mono text-[8px] uppercase tracking-[0.12em] sm:self-auto",
                        r.verified ? "border-lime/30 text-lime/80" : "border-ink/20 text-muted/70"
                      )}
                    >
                      {r.verified ? "Documented" : "Awaiting evidence"}
                    </span>
                  </div>
                ))}
              </div>
              {!study.results.some((r) => r.verified) && (
                <p className="mt-4 font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-muted/70">
                  No metrics are published without a source. Add them in lib/case-studies.ts when available.
                </p>
              )}
            </section>

            {study.gallery.length > 0 && (
              <section id="gallery" className="scroll-mt-24">
                <Heading index="09" title="Interface walkthrough" />
                <div className="flex items-center gap-2 border border-lime/20 bg-lime/[0.04] px-3 py-2 font-mono text-[9px] uppercase tracking-[0.12em] text-lime/80">
                  <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                  Illustrative mockups — not production screenshots
                </div>
                <div className="mt-4 grid gap-5 lg:grid-cols-2">
                  {study.gallery.map((g, i) => (
                    <Reveal key={g.title} delay={i * 0.05} className={i === 0 ? "lg:col-span-2" : ""}>
                      <div className={cn("h-[300px] sm:h-[340px]", i === 0 && "sm:h-[380px]")}>
                        <Mockup kind={g.kind} title={g.title} accent={project.accent} />
                      </div>
                      <div className="mt-2 flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.12em] text-muted/70">
                        <span>{g.title}</span>
                        <span>{g.caption}</span>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </section>
            )}

            <section id="stack" className="scroll-mt-24">
              <Heading index="10" title="Technology stack" />
              <div className="flex flex-wrap gap-2">
                {project.stack.map((t) => (
                  <span key={t} className="border border-ink/12 bg-base-2/40 px-3 py-1.5 font-mono text-[10px] tracking-[0.04em] text-muted/70">
                    {t}
                  </span>
                ))}
              </div>
              <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.1em] text-muted/70">
                {project.placeholder
                  ? "Stack unverified. Replace with repository evidence."
                  : "Only technologies used on this project are listed."}
              </p>
            </section>
          </div>
        </div>
      </div>

      {/* next */}
      <div className="border-t border-ink/10">
        <Link
          href={`/projects/${next.slug}`}
          data-cursor="label"
          data-cursor-label="NEXT"
          className="group mx-auto flex max-w-[1600px] flex-col gap-4 px-[var(--edge)] py-14 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <div className="mono text-[9px] text-muted/70">Next case study</div>
            <div className="mt-2 display text-[clamp(2rem,5vw,4.5rem)] transition-colors group-hover:text-lime">
              {next.name}
            </div>
            <div className="mt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted/70">
              {next.category}
            </div>
          </div>
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-ink/20 transition-colors group-hover:border-lime group-hover:bg-lime group-hover:text-black">
            <ArrowRight className="h-5 w-5" aria-hidden />
          </span>
        </Link>
      </div>

      <div className="mx-auto max-w-[1600px] px-[var(--edge)] pb-4">
        <Link
          href="/#contact"
          className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-lime"
        >
          Work with me <ArrowUpRight className="h-3 w-3" />
        </Link>
      </div>
    </article>
  );
}
