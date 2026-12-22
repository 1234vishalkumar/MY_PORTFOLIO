# Vishal Kumar — Personal Developer & Data Analytics Portfolio

A production-ready portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**, with an optional **FastAPI** contact service designed for hosting on **Render**.

## Local Development

```bash
npm install
npm run dev
```

### Frontend Scripts

- `npm run dev` — Start Vite dev server
- `npm run build` — Type-check (`tsc -b`) and build production output into `dist/`
- `npm run preview` — Serve the production `dist/` bundle locally
- `npm run lint` — Run ESLint across `src/`
- `npm run format` — Format source files with Prettier

---

## Project Structure

```text
├── backend/                  # Separate FastAPI web service for contact form (Render)
│   ├── main.py
│   ├── requirements.txt
│   ├── .env.example
│   └── README.md
├── public/
│   ├── _redirects            # SPA fallback rule (/* /index.html 200)
│   ├── favicon.svg
│   ├── resume/README.txt     # Drop Vishal-Kumar-Resume.pdf here
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/           # Reusable UI, layout, hero, project & section components
│   ├── data/                 # Centralized content config (profile, skills, projects, etc.)
│   ├── hooks/                # useTheme, useActiveSection, useResumeDownload
│   ├── pages/                # HomePage, ProjectPage (/projects/:slug), NotFoundPage
│   ├── App.tsx
│   └── main.tsx
├── render.yaml               # Render Blueprint (Static Site + FastAPI Web Service)
├── .env.example              # Frontend public environment variable template
└── portfolio1.html           # Preserved legacy single-file HTML version
```

---

## Updating Content (Centralized Data System)

Edit only the files inside `src/data/`:

- `src/data/profile.ts` — Name, headline, bio, location, availability, email, resume & portrait paths
- `src/data/socials.ts` — GitHub, LinkedIn, Email, navigation links
- `src/data/skills.ts` — Categorized technical skills
- `src/data/experience.ts` — Work experience timeline
- `src/data/projects.ts` — Projects, case study details, statuses, GitHub/live links, optional `image`
- `src/data/education.ts` — Education timeline
- `src/data/achievements.ts` — Verified highlights & optional `certifications`

### Assets

- **Resume PDF:** Place at `public/resume/Vishal-Kumar-Resume.pdf` (or update `resumeUrl` in `src/data/profile.ts`).
- **Portrait Photo:** Place at `public/images/portrait.jpg` and set `portraitUrl: '/images/portrait.jpg'` in `src/data/profile.ts`.
- **Project Screenshots:** Place under `public/projects/` and set `image: '/projects/your-file.png'` on the project in `src/data/projects.ts`.

---

## Hosting & Deployment on Render

This repository includes a ready-to-use **`render.yaml`** Blueprint and supports both **manual dashboard setup** and **Blueprint deployment**.

### Option A: Deploy Frontend as a Render Static Site (Step-by-Step)

1. Push your code to GitHub (`https://github.com/1234vishalkumar/MY_PORTFOLIO`).
2. Sign in to [Render](https://render.com) → **New +** → **Static Site**.
3. Connect your GitHub repository and select the **`main`** branch.
4. Configure these exact settings:
   - **Root Directory:** *(leave blank)*
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
5. Add **Environment Variables** (optional if you haven't deployed the backend yet):
   - `VITE_API_URL` — your deployed FastAPI service URL (no trailing slash), e.g. `https://vishal-kumar-contact-api.onrender.com`
   - `VITE_SITE_URL` — your deployed frontend URL (or custom domain)
6. Click **Create Static Site**.
7. **Configure React Router SPA Rewrite (Important!):**
   - Go to your Static Site → **Redirects/Rewrites** → **Add Rule**:
     - **Source:** `/*`
     - **Destination:** `/index.html`
     - **Action:** `Rewrite`
   - *(Already defined in `render.yaml` and `public/_redirects`.)*
   - Without this rule, refreshing `/projects/fake-news-analyzer` returns a 404.

### Option B: Deploy the Contact Form Backend (FastAPI Web Service)

The frontend never contains private API keys, SMTP passwords, or email credentials. To enable direct contact form delivery, deploy `backend/` as a separate Render Web Service:

1. In Render → **New +** → **Web Service** → select the same GitHub repository.
2. Configure:
   - **Runtime:** `Python 3`
   - **Root Directory:** `backend`
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `uvicorn main:app --host 0.0.0.0 --port $PORT`
   - **Health Check Path:** `/health`
3. Set these **server-side Environment Variables** (never prefix with `VITE_`):
   - `ALLOWED_ORIGINS` = exact frontend URL (comma-separated if using custom domain), **no trailing slash**, e.g. `https://vishal-kumar-portfolio.onrender.com`
   - `CONTACT_RECEIVER_EMAIL` = your inbox email (e.g. `vk3785940@gmail.com`)
   - `CONTACT_FROM_EMAIL` = verified sender address (e.g. `onboarding@resend.dev` for Resend testing, or your verified domain sender)
   - **Recommended (HTTPS port 443):** `RESEND_API_KEY` = your [Resend](https://resend.com) API key
   - **Alternative (SMTP):** `SMTP_HOST`, `SMTP_PORT` (`587`), `SMTP_USER`, `SMTP_PASSWORD` (use an App Password, never your main account password)
   - `RATE_LIMIT_SECONDS` = `30` (optional)
4. Verify the backend by opening `https://<your-api-service>.onrender.com/health` — expect:
   ```json
   { "status": "ok", "emailConfigured": true, "provider": "resend" }
   ```
5. Copy the backend base URL into the **Frontend Static Site's** `VITE_API_URL` environment variable and trigger a **Manual Deploy → Clear build cache & deploy** so Vite bakes the new URL into `dist/`.

### Option C: One-Click Blueprint Deployment

1. In Render → **New +** → **Blueprint** → select this repository.
2. Render reads `render.yaml` and creates both `vishal-kumar-portfolio` (Static Site) and `vishal-kumar-contact-api` (Python Web Service).
3. Fill in the prompted `sync: false` environment variables in Render's dashboard.

---

## Environment Variables Reference

### Frontend (Public — baked into `dist/` at build time)

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_API_URL` | Optional | Base URL of the FastAPI backend (e.g. `https://your-api.onrender.com`). No trailing slash. If empty, the form shows an honest notice + pre-filled `mailto:` fallback. |
| `VITE_SITE_URL` | Optional | Canonical public URL of the deployed portfolio. |

> **Security rule:** Never put private keys, SMTP passwords, or tokens in `VITE_*` variables — Vite embeds them into public client JavaScript.

### Backend (`backend/` — server-side only)

| Variable | Required | Description |
| --- | --- | --- |
| `ALLOWED_ORIGINS` | Yes | Exact comma-separated frontend origins allowed via CORS (no trailing slash). |
| `CONTACT_RECEIVER_EMAIL` | Yes | Inbox that receives submitted contact messages. |
| `CONTACT_FROM_EMAIL` | For Resend / optional SMTP | Verified sender email address. |
| `RESEND_API_KEY` | Option 1 | Resend API key (recommended on Render because HTTPS port 443 is never blocked). |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_USER` / `SMTP_PASSWORD` | Option 2 | SMTP credentials (use an App Password). |
| `RATE_LIMIT_SECONDS` | Optional | Per-IP cooldown between submissions (default `30`). |

---

## Deployment Troubleshooting

- **Refreshing `/projects/:slug` returns 404:**
  Ensure the Render Static Site has a **Rewrite** rule (not *Redirect*) with Source `/*` → Destination `/index.html`.
- **Contact form says "Unable to reach the contact service" (CORS error in DevTools):**
  Check `ALLOWED_ORIGINS` on the backend service. It must match your exact frontend origin including `https://` and **without** a trailing slash (e.g. `https://vishal-kumar-portfolio.onrender.com`). Redeploy the backend after editing.
- **`VITE_API_URL` change didn't take effect:**
  Vite injects `VITE_*` variables at **build time**, not runtime. After updating `VITE_API_URL` in Render, run **Manual Deploy → Deploy latest commit** on the Static Site.
- **First contact request is slow or times out (~30s):**
  Render's free Web Service plan sleeps after inactivity. The frontend waits up to 35 seconds with a clear message if waking up takes longer. Ping `/health` occasionally or upgrade the backend plan for zero cold starts.
- **Backend returns `503 Service Unavailable`:**
  Check `GET /health` → if `emailConfigured` is `false`, verify `RESEND_API_KEY` + `CONTACT_FROM_EMAIL` + `CONTACT_RECEIVER_EMAIL` (or all four `SMTP_*` variables + `CONTACT_RECEIVER_EMAIL`).
- **SMTP login fails or times out on Render:**
  Use a Gmail/Outlook **App Password** (not your main login password), or switch to **Resend** (`RESEND_API_KEY`) which sends over HTTPS port 443.
- **Resume download says "PDF Not Added":**
  Confirm `public/resume/Vishal-Kumar-Resume.pdf` exists in the repo and was pushed to GitHub before building.
- **Build fails with TypeScript errors:**
  Run `npm run build` and `npm run lint` locally before pushing.
