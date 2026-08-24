# TO DO — Deploy this website (owner checklist)

Follow **`DEPLOYMENT_GUIDE.md`** step by step. Quick checklist:

- [ ] 1. Edit `website/keystatic.config.ts` → replace `<YOUR_GITHUB_USERNAME>/portfolio` with your GitHub username + repo name
- [ ] 2. Create your GitHub account (free)
- [ ] 3. Create the repo (empty, name matching step 1) and push:
      `git remote add origin https://github.com/<you>/<repo>.git` then `npm run publish`
- [ ] 4. Create a GitHub OAuth App (callback = your Vercel URL + `/api/keystatic/github/oauth/callback`) → copy Client ID + Client Secret
- [ ] 5. Import the repo into Vercel → **Root Directory = `website`** → Deploy
- [ ] 6. Add the 3 env vars in Vercel (`KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`)
- [ ] 7. Test: sign in at `<your-site>.vercel.app/keystatic`, add a work, Commit changes, watch it go live
- [ ] 8. Optional: custom domain

Once deployed, use **`USAGE_GUIDE.md`** to add your real works, images and 3D models.