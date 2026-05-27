# CostIQ

Pilotage des coûts et détection des fuites pour entreprises camerounaises.

## Local development

```bash
npm install
cp .env.example .env.local
# Add ANTHROPIC_API_KEY to .env.local (for pitch email tool)
npm run dev
```

Open http://localhost:3000

## Deploy on Vercel

### Option A — Vercel Dashboard (recommended)

1. Push this project to GitHub (see below).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects **Next.js** — keep default settings:
   - **Framework Preset:** Next.js
   - **Build Command:** `next build`
   - **Output Directory:** (leave default)
4. Add **Environment Variable:**
   - Name: `ANTHROPIC_API_KEY`
   - Value: your Anthropic API key
   - Environments: Production, Preview, Development
5. Click **Deploy**.

### Option B — Vercel CLI

```bash
npm i -g vercel
vercel login
vercel
```

Follow prompts. Then add the env var:

```bash
vercel env add ANTHROPIC_API_KEY
```

Redeploy:

```bash
vercel --prod
```

## Deploy via GitHub → Vercel

Your code is committed locally on branch `main`. Finish these steps:

### Step 1 — Create the GitHub repo

1. Open **[github.com/new](https://github.com/new)**
2. **Repository name:** `costiq` (or any name you prefer)
3. Set **Public**
4. Do **not** add a README, `.gitignore`, or license (repo must stay empty)
5. Click **Create repository**

### Step 2 — Push your code

Replace `YOUR_USERNAME` with your GitHub username, then run:

```bash
cd "F:\Retainer Burn Tracker"
git remote add origin https://github.com/YOUR_USERNAME/costiq.git
git push -u origin main
```

If `origin` already exists:

```bash
git remote set-url origin https://github.com/YOUR_USERNAME/costiq.git
git push -u origin main
```

GitHub may ask you to sign in (browser or personal access token).

### Step 3 — Connect Vercel

1. Go to **[vercel.com/new](https://vercel.com/new)**
2. Click **Import** next to your `costiq` repository
3. Keep all default Next.js settings → **Deploy**
4. After the first deploy: **Settings → Environment Variables**
   - `ANTHROPIC_API_KEY` = your Anthropic API key
   - Apply to Production + Preview + Development
5. **Deployments → … → Redeploy** (so the API route picks up the env var)

Every `git push` to `main` will auto-deploy on Vercel.

## Routes

| URL | Description |
|-----|-------------|
| `/` | Landing page |
| `/app` | Dashboard |
| `/app/onboarding` | 4-step onboarding |
| `/app/tools/pitch-email` | Cold email generator |
