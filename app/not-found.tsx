import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] flex-col justify-center px-[var(--edge)]">
      <div className="grid-lines pointer-events-none absolute inset-0 -z-10 opacity-30" aria-hidden />
      <div className="mx-auto w-full max-w-[1600px]">
        <div className="mono text-lime">Error 404</div>
        <h1 className="mt-4 display text-[clamp(3rem,12vw,9rem)] leading-none">
          NOT FOUND<span className="text-lime">.</span>
        </h1>
        <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">
          This route does not exist. The terminal would say <code className="text-ink/70">command not found</code>.
        </p>
        <Link href="/" className="btn mt-8">
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden /> Back to portfolio
        </Link>
      </div>
    </section>
  );
}
