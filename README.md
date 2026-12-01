# Syed Abdullah Owaisi · Portfolio

Vite + vanilla JS, GSAP (ScrollTrigger, SplitText) and Lenis smooth scroll.
Home page plus 11 case study pages, routed with the URL hash (`#/work/<slug>`).

## Run locally

```bash
cd portfolio
npm install
npm run dev        # http://localhost:5173
```

Production build: `npm run build` (output in `dist/`), preview it with `npm run preview`.

## Deploy to Vercel

Option A: GitHub (recommended)
1. Push this `portfolio` folder to a new GitHub repo (`node_modules` and `dist` are already git-ignored).
2. On vercel.com choose **Add New, Project**, import the repo.
3. Vercel detects Vite. Leave defaults (Build `npm run build`, Output `dist`). Click **Deploy**.

Option B: Vercel CLI
```bash
npm i -g vercel
cd portfolio
vercel          # first run: log in and accept the defaults
vercel --prod   # publish
```

Hash routing means no rewrite rules are needed. Add a custom domain under Project, Settings, Domains.

## Edit content

Everything lives in `src/data/projects.js`:
- `profile`: name, email, phone, resume path and social links (empty links stay hidden).
- `projects`: one object per case study (title, colours, problem, process, decisions, outcome, screens).
- `experience`, `skills`, `wins`: used by the About and Experience sections.

Images live in `public/work/<folder>/`. If you add a new image, also add its width and height to `src/data/manifest.json` (prevents layout jumps).

## Add the old WorkPluss UI (before / after)

1. Drop the old screenshots into `public/work/workpluss-before/` (webp or png).
2. In `src/data/projects.js`, find the `workpluss` project and list the file names:
   `before: { folder: 'workpluss-before', files: ['old-home.png', 'old-jobs.png'] }`
3. Add each file to `src/data/manifest.json` under `"workpluss-before"` with `w` and `h`.

A "Before" row then appears in the Approach section.

## Block types in a case study

`browser` (pinned scroll through a tall web page), `tabs` (page switcher), `phones` (parallax rows), `kiosk`, `board` (pinned sideways pan, click to open full size).

## Style tokens

Colours and fonts are CSS variables at the top of `src/style.css`. Each case study sets its own `color`, `ink` and `accent` in `projects.js`.
