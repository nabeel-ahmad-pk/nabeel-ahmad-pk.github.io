"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CircleAlert, CircleCheck, Play, RotateCcw, X } from "lucide-react";
import { cn } from "@/lib/utils";

const STAGES = [
  { label: "Store the original ZIP", detail: "Archive accepted and stored" },
  { label: "Parse and persist MDS", detail: "Assessments normalized" },
  { label: "Calculate Daily Weight", detail: "Day-based ledger stored" },
  { label: "Whiteboards and finalization", detail: "Final result produced" },
];

type Run = "idle" | "running" | "completed" | "issues" | "cancelled" | "error";
type Outcome = "completed" | "issues" | "error";

const STATE_STYLE: Record<Run, { label: string; className: string }> = {
  idle: { label: "Ready", className: "text-muted" },
  running: { label: "In progress", className: "text-lime" },
  completed: { label: "Completed", className: "text-lime" },
  issues: { label: "Completed with issues", className: "text-cyan" },
  cancelled: { label: "Cancelled", className: "text-muted" },
  error: { label: "Error", className: "text-danger" },
};

/**
 * Simulated four-stage MDS job tracker.
 * Shows the states the product exposes. It never calls a real backend.
 */
export default function UploadDemo() {
  const [step, setStep] = useState(0);
  const [run, setRun] = useState<Run>("idle");
  const timers = useRef<number[]>([]);
  const reduce = useReducedMotion();

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const start = (outcome: Outcome) => {
    clearTimers();
    setRun("running");
    setStep(0);
    const delay = reduce ? 120 : 900;
    STAGES.forEach((_, i) => {
      timers.current.push(
        window.setTimeout(() => {
          if (outcome === "error" && i === 1) {
            setRun("error");
            setStep(1);
            return;
          }
          setStep(i + 1);
          if (i === STAGES.length - 1) {
            setRun(outcome === "issues" ? "issues" : "completed");
          }
        }, delay * (i + 1))
      );
    });
  };

  const cancel = () => {
    clearTimers();
    setRun("cancelled");
  };

  const reset = () => {
    clearTimers();
    setRun("idle");
    setStep(0);
  };

  const terminal = run === "completed" || run === "issues";
  const pct = terminal ? 100 : Math.round((step / STAGES.length) * 100);
  const serverOwnsJob = run === "running" && step > 0;

  return (
    <div className="border border-ink/10 bg-base-2/40">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/85">
            MDS job tracker — simulated
          </span>
        </div>
        <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
          Fictional job / no production access
        </span>
      </div>

      <div className="p-4 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted">Job</div>
            <div className="mt-1 font-mono text-[12px] text-ink/80">MDS-2026-0142.zip · 2.4 MB</div>
          </div>
          <div className="text-right">
            <div className="font-display text-3xl leading-none tracking-tight">{pct}%</div>
            <div
              aria-live="polite"
              className={cn(
                "mt-1 font-mono text-[8px] uppercase tracking-[0.16em]",
                STATE_STYLE[run].className
              )}
            >
              {STATE_STYLE[run].label}
            </div>
          </div>
        </div>

        <div className="mt-4 h-1 w-full bg-ink/10" aria-hidden>
          <motion.div
            className={cn(
              "h-full",
              run === "issues"
                ? "bg-cyan"
                : run === "error"
                  ? "bg-danger"
                  : run === "cancelled"
                    ? "bg-ink/40"
                    : "bg-lime"
            )}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          />
        </div>

        <ol className="mt-6 space-y-2">
          {STAGES.map((s, i) => {
            const complete = step > i;
            const current = run === "running" && step === i;
            const warn = run === "issues" && i === 3;
            const failed = run === "error" && i === 1;
            const stopped = run === "cancelled" && i === step;
            return (
              <li
                key={s.label}
                className={cn(
                  "flex items-center gap-3 border px-3 py-2.5 transition-colors",
                  current
                    ? "border-lime/50 bg-lime/[0.06]"
                    : failed
                      ? "border-danger/40 bg-danger/[0.05]"
                      : "border-ink/10 bg-base/40"
                )}
              >
                <span
                  className={cn(
                    "grid h-4 w-4 shrink-0 place-items-center rounded-full border font-mono text-[8px]",
                    complete && warn
                      ? "border-cyan bg-cyan text-black"
                      : complete
                        ? "border-lime bg-lime text-black"
                        : failed
                          ? "border-danger text-danger"
                          : stopped
                            ? "border-ink/40 text-muted"
                            : "border-ink/25 text-muted"
                  )}
                >
                  {complete && warn ? "!" : complete ? "✓" : failed ? "×" : stopped ? "–" : i + 1}
                </span>
                <span className={cn("flex-1 text-[12.5px]", complete || failed ? "text-ink/85" : "text-ink/70")}>
                  {s.label}
                </span>
                <span
                  className={cn(
                    "hidden font-mono text-[8px] uppercase tracking-[0.12em] sm:block",
                    warn ? "text-cyan" : failed ? "text-danger" : "text-muted"
                  )}
                >
                  {warn ? "Completed with issues" : failed ? "Stage failed" : complete ? "Complete" : s.detail}
                </span>
              </li>
            );
          })}
        </ol>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => start("completed")}
            disabled={run === "running"}
            className="btn btn-solid !px-3 !py-2 !text-[9px] disabled:opacity-60"
          >
            <Play className="h-3 w-3" aria-hidden /> Run clean job
          </button>
          <button
            type="button"
            onClick={() => start("issues")}
            disabled={run === "running"}
            className="btn !px-3 !py-2 !text-[9px] disabled:opacity-60"
          >
            <CircleAlert className="h-3 w-3" aria-hidden /> Run with issues
          </button>
          <button
            type="button"
            onClick={() => start("error")}
            disabled={run === "running"}
            className="btn !px-3 !py-2 !text-[9px] disabled:opacity-60"
          >
            <CircleAlert className="h-3 w-3" aria-hidden /> Simulate error
          </button>
          <button
            type="button"
            onClick={cancel}
            disabled={!serverOwnsJobAllowed(run, step)}
            title={serverOwnsJob ? "The server owns the job once the ZIP is accepted." : undefined}
            className="flex items-center gap-1.5 border border-ink/15 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.12em] text-muted transition-colors hover:border-danger/50 hover:text-danger disabled:opacity-40"
          >
            <X className="h-3 w-3" aria-hidden /> Cancel upload
          </button>
          <button
            type="button"
            onClick={reset}
            className="ml-auto flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted hover:text-ink"
          >
            <RotateCcw className="h-3 w-3" aria-hidden /> Reset
          </button>
        </div>

        <div className="mt-4 space-y-2 border-t border-ink/10 pt-3">
          <p aria-live="polite" className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em]">
            {run === "completed" && (
              <span className="text-lime">Job complete. All four stages stored without warnings.</span>
            )}
            {run === "issues" && (
              <span className="text-cyan">
                Job complete with issues. Results are stored and usable; the final stage reports warnings.
              </span>
            )}
            {run === "error" && (
              <span className="text-danger">
                Stage 2 failed. The job stopped there and later stages were not run.
              </span>
            )}
            {run === "cancelled" && (
              <span className="text-muted">
                Upload aborted in the browser. Nothing reached the server, so no server job was created.
              </span>
            )}
            {(run === "idle" || run === "running") && (
              <span className="text-muted">Simulation only. Timing and file names are illustrative.</span>
            )}
          </p>
          <p className="flex items-start gap-2 font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-muted">
            <CircleCheck className="mt-px h-3 w-3 shrink-0 text-lime/70" aria-hidden />
            Successful storage is a milestone, not proof that the whole job completed. 100% appears only after a
            confirmed completed state. Cancellation after server acceptance is not a browser action.
          </p>
        </div>
      </div>
    </div>
  );
}

/** Cancel is only possible before the server accepts the ZIP. */
function serverOwnsJobAllowed(run: Run, step: number) {
  return run === "running" && step === 0;
}
