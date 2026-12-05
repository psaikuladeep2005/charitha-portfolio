import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden px-6">
      <div className="bg-grid mask-radial-hero pointer-events-none absolute inset-0 -z-10" />
      <div className="pointer-events-none absolute h-80 w-80 rounded-full bg-violet-600/20 blur-[120px]" />
      <div className="text-center">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-violet-300">Error 404</p>
        <h1 className="mt-4 font-heading text-6xl font-bold tracking-tight text-white sm:text-7xl">
          Page <span className="text-gradient">not found.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-slate-400">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved. Let&apos;s get
          you back to the portfolio.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#08090f] transition-colors hover:bg-violet-100"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </main>
  );
}
