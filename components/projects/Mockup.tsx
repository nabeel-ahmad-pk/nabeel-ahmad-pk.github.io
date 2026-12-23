import { cn } from "@/lib/utils";

const BARS = [38, 52, 44, 68, 57, 74, 61, 82, 70, 88, 76, 94];
const ROWS = [
  { id: "ORG-0142", name: "Northgate Facility", value: "1,284", status: "Healthy" },
  { id: "ORG-0187", name: "Cedar Ridge Care", value: "986", status: "Review" },
  { id: "ORG-0203", name: "Parkview Skilled", value: "742", status: "Healthy" },
  { id: "ORG-0241", name: "Lakeview Center", value: "531", status: "New" },
];

/** Illustrative UI composition. Not a production screenshot. */
export default function Mockup({
  kind,
  title,
  accent = "lime",
}: {
  kind: "dashboard" | "table" | "flow";
  title: string;
  accent?: "lime" | "cyan";
}) {
  const tone = accent === "lime" ? "bg-lime" : "bg-cyan";

  return (
    <div className="flex h-full flex-col overflow-hidden border border-ink/10 bg-[#0a0d11]">
      <div className="flex items-center gap-2 border-b border-ink/10 px-3 py-2">
        <span className="h-1.5 w-1.5 rounded-full bg-ink/20" />
        <span className="h-1.5 w-1.5 rounded-full bg-ink/20" />
        <span className="h-1.5 w-1.5 rounded-full bg-ink/20" />
        <span className="ml-2 flex-1 truncate font-mono text-[8px] uppercase tracking-[0.12em] text-muted/70">
          {title}
        </span>
        <span className="border border-ink/15 px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-[0.1em] text-muted/70">
          illustrative
        </span>
      </div>

      <div className="flex flex-1">
        <div className="hidden w-10 shrink-0 flex-col items-center gap-3 border-r border-ink/10 py-3 sm:flex">
          <span className={cn("h-4 w-4", tone)} />
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="h-2.5 w-2.5 border border-ink/15" />
          ))}
        </div>

        <div className="min-w-0 flex-1 p-3 sm:p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted/70">Workspace</div>
              <div className="mt-0.5 text-[12px] text-ink/80">Overview</div>
            </div>
            <div className="flex gap-1.5">
              <span className="border border-ink/12 px-2 py-1 font-mono text-[7px] uppercase tracking-[0.1em] text-muted/70">30d</span>
              <span className={cn("px-2 py-1 font-mono text-[7px] uppercase tracking-[0.1em] text-black", tone)}>Export</span>
            </div>
          </div>

          {kind === "dashboard" && (
            <>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {[
                  ["Assessments", "1,284"],
                  ["Uploads", "326"],
                  ["Issues", "12"],
                ].map(([k, v]) => (
                  <div key={k} className="border border-ink/10 bg-ink/[0.02] p-2">
                    <div className="font-mono text-[7px] uppercase tracking-[0.1em] text-muted/70">{k}</div>
                    <div className="mt-1 font-display text-lg leading-none tracking-tight text-ink/85">{v}</div>
                  </div>
                ))}
              </div>
              <div className="mt-3 border border-ink/10 p-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-muted/70">Volume / 12 weeks</span>
                  <span className={cn("h-1.5 w-1.5 rounded-full", tone)} />
                </div>
                <div className="mt-2 flex h-[68px] items-end gap-[3px]">
                  {BARS.map((b, i) => (
                    <span
                      key={i}
                      className={cn("flex-1", i > 8 ? tone : "bg-ink/15")}
                      style={{ height: `${b}%`, opacity: i > 8 ? 0.9 : 1 }}
                    />
                  ))}
                </div>
              </div>
            </>
          )}

          {kind === "table" && (
            <div className="mt-3 overflow-hidden border border-ink/10">
              <div className="grid grid-cols-[1.2fr_1.6fr_0.7fr_0.8fr] border-b border-ink/10 bg-ink/[0.03] px-2 py-1.5 font-mono text-[7px] uppercase tracking-[0.1em] text-muted/70">
                <span>ID</span>
                <span>Organization</span>
                <span>Records</span>
                <span>Status</span>
              </div>
              {ROWS.map((r, i) => (
                <div key={r.id} className="grid grid-cols-[1.2fr_1.6fr_0.7fr_0.8fr] items-center border-b border-ink/[0.06] px-2 py-2 font-mono text-[8px] text-ink/70 last:border-b-0">
                  <span className="text-muted/70">{r.id}</span>
                  <span className="truncate text-[9px]">{r.name}</span>
                  <span>{r.value}</span>
                  <span className="flex items-center gap-1">
                    <span
                      className={cn(
                        "h-1 w-1 rounded-full",
                        r.status === "Healthy" ? "bg-lime" : r.status === "New" ? "bg-cyan" : "bg-ink/40"
                      )}
                    />
                    <span className="text-[7px] uppercase tracking-[0.08em] text-muted/70">{r.status}</span>
                  </span>
                  <span className="sr-only">row {i + 1}</span>
                </div>
              ))}
            </div>
          )}

          {kind === "flow" && (
            <div className="mt-3 space-y-1.5">
              {["Upload received", "Validation passed", "Extraction complete", "Processing", "Stored"].map((s, i) => (
                <div key={s} className="flex items-center gap-2">
                  <span className={cn("grid h-3.5 w-3.5 place-items-center rounded-full font-mono text-[6px]", i < 3 ? cn(tone, "text-black") : "border border-ink/20 text-muted/70")}>
                    {i < 3 ? "✓" : i + 1}
                  </span>
                  <span className="flex-1 border border-ink/10 px-2 py-1 text-[9px] text-ink/70">{s}</span>
                  <span className="font-mono text-[7px] text-muted/70">{`0${i + 1}`}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
