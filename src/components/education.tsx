import { GraduationCap, MapPin } from "lucide-react";
import { education } from "@/data/portfolio";
import { SectionHeading } from "./ui/section-heading";
import { Reveal } from "./ui/reveal";
import { cn } from "@/lib/utils";

export function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="04 · Education"
          title={
            <>
              Strong academic roots,{" "}
              <span className="text-gradient-subtle">consistent excellence.</span>
            </>
          }
          description="A steady record of academic performance paired with practical, project-based learning."
        />

        <div className="relative ml-2 sm:ml-4">
          {/* Timeline spine */}
          <div className="absolute bottom-6 left-[13px] top-2 w-px bg-gradient-to-b from-violet-400 via-indigo-500/50 to-transparent" />

          <div className="space-y-6">
            {education.map((edu, idx) => (
              <Reveal key={edu.institution} delay={idx * 0.08}>
                <div className="relative pl-12 sm:pl-16">
                  {/* Node */}
                  <div className="absolute left-0 top-8 grid h-7 w-7 place-items-center">
                    {edu.current && (
                      <span className="animate-ping-soft absolute h-3.5 w-3.5 rounded-full bg-violet-400/70" />
                    )}
                    <span
                      className={cn(
                        "relative grid h-7 w-7 place-items-center rounded-full border bg-[#0b0d16]",
                        edu.current
                          ? "border-violet-400/70 shadow-[0_0_18px_rgba(139,92,246,0.45)]"
                          : "border-white/15"
                      )}
                    >
                      <span
                        className={cn(
                          "h-2 w-2 rounded-full",
                          edu.current ? "bg-violet-300" : "bg-slate-400"
                        )}
                      />
                    </span>
                  </div>

                  <div
                    className={cn(
                      "group relative overflow-hidden rounded-3xl border p-6 transition-all duration-300 sm:p-7",
                      edu.current
                        ? "border-violet-400/25 bg-gradient-to-br from-violet-500/[0.08] via-white/[0.02] to-cyan-500/[0.03] hover:border-violet-400/40"
                        : "border-white/[0.08] bg-white/[0.02] hover:border-white/[0.16] hover:bg-white/[0.035]"
                    )}
                  >
                    <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                      <div className="max-w-2xl">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="rounded-full border border-white/[0.08] bg-black/25 px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                            {edu.period}
                          </span>
                          {edu.current && (
                            <span className="rounded-full bg-violet-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-violet-200">
                              Currently Pursuing
                            </span>
                          )}
                        </div>

                        <h3 className="mt-3 font-heading text-xl font-semibold text-white sm:text-2xl">
                          {edu.institution}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-slate-300">{edu.degree}</p>
                        <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-500">
                          <MapPin className="h-3 w-3" />
                          {edu.location}
                        </p>

                        <p className="mt-4 text-sm leading-relaxed text-slate-400">
                          {edu.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2">
                          {edu.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md bg-white/[0.04] px-2.5 py-1 text-[11px] text-slate-400 ring-1 ring-white/[0.06]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="w-full shrink-0 rounded-2xl border border-white/[0.08] bg-[#080a11]/70 p-5 md:w-44">
                        <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-wider text-slate-500">
                          <span>{edu.scoreLabel}</span>
                          <GraduationCap className="h-4 w-4 text-violet-300/70" />
                        </div>
                        <p className="mt-2 font-heading text-3xl font-bold tracking-tight text-white">
                          {edu.score}
                        </p>
                        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
                          <div
                            className={cn(
                              "h-full rounded-full",
                              edu.current
                                ? "bg-gradient-to-r from-violet-400 to-cyan-400"
                                : "bg-gradient-to-r from-indigo-400/80 to-slate-300/80"
                            )}
                            style={{ width: `${edu.maxPercent}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
