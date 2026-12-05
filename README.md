# Parlapalli Charitha — Portfolio Website

A modern, premium dark-mode portfolio for **Parlapalli Charitha**, final-year Information Science & Engineering student at **RNS Institute of Technology, Bengaluru** (Class of 2027).

Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Motion**.

---

## ✨ Features

- **Premium obsidian UI** — glassmorphism cards, mouse-tracking spotlight hovers, subtle aurora gradients, film-grain overlay, and gradient typography (`Space Grotesk` + `Inter` + `JetBrains Mono`, self-hosted via `next/font`).
- **Interactive Hero** — typewriter role rotation, 3D-tilt code profile card with animated conic border, floating academic/project badges, and animated stat counters.
- **Sticky Glass Navbar** — scroll-progress bar, scroll-spy active pill (`layoutId`), and animated mobile drawer with blurred backdrop.
- **Skills Section** — infinite tech marquee (pauses on hover) + categorized bento cards with custom brand SVG icons.
- **Featured Projects** — browser-framed previews for **PRISM** and **Sunrise Avenue**, plus accessible **Case Study modals** (Escape / backdrop click to close) detailing architecture, workflows, and outcomes.
- **Education Timeline** — glowing vertical timeline with score bars (CGPA 9.08, XII 93%, X 89%).
- **Certifications** — Python, Responsive Websites (Bootstrap/Flexbox), and Databases (MySQL) with key takeaways.
- **Contact Section** — one-click copy for email & phone, direct LinkedIn link, and a zero-backend message composer (opens the visitor's email client pre-addressed — no API keys or database needed).
- **Real Resume Support** — downloadable 1-page ATS-friendly PDF at `/Parlapalli_Charitha_Resume.pdf` AND a print-optimized web resume at `/resume` (fits 1 A4 page when printed/saved as PDF).
- **SEO & Accessibility** — `Person` JSON-LD structured data, Open Graph + Twitter share card (`src/app/opengraph-image.png`), `sitemap.xml`, `robots.txt`, custom favicon & 404 page, keyboard-accessible dialogs, and `prefers-reduced-motion` support.
- **100% Static Prerendering** — every route builds as static content for fast global delivery on Vercel's free Hobby plan.

---

## 🚀 Getting Started Locally

Requirements: **Node.js 20.9+** and **npm 10+**.

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
# Open http://localhost:3000

# 3. Lint & verify production build
npm run lint
npm run build
npm start
```

---

## 🛠️ Customizing Content (One File!)

Almost all text, links, skills, projects, education, and certifications live in a single file:

```
src/data/portfolio.ts
```

| What to update | Where in `src/data/portfolio.ts` |
| --- | --- |
| Name, email, phone, LinkedIn, availability | `siteConfig` |
| GitHub profile icon (currently hidden) | `siteConfig.github = "https://github.com/yourusername"` |
| Skills & categories | `skillCategories`, `marqueeSkills`, `coreConcepts` |
| Project GitHub / Live Demo buttons | `projects[].githubUrl` and `projects[].liveUrl` (buttons appear automatically once filled) |
| Education entries & scores | `education` |
| Certification credential links | `certifications[].credentialUrl` |

### Replacing project preview images with real screenshots

The images in `public/images/` (`prism-preview.png` and `sunrise-preview.png`) are **representative concept UI mockups** generated to match each project's design direction.

To use real screenshots of your apps:

1. Save your real screenshots over `public/images/prism-preview.png` and `public/images/sunrise-preview.png` (16:10 aspect ratio works best, e.g. `1600×1000`).
2. In `src/components/projects.tsx`, remove the `"Concept UI preview"` badge and the concept-image footnote in `ProjectModal`.

### Regenerating the PDF resume

`scripts/generate_resume.py` generates `public/Parlapalli_Charitha_Resume.pdf` using ReportLab:

```bash
pip install reportlab
npm run generate:resume
```

### Regenerating the social share (Open Graph) image

Edit `scripts/og-template.html`, then run:

```bash
npm install -D playwright && npx playwright install chromium
npm run generate:og
```

---

## 📁 Project Structure

```text
charitha-portfolio/
├── public/
│   ├── images/                       # Project preview images
│   └── Parlapalli_Charitha_Resume.pdf
├── scripts/
│   ├── fonts/                        # OFL fonts for OG image rendering
│   ├── generate_og_image.mjs         # OG image renderer (Playwright)
│   ├── generate_resume.py            # PDF resume generator (ReportLab)
│   └── og-template.html              # OG card HTML template
├── src/
│   ├── app/
│   │   ├── resume/                   # Web + print-friendly resume route
│   │   ├── globals.css               # Tailwind v4 theme, animations, print CSS
│   │   ├── icon.svg                  # PC monogram favicon
│   │   ├── layout.tsx                # Fonts, SEO metadata, viewport
│   │   ├── not-found.tsx             # Themed 404 page
│   │   ├── opengraph-image.png       # 1200x630 social share image
│   │   ├── page.tsx                  # Main portfolio + JSON-LD
│   │   ├── robots.ts                 # /robots.txt
│   │   └── sitemap.ts                # /sitemap.xml
│   ├── components/
│   │   ├── ui/                       # Reveal, counters, spotlight, icons, headings
│   │   ├── navbar.tsx
│   │   ├── hero.tsx
│   │   ├── about.tsx
│   │   ├── skills.tsx
│   │   ├── projects.tsx
│   │   ├── education.tsx
│   │   ├── certifications.tsx
│   │   ├── contact.tsx
│   │   └── footer.tsx
│   ├── data/
│   │   └── portfolio.ts              # ⭐ Single source of truth for content
│   └── lib/
│       └── utils.ts                  # cn() class helper
├── .env.example
└── DEPLOYMENT_GUIDE.md               # Step-by-step Vercel deployment guide
```

---

## ☁️ Deploying to Vercel

See **[DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)** for the complete beginner-friendly walkthrough (GitHub + Vercel dashboard method, Vercel CLI method, environment variables, custom domains, and troubleshooting).

Short version: push this folder to GitHub → **vercel.com → Add New → Project → Import** → keep the auto-detected Next.js defaults → **Deploy**. No environment variables or paid services are required.
# charitha-portfolio
