import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, Mail, MapPin, Phone } from "lucide-react";
import {
  certifications,
  education,
  projects,
  siteConfig,
  skillCategories,
} from "@/data/portfolio";
import { LinkedinIcon } from "@/components/ui/tech-icons";
import { PrintButton } from "./print-button";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${siteConfig.name} — Information Science and Engineering student at RNSIT, Bengaluru.`,
};

export default function ResumePage() {
  return (
    <div className="resume-page min-h-screen bg-[#06070c] pb-16 pt-6 text-slate-200">
      {/* Action bar — hidden in print */}
      <div className="print-hidden mx-auto flex max-w-[860px] flex-wrap items-center justify-between gap-3 px-5 pb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>
        <div className="flex flex-wrap items-center gap-2.5">
          <PrintButton />
          <a
            href={siteConfig.resumePdf}
            download="Parlapalli_Charitha_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-violet-600/25 transition-all hover:brightness-110"
          >
            <Download className="h-3.5 w-3.5" />
            Download PDF
          </a>
        </div>
      </div>

      {/* A4 sheet */}
      <article className="resume-sheet mx-auto max-w-[860px] rounded-2xl bg-white px-8 py-10 text-slate-800 shadow-2xl shadow-black/50 sm:px-12 sm:py-12">
        {/* Header */}
        <header className="border-b border-slate-200 pb-5">
          <h1 className="font-heading text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {siteConfig.name}
          </h1>
          <p className="mt-1 text-sm font-medium text-violet-700">
            Information Science &amp; Engineering · Full-Stack &amp; AI Web Development
          </p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-slate-600">
            <a href={`mailto:${siteConfig.email}`} className="inline-flex items-center gap-1.5 hover:text-violet-700">
              <Mail className="h-3.5 w-3.5" />
              {siteConfig.email}
            </a>
            <a href={siteConfig.phoneHref} className="inline-flex items-center gap-1.5 hover:text-violet-700">
              <Phone className="h-3.5 w-3.5" />
              {siteConfig.phone}
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-violet-700 hover:underline"
            >
              <LinkedinIcon className="h-3.5 w-3.5" />
              {siteConfig.linkedinDisplay}
            </a>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              Bengaluru, Karnataka, India
            </span>
          </div>
        </header>

        {/* Summary */}
        <section className="mt-6">
          <h2 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-violet-700">
            Summary
          </h2>
          <p className="mt-2 text-[13px] leading-relaxed text-slate-700">{siteConfig.about}</p>
        </section>

        {/* Skills */}
        <section className="mt-6">
          <h2 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-violet-700">
            Technical Skills
          </h2>
          <div className="mt-2 space-y-1 text-[13px] leading-relaxed text-slate-700">
            {skillCategories.map((cat) => (
              <p key={cat.title}>
                <span className="font-semibold text-slate-900">{cat.title}: </span>
                {cat.skills.map((s) => (s.level ? `${s.name} (${s.level})` : s.name)).join(", ")}
              </p>
            ))}
            <p>
              <span className="font-semibold text-slate-900">Concepts: </span>
              Responsive Web Design, Role-Based Access Control, Database Management, SDLC
            </p>
          </div>
        </section>

        {/* Projects */}
        <section className="mt-6">
          <h2 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-violet-700">
            Projects
          </h2>
          <div className="mt-2 space-y-4">
            {projects.map((project) => (
              <div key={project.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[13.5px] font-bold text-slate-900">{project.name}</h3>
                  <span className="text-xs italic text-slate-500">{project.tech.slice(0, 4).join(", ")}</span>
                </div>
                <ul className="mt-1 list-disc space-y-1 pl-4 text-[13px] leading-relaxed text-slate-700">
                  {project.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mt-6">
          <h2 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-violet-700">
            Education
          </h2>
          <div className="mt-2 space-y-3">
            {education.map((edu) => (
              <div key={edu.institution} className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-[13.5px] font-bold text-slate-900">{edu.institution}</h3>
                  <p className="text-xs text-slate-600">
                    {edu.degree} · {edu.location}
                  </p>
                </div>
                <div className="text-right text-xs">
                  <p className="font-semibold text-slate-900">{edu.period}</p>
                  <p className="font-semibold text-violet-700">
                    {edu.scoreLabel}: {edu.score}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section className="mt-6">
          <h2 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-violet-700">
            Certifications
          </h2>
          <div className="mt-2 space-y-2.5">
            {certifications.map((cert) => (
              <div key={cert.title}>
                <h3 className="text-[13px] font-bold text-slate-900">
                  {cert.title}{" "}
                  <span className="font-medium text-violet-700">({cert.keySkills.join(", ")})</span>
                </h3>
                <p className="text-[12.5px] leading-relaxed text-slate-700">{cert.description}</p>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
