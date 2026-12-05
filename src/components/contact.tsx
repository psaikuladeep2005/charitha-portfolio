"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import { SectionHeading } from "./ui/section-heading";
import { Reveal } from "./ui/reveal";
import { GithubIcon, LinkedinIcon } from "./ui/tech-icons";

type CopiedField = "email" | "phone" | null;

export function Contact() {
  const [copied, setCopied] = useState<CopiedField>(null);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");

  async function copyText(value: string, field: CopiedField) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(field);
      window.setTimeout(() => setCopied(null), 2000);
    } catch {
      window.prompt("Copy to clipboard:", value);
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || "a visitor"}`);
    const body = encodeURIComponent(
      `Hi Charitha,\n\n${message}\n\n— ${name}${senderEmail ? `\nReply to: ${senderEmail}` : ""}`
    );
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.09] bg-gradient-to-br from-violet-500/[0.08] via-[#0a0c15] to-cyan-500/[0.05] p-6 sm:p-10 lg:p-14">
          <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-violet-600/20 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-cyan-500/15 blur-[100px]" />

          <div className="relative grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left */}
            <div className="min-w-0 lg:col-span-6">
              <SectionHeading
                eyebrow="06 · Contact"
                title={
                  <>
                    Let&apos;s build something{" "}
                    <span className="text-gradient">impactful together.</span>
                  </>
                }
                description="Open to full-time 2027 graduate roles, internships, and collaborative full-stack or AI web projects. My inbox is always open — feel free to reach out!"
                className="mb-8 md:mb-8"
              />

              <Reveal delay={0.08}>
                <div className="space-y-3">
                  {/* Email */}
                  <div className="group flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-black/25 p-4 transition-colors hover:border-violet-400/30">
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="flex min-w-0 items-center gap-3.5"
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-violet-500/15 text-violet-300">
                        <Mail className="h-4 w-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[11px] font-medium uppercase tracking-wider text-slate-500">
                          Email
                        </span>
                        <span className="block truncate text-sm font-medium text-white group-hover:text-violet-200">
                          {siteConfig.email}
                        </span>
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={() => copyText(siteConfig.email, "email")}
                      aria-label="Copy email address"
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-slate-400 transition-all hover:border-white/20 hover:text-white"
                    >
                      {copied === "email" ? (
                        <Check className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  {/* Phone */}
                  <div className="group flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-black/25 p-4 transition-colors hover:border-emerald-400/30">
                    <a href={siteConfig.phoneHref} className="flex min-w-0 items-center gap-3.5">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-500/15 text-emerald-300">
                        <Phone className="h-4 w-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[11px] font-medium uppercase tracking-wider text-slate-500">
                          Phone
                        </span>
                        <span className="block truncate text-sm font-medium text-white group-hover:text-emerald-200">
                          {siteConfig.phoneDisplay}
                        </span>
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={() => copyText(siteConfig.phone, "phone")}
                      aria-label="Copy phone number"
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-slate-400 transition-all hover:border-white/20 hover:text-white"
                    >
                      {copied === "phone" ? (
                        <Check className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  {/* LinkedIn */}
                  <a
                    href={siteConfig.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-black/25 p-4 transition-colors hover:border-sky-400/30"
                  >
                    <span className="flex min-w-0 items-center gap-3.5">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sky-500/15 text-sky-300">
                        <LinkedinIcon className="h-4 w-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[11px] font-medium uppercase tracking-wider text-slate-500">
                          LinkedIn
                        </span>
                        <span className="block truncate text-sm font-medium text-white group-hover:text-sky-200">
                          Parlapalli Charitha
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  </a>

                  <div className="flex flex-wrap items-center justify-between gap-3 px-1 pt-2 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-violet-300" />
                      {siteConfig.location}
                    </span>
                    {siteConfig.github && (
                      <a
                        href={siteConfig.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 hover:text-white"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right — message composer */}
            <Reveal className="min-w-0 lg:col-span-6" delay={0.14}>
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl border border-white/[0.09] bg-[#080a11]/80 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-8"
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Sparkles className="h-4 w-4 text-violet-300" />
                  Send a quick message
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  Fill this in and it will open your email app with everything pre-addressed.
                </p>

                <div className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-slate-300">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full rounded-xl border border-white/[0.09] bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none transition-all focus:border-violet-400/60 focus:bg-white/[0.05] focus:ring-2 focus:ring-violet-500/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-slate-300">
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="jane@company.com"
                      className="w-full rounded-xl border border-white/[0.09] bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none transition-all focus:border-violet-400/60 focus:bg-white/[0.05] focus:ring-2 focus:ring-violet-500/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-slate-300">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Hi Charitha, we'd love to chat about an opportunity..."
                      className="w-full resize-none rounded-xl border border-white/[0.09] bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none transition-all focus:border-violet-400/60 focus:bg-white/[0.05] focus:ring-2 focus:ring-violet-500/20"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition-all hover:shadow-xl hover:shadow-violet-600/35 hover:brightness-110"
                >
                  Compose Email
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
                <p aria-live="polite" className="mt-3 text-center text-[11px] text-slate-500">
                  {copied
                    ? `${copied === "email" ? "Email address" : "Phone number"} copied to clipboard!`
                    : "No data is stored on this website."}
                </p>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
