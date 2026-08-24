# How to Use the Website and the CMS

This guide explains how the website works, which URLs to use, and how to add
and edit your content (projects, images, 3D models, site text) using the CMS.

---

## 1. The two URLs you need to know

| What | URL | Who can see it |
|---|---|---|
| **The website** (your portfolio) | `https://<your-project>.vercel.app` | Everyone |
| **The CMS** (where you edit content) | `https://<your-project>.vercel.app/keystatic` | Only you (you must sign in with your GitHub account) |

`<your-project>` is the name you choose when you deploy on Vercel (see
`DEPLOYMENT_GUIDE.md`). You can change it later in Vercel settings.

The website pages:

- `/` — homepage (intro, featured works, categories)
- `/works` — all your works in a grid, filterable by category
- `/works/<title>` — one work: gallery, description, spec sheet, 3D viewer,
  source-file download
- `/about` — your bio, skills, education, contact details
- `/contact` — contact info + a form that opens the visitor's email app

---

## 2. Logging into the CMS

1. Open `https://<your-project>.vercel.app/keystatic`
2. Click **Sign in with GitHub** — you will be asked to authorize the app.
3. You're in. Only people who can write to your GitHub repo can edit content.

> If the site isn't deployed yet, you can still use the CMS locally:
> `cd website` → `npm run dev` → open `http://localhost:3000/keystatic`
> (needs the 3 environment variables from `DEPLOYMENT_GUIDE.md`).

---

## 3. How publishing works (important)

Every change in the CMS is a **commit to your GitHub repository**:

```
You edit in the CMS → click "Commit changes" → saved to GitHub → Vercel
automatically rebuilds → your website updates (about 1–2 minutes)
```

You do NOT need to touch GitHub or Vercel after setup. The CMS does everything.

---

## 4. Adding a new work (project)

In the CMS sidebar:

1. Go to **Works → Create**.
2. Fill in:
   - **Title** — required. The URL (slug) is generated from it automatically.
   - **Category** — pick from your categories (or add one first, see §6).
   - **Year** — e.g. `2026`. Works are sorted newest first.
   - **Show on homepage** — check to feature this work on the homepage.
   - **Cover image** — the main image shown on cards and the work page.
     Leave empty to use the blueprint placeholder art.
   - **More images** — additional photos in the work gallery (optional).
   - **3D model (.glb)** — upload a 3D model to enable the interactive viewer
     (see §5 for how to make one).
   - **Source file (download)** — upload the original file (`.rvt`, `.dwg`,
     `.skp`, ...) so visitors can download it (optional).
   - **Description** — the write-up shown on the work page (optional).
   - **Add spec sheet details** — tick to reveal **Software**, **Role** and
     **Location** rows shown on the work page (optional).
3. Click **Commit changes** (top-right) to save and publish.

---

## 5. 3D models — what you need to know

- Browsers **cannot** open `.rvt`, `.dwg` or `.skp` files directly.
- You must convert your model to **`.glb`** first — free with **Blender**
  (blender.org): import your model, then *File → Export → glTF 2.0 (.glb)*.
- Upload that `.glb` in the CMS (Work → **3D model**).
- Keep files under GitHub's **100 MB** per-file limit.
- The original authoring file can still be uploaded separately as the
  downloadable **source file**.

---

## 6. Categories

In the CMS sidebar: **Categories → Create**.

- **Display name** — shown on cards and the filter on `/works`.
- **Icon** — pick one of the listed icons (Revit/BIM, Construction sets,
  Structural drawings, Renderings, Interior designs, Landscape, Plumbing &
  Electrical). You can't add new icons without code changes.
- The **slug** is generated from the name; leave it as-is.

You can rename/reorganize categories at any time — existing works keep
following their category.

---

## 7. Site settings (homepage text, about, contact info)

In the CMS sidebar: **Site → Site settings**.

- **Hero title / Hero subtitle** — the big headline on the homepage.
- **About / bio** — the text on the `/about` page.
- **Skills** — the skill chips on `/about`.
- **Education** — school, degree, period (shown on `/about`).
- **Email** — shown on about + contact pages, used by the contact form.
- **Location** — shown on about + contact pages.
- **Response time** — e.g. "Within 2 days", shown on the contact page.
- **Social links** — label + URL, shown in the footer and contact page.

All optional — leave blank to hide.

---

## 8. Editing or deleting existing content

- Edit any work/category: open it in the CMS, change fields, **Commit changes**.
- Delete: open the item → **Delete** button in the header → commit.
- There is no undo button, but everything is saved in GitHub history, so
  nothing is ever permanently lost. If you break something, restore the file
  from the repo's commit history on github.com.

---

## 9. Everyday workflow (once deployed)

1. Open `https://<your-project>.vercel.app/keystatic` in any browser.
2. Sign in with GitHub (first time only).
3. Add / edit works, images, models, site text.
4. Click **Commit changes**.
5. Wait ~1–2 minutes → your website updates.

That's it. Your PC doesn't need to be running — the CMS lives on the internet
with the website.