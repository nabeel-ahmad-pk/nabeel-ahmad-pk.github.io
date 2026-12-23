"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionLabel from "@/components/ui/SectionLabel";
import { principles } from "@/lib/data";

export default function Philosophy() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray<HTMLElement>("[data-principle]");
      rows.forEach((row) => {
        const text = row.querySelector<HTMLElement>("[data-principle-text]");
        const note = row.querySelector<HTMLElement>("[data-principle-note]");
        if (text) {
          gsap.fromTo(
            text,
            { opacity: 0.16, y: 44 },
            {
              opacity: 1,
              y: 0,
              ease: "none",
              scrollTrigger: { trigger: row, start: "top 85%", end: "center 58%", scrub: 0.6 },
            }
          );
        }
        if (note) {
          gsap.fromTo(
            note,
            { opacity: 0 },
            {
              opacity: 1,
              ease: "none",
              scrollTrigger: { trigger: row, start: "center 65%", end: "center 45%", scrub: 0.4 },
            }
          );
        }
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative overflow-hidden border-y border-ink/10 py-24 sm:py-32">
      <div className="grid-lines pointer-events-none absolute inset-0 -z-10 opacity-30" aria-hidden />
      <div className="pointer-events-none absolute -left-32 top-1/2 -z-10 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(194,243,107,0.07),transparent_62%)]" aria-hidden />

      <div className="mx-auto max-w-[1600px] px-[var(--edge)]">
        <SectionLabel index="06" label="Engineering philosophy" />
      </div>

      <div className="mx-auto mt-8 max-w-[1600px] px-[var(--edge)]">
        {principles.map((p, i) => (
          <div
            key={p.statement}
            data-principle
            className="grid gap-6 border-b border-ink/10 py-12 last:border-b-0 sm:py-16 lg:grid-cols-[120px_1fr] lg:gap-16"
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted/70">
              <div className="text-lime/70">0{i + 1}</div>
              <div className="mt-2 h-px w-8 bg-ink/20" />
            </div>
            <div>
              <p
                data-principle-text
                className="display max-w-4xl text-[clamp(1.7rem,4.1vw,3.7rem)] leading-[1.05]"
              >
                {p.statement}
              </p>
              <p
                data-principle-note
                className="mt-6 max-w-lg font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-muted/70"
              >
                {p.note}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
