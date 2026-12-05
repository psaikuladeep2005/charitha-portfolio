# How to Deploy This Portfolio on Vercel (Step-by-Step)

This site is 100% static-prerendered Next.js — it deploys on Vercel's **free Hobby plan** with **zero environment variables, databases, or paid APIs required**.

Before deploying, you only need:
1. A free **[GitHub](https://github.com)** account
2. A free **[Vercel](https://vercel.com)** account (choose **"Continue with GitHub"** when signing up)
3. **Node.js 20.9+** and **Git** installed on your computer

---

## Step 0 — Run It on Your Computer First

Download/copy the `charitha-portfolio` folder to your machine, open a terminal inside it, and run:

```bash
npm install
npm run dev
```

Open **http://localhost:3000** in your browser. Press `Ctrl + C` in the terminal when you're done checking.

Optional but recommended — verify the production build passes before pushing:

```bash
npm run lint
npm run build
```

---

## Method A — Deploy via GitHub + Vercel Dashboard (Recommended)

This method gives you **automatic deployments**: every time you `git push` to GitHub, Vercel rebuilds and updates your live site automatically.

### 1. Create an empty GitHub repository

1. Go to **https://github.com/new**
2. Repository name: `charitha-portfolio` (or `portfolio`)
3. Choose **Public** (or **Private** — Vercel works with both)
4. **Do NOT** check "Add a README file", `.gitignore`, or license (the project already has them)
5. Click **Create repository**

### 2. Push the project to GitHub

In your terminal, inside the `charitha-portfolio` folder, run these commands one by one:

```bash
# Initialize git (safe even if git was already initialized)
git init

# Set your git identity if you haven't before (use your GitHub email)
git config user.name "Parlapalli Charitha"
git config user.email "1rn23is147charitha@gmail.com"

# Stage and commit all project files
git add .
git commit -m "Build premium Next.js portfolio"

# Rename branch to main and connect your GitHub repo
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/charitha-portfolio.git

# Push to GitHub
git push -u origin main
```

> Replace `YOUR_GITHUB_USERNAME` with your actual GitHub username. If `git remote add origin` says a remote already exists, run `git remote set-url origin https://github.com/YOUR_GITHUB_USERNAME/charitha-portfolio.git` instead.

Refresh your GitHub repository page — you should see `package.json`, `src/`, `public/`, etc. at the **top level** of the repository.

### 3. Import the repository into Vercel

1. Go to **https://vercel.com/dashboard**
2. Click **Add New… → Project**
3. Under **Import Git Repository**, find `charitha-portfolio` and click **Import**
   - If it doesn't appear, click **Adjust GitHub App Permissions** and grant Vercel access to the repository.

### 4. Configure project settings

Vercel auto-detects Next.js. Check these values:

| Setting | Value |
| --- | --- |
| **Framework Preset** | `Next.js` (auto-detected) |
| **Root Directory** | `./` — leave as default **if** `package.json` is at the top of your repo. If you pushed a parent folder and `package.json` is inside `charitha-portfolio/`, click **Edit** and select `charitha-portfolio`. |
| **Build Command** | `next build` (default) |
| **Output Directory** | Leave default (do not change) |
| **Install Command** | `npm install` (default) |
| **Environment Variables** | None required for first deploy (see Step 6 after deploy) |

Click **Deploy**. The first build usually takes **1–2 minutes**.

### 5. Your site is live! 🎉

Vercel gives you a production URL like:

```
https://charitha-portfolio.vercel.app
```

Verify these on the live URL:
- Home page animations, project previews, and **View Case Study** modals
- **Resume** page at `/resume` and **Download Resume** PDF button
- Email, phone, and LinkedIn buttons in Contact
- Mobile layout (open browser DevTools → toggle device toolbar, or check on your phone)

### 6. Set your production URL for SEO / link previews (Recommended)

So social link previews and `sitemap.xml` point to your real Vercel domain instead of the placeholder:

1. In Vercel, open your project → **Settings → Environment Variables**
2. Add:
   - **Name:** `NEXT_PUBLIC_SITE_URL`
   - **Value:** `https://your-actual-project.vercel.app` (no trailing slash)
   - **Environments:** Production, Preview, Development
3. Click **Save**
4. Go to **Deployments** → click `⋯` on the latest deployment → **Redeploy**

(Alternatively, set this in a local `.env.local` file for local development — copy `.env.example`.)

### 7. Updating your site later

Edit `src/data/portfolio.ts` (or replace images / resume PDF), then run:

```bash
git add .
git commit -m "Update portfolio content"
git push
```

Vercel automatically builds and publishes the update in ~1 minute. Pull requests and non-`main` branches automatically get their own **Preview URLs**.

---

## Method B — Deploy with the Vercel CLI (No GitHub Required)

If you prefer deploying directly from your terminal:

```bash
# 1. Install the Vercel CLI globally
npm install -g vercel

# 2. Log in (opens browser authentication)
vercel login

# 3. From inside the charitha-portfolio folder, link & preview-deploy
vercel
```

Answer the prompts:
- **Set up and deploy?** → `Y`
- **Which scope?** → your personal account
- **Link to existing project?** → `N`
- **Project name?** → `charitha-portfolio`
- **In which directory is your code located?** → `./` (press Enter)
- **Modify settings?** → `N` (Next.js defaults are auto-detected)

When ready to publish to your production domain:

```bash
vercel --prod
```

> Note: `vercel` creates a `.vercel/` folder locally. It is already ignored by `.gitignore` — never commit it.

---

## Optional — Add a Custom Domain

1. Buy a domain (e.g. `charitha.dev`, `charithap.com`) from Vercel Domains, Namecheap, GoDaddy, Cloudflare, etc.
2. In Vercel → your project → **Settings → Domains**, enter your domain.
3. Vercel shows the exact DNS records to add at your registrar:
   - Apex/root domain (`example.com`): `A` record → `76.76.21.21`
   - `www.example.com`: `CNAME` record → `cname.vercel-dns.com`
4. Once DNS propagates (usually 5–30 minutes), Vercel provisions **free HTTPS automatically**.
5. Update `NEXT_PUBLIC_SITE_URL` to `https://yourdomain.com` and redeploy.

---

## Troubleshooting

| Problem | Fix |
| --- | --- |
| **Build fails: `Couldn't find package.json`** | Your **Root Directory** in Vercel is wrong. Go to **Settings → General → Root Directory** and set it to the folder that contains `package.json` (`.` if it's at the repo top level, otherwise `charitha-portfolio`). |
| **Old Node.js version error** | `package.json` specifies `"node": ">=20.9.0"`. In **Settings → General → Node.js Version**, select **20.x** or **22.x**. |
| **Changes to `NEXT_PUBLIC_SITE_URL` don't show up** | `NEXT_PUBLIC_*` variables are inlined at **build time**. After adding/changing one, trigger **Redeploy** from the Deployments tab. |
| **Contact form doesn't store messages in a dashboard** | By design — it opens the visitor's email app with a pre-filled message to `1rn23is147charitha@gmail.com`, so you don't need a backend or API keys. If you later want form submissions inside a dashboard/email inbox, integrate [Formspree](https://formspree.io), [Web3Forms](https://web3forms.com), or [Resend](https://resend.com) via a Next.js Route Handler. |
| **LinkedIn preview still shows old card** | LinkedIn caches link previews. After redeploying, paste your URL into [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) to refresh its cache. |
