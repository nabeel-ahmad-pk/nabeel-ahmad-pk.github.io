"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { X, CornerDownLeft } from "lucide-react";
import { domains, experience, profile } from "@/lib/data";
import { projects } from "@/lib/projects";
import { cn } from "@/lib/utils";
import { asset } from "@/lib/site";

type Line = { kind: "in" | "out" | "muted" | "accent" | "error"; text: string };

const BOOT: Line[] = [
  { kind: "muted", text: "portfolio.sh — interactive shell v1.0" },
  { kind: "muted", text: "Type `help` for commands. Type `sudo` at your own risk." },
];

const HELP: [string, string][] = [
  ["about", "who I am and what I build"],
  ["projects", "list case studies"],
  ["open <slug>", "open a project page"],
  ["skills", "expertise domains"],
  ["experience", "roles and timeline"],
  ["contact", "email and profiles"],
  ["cv", "download the CV"],
  ["clear", "clear this terminal"],
];

export default function Terminal() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<Line[]>(BOOT);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIndex, setHistIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "`" && !e.metaKey && !e.ctrlKey) {
        const el = e.target as HTMLElement;
        if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") return;
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "l") {
        e.preventDefault();
        document.documentElement.classList.toggle("blueprint");
        console.log("%cBLUEPRINT MODE ENGAGED", "color:#c2f36b;font-family:monospace");
      }
    };
    window.addEventListener("open-terminal", onOpen);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("open-terminal", onOpen);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (open) {
      if (!wasOpen.current) lastFocus.current = document.activeElement as HTMLElement | null;
      wasOpen.current = true;
      setTimeout(() => inputRef.current?.focus(), 120);
      return;
    }
    // Return focus to whatever opened the dialog.
    if (wasOpen.current) {
      wasOpen.current = false;
      lastFocus.current?.focus?.();
    }
  }, [open]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines, open]);

  const push = useCallback((next: Line[]) => setLines((prev) => [...prev, ...next]), []);

  const run = useCallback(
    (raw: string) => {
      const cmd = raw.trim();
      if (!cmd) return;
      push([{ kind: "in", text: cmd }]);
      setHistory((h) => [cmd, ...h].slice(0, 30));
      setHistIndex(-1);

      const [head, ...rest] = cmd.toLowerCase().split(/\s+/);
      const arg = rest.join(" ");

      switch (head) {
        case "help":
          push(HELP.map(([c, d]) => ({ kind: "out" as const, text: `${c.padEnd(16)} ${d}` })));
          break;
        case "about":
          push([
            { kind: "accent", text: `${profile.name} — ${profile.role}` },
            { kind: "out", text: profile.intro },
            { kind: "muted", text: profile.introBody[0] },
          ]);
          break;
        case "projects":
          push([
            { kind: "muted", text: "Selected work — `open <slug>` to read the case study." },
            ...projects.map((p) => ({
              kind: "out" as const,
              text: `${p.index}  ${p.name.padEnd(18)} ${p.category}${p.placeholder ? "  [PLACEHOLDER]" : ""}`,
            })),
          ]);
          break;
        case "open": {
          const match =
            projects.find((p) => p.slug === arg) ??
            projects.find((p) => p.name.toLowerCase().includes(arg) && arg.length > 1);
          if (match) {
            push([{ kind: "accent", text: `opening /projects/${match.slug}` }]);
            setOpen(false);
            router.push(`/projects/${match.slug}`);
          } else {
            push([{ kind: "error", text: `unknown project: ${arg || "(none)"}. Try \`projects\`.` }]);
          }
          break;
        }
        case "skills":
          push(
            domains.flatMap((d) => [
              { kind: "accent" as const, text: d.title },
              { kind: "out" as const, text: d.items.map((i) => i.name).join(" · ") },
            ])
          );
          break;
        case "experience":
          push(
            experience.flatMap((e) => [
              { kind: "accent" as const, text: `${e.company} — ${e.role}` },
              { kind: "muted" as const, text: e.period },
              ...e.points.slice(0, 3).map((p) => ({ kind: "out" as const, text: `· ${p}` })),
            ])
          );
          break;
        case "contact":
          push([
            { kind: "out", text: `email    ${profile.email}` },
            { kind: "out", text: `github   ${profile.github}` },
            { kind: "out", text: `location ${profile.location}` },
            { kind: "muted", text: "Run `mail` to open your mail client." },
          ]);
          break;
        case "mail":
          window.location.href = `mailto:${profile.email}`;
          push([{ kind: "accent", text: "opening mail client…" }]);
          break;
        case "cv":
          push([{ kind: "accent", text: "downloading nabeel-ahmad-cv.pdf…" }]);
          window.open(asset("/documents/nabeel-ahmad-cv.pdf"), "_blank");
          break;
        case "clear":
          setLines([]);
          return;
        case "sudo":
          document.documentElement.classList.toggle("blueprint");
          push([
            { kind: "error", text: "nabeel is not in the sudoers file. This incident has been logged." },
            { kind: "muted", text: "blueprint mode toggled. Nothing else happened." },
          ]);
          console.log(
            "%cI ENGINEER THE SYSTEMS BEHIND THE IDEAS.",
            "color:#c2f36b;font-size:16px;font-family:monospace;letter-spacing:4px"
          );
          break;
        case "whoami":
          push([{ kind: "out", text: "visitor. presumably someone who reads terminals." }]);
          break;
        default:
          push([{ kind: "error", text: `command not found: ${head}. Try \`help\`.` }]);
      }
    },
    [push, router]
  );

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.99 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Interactive terminal"
            className="fixed inset-x-3 bottom-3 z-[65] h-[min(70vh,520px)] overflow-hidden border border-ink/15 bg-[#05070a]/95 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[560px]"
          >
            <div className="flex items-center justify-between border-b border-ink/10 px-4 py-2.5">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                nabeel@portfolio — shell
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-muted transition-colors hover:text-ink"
                aria-label="Close terminal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div ref={scrollRef} className="h-[calc(100%-84px)] overflow-y-auto px-4 py-3 font-mono text-[12px] leading-relaxed">
              {lines.map((l, i) => (
                <div key={i} className="whitespace-pre-wrap break-words">
                  {l.kind === "in" ? (
                    <span>
                      <span className="text-lime">➜</span> <span className="text-ink/70">~</span>{" "}
                      <span className="text-ink">{l.text}</span>
                    </span>
                  ) : (
                    <span
                      className={cn(
                        l.kind === "muted" && "text-muted/70",
                        l.kind === "out" && "text-ink/80",
                        l.kind === "accent" && "text-lime",
                        l.kind === "error" && "text-danger"
                      )}
                    >
                      {l.text}
                    </span>
                  )}
                </div>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                run(value);
                setValue("");
              }}
              className="absolute inset-x-0 bottom-0 flex items-center gap-2 border-t border-ink/10 bg-base/90 px-4 py-2.5 font-mono text-[12px]"
            >
              <span className="text-lime">➜</span>
              <span className="text-ink/70">~</span>
              <input
                ref={inputRef}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowUp") {
                    e.preventDefault();
                    const next = Math.min(history.length - 1, histIndex + 1);
                    setHistIndex(next);
                    setValue(history[next] ?? "");
                  }
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    const next = Math.max(-1, histIndex - 1);
                    setHistIndex(next);
                    setValue(next === -1 ? "" : history[next] ?? "");
                  }
                }}
                spellCheck={false}
                autoComplete="off"
                aria-label="Terminal command"
                placeholder="type a command…"
                className="flex-1 bg-transparent text-ink placeholder:text-muted/40 focus:outline-none"
              />
              <button type="submit" aria-label="Run command" className="text-muted hover:text-lime">
                <CornerDownLeft className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
