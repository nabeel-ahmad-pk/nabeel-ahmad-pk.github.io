const ASSETS = [
  { name: "Primary wallet keys", type: "Credential", access: "Will" },
  { name: "Domain portfolio", type: "Registry", access: "Will" },
  { name: "Archive / documents", type: "Storage", access: "Shared" },
  { name: "Subscription accounts", type: "Account", access: "Will" },
];

export default function VaultPanel() {
  return (
    <div className="grid gap-0 border border-ink/10 bg-base-2/40 md:grid-cols-[1fr_1.25fr]">
      <div className="relative flex min-h-[240px] items-center justify-center border-b border-ink/10 p-6 md:border-b-0 md:border-r">
        <div className="spin-slow absolute h-48 w-48 rounded-full border border-ink/10" />
        <div className="spin-slower absolute h-36 w-36 rounded-full border border-dashed border-cyan/20" />
        <div className="relative grid h-24 w-24 place-items-center border border-lime/40 bg-lime/[0.06]">
          <div className="absolute inset-2 border border-ink/10" />
          <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-lime">vault</span>
        </div>
        {[0, 60, 120, 180, 240, 300].map((a) => {
          const r = (a * Math.PI) / 180;
          return (
            <span
              key={a}
              className="absolute h-1.5 w-1.5 rounded-full bg-ink/40"
              style={{ transform: `translate(${Math.cos(r) * 96}px, ${Math.sin(r) * 96}px)` }}
            />
          );
        })}
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted/70">Asset records</span>
          <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted/70">illustrative</span>
        </div>
        <ul className="mt-3">
          {ASSETS.map((a) => (
            <li key={a.name} className="flex items-center justify-between gap-3 border-b border-ink/[0.07] py-2.5 last:border-b-0">
              <div className="min-w-0">
                <div className="truncate text-[11.5px] text-ink/80">{a.name}</div>
                <div className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.1em] text-muted/70">{a.type}</div>
              </div>
              <span className="shrink-0 border border-ink/12 px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-[0.1em] text-muted/70">
                {a.access}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex items-center gap-2 border-t border-ink/10 pt-3 font-mono text-[8px] uppercase tracking-[0.12em] text-muted/70">
          <span className="h-1 w-1 rounded-full bg-lime" /> Recipient assignment is part of the record
        </div>
      </div>
    </div>
  );
}
