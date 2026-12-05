import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Skills } from "@/components/skills";
import { Projects } from "@/components/projects";
import { Education } from "@/components/education";
import { Certifications } from "@/components/certifications";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { siteConfig } from "@/data/portfolio";

export default function Home() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: "Information Science and Engineering Student & Web Developer",
    email: `mailto:${siteConfig.email}`,
    telephone: siteConfig.phone,
    url: "/",
    sameAs: [siteConfig.linkedin, ...(siteConfig.github ? [siteConfig.github] : [])],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "RNS Institute of Technology",
      address: "Bengaluru, Karnataka, India",
    },
    knowsAbout: [
      "React.js",
      "JavaScript",
      "Python",
      "HTML5",
      "CSS3",
      "Bootstrap",
      "Node.js",
      "Express.js",
      "MySQL",
      "SQLite",
      "Responsive Web Design",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <div className="noise-overlay" aria-hidden="true" />
      <Navbar />
      <main className="relative">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
