---
title: Word to Victory
summary: A Bible-reading tracker with accounts, cloud sync, reading plans, streaks, statistics and group challenges. Installable as an app in English and Chinese.
tags: [SaaS, PWA, Community, Bilingual]
stack: [React 19, TypeScript, Tailwind CSS, TanStack Query, Supabase, Playwright, Vercel]
liveUrl: https://word-to-victory-v2.vercel.app
repoUrl: https://github.com/florencetsang/word-to-victory-v2
screenshot: ./screenshot.png
screenshotAlt: Word to Victory dashboard with reading progress and streak
featured: true
order: 3
year: '2026'
role: Product design & full-stack development
status: Live
---

## The challenge

The original Word to Victory app tracked Bible reading chapter by chapter, but only inside one browser. Users wanted to keep their progress across devices, follow reading plans and **read together with friends and church groups**.

## The solution

I rebuilt the product from the ground up as a modern, secure web app:

- **Accounts and cloud sync** with email magic links, Google or Apple sign-in.
- **Today dashboard** showing where you left off, your streak and today's plan reading.
- **Reading plans** (Bible in a year, NT in 90 days, and more, or your own) and **statistics** with an activity heatmap.
- **Groups**: shared or individual progress, joined by invite link or code, with real-time updates.
- **Sharing** with specific people or via a revocable public link.
- One-click **import** from the legacy app, English and Traditional Chinese, light and dark themes.

Security is enforced in the database with Postgres row-level security and tested with pgTAP. End-to-end tests run on both desktop and mobile.

## Outcome

A polished, installable app that runs at near-zero hosting cost and is ready to grow with its community.
