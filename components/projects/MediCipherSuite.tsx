"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronRight,
  CircleDollarSign,
  Download,
  FileSpreadsheet,
  FileText,
  Layers,
  ListChecks,
  Settings2,
  ShieldCheck,
  Table2,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  exportFields,
  medicipherInvoices,
  medicipherReportSeries,
  medicipherResidents,
  medicipherTeam,
  medicipherWeights,
} from "@/lib/product-mocks";

type TabId = "whiteboard" | "weight" | "reports" | "billing" | "team" | "exports";

const TABS: { id: TabId; label: string; icon: typeof Table2 }[] = [
  { id: "whiteboard", label: "Whiteboard", icon: Table2 },
  { id: "weight", label: "Daily Weight", icon: ListChecks },
  { id: "reports", label: "Admin reports", icon: Layers },
  { id: "billing", label: "Billing", icon: CircleDollarSign },
  { id: "team", label: "Team settings", icon: Users },
  { id: "exports", label: "Exports", icon: FileSpreadsheet },
];

export default function MediCipherSuite() {
  const [tab, setTab] = useState<TabId>("whiteboard");

  return (
    <div className="overflow-hidden border border-ink/10 bg-base-2/40">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/10 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/85">
            Operational surfaces — interactive demo
          </span>
        </div>
        <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
          Fictional residents and organisations
        </span>
      </div>

      <div
        role="tablist"
        aria-label="MediCipher product surfaces"
        className="flex gap-1 overflow-x-auto border-b border-ink/10 px-3 py-2"
      >
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={active}
              aria-controls={`panel-${t.id}`}
              onClick={() => setTab(t.id)}
              className={cn(
                "flex shrink-0 items-center gap-1.5 border px-2.5 py-2 font-mono text-[9px] uppercase tracking-[0.12em] transition-colors",
                active
                  ? "border-cyan/50 bg-cyan/[0.08] text-cyan"
                  : "border-transparent text-muted hover:border-ink/15 hover:text-ink"
              )}
            >
              <Icon className="h-3 w-3" aria-hidden />
              {t.label}
            </button>
          );
        })}
      </div>

      <div id={`panel-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`} className="p-4 sm:p-5">
        {tab === "whiteboard" && <Whiteboard />}
        {tab === "weight" && <DailyWeight />}
        {tab === "reports" && <AdminReports />}
        {tab === "billing" && <Billing />}
        {tab === "team" && <TeamSettings />}
        {tab === "exports" && <Exports />}
      </div>
    </div>
  );
}

function Whiteboard() {
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted">Facility / demo org</div>
          <div className="mt-1 text-[13px] text-ink/85">Current classifications</div>
        </div>
        <div className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
          <span className="border border-ink/12 px-2 py-1">MDS upload · 4 stages</span>
          <span className="border border-cyan/30 px-2 py-1 text-cyan">PDPM view</span>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto border border-ink/10">
        <table className="w-full min-w-[560px] border-collapse text-left">
          <caption className="sr-only">Illustrative current resident classifications.</caption>
          <thead>
            <tr className="border-b border-ink/10 bg-ink/[0.03] font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
              <th scope="col" className="px-3 py-2 font-normal">Resident</th>
              <th scope="col" className="px-3 py-2 font-normal">HIPPS</th>
              <th scope="col" className="px-3 py-2 font-normal">PT</th>
              <th scope="col" className="px-3 py-2 font-normal">OT</th>
              <th scope="col" className="px-3 py-2 font-normal">SLP</th>
              <th scope="col" className="px-3 py-2 font-normal">Nursing</th>
              <th scope="col" className="px-3 py-2 font-normal">NTA</th>
              <th scope="col" className="px-3 py-2 font-normal">CMI</th>
            </tr>
          </thead>
          <tbody>
            {medicipherResidents.map((r) => (
              <tr key={r.id} className="border-b border-ink/[0.06] text-[12px] last:border-b-0">
                <td className="px-3 py-2.5">
                  <div className="text-ink/85">{r.initials}</div>
                  <div className="mt-0.5 font-mono text-[8px] text-muted">
                    Room {r.room} · {r.status}
                  </div>
                </td>
                <td className="px-3 py-2.5 font-mono text-[10px] text-cyan">{r.hipps}</td>
                {r.components.map((c) => (
                  <td key={c.key} className="px-3 py-2.5 font-mono text-[10px] text-ink/70">
                    {c.value}
                  </td>
                ))}
                <td className="px-3 py-2.5 font-mono text-[10px] text-ink/85">{r.cmi}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-3 flex items-start gap-2 font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-muted">
        <ShieldCheck className="mt-px h-3 w-3 shrink-0 text-cyan/70" aria-hidden />
        Component letters are illustrative PDPM groupings, not published CMS scores. The platform presents the
        facility&apos;s own assessment data.
      </p>
    </div>
  );
}

function DailyWeight() {
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted">Ledger / 02 Mar 2026</div>
          <div className="mt-1 text-[13px] text-ink/85">Daily Weight</div>
        </div>
        <div className="border border-ink/12 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
          Day-based, not a running total
        </div>
      </div>

      <div className="mt-4 overflow-x-auto border border-ink/10">
        <table className="w-full min-w-[520px] border-collapse text-left">
          <caption className="sr-only">Illustrative daily weight ledger.</caption>
          <thead>
            <tr className="border-b border-ink/10 bg-ink/[0.03] font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
              <th scope="col" className="px-3 py-2 font-normal">Resident</th>
              <th scope="col" className="px-3 py-2 font-normal">Date</th>
              <th scope="col" className="px-3 py-2 font-normal">Rate</th>
              <th scope="col" className="px-3 py-2 font-normal">Days</th>
              <th scope="col" className="px-3 py-2 font-normal">Source</th>
            </tr>
          </thead>
          <tbody>
            {medicipherWeights.map((w) => (
              <tr key={`${w.resident}-${w.date}`} className="border-b border-ink/[0.06] text-[12px] last:border-b-0">
                <td className="px-3 py-2.5 text-ink/85">{w.resident}</td>
                <td className="px-3 py-2.5 font-mono text-[10px] text-ink/70">{w.date}</td>
                <td className="px-3 py-2.5 font-mono text-[10px] text-ink/85">${w.rate}</td>
                <td className="px-3 py-2.5 font-mono text-[10px] text-ink/70">{w.days}</td>
                <td className="px-3 py-2.5">
                  <span
                    className={cn(
                      "border px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em]",
                      w.source === "MDS" ? "border-lime/30 text-lime/80" : "border-lavender/40 text-lavender"
                    )}
                  >
                    {w.source}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-muted">
        Projected values are labelled as projections. A projection is a what-if view, not a stored assessment.
      </p>
    </div>
  );
}

function AdminReports() {
  const [range, setRange] = useState<"7d" | "30d" | "90d">("30d");
  const data = medicipherReportSeries[range];
  const max = Math.max(...data.map((d) => d.signIn));

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted">Super-admin / platform</div>
          <div className="mt-1 text-[13px] text-ink/85">Administrative intelligence</div>
        </div>
        <div role="group" aria-label="Report date range" className="flex gap-1">
          {(["7d", "30d", "90d"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              aria-pressed={range === r}
              className={cn(
                "border px-2 py-1 font-mono text-[8px] uppercase tracking-[0.12em] transition-colors",
                range === r ? "border-cyan/50 bg-cyan/[0.08] text-cyan" : "border-ink/12 text-muted hover:text-ink"
              )}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-4">
        {[
          ["Sign-in activity", `${data.reduce((a, b) => a + b.signIn, 0)}`],
          ["New users", `${data.reduce((a, b) => a + b.growth, 0)}`],
          ["Time to first upload", "2.4 days"],
          ["Org health", "92 / 100"],
        ].map(([k, v]) => (
          <div key={k} className="border border-ink/10 bg-ink/[0.02] p-3">
            <div className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted">{k}</div>
            <div className="mt-1.5 font-display text-xl leading-none tracking-tight text-ink/90">{v}</div>
          </div>
        ))}
      </div>

      <div className="mt-3 border border-ink/10 p-3">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
            Sign-ins / {range === "7d" ? "week" : range === "30d" ? "four weeks" : "quarter"}
          </span>
          <span className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-cyan">
            <span className="h-1 w-1 rounded-full bg-cyan" /> engagement
          </span>
        </div>
        <div className="mt-3 flex h-[120px] items-end gap-2" aria-hidden>
          {data.map((d) => (
            <div key={d.label} className="flex flex-1 flex-col items-center gap-1.5">
              <div
                className="w-full bg-gradient-to-t from-cyan/25 to-cyan/70"
                style={{ height: `${Math.max(6, (d.signIn / max) * 100)}%` }}
              />
              <span className="font-mono text-[7px] uppercase tracking-[0.08em] text-muted">{d.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <div className="border border-ink/10 p-3">
          <div className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted">Engagement cadence</div>
          <p className="mt-1.5 text-[11.5px] leading-relaxed text-ink/70">
            Active days per user per week. A high sign-in count with low cadence suggests one-time access.
          </p>
        </div>
        <div className="border border-ink/10 p-3">
          <div className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted">Date-boundary correctness</div>
          <p className="mt-1.5 text-[11.5px] leading-relaxed text-ink/70">
            Sessions spanning midnight were counted on one side only. Reporting windows use UTC before aggregation.
          </p>
        </div>
      </div>
    </div>
  );
}

function Billing() {
  const [autopay, setAutopay] = useState(true);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted">Organisation owner</div>
          <div className="mt-1 text-[13px] text-ink/85">Subscription and billing</div>
        </div>
        <span className="border border-lime/30 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.1em] text-lime/80">
          owner-only routes
        </span>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-[1.3fr_1fr]">
        <div className="border border-ink/10 p-3.5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted">Current plan</div>
              <div className="mt-1.5 font-display text-lg leading-none tracking-tight">Facility · Annual</div>
              <div className="mt-2 font-mono text-[9px] text-muted">Next invoice · Apr 01, 2026</div>
            </div>
            <span className="border border-lime/30 bg-lime/[0.06] px-2 py-1 font-mono text-[8px] uppercase tracking-[0.1em] text-lime">
              Active
            </span>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-ink/10 pt-3">
            <div>
              <div className="text-[12px] text-ink/85">Autopay</div>
              <div className="mt-0.5 font-mono text-[9px] text-muted">
                Charges the saved card on the due date.
              </div>
            </div>
            <button
              type="button"
              onClick={() => setAutopay((v) => !v)}
              aria-pressed={autopay}
              aria-label="Toggle autopay"
              className={cn(
                "flex h-6 w-11 items-center border px-0.5 transition-colors",
                autopay ? "border-lime/50 bg-lime/20" : "border-ink/20 bg-ink/10"
              )}
            >
              <span
                className={cn(
                  "h-4 w-4 transition-transform",
                  autopay ? "translate-x-5 bg-lime" : "translate-x-0 bg-ink/50"
                )}
              />
            </button>
          </div>
        </div>

        <div className="border border-ink/10 p-3.5">
          <div className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted">Payment method</div>
          <div className="mt-2 flex items-center gap-2">
            <span className="grid h-7 w-10 place-items-center border border-ink/15 font-mono text-[8px] text-ink/70">
              VISA
            </span>
            <div>
              <div className="font-mono text-[10px] text-ink/85">•••• 4242</div>
              <div className="font-mono text-[8px] text-muted">Expires 09 / 2028</div>
            </div>
          </div>
          <button
            type="button"
            className="mt-3 w-full border border-ink/15 px-2 py-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-ink/70 transition-colors hover:border-cyan/40 hover:text-cyan"
          >
            Update payment method
          </button>
          <p className="mt-2 font-mono text-[8px] uppercase leading-relaxed tracking-[0.08em] text-muted">
            Demo only. No payment is processed.
          </p>
        </div>
      </div>

      <div className="mt-3 border border-ink/10">
        <div className="flex items-center justify-between border-b border-ink/10 px-3 py-2">
          <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted">Invoice history</span>
          <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted">USD</span>
        </div>
        {medicipherInvoices.map((inv) => (
          <div
            key={inv.id}
            className="flex items-center justify-between border-b border-ink/[0.06] px-3 py-2 text-[11px] last:border-b-0"
          >
            <span className="font-mono text-[9px] text-muted">{inv.id}</span>
            <span className="text-ink/70">{inv.date}</span>
            <span className="font-mono text-[10px] text-ink/85">{inv.amount}</span>
            <span
              className={cn(
                "border px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.08em]",
                inv.status === "Paid" ? "border-lime/30 text-lime/80" : "border-ink/20 text-muted"
              )}
            >
              {inv.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function TeamSettings() {
  const [team, setTeam] = useState(medicipherTeam);
  const [compact, setCompact] = useState(true);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted">Role-aware settings</div>
          <div className="mt-1 text-[13px] text-ink/85">Team access and display</div>
        </div>
        <span className="border border-ink/15 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.1em] text-muted">
          fictional users
        </span>
      </div>

      <div className="mt-4 border border-ink/10">
        <div className="grid grid-cols-[1.6fr_0.8fr_0.7fr] border-b border-ink/10 bg-ink/[0.03] px-3 py-2 font-mono text-[8px] uppercase tracking-[0.1em] text-muted">
          <span>Member</span>
          <span>Access</span>
          <span>Read only</span>
        </div>
        {team.map((member, i) => (
          <div
            key={member.email}
            className="grid grid-cols-[1.6fr_0.8fr_0.7fr] items-center border-b border-ink/[0.06] px-3 py-2.5 last:border-b-0"
          >
            <div className="min-w-0">
              <div className="truncate text-[11.5px] text-ink/85">{member.name}</div>
              <div className="truncate font-mono text-[8px] text-muted">{member.email}</div>
            </div>
            <select
              value={member.role}
              onChange={(e) =>
                setTeam((prev) =>
                  prev.map((m, idx) => (idx === i ? { ...m, role: e.target.value } : m))
                )
              }
              aria-label={`Access role for ${member.name}`}
              className="w-full border border-ink/15 bg-base px-1.5 py-1 font-mono text-[9px] text-ink/80 focus:border-lime focus:outline-none"
            >
              {["Owner", "Editor", "Billing", "Viewer"].map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
            <label className="flex items-center gap-2 font-mono text-[9px] text-muted">
              <input
                type="checkbox"
                checked={member.readOnly}
                onChange={(e) =>
                  setTeam((prev) =>
                    prev.map((m, idx) => (idx === i ? { ...m, readOnly: e.target.checked } : m))
                  )
                }
                className="h-3.5 w-3.5 accent-lime"
              />
              <span className="sr-only sm:not-sr-only">{member.readOnly ? "On" : "Off"}</span>
            </label>
          </div>
        ))}
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <div className="border border-ink/10 p-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[12px] text-ink/85">Compact tables</div>
              <div className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.08em] text-muted">
                Display preference
              </div>
            </div>
            <button
              type="button"
              onClick={() => setCompact((v) => !v)}
              aria-pressed={compact}
              className={cn(
                "border px-2 py-1 font-mono text-[8px] uppercase tracking-[0.1em]",
                compact ? "border-lime/40 text-lime" : "border-ink/20 text-muted"
              )}
            >
              {compact ? "On" : "Off"}
            </button>
          </div>
        </div>
        <div className="border border-ink/10 p-3">
          <div className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.1em] text-muted">
            <Settings2 className="h-3 w-3" aria-hidden /> Settings persist per user
          </div>
          <p className="mt-1.5 text-[11.5px] leading-relaxed text-ink/70">
            Profile updates use user-specific cache keys so one account cannot show another account&apos;s data
            after a switch.
          </p>
        </div>
      </div>
    </div>
  );
}

function Exports() {
  const [format, setFormat] = useState<"PDF" | "Excel" | "CSV">("PDF");
  const [fields, setFields] = useState<string[]>(["resident", "hipps", "medicaid", "projection"]);
  const [notes, setNotes] = useState(true);

  const selected = useMemo(() => exportFields.filter((f) => fields.includes(f.id)), [fields]);

  const toggle = (id: string) =>
    setFields((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted">Whiteboard export</div>
          <div className="mt-1 text-[13px] text-ink/85">Build an export configuration</div>
        </div>
        <div role="group" aria-label="Export format" className="flex gap-1">
          {(["PDF", "Excel", "CSV"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFormat(f)}
              aria-pressed={format === f}
              className={cn(
                "flex items-center gap-1.5 border px-2 py-1 font-mono text-[8px] uppercase tracking-[0.1em] transition-colors",
                format === f ? "border-cyan/50 bg-cyan/[0.08] text-cyan" : "border-ink/12 text-muted hover:text-ink"
              )}
            >
              {f === "PDF" ? <FileText className="h-3 w-3" aria-hidden /> : <Download className="h-3 w-3" aria-hidden />}
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_1.1fr]">
        <div>
          <div className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted">Fields</div>
          <div className="mt-2 space-y-1">
            {exportFields.map((f) => {
              const checked = fields.includes(f.id);
              return (
                <label
                  key={f.id}
                  className={cn(
                    "flex items-center gap-2.5 border px-2.5 py-2 text-[11.5px] transition-colors",
                    checked ? "border-cyan/30 bg-cyan/[0.04] text-ink/85" : "border-ink/10 text-muted"
                  )}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    disabled={f.required}
                    onChange={() => toggle(f.id)}
                    className="h-3.5 w-3.5 accent-cyan"
                  />
                  <span className="flex-1">{f.label}</span>
                  {f.required && <span className="font-mono text-[7px] uppercase text-muted">required</span>}
                  {checked && <Check className="h-3 w-3 text-cyan" aria-hidden />}
                </label>
              );
            })}
          </div>

          <label className="mt-2 flex items-center justify-between border border-ink/10 px-2.5 py-2">
            <span className="text-[11.5px] text-ink/80">Include projection notes</span>
            <input
              type="checkbox"
              checked={notes}
              onChange={(e) => setNotes(e.target.checked)}
              className="h-3.5 w-3.5 accent-lime"
            />
          </label>
        </div>

        <div className="border border-ink/10 bg-base p-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted">Preview / {format}</span>
            <span className="font-mono text-[8px] text-muted">fictional</span>
          </div>
          <div className="mt-2.5 border border-ink/10 p-2.5">
            <div className="flex items-center justify-between border-b border-ink/10 pb-2">
              <div>
                <div className="font-display text-[13px] leading-none text-ink/90">Whiteboard</div>
                <div className="mt-1 font-mono text-[7px] uppercase tracking-[0.1em] text-muted">
                  Demo Facility · 02 Mar 2026
                </div>
              </div>
              <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-cyan">{format}</span>
            </div>

            <div className="mt-2 space-y-1">
              {selected.length === 0 ? (
                <p className="text-[10.5px] text-muted">Select at least one field to preview the table.</p>
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-1 border-b border-ink/10 pb-1 font-mono text-[7px] uppercase tracking-[0.08em] text-muted">
                    <span>Field</span>
                    <span>Example</span>
                  </div>
                  {selected.map((f) => (
                    <div key={f.id} className="grid grid-cols-2 gap-1 text-[9.5px] text-ink/70">
                      <span className="truncate">{f.label}</span>
                      <span className="truncate font-mono text-[8.5px] text-muted">
                        {f.id === "resident"
                          ? "R-1042"
                          : f.id === "hipps"
                            ? "HSPD"
                            : f.id === "components"
                              ? "PT · OT · SLP · NURS · NTA"
                              : f.id === "cmi"
                                ? "1.2841"
                                : f.id === "medicaid"
                                  ? "State rate series"
                                  : f.id === "projection"
                                    ? "Projected — not final"
                                    : "A. Assessor · 01 Mar"}
                      </span>
                    </div>
                  ))}
                </>
              )}
            </div>

            {notes && (
              <p className="mt-2 border-t border-ink/10 pt-1.5 text-[9px] leading-relaxed text-muted">
                Projection notes are included as a separate section. Export fields and print presentation use the
                same selection.
              </p>
            )}
          </div>
          <p className="mt-2 flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.08em] text-lime/70">
            <ChevronRight className="h-3 w-3" aria-hidden /> Configuration only — no file is generated here
          </p>
        </div>
      </div>
    </div>
  );
}

/** Scroll-independent explanation of the performance work. */
export function EquivalenceGate() {
  const steps = [
    { k: "Instrument", v: "Each ZIP processing stage records its own timing." },
    { k: "Identify", v: "Measurements point to repeated Medicaid lookups." },
    { k: "Reuse", v: "Lookups load once per job, not once per record." },
    { k: "Validate", v: "An equivalence test compares output with the baseline." },
  ];

  return (
    <div className="border border-ink/10 bg-base-2/40">
      <div className="flex items-center justify-between border-b border-ink/10 px-4 py-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/85">
          Optimization with a correctness gate
        </span>
        <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted">no invented numbers</span>
      </div>
      <div className="p-4">
        <ol className="grid gap-2 sm:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.k} className="relative border border-ink/10 bg-base/50 p-3">
              <div className="font-mono text-[8px] text-lime/70">{String(i + 1).padStart(2, "0")}</div>
              <div className="mt-1.5 text-[12.5px] text-ink/85">{s.k}</div>
              <p className="mt-1 text-[11px] leading-relaxed text-muted">{s.v}</p>
              {i < steps.length - 1 && (
                <ArrowRight className="absolute -right-2 top-1/2 hidden h-3 w-3 -translate-y-1/2 text-muted sm:block" aria-hidden />
              )}
            </li>
          ))}
        </ol>
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-ink/10 pt-3 font-mono text-[9px] uppercase tracking-[0.1em]">
          <span className="text-ink/70">Faster processing</span>
          <span className="text-lime">+</span>
          <span className="text-ink/70">Unchanged classification output</span>
          <span className="text-lime">=</span>
          <span className="text-lime">Validated optimization</span>
        </div>
        <p className="mt-2 text-[11px] leading-relaxed text-muted">
          Optimization is only successful when the output remains correct. Benchmark timings were internal and are
          not published as percentages.
        </p>
      </div>
    </div>
  );
}

/** Snapshot figures, collapsed by default and scoped explicitly. */
export function EngineeringFootprint() {
  return (
    <details className="border border-ink/10 bg-base-2/40">
      <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/80">
        Engineering footprint — snapshot, not a performance review
        <ChevronRight className="h-3.5 w-3.5 text-muted" aria-hidden />
      </summary>
      <div className="border-t border-ink/10 p-4">
        <dl className="grid gap-2 sm:grid-cols-4">
          {[
            ["Commits, all refs", "215"],
            ["Non-merge commits", "204"],
            ["Reachable from main", "185"],
            ["Snapshot date", "Dec 1, 2026"],
          ].map(([k, v]) => (
            <div key={k} className="border border-ink/10 p-2.5">
              <dt className="font-mono text-[8px] uppercase tracking-[0.08em] text-muted">{k}</dt>
              <dd className="mt-1 font-mono text-[12px] text-ink/85">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-[11px] leading-relaxed text-muted">
          These counts describe the supplied Git snapshot. They are not exclusive ownership, output or impact.
          Active workstreams matter more than commit count.
        </p>
      </div>
    </details>
  );
}
