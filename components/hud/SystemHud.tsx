"use client";

import { useEffect, useState } from "react";
import { TerminalSquare } from "lucide-react";
import { profile } from "@/lib/data";

function useClock() {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Karachi",
      hour12: false,
    });
    const set = () => setTime(fmt.format(new Date()));
    set();
    const id = window.setInterval(set, 20_000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

/**
 * Status strip that sits inside the hero flow. It is not fixed, so it can
 * never cover page copy. The button opens the terminal.
 */
export default function SystemHud() {
  const [progress, setProgress] = useState(0);
  const time = useClock();

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const pct = Math.round(progress * 100);

  return (
    <div className="mt-8 flex flex-col gap-4 border-t border-ink/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
        <span className="flex items-center gap-2 text-ink/85">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-lime" />
          System: online
        </span>
        <span>
          LOC <span className="text-ink/70">{profile.location.toUpperCase()}</span>
        </span>
        <span>
          FOCUS <span className="text-ink/70">FULL STACK / AI</span>
        </span>
        <span>
          TIME <span className="text-ink/70">{time} PKT</span>
        </span>
        <span className="flex items-center gap-2">
          SCROLL <span className="text-lime">{String(pct).padStart(2, "0")}%</span>
          <span className="hidden h-[2px] w-20 bg-ink/10 sm:block" aria-hidden>
            <span className="block h-full bg-lime transition-[width] duration-150" style={{ width: `${pct}%` }} />
          </span>
        </span>
      </div>
      <button
        type="button"
        onClick={() => window.dispatchEvent(new Event("open-terminal"))}
        data-cursor="label"
        data-cursor-label="SHELL"
        className="flex w-fit items-center gap-2 border border-ink/12 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted transition-colors hover:border-lime/50 hover:text-lime"
      >
        <TerminalSquare className="h-3.5 w-3.5" aria-hidden />
        Open shell
      </button>
    </div>
  );
}
