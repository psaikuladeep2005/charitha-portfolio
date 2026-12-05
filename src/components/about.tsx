import {
  GraduationCap,
  Layers,
  LayoutDashboard,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { coreConcepts, highlights, siteConfig } from "@/data/portfolio";
import { SectionHeading } from "./ui/section-heading";
import { Reveal } from "./ui/reveal";
import { SpotlightCard } from "./ui/spotlight-card";

const iconMap = {
  sparkles: Sparkles,
  layout: LayoutDashboard,
  layers: Layers,
  shield: ShieldCheck,
};

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="01 · About Me"
          title={
            <>
              Turning ideas into{" "}
              <span className="text-gradient-subtle">reliable digital products.</span>
            </>
          }
          description="A quick look at who I am, what I build, and how I approach engineering problems."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {/* Main bio card */}
          <Reveal className="sm:col-span-2 lg:col-span-7" delay={0.05}>
            <SpotlightCard className="h-full p-7 sm:p-9">
              <div className="flex h-full flex-col justify-between gap-8">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-violet-300">
                    Profile
                  </span>
                  <p className="mt-4 text-lg leading-relaxed text-slate-200 sm:text-xl sm:leading-relaxed">
                    I&apos;m a final-year{" "}
                    <span className="font-semibold text-white">
                      Information Science and Engineering
                    </span>{" "}
                    student with a strong foundation in web development and programming.
                  </p>
                  <p className="mt-4 text-[15px] leading-relaxed text-slate-400">
                    Skilled in HTML, CSS, JavaScript, React.js, Python, and SQL, with hands-on
                    experience building responsive web applications and AI-integrated projects.
                    I&apos;m familiar with backend development, database management, and SDLC
                    concepts — passionate about crafting user-friendly, scalable web applications
                    while continuously sharpening my full-stack skills.
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2">
                    {coreConcepts.map((concept) => (
                      <span
                        key={concept}
                        className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-xs text-slate-300 transition-colors hover:border-violet-400/30 hover:text-white"
                      >
                        {concept}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.07] pt-5 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-violet-300" />
                      {siteConfig.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <GraduationCap className="h-3.5 w-3.5 text-cyan-300" />
                      RNS Institute of Technology · Class of 2027
                    </span>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Currently card */}
          <Reveal className="sm:col-span-2 lg:col-span-5" delay={0.12}>
            <SpotlightCard
              spotlightColor="cyan"
              className="relative h-full overflow-hidden p-7 sm:p-8 [&>div]:flex [&>div]:flex-col"
            >
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet-500/15 blur-3xl" />
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-300">
                  Currently
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/10 px-2.5 py-1 text-[11px] font-medium text-violet-200">
                  Final Year
                </span>
              </div>

              <div className="mt-6 flex items-start gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-violet-500/25 to-cyan-500/15 text-violet-200 ring-1 ring-white/10">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-semibold leading-snug text-white">
                    B.E. Information Science &amp; Engineering
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    RNS Institute of Technology, Bengaluru
                  </p>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/[0.07] bg-black/20 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    CGPA
                  </p>
                  <p className="mt-1 font-heading text-2xl font-bold text-white">
                    9.08<span className="text-sm font-medium text-slate-500"> / 10</span>
                  </p>
                </div>
                <div className="rounded-2xl border border-white/[0.07] bg-black/20 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    Graduating
                  </p>
                  <p className="mt-1 font-heading text-2xl font-bold text-white">2027</p>
                </div>
              </div>

              <div className="mt-6">
                <div className="mb-2 flex justify-between font-mono text-[11px] text-slate-400">
                  <span>2023</span>
                  <span className="text-violet-300">Final Year</span>
                  <span>2027</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                  <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-violet-500 via-indigo-400 to-cyan-400" />
                </div>
              </div>

              <div className="mt-auto space-y-2.5 border-t border-white/[0.07] pt-5 text-xs text-slate-400">
                <div className="flex items-center justify-between gap-3">
                  <span>Class XII · BIEAP (MPC)</span>
                  <span className="font-semibold text-slate-200">93%</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span>Jawahar Navodaya Vidyalaya · CBSE X</span>
                  <span className="font-semibold text-slate-200">89%</span>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* 4 highlight cards */}
          {highlights.map((item, idx) => {
            const Icon = iconMap[item.icon];
            return (
              <Reveal key={item.title} className="lg:col-span-3" delay={0.05 * idx}>
                <SpotlightCard className="h-full p-6">
                  <div className="grid h-10 w-10 place-items-center rounded-xl border border-white/[0.08] bg-gradient-to-br from-violet-500/15 to-cyan-500/10 text-violet-300 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-heading text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.description}</p>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
