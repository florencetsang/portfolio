# Florence Tsang Studio · Portfolio & freelance site

A bilingual (English / 繁體中文) portfolio and services website built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com). It is a static site, so hosting on Vercel is free and fast.

## Quick start

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # production build in ./dist
npm run check      # type-check everything
```

## Where to edit things

| What | File |
| --- | --- |
| Name, email, WhatsApp, LinkedIn, GitHub, Formspree ID, booking link, CV, photo | `src/config/site.ts` |
| Services, process steps, tech stack, testimonials, FAQ | `src/data/home.ts` |
| About me, values, experience, education | `src/data/about.ts` |
| Projects (screenshots + case studies) | `src/content/projects/<slug>/` |
| Blog posts | `src/content/blog/en/` and `src/content/blog/zh-hant/` |
| Buttons, headings and other interface text | `src/i18n/ui.ts` |
| Colours and fonts | `src/styles/global.css` (the `--color-accent-*` palette) |
| Site URL (sitemap, social previews) | `astro.config.mjs` and `public/robots.txt` |

Every piece of text has an `en` and a `'zh-hant'` version. Search for `TODO` to find placeholders that still need your real details.

### Add a new project

1. Create a folder `src/content/projects/my-project/`.
2. Add `en.md`:

   ```md
   ---
   title: My Project
   summary: One or two sentences shown on the project card.
   tags: [Web app, AI]
   stack: [Next.js, Supabase]
   liveUrl: https://my-project.vercel.app
   repoUrl: https://github.com/florencetsang/my-project   # optional
   screenshot: ./screenshot.png
   screenshotAlt: My Project dashboard
   featured: true        # show on the homepage
   order: 6              # lower numbers appear first
   year: '2027'
   role: Full-stack development
   status: Live          # optional badge
   ---

   ## The challenge
   …

   ## The solution
   …

   ## Outcome
   …
   ```

3. Add `zh-hant.md` with only the text you want translated (title, summary, screenshotAlt, role, status and the body). Every other field falls back to the English file.
4. Add a screenshot: put `liveUrl` in `en.md` and run `npm run screenshots my-project` (the first time, run `npx playwright install chromium`), or drop your own `screenshot.png` (16:10 works best) into the folder.

The homepage, the projects page (with tag filters), the case-study page and the sitemap all update automatically.

### Write a blog post

Create `src/content/blog/en/my-post.md` (and optionally `src/content/blog/zh-hant/my-post.md` with the same file name):

```md
---
title: My post
description: One-sentence summary for cards and search engines.
date: 2027-01-15
tags: [Advice]
draft: false   # true hides it from the live site
---

Your content in Markdown…
```

### Set up the contact form (Formspree)

1. Sign up at [formspree.io](https://formspree.io) and create a form that sends to your email.
2. Copy the form ID (the part after `/f/`, e.g. `xyzabcd`) into `formspreeId` in `src/config/site.ts`.

Until then, the form shows a friendly note asking visitors to use WhatsApp or email. A hidden honeypot field blocks most spam bots.

### Optional extras in `src/config/site.ts`

- `bookingUrl`: a Calendly or Cal.com link. All "Book a free call" buttons will use it (otherwise they scroll to the contact section).
- `photo`: put a square photo in `public/` (e.g. `public/florence.jpg`) and set `photo: '/florence.jpg'`. Initials are shown until then.
- `cvUrl`: put a PDF in `public/` and set `cvUrl: '/cv.pdf'` to show a "Download CV" button on the About page.

### Testimonials

Add real client quotes to `testimonials` in `src/data/home.ts`. The section stays hidden while the list is empty.

## Deploy to Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import this GitHub repository. Vercel detects Astro automatically, so no settings need changing.
2. After the first deploy, put your real URL (or custom domain) in `astro.config.mjs` (`SITE_URL`) and `public/robots.txt`.
3. Every push to `main` redeploys the site automatically.

To use a custom domain (e.g. `florencetsang.dev`), add it under *Project → Settings → Domains* in Vercel.

## Project structure

```
src/
  components/   Reusable UI (header, footer, project card, contact form…)
  config/       Site-wide settings and contact details
  content/      Projects and blog posts (Markdown)
  data/         Homepage and About page content
  i18n/         Translations and language helpers
  layouts/      Base HTML layout with SEO tags
  pages/        Routes (English at /, Chinese at /zh-hant/)
  views/        Page templates shared by both languages
scripts/
  screenshots.mjs   Captures project screenshots with Playwright
```
