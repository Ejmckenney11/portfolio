# elijahmckenney.com

My portfolio site. It updates itself: a scheduled job pulls in my Substack posts and GitHub repos every 6 hours, checks each source's health, and rebuilds the site.

```
site.config.mjs ──► scripts/fetch-feeds.mjs ──► src/data/feed.json ──► Astro build ──► GitHub Pages
   (sources)         (fetch, normalize,            (one schema,          (static HTML)    (free hosting,
                      health checks)                with history)                          custom domain)
```

## Everyday editing

| I want to… | Edit this | Then |
|---|---|---|
| Add a forum, blog or feed | `site.config.mjs` → `sources` (set `enabled: true`) | Commit. It goes live in about 2 minutes. |
| Add an old post that has no feed | `site.config.mjs` → `manualItems` | Commit |
| Write or edit a case study | `src/data/projects.ts` | Commit |
| Hide a GitHub repo | `site.config.mjs` → GitHub source → `exclude` (add the repo name) | Commit |
| New repos | Nothing. Public repos appear under Projects on the next run. | |
| Edit About or the contact card | `src/pages/index.astro` | Commit |
| Edit the Resume tab | `src/data/resume.ts` (add `pdf: "/resume.pdf"` and put the file in `public/` for a download button) | Commit |
| Turn on visitor stats | `site.config.mjs` → `analytics.goatcounter` (see go-live step 5) | Commit |
| Refresh right now | GitHub → **Actions** → *Refresh feeds and deploy* → **Run workflow** | |
| Publish on Substack | Nothing. It shows up within 6 hours. | |

You can edit any file directly on github.com (open it, click the pencil, then commit). You don't need anything installed.

## How it works

- **`site.config.mjs`**: the list of sources. Each one has a `kind` (writing, code or forum), which controls the filter it appears under, and a `type` (rss, github or hackernews), which controls how it's fetched. Almost every platform offers RSS: Substack (`/feed`), Medium, dev.to, Reddit, YouTube.
- **`scripts/fetch-feeds.mjs`**: the ingestion step. It turns every source into the same item schema. Each source fails on its own: if one fails, the site keeps that source's last good items and marks it red in the **Feed health** table on `/activity/`. A successful fetch older than 30 hours is marked *stale*, which means the schedule itself has stopped.
- **`src/data/feed.json`**: the output. The workflow commits it after each run that changes something, so the git history doubles as a feed history.
- **`.github/workflows/deploy.yml`**: runs the pipeline on every push, every 6 hours, and on demand.
- **`src/pages/`**: the home page, `/work/<slug>/` case studies, `/activity/` (all writing, feed status, health table), `/resume/`, the `404` page and `sitemap.xml`.
- **`public/`**: `og.png` (the preview image LinkedIn and others show when the link is shared), icons, `robots.txt`, and `CNAME` (the custom domain).

## Local development (optional)

```bash
npm install
npm run feeds     # fetch real data
npm run dev       # http://localhost:4321
SAMPLE=1 npm run feeds   # fill unconfigured sources with labeled sample rows
```

## One-time setup

### 1. Put the code on GitHub
1. Create a new **public** repository at github.com/new, for example `portfolio`.
2. Upload this folder: **Add file → Upload files**, drag everything in (including the `.github` folder), and commit to `main`.
   - If you use git on the command line: `git init && git add . && git commit -m "Initial site" && git branch -M main && git remote add origin https://github.com/Ejmckenney11/portfolio.git && git push -u origin main`

### 2. Turn on GitHub Pages
1. Repository → **Settings → Pages** → under *Build and deployment*, set **Source** to **GitHub Actions**.
2. Go to the **Actions** tab. The first run starts on its own (or click **Run workflow**). When it turns green, the site is live at `https://ejmckenney11.github.io/portfolio/`.
3. **Settings → Pages → Custom domain**: enter `www.elijahmckenney.com` and click **Save**. Do this *before* changing DNS, so nobody else can claim the domain on GitHub.
4. Recommended: verify the domain under your GitHub profile → **Settings → Pages → Add a domain**. It gives you a TXT record to add in Wix, next to the records below.

### 3. Point the domain from Wix (the domain stays registered at Wix)
In Wix: **Domains → ⋯ next to elijahmckenney.com → Manage DNS Records**.

Before you edit anything, **screenshot the current records**.

| Type | Host | Value |
|---|---|---|
| A | (root / @) | `185.199.108.153` |
| A | (root / @) | `185.199.109.153` |
| A | (root / @) | `185.199.110.153` |
| A | (root / @) | `185.199.111.153` |
| CNAME | `www` | `ejmckenney11.github.io` |

Replace the existing Wix A record and `www` CNAME with these. Leave MX and TXT records alone (those handle email and verification). DNS changes can take up to 24 hours to spread.

If Wix won't let you edit the records while the domain is connected to your Wix site, first disconnect the domain from the site: **Domains → ⋯ → Disconnect from site** (the domain stays yours). Then edit the records.

### 4. Finish up
1. Back in **Settings → Pages**, once the certificate is ready, check **Enforce HTTPS**.
2. Check that both `elijahmckenney.com` and `www.elijahmckenney.com` load the new site.
3. After it has run well for a week or so, you can cancel the Wix **site** Premium plan. Keep the **domain** renewal active. Check in Wix that they're billed separately before you cancel.

### 5. Turn on visitor stats (5 minutes, free)
1. Sign up at goatcounter.com and choose a code, for example `elijahmckenney`.
2. In `site.config.mjs`, set `analytics = { goatcounter: "elijahmckenney" }` and commit.
3. Visit your site, then check your GoatCounter dashboard for the visit. It uses no cookies, so the site doesn't need a cookie banner.

### 6. Check the LinkedIn preview
Paste `https://www.elijahmckenney.com` into LinkedIn's Post Inspector (linkedin.com/post-inspector). It should show the purple-and-orange preview card. If it shows the old Wix card, click **Inspect** again to refresh LinkedIn's cache.

## Go-live checklist

- [ ] First GitHub Actions run is green, and the Feed health table on `/activity/` shows Substack and GitHub as **Live**.
- [ ] Custom domain saved in Settings → Pages *before* changing DNS.
- [ ] DNS records changed in Wix (screenshot the old ones first).
- [ ] HTTPS enforced, and both the bare domain and `www` load.
- [ ] Visitor stats on (step 5).
- [ ] LinkedIn preview checked (step 6).
- [ ] Update the website link on LinkedIn, GitHub and Substack profiles.
