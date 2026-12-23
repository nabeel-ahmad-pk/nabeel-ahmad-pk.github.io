"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowDownToLine, ArrowRight } from "lucide-react";
import Magnetic from "@/components/ui/Magnetic";
import { SplitReveal } from "@/components/ui/Reveal";
import SystemHud from "@/components/hud/SystemHud";
import { profile } from "@/lib/data";
import { asset } from "@/lib/site";
import { EASE } from "@/lib/animations";
import { scrollToSection } from "@/lib/lenis";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), { ssr: false });

// Only labels that sit clear of the headline and the paragraph are kept, so no
// floating text crosses the copy at any width.
const LABELS = [
  { text: "FULL STACK ENGINEERING", top: "24%", left: "6%" },
  { text: "AI / RAG SYSTEMS", top: "40%", left: "2%" },
  { text: "CLOUD INFRASTRUCTURE", top: "20%", right: "8%" },
  { text: "PRODUCTION REPORTING", top: "48%", right: "3%" },
  { text: "HEALTHCARE TECH", top: "70%", right: "7%" },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const isMobile = useMediaQuery("(max-width: 767px)");
  const [ready, setReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 1.35]);
  const sceneY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);

  useEffect(() => {
    const id = window.setTimeout(() => setReady(true), 250);
    return () => window.clearTimeout(id);
  }, []);

  // The canvas can mount before its wrapper is measured, so it keeps the
  // default 300×150 size. A resize tick after mount sizes it correctly; the
  // extra ticks cover the lazily loaded scene and slow first paints.
  useEffect(() => {
    if (!ready) return;
    const fire = () => window.dispatchEvent(new Event("resize"));
    const raf = requestAnimationFrame(fire);
    const timers = [300, 900, 1800].map((ms) => window.setTimeout(fire, ms));
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [ready]);

  const showScene = ready && !reduce;

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pb-8 pt-[92px] sm:pb-10"
    >
      {/* backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="grid-lines edge-fade absolute inset-0 opacity-[0.55]" />
        <div className="absolute left-1/2 top-1/2 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(194,243,107,0.09),transparent_62%)] blur-2xl" />
        <div className="absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(120,221,240,0.07),transparent_65%)]" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-base to-transparent" />
      </div>

      {/* 3D centerpiece */}
      <motion.div
        style={{ scale: sceneScale, y: sceneY }}
        className="pointer-events-none absolute inset-0 -z-[5] flex items-start justify-center opacity-40 sm:items-center sm:opacity-60 md:justify-end md:pr-[4vw] md:opacity-90"
      >
        <div className="h-[240px] w-[240px] sm:h-[390px] sm:w-[390px] md:h-[min(78vh,760px)] md:w-[62%] md:max-w-[900px]">
          {showScene ? (
            <HeroScene quality={isMobile ? "low" : "high"} />
          ) : (
            <Fallback />
          )}
        </div>
      </motion.div>

      {/* floating labels */}
      <div className="pointer-events-none absolute inset-0 -z-[4] hidden md:block" aria-hidden>
        {LABELS.map((l, i) => (
          <motion.span
            key={l.text}
            initial={false}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 + i * 0.12, duration: 1 }}
            className="absolute flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-muted/70"
            style={{ top: l.top, left: l.left, right: l.right }}
          >
            <span className="h-px w-4 bg-lime/40" />
            {l.text}
          </motion.span>
        ))}
      </div>

      <div className="relative mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-between px-[var(--edge)]">
        {/* top meta */}
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
          <span className="flex items-center gap-2">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-lime" />
            {profile.availability.open ? "Available — " : "Select projects — "}
            {profile.availability.open ? profile.availability.label : "limited capacity"}
          </span>
          <span className="hidden sm:block">Portfolio / 2026 — Lahore, PK</span>
          <span className="sm:hidden">2026 — Lahore</span>
        </div>

        {/* headline block */}
        <motion.div style={{ y: contentY, opacity: contentOpacity }} className="mt-auto pb-4 pt-16 sm:pt-24">
          <div className="mb-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            <span className="h-px w-10 bg-lime" />
            Senior Software Engineer · Full Stack &amp; AI
          </div>

          <h1 className="display text-[clamp(2.45rem,8.2vw,7.6rem)] leading-[0.9]">
            <span className="block">
              <SplitReveal text="I ENGINEER" immediately delay={0.45} />
            </span>
            <span className="relative block text-lime">
              <SplitReveal text="THE SYSTEMS" immediately delay={0.58} />
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1.3, duration: 1.1, ease: EASE }}
                className="absolute -bottom-1 left-0 h-[2px] w-full origin-left bg-lime/30"
              />
            </span>
            <span className="block text-ink/85">
              <SplitReveal text="BEHIND THE IDEAS." immediately delay={0.7} />
            </span>
          </h1>

          <div className="mt-9 grid gap-8 md:grid-cols-[1fr_auto_auto] md:items-end">
            <p className="max-w-md text-[16px] leading-relaxed text-muted sm:text-[17px]">
              {profile.heroSub}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Magnetic strength={0.18}>
                <button
                  type="button"
                  onClick={() => scrollToSection("projects")}
                  data-cursor="label"
                  data-cursor-label="WORK"
                  className="btn btn-solid"
                >
                  Explore my work
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </button>
              </Magnetic>
              <Magnetic strength={0.18}>
                <a
                  href={asset("/documents/nabeel-ahmad-cv.pdf")}
                  download
                  data-cursor="label"
                  data-cursor-label="CV"
                  className="btn"
                >
                  Download CV
                  <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden />
                </a>
              </Magnetic>
            </div>
          </div>
        </motion.div>

        {/* status strip and terminal launcher, in the hero flow */}
        <SystemHud />

        {/* bottom rail */}
        <div className="mt-8 flex items-end justify-between border-t border-ink/10 pt-5">
          <div className="grid grid-cols-2 gap-x-8 gap-y-3 font-mono text-[9px] uppercase tracking-[0.18em] sm:grid-cols-4 sm:gap-x-10">
            <div>
              <div className="text-ink">Nabeel Ahmad</div>
              <div className="mt-1 text-muted">Name</div>
            </div>
            <div>
              <div className="text-ink">Senior Software Engineer</div>
              <div className="mt-1 text-muted">Role</div>
            </div>
            <div>
              <div className="text-ink">Lahore, Pakistan</div>
              <div className="mt-1 text-muted">Based in</div>
            </div>
            <div>
              <div className="text-ink">4+ Years</div>
              <div className="mt-1 text-muted">Experience</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-[9px] uppercase tracking-[0.18em] text-muted sm:block">
              Scroll
            </span>
            <motion.span
              animate={reduce ? {} : { y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
              className="grid h-8 w-8 place-items-center border border-ink/15 text-muted"
            >
              <ArrowDown className="h-3.5 w-3.5" aria-hidden />
            </motion.span>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Lightweight CSS stand-in when WebGL is skipped. */
function Fallback() {
  return (
    <div className="relative grid h-full w-full place-items-center" aria-hidden>
      <div className="spin-slow absolute h-[340px] w-[340px] rounded-full border border-lime/20 md:h-[420px] md:w-[420px]">
        <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-lime" />
      </div>
      <div className="spin-slower absolute h-[260px] w-[260px] rounded-full border border-cyan/20 md:h-[320px] md:w-[320px]" />
      <div className="h-40 w-40 rotate-45 border border-ink/20 bg-[linear-gradient(140deg,rgba(194,243,107,0.18),rgba(255,255,255,0.02))] md:h-52 md:w-52" />
    </div>
  );
}
