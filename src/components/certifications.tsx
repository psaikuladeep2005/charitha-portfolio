import { ArrowUpRight, Award, Check } from "lucide-react";
import { certifications } from "@/data/portfolio";
import { SectionHeading } from "./ui/section-heading";
import { Reveal } from "./ui/reveal";
import { SpotlightCard } from "./ui/spotlight-card";
import { TechIcon } from "./ui/tech-icons";

export function Certifications() {
  return (
    <section id="certifications" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="05 · Certifications"
          title={
            <>
              Validated foundations,{" "}
              <span className="text-gradient-subtle">applied in projects.</span>
            </>
          }
          description="Structured coursework strengthening my core programming, responsive design, and database fundamentals."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {certifications.map((cert, idx) => (
            <Reveal key={cert.title} delay={idx * 0.08}>
              <SpotlightCard className="flex h-full flex-col p-7">
                <div className="flex items-center justify-between">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/[0.04] p-2 ring-1 ring-white/[0.08]">
                    <TechIcon name={cert.icon} className="h-7 w-7" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/20 bg-violet-500/10 px-2.5 py-1 text-[11px] font-medium text-violet-200">
                    <Award className="h-3 w-3" />
                    Certified
                  </span>
                </div>

                <h3 className="mt-6 font-heading text-xl font-semibold leading-snug text-white">
                  {cert.title}
                </h3>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {cert.keySkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-cyan-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-400">{cert.description}</p>

                <ul className="mt-5 flex-1 space-y-2 border-t border-white/[0.07] pt-5">
                  {cert.takeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-[13px] text-slate-300">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      {point}
                    </li>
                  ))}
                </ul>

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300 transition-colors hover:text-white"
                  >
                    View Credential
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
