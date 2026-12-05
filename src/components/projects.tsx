"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Layers3,
  Sparkles,
  Target,
  X,
} from "lucide-react";
import { projects, siteConfig, type Project } from "@/data/portfolio";
import { SectionHeading } from "./ui/section-heading";
import { Reveal } from "./ui/reveal";
import { SpotlightCard } from "./ui/spotlight-card";
import { GithubIcon } from "./ui/tech-icons";
import { cn } from "@/lib/utils";

function ProjectLinks({ project, className }: { project: Project; className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#08090f] transition-colors hover:bg-violet-100"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          Live Demo
        </a>
      )}
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/[0.09]"
        >
          <GithubIcon className="h-3.5 w-3.5" />
          Source Code
        </a>
      )}
    </div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const isViolet = project.accent === "violet";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[80] flex items-end justify-center bg-black/75 p-0 backdrop-blur-md sm:items-center sm:p-6"
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={`${project.shortName} case study`}
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.98 }}
        transition={{ duration: 0.28, ease: [0.21, 0.47, 0.32, 0.98] }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-white/10 bg-[#0b0d16] shadow-2xl shadow-black/70 sm:rounded-3xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="absolute right-4 top-4 z-20 grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-black/60 text-slate-200 backdrop-blur-md transition-colors hover:bg-black/85 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative aspect-[16/8] w-full overflow-hidden border-b border-white/[0.08] bg-black">
          <Image
            src={project.image}
            alt={`${project.shortName} concept interface`}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover object-top"
            quality={90}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d16] via-[#0b0d16]/20 to-transparent" />
          <div className="absolute bottom-4 left-6 right-6">
            <span
              className={cn(
                "font-mono text-[11px] uppercase tracking-[0.2em]",
                isViolet ? "text-violet-300" : "text-emerald-300"
              )}
            >
              {project.category}
            </span>
            <h3 className="mt-1 font-heading text-2xl font-bold text-white sm:text-3xl">
              {project.name}
            </h3>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-[15px] leading-relaxed text-slate-300">{project.overview}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-8">
            <h4 className="flex items-center gap-2 font-heading text-base font-semibold text-white">
              <Target className="h-4 w-4 text-cyan-300" />
              Key Outcomes &amp; Highlights
            </h4>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {project.impact.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-3.5 text-sm text-slate-200"
                >
                  <Sparkles
                    className={cn(
                      "mt-0.5 h-4 w-4 shrink-0",
                      isViolet ? "text-violet-300" : "text-emerald-300"
                    )}
                  />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <h4 className="flex items-center gap-2 font-heading text-base font-semibold text-white">
              <Layers3 className="h-4 w-4 text-violet-300" />
              How It&apos;s Built
            </h4>
            <div className="mt-4 space-y-3">
              {project.architecture.map((step, i) => (
                <div
                  key={step.title}
                  className="flex gap-4 rounded-2xl border border-white/[0.06] bg-black/20 p-4"
                >
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-violet-500/15 font-mono text-xs font-semibold text-violet-300">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{step.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-6 text-[11px] text-slate-500">
            * Preview image is a representative concept UI illustrating the project&apos;s design
            direction.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
            <ProjectLinks project={project} />
            <a
              href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
                `Let's discuss ${project.shortName}`
              )}`}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 px-5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-violet-600/25 transition-all hover:brightness-110"
            >
              Discuss this project
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const closeModal = useCallback(() => setSelected(null), []);

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="03 · Featured Projects"
            title={
              <>
                Selected work with{" "}
                <span className="text-gradient-subtle">real-world purpose.</span>
              </>
            }
            description="From AI-assisted institutional workflows to responsive consumer experiences — built with attention to usability and clean architecture."
            className="mb-12 md:mb-16"
          />
        </div>

        <div className="space-y-8">
          {projects.map((project, idx) => {
            const isViolet = project.accent === "violet";
            const reversed = idx % 2 === 1;

            return (
              <Reveal key={project.id} delay={0.05}>
                <SpotlightCard
                  spotlightColor={isViolet ? "violet" : "emerald"}
                  className="p-5 sm:p-7 lg:p-8"
                >
                  <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                    {/* Preview */}
                    <div
                      className={cn(
                        "min-w-0 lg:col-span-7",
                        reversed ? "lg:order-2" : "lg:order-1"
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        aria-label={`Open ${project.shortName} case study`}
                        className="group/preview block w-full cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#080a10] text-left shadow-2xl shadow-black/40 transition-colors hover:border-white/20"
                      >
                        <div className="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.03] px-4 py-2.5">
                          <div className="flex gap-1.5">
                            <span className="h-2 w-2 rounded-full bg-rose-400/70" />
                            <span className="h-2 w-2 rounded-full bg-amber-400/70" />
                            <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
                          </div>
                          <span className="rounded-md bg-black/40 px-3 py-0.5 font-mono text-[10px] text-slate-400">
                            {project.id === "prism"
                              ? "prism · faculty-appraisal"
                              : "sunrise-avenue · residences"}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-slate-500 transition-colors group-hover/preview:text-white" />
                        </div>
                        <div className="relative aspect-[16/10] w-full overflow-hidden">
                          <Image
                            src={project.image}
                            alt={`${project.shortName} interface preview`}
                            fill
                            sizes="(max-width: 1024px) 100vw, 580px"
                            quality={90}
                            className="object-cover object-top transition-transform duration-700 ease-out group-hover/preview:scale-[1.035]"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-80" />
                          <span className="absolute bottom-3 left-3 rounded-full border border-white/10 bg-black/60 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-slate-300 backdrop-blur-md">
                            Concept UI preview
                          </span>
                        </div>
                      </button>
                    </div>

                    {/* Details */}
                    <div
                      className={cn(
                        "min-w-0 lg:col-span-5",
                        reversed ? "lg:order-1" : "lg:order-2"
                      )}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={cn(
                            "font-mono text-[11px] uppercase tracking-[0.2em]",
                            isViolet ? "text-violet-300" : "text-emerald-300"
                          )}
                        >
                          {project.category}
                        </span>
                        <span className="h-px flex-1 bg-white/[0.08]" />
                        <span className="font-mono text-xs text-slate-600">
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 className="mt-4 font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
                        {project.shortName}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-slate-500">
                        {project.id === "prism"
                          ? "Performance Review Intelligence System for Managing Faculty Appraisals"
                          : "Residential Flat Booking Website"}
                      </p>
                      <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
                        {project.tagline}
                      </p>

                      <ul className="mt-5 space-y-2.5">
                        {project.highlights.map((h) => (
                          <li key={h} className="flex gap-2.5 text-sm leading-relaxed text-slate-400">
                            <CheckCircle2
                              className={cn(
                                "mt-0.5 h-4 w-4 shrink-0",
                                isViolet ? "text-violet-400" : "text-emerald-400"
                              )}
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex flex-wrap gap-1.5">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="mt-7 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setSelected(project)}
                          className={cn(
                            "group/btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white shadow-lg transition-all hover:brightness-110",
                            isViolet
                              ? "bg-gradient-to-r from-violet-500 to-indigo-500 shadow-violet-600/25"
                              : "bg-gradient-to-r from-emerald-500 to-teal-500 shadow-emerald-600/20"
                          )}
                        >
                          View Case Study
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                        </button>
                        <ProjectLinks project={project} />
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={closeModal} />}
      </AnimatePresence>
    </section>
  );
}
