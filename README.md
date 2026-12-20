# Priyank Creates — Digital Skills Marketplace

Official marketplace website for **Priyank Creates** (`@priyankcreates.io`) featuring three AI-powered video creation skills:
1. Mythology Reel Skill (`/skills/mythology-reel-creation`)
2. Blender Story Shorts Skill (`/skills/blender-story-shorts`)
3. Stickman Animated Video Skill (`/skills/faceless-shorts`)

Architecture:
- **Source Code**: GitHub
- **Frontend Hosting**: Cloudflare Pages (`npm run build` → `dist`)
- **Database, Storage & Admin**: Supabase (`public.skills`, `media` Storage bucket, `/admin` dashboard)

---

## 1. Local Development

```powershell
npm.cmd install
Copy-Item .env.example .env.local
# Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in .env.local
npm.cmd run dev
```

Production build:
```powershell
npm.cmd run build
```

> Without `.env.local`, the site still runs in **Local Fallback Mode** using `src/data/products.ts` and `public/`.

---

## 2. Supabase Setup (Database + Storage + Admin Login)

1. Create a project on **Supabase** (choose **Mumbai `ap-south-1`** region for lowest latency in India).
2. Open **SQL Editor → New Query**, paste the full contents of [`supabase/setup.sql`](supabase/setup.sql), and click **Run**.
   - Creates `public.skills` (with RLS: public read, admin-only write)
   - Creates `public.admin_emails` (pre-seeded with `priyankchandel2014@gmail.com`)
   - Creates public Storage bucket `media` (with RLS: public read, admin-only upload/update/delete)
   - Seeds the 3 default digital skills
3. Create your Admin user:
   - Go to **Authentication → Users → Add user → Create new user**
   - Enter `priyankchandel2014@gmail.com` (or your admin email — make sure it is also in `public.admin_emails`), set a strong password, and check **Auto Confirm User**.
   - Go to **Authentication → Sign In / Providers** and turn **Allow new users to sign up** **OFF** so no stranger can create an account.
4. (Optional, Recommended) Upload your existing videos & posters to Supabase Storage CDN in one command:
   ```powershell
   $env:SUPABASE_URL="https://YOUR_PROJECT_REF.supabase.co"
   $env:SUPABASE_SERVICE_ROLE_KEY="YOUR_SERVICE_ROLE_OR_SECRET_KEY"
   node scripts/upload-media-to-supabase.mjs
   ```
   Or upload videos/posters directly from `/admin` → **Storage Media** after signing in.

---

## 3. GitHub Setup

1. Create a new repository on GitHub (e.g., `priyank-creates`).
2. Push this project folder (`.gitignore` automatically excludes `node_modules/`, `dist/`, `.env*`, `assets/`, and `*.zip`).

---

## 4. Cloudflare Pages Hosting

1. Log in to **Cloudflare Dashboard → Compute (Workers & Pages) → Create → Pages → Connect to Git**.
2. Select your GitHub repository.
3. Configure Build Settings:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Under **Settings → Variables and Secrets** (for both Production & Preview), add:
   - `VITE_SUPABASE_URL` = `https://YOUR_PROJECT_REF.supabase.co`
   - `VITE_SUPABASE_PUBLISHABLE_KEY` = your Supabase Publishable (`sb_publishable_...`) or `anon` key
   - `NODE_VERSION` = `22`
5. Deploy! Cloudflare Pages automatically serves `index.html` for all SPA routes including `/skills/*` and `/admin` (as long as there is no root `404.html`).
