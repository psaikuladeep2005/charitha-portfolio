import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/portfolio";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

// After deploying to Vercel, set NEXT_PUBLIC_SITE_URL to your production domain
// (or update the fallback below) so Open Graph URLs resolve to your live site.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://charitha-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Parlapalli Charitha — Full-Stack & AI Web Developer",
    template: "%s | Parlapalli Charitha",
  },
  description: siteConfig.aboutShort,
  keywords: [
    "Parlapalli Charitha",
    "Charitha Parlapalli",
    "Full-Stack Developer",
    "Frontend Developer",
    "React Developer",
    "Information Science and Engineering",
    "RNSIT",
    "RNS Institute of Technology",
    "PRISM Faculty Appraisal",
    "Bengaluru Developer",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.linkedin }],
  creator: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    title: "Parlapalli Charitha — Full-Stack & AI Web Developer",
    description: siteConfig.aboutShort,
    siteName: "Parlapalli Charitha Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Parlapalli Charitha — Full-Stack & AI Web Developer",
    description: siteConfig.aboutShort,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#06070c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
