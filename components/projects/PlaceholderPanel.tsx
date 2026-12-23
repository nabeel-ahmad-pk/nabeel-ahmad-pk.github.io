import { ClipboardList } from "lucide-react";

export default function PlaceholderPanel({ name }: { name: string }) {
  return (
    <div className="border border-dashed border-ink/20 bg-base-2/30 p-6 sm:p-8">
      <div className="flex items-center gap-2.5">
        <ClipboardList className="h-4 w-4 text-lime" aria-hidden />
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/80">
          {name} — content required
        </span>
      </div>
      <p className="mt-3 max-w-xl text-[13.5px] leading-relaxed text-muted">
        This case study is a working structure, not a finished story. Supply the items below and the page is
        ready to publish without a design change.
      </p>
      <div className="mt-6 grid gap-2 sm:grid-cols-2">
        {[
          "Product overview",
          "Problem and users",
          "Core functionality",
          "My role and scope",
          "Architecture diagram",
          "Verified technology stack",
          "Screenshots",
          "Engineering challenges",
          "Outcomes (with evidence)",
        ].map((item) => (
          <div key={item} className="flex items-center gap-2.5 border border-ink/10 px-3 py-2">
            <span className="h-3 w-3 shrink-0 border border-dashed border-ink/30" />
            <span className="text-[12px] text-ink/70">{item}</span>
            <span className="ml-auto font-mono text-[7px] uppercase tracking-[0.1em] text-muted/70">to verify</span>
          </div>
        ))}
      </div>
    </div>
  );
}
