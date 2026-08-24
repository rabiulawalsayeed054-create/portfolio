# Deployment Guide — What YOU Need to Do

Everything below is **free** (GitHub free account, Vercel free plan, GitHub
OAuth app is free). Follow the steps in order. Most of them are one-time.

---

## Checklist

- [ ] **1. Edit the repo config** (one line)
- [ ] **2. Create a GitHub account** (if you don't have one)
- [ ] **3. Create the repository and push the project**
- [ ] **4. Create a GitHub OAuth App**
- [ ] **5. Deploy on Vercel**
- [ ] **6. Add the 3 environment variables in Vercel**
- [ ] **7. Test the CMS**
- [ ] **8. Optional: custom domain**

---

## 1. Edit the repo config (one line)

Open `website/keystatic.config.ts` in a text editor and find this near the top:

```ts
const REPO = "<YOUR_GITHUB_USERNAME>/portfolio";
```

Replace it with **your GitHub username** and the repo name you will create in
step 3. For example, if your username is `johnsmith` and you name the repo
`portfolio`:

```ts
const REPO = "johnsmith/portfolio";
```

Save the file. This is the only code change you need to make.

## 2. Create a GitHub account

If you don't have one: go to https://github.com → **Sign up** (free). No credit
card needed.

## 3. Create the repository and push the project

1. On github.com: **+** (top-right) → **New repository**.
2. Name it exactly as in step 1 (e.g. `portfolio`).
   - Public or private both work. Private is fine — the CMS uses your login.
3. **Do NOT** tick "Add a README" or any other option — the repo must be empty.
4. Click **Create repository**.
5. Then, from the project folder, push everything. Open a terminal in this
   folder and run:

   ```
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   npm run publish
   ```

   (If `git` isn't installed: https://git-scm.com/download/win, install it.)

## 4. Create a GitHub OAuth App

1. github.com → your profile picture (top-right) → **Settings** → scroll to
   **Developer settings** (bottom of left menu) → **OAuth Apps** → **New OAuth App**.
2. Fill in:
   - **Application name:** anything, e.g. `Portfolio CMS`
   - **Homepage URL:** `https://<your-project>.vercel.app` — see step 5 for
     the exact URL; you can come back and edit this later.
   - **Authorization callback URL:** `https://<your-project>.vercel.app/api/keystatic/github/oauth/callback`
3. Click **Register application**.
4. On the next page copy the **Client ID** and click **Generate a new client
   secret** → copy the **Client Secret**. Keep both — you'll paste them into
   Vercel in step 6.

> Tip: for testing the CMS on your own PC (`localhost`) you can create a second
> OAuth App with callback `http://localhost:3000/api/keystatic/github/oauth/callback`.

## 5. Deploy on Vercel

1. Create a Vercel account at https://vercel.com → **Sign up** → **Continue with
   GitHub** and authorize (free Hobby plan, no credit card).
2. Click **Add New → Project** → import the repository you just pushed.
3. In the project settings:
   - **Root Directory:** set it to `website`
   - **Framework Preset:** Next.js (auto-detected — leave it)
4. Click **Deploy**. After ~2 minutes your site is live at
   `https://<project-name>.vercel.app`.

## 6. Add the 3 environment variables in Vercel

In your Vercel project:

1. **Settings → Environment Variables** (or re-run the deploy wizard).
2. Add all three (see `website/.env.example` for what they mean):

   | Name | Value |
   |---|---|
   | `KEYSTATIC_GITHUB_CLIENT_ID` | Client ID from step 4 |
   | `KEYSTATIC_GITHUB_CLIENT_SECRET` | Client Secret from step 4 |
   | `KEYSTATIC_SECRET` | any random string, 32+ characters. Generate one at https://random.org/passwords or run `openssl rand -base64 32` |

3. Apply to **Production** (and Preview/Development too if you want).
4. **Deployments → Redeploy** to apply the variables.

## 7. Test the CMS

1. Open `https://<your-project>.vercel.app/keystatic`.
2. Click **Sign in with GitHub** → authorize.
3. Add a test work (see `USAGE_GUIDE.md` §4) → **Commit changes**.
4. Wait ~1–2 minutes → check the homepage. Done — you're live!

## 8. Optional: custom domain

- Buy a domain (e.g. from Namecheap/GoDaddy) → Vercel project → **Settings →
  Domains** → add it → follow the DNS instructions.
- Then add `NEXT_PUBLIC_SITE_URL` = `https://your-domain.com` in Vercel env
  vars so social-share links use your domain.

---

## After deployment: your normal workflow

1. Edit content at `https://<your-project>.vercel.app/keystatic` (any browser,
   your PC doesn't need to be on).
2. Click **Commit changes** in the CMS → GitHub commit → Vercel rebuilds →
   site updates in ~1–2 minutes.

Full usage instructions: **`USAGE_GUIDE.md`**.