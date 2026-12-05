import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { navLinks, siteConfig } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./ui/tech-icons";
import { CurrentYear } from "./ui/current-year";

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.07] py-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
          <div>
            <Link href="#top" className="inline-flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500 font-heading text-xs font-bold text-white">
                {siteConfig.monogram}
              </span>
              <span className="font-heading text-base font-semibold text-white">
                {siteConfig.name}
              </span>
            </Link>
            <p className="mt-2 max-w-xs text-xs leading-relaxed text-slate-500">
              Final-year ISE student crafting responsive web apps and AI-integrated experiences.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-slate-400">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="transition-colors hover:text-white">
                {link.label}
              </Link>
            ))}
            <Link href="/resume" className="transition-colors hover:text-white">
              Resume
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`mailto:${siteConfig.email}`}
              aria-label="Email"
              className="grid h-9 w-9 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.02] text-slate-400 transition-colors hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="grid h-9 w-9 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.02] text-slate-400 transition-colors hover:text-white"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            {siteConfig.github && (
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="grid h-9 w-9 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.02] text-slate-400 transition-colors hover:text-white"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
            )}
            <Link
              href="#top"
              aria-label="Back to top"
              className="ml-1 grid h-9 w-9 place-items-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-200 transition-all hover:bg-violet-500/20 hover:text-white"
            >
              <ArrowUp className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-6 text-[11px] text-slate-500 sm:flex-row">
          <p>
            © <CurrentYear /> {siteConfig.name}. All rights reserved.
          </p>
          <p className="font-mono">
            Built with <span className="text-slate-300">Next.js</span> ·{" "}
            <span className="text-slate-300">Tailwind CSS</span> ·{" "}
            <span className="text-slate-300">Motion</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
