import { marqueeSkills, skillCategories } from "@/data/portfolio";
import { SectionHeading } from "./ui/section-heading";
import { Reveal } from "./ui/reveal";
import { SpotlightCard } from "./ui/spotlight-card";
import { TechIcon } from "./ui/tech-icons";
import { cn } from "@/lib/utils";

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-24 sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-indigo-600/[0.07] blur-[140px]" />

      {/* Infinite marquee */}
      <div className="marquee-paused mask-fade-x relative mb-20 overflow-hidden border-y border-white/[0.06] bg-white/[0.015] py-4">
        <div className="animate-marquee flex w-max items-center gap-8 pr-8">
          {[...marqueeSkills, ...marqueeSkills].map((skill, i) => (
            <span
              key={`${skill}-${i}`}
              aria-hidden={i >= marqueeSkills.length}
              className="flex items-center gap-8 font-mono text-xs uppercase tracking-[0.2em] text-slate-400"
            >
              {skill}
              <span className="h-1 w-1 rounded-full bg-violet-400/70" />
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="02 · Technical Skills"
          title={
            <>
              A toolkit built for{" "}
              <span className="text-gradient-subtle">modern full-stack web.</span>
            </>
          }
          description="Languages, frameworks, and databases I use to design responsive interfaces, backend workflows, and data-driven applications."
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {skillCategories.map((category, idx) => (
            <Reveal
              key={category.title}
              delay={idx * 0.06}
              className={cn(
                "lg:col-span-6",
                idx === 0 && "lg:col-span-5",
                idx === 1 && "lg:col-span-7",
                idx === 2 && "lg:col-span-5",
                idx === 3 && "lg:col-span-7"
              )}
            >
              <SpotlightCard className="h-full p-6 sm:p-7">
                <div
                  className={cn(
                    "pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b opacity-70",
                    category.accent
                  )}
                />
                <div className="relative">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-white">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-400">{category.subtitle}</p>
                    </div>
                    <span className="font-mono text-xs text-slate-600">
                      0{idx + 1}
                    </span>
                  </div>

                  <div
                    className={cn(
                      "mt-6 grid grid-cols-1 gap-3",
                      category.skills.length > 2 ? "sm:grid-cols-2" : "grid-cols-1"
                    )}
                  >
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="flex items-center gap-3.5 rounded-2xl border border-white/[0.07] bg-[#080a11]/70 px-4 py-3.5 transition-all duration-300 hover:border-white/[0.16] hover:bg-white/[0.04]"
                      >
                        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/[0.04] p-1.5 ring-1 ring-white/[0.06]">
                          <TechIcon name={skill.icon} className="h-6 w-6" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-slate-100">
                            {skill.name}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            {skill.level ? `${skill.level} proficiency` : "Core skill"}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
