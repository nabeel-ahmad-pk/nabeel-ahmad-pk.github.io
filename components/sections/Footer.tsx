"use client";

import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import { profile } from "@/lib/data";
import { projects } from "@/lib/projects";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-24 overflow-hidden border-t border-ink/10 pt-14">
      <div className="mx-auto max-w-[1600px] px-[var(--edge)]">
        <div className="grid gap-10 pb-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="font-display text-2xl tracking-tight">
              Nabeel Ahmad
              <span className="ml-2 inline-block h-1.5 w-1.5 bg-lime align-middle" />
            </div>
            <div className="mono mt-2 text-[9px] text-muted/70">Senior Software Engineer</div>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted/70">
              Designed and engineered with intention.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub profile"
                className="grid h-9 w-9 place-items-center border border-ink/12 text-muted transition-colors hover:border-lime/50 hover:text-lime"
              >
                <Github className="h-3.5 w-3.5" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-1 border border-ink/12 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted transition-colors hover:border-lime/50 hover:text-lime"
              >
                Email <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div>
            <div className="mono text-[9px] text-muted/70">Sections</div>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {["about", "expertise", "projects", "experience", "contact"].map((s) => (
                <li key={s}>
                  <Link href={`/#${s}`} className="capitalize transition-colors hover:text-lime">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mono text-[9px] text-muted/70">Case studies</div>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {projects.slice(0, 4).map((p) => (
                <li key={p.slug}>
                  <Link href={`/projects/${p.slug}`} className="transition-colors hover:text-lime">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-ink/10 py-6 font-mono text-[9px] uppercase tracking-[0.14em] text-muted/70 sm:flex-row sm:items-center sm:justify-between">
          <span>© {year} Nabeel Ahmad. All rights reserved.</span>
          <span className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("open-terminal"))}
              className="transition-colors hover:text-lime"
            >
              Open shell
            </button>
            <span className="h-1 w-1 rounded-full bg-lime/50" />
            <span>Lahore, PK</span>
            <span className="h-1 w-1 rounded-full bg-lime/50" />
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="transition-colors hover:text-lime"
            >
              Back to top ↑
            </button>
          </span>
        </div>
      </div>

      <div aria-hidden className="pointer-events-none select-none overflow-hidden">
        <div className="mx-auto max-w-[1600px] px-[var(--edge)] pb-4 font-display text-[clamp(3.5rem,13vw,13rem)] leading-[0.8] tracking-[-0.05em] text-ink/[0.045]">
          NABEEL AHMAD
        </div>
      </div>
    </footer>
  );
}
