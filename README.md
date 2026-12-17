# R Shivakumar & Associates — Website

Modern rebuild of [rsa-india.in](https://www.rsa-india.in/) for R Shivakumar & Associates,
Chartered Accountants, Bengaluru (est. 1997).

## Stack

- **React 19 + TypeScript** on **Vite**
- **Tailwind CSS v4** (OKLCH design tokens, light/dark theme toggle)
- **React Router 7** — one route per original page, including the nine service pages
- **FormSubmit** for the contact and careers forms (no backend needed)
- **Netlify** for hosting (`netlify.toml` included)

## Development

```bash
npm install
npm run dev       # local dev server
npm run build     # typecheck + production build to dist/
npm run preview   # serve the production build locally
npm run lint      # oxlint
```

## Deployment (Netlify)

Connect the repository in Netlify — `netlify.toml` already configures:

- build command `npm run build`, publish directory `dist`
- SPA fallback (`/* → /index.html`)
- `301` redirect from the old Wix careers URL `/blank` to `/careers`

## Deployment (GitHub Pages)

Two workflows in `.github/workflows/` publish to the `gh-pages` branch:

- **`deploy.yml`** — every push to `master` builds the site and deploys it to
  the custom domain <https://rsa-india.in/>. A copy of `index.html` is served
  as `404.html` so React Router deep links survive a page refresh.
- **`pr-preview.yml`** — every pull request gets its own preview, served under
  the same custom domain at `https://rsa-india.in/pr-preview/pr-<number>/`
  (GitHub redirects the plain `rsa-web-ca.github.io/Rsa-website/...` project
  URL there once a custom domain is set, so previews build for that path
  directly). The workflow posts the link as a comment on the PR, updates the
  preview on each push, and deletes it when the PR is closed or merged.
  (Previews only run for branches in this repo, not forks — fork PRs don't
  get a write token.)

> **One-time setup:** in the repo's **Settings → Pages**, set *Source* to
> **Deploy from a branch**, branch `gh-pages`, folder `/ (root)`. The
> `gh-pages` branch is created automatically by the first workflow run.

The site is base-path aware: the workflows pass `--base` to Vite, and the app
reads `import.meta.env.BASE_URL` for the router basename and public images, so
the same code still works at `/` on Netlify and local dev.

## Forms (FormSubmit)

Both forms POST to FormSubmit's AJAX endpoint for `admin@rsa-india.in` with a CC to
`rshivakumarca@rsa-india.in` (configured in `src/data/site.ts`).

> **One-time activation:** the first submission after deployment triggers a
> confirmation email from FormSubmit to `admin@rsa-india.in`. Click the link in
> that email once; every submission after that is delivered normally.

Spam protection: a hidden honeypot field plus FormSubmit's own filtering
(`_captcha` is disabled for a smoother UX; re-enable in
`src/hooks/useFormSubmit.ts` if spam becomes an issue).

## Content

All page copy lives in `src/data/` (`site.ts`, `services.ts`, `industries.ts`,
`careers.ts`) — edit those files to change text without touching components.

## Insights

The Insights section lives at `/insights` (index) and `/insights/<slug>` (individual
posts), and matches the site's design — no separate generator or build step. The
old `/blogs` addresses redirect to the same pages, so existing links keep working.

To publish a post, drop a Markdown file into `src/content/blog/`. The filename
becomes the URL slug (`hello-world.md` → `/insights/hello-world`). Start it with a
frontmatter block:

```markdown
---
title: Hello World
date: 2026-07-11
author: R Shivakumar & Associates
summary: A short teaser shown on the blog index.
tags: announcements, firm news
updated: 2026-07-15
draft: false
---

Your **Markdown** body here…
```

Frontmatter fields:

| Field     | Required | Notes                                                            |
| --------- | -------- | ---------------------------------------------------------------- |
| `title`   | yes      | Falls back to the filename slug if omitted.                      |
| `date`    | yes      | ISO `YYYY-MM-DD`; posts are sorted newest-first by this.         |
| `author`  | no       | Shown in the byline.                                             |
| `summary` | no       | Teaser on the index; also used as the post's meta description.   |
| `tags`    | no       | `a, b, c` or `[a, b, c]`; renders pills + the meta keywords tag. |
| `updated` | no       | ISO date; shows a "Last updated …" line on the post.            |
| `draft`   | no       | `true` hides the post from the production build (visible in dev).|

Reading time is estimated automatically from the body — no field needed.

`src/data/blog.ts` loads every file at build time (via Vite's
`import.meta.glob`), parses the frontmatter (shared logic in
`src/data/frontmatter.ts`), and sorts posts newest-first — so adding a file
automatically lists it on the index and gives it a route. Post bodies are
rendered with `react-markdown` + `remark-gfm` (GitHub-flavoured Markdown) and
styled by the on-brand `.blog-prose` block in `src/index.css`.

Built-in blog features:

- **Search, tag filter and pagination** on the index, all driven by URL query
  params (`?q=`, `?tag=`, `?page=`) so any view is linkable and shareable.
- **Previous/next navigation** and a **reading-progress bar** on each post.
- The latest post is surfaced in a **"From the blog"** section on the home page.
- Tags are clickable everywhere and link to the filtered index.

## Privacy policy

`/privacy-policy` is the firm's privacy policy: how the CRM, document storage,
email, invoicing, WhatsApp and this site handle personal data. Meta's review of
the firm's WhatsApp Business app reads it. Its text lives in
`src/data/privacy.ts`; change `PRIVACY_UPDATED` whenever the text changes. The
React page renders it, and the build also writes `privacy-policy.html` with the
policy already in the HTML, so the address answers `200` with the full text even
to a reader that runs no JavaScript (GitHub Pages would otherwise answer it from
`404.html` with a `404`). The disclaimer pop-up is not shown on this page, and
`/privacy-policy#data-deletion` links straight to the deletion instructions.

## SEO

- `usePageMeta` (`src/hooks/usePageMeta.ts`) sets a per-route title,
  description, keywords, canonical URL and Open Graph / Twitter Card tags.
  Insights posts are tagged as `og:type=article`.
- A Vite plugin in `vite.config.ts` generates `feed.xml` (RSS 2.0),
  `sitemap.xml` (all routes + posts) and `robots.txt` into `dist/` at build.
- All absolute URLs use `site.url` in `src/data/site.ts` — update that one
  constant if the canonical production domain changes.

## Brand film

A 17-second brand film built with [HyperFrames](https://github.com/heygen-com/hyperframes)
(HTML + GSAP rendered to video). A ledger page rules itself and the firm's line is
written onto it, a year counter runs from 1997 to today, the nine practice areas are
signed off with an auditor's tick, and it closes on the logo over the office.

![R Shivakumar & Associates brand film](video/out/rsa-brand-film.gif)

- **Video (1080p MP4):** [`video/out/rsa-brand-film.mp4`](video/out/rsa-brand-film.mp4)
- **GIF (800px, 15fps):** [`video/out/rsa-brand-film.gif`](video/out/rsa-brand-film.gif)
- **Source:** [`video/index.html`](video/index.html), which uses the site's maroon/slate palette, Frank Ruhl Libre + Public Sans, the logo and the office photo

To edit and re-render (Node 22+ and FFmpeg required):

```bash
cd video
npx hyperframes preview                     # live preview in the browser
npx hyperframes check                       # lint + layout/contrast audit
npx hyperframes render --quality delivery --output out/rsa-brand-film.mp4
# GIF from the MP4
ffmpeg -i out/rsa-brand-film.mp4 -vf "fps=15,scale=800:-1:flags=lanczos,palettegen=stats_mode=diff" palette.png
ffmpeg -i out/rsa-brand-film.mp4 -i palette.png -lavfi "fps=15,scale=800:-1:flags=lanczos[x];[x][1:v]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle" out/rsa-brand-film.gif
```

## Content from the CRM

Compliance extensions and one-off dates, blog posts, FAQs, "How we work" steps
and careers openings are edited in the firm's CRM (crm.rsa-india.in → Website)
and go live when an admin publishes them. The site reads them at runtime from
`/api/public/website/content`; set `VITE_CMS_URL` to point elsewhere (it
defaults to `https://crm.rsa-india.in`). If the CRM is unreachable the site
falls back to its built-in copy (`src/data/home.ts`, `src/data/careers.ts`,
the markdown posts) and the statutory due dates, so it never renders empty.

Posts published from the CRM are served by the `/insights/:slug` route; they are
not in the build-time sitemap or RSS feed.
