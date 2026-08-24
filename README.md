# Portfolio Website + CMS

A portfolio website (Next.js + TypeScript + Keystatic) for showing building-design
works — images and 3D models — with a built-in content-management panel.

**Total cost: $0** — free GitHub account, free Vercel hosting, free GitHub OAuth.

## What's in this project

One Next.js app in `website/`:

- **Public website** — `/`, `/works`, `/works/[slug]`, `/about`, `/contact`.
- **CMS (admin panel)** — Keystatic at `/keystatic`, protected by GitHub login.
  Edits you make in the CMS are committed to the GitHub repo automatically,
  which triggers Vercel to rebuild and publish the site.

Content lives in the repo as YAML files (`website/content/`) plus uploaded
images/models in `website/public/`. Everything is versioned in Git.

## Quick start (local development)

```bash
cd website
npm install
npm run dev
```

- Website: `http://localhost:3000`
- CMS: `http://localhost:3000/keystatic` (requires the env vars below to sign in)

## First-time setup (one time only)

Full step-by-step instructions in **`DEPLOYMENT_GUIDE.md`**. In short:

1. Edit `website/keystatic.config.ts` — replace `<YOUR_GITHUB_USERNAME>/portfolio`
   with your GitHub username and repo name.
2. Create the repo on GitHub, push with `npm run publish` (run from this folder).
3. Create a GitHub OAuth App and note its Client ID + Client Secret.
4. Import the repo into [Vercel](https://vercel.com/new) with **Root Directory = `website`**.
5. Add 3 environment variables in Vercel (see `website/.env.example`).
6. Deploy. CMS is now live at `https://<your-project>.vercel.app/keystatic`.

## How to use the site and CMS

See **`USAGE_GUIDE.md`** — how to log in, add works, upload images / 3D models,
edit site settings, and publish.

## Project layout

```
website/                  Next.js app (site + CMS)
  content/                YAML content edited by the CMS (committed to git)
  public/                 uploaded images/models (committed to git)
  src/app/                pages — (site) routes + /keystatic admin
  keystatic.config.ts     CMS schema + GitHub repo config (edit the placeholder!)
  .env.example            template for the required environment variables
DEPLOYMENT_GUIDE.md       what YOU need to do to put the site online
USAGE_GUIDE.md            how to run the site and edit content afterwards
```

## Notes

- 3D models must be `.glb` files (RVT/DWG/SKP can't render in browsers).
  Convert with Blender (free), then upload via the CMS.
- Keep uploaded files under GitHub's 100 MB per-file limit.
- Optional custom domain: buy one, add it in Vercel, set `NEXT_PUBLIC_SITE_URL`
  to your domain.