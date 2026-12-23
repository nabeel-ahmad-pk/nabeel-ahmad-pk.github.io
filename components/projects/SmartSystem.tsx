"use client";

import { useMemo, useState } from "react";
import {
  ArrowDown,
  Check,
  Cloud,
  CloudOff,
  MapPin,
  RefreshCw,
  Smartphone,
  Wifi,
  WifiOff,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { smartReportSeries, smartTasks, smartWorkHistory, smartZones } from "@/lib/product-mocks";

function Frame({
  title,
  meta,
  children,
}: {
  title: string;
  meta?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border border-ink/10 bg-base-2/40">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/10 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-lime" />
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/85">{title}</span>
        </div>
        {meta && <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted">{meta}</span>}
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}

/* ------------------------------ 1. City ops ------------------------------ */

export function CityOps() {
  const [selectedId, setSelectedId] = useState(smartZones[0].id);
  const zone = smartZones.find((z) => z.id === selectedId) ?? smartZones[0];

  return (
    <Frame title="The living city — zone explorer" meta="Fictional coordinates and values">
      <div className="grid gap-4 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <div className="relative overflow-hidden border border-ink/10 bg-[#0a0e13] p-3">
            <div className="grid-lines pointer-events-none absolute inset-0 opacity-30" aria-hidden />
            <div className="relative grid grid-cols-4 gap-2" role="group" aria-label="Operational zones">
              {smartZones.map((z, i) => {
                const active = z.id === selectedId;
                return (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => setSelectedId(z.id)}
                    aria-pressed={active}
                    className={cn(
                      "group relative aspect-[4/3] border p-2 text-left transition-[color,border-color,background-color] duration-300",
                      active
                        ? "border-lime/60 bg-lime/[0.09]"
                        : "border-ink/12 bg-ink/[0.02] hover:border-ink/30",
                      i === 0 && "col-span-2 row-span-2"
                    )}
                  >
                    <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ink/15 to-transparent" />
                    <span className="font-mono text-[7px] uppercase tracking-[0.12em] text-muted">{z.grid}</span>
                    <span className={cn("mt-1 block text-[10.5px] leading-tight", active ? "text-lime" : "text-ink/75")}>
                      {z.name}
                    </span>
                    <span className="mt-2 flex items-center gap-1 font-mono text-[7px] uppercase tracking-[0.08em] text-muted">
                      <span className={cn("h-1 w-1 rounded-full", active ? "bg-lime" : "bg-cyan/60")} />
                      {z.ambassadors} on shift
                    </span>
                    <span
                      className={cn(
                        "absolute bottom-2 right-2 h-1.5 w-1.5 rounded-full",
                        active ? "bg-lime pulse-dot" : "bg-cyan/50"
                      )}
                    />
                  </button>
                );
              })}
              <div className="col-span-2 flex flex-col justify-between border border-dashed border-ink/10 p-2">
                <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-muted">Roads / transit</span>
                <span className="font-mono text-[7px] text-muted/70">abstract grid — not a real place</span>
              </div>
            </div>
          </div>
          <p className="mt-2 flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-muted">
            <MapPin className="h-3 w-3" aria-hidden /> Select a zone to inspect its activity.
          </p>
        </div>

        <div className="border border-ink/10 p-3.5" aria-live="polite">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted">Zone / {zone.grid}</div>
              <div className="mt-1 text-[13px] text-ink/90">{zone.name}</div>
            </div>
            <span className="border border-lime/30 px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-[0.08em] text-lime/80">
              active
            </span>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="border border-ink/10 p-2">
              <div className="font-mono text-[7px] uppercase tracking-[0.08em] text-muted">Ambassadors</div>
              <div className="mt-1 font-display text-lg leading-none">{zone.ambassadors}</div>
            </div>
            <div className="border border-ink/10 p-2">
              <div className="font-mono text-[7px] uppercase tracking-[0.08em] text-muted">Work records</div>
              <div className="mt-1 font-display text-lg leading-none">{zone.records}</div>
            </div>
          </div>

          <div className="mt-3">
            <div className="font-mono text-[7px] uppercase tracking-[0.1em] text-muted">Task activity</div>
            <ul className="mt-1.5 space-y-1.5">
              {zone.tasks.map((t) => (
                <li key={t.name} className="flex items-center gap-2">
                  <span className="w-[78px] shrink-0 text-[10px] text-ink/70">{t.name}</span>
                  <span className="h-1.5 flex-1 bg-ink/10">
                    <span
                      className="block h-full bg-gradient-to-r from-lime/50 to-lime"
                      style={{ width: `${Math.min(100, (t.count / 60) * 100)}%` }}
                    />
                  </span>
                  <span className="w-7 text-right font-mono text-[8px] text-muted">{t.count}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-3 border-t border-ink/10 pt-2.5">
            <div className="font-mono text-[7px] uppercase tracking-[0.1em] text-muted">Latest report</div>
            <p className="mt-1 text-[11px] leading-relaxed text-ink/70">{zone.report}</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ----------------------------- 2. Data journey ---------------------------- */

export function DataJourney() {
  const layers = ["Program", "Zones", "Shifts & ambassadors", "Tasks & subtasks", "Work records", "Statistics", "Customer reports"];
  return (
    <Frame title="Data journey" meta="One direction, seven layers">
      <ol className="flex flex-col gap-1.5">
        {layers.map((l, i) => (
          <li key={l} className="flex items-center gap-3">
            <span className="w-5 shrink-0 font-mono text-[8px] text-lime/60">{String(i + 1).padStart(2, "0")}</span>
            <div
              className={cn(
                "flex flex-1 items-center justify-between border px-3 py-2",
                i === layers.length - 1 ? "border-lime/40 bg-lime/[0.06]" : "border-ink/10 bg-base/40"
              )}
            >
              <span className="text-[12px] text-ink/80">{l}</span>
              <span className="font-mono text-[8px] uppercase tracking-[0.08em] text-muted">
                {["tenant boundary", "operational area", "who works", "what is counted", "proof of work", "measurable output", "customer view"][i]}
              </span>
            </div>
          </li>
        ))}
      </ol>
    </Frame>
  );
}

/* ------------------------------ 3. Field app ----------------------------- */

type HistoryItem = { id: string; task: string; subtask: string; qty: number; status: string };

export function FieldApp() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [program, setProgram] = useState<string | null>(null);
  const [shift, setShift] = useState(false);
  const [task, setTask] = useState<string | null>(null);
  const [subtask, setSubtask] = useState<string | null>(null);
  const [qty, setQty] = useState("1");
  const [offline, setOffline] = useState(false);
  const [queue, setQueue] = useState<HistoryItem[]>([]);
  const [history, setHistory] = useState<HistoryItem[]>(smartWorkHistory);
  const [notice, setNotice] = useState("");
  const [syncing, setSyncing] = useState(false);

  const currentTask = smartTasks.find((t) => t.name === task);

  const resetFlow = () => {
    setTask(null);
    setSubtask(null);
    setQty("1");
  };

  const submit = () => {
    if (!task || !subtask) return;
    const num = Number(qty);
    if (!Number.isFinite(num) || num <= 0) {
      setNotice("Enter a quantity greater than zero.");
      return;
    }
    const item: HistoryItem = {
      id: `W-${2110 + history.length + queue.length}`,
      task,
      subtask,
      qty: num,
      status: offline ? "Queued locally" : "Submitted",
    };
    if (offline) {
      setQueue((q) => [...q, item]);
      setNotice("Saved on the device. It leaves only when you tap Sync now.");
    } else {
      setHistory((h) => [item, ...h]);
      setNotice("Work entry submitted to the mock history.");
    }
    resetFlow();
  };

  const sync = () => {
    if (queue.length === 0) return;
    setSyncing(true);
    setNotice("Submitting queued entries…");
    window.setTimeout(() => {
      setHistory((h) => [...queue.map((q) => ({ ...q, status: "Synced" })), ...h]);
      setQueue([]);
      setSyncing(false);
      setNotice("Queued work submitted. Connection required — this is a demo.");
    }, 700);
  };

  return (
    <Frame title="Mobile field application — interactive" meta="Fictional program and worker">
      <div className="grid gap-4 lg:grid-cols-[300px_1fr]">
        {/* device */}
        <div className="mx-auto w-full max-w-[320px] border border-ink/20 bg-[#05080b] p-2.5">
          <div className="mx-auto mb-2 h-1 w-12 rounded-full bg-ink/20" aria-hidden />
          <div className="min-h-[420px] border border-ink/10 bg-base p-3">
            <div className="flex items-center justify-between border-b border-ink/10 pb-2">
              <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted">SMART · field</span>
              <span
                className={cn(
                  "flex items-center gap-1 font-mono text-[8px] uppercase tracking-[0.08em]",
                  offline ? "text-danger" : "text-lime"
                )}
              >
                {offline ? <WifiOff className="h-2.5 w-2.5" aria-hidden /> : <Wifi className="h-2.5 w-2.5" aria-hidden />}
                {offline ? "no signal" : "online"}
              </span>
            </div>

            <div className="mt-3 space-y-2.5">
              {!loggedIn && (
                <>
                  <p className="text-[11px] leading-relaxed text-muted">
                    Sign in to start a shift. The demo keeps all state in this page.
                  </p>
                  <button
                    type="button"
                    onClick={() => setLoggedIn(true)}
                    className="w-full bg-lime px-3 py-2 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-[#07090d]"
                  >
                    Sign in
                  </button>
                </>
              )}

              {loggedIn && !program && (
                <>
                  <div className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted">Select program</div>
                  {["Riverside District", "Transit Plaza", "Campus Green"].map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setProgram(p)}
                      className="w-full border border-ink/15 px-2.5 py-2 text-left text-[11px] text-ink/80 hover:border-lime/50"
                    >
                      {p}
                    </button>
                  ))}
                </>
              )}

              {program && !shift && (
                <>
                  <div className="border border-ink/10 p-2.5">
                    <div className="font-mono text-[7px] uppercase tracking-[0.08em] text-muted">Program</div>
                    <div className="mt-1 text-[11px] text-ink/85">{program}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShift(true)}
                    className="w-full bg-lime px-3 py-2 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-[#07090d]"
                  >
                    Start shift
                  </button>
                </>
              )}

              {program && shift && !task && (
                <>
                  <div className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted">Select task</div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {smartTasks.map((t) => (
                      <button
                        key={t.name}
                        type="button"
                        onClick={() => setTask(t.name)}
                        className="border border-ink/15 px-2 py-2 text-[11px] text-ink/80 hover:border-lime/50 hover:text-lime"
                      >
                        {t.name}
                      </button>
                    ))}
                  </div>
                </>
              )}

              {task && !subtask && currentTask && (
                <>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted">Subtask</span>
                    <button type="button" onClick={() => setTask(null)} className="font-mono text-[8px] text-muted hover:text-ink">
                      back
                    </button>
                  </div>
                  {currentTask.subtasks.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSubtask(s)}
                      className="w-full border border-ink/15 px-2.5 py-2 text-left text-[11px] text-ink/80 hover:border-cyan/50"
                    >
                      {s}
                    </button>
                  ))}
                </>
              )}

              {task && subtask && (
                <>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-cyan">{subtask}</span>
                    <button type="button" onClick={resetFlow} className="font-mono text-[8px] text-muted hover:text-ink">
                      change
                    </button>
                  </div>
                  <label className="block">
                    <span className="font-mono text-[8px] uppercase tracking-[0.08em] text-muted">Quantity</span>
                    <input
                      type="number"
                      min={1}
                      value={qty}
                      onChange={(e) => setQty(e.target.value)}
                      className="mt-1 w-full border border-ink/15 bg-base-2 px-2 py-1.5 font-mono text-[11px] text-ink focus:border-lime focus:outline-none"
                    />
                  </label>
                  <div className="border border-dashed border-ink/15 p-2 font-mono text-[8px] uppercase leading-relaxed tracking-[0.08em] text-muted">
                    <span className="flex items-center gap-1.5 text-ink/70">
                      <MapPin className="h-2.5 w-2.5" aria-hidden /> Location attached
                    </span>
                    Photo and notes are optional in this demo.
                  </div>
                  <button
                    type="button"
                    onClick={submit}
                    className="w-full bg-lime px-3 py-2 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-[#07090d]"
                  >
                    Submit work
                  </button>
                </>
              )}

              {queue.length > 0 && (
                <div className="border border-cyan/30 bg-cyan/[0.05] p-2">
                  <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.08em] text-cyan">
                    <span>{queue.length} queued locally</span>
                    <button
                      type="button"
                      onClick={sync}
                      disabled={syncing || offline}
                      className="underline disabled:opacity-50"
                    >
                      {syncing ? "Syncing…" : "Sync now"}
                    </button>
                  </div>
                  <p className="mt-1 font-mono text-[7.5px] uppercase leading-relaxed tracking-[0.06em] text-muted">
                    Turn the signal back on, then tap Sync now.
                  </p>
                </div>
              )}
            </div>

            <div className="mt-3 border-t border-ink/10 pt-2">
              <div className="font-mono text-[7px] uppercase tracking-[0.1em] text-muted">Work history</div>
              <ul className="mt-1.5 space-y-1">
                {history.slice(0, 3).map((h) => (
                  <li key={h.id} className="flex items-center justify-between gap-2 border-b border-ink/[0.06] pb-1">
                    <span className="min-w-0">
                      <span className="block truncate text-[9.5px] text-ink/75">{h.subtask}</span>
                      <span className="font-mono text-[7px] uppercase tracking-[0.06em] text-muted">
                        {h.qty} · {h.status}
                      </span>
                    </span>
                    {h.status === "Synced" && <Check className="h-3 w-3 shrink-0 text-lime" aria-hidden />}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* controls + explanation */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setOffline((v) => !v)}
              aria-pressed={offline}
              className={cn(
                "flex items-center gap-2 border px-3 py-2 font-mono text-[9px] uppercase tracking-[0.1em] transition-colors",
                offline ? "border-danger/50 text-danger" : "border-lime/40 text-lime"
              )}
            >
              {offline ? <CloudOff className="h-3 w-3" aria-hidden /> : <Cloud className="h-3 w-3" aria-hidden />}
              {offline ? "No signal" : "Signal available"}
            </button>
            <button
              type="button"
              onClick={() => {
                setLoggedIn(false);
                setProgram(null);
                setShift(false);
                setQueue([]);
                resetFlow();
                setNotice("");
                setHistory(smartWorkHistory);
              }}
              className="flex items-center gap-1.5 border border-ink/15 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.1em] text-muted hover:text-ink"
            >
              <RefreshCw className="h-3 w-3" aria-hidden /> Reset demo
            </button>
          </div>

          <div aria-live="polite" className="min-h-[20px] font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-muted">
            {notice || "Choose a flow: online, then offline to see local storage and manual sync."}
          </div>

          <div className="border border-ink/10 p-3">
            <div className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.1em] text-muted">
              <Smartphone className="h-3 w-3" aria-hidden /> Offline-first sequence
            </div>
            <ol className="mt-2 space-y-1">
              {[
                "Network unavailable",
                "Work entry created",
                "Entry stored locally",
                "Connection restored",
                "User taps Sync now",
                "Queued work submitted",
              ].map((s, i) => (
                <li key={s} className="flex items-center gap-2 text-[11px] text-ink/70">
                  <span className="font-mono text-[8px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                  {s}
                  {i < 5 && <ArrowDown className="ml-auto h-2.5 w-2.5 text-muted" aria-hidden />}
                </li>
              ))}
            </ol>
            <p className="mt-2 border-t border-ink/10 pt-2 text-[10.5px] leading-relaxed text-muted">
              Synchronization is user-initiated here because the documented workflow requires a sync action. The
              demo does not simulate automatic upload.
            </p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* --------------------------- 4. Operations dashboard -------------------------- */

export function OpsDashboard() {
  return (
    <Frame title="Operations dashboard — illustrative" meta="All values fictional">
      <div className="grid gap-2 sm:grid-cols-4">
        {[
          ["Active ambassadors", "18"],
          ["Work records today", "412"],
          ["Unassigned tasks", "7"],
          ["Open maintenance", "12"],
        ].map(([k, v]) => (
          <div key={k} className="border border-ink/10 bg-ink/[0.02] p-3">
            <div className="font-mono text-[8px] uppercase tracking-[0.08em] text-muted">{k}</div>
            <div className="mt-1.5 font-display text-xl leading-none text-ink/90">{v}</div>
          </div>
        ))}
      </div>

      <div className="mt-2 grid gap-2 sm:grid-cols-[1.4fr_1fr]">
        <div className="border border-ink/10 p-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted">Daily statistics / this week</span>
            <span className="font-mono text-[8px] text-lime">+8%</span>
          </div>
          <div className="mt-3 flex h-[96px] items-end gap-1.5" aria-hidden>
            {[38, 52, 46, 64, 58, 71, 49].map((v, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1">
                <div className={cn("w-full", i === 5 ? "bg-lime" : "bg-ink/20")} style={{ height: `${v}%` }} />
                <span className="font-mono text-[7px] text-muted">{["M", "T", "W", "T", "F", "S", "S"][i]}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="border border-ink/10 p-3">
          <div className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted">Recent incidents</div>
          <ul className="mt-2 space-y-1.5">
            {[
              ["09:14", "Blocked walkway cleared", "Riverside"],
              ["11:02", "Visitor assistance", "Transit"],
              ["13:40", "Graffiti removal", "Harbor"],
            ].map(([time, text, zone]) => (
              <li key={time} className="flex items-start gap-2 border-b border-ink/[0.06] pb-1.5 last:border-b-0">
                <span className="font-mono text-[8px] text-muted">{time}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[10.5px] text-ink/75">{text}</span>
                  <span className="font-mono text-[7px] uppercase tracking-[0.06em] text-muted">{zone}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-2 grid gap-2 sm:grid-cols-3">
        {[
          ["Supervisor observations", "6 open"],
          ["Equipment activity", "4 units"],
          ["Walk paths logged", "23 today"],
        ].map(([k, v]) => (
          <div key={k} className="flex items-center justify-between border border-ink/10 px-3 py-2">
            <span className="text-[10.5px] text-muted">{k}</span>
            <span className="font-mono text-[9px] text-ink/80">{v}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

/* ---------------------------- 5. Report builder --------------------------- */

export function ReportBuilder() {
  const [chart, setChart] = useState<"bar" | "line" | "pie">("bar");
  const [sections, setSections] = useState<string[]>(["summary", "zones", "activity", "appendix"]);
  const [range, setRange] = useState("This month");

  const series = chart === "line" ? smartReportSeries.line : smartReportSeries.bar;
  const max = Math.max(...series.map((s) => s.value));
  const total = useMemo(() => smartZones.reduce((a, z) => a + z.records, 0), []);

  const toggle = (id: string) =>
    setSections((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]));

  return (
    <Frame title="Report builder — interactive" meta="Exports would be PDF or CSV">
      <div className="grid gap-3 lg:grid-cols-[0.9fr_1.4fr]">
        <div className="space-y-2">
          <div>
            <div className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted">Chart</div>
            <div className="mt-1 flex gap-1" role="group" aria-label="Chart type">
              {(["bar", "line", "pie"] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setChart(c)}
                  aria-pressed={chart === c}
                  className={cn(
                    "border px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.1em]",
                    chart === c ? "border-lime/50 bg-lime/[0.08] text-lime" : "border-ink/12 text-muted"
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted">Date range</div>
            <div className="mt-1 flex gap-1">
              {["This week", "This month"].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRange(r)}
                  aria-pressed={range === r}
                  className={cn(
                    "border px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.1em]",
                    range === r ? "border-cyan/50 bg-cyan/[0.08] text-cyan" : "border-ink/12 text-muted"
                  )}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted">Sections</div>
            <div className="mt-1 space-y-1">
              {[
                ["summary", "Executive summary"],
                ["zones", "Zone breakdown"],
                ["activity", "Activity charts"],
                ["appendix", "Appendix and notes"],
              ].map(([id, label]) => (
                <label
                  key={id}
                  className="flex items-center gap-2 border border-ink/10 px-2 py-1.5 text-[10.5px] text-ink/70"
                >
                  <input
                    type="checkbox"
                    checked={sections.includes(id)}
                    onChange={() => toggle(id)}
                    className="h-3 w-3 accent-lime"
                  />
                  {label}
                </label>
              ))}
            </div>
          </div>

          <div className="border border-ink/10 p-2.5">
            <div className="font-mono text-[8px] uppercase tracking-[0.08em] text-muted">Preview sections</div>
            <div className="mt-1 font-mono text-[9px] text-ink/75">
              {sections.length === 0 ? "No sections selected" : sections.join(" · ")}
            </div>
            <div className="mt-1.5 font-mono text-[8px] uppercase tracking-[0.06em] text-muted">
              {total} work records · {range.toLowerCase()}
            </div>
          </div>
        </div>

        <div className="border border-ink/10 bg-base p-3">
          <div className="flex items-center justify-between border-b border-ink/10 pb-2">
            <div>
              <div className="font-display text-[13px] leading-none text-ink/90">Customer operations report</div>
              <div className="mt-1 font-mono text-[7px] uppercase tracking-[0.1em] text-muted">
                Demo District · {range}
              </div>
            </div>
            <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-cyan">{chart} chart</span>
          </div>

          {chart === "pie" ? (
            <div className="mt-4 flex items-center gap-4">
              <div
                className="h-24 w-24 shrink-0 rounded-full"
                style={{
                  background:
                    "conic-gradient(#c2f36b 0 38%, #78ddf0 38% 66%, #a69bfc 66% 84%, rgba(255,255,255,0.18) 84% 100%)",
                }}
                aria-hidden
              />
              <ul className="space-y-1">
                {smartZones.map((z, i) => (
                  <li key={z.id} className="flex items-center gap-2 text-[10px] text-ink/70">
                    <span
                      className="h-1.5 w-1.5"
                      style={{ background: ["#c2f36b", "#78ddf0", "#a69bfc", "rgba(255,255,255,0.4)"][i] }}
                    />
                    {z.name}
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="mt-4">
              <svg viewBox="0 0 320 130" className="h-[130px] w-full" role="img" aria-label="Activity chart">
                <line x1="0" y1="120" x2="320" y2="120" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                {chart === "bar"
                  ? series.map((d, i) => {
                      const w = 320 / series.length;
                      const h = (d.value / max) * 100;
                      return (
                        <g key={d.label}>
                          <rect
                            x={i * w + w * 0.22}
                            y={120 - h}
                            width={w * 0.56}
                            height={h}
                            fill={i === series.length - 2 ? "#c2f36b" : "rgba(120,221,240,0.35)"}
                          />
                          <text x={i * w + w / 2} y={130} textAnchor="middle" fontSize="7" fill="rgba(245,247,250,0.45)" fontFamily="monospace">
                            {d.label}
                          </text>
                        </g>
                      );
                    })
                  : (() => {
                      const points = series
                        .map((d, i) => `${(i / (series.length - 1)) * 300 + 10},${120 - (d.value / max) * 100}`)
                        .join(" ");
                      return (
                        <>
                          <polyline points={points} fill="none" stroke="#78ddf0" strokeWidth="1.5" />
                          {series.map((d, i) => (
                            <circle
                              key={d.label}
                              cx={(i / (series.length - 1)) * 300 + 10}
                              cy={120 - (d.value / max) * 100}
                              r="2"
                              fill="#c2f36b"
                            />
                          ))}
                        </>
                      );
                    })()}
              </svg>
              <div className="mt-1 flex justify-between font-mono text-[7px] uppercase tracking-[0.08em] text-muted">
                <span>Work records</span>
                <span>{range}</span>
              </div>
            </div>
          )}

          <p className="mt-3 border-t border-ink/10 pt-2 text-[10px] leading-relaxed text-muted">
            Sections and fields compose over stored statistics. The final document keeps the same selection in PDF
            and CSV output.
          </p>
        </div>
      </div>
    </Frame>
  );
}

/* ----------------------------- 6. Architecture ---------------------------- */

export function SmartArchitecture() {
  return (
    <Frame title="Platform architecture — conceptual" meta="No internal endpoints shown">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <div className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted">Web path</div>
          <div className="mt-2 space-y-1.5">
            {["Web portal (React + Redux)", "Web management API", "MySQL · Redis · background workers", "Storage / reports / notifications / integrations"].map(
              (s, i) => (
                <div key={s}>
                  <div
                    className={cn(
                      "border px-2.5 py-2 text-[11px]",
                      i === 1 ? "border-lime/40 bg-lime/[0.05] text-ink/85" : "border-ink/10 text-ink/70"
                    )}
                  >
                    {s}
                  </div>
                  {i < 3 && <ArrowDown className="mx-auto my-1 h-2.5 w-2.5 text-muted" aria-hidden />}
                </div>
              )
            )}
          </div>
        </div>

        <div>
          <div className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted">Mobile path</div>
          <div className="mt-2 space-y-1.5">
            {["React Native field app", "App management API", "Operational data", "Separate geo-log database"].map((s, i) => (
              <div key={s}>
                <div
                  className={cn(
                    "border px-2.5 py-2 text-[11px]",
                    i === 1 ? "border-cyan/40 bg-cyan/[0.05] text-ink/85" : "border-ink/10 text-ink/70"
                  )}
                >
                  {s}
                </div>
                {i < 3 && <ArrowDown className="mx-auto my-1 h-2.5 w-2.5 text-muted" aria-hidden />}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-ink/10 pt-2.5 font-mono text-[8px] uppercase tracking-[0.08em] text-muted">
        <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-lime" /> web path</span>
        <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-cyan" /> mobile path</span>
        <span>Both paths reach the same operational data.</span>
      </div>
      <p className="mt-2 text-[10.5px] leading-relaxed text-muted">
        Background workers generate reports, process geo-logs and run scheduled operations. Labels are conceptual
        and avoid internal endpoints or secrets.
      </p>
    </Frame>
  );
}
