"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import { Reveal, SplitReveal } from "@/components/ui/Reveal";
import Magnetic from "@/components/ui/Magnetic";
import Scramble from "@/components/ui/Scramble";
import { profile } from "@/lib/data";
import { asset } from "@/lib/site";
import { cn } from "@/lib/utils";

type Status = "idle" | "composing" | "ready" | "error";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard can be blocked; the mail link beside it is the fallback.
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("error");
      return;
    }
    setStatus("composing");
    const subject = encodeURIComponent(`Portfolio enquiry — ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name}\n${form.email}`);
    window.setTimeout(() => {
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus("ready");
      window.setTimeout(() => setStatus("idle"), 6000);
    }, 650);
  };

  const inputClass =
    "w-full border-b border-ink/15 bg-transparent px-0 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-muted/40 focus:border-lime";

  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden pt-24 sm:pt-36">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(ellipse_at_50%_0%,rgba(194,243,107,0.08),transparent_65%)]" aria-hidden />

      <div className="mx-auto max-w-[1600px] px-[var(--edge)]">
        <SectionLabel
          index="07"
          label="Contact"
          right={<Scramble text={profile.availability.label.toUpperCase()} className="mono text-lime/70" />}
        />

        <div className="mt-10 lg:mt-14">
          <h2 className="display text-[clamp(2.1rem,6.2vw,6rem)]">
            <SplitReveal text="LET'S BUILD" />
            <br />
            <span className="text-lime">
              <SplitReveal text="SOMETHING" delay={0.08} />
            </span>{" "}
            <span className="text-ink/70">
              <SplitReveal text="MEANINGFUL." delay={0.14} />
            </span>
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-7 max-w-lg text-[16px] leading-relaxed text-muted">
              Have an interesting problem, a product to build, or an engineering challenge worth solving?
              Let&apos;s connect.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-12 border-t border-ink/10 pt-10 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
          {/* details */}
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                data-cursor="label"
                data-cursor-label="MAIL"
                className="group font-display text-[clamp(1.2rem,2.4vw,1.9rem)] tracking-tight text-ink transition-colors hover:text-lime"
              >
                {profile.email}
                <span className="mt-2 block h-px w-full origin-left scale-x-0 bg-lime transition-transform duration-500 group-hover:scale-x-100" />
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="grid h-9 w-9 place-items-center border border-ink/15 text-muted transition-colors hover:border-lime/50 hover:text-lime"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              </button>
              <span aria-live="polite" className="mono text-[9px] text-lime">
                {copied ? "Copied" : ""}
              </span>
            </div>

            <div className="mt-10 grid gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-2">
              <div className="bg-base p-5">
                <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted/70">
                  <MapPin className="h-3 w-3" aria-hidden /> Location
                </div>
                <div className="mt-2 text-sm text-ink/85">{profile.location}</div>
              </div>
              <div className="bg-base p-5">
                <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted/70">
                  <Phone className="h-3 w-3" aria-hidden /> Phone
                </div>
                <a href={`tel:${profile.phone.replace(/\\s/g, "")}`} className="mt-2 block text-sm text-ink/85 hover:text-lime">
                  {profile.phone}
                </a>
              </div>
              <div className="bg-base p-5">
                <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted/70">
                  <Github className="h-3 w-3" aria-hidden /> GitHub
                </div>
                <a href={profile.github} target="_blank" rel="noreferrer noopener" className="mt-2 flex items-center gap-1 text-sm text-ink/85 hover:text-lime">
                  {profile.github.replace(/^https?:\\/\\/github\\.com\\//, "")} <ArrowUpRight className="h-3 w-3" aria-hidden />
                </a>
              </div>
              <div className="bg-base p-5">
                <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted/70">
                  <Linkedin className="h-3 w-3" aria-hidden /> LinkedIn
                </div>
                {profile.linkedin ? (
                  <a href={profile.linkedin} target="_blank" rel="noreferrer noopener" className="mt-2 flex items-center gap-1 text-sm text-ink/85 hover:text-lime">
                    Profile <ArrowUpRight className="h-3 w-3" aria-hidden />
                  </a>
                ) : (
                  <div className="mt-2 text-sm text-muted/70">Link not verified yet</div>
                )}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Magnetic strength={0.15}>
                <a href={`mailto:${profile.email}`} className="btn">
                  <Mail className="h-3.5 w-3.5" aria-hidden /> Email me
                </a>
              </Magnetic>
              <Magnetic strength={0.15}>
                <a href={asset("/documents/nabeel-ahmad-cv.pdf")} download className="btn">
                  Download CV
                </a>
              </Magnetic>
              <Magnetic strength={0.15}>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden /> Explore GitHub
                </a>
              </Magnetic>
            </div>
          </div>

          {/* form */}
          <div className="relative">
            <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-muted/70">
              <span>Message / direct</span>
              <span className="flex items-center gap-1.5 text-lime/70">
                <span className="h-1 w-1 rounded-full bg-lime" /> no backend
              </span>
            </div>

            <form onSubmit={submit} className="mt-5 space-y-6" noValidate>
              <div className="grid gap-6 sm:grid-cols-2">
                <label className="block">
                  <span className="mono text-[9px] text-muted/70">Name</span>
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={inputClass}
                    placeholder="Your name"
                  />
                </label>
                <label className="block">
                  <span className="mono text-[9px] text-muted/70">Email</span>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    inputMode="email"
                    spellCheck={false}
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={inputClass}
                    placeholder="you@company.com"
                  />
                </label>
              </div>
              <label className="block">
                <span className="mono text-[9px] text-muted/70">Message</span>
                <textarea
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={cn(inputClass, "resize-none")}
                  placeholder="What are you building?"
                />
              </label>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={status === "composing"}
                  className="btn btn-solid min-w-[190px] justify-center disabled:opacity-70"
                >
                  {status === "composing" ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> Composing…
                    </>
                  ) : status === "ready" ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden /> Email opened
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" aria-hidden /> Send message
                    </>
                  )}
                </button>
                <span aria-live="polite" className="max-w-[220px] font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em]">
                  {status === "error" && <span className="text-danger">Fill all three fields first.</span>}
                  {status === "ready" && <span className="text-lime">Check your mail client to send.</span>}
                  {(status === "idle" || status === "composing") && (
                    <span className="text-muted/70">
                      This form opens your email client. Nothing is stored on a server.
                    </span>
                  )}
                </span>
              </div>
            </form>

            <motion.div
              aria-hidden
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 h-px origin-left bg-gradient-to-r from-lime/50 to-transparent"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
