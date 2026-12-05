"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { heroStats, siteConfig } from "@/data/portfolio";
import { AnimatedCounter } from "./ui/reveal";
import { GithubIcon, LinkedinIcon, TechIcon } from "./ui/tech-icons";

const roles = [
  "Full-Stack Web Developer",
  "AI-Integrated App Builder",
  "React · Python · SQL",
  "ISE Undergrad @ RNSIT",
];

function useTypewriter(words: string[]) {
  const reduceMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState(reduceMotion ? words[0] : "");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;
    const current = words[wordIndex % words.length];

    if (!deleting && text === current) {
      const pause = window.setTimeout(() => setDeleting(true), 2100);
      return () => window.clearTimeout(pause);
    }

    if (deleting && text === "") {
      const next = window.setTimeout(() => {
        setDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
      }, 220);
      return () => window.clearTimeout(next);
    }

    const timer = window.setTimeout(
      () => {
        setText(
          deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1)
        );
      },
      deleting ? 32 : 62
    );
    return () => window.clearTimeout(timer);
  }, [text, deleting, wordIndex, words, reduceMotion]);

  return reduceMotion ? words[0] : text;
}

function ProfileCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  function onMove(e: MouseEvent<HTMLDivElement>) {
    if (reduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    cardRef.current.style.transform = `perspective(1000px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
  }

  function onLeave() {
    if (cardRef.current) {
      cardRef.current.style.transform = "perspective(1000px) rotateY(0deg) rotateX(0deg)";
    }
  }

  return (
    <div className="relative mx-auto w-full max-w-[440px] lg:ml-auto">
      <div className="absolute -inset-8 -z-10 rounded-full bg-violet-600/20 blur-3xl" />

      <div
        ref={cardRef}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="transition-transform duration-300 ease-out will-change-transform"
      >
        <div className="animated-border rounded-3xl p-[1px] shadow-2xl shadow-violet-950/40">
          <div className="relative z-10 overflow-hidden rounded-[23px] border border-white/[0.08] bg-[#0b0d16]/95 backdrop-blur-xl">
            {/* Window bar */}
            <div className="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.02] px-5 py-3.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="font-mono text-[11px] text-slate-400">charitha.profile.ts</span>
              <Sparkles className="h-3.5 w-3.5 text-violet-300" />
            </div>

            {/* Identity header */}
            <div className="flex items-center gap-4 border-b border-white/[0.06] px-5 py-5">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-violet-500 via-indigo-500 to-cyan-400 font-heading text-xl font-bold text-white shadow-lg shadow-violet-500/30">
                PC
              </div>
              <div className="min-w-0">
                <p className="font-heading text-lg font-semibold text-white">
                  Parlapalli Charitha
                </p>
                <p className="truncate text-xs text-slate-400">
                  Information Science &amp; Engineering · RNSIT
                </p>
                <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Open to opportunities
                </div>
              </div>
            </div>

            {/* Code block */}
            <div className="px-5 py-5 font-mono text-[12px] leading-[1.85] sm:text-[12.5px]">
              <div>
                <span className="text-slate-600 select-none">01&nbsp;&nbsp;</span>
                <span className="text-violet-400">const</span>{" "}
                <span className="text-cyan-300">developer</span>{" "}
                <span className="text-slate-400">= {"{"}</span>
              </div>
              <div>
                <span className="text-slate-600 select-none">02&nbsp;&nbsp;</span>
                <span className="pl-4 text-slate-300">role:</span>{" "}
                <span className="text-amber-200">&quot;Full-Stack + AI&quot;</span>
                <span className="text-slate-500">,</span>
              </div>
              <div>
                <span className="text-slate-600 select-none">03&nbsp;&nbsp;</span>
                <span className="pl-4 text-slate-300">degree:</span>{" "}
                <span className="text-amber-200">&quot;B.E. ISE · 2027&quot;</span>
                <span className="text-slate-500">,</span>
              </div>
              <div>
                <span className="text-slate-600 select-none">04&nbsp;&nbsp;</span>
                <span className="pl-4 text-slate-300">cgpa:</span>{" "}
                <span className="text-emerald-300">9.08</span>
                <span className="text-slate-500">,</span>
              </div>
              <div>
                <span className="text-slate-600 select-none">05&nbsp;&nbsp;</span>
                <span className="pl-4 text-slate-300">stack:</span>{" "}
                <span className="text-slate-500">[</span>
                <span className="text-amber-200">&quot;React&quot;</span>
                <span className="text-slate-500">, </span>
                <span className="text-amber-200">&quot;Python&quot;</span>
                <span className="text-slate-500">, </span>
                <span className="text-amber-200">&quot;SQL&quot;</span>
                <span className="text-slate-500">],</span>
              </div>
              <div>
                <span className="text-slate-600 select-none">06&nbsp;&nbsp;</span>
                <span className="pl-4 text-slate-300">passion:</span>{" "}
                <span className="text-amber-200">&quot;Scalable, user-first apps&quot;</span>
                <span className="text-slate-500">,</span>
              </div>
              <div>
                <span className="text-slate-600 select-none">07&nbsp;&nbsp;</span>
                <span className="pl-4 text-slate-300">openToWork:</span>{" "}
                <span className="text-violet-300">true</span>
                <span className="text-slate-500">,</span>
              </div>
              <div>
                <span className="text-slate-600 select-none">08&nbsp;&nbsp;</span>
                <span className="text-slate-400">{"}"};</span>
                <span className="ml-1.5 inline-block h-3.5 w-[7px] translate-y-0.5 bg-violet-400 animate-caret" />
              </div>
            </div>

            {/* Stack footer */}
            <div className="flex items-center justify-between border-t border-white/[0.07] bg-white/[0.015] px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <TechIcon name="react" className="h-5 w-5" />
                <TechIcon name="python" className="h-5 w-5" />
                <TechIcon name="javascript" className="h-5 w-5" />
                <TechIcon name="node" className="h-5 w-5" />
                <TechIcon name="mysql" className="h-5 w-5" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
                Full-Stack
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating badges */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="animate-float-slow absolute -right-3 -top-5 z-20 hidden items-center gap-2.5 rounded-2xl border border-white/10 bg-[#10121f]/90 px-3.5 py-2.5 shadow-xl shadow-black/40 backdrop-blur-xl sm:flex"
      >
        <div className="grid h-8 w-8 place-items-center rounded-xl bg-violet-500/15 text-violet-300">
          <GraduationCap className="h-4 w-4" />
        </div>
        <div className="leading-tight">
          <p className="font-heading text-sm font-semibold text-white">9.08 CGPA</p>
          <p className="text-[10px] text-slate-400">RNSIT Bengaluru</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="animate-float-delayed absolute -bottom-5 -left-3 z-20 hidden items-center gap-2.5 rounded-2xl border border-white/10 bg-[#10121f]/90 px-3.5 py-2.5 shadow-xl shadow-black/40 backdrop-blur-xl sm:flex"
      >
        <div className="grid h-8 w-8 place-items-center rounded-xl bg-cyan-500/15 text-cyan-300">
          <Sparkles className="h-4 w-4" />
        </div>
        <div className="leading-tight">
          <p className="font-heading text-sm font-semibold text-white">AI + Web</p>
          <p className="text-[10px] text-slate-400">PRISM · Sunrise Avenue</p>
        </div>
      </motion.div>
    </div>
  );
}

export function Hero() {
  const typedRole = useTypewriter(roles);

  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-36">
      {/* Background layers */}
      <div className="bg-grid mask-radial-hero pointer-events-none absolute inset-0 -z-20" />
      <div className="pointer-events-none absolute -top-32 left-1/4 -z-10 h-[420px] w-[520px] rounded-full bg-violet-600/[0.16] blur-[130px]" />
      <div className="pointer-events-none absolute right-0 top-40 -z-10 h-[380px] w-[420px] rounded-full bg-cyan-500/[0.09] blur-[130px]" />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left */}
          <div className="min-w-0 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] py-1.5 pl-2.5 pr-4 text-xs font-medium text-emerald-200"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping-soft absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {siteConfig.availability}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mt-7 font-mono text-sm text-violet-300"
            >
              Hello, I&apos;m
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14 }}
              className="mt-2 font-heading text-[2.75rem] font-bold leading-[1.04] tracking-[-0.035em] text-white sm:text-6xl lg:text-[4.35rem]"
            >
              Parlapalli
              <br />
              <span className="text-gradient">Charitha.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22 }}
              className="mt-5 flex h-7 items-center font-heading text-lg font-medium text-slate-200 sm:text-xl"
            >
              <span className="mr-3 h-5 w-px bg-violet-400/60" />
              <span>{typedRole}</span>
              <span className="animate-caret ml-0.5 inline-block h-5 w-[2px] bg-cyan-300" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="mt-5 max-w-xl text-[15px] leading-relaxed text-slate-400 sm:text-base"
            >
              {siteConfig.aboutShort}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition-all hover:shadow-xl hover:shadow-violet-600/40 hover:brightness-110"
              >
                Explore My Work
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </Link>
              <a
                href={siteConfig.resumePdf}
                download="Parlapalli_Charitha_Resume.pdf"
                className="group inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-white/25 hover:bg-white/[0.08]"
              >
                <Download className="h-4 w-4 text-violet-300 transition-transform group-hover:translate-y-0.5" />
                Download Resume
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${siteConfig.email}`}
                  aria-label="Email Charitha"
                  className="grid h-9 w-9 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-slate-400 transition-all hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                </a>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="grid h-9 w-9 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-slate-400 transition-all hover:border-sky-400/40 hover:bg-sky-500/10 hover:text-white"
                >
                  <LinkedinIcon className="h-4 w-4" />
                </a>
                <a
                  href={siteConfig.phoneHref}
                  aria-label="Call Charitha"
                  className="grid h-9 w-9 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-slate-400 transition-all hover:border-emerald-400/40 hover:bg-emerald-500/10 hover:text-white"
                >
                  <Phone className="h-4 w-4" />
                </a>
                {siteConfig.github && (
                  <a
                    href={siteConfig.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="grid h-9 w-9 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-slate-400 transition-all hover:border-white/30 hover:text-white"
                  >
                    <GithubIcon className="h-4 w-4" />
                  </a>
                )}
              </div>
              <span className="hidden h-4 w-px bg-white/10 sm:block" />
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-violet-300" />
                {siteConfig.location}
              </span>
            </motion.div>
          </div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="min-w-0 lg:col-span-5"
          >
            <ProfileCard />
          </motion.div>
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.5 }}
          className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.06] lg:grid-cols-4"
        >
          {heroStats.map((stat) => (
            <div
              key={stat.label}
              className="group relative bg-[#090b12]/90 px-6 py-6 transition-colors hover:bg-[#0e101b] sm:px-8"
            >
              <div className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
                <AnimatedCounter
                  value={stat.value}
                  decimals={stat.decimals}
                  suffix={stat.suffix}
                  isYear={stat.isYear}
                />
              </div>
              <p className="mt-1 text-xs font-medium text-slate-400 sm:text-sm">{stat.label}</p>
              <span className="absolute inset-x-6 bottom-0 h-px scale-x-0 bg-gradient-to-r from-violet-400 to-cyan-400 transition-transform duration-500 group-hover:scale-x-100" />
            </div>
          ))}
        </motion.div>

        <div className="mt-12 flex justify-center">
          <Link
            href="#about"
            className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500 transition-colors hover:text-slate-300"
          >
            Scroll to explore
            <ArrowUpRight className="h-3.5 w-3.5 rotate-[135deg] transition-transform group-hover:translate-y-0.5 group-hover:rotate-90" />
          </Link>
        </div>
      </div>
    </section>
  );
}
