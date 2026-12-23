"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const EASE = "cubic-bezier(0.16,1,0.3,1)";
const FALLBACK_MS = 2400;

/**
 * Deferred entrance reveal.
 *
 * Content is visible in the first render, so it never depends on JavaScript or a
 * running animation loop. Only content that is still below the fold when the client
 * mounts is hidden and then revealed on intersection. A timeout reveals it as well.
 */
function useDeferredReveal(immediately: boolean) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || immediately || reduce) return;
    if (typeof IntersectionObserver === "undefined") return;
    // Above the fold: keep it visible instead of flashing it out.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.94) return;

    setShown(false);
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "-10% 0px -8% 0px" }
    );
    io.observe(el);
    const id = window.setTimeout(() => setShown(true), FALLBACK_MS);
    return () => {
      io.disconnect();
      window.clearTimeout(id);
    };
  }, [immediately, reduce]);

  return { ref, shown: shown || immediately || reduce };
}

export function Reveal({
  children,
  delay = 0,
  y = 26,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section";
}) {
  const { ref, shown } = useDeferredReveal(false);
  const Comp = as;

  return (
    <Comp
      ref={ref as never}
      data-reveal=""
      className={cn("motion-reduce:transition-none", className)}
      style={{
        transform: shown ? "translateY(0)" : `translateY(${y}px)`,
        opacity: shown ? 1 : 0,
        transition: `transform 0.85s ${EASE} ${delay}s, opacity 0.85s ${EASE} ${delay}s`,
      }}
    >
      {children}
    </Comp>
  );
}

/**
 * Word-level mask reveal.
 *
 * Words are visible in the first render. Below-fold words are hidden only after the
 * client mounts, then revealed with a small stagger.
 */
export function SplitReveal({
  text,
  className,
  wordClassName,
  delay = 0,
  immediately = false,
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  immediately?: boolean;
}) {
  const { ref, shown } = useDeferredReveal(immediately);
  const words = text.split(" ");

  return (
    <span ref={ref as never} className={cn("inline", className)} aria-label={text}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="inline-block overflow-hidden align-bottom"
          style={{ paddingBottom: "0.06em", marginBottom: "-0.06em" }}
          aria-hidden
        >
          <span
            className={cn("inline-block will-change-transform", wordClassName)}
            style={{
              transform: shown ? "translateY(0)" : "translateY(115%)",
              opacity: shown ? 1 : 0.4,
              transition: `transform 1.05s ${EASE} ${delay + i * 0.055}s, opacity 1.05s ${EASE} ${
                delay + i * 0.055
              }s`,
            }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </span>
  );
}
