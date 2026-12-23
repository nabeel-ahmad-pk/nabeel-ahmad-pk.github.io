import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export default function SectionLabel({
  index,
  label,
  right,
  className,
}: {
  index: string;
  label: string;
  right?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-4", className)}>
      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-lime">{index}</span>
      <span className="h-px w-8 bg-lime/40" />
      <span className="eyebrow">{label}</span>
      <span className="ml-auto hidden sm:block">{right}</span>
    </div>
  );
}
