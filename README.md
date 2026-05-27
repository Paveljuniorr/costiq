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

## Push to GitHub (first time)

```bash
git init
git add .
git commit -m "Initial CostIQ release"
gh repo create costiq --public --source=. --push
```

Or create a repo on GitHub manually, then:

```bash
git remote add origin https://github.com/YOUR_USERNAME/costiq.git
git push -u origin main
```

## Routes

| URL | Description |
|-----|-------------|
| `/` | Landing page |
| `/app` | Dashboard |
| `/app/onboarding` | 4-step onboarding |
| `/app/tools/pitch-email` | Cold email generator |
