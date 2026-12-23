"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowDownToLine, ArrowUpRight, Menu, X } from "lucide-react";
import Magnetic from "@/components/ui/Magnetic";
import { scrollToSection } from "@/lib/lenis";
import { profile } from "@/lib/data";
import { asset } from "@/lib/site";
import { cn } from "@/lib/utils";
import { EASE } from "@/lib/animations";

const LINKS = [
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Journey" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const sections = ["home", ...LINKS.map((l) => l.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.2, 0.6] }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Escape closes the menu and returns focus to the button that opened it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
      setOpen(false);
      if (!isHome) return; // let Next handle /#hash navigation
      e.preventDefault();
      scrollToSection(id);
      history.replaceState(null, "", `#${id}`);
    },
    [isHome]
  );

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-lime focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
      >
        Skip to content
      </a>

      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[55] h-[2px] origin-left bg-lime"
        aria-hidden
      />

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
          scrolled || open ? "bg-base/70 backdrop-blur-xl" : "bg-transparent"
        )}
      >
        <div className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between px-[var(--edge)]">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            data-cursor="label"
            data-cursor-label="HOME"
            className="group flex items-center gap-3"
            aria-label="Nabeel Ahmad — home"
          >
            <span className="relative grid h-8 w-8 place-items-center border border-ink/25">
              <span className="font-display text-[13px] font-semibold tracking-tight">NA</span>
              <span className="absolute -right-1 -top-1 h-1.5 w-1.5 bg-lime" />
            </span>
            <span className="hidden font-mono text-[10px] uppercase leading-[1.35] tracking-[0.18em] text-muted sm:block">
              Nabeel Ahmad
              <br />
              <span className="text-ink/70">Engineering Portfolio</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {LINKS.map((link) => {
              const isActive = isHome && active === link.id;
              return (
                <Magnetic key={link.id} strength={0.15}>
                  <a
                    href={asset(`/#${link.id}`)}
                    onClick={(e) => go(e, link.id)}
                    aria-current={isActive ? "location" : undefined}
                    data-cursor="label"
                    data-cursor-label="GO"
                    className={cn(
                      "group relative flex items-center gap-2 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors",
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    )}
                  >
                    <span
                      className={cn(
                        "h-1 w-1 rounded-full bg-lime transition-[transform,opacity] duration-300",
                        isActive ? "scale-100 opacity-100" : "scale-0 opacity-0"
                      )}
                    />
                    {link.label}
                  </a>
                </Magnetic>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={asset("/documents/nabeel-ahmad-cv.pdf")}
              download
              data-cursor="label"
              data-cursor-label="CV"
              className="hidden items-center gap-2 border border-ink/15 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:border-lime/60 hover:text-ink sm:flex"
            >
              <ArrowDownToLine className="h-3 w-3" aria-hidden />
              CV
            </a>
            <Magnetic strength={0.2}>
              <a
                href={`mailto:${profile.email}`}
                data-cursor="label"
                data-cursor-label="MAIL"
                className="group flex items-center gap-2 bg-lime px-4 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#07090d] transition-colors hover:bg-ink"
              >
                Let&apos;s Connect
                <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </a>
            </Magnetic>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid h-10 w-10 place-items-center border border-ink/15 text-ink lg:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-base px-[var(--edge)] pb-10 pt-[92px] lg:hidden"
          >
            <div className="grid-lines absolute inset-0 -z-10 opacity-40" aria-hidden />
            <nav className="flex flex-col" aria-label="Mobile">
              {LINKS.map((link, i) => (
                <motion.a
                  key={link.id}
                  href={asset(`/#${link.id}`)}
                  onClick={(e) => go(e, link.id)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i + 0.08, duration: 0.5, ease: EASE }}
                  className="group flex items-baseline justify-between border-b border-ink/10 py-4"
                >
                  <span className="display text-[13vw] leading-none sm:text-6xl">{link.label}</span>
                  <span className="mono text-muted">0{i + 1}</span>
                </motion.a>
              ))}
            </nav>
            <div className="space-y-4">
              <a
                href={asset("/documents/nabeel-ahmad-cv.pdf")}
                download
                className="flex items-center justify-between border border-ink/15 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.16em]"
              >
                Download CV <ArrowDownToLine className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center justify-between bg-lime px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#07090d]"
              >
                {profile.email} <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
