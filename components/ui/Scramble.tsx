"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>[]{}#*";

/** Short text scramble for technical labels. Falls back to static text for reduced motion. */
export default function Scramble({
  text,
  className,
  duration = 700,
  replayOnHover = false,
}: {
  text: string;
  className?: string;
  duration?: number;
  replayOnHover?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const reduce = useReducedMotion();
  const [out, setOut] = useState(text);
  const frame = useRef<number>(0);

  const run = () => {
    if (reduce) {
      setOut(text);
      return;
    }
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const solved = Math.floor(p * text.length);
      let next = "";
      for (let i = 0; i < text.length; i++) {
        if (i < solved || text[i] === " ") next += text[i];
        else next += CHARS[Math.floor(Math.random() * CHARS.length)];
      }
      setOut(next);
      if (p < 1) frame.current = requestAnimationFrame(tick);
      else setOut(text);
    };
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    if (inView) run();
    return () => cancelAnimationFrame(frame.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, text]);

  return (
    <span
      ref={ref}
      className={cn("inline-block whitespace-pre", className)}
      onMouseEnter={replayOnHover ? run : undefined}
    >
      {out}
    </span>
  );
}
